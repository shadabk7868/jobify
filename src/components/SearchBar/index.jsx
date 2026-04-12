import React, { useState } from 'react';

function SearchBar({ fetchJobsCustom, jobCriteria, setJobCriteria }) {

  const handleChange = (e) => {
    setJobCriteria((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value
    }));
  };

  const search = async () => {
    await fetchJobsCustom(jobCriteria);
  };

  return (
    <div className="px-4 md:px-10 mt-12 mb-10">

      <div className="max-w-7xl mx-auto bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl rounded-2xl p-6">

        <div className="flex flex-col lg:flex-row flex-wrap gap-4 justify-center">

          <select
            onChange={handleChange}
            name="title"
            value={jobCriteria.title}
            className="flex-1 min-w-[220px] py-3 px-4 rounded-xl bg-white text-black font-medium outline-none"
          >
            <option value="" hidden>Job Role</option>
            <option value="Ios Developer">Ios Developer</option>
            <option value="Frontend Developer">Frontend Developer</option>
            <option value="Backend Developer">Backend Developer</option>
            <option value="Android Developer">Android Developer</option>
            <option value="Developer Advocate">Developer Advocate</option>
          </select>

          <select
            onChange={handleChange}
            name="type"
            value={jobCriteria.type}
            className="flex-1 min-w-[220px] py-3 px-4 rounded-xl bg-white text-black font-medium outline-none"
          >
            <option value="" hidden>Job Type</option>
            <option value="Full Time">Full Time</option>
            <option value="Part Time">Part Time</option>
            <option value="Contract">Contract</option>
          </select>

          <select
            onChange={handleChange}
            name="location"
            value={jobCriteria.location}
            className="flex-1 min-w-[220px] py-3 px-4 rounded-xl bg-white text-black font-medium outline-none"
          >
            <option value="" hidden>Location</option>
            <option value="Remote">Remote</option>
            <option value="In-office">In-office</option>
            <option value="Hybrid">Hybrid</option>
          </select>

          <select
            onChange={handleChange}
            name="experience"
            value={jobCriteria.experience}
            className="flex-1 min-w-[220px] py-3 px-4 rounded-xl bg-white text-black font-medium outline-none"
          >
            <option value="" hidden>Experience</option>
            <option value="Fresher">Fresher</option>
            <option value="Junior Level">Junior Level</option>
            <option value="Mid Level">Mid Level</option>
            <option value="Senior Level">Senior Level</option>
          </select>

          <button
            onClick={search}
            disabled={
              !jobCriteria.title &&
              !jobCriteria.type &&
              !jobCriteria.location &&
              !jobCriteria.experience
            }
            className="w-full sm:w-full md:w-64 bg-blue-600 py-3 font-bold text-white rounded-md 
  hover:bg-blue-700 hover:scale-105 transition duration-300 disabled:bg-gray-400"
          >
            Search Jobs
          </button>

        </div>

      </div>

    </div>
  );
}

export default SearchBar;