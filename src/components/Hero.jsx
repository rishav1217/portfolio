import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import profile from "../assets/images/profile.jpeg";

function Hero() {
return ( <section
   id="home"
   className="min-h-screen flex items-center"
 > <div className="max-w-6xl mx-auto px-1 grid md:grid-cols-2 gap-1 items-center">
    {/* LEFT SIDE */}

    <div>

      <h1 className="text-6xl font-bold leading-tight">
        Rishav
        <span className="block text-purple-500">
         Suryansh
        </span>
      </h1>

      <p className="mt-2 text-purple-400 text-xl font-medium">
         B.Tech Computer Science Student
      </p>

      <p className="mt-0 text-gray-400 leading-8 max-w-2xl">
        Final Year B.Tech Computer Science student passionate
        about building intelligent applications, full-stack web
        solutions, and secure software systems.
        
        Currently focused on AI-powered applications,
        computer vision and scalable software development.
      </p>

      <div className="flex gap-4 mt-5">

        <a
          href="#projects"
          className="
            bg-purple-600
            px-8
            py-3
            rounded-xl
            inline-block
            hover:bg-purple-700
            transition-all
          "
        >
          View My Work
        </a>

        <a
          href="/resume.pdf"
          download
          className="
            border
            border-purple-500
            px-8
            py-3
            rounded-xl
            inline-block
            hover:bg-purple-500/10
            transition-all
          "
        >
          Download Resume
        </a>

      </div>

      {/* Stats */}

      <div className="flex gap-10 mt-4">

        <div>
          <h3 className="text-3xl font-bold text-purple-400">
            3+
          </h3>
          <p className="text-gray-400">
            Projects
          </p>
        </div>

    

        <div>
          <h3 className="text-3xl font-bold text-purple-400">
            2026
          </h3>
          <p className="text-gray-400">
            Graduate
          </p>
        </div>

      </div>

      {/* Social Icons */}

      <div className="flex gap-2 mt-2 text-2xl">

        <a
          href="https://github.com/rishav1217"
          target="_blank"
          rel="noreferrer"
          className="
            p-3
            rounded-xl
            bg-[#0B1220]
            border
            border-purple-500/20
            hover:border-purple-500
            hover:scale-110
            transition-all
          "
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/rishav-suryansh-776882269/"
          target="_blank"
          rel="noreferrer"
          className="
            p-3
            rounded-xl
            bg-[#0B1220]
            border
            border-purple-500/20
            hover:border-purple-500
            hover:scale-110
            transition-all
          "
        >
          <FaLinkedin />
        </a>

        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=rishav.suryansh2345@gmail.com"
          target="_blank"
          rel="noreferrer"
          className="
            p-3
            rounded-xl
            bg-[#0B1220]
            border
            border-purple-500/20
            hover:border-purple-500
            hover:scale-110
            transition-all
          "
        >
          <FaEnvelope />
        </a>

      </div>

    </div>

    {/* RIGHT SIDE */}

    <div className="flex justify-center">

      <div className="relative">

        <div
          className="
            absolute
            inset-0
            bg-purple-600/30
            blur-3xl
            rounded-3xl
          "
        ></div>

        <div
          className="
            relative
            bg-gradient-to-br
            from-purple-600
            to-purple-900
            p-2
            rounded-3xl
          "
        >

          <img
            src={profile}
            alt="Rishav"
            className="
              w-[320px]
              rounded-3xl
            "
          />

        </div>

      </div>

    </div>

  </div>
</section>


);
}

export default Hero;
