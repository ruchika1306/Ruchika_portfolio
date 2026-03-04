function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-white shadow-sm z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-primary">Ruchika</h1>

        <div className="space-x-6 text-white">
          <a href="#about" className="text-gray-800 hover:text-primary transition">About</a>
          <a href="#skills" className="text-gray-800 hover:text-primary transition">Skills</a>
          <a href="#projects" className="text-gray-800 hover:text-primary transition">Projects</a>
          <a href="#contact" className="text-gray-800 hover:text-primary transition">Contact</a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;