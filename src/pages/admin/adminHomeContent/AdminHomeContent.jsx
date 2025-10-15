// This file will be moved and renamed. The component will be renamed to AdminHomeContent.
import React, { useState } from "react";
import { toast } from "react-toastify";
import HeroSectionEditor from "./HeroSectionEditor";
import DiscoverTerpenesEditor from "./DiscoverTerpenesEditor";
import TherapeuticSectionEditor from "./TherapeuticSectionEditor";

const TABS = [
  { key: "hero", label: "Hero Section" },
  { key: "discover", label: "Discover Terpenes" },
  { key: "therapeutic", label: "Therapeutic Section" },
  // Add more tabs as needed
];

const AdminHomeContent = () => {
  const [activeTab, setActiveTab] = useState("hero");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would send data to backend or update global state
    toast.success("Home page content updated successfully!");
  };

  return (
    <>
      <h2 className="text-2xl font-bold mb-6 px-2 md:px-0">Edit Home Page Content</h2>
      <div className="max-w-5xl mx-auto p-2 md:p-6 bg-white rounded shadow mt-8 w-full">
        {/* Responsive tab bar */}
        <div className="flex border-b mb-6 overflow-x-auto flex-nowrap no-scrollbar">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              className={`px-4 md:px-6 py-2 font-medium focus:outline-none transition-colors border-b-2 whitespace-nowrap flex-shrink-0 ${
                activeTab === tab.key
                  ? "text-primary border-primary"
                  : "text-gray-500 border-transparent hover:text-primary"
              }`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        {/* Responsive tab content */}
        <div className="w-full max-w-full overflow-x-auto px-1 md:px-0">
          {activeTab === "hero" && <HeroSectionEditor />}
          {activeTab === "discover" && <DiscoverTerpenesEditor />}
          {activeTab === "therapeutic" && <TherapeuticSectionEditor />}
          {/* Add more tab panels as needed */}
        </div>
      </div>
    </>
  );
};

export default AdminHomeContent; 