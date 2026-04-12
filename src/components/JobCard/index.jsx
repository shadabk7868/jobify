import React, { useEffect, useState } from "react";
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";

function JobCard(props) {
  const navigate = useNavigate();

  const date1 = dayjs(Date.now());
  const diffInDays = date1.diff(props.postedOn, "day");

  const [saved, setSaved] = useState(false);

  
  useEffect(() => {
    let savedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];

    if (savedJobs.includes(props.id)) {
      setSaved(true);
    } else {
      setSaved(false);
    }
  }, [props.id]);

  const handleSave = (e) => {
    e.stopPropagation();

    props.toggleSaveJob(props.id, saved);
    setSaved(!saved);

    
    if (props.onUnsave && saved) {
      props.onUnsave(props.id);
    }
  };

  return (
    <div className="mx-4 md:mx-10 lg:mx-20 xl:mx-40 mb-6">

      <div
        onClick={() => navigate(`/job/${props.id}`)}
        className="bg-white rounded-2xl shadow-lg border border-gray-200 hover:border-blue-400 
        p-6 flex flex-col lg:flex-row justify-between gap-6 
        hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 cursor-pointer"
      >

        {/* LEFT */}
        <div className="flex flex-col gap-4 flex-1">

          <div>
            <h1 className="text-xl md:text-2xl font-bold text-gray-800">
              {props.title}
            </h1>

            <p className="text-blue-500 font-semibold mt-1">
              {props.company}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 text-sm text-gray-600">
            <span className="bg-gray-100 px-3 py-1 rounded-full">
              {props.type}
            </span>

            <span className="bg-gray-100 px-3 py-1 rounded-full">
              {props.experience}
            </span>

            <span className="bg-gray-100 px-3 py-1 rounded-full">
              {props.location}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {props.skills.map((skill) => (
              <span
                key={skill}
                className="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>

        </div>

        {/* RIGHT */}
        <div className="flex flex-col justify-between gap-4">

          <p className="text-gray-500 text-sm">
            Posted{" "}
            {diffInDays > 1
              ? `${diffInDays} days ago`
              : `${diffInDays} day ago`}
          </p>

          
          <button
            onClick={handleSave}
            className={`px-4 py-2 rounded-md text-sm font-semibold transition 
              ${saved
                ? "bg-green-500 text-white"
                : "bg-gray-200 text-black hover:bg-gray-300"}`}
          >
            {saved ? "❤️ Saved" : "🤍 Save"}
          </button>

          
          <a
            href={props.job_link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="bg-blue-600 hover:bg-blue-700 hover:scale-105 text-white px-8 py-3 rounded-lg font-semibold transition duration-300 shadow-md">
              Apply Now
            </button>
          </a>

        </div>

      </div>

    </div>
  );
}

export default JobCard;