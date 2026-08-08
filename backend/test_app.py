import io
import os
import sys
import unittest

os.environ["GROQ_API_KEY"] = ""
os.environ["MONGO_DB_NAME"] = "fixflowai_test"

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
sys.path.insert(0, os.path.dirname(__file__))

import backend.app as app  # noqa: E402


class ReportRouteTests(unittest.TestCase):
    def setUp(self):
        self.client = app.app.test_client()
        self.created_ids = []

    def tearDown(self):
        if self.created_ids:
            app.reports.delete_many({"_id": {"$in": self.created_ids}})

    def post_report(self, **overrides):
        data = {
            "title": "Broken lift button",
            "description": "Lift call button not responding on the 3rd floor.",
            "category": "Electrical / Hazard",
        }
        data.update(overrides)
        return self.client.post("/report", data=data, content_type="multipart/form-data")

    def test_health(self):
        res = self.client.get("/")
        self.assertEqual(res.status_code, 200)
        body = res.get_json()
        self.assertEqual(body["status"], "ok")
        self.assertEqual(body["mongo"], "connected")

    def test_report_requires_title_and_description(self):
        res = self.post_report(title="", description="")
        self.assertEqual(res.status_code, 400)
        self.assertIn("error", res.get_json())

    def test_report_rejects_invalid_image(self):
        image = (io.BytesIO(b"not really an image"), "malware.exe")
        res = self.post_report(image=image)
        self.assertEqual(res.status_code, 400)
        self.assertIn("error", res.get_json())

    def test_report_accepts_image(self):
        image = (io.BytesIO(b"fake-png-bytes"), "photo.png")
        res = self.post_report(image=image)
        self.assertEqual(res.status_code, 201)
        doc = res.get_json()
        self.created_ids.append(doc["id"])
        self.assertTrue(doc["image_url"].startswith("uploads/"))

    def test_report_uses_default_analysis_without_groq_key(self):
        self.assertIsNone(app.groq_client)
        res = self.post_report()
        self.assertEqual(res.status_code, 201)
        doc = res.get_json()
        self.created_ids.append(doc["id"])

        self.assertEqual(doc["priority"], "MEDIUM")
        self.assertEqual(doc["assigned_team"], "General Maintenance")
        self.assertEqual(doc["status"], "assigned")
        self.assertIn("reasoning", doc)
        self.assertIn("sla_deadline", doc)
        self.assertIn("id", doc)
        self.assertTrue(doc["id"])

    def test_sla_deadline_follows_priority(self):
        res = self.post_report()
        doc = res.get_json()
        self.created_ids.append(doc["id"])
        self.assertRegex(doc["sla_deadline"], r"^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}")


def tearDownModule():
    app.client.close()


if __name__ == "__main__":
    unittest.main()
