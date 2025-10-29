import React from "react";
import "./Card.css";

const Card = (props) => {
  return (
    <div className="job-card">
      <div className="job-header">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"
          alt="Amazon Logo"
        />
        <button className="save-btn">Save</button>
      </div>

      <div className="company-name">
        {props.name} <span className="posted">5 days ago</span>
      </div>

      <div className="job-title">{props.job}</div>

      <div className="tags">
        <div className="tag">Part Time</div>
        <div className="tag">Senior Level</div>
      </div>

      <div className="job-footer">
        <div>
          <div className="salary">${props.salary}/hr</div>
          <div className="location">Mumbai, India</div>
        </div>
        <button className="apply-btn">Apply Now</button>
      </div>
    </div>
  );
};

export default Card;
