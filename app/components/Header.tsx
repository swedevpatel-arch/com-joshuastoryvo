export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-sm border-b border-(--primary-200)">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="text-xl font-bold tracking-tight text-(--primary-800)">JOSHUA STORY</span>
          <span className="text-xs bg-(--primary-100) text-(--primary-700) px-2 py-0.5 rounded-full">
            Voice Actor
          </span>
        </div>
        <nav className="hidden md:flex items-center space-x-6 text-sm">
          <a href="#samples" className="hover:text-(--primary-600) transition text-gray-700">Samples</a>
          <a href="#studio" className="hover:text-(--primary-600) transition text-gray-700">Studio</a>
          <a href="#contact" className="hover:text-(--primary-600) transition text-gray-700">Contact</a>
        </nav>
        <a
          href="#contact"
          className="bg-(--primary-600) text-white px-4 py-2 rounded-full text-sm hover:bg-(--primary-700) transition"
        >
          Let&apos;s Work
        </a>
      </div>
    </header>
  )
}