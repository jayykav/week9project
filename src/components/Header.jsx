import React from "react";

/**
 * Header
 * Displays the site title/brand and quick summary stats
 * (total opportunities, remote opportunities).
 */
export default function Header({ totalCount, remoteCount }) {
  return (
    <header className="site-header">
      <div className="site-header__brand">
        <div className="site-header__pin" aria-hidden="true">
          📌
        </div>
        <div>
          <h1 className="site-header__title">The Volunteer Board</h1>
          <p className="site-header__subtitle">
            Find a way to help nearby — or pin up an opportunity of your own.
          </p>
        </div>
      </div>

      <div className="site-header__stats">
        <div className="stat">
          <div className="stat__value">{totalCount}</div>
          <div className="stat__label">Opportunities</div>
        </div>
        <div className="stat">
          <div className="stat__value">{remoteCount}</div>
          <div className="stat__label">Remote</div>
        </div>
      </div>
    </header>
  );
}
