export default function StudioInfo() {
  return (
    <section id="studio" className="bg-(--primary-50) py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-10 text-(--primary-800)">Studio</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <span className="text-2xl">🎙️</span>
              <div>
                <h3 className="font-semibold text-gray-800">Microphone</h3>
                <p className="text-gray-600">Audio‑Technica AT2035</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">🔊</span>
              <div>
                <h3 className="font-semibold text-gray-800">Interface</h3>
                <p className="text-gray-600">Focusrite Scarlett 4i4</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">💻</span>
              <div>
                <h3 className="font-semibold text-gray-800">Workstation</h3>
                <p className="text-gray-600">Mac + Reaper</p>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <span className="text-2xl">🔗</span>
              <div>
                <h3 className="font-semibold text-gray-800">Remote Connectivity</h3>
                <p className="text-gray-600">Zoom · Skype · Discord · Source Connect</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">📹</span>
              <div>
                <h3 className="font-semibold text-gray-800">Whiteboard / Video</h3>
                <p className="text-gray-600">Available for live direction</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}