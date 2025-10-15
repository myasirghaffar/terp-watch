import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import axiosInstance from "../../../axios/axios";

const defaultDiscoverTerpenes = {
  heading: "Discover Terpenes Like Never Before",
  content: "Terpenes are the aromatic compounds that define each strain's unique scent, flavor, and effects. TerpWatch offers detailed descriptions of the most common and rare terpenes, helping you understand their role in shaping your experience—whether you're seeking relaxation, focus, or energy.",
  buttonText: "Discover Now",
  buttonLink: "/discover",
};

const DiscoverTerpenesEditor = () => {
  const [heading, setHeading] = useState(defaultDiscoverTerpenes.heading);
  const [content, setContent] = useState(defaultDiscoverTerpenes.content);
  const [buttonText, setButtonText] = useState(defaultDiscoverTerpenes.buttonText);
  const [buttonLink, setButtonLink] = useState(defaultDiscoverTerpenes.buttonLink);
  const [loading, setLoading] = useState(false);
  const [discoverId, setDiscoverId] = useState(null);

  useEffect(() => {
    // Fetch discover terpenes data on mount
    setLoading(true);
    axiosInstance.get("discover-terpenes")
      .then(res => {
        const data = res.data.discoverTerpenes || res.data; // handle both {discoverTerpenes: {...}} and {...}
        if (data && data.heading) {
          setHeading(data.heading || defaultDiscoverTerpenes.heading);
          setContent(data.content || defaultDiscoverTerpenes.content);
          setButtonText(data.buttonText || defaultDiscoverTerpenes.buttonText);
          setButtonLink(data.buttonLink || defaultDiscoverTerpenes.buttonLink);
          setDiscoverId(data._id || null);
        }
      })
      .catch((error) => {
        // If it's a "not found" error, that's expected for new sections
        if (error.response?.data?.message?.includes("not found")) {
          console.log("No existing discover terpenes data found, using defaults");
        } else {
          toast.error("Failed to fetch discover terpenes data");
        }
        setDiscoverId(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axiosInstance.post("discover-terpenes", {
        _id: discoverId, // include if updating, can be null/undefined for create
        heading,
        content,
        buttonText,
        buttonLink,
      });
      toast.success("Discover Terpenes section updated!");
    } catch (err) {
      toast.error("Failed to update discover terpenes section");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block font-medium mb-1">Heading</label>
        <input
          type="text"
          className="w-full border rounded px-3 py-2"
          value={heading}
          onChange={e => setHeading(e.target.value)}
          placeholder="Discover Terpenes Like Never Before"
        />
      </div>
      <div>
        <label className="block font-medium mb-1">Content</label>
        <textarea
          className="w-full border rounded px-3 py-2"
          value={content}
          onChange={e => setContent(e.target.value)}
          placeholder="Enter section content"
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
            placeholder="Discover Now"
          />
        </div>
        <div className="flex-1">
          <label className="block font-medium mb-1">Button Link</label>
          <input
            type="text"
            className="w-full border rounded px-3 py-2"
            value={buttonLink}
            onChange={e => setButtonLink(e.target.value)}
            placeholder="/discover"
          />
        </div>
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

export default DiscoverTerpenesEditor; 