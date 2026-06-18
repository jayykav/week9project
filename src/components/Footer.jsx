import React from "react";

/**
 * Footer
 * Simple footer with attribution and data source info.
 */
export default function Footer() {
  return (
    <footer className="site-footer">
      <p>
        Opportunities sourced from the{" "}
        <a
          href="https://www.volunteerconnector.org/"
          target="_blank"
          rel="noreferrer"
        >
          Volunteer Connector
        </a>{" "}
        API, plus listings pinned by <strong>you</strong>.
      </p>
      <p>Built with React · Your listings are saved in this browser only.</p>
    </footer>
  );
}
