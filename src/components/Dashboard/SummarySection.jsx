// src/components/Dashboard/SummarySection.jsx
import React from "react";
import { GainCard } from "./GainCard";

export const SummarySection = ({
  initialGains,
  postGains,
  preTotal,
  postTotal,
  savings,
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
      <GainCard title="Pre Harvesting" gains={initialGains} total={preTotal} />
      <GainCard
        title="After Harvesting"
        gains={postGains || initialGains}
        total={postTotal}
        isAfter={true}
        savings={savings}
      />
    </div>
  );
};
