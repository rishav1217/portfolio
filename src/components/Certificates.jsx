function Certificates() {
  const certificates = [
    "Adobe India Hackathon 2025 Participant",
    "CodSoft Web Development Internship",
    "GDG Solution Challenge Participant",
    "NPTEL Web Development Certification",
    "Machine Learning Projects & Research",
  ];

  return (
    <section
      id="certificates"
      className="max-w-6xl mx-auto px-8 py-16"
    >
      <h2 className="text-4xl font-bold mb-12">
        Certifications & Achievements
      </h2>

      <div
        className="
          bg-[#0B1220]
          rounded-3xl
          p-8
          border
          border-purple-500/20
        "
      >
        <ul className="space-y-6">

          {certificates.map((item, index) => (
            <li
              key={index}
              className="
                flex
                items-start
                gap-4
                text-lg
                hover:translate-x-2
                transition-all
                duration-300
              "
            >

              <div
                className="
                  w-4
                  h-4
                  mt-2
                  rounded-full
                  bg-purple-500
                  shadow-[0_0_15px_rgba(168,85,247,0.9)]
                "
              ></div>

              <span className="text-gray-300">
                {item}
              </span>

            </li>
          ))}

        </ul>
      </div>
    </section>
  );
}

export default Certificates;