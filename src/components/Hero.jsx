function Hero() {
  return (
    <section className="pt-32 pb-20 bg-lightgray">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-10">

          <img
            src="/profile.jpeg"
            alt="Profile"
            className="w-48 h-48 rounded-full object-cover border-4 border-primary shadow-lg"
          />

          <div className="text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-bold text-primary leading-tight">
              Frontend Developer | B.Tech Student
            </h2>

            <p className="mt-4 text-gray-700 text-lg max-w-xl">
              Computer Science Engineering student specializing in AI,
              aspiring software engineer and Web Developer.
            </p>

            <div className="mt-6 flex gap-4 justify-center md:justify-start">
              <a
                href="https://linkedin.com"
                target="_blank"
                className="bg-primary text-white px-6 py-2 rounded hover:opacity-90 transition"
              >
                LinkedIn
              </a>

              <a
  href="/resume.pdf"
  download
  className="bg-primary text-white px-6 py-2 rounded hover:opacity-90 transition"
>
  Download Resume
</a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;