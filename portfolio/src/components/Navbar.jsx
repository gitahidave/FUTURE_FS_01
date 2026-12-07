export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 top-0 border-b border-white/10 bg-[#0c0c0c]/80 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-8 h-16">
        <a href="#" className="font-bebas text-2xl tracking-widest text-accent">
          DAVID.G
        </a>
        <div className="hidden md:flex items-center space-x-10 text-[11px] uppercase tracking-[0.2em] text-gray-400">
          <a href="#home" className="hover:text-white transition">
            Home
          </a>
          <a href="#projects" className="hover:text-white transition">
            Projects
          </a>
          <a href="#experience" className="hover:text-white transition">
            Experience
          </a>
          <a href="#skills" className="hover:text-white transition">
            Skills
          </a>
          <a
            href="#contact"
            className="px-4 py-2 border border-white/10 rounded-full hover:bg-white/5 hover:border-accent-dark transition"
          >
            Hire Me
          </a>
        </div>
      </div>
    </nav>
  );
}