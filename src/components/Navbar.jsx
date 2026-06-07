export default function Navbar() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      // Smooth scroll to the section, leaving a little room at the top for the sticky nav
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-gray-900 via-stone-900 to-amber-900 text-white shadow-xl">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="text-4xl">🕉</div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-wide">MahaMitra AI</h1>
            <p className="text-sm text-amber-200">Mahakumbh 2028 Pilgrim Assistant</p>
          </div>
        </div>

        {/* Added cursor-pointer and onClick handlers here */}
        <div className="hidden md:flex gap-6 font-semibold cursor-pointer">
          <span onClick={() => scrollToSection('faq')} className="hover:text-yellow-200 transition">FAQ</span>
          <span onClick={() => scrollToSection('emergency')} className="hover:text-yellow-200 transition">Emergency</span>
          <span onClick={() => scrollToSection('services')} className="hover:text-yellow-200 transition">Services</span>
          <span onClick={() => scrollToSection('planner')} className="hover:text-yellow-200 transition">Planner</span>
        </div>
      </div>
      <div className="h-1 bg-gradient-to-r from-amber-400 via-yellow-200 to-amber-400"></div>
    </nav>
  );
}