import React, { useState } from 'react';

function SearchBar({ fetchJobsCustom }) {
  const [jobCriteria, setJobCriteria] = useState({
    title: "",
    location: "",
    experience: "",
    type: ""
  });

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
    <div className="flex flex-col sm:flex-col md:flex-row flex-wrap gap-4 my-10 justify-center px-4 md:px-10">

      <select onChange={handleChange} name="title" value={jobCriteria.title}
        className="w-full sm:w-full md:w-64 py-3 px-4 font-semibold bg-zinc-200 rounded-md">
        <option value="" hidden>Job role</option>
        <option value="Ios Developer">Ios Developer</option>
        <option value="Frontend Developer">Frontend Developer</option>
        <option value="Backend Developer">Backend Developer</option>
        <option value="Android Developer">Android Developer</option>
        <option value="Developer Advocate">Developer Advocate</option>
      </select>

      <select onChange={handleChange} name="type" value={jobCriteria.type}
        className="w-full sm:w-full md:w-64 py-3 px-4 font-semibold bg-zinc-200 rounded-md">
        <option value="" hidden>Job Type</option>
        <option value="Full Time">Full Time</option>
        <option value="Part Time">Part Time</option>
        <option value="Contract">Contract</option>
      </select>

      <select onChange={handleChange} name="location" value={jobCriteria.location}
        className="w-full sm:w-full md:w-64 py-3 px-4 font-semibold bg-zinc-200 rounded-md">
        <option value="" hidden>Location</option>
        <option value="Remote">Remote</option>
        <option value="In-office">In-Office</option>
        <option value="Hybrid">Hybrid</option>
      </select>

      <select onChange={handleChange} name="experience" value={jobCriteria.experience}
        className="w-full sm:w-full md:w-64 py-3 px-4 font-semibold bg-zinc-200 rounded-md">
        <option value="" hidden>Experience</option>
        <option value="Fresher">Fresher</option>
        <option value="Junior Level">Junior Level</option>
        <option value="Mid Level">Mid Level</option>
        <option value="Senior Level">Senior Level</option>
      </select>

      <button
        onClick={search}
        className="w-full sm:w-full md:w-64 bg-blue-600 py-3 font-bold text-white rounded-md">
        Search
      </button>

    </div>
  );
}

export default SearchBar;