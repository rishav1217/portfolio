const skills = [
  "React.js",
  "JavaScript",
  "HTML",
  "CSS",
  "java",
  "C++",
  "FastAPI",
  "Django",
  "Machine Learning",
  "MongoDB",
  "MySQL",
];

function Skills() {
  return (
    <section
  id="skills"
  className="max-w-7xl mx-auto px-10 py-24"
>
  <h2 className="text-4xl font-bold mb-5">
    My Skills
  </h2>

  <div className="grid md:grid-cols-4 gap-6">

    {skills.map((skill) => (
      <div
        key={skill}
        className="
          bg-[#0B1220]
          border
          border-purple-500/20
          rounded-3xl
          p-10
          text-center
          text-2xl
          font-semibold
          hover:border-purple-500
          hover:scale-105
          hover:shadow-[0_0_30px_rgba(168,85,247,0.4)]
          transition-all
          duration-300
        "
      >
        {skill}
      </div>
    ))}

  </div>
</section>
  );
}

export default Skills;