import React, { useState } from "react";
import jobsData from "./data/jobs";
import JobCard from "./components/JobCard";
import Filters from "./components/Filters";
import "./App.css";

const App = () => {
  const [searchText, setSearchText] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("");
  const [sort, setSort] = useState("");

  let filteredJobs = jobsData
    .filter((job) =>
      job.title.toLowerCase().includes(searchText.toLowerCase())
    )
    .filter((job) => (location ? job.location === location : true))
    .filter((job) => (jobType ? job.type === jobType : true));

  if (sort === "asc") {
    filteredJobs = [...filteredJobs].sort((a, b) =>
      a.title.localeCompare(b.title)
    );
  }

  return (
    <div className="container">
      <h1>Job Listings</h1>

      <Filters
        searchText={searchText}
        setSearchText={setSearchText}
        location={location}
        setLocation={setLocation}
        jobType={jobType}
        setJobType={setJobType}
        sort={sort}
        setSort={setSort}
      />

      <div className="job-list">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              searchText={searchText}
            />
          ))
        ) : (
          <p>No jobs found</p>
        )}
      </div>
    </div>
  );
};

export default App;
