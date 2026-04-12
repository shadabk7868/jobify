import { addDoc, collection, Timestamp } from "firebase/firestore";
import { db } from "./firebase.config";

export default function AddJobs() {

  const addJobsToFirebase = async () => {

    const titles = ["Frontend Developer", "Backend Developer", "Ios Developer", "Android Developer"];
    const companies = ["Google", "Microsoft", "Apple", "Amazon", "Netflix"];
    const locations = ["Remote", "Hybrid", "In-office"];
    const types = ["Full Time", "Part Time", "Contract"];
    const experienceLevels = ["Fresher", "Junior Level", "Mid Level", "Senior Level"];

    const skillsList = [
      ["React", "Javascript", "Tailwind"],
      ["Node.js", "MongoDB", "Express"],
      ["SwiftUI", "UIKit"],
      ["Kotlin", "Firebase"],
      ["Python", "Django"]
    ];

    try {
      for (let i = 0; i < 20; i++) {

        const job = {
          title: titles[Math.floor(Math.random() * titles.length)],
          company: companies[Math.floor(Math.random() * companies.length)],
          experience: experienceLevels[Math.floor(Math.random() * experienceLevels.length)],
          job_link: "https://example.com",
          location: locations[Math.floor(Math.random() * locations.length)],
          postedOn: Timestamp.fromDate(new Date()),
          skills: skillsList[Math.floor(Math.random() * skillsList.length)],
          type: types[Math.floor(Math.random() * types.length)]
        };

        await addDoc(collection(db, "jobs"), job);
      }

      alert("🔥 30 Jobs Added Successfully");

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <button
      onClick={addJobsToFirebase}
      className="bg-green-500 text-white px-6 py-3 rounded-md"
    >
      Add Bulk Jobs
    </button>
  );
}