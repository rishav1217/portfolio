function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#050816]/90 backdrop-blur-md border-b border-purple-500/10">

      <div className="max-w-7xl mx-auto px-3 py-3 flex justify-between items-center">

        {/* Logo */}

        <a
          href="#home"
          className="text-2xl font-bold text-white"
        >
          <h1 className="text-xl font-bold">
  PORTFOLIO
  <span className="text-purple-500">.</span>
</h1>
        </a>

        {/* Navigation */}

        <ul className="hidden md:flex items-center gap-8 text-gray-300">

          <li>
            <a
              href="#home"
              className="hover:text-purple-400 transition-all"
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#skills"
              className="hover:text-purple-400 transition-all"
            >
              Skills
            </a>
          </li>

          <li>
            <a
              href="#projects"
              className="hover:text-purple-400 transition-all"
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href="#about"
              className="hover:text-purple-400 transition-all"
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#certificates"
              className="hover:text-purple-400 transition-all"
            >
              Certificates
            </a>
          </li>

        </ul>

      </div>

    </nav>
  );
}

export default Navbar;