import React from "react";
import {
  getOrganizationName,
  getCategoryName,
  getLocationLabel,
  isRemote,
  formatDate,
} from "../lib/opportunityStats";

/**
 * OpportunityCard
 * Renders a single volunteer opportunity (from the API or
 * created by the user). Shows a delete button only for
 * user-created opportunities.
 */
export default function OpportunityCard({ opportunity, onDelete }) {
  const remote = isRemote(opportunity);
  const dateLabel = opportunity.dates
    ? formatDate(opportunity.dates)
    : formatDate(opportunity.date);

  return (
    <article className="opportunity-card">
      {opportunity.isUserCreated && (
        <span className="badge--mine">Your listing</span>
      )}

      <div className="opportunity-card__top">
        <h3 className="opportunity-card__title">{opportunity.title}</h3>
      </div>

      <div className="opportunity-card__org">{getOrganizationName(opportunity)}</div>

      <p className="opportunity-card__description">
        {opportunity.description || "No description provided."}
      </p>

      <div className="opportunity-card__tags">
        <span className="tag">{getCategoryName(opportunity)}</span>
        {remote ? (
          <span className="tag tag--remote">Remote / Online</span>
        ) : (
          <span className="tag">{getLocationLabel(opportunity)}</span>
        )}
        <span className="tag tag--date">{dateLabel}</span>
      </div>

      {opportunity.isUserCreated && (
        <div className="opportunity-card__footer">
          <span>Added by you</span>
          <button
            className="delete-button"
            onClick={() => onDelete(opportunity.id)}
          >
            Delete
          </button>
        </div>
      )}
    </article>
  );
}
