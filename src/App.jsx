import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import OpportunityList from "./components/OpportunityList";
import AddOpportunityForm from "./components/AddOpportunityForm";
import MyOpportunities from "./components/MyOpportunities";
import Footer from "./components/Footer";
import { loadMyOpportunities, saveMyOpportunities } from "./lib/storage";
import {
  getTotalOpportunities,
  getRemoteCount,
  searchOpportunities,
} from "./lib/opportunityStats";

const API_URL = "https://www.volunteerconnector.org/api/search/";

export default function App() {
  const [apiOpportunities, setApiOpportunities] = useState([]);
  const [myOpportunities, setMyOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);

  // Fetch volunteer opportunities from the API on page load.
  useEffect(() => {
    let isMounted = true;

    async function fetchOpportunities() {
      setLoading(true);
      setError(false);
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Network response was not ok");
        const data = await response.json();
        const results = Array.isArray(data.results) ? data.results : [];
        if (isMounted) setApiOpportunities(results);
      } catch (err) {
        console.error("Failed to fetch volunteer opportunities", err);
        if (isMounted) setError(true);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchOpportunities();
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    setMyOpportunities(loadMyOpportunities());
  }, []);

  function handleAddOpportunity(newOpportunity) {
    const updated = [newOpportunity, ...myOpportunities];
    setMyOpportunities(updated);
    saveMyOpportunities(updated);
  }

  function handleDeleteOpportunity(id) {
    const updated = myOpportunities.filter((opp) => opp.id !== id);
    setMyOpportunities(updated);
    saveMyOpportunities(updated);
  }

  const allOpportunities = [...myOpportunities, ...apiOpportunities];
  const filteredApi = searchOpportunities(apiOpportunities, searchTerm);
  const filteredMine = searchOpportunities(myOpportunities, searchTerm);

  const totalCount = getTotalOpportunities(allOpportunities);
  const remoteCount = getRemoteCount(allOpportunities);

  return (
    <div className="app-shell">
      <Header totalCount={totalCount} remoteCount={remoteCount} />

      <div className="controls">
        <input
          className="search-input"
          type="search"
          placeholder="Search by title, organization, category, or location…"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          aria-label="Search opportunities"
        />
        <button className="add-button" onClick={() => setShowForm(true)}>
          + Pin an Opportunity
        </button>
      </div>

      <MyOpportunities
        opportunities={filteredMine}
        onDelete={handleDeleteOpportunity}
      />

      <div className="section-heading">
        <h2>From Volunteer Connector</h2>
        <span className="section-heading__meta">
          {!loading && !error && `${filteredApi.length} opportunities`}
        </span>
      </div>
      <OpportunityList
        opportunities={filteredApi}
        loading={loading}
        error={error}
        onDelete={() => {}}
        emptyMessage="No opportunities match your search."
      />

      <Footer />

      {showForm && (
        <AddOpportunityForm
          onAdd={handleAddOpportunity}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}
