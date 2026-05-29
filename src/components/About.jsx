function About() {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-10 py-20"
    >

      <div className="grid md:grid-cols-2 gap-8">

        {/* Left Card */}

        <div className="
          bg-[#0B1220]
          p-8
          rounded-3xl
          border
          border-purple-500/20
        ">

          <p className="text-purple-400 uppercase text-sm tracking-widest">
            About Me
          </p>

          <h2 className="text-4xl font-bold mt-4">
            About Me
          </h2>

          <p className="mt-6 text-gray-400 leading-8">

            I'm Rishav Suryansh, a Final Year
            B.Tech Computer Science student
            at Graphic Era Hill University.

            <br /><br />

            Passionate about Artificial Intelligence,
            Machine Learning, Full Stack Development,
            and Secure Software Systems.

            <br /><br />

            I enjoy building innovative projects
            that solve real-world problems.

          </p>


        </div>

        {/* Right Card */}

        <div className="
          bg-[#0B1220]
          p-8
          rounded-3xl
          border
          border-purple-500/20
        ">

          <div className="space-y-6">

            <div>
              <p className="text-gray-500">
                Name
              </p>

              <p className="text-lg">
                Rishav Suryansh
              </p>
            </div>

            <div>
              <p className="text-gray-500">
                Email
              </p>

              <p>
                rishav.suryanshs2345@gmail.com
              </p>
            </div>

            <div>
              <p className="text-gray-500">
                Location
              </p>

              <p>
                Dehradun, India
              </p>
            </div>

            <div>
              <p className="text-gray-500">
                Contact no.
              </p>

              <p className="text-white-400">
                 8102154032
              </p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;