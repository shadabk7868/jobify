import { addDoc, collection, Timestamp } from "firebase/firestore";
import { db } from "./firebase.config";

export default function AddJobs() {

    const addJobsToFirebase = async () => {

        const jobs = [
            {
                title: "Frontend Developer",
                company: "Google",
                experience: "Junior Level",
                job_link: "https://careers.google.com",
                location: "Remote",
                postedOn: Timestamp.fromDate(new Date()),
                skills: ["React", "Javascript", "Tailwind"],
                type: "Full Time"
            },

            {
                title: "Backend Developer",
                company: "Microsoft",
                experience: "Mid Level",
                job_link: "https://careers.microsoft.com",
                location: "Hybrid",
                postedOn: Timestamp.fromDate(new Date()),
                skills: ["Node.js", "MongoDB", "Express"],
                type: "Part Time"
            },

            {
                title: "Ios Developer",
                company: "Apple",
                experience: "Mid Level",
                job_link: "https://jobs.apple.com/en-in",
                location: "Remote",
                postedOn: Timestamp.fromDate(new Date()),
                skills: ["SwiftUI", "UIKit", "Core Data"],
                type: "Full Time"
            },

            {
                title: "Android Developer",
                company: "Amazon",
                experience: "Senior Level",
                job_link: "https://amazon.jobs",
                location: "In-office",
                postedOn: Timestamp.fromDate(new Date()),
                skills: ["Kotlin", "Jetpack", "Firebase"],
                type: "Contract"
            }
        ];

        try {

            for (let job of jobs) {
                await addDoc(collection(db, "jobs"), job);
            }

            alert("Jobs Added Successfully");

        } catch (error) {
            console.log(error);
        }
    };

    return (
        <button
            onClick={addJobsToFirebase}
            className="bg-green-500 text-white px-6 py-3 rounded-md"
        >
            Add Dummy Jobs
        </button>
    );
}