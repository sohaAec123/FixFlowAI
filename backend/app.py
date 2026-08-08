import json
import logging
import os
import re
import uuid
from datetime import datetime, timedelta
from pathlib import Path

from dotenv import load_dotenv
from flask import Flask, jsonify, request
from flask_cors import CORS, cross_origin
from groq import Groq
from pymongo import MongoClient, errors
from werkzeug.utils import secure_filename

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(name)s: %(message)s",
)
logger = logging.getLogger("fixflowai")

# Load MONGO_URI from the project root .env
BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BASE_DIR / ".env")

MONGO_URI = os.getenv("MONGO_URI")
if not MONGO_URI:
    raise RuntimeError("MONGO_URI is not set in the .env file.")

DB_NAME = os.getenv("MONGO_DB_NAME", "fixflowai")

# Groq configuration (reads GROQ_API_KEY from .env)
GROQ_API_KEY = os.getenv("GROQ_API_KEY") or ""
GROQ_MODEL = "llama-3.3-70b-versatile"
groq_client = Groq(api_key=GROQ_API_KEY) if GROQ_API_KEY else None

# Priority -> SLA deadline (hours from now)
PRIORITY_SLA_HOURS = {"HIGH": 2, "MEDIUM": 8, "LOW": 24}
ASSIGNED_TEAMS = {
    "Electrical Safety Team",
    "Plumbing Team",
    "General Maintenance",
    "Security Team",
}

DEFAULT_ANALYSIS = {
    "priority": "MEDIUM",
    "reasoning": "AI analysis unavailable, defaulted to medium priority for review.",
    "assigned_team": "General Maintenance",
}

# Frontend dev server origins allowed to call this API
ALLOWED_ORIGINS = ["http://localhost:5173", "http://127.0.0.1:5173"]

app = Flask(__name__)
# App-wide CORS: applies to every route, handles preflight OPTIONS automatically
CORS(
    app,
    resources={r"/*": {"origins": ALLOWED_ORIGINS}},
    methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization", "X-Requested-With"],
    supports_credentials=False,
    max_age=3600,
)

client = MongoClient(MONGO_URI)
db = client[DB_NAME]
reports = db["reports"]

UPLOAD_FOLDER = Path(__file__).resolve().parent / "uploads"
ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "gif", "webp", "bmp"}
UPLOAD_FOLDER.mkdir(parents=True, exist_ok=True)

# Schema fields for the 'reports' collection
REPORTS_FIELDS = [
    "title",
    "description",
    "category",
    "image_url",
    "priority",
    "reasoning",
    "status",
    "assigned_team",
    "created_at",
    "sla_deadline",
]

INIT_ERROR = None


def init_reports_collection():
    """Ensure the 'reports' collection exists with the expected schema/indexes."""
    global INIT_ERROR
    try:
        db.create_collection("reports")
    except errors.CollectionInvalid:
        pass  # collection already exists
    except errors.PyMongoError as exc:
        INIT_ERROR = str(exc)
        return

    try:
        reports.create_index([("status", 1), ("priority", 1)])
        reports.create_index("created_at")
    except errors.PyMongoError as exc:
        INIT_ERROR = str(exc)


def create_report(
    title,
    description,
    category,
    priority,
    assigned_team,
    image_url=None,
    sla_hours=24,
):
    """Insert a new report, filling created_at/sla_deadline with defaults."""
    now = datetime.utcnow()
    return reports.insert_one(
        {
            "title": title,
            "description": description,
            "category": category,
            "image_url": image_url,
            "priority": priority,
            "status": "open",
            "assigned_team": assigned_team,
            "created_at": now,
            "sla_deadline": now + timedelta(hours=sla_hours),
        }
    )


@app.route("/")
def health():
    try:
        client.admin.command("ping")
    except errors.PyMongoError as exc:
        return (
            jsonify(
                {
                    "status": "error",
                    "mongo": "disconnected",
                    "database": DB_NAME,
                    "error": str(exc),
                }
            ),
            500,
        )

    return (
        jsonify(
            {
                "status": "ok",
                "mongo": "connected",
                "database": DB_NAME,
                "collections": [name for name in db.list_collection_names()],
                "reports_schema": REPORTS_FIELDS,
                "init_error": INIT_ERROR,
            }
        ),
        200,
    )


