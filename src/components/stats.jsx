function Stats() {
  return (
    <div className="mt-14 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">

        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 text-center shadow-lg">
          <h2 className="text-3xl font-bold text-blue-400">500+</h2>
          <p className="text-gray-300 mt-2">Jobs Posted</p>
        </div>

        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 text-center shadow-lg">
          <h2 className="text-3xl font-bold text-blue-400">100+</h2>
          <p className="text-gray-300 mt-2">Companies Hiring</p>
        </div>

        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 text-center shadow-lg">
          <h2 className="text-3xl font-bold text-blue-400">10K+</h2>
          <p className="text-gray-300 mt-2">Active Applicants</p>
        </div>

      </div>
    </div>
  );
}

export default Stats;