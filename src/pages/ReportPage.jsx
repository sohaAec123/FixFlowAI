import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Camera, ImagePlus, Loader2, AlertTriangle, Send } from 'lucide-react';

const CATEGORIES = [
  'Water / Plumbing',
  'Electrical / Hazard',
  'HVAC',
  'General Maintenance',
  'Cleanliness / AMC',
  'Safety',
  'Other'
];

const inputClass =
  'w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors';

export default function ReportPage() {
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [image, setImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0] || null;
    setImage(file);
    setPreviewUrl(file ? URL.createObjectURL(file) : null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('title', title.trim());
    formData.append('description', description.trim());
    formData.append('category', category);
    if (image) formData.append('image', image);

    try {
      const res = await fetch('http://localhost:5000/report', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit report');
      }
      navigate(`/analysis/${data.id}`);
    } catch (err) {
      setError(err.message || 'Could not reach the server. Is the backend running?');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080B11] pt-10 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-emerald-400 font-mono transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Overview
          </Link>
        </div>

        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Camera className="w-3.5 h-3.5" /> Report an Issue
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
            Describe what needs fixing
          </h1>
          <p className="text-slate-400 text-base sm:text-lg">
            Add a few details and an optional photo — FixFlow AI will analyze, prioritize, and dispatch it automatically.
          </p>
        </div>

        {/* Report Form */}
        <form
          onSubmit={handleSubmit}
          className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6"
        >
          {/* Title */}
          <div className="space-y-2">
            <label htmlFor="title" className="text-sm font-semibold text-slate-300">
              Title <span className="text-rose-400">*</span>
            </label>
            <input
              id="title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Water leakage from lobby ceiling"
              className={inputClass}
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label htmlFor="description" className="text-sm font-semibold text-slate-300">
              Description <span className="text-rose-400">*</span>
            </label>
            <textarea
              id="description"
              required
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the issue, location, and anything else our team should know..."
              className={`${inputClass} resize-y`}
            />
          </div>

          {/* Category */}
          <div className="space-y-2">
            <label htmlFor="category" className="text-sm font-semibold text-slate-300">
              Category
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={inputClass}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat} className="bg-slate-900">
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Image Upload */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-300">
              Photo <span className="text-slate-500">(optional)</span>
            </label>
            <label className="flex flex-col items-center justify-center gap-2 w-full p-8 rounded-xl border-2 border-dashed border-white/10 hover:border-emerald-500/40 cursor-pointer transition-colors text-slate-400">
              {previewUrl ? (
                <>
                  <img
                    src={previewUrl}
                    alt="Issue preview"
                    className="max-h-48 rounded-lg object-cover"
                  />
                  <span className="text-xs font-mono">{image.name}</span>
                </>
              ) : (
                <>
                  <ImagePlus className="w-8 h-8 text-emerald-400" />
                  <span className="text-sm">Click to attach a photo of the issue</span>
                  <span className="text-xs text-slate-500">PNG, JPG, WEBP up to a few MB</span>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
          </div>

          {/* Error */}
          {error && (
            <div className="p-3 rounded-lg bg-rose-950/40 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 flex-shrink-0" />
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3.5 rounded-xl text-black font-extrabold text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/20 ${
              loading
                ? 'bg-slate-700 text-slate-300 cursor-not-allowed'
                : 'bg-gradient-to-r from-emerald-500 to-cyan-500 hover:scale-[1.01]'
            }`}
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Submitting report...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" /> Submit Report for AI Analysis
              </>
            )}
          </button>
        </form>

      </div>
    </div>
  );
}
