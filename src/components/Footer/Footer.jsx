function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-black/20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-white">

          {/* Brand */}
          <div>
            <div className="text-2xl text-white font-extrabold tracking-wide cursor-pointer">
        Job<span className="text-blue-400">oard</span>
      </div>
            <p className="text-gray-300 mt-3 text-sm leading-relaxed">
              Helping developers find their dream jobs faster with a modern and
              easy-to-use job portal experience.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Quick Links</h3>

            <ul className="space-y-2 text-gray-300">
              <li className="hover:text-blue-400 cursor-pointer transition">Home</li>
              <li className="hover:text-blue-400 cursor-pointer transition">Jobs</li>
              <li className="hover:text-blue-400 cursor-pointer transition">Companies</li>
              <li className="hover:text-blue-400 cursor-pointer transition">Contact</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Contact</h3>

            <p className="text-gray-300">support@joboard.com</p>
            <p className="text-gray-300 mt-2">+91 9876543210</p>
          </div>

        </div>

        <div className="border-t border-white/10 mt-8 pt-5 text-center text-gray-400 text-sm">
          © 2026 Joboard. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;