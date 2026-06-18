import React from "react";
import OpportunityCard from "./OpportunityCard";

/**
 * OpportunityList
 * Renders a grid of OpportunityCards, or a status message
 * when loading, errored, or empty.
 */
export default function OpportunityList({
  opportunities,
  loading,
  error,
  onDelete,
  emptyMessage,
}) {
  if (loading) {
    return <div className="status-message">Loading opportunities…</div>;
  }

  if (error) {
    return (
      <div className="status-message status-message--error">
        Unable to load volunteer opportunities
      </div>
    );
  }

  if (opportunities.length === 0) {
    return (
      <div className="status-message">
        {emptyMessage || "No opportunities found."}
      </div>
    );
  }

  return (
    <div className="opportunity-grid">
      {opportunities.map((opp) => (
        <OpportunityCard key={opp.id} opportunity={opp} onDelete={onDelete} />
      ))}
    </div>
  );
}
