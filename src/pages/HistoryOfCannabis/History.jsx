import React from "react";
import HeroSection from "../../core/components/HeroSection";
import HistoryList from "./HistoryList";
function History() {
  return (
    <div className="min-h-screen">
      <HeroSection
        title={"History of Cannabis"}
        desc={
          " "
        }
        leftBreadCrumTitle={"Information of Marijuana"}
        breadCrumTitle={"Cannabis History"}
      />
      <HistoryList />
    </div>
  );
}

export default History;
