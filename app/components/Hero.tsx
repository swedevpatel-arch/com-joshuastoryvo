export default function Hero() {
  return (
    <section className="relative bg-linear-to-br from-(--primary-50) via-white to-(--secondary-50) py-20 md:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 animate-fade-in-up bg-linear-to-r from-(--primary-600) via-(--secondary-600) to-(--accent-600) bg-clip-text text-transparent">
          Joshua Story
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 mb-2 animate-fade-in-up">
          Voice Actor <span className="text-(--primary-500)">·</span> Narrator <span className="text-(--primary-500)">·</span> Performer
        </p>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8 animate-fade-in-up">
          Bringing characters to life through animation, audiobooks, commercials, and video games.
        </p>
        <div className="flex flex-wrap justify-center gap-4 animate-fade-in-up">
          <a
            href="#samples"
            className="bg-(--primary-600) text-white px-8 py-3 rounded-full font-medium hover:bg-(--primary-700) transition"
          >
            Listen to Demos
          </a>
          <a
            href="#contact"
            className="border border-(--primary-600) text-(--primary-600) px-8 py-3 rounded-full font-medium hover:bg-(--primary-50) transition"
          >
            Contact
          </a>
        </div>
      </div>
    </section>
  )
}