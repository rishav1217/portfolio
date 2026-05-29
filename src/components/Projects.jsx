import { FaGithub } from "react-icons/fa";


import medisyncImg from "../assets/projects/medisync.jpg";

const projects = [

{
    title: "MediSync",
    tech: "React • PHP • MySQL • AI Chatbot",
    description:
      "Healthcare management system with appointment booking, billing, authentication and AI assistance.",
    github: "https://github.com/rishav1217/medisync-project",
    image: medisyncImg,
  },
{
title: "Facial Landmark Detection",
tech: "Python • Machine Learning • Computer Vision",
description:
"Detect facial landmarks and feature points using image processing and machine learning techniques.",
github: "#",
},
{
title: "Secure File System",
tech: "C • GTK • Huffman Coding • Encryption",
description:
"File compression and encryption system with secure storage and GUI support.",
github: "#",
},
];

function Projects() {
return ( <section
   id="projects"
   className="max-w-6xl mx-auto px-8 py-16"
 > <h2 className="text-4xl font-bold mb-5">
Projects </h2>
  <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6">

    {projects.map((project) => (
      <div
        key={project.title}
        className="
          bg-[#0B1220]
          rounded-3xl
          overflow-hidden
          border
          border-purple-500/20
          hover:border-purple-500
          hover:-translate-y-2
          transition-all
          duration-300
        "
      >

        {/* Project Banner */}
        <img
  src={project.image}
  alt={project.title}
  className="
    w-full
    h-48
    object-cover
  "
/>
        <div className="p-5">

          <h3 className="text-xl font-bold">
            {project.title}
          </h3>

          <p className="text-purple-400 mt-2 min-h-[60px]">
            {project.tech}
          </p>

          <p className="text-gray-400 leading-6 min-h-[120px]">
            {project.description}
          </p>

          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="
              mt-4
              inline-flex
              items-center
              gap-1
              px-2
              py-1
              rounded-xl
              border
              border-purple-500
              hover:bg-purple-500
              transition-all
            "
          >
            <FaGithub />
            View Project
          </a>

        </div>

      </div>
    ))}

  </div>
</section>

);
}

export default Projects;
