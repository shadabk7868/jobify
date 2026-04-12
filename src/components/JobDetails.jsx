import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase.config";
import { useEffect, useState } from "react";

function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);

  useEffect(() => {
    const fetchJob = async () => {
      const docRef = doc(db, "jobs", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setJob(docSnap.data());
      }
    };

    fetchJob();
  }, [id]);

  if (!job)
    return (
      <h2 className="text-white text-center mt-10 text-2xl">
        Loading...
      </h2>
    );

  return (
    <div className="min-h-screen bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 text-white px-6 md:px-20 py-10">

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-5xl font-bold">
          {job.title}
        </h1>
        <p className="text-xl text-blue-400 mt-2">
          {job.company}
        </p>
      </div>

      {/* META INFO */}
      <div className="flex flex-wrap gap-4 mb-8 text-sm md:text-base">
        <span className="bg-white/10 px-4 py-2 rounded-full">
          {job.type}
        </span>
        <span className="bg-white/10 px-4 py-2 rounded-full">
          {job.experience}
        </span>
        <span className="bg-white/10 px-4 py-2 rounded-full">
          {job.location}
        </span>
      </div>

      {/* JOB DESCRIPTION */}
      <div className="mb-10 max-w-3xl">
        <h2 className="text-2xl font-semibold mb-3">Job Description</h2>
        <p className="text-gray-300 leading-relaxed">
          We are looking for a passionate <b>{job.title}</b> to join our team at{" "}
          <b>{job.company}</b>. You will be responsible for building scalable and
          high-quality applications while collaborating with cross-functional teams.
        </p>
      </div>

      {/* RESPONSIBILITIES */}
      <div className="mb-10 max-w-3xl">
        <h2 className="text-2xl font-semibold mb-3">Responsibilities</h2>
        <ul className="list-disc ml-6 text-gray-300 space-y-2">
          <li>Develop and maintain high-quality applications</li>
          <li>Collaborate with designers and backend developers</li>
          <li>Write clean and efficient code</li>
          <li>Participate in code reviews and team discussions</li>
        </ul>
      </div>

      {/* SKILLS */}
      <div className="mb-10 max-w-3xl">
        <h2 className="text-2xl font-semibold mb-3">Required Skills</h2>
        <div className="flex flex-wrap gap-3">
          {job.skills.map((skill) => (
            <span
              key={skill}
              className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-md text-sm"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* APPLY BUTTON */}
      <div className="mt-10">
        <a
          href={job.job_link}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-md text-white font-semibold transition"
        >
          Apply Now
        </a>
      </div>

    </div>
  );
}

export default JobDetails;