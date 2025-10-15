import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import axiosInstance from "../../../axios/axios";

const defaultPoints = [
  { text: "Sativa-Dominant", point: 1 },
  { text: "THC 110.0-160.0mg/g", point: 2 },
  { text: "Terp % 0.0-1.0mg/g", point: 3 },
];

const HeroSectionEditor = () => {
  const [mainHeading, setMainHeading] = useState("");
  const [mainContent, setMainContent] = useState("");
  const [buttonText, setButtonText] = useState("");
  const [buttonLink, setButtonLink] = useState("");
  const [rightHeading, setRightHeading] = useState("");
  const [rightDescription, setRightDescription] = useState("");
  const [points, setPoints] = useState(defaultPoints);
  const [loading, setLoading] = useState(false);
  const [heroId, setHeroId] = useState(null);

  useEffect(() => {
    // Fetch hero section data on mount
    setLoading(true);
    axiosInstance.get("hero-section")
      .then(res => {
        const data = res.data.heroSection || res.data; // handle both {heroSection: {...}} and {...}
        setMainHeading(data.mainHeading || "");
        setMainContent(data.mainContent || "");
        setButtonText(data.buttonText || "");
        setButtonLink(data.buttonLink || "");
        setRightHeading(data.rightHeading || "");
        setRightDescription(data.rightDescription || "");
        setPoints(data.points || defaultPoints);
        setHeroId(data._id || null);
      })
      .catch(() => {
        toast.error("Failed to fetch hero section data");
        setHeroId(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const handlePointChange = (idx, field, value) => {
    setPoints(points.map((pt, i) => i === idx ? { ...pt, [field]: value } : pt));
  };

  const addPoint = () => {
    setPoints([...points, { text: "", point: points.length + 1 }]);
  };

  const removePoint = (idx) => {
    setPoints(points.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axiosInstance.post("hero-section", {
        _id: heroId, // include if updating, can be null/undefined for create
        mainHeading,
        mainContent,
        buttonText,
        buttonLink,
        rightHeading,
        rightDescription,
        points,
      });
      toast.success("Hero section updated!");
    } catch (err) {
      toast.error("Failed to update hero section");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block font-medium mb-1">Main Heading</label>
        <input
          type="text"
          className="w-full border rounded px-3 py-2"
          value={mainHeading}
          onChange={e => setMainHeading(e.target.value)}
          placeholder="Enter main heading"
        />
      </div>
      <div>
        <label className="block font-medium mb-1">Main Content</label>
        <textarea
          className="w-full border rounded px-3 py-2"
          value={mainContent}
          onChange={e => setMainContent(e.target.value)}
          placeholder="Enter main content"
          rows={3}
        />
      </div>
      <div className="flex gap-4">
        <div className="flex-1">
          <label className="block font-medium mb-1">Button Text</label>
          <input
            type="text"
            className="w-full border rounded px-3 py-2"
            value={buttonText}
            onChange={e => setButtonText(e.target.value)}
            placeholder="Dispenary List"
          />
        </div>
        <div className="flex-1">
          <label className="block font-medium mb-1">Button Link</label>
          <input
            type="text"
            className="w-full border rounded px-3 py-2"
            value={buttonLink}
            onChange={e => setButtonLink(e.target.value)}
            placeholder="/dispensaryList"
          />
        </div>
      </div>
      <hr />
      <h3 className="text-lg font-bold mt-6 mb-2">Right Side (Bisabolol) Section</h3>
      <div>
        <label className="block font-medium mb-1">Right Heading</label>
        <input
          type="text"
          className="w-full border rounded px-3 py-2"
          value={rightHeading}
          onChange={e => setRightHeading(e.target.value)}
          placeholder="Bisabolol"
        />
      </div>
      <div>
        <label className="block font-medium mb-1">Right Description</label>
        <textarea
          className="w-full border rounded px-3 py-2"
          value={rightDescription}
          onChange={e => setRightDescription(e.target.value)}
          placeholder="Enter right section description"
          rows={2}
        />
      </div>
      <div>
        <label className="block font-medium mb-2">Points</label>
        {points.map((pt, idx) => (
          <div
            key={idx}
            className="flex flex-wrap gap-2 mb-2 items-center"
          >
            <input
              type="text"
              className="border rounded px-2 py-1 flex-1 min-w-0 w-full sm:w-auto"
              value={pt.text}
              onChange={e => handlePointChange(idx, "text", e.target.value)}
              placeholder="Label (e.g. Sativa-Dominant)"
            />
            <input
              type="number"
              className="border rounded px-2 py-1 w-16 min-w-0"
              value={pt.point}
              onChange={e => handlePointChange(idx, "point", Number(e.target.value))}
              placeholder="No."
            />
            <button
              type="button"
              className="text-red-500 px-2 whitespace-nowrap"
              onClick={() => removePoint(idx)}
            >
              Remove
            </button>
          </div>
        ))}
        <button type="button" className="bg-secondary text-primary px-4 py-1 rounded mt-2" onClick={addPoint}>
          Add Point
        </button>
      </div>
      <button
        type="submit"
        className="bg-primary text-white px-6 py-2 rounded hover:bg-primary-dark"
        disabled={loading}
      >
        {loading ? "Saving..." : "Save"}
      </button>
    </form>
  );
};

export default HeroSectionEditor; 