export default function Contact() {
  return (
    <section id="contact" className="py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold mb-4 text-(--primary-800)">Let&apos;s Work Together</h2>
        <p className="text-gray-600 mb-6">
          For bookings, auditions, or any questions, drop me an email.
        </p>
        <a
          href="mailto:jswayward@gmail.com"
          className="inline-block bg-(--primary-600) text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-(--primary-700) transition"
        >
          jswayward@gmail.com
        </a>
        <p className="mt-8 text-sm text-gray-400">
          I respond within 24 hours.
        </p>
      </div>
    </section>
  )
}