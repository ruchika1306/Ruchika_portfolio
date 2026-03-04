function Contact() {
  return (
    <section id="contact" className="py-20 bg-lightgray border-t border-gray-100">
      <div className="max-w-4xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-primary text-center mb-12">
          Contact Me
        </h2>

        <div className="bg-white p-8 rounded-xl shadow-md">

          <form className="space-y-6">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-primary"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-primary"
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-primary"
            ></textarea>

            <button
              type="submit"
              className="bg-primary text-white px-6 py-2 rounded-lg hover:opacity-90 transition"
            >
              Send Message
            </button>

          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;