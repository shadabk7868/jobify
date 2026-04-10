import React from "react";
import dayjs from 'dayjs';

function JobCard(props) {
  const date1 = dayjs(Date.now());
  const diffInDays = date1.diff(props.postedOn, 'day');

  return (
    <div className="mx-4 md:mx-10 lg:mx-20 xl:mx-40 mb-4">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 px-6 py-4 bg-zinc-200 border border-black rounded-md shadow-lg hover:border-blue-500 hover:translate-y-1 hover:scale-[1.02] transition">

        <div className="flex flex-col items-start gap-3 w-full">
          <h1 className="text-lg md:text-xl font-semibold">
            {props.title} - {props.company}
          </h1>

          <p className="text-sm md:text-base">
            {props.type} &#x2022; {props.experience} &#x2022; {props.location}
          </p>

          <div className="flex flex-wrap gap-2">
            {props.skills.map((skill) => (
              <p
                key={skill}
                className="text-gray-500 py-1 px-2 border rounded-md border-black text-sm">
                {skill}
              </p>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full lg:w-auto">
          <p className="text-gray-500 text-sm md:text-base">
            Posted {diffInDays > 1 ? `${diffInDays} days` : `${diffInDays} day`} ago
          </p>

          <a
            href={props.job_link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 border border-blue-500 px-8 py-2 rounded-md hover:bg-blue-500 hover:text-white transition"
          >
            Apply
          </a>
        </div>

      </div>
    </div>
  );
}

export default JobCard;
