import Navbar from './components/navbar'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import JobCard from './components/JobCard'
import Stats from './components/stats'
import Footer from './components/Footer/Footer'
import { Routes, Route } from "react-router-dom";

import JobDetails from './components/JobDetails'
import SavedJobs from './components/SavedJobs'

import { collection, query, orderBy, where, getDocs } from "firebase/firestore"
import { db } from "./firebase.config"

import './App.css'
import { useEffect, useState } from 'react'

function App() {
  const [allJobs, setAllJobs] = useState([])
  const [customSearch, setCustomSearch] = useState(false)
  const [loading, setLoading] = useState(false)

  const [currentPage, setCurrentPage] = useState(1)
  const jobsPerPage = 4

  const [jobCriteria, setJobCriteria] = useState({
    title: "",
    location: "",
    experience: "",
    type: ""
  })


  const fetchJobs = async () => {
    setLoading(true)
    try {
      const q = query(
        collection(db, "jobs"),
        orderBy("postedOn", "desc")
      )

      const req = await getDocs(q)

      const tempJobs = []

      req.forEach((doc) => {
        tempJobs.push({
          ...doc.data(),
          id: doc.id,
          postedOn: doc.data().postedOn.toDate()
        })
      })

      setAllJobs(tempJobs)
      setCurrentPage(1)
    } catch (err) {
      console.log(err)
    }
    setLoading(false)
  }

  const fetchJobsCustom = async (jobCriteria) => {
    setLoading(true)
    setCustomSearch(true)

    try {
      let filters = []

      if (jobCriteria.title) {
        filters.push(where("title", "==", jobCriteria.title))
      }

      if (jobCriteria.type) {
        filters.push(where("type", "==", jobCriteria.type))
      }

      if (jobCriteria.location) {
        filters.push(where("location", "==", jobCriteria.location))
      }

      if (jobCriteria.experience) {
        filters.push(where("experience", "==", jobCriteria.experience))
      }

      const q = query(
        collection(db, "jobs"),
        ...filters,
        orderBy("postedOn", "desc")
      )

      const req = await getDocs(q)

      const tempJobs = []

      req.forEach((doc) => {
        tempJobs.push({
          ...doc.data(),
          id: doc.id,
          postedOn: doc.data().postedOn.toDate()
        })
      })

      setAllJobs(tempJobs)
      setCurrentPage(1)
    } catch (err) {
      console.log(err)
    }

    setLoading(false)
  }

  useEffect(() => {
    fetchJobs()
  }, [])

  const toggleSaveJob = (jobId, isSaved) => {
    let savedJobs = JSON.parse(localStorage.getItem("savedJobs")) || []

    if (isSaved) {
      savedJobs = savedJobs.filter((id) => id !== jobId)
    } else {
      savedJobs.push(jobId)
    }

    localStorage.setItem("savedJobs", JSON.stringify(savedJobs))
  }


  const indexOfLastJob = currentPage * jobsPerPage
  const indexOfFirstJob = indexOfLastJob - jobsPerPage
  const currentJobs = allJobs.slice(indexOfFirstJob, indexOfLastJob)

  const totalPages = Math.ceil(allJobs.length / jobsPerPage)

  return (
    <div className="min-h-screen bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900">

      <Navbar />

      <Routes>

        {/* HOME */}
        <Route path="/" element={
          <div className="max-w-[1500px] mx-auto px-4">

            <Header />
            <Stats />

            <div className="mt-10">
              <SearchBar
                fetchJobsCustom={fetchJobsCustom}
                jobCriteria={jobCriteria}
                setJobCriteria={setJobCriteria}
              />
            </div>

            {/* CLEAR FILTER */}
            {customSearch && (
              <div className="flex justify-end mt-4 mb-6">
                <button
                  onClick={() => {
                    setJobCriteria({
                      title: "",
                      location: "",
                      experience: "",
                      type: ""
                    })
                    setCustomSearch(false)
                    fetchJobs()
                  }}
                  className="bg-red-500 hover:bg-red-600 py-2 px-4 rounded-md text-white"
                >
                  Clear Filter
                </button>
              </div>
            )}

            {/* LOADING */}
            {loading && (
              <div className="flex justify-center mt-10">
                <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-400"></div>
              </div>
            )}

            {/* EMPTY */}
            {!loading && currentJobs.length === 0 && (
              <h2 className="text-center text-red-400 text-2xl mt-10">
                😕 No jobs found
              </h2>
            )}

            {/* JOB LIST */}
            <div className="pb-10">
              {!loading &&
                currentJobs.map((job) => (
                  <JobCard
                    key={job.id}
                    {...job}
                    toggleSaveJob={toggleSaveJob}
                  />
                ))}
            </div>

            {/* PAGINATION */}
            {!loading && allJobs.length > 0 && (
              <div className="flex justify-center items-center gap-4 mb-10">

                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((prev) => prev - 1)}
                  className="bg-gray-600 disabled:bg-gray-400 px-4 py-2 rounded text-white"
                >
                  Prev
                </button>

                <span className="text-white">
                  Page {currentPage} of {totalPages}
                </span>

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((prev) => prev + 1)}
                  className="bg-blue-600 disabled:bg-gray-400 px-4 py-2 rounded text-white"
                >
                  Next
                </button>

              </div>
            )}

          </div>
        } />

        <Route path="/job/:id" element={<JobDetails />} />

        <Route path="/saved" element={<SavedJobs />} />

      </Routes>

      <Footer />

    </div>
  )
}

export default App