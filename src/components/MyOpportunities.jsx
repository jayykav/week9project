import React from "react";
import OpportunityList from "./OpportunityList";

/**
 * MyOpportunities
 * Displays the section of opportunities the user has created
 * locally and persisted to localStorage.
 */
export default function MyOpportunities({ opportunities, onDelete }) {
  return (
    <section>
      <div className="section-heading">
        <h2>Your Listings</h2>
        <span className="section-heading__meta">
          Saved to this browser ({opportunities.length})
        </span>
      </div>
      <OpportunityList
        opportunities={opportunities}
        loading={false}
        error={null}
        onDelete={onDelete}
        emptyMessage="You haven't added any opportunities yet. Click 'Pin an Opportunity' to add one."
      />
    </section>
  );
}
