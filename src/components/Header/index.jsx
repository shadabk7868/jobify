function Header() {
  return (
    <div className="mt-12 px-4 flex flex-col gap-6 items-center justify-center text-white text-center">

      <h1 className="flex flex-wrap justify-center items-center gap-3 max-w-5xl font-extrabold leading-tight">

        <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
          Find Your
        </span>

        <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-blue-400 ">
          Dream Job
        </span>

        <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
          Today
        </span>

      </h1>

      <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 max-w-2xl">
        Discover thousands of job opportunities tailored to your skills and passion.
      </p>

    </div>
  );
}

export default Header;