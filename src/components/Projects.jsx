function Projects() {
  return (
    <section id="projects" className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-primary text-center mb-12">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          <div className="bg-lightgray p-6 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition transform duration-300">
            <h3 className="text-xl font-semibold text-primary mb-3">
              Personal Expense Tracker
            </h3>
            <p className="text-gray-700 mb-4">
              Built a responsive expense tracking application with real-time calculations, categorized inputs, and optimized state management using React.
            </p>
            <a href="#" className="text-primary font-medium hover:underline">GitHub</a>
          </div>

          <div className="bg-lightgray p-6 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition transform duration-300">
            <h3 className="text-xl font-semibold text-primary mb-3">
              Portfolio Website
            </h3>
            <p className="text-gray-700 mb-4">
              Fully responsive portfolio built using React and Tailwind CSS.
            </p>
            <a href="#" className="text-primary font-medium hover:underline">GitHub</a>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Projects;