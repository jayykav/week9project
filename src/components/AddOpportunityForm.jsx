import React, { useState } from "react";

const EMPTY_FORM = {
  title: "",
  organization: "",
  description: "",
  location: "",
  date: "",
  category: "",
};

const CATEGORY_OPTIONS = [
  "Community",
  "Education",
  "Environment",
  "Health",
  "Animals",
  "Seniors",
  "Youth",
  "Emergency Relief",
  "Arts & Culture",
  "Other",
];

/**
 * AddOpportunityForm
 * Modal form for creating a new volunteer opportunity.
 * Calls onAdd with the new opportunity object on submit.
 */
export default function AddOpportunityForm({ onAdd, onClose }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function validate() {
    const newErrors = {};
    ["title", "organization", "description", "location", "date", "category"].forEach(
      (field) => {
        if (!form[field].trim()) {
          newErrors[field] = "This field is required.";
        }
      }
    );
    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onAdd({
      id: `user-${Date.now()}`,
      title: form.title.trim(),
      organization: form.organization.trim(),
      description: form.description.trim(),
      location: form.location.trim(),
      date: form.date,
      category: form.category,
      isUserCreated: true,
    });

    setForm(EMPTY_FORM);
    setErrors({});
    onClose();
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <h2>Pin a new opportunity</h2>
        <p className="modal-card__subtitle">
          Share a volunteer opportunity with your community.
        </p>

        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="title">Title</label>
            <input
              id="title"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Weekend Park Cleanup"
            />
            {errors.title && <span style={{ color: "#C76B4A", fontSize: 12 }}>{errors.title}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="organization">Organization</label>
            <input
              id="organization"
              name="organization"
              value={form.organization}
              onChange={handleChange}
              placeholder="e.g. Green Valley Neighbors"
            />
            {errors.organization && <span style={{ color: "#C76B4A", fontSize: 12 }}>{errors.organization}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="What will volunteers be doing?"
            />
            {errors.description && <span style={{ color: "#C76B4A", fontSize: 12 }}>{errors.description}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="location">Location</label>
            <input
              id="location"
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="e.g. Powell, OH or Remote"
            />
            {errors.location && <span style={{ color: "#C76B4A", fontSize: 12 }}>{errors.location}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="date">Date</label>
            <input
              id="date"
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
            />
            {errors.date && <span style={{ color: "#C76B4A", fontSize: 12 }}>{errors.date}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              <option value="">Select a category</option>
              {CATEGORY_OPTIONS.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && <span style={{ color: "#C76B4A", fontSize: 12 }}>{errors.category}</span>}
          </div>

          <div className="form-actions">
            <button type="button" className="button-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="button-primary">
              Add opportunity
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
