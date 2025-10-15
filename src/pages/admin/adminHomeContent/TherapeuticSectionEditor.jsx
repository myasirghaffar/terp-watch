import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import axiosInstance from "../../../axios/axios";

const defaultTherapeutic = {
  heading: "Why Choose TerpWatch?",
  description: "We are dedicated to transparency, education, and helping you navigate the diverse world of cannabis with confidence. Whether you are a seasoned enthusiast or just starting your journey, TerpWatch is your trusted resource for optimizing your experience.",
  button1Text: "Sign up",
  button1Link: "/signup",
  button2Text: "Create Profile",
  button2Link: "/profile",
  heading2: "Your Personalized Experience Starts Here",
  effects: [
    { id: "1", title: "Search and Compare", description: "Find detailed terpene and cannabinoid breakdowns for flower products." },
    { id: "2", title: "Learn and Explore", description: "Access our extensive terpene and cannabinoid database to discover interaction with your body and mind." },
    { id: "3", title: "Stay Updated", description: "Never miss out on new strains or updates from dispensaries near you." },
  ]
};

const TherapeuticSectionEditor = () => {
  const [heading, setHeading] = useState(defaultTherapeutic.heading);
  const [description, setDescription] = useState(defaultTherapeutic.description);
  const [button1Text, setButton1Text] = useState(defaultTherapeutic.button1Text);
  const [button1Link, setButton1Link] = useState(defaultTherapeutic.button1Link);
  const [button2Text, setButton2Text] = useState(defaultTherapeutic.button2Text);
  const [button2Link, setButton2Link] = useState(defaultTherapeutic.button2Link);
  const [effects, setEffects] = useState(defaultTherapeutic.effects);
  const [heading2, setHeading2] = useState(defaultTherapeutic.heading2);
  const [loading, setLoading] = useState(false);
  const [therapeuticId, setTherapeuticId] = useState(null);

  useEffect(() => {
    // Fetch therapeutic section data on mount
    setLoading(true);
    axiosInstance.get("therapeutic-section")
      .then(res => {
        console.log("Fetch Response:", res.data);
        const data = res.data.therapeuticSection || res.data; // handle both {therapeuticSection: {...}} and {...}
        if (data && (data.mainHeading || data.heading)) {
          console.log("Fetched effects:", data.effects);
          setHeading(data.mainHeading || data.heading || defaultTherapeutic.heading);
          setDescription(data.description || defaultTherapeutic.description);
          setButton1Text(data.button1Text || defaultTherapeutic.button1Text);
          setButton1Link(data.button1Link || defaultTherapeutic.button1Link);
          setButton2Text(data.button2Text || defaultTherapeutic.button2Text);
          setButton2Link(data.button2Link || defaultTherapeutic.button2Link);
          setEffects(data.effects || data.therapeuticEffects || defaultTherapeutic.effects);
          setHeading2(data.heading2 || defaultTherapeutic.heading2);
          setTherapeuticId(data._id || null);
        }
      })
      .catch((error) => {
        console.log("Fetch Error:", error.response?.data || error.message);
        // If it's a "not found" error, that's expected for new sections
        if (error.response?.data?.message?.includes("not found") || error.response?.data?.message?.includes("Therapeutic Section not found")) {
          console.log("No existing therapeutic section data found, using defaults");
        } else {
          toast.error("Failed to fetch therapeutic section data");
        }
        setTherapeuticId(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleEffectChange = (idx, field, value) => {
    console.log(`Changing effect ${idx}, field ${field} to:`, value);
    const updatedEffects = effects.map((eff, i) => i === idx ? { ...eff, [field]: value } : eff);
    console.log("Updated effects:", updatedEffects);
    setEffects(updatedEffects);
  };

  const addEffect = () => {
    setEffects([...effects, { id: String(Date.now()), title: "", description: "" }]);
  };

  const removeEffect = (idx) => {
    setEffects(effects.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Validate required fields
    if (!heading.trim() || !description.trim() || !heading2.trim()) {
      toast.error("Please fill in all required fields");
      setLoading(false);
      return;
    }

    // Validate effects
    if (!effects || effects.length === 0) {
      toast.error("Please add at least one therapeutic effect");
      setLoading(false);
      return;
    }

    // Filter out empty effects
    const validEffects = effects.filter(effect => 
      effect.title && effect.title.trim() && effect.description && effect.description.trim()
    );

    if (validEffects.length === 0) {
      toast.error("Please fill in at least one therapeutic effect completely");
      setLoading(false);
      return;
    }
    
    const payload = {
      mainHeading: heading.trim(),
      description: description.trim(),
      button1Text: button1Text.trim(),
      button1Link: button1Link.trim(),
      button2Text: button2Text.trim(),
      button2Link: button2Link.trim(),
      effects: validEffects,
      therapeuticEffects: validEffects, // Try alternative field name
      heading2: heading2.trim(),
    };

    // Only include _id if it exists (for updates)
    if (therapeuticId) {
      payload._id = therapeuticId;
    }

    console.log("Submitting payload:", payload);

    try {
      const response = await axiosInstance.post("therapeutic-section", payload);
      console.log("API Response:", response.data);
      toast.success("Therapeutic section updated!");
      
      // Update the ID if this was a new record
      if (response.data._id && !therapeuticId) {
        setTherapeuticId(response.data._id);
      }
    } catch (err) {
      console.error("API Error:", err.response?.data || err.message);
      const errorMessage = err.response?.data?.message || "Failed to update therapeutic section";
      toast.error(errorMessage);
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
            value={heading}
            onChange={e => setHeading(e.target.value)}
            placeholder="Enter main heading"
          />
        </div>
      <div>
        <label className="block font-medium mb-1">Description</label>
        <textarea
          className="w-full border rounded px-3 py-2"
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Enter section description"
          rows={3}
        />
      </div>
      <div className="flex gap-4">
        <div className="flex-1">
          <label className="block font-medium mb-1">Button 1 Text</label>
          <input
            type="text"
            className="w-full border rounded px-3 py-2"
            value={button1Text}
            onChange={e => setButton1Text(e.target.value)}
            placeholder="Sign up"
          />
        </div>
        <div className="flex-1">
          <label className="block font-medium mb-1">Button 1 Link</label>
          <input
            type="text"
            className="w-full border rounded px-3 py-2"
            value={button1Link}
            onChange={e => setButton1Link(e.target.value)}
            placeholder="/signup"
          />
        </div>
      </div>
      <div className="flex gap-4">
        <div className="flex-1">
          <label className="block font-medium mb-1">Button 2 Text</label>
          <input
            type="text"
            className="w-full border rounded px-3 py-2"
            value={button2Text}
            onChange={e => setButton2Text(e.target.value)}
            placeholder="Create Profile"
          />
        </div>
        <div className="flex-1">
          <label className="block font-medium mb-1">Button 2 Link</label>
          <input
            type="text"
            className="w-full border rounded px-3 py-2"
            value={button2Link}
            onChange={e => setButton2Link(e.target.value)}
            placeholder="/profile"
          />
        </div>
      </div>
      <div>
        <div className="mb-4">
          <label className="block font-medium mb-1">Main Heading 2</label>
          <input
            type="text"
            className="w-full border rounded px-3 py-2"
            value={heading2}
            onChange={e => setHeading2(e.target.value)}
            placeholder="Enter main heading 2"
          />
        </div>
        
        <label className="block font-medium mb-2">Therapeutic Effects ({effects.length} effects)</label>
        {effects.map((effect, idx) => {
          console.log(`Admin Editor - Effect ${idx}:`, effect);
          return (
            <div
              key={effect.id || idx}
              className="flex flex-wrap gap-2 mb-2 items-center"
            >
              <input
                type="text"
                className="border rounded px-2 py-1 flex-1 min-w-0 w-full sm:w-auto"
                value={effect.title || ""}
                onChange={e => handleEffectChange(idx, "title", e.target.value)}
                placeholder="Title"
              />
              <input
                className="border rounded px-2 py-1 flex-1 min-w-0 w-full sm:w-auto"
                value={effect.description || ""}
                onChange={e => handleEffectChange(idx, "description", e.target.value)}
                placeholder="Description"
              />
              <button
                type="button"
                className="text-red-500 px-2 whitespace-nowrap"
                onClick={() => removeEffect(idx)}
              >
                Remove
              </button>
            </div>
          );
        })}
        <button type="button" className="bg-secondary text-primary px-4 py-1 rounded mt-2" onClick={addEffect}>
          Add Effect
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

export default TherapeuticSectionEditor; 