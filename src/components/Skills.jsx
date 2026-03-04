function Skills() {
  return (
    <section id="skills" className="py-20 bg-lightgray border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-primary text-center mb-12">
          Skills
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition transform duration-300">
            <h3 className="text-xl font-semibold text-primary mb-4">Frontend</h3>
            <p className="text-gray-700">HTML, CSS, JavaScript, React, Tailwind CSS</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition transform duration-300">
            <h3 className="text-xl font-semibold text-primary mb-4">Programming</h3>
            <p className="text-gray-700">C, C++, Python</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition transform duration-300">
            <h3 className="text-xl font-semibold text-primary mb-4">Tools</h3>
            <p className="text-gray-700">Git, GitHub, VS Code, Figma</p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Skills;