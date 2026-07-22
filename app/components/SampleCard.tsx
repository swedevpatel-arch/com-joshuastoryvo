import { Sample } from '@/data/samples'
import { Play, Pause } from 'lucide-react'

interface Props {
  sample: Sample
  isActive: boolean
  isPlaying: boolean
  onPlay: () => void
}

export default function SampleCard({ sample, isActive, isPlaying, onPlay }: Props) {
  return (
    <div
      className={`group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-5 border ${
        isActive
          ? 'border-(--primary-500) ring-2 ring-(--primary-200)'
          : 'border-(--primary-100)'
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="font-semibold text-lg text-gray-800">{sample.title}</h3>
          <p className="text-sm text-gray-500 capitalize">{sample.category}</p>
          <span className="inline-block mt-1 text-xs bg-(--primary-50) text-(--primary-700) px-2 py-0.5 rounded-full">
            {sample.type}
          </span>
        </div>
        <button
          onClick={onPlay}
          className="relative ml-4 shrink-0 w-12 h-12 rounded-full bg-(--primary-600) text-white flex items-center justify-center hover:bg-(--primary-700) transition-transform hover:scale-105"
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          <span className="absolute inset-0 rounded-full animate-ping bg-(--primary-400) opacity-30" />
          {isPlaying && isActive ? (
            <Pause className="w-5 h-5" />
          ) : (
            <Play className="w-5 h-5 ml-0.5" />
          )}
        </button>
      </div>
      <div className="mt-3 text-sm text-gray-400 flex items-center justify-between">
        <span>⏱ {sample.duration}</span>
        {sample.type === 'video' && <span>🎬</span>}
      </div>
    </div>
  )
}