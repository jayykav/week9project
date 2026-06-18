// lib/opportunityStats.js
// Business logic helpers for the Volunteer Opportunity Board.

/**
 * Returns the total number of opportunities in a list.
 */
export function getTotalOpportunities(opportunities) {
  return opportunities.length;
}

/**
 * Counts how many opportunities are remote / online.
 * Works with both API opportunities (remote_or_online boolean)
 * and user-created opportunities (location === "Remote" / "Online").
 */
export function getRemoteCount(opportunities) {
  return opportunities.filter((opp) => isRemote(opp)).length;
}

/**
 * Determines whether a single opportunity is remote/online.
 */
export function isRemote(opportunity) {
  if (typeof opportunity.remote_or_online === "boolean") {
    return opportunity.remote_or_online;
  }
  const location = (opportunity.location || "").toLowerCase();
  return location.includes("remote") || location.includes("online");
}

/**
 * Returns counts of opportunities grouped by category name.
 * Useful for building category filter dropdowns / summaries.
 */
export function getCategoryCounts(opportunities) {
  const counts = {};
  opportunities.forEach((opp) => {
    const category = getCategoryName(opp);
    if (!category) return;
    counts[category] = (counts[category] || 0) + 1;
  });
  return counts;
}

/**
 * Extracts a readable category name from an opportunity,
 * handling both the API shape (activities array) and
 * user-created opportunities (plain category string).
 */
export function getCategoryName(opportunity) {
  if (opportunity.category) return opportunity.category;
  if (Array.isArray(opportunity.activities) && opportunity.activities.length > 0) {
    return opportunity.activities[0].name;
  }
  return "General";
}

/**
 * Filters a list of opportunities by a search term, matching against
 * title, organization name, description, category, and location.
 */
export function searchOpportunities(opportunities, term) {
  const query = term.trim().toLowerCase();
  if (!query) return opportunities;

  return opportunities.filter((opp) => {
    const title = (opp.title || "").toLowerCase();
    const org = getOrganizationName(opp).toLowerCase();
    const description = (opp.description || "").toLowerCase();
    const category = getCategoryName(opp).toLowerCase();
    const location = getLocationLabel(opp).toLowerCase();

    return (
      title.includes(query) ||
      org.includes(query) ||
      description.includes(query) ||
      category.includes(query) ||
      location.includes(query)
    );
  });
}

/**
 * Extracts the organization name from either API or user-created shapes.
 */
export function getOrganizationName(opportunity) {
  if (opportunity.organization) {
    if (typeof opportunity.organization === "string") return opportunity.organization;
    if (opportunity.organization.name) return opportunity.organization.name;
  }
  return "Independent / Community";
}

/**
 * Builds a human-friendly location label.
 */
export function getLocationLabel(opportunity) {
  if (isRemote(opportunity)) return "Remote / Online";
  if (opportunity.location) return opportunity.location;
  if (Array.isArray(opportunity.audience?.tags) && opportunity.audience.tags.length) {
    return opportunity.audience.tags.join(", ");
  }
  return "Location not specified";
}

/**
 * Formats a date string into a short readable form.
 * Falls back gracefully if the date is missing or invalid.
 */
export function formatDate(dateString) {
  if (!dateString) return "Date flexible";
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
