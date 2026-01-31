import React from "react";

const Filters = ({
  searchText,
  setSearchText,
  location,
  setLocation,
  jobType,
  setJobType,
  sort,
  setSort,
}) => {
  return (
    <div className="filters">
      <input
        type="text"
        placeholder="Search by job title"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />

      <select value={location} onChange={(e) => setLocation(e.target.value)}>
        <option value="">All Locations</option>
        <option value="Remote">Remote</option>
        <option value="Bangalore">Bangalore</option>
        <option value="Pune">Pune</option>
      </select>

      <select value={jobType} onChange={(e) => setJobType(e.target.value)}>
        <option value="">All Types</option>
        <option value="Internship">Internship</option>
        <option value="Full-time">Full-time</option>
      </select>

      <select value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value="">No Sort</option>
        <option value="asc">Sort A–Z</option>
      </select>
    </div>
  );
};

export default Filters;
