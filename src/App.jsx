import Navbar from './components/navbar'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import JobCard from './components/JobCard'
// import JobDummyData from '../JobDummyData'
import { collection, query, orderBy, where, getDocs } from "firebase/firestore"
import { db } from "./firebase.config"
import './App.css'
import { useEffect, useState } from 'react'

function App() {
  const [jobs, setJobs] = useState([])
  const [customSearch, setCustomSearch] = useState(false)
  const [loading, setLoading] = useState(false);

  const fetchJobs = async () => {
    setLoading(true);
    setCustomSearch(false);

    const tempJobs = [];

    const jobRef = query(collection(db, "jobs"));
    const q = query(jobRef, orderBy("postedOn", "desc"));

    const req = await getDocs(q);

    req.forEach((job) => {
      tempJobs.push({
        ...job.data(),
        id: job.id,
        postedOn: job.data().postedOn.toDate(),
      });
    });

    setJobs(tempJobs);
    setLoading(false);
  };

  const fetchJobsCustom = async (jobCriteria) => {
    setLoading(true);
    setCustomSearch(true);

    let filters = [];

    if (jobCriteria.title) {
      filters.push(where("title", "==", jobCriteria.title));
    }

    if (jobCriteria.type) {
      filters.push(where("type", "==", jobCriteria.type));
    }

    if (jobCriteria.location) {
      filters.push(where("location", "==", jobCriteria.location));
    }

    if (jobCriteria.experience) {
      filters.push(where("experience", "==", jobCriteria.experience));
    }

    const q = query(
      collection(db, "jobs"),
      ...filters
    );

    const req = await getDocs(q);

    const tempJobs = [];

    req.forEach((job) => {
      tempJobs.push({
        ...job.data(),
        id: job.id,
        postedOn: job.data().postedOn.toDate()
      });
    });

    tempJobs.sort((a, b) => b.postedOn - a.postedOn);

    setJobs(tempJobs);
    setLoading(false);
  };



  useEffect(() => {
    fetchJobs()
  }, [])
  return (
    <>
      <div>
        <Navbar />
        <Header />
        <SearchBar fetchJobsCustom={fetchJobsCustom} />

        {customSearch && (
          <button onClick={fetchJobs} className="flex justify-end w-full pr-20 mb-2">
            <p className="bg-red-500 py-2 px-4 rounded-md text-white">
              Clear Filter
            </p>
          </button>
        )}

        {loading && (
          <h2 className="text-center text-white text-2xl">
            Loading Jobs...
          </h2>
        )}

        {!loading && jobs.length === 0 && (
          <h2 className="text-center text-red-400 text-2xl">
            No Jobs Found
          </h2>
        )}

        {!loading &&
          jobs.map((job) => (
            <JobCard key={job.id} {...job} />
          ))}

      </div>
    </>
  )
}

export default App
