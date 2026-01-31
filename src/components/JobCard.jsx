import React from "react";

const JobCard = ({ job, searchText }) => {
  const highlightText = (text) => {
    if (!searchText) return text;

    const regex = new RegExp(`(${searchText})`, "gi");

    return text.split(regex).map((part, index) =>
      part.toLowerCase() === searchText.toLowerCase() ? (
        <span key={index} style={{ backgroundColor: "yellow" }}>
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  return (
    <div className="job-card">
      <h3>{highlightText(job.title)}</h3>
      <p><strong>Company:</strong> {job.company}</p>
      <p><strong>Location:</strong> {job.location}</p>
      <p><strong>Type:</strong> {job.type}</p>
    </div>
  );
};

export default JobCard;
