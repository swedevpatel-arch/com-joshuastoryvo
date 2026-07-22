'use client'

import { useState } from 'react'
import { Sample } from '@/data/samples'
import SampleCard from './SampleCard'

interface Props {
  samples: Sample[]
}

export default function SampleGrid({ samples }: Props) {
  const [currentSrc, setCurrentSrc] = useState<string | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [typeFilter, setTypeFilter] = useState<'all' | 'audio' | 'video'>('all')

  const categories = ['All', ...new Set(samples.map(s => s.category))]

  const filteredSamples = samples.filter(sample => {
    if (selectedCategory !== 'All' && sample.category !== selectedCategory) return false
    if (typeFilter !== 'all' && sample.type !== typeFilter) return false
    return true
  })

  const handlePlay = (src: string) => {
    if (currentSrc === src) {
      setIsPlaying(!isPlaying)
    } else {
      setCurrentSrc(src)
      setIsPlaying(true)
    }
  }

  return (
    <div>
      {/* Type Toggle */}
      <div className="flex justify-center mb-6">
        <div className="inline-flex rounded-full bg-(--primary-100) p-1">
          <button
            onClick={() => setTypeFilter('all')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              typeFilter === 'all'
                ? 'bg-white text-(--primary-600) shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setTypeFilter('audio')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              typeFilter === 'audio'
                ? 'bg-white text-(--primary-600) shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            🎧 Audio
          </button>
          <button
            onClick={() => setTypeFilter('video')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              typeFilter === 'video'
                ? 'bg-white text-(--primary-600) shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            🎬 Video
          </button>
        </div>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
              selectedCategory === cat
                ? 'bg-(--primary-600) text-white shadow-md scale-105'
                : 'bg-(--primary-50) text-gray-700 hover:bg-(--primary-100)'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSamples.map((sample) => (
          <SampleCard
            key={sample.id}
            sample={sample}
            isActive={currentSrc === sample.src}
            isPlaying={isPlaying && currentSrc === sample.src}
            onPlay={() => handlePlay(sample.src)}
          />
        ))}
      </div>

      {currentSrc && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-(--primary-200) p-4 shadow-lg z-50">
          {(() => {
            const currentSample = samples.find(s => s.src === currentSrc)
            const isVideo = currentSample?.type === 'video'

            if (isVideo) {
              return (
                <video
                  src={currentSrc}
                  controls
                  autoPlay={isPlaying}
                  className="w-full max-w-3xl mx-auto rounded-lg"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                />
              )
            } else {
              return (
                <audio
                  src={currentSrc}
                  controls
                  autoPlay={isPlaying}
                  className="w-full max-w-3xl mx-auto"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                />
              )
            }
          })()}
        </div>
      )}
    </div>
  )
}