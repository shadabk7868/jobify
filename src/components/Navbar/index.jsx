import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div
      className=" sticky top-0 z-50 backdrop-blur-md bg-white/10 border-b border-white/20 shadow-md"
    >
      <div className="max-w-[1500px] mx-auto h-20 flex items-center justify-between px-4 sm:px-8 md:px-12 lg:px-20">

        {/* LOGO */}
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 text-white px-3 py-1 rounded-lg font-bold text-lg shadow-md">
            JB
          </div>

          <div className="text-3xl text-white font-extrabold tracking-wide cursor-pointer">
            Job<span className="text-blue-400">board</span>
          </div>
        </div>

        {/* NAV LINKS */}
        <div className="flex items-center gap-4">

          <Link to="/saved"
            className=" px-4 py-2 rounded-lg text-white border border-white/30 hover:bg-white/10 transition"
          >
            Saved Jobs
          </Link>

          <button
            className="px-5 py-2 rounded-lg border border-white/30 text-white hover:bg-white/10 transition"
          >
            Login
          </button>

          <button
            className="px-5 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow-md"
          >
            Sign Up
          </button>

        </div>

      </div>
    </div>
  );
}

export default Navbar;