def _allowed_image(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


def _parse_json_response(text):
    """Parse the AI's output, stripping markdown code fences if present."""
    text = text.strip()
    if text.startswith("```"):
        text = re.sub(r"^```[a-zA-Z]*\s*\n?", "", text)
        text = re.sub(r"\n?```$", "", text).strip()
    data = json.loads(text)
    if not isinstance(data, dict):
        raise ValueError("AI response is not a JSON object")
    return data


def analyze_report_with_groq(title, description):
    """Ask Groq to triage a report. Returns (priority, reasoning, assigned_team) or None on any failure."""
    if groq_client is None:
        logger.warning(
            "[Groq] GROQ_API_KEY is not set — skipping analysis for report '%s'", title
        )
        return None

    prompt = (
        "You are an operations triage assistant for a facility management team.\n"
        "Analyze the reported issue below and return ONLY valid JSON (no markdown, "
        "no code fences, no extra text) with exactly these fields:\n"
        "- \"priority\": one of \"HIGH\", \"MEDIUM\", \"LOW\"\n"
        "- \"reasoning\": 2-3 sentences explaining why this priority was chosen\n"
        "- \"assigned_team\": one of \"Electrical Safety Team\", \"Plumbing Team\", "
        "\"General Maintenance\", \"Security Team\"\n\n"
        f"Title: {title}\n"
        f"Description: {description}\n\n"
        "Return only the JSON object."
    )

    try:
        completion = groq_client.chat.completions.create(
            model=GROQ_MODEL,
            messages=[{"role": "user", "content": prompt}],
            temperature=0,
        )
        raw_text = (completion.choices[0].message.content or "").strip()
    except Exception:
        logger.error(
            "[Groq] API call failed for report '%s' (model=%s). Full traceback:",
            title,
            GROQ_MODEL,
            exc_info=True,
        )
        return None

    try:
        data = _parse_json_response(raw_text)
    except Exception:
        logger.error(
            "[Groq] Failed to parse JSON response for report '%s'. Raw response text: %r",
            title,
            raw_text,
            exc_info=True,
        )
        return None

    priority = data.get("priority")
    reasoning = (data.get("reasoning") or "").strip()
    assigned_team = data.get("assigned_team")

    if priority not in PRIORITY_SLA_HOURS:
        logger.error(
            "[Groq] Invalid priority %r returned for report '%s'. Raw data: %r",
            priority,
            title,
            data,
        )
        return None
    if assigned_team not in ASSIGNED_TEAMS:
        logger.warning(
            "[Groq] Unknown assigned_team %r returned for report '%s', defaulting to 'General Maintenance'. Raw data: %r",
            assigned_team,
            title,
            data,
        )
        assigned_team = "General Maintenance"
    if not reasoning:
        reasoning = "No reasoning provided by AI."

    return priority, reasoning, assigned_team


@app.route("/report", methods=["POST", "OPTIONS"])
@cross_origin(
    origins=ALLOWED_ORIGINS,
    methods=["POST", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"],
    max_age=3600,
)
def create_report_route():
    # Answer preflight explicitly (belt-and-braces alongside app-wide CORS)
    if request.method == "OPTIONS":
        return "", 204

    title = (request.form.get("title") or "").strip()
    description = (request.form.get("description") or "").strip()
    category = (request.form.get("category") or "").strip() or None

    if not title or not description:
        return jsonify({"error": "title and description are required"}), 400

    image_url = None
    image = request.files.get("image")
    if image and image.filename:
        if not _allowed_image(image.filename):
            return jsonify({"error": "image must be a valid image file"}), 400
        filename = f"{uuid.uuid4().hex}_{secure_filename(image.filename)}"
        image.save(UPLOAD_FOLDER / filename)
        image_url = f"uploads/{filename}"

    report = {
        "title": title,
        "description": description,
        "category": category,
        "image_url": image_url,
        "priority": None,
        "status": "pending",
        "assigned_team": None,
        "created_at": datetime.utcnow(),
        "sla_deadline": None,
    }

    try:
        result = reports.insert_one(report)
    except errors.PyMongoError as exc:
        return jsonify({"error": "failed to insert report", "detail": str(exc)}), 500

    report_id = result.inserted_id

    # AI triage: analyze with Groq, falling back to defaults on any failure
    analysis = analyze_report_with_groq(title, description)
    if analysis is None:
        logger.warning(
            "[Groq] No analysis for report '%s' — using defaults (MEDIUM / General Maintenance)",
            title,
        )
        priority = DEFAULT_ANALYSIS["priority"]
        reasoning = DEFAULT_ANALYSIS["reasoning"]
        assigned_team = DEFAULT_ANALYSIS["assigned_team"]
    else:
        priority, reasoning, assigned_team = analysis
        logger.info(
            "[Groq] Analysis for report '%s': priority=%s, team=%s",
            title,
            priority,
            assigned_team,
        )

    sla_hours = PRIORITY_SLA_HOURS[priority]
    sla_deadline = datetime.utcnow() + timedelta(hours=sla_hours)

    try:
        reports.update_one(
            {"_id": report_id},
            {
                "$set": {
                    "priority": priority,
                    "reasoning": reasoning,
                    "assigned_team": assigned_team,
                    "sla_deadline": sla_deadline,
                    "status": "assigned",
                }
            },
        )
    except errors.PyMongoError as exc:
        return jsonify({"error": "failed to update report", "detail": str(exc)}), 500

    updated = reports.find_one({"_id": report_id})
    updated["_id"] = str(updated["_id"])
    updated["id"] = str(report_id)
    updated["created_at"] = updated["created_at"].isoformat()
    updated["sla_deadline"] = updated["sla_deadline"].isoformat()

    return jsonify(updated), 201


init_reports_collection()

if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)
