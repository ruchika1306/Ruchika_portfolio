function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-primary text-center mb-12">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          <div>
            <p className="text-gray-700 leading-relaxed">
              I am a Computer Science Engineering student specializing in AI,
              passionate about building modern, responsive web applications.
              I focus on clean UI, structured components, and scalable frontend architecture.
            </p>
          </div>

          <div className="bg-lightgray p-6 rounded-xl shadow-md">
            <ul className="space-y-3 text-gray-700">
              <li><strong>Degree:</strong> B.Tech (CSE - AI)</li>
              <li><strong>Role:</strong> Aspiring Software Engineer</li>
              <li><strong>Focus:</strong> React & Frontend Development</li>
              <li><strong>Location:</strong> India</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;