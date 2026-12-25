import React from "react";
import "./style_navigation.css";

export const V2_URL = "https://scifr.fordelab.com/graphsnp";

const LegacyBanner = () => (
  <div className="legacy-banner" role="alert">
    <div className="legacy-banner-main">
      <span className="legacy-banner-title">
        Thank you for using GraphSNP v1. GraphSNP v2 is now available!
      </span>
      <span className="legacy-banner-text">
        In v2 you can create projects, resume your workspace and export reports.
      </span>
      <span className="legacy-banner-text">
        GraphSNP v1 will become a frozen legacy version on <b>July 1, 2027</b>.
      </span>
    </div>
    <a
      className="legacy-banner-link"
      href={V2_URL}
      target="_blank"
      rel="noopener noreferrer">
      Try GraphSNP v2 &rarr;
    </a>
  </div>
);

export default LegacyBanner;
