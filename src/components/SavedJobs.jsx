import { useEffect, useState } from "react";
import { db } from "../firebase.config";
import { doc, getDoc } from "firebase/firestore";
import JobCard from "../components/JobCard";

function SavedJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const toggleSaveJob = (jobId, isSaved) => {
    let savedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];

    if (isSaved) {
      savedJobs = savedJobs.filter((id) => id !== jobId);

  
      setJobs((prev) => prev.filter((job) => job.id !== jobId));
    } else {
      savedJobs.push(jobId);
    }

    localStorage.setItem("savedJobs", JSON.stringify(savedJobs));
  };

  useEffect(() => {
    const fetchSavedJobs = async () => {
      try {
        let savedIds = localStorage.getItem("savedJobs");

        try {
          savedIds = JSON.parse(savedIds);
          if (!Array.isArray(savedIds)) savedIds = [];
        } catch {
          savedIds = [];
        }

        const temp = [];

        for (let id of savedIds) {
          const docRef = doc(db, "jobs", id);
          const snap = await getDoc(docRef);

          if (snap.exists()) {
            temp.push({
              ...snap.data(),
              id: snap.id,
              postedOn: snap.data().postedOn.toDate()
            });
          }
        }

        setJobs(temp);
      } catch (err) {
        console.log(err);
      }

      setLoading(false);
    };

    fetchSavedJobs();
  }, []);

  return (
    <div className="max-w-[1500px] mx-auto px-4 py-10">

      <h1 className="text-3xl text-white font-bold mb-8 text-center">
         Saved Jobs
      </h1>

      {loading && (
        <div className="flex justify-center mt-10">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-400"></div>
        </div>
      )}

      {!loading && jobs.length === 0 && (
        <p className="text-center text-gray-300 text-lg">
          No saved jobs yet 😕
        </p>
      )}

      {!loading &&
        jobs.map((job) => (
          <JobCard
            key={job.id}
            {...job}
            toggleSaveJob={toggleSaveJob}
          />
        ))}

    </div>
  );
}

export default SavedJobs;
