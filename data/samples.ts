export interface Sample {
  id: string
  title: string
  category: string
  type: 'audio' | 'video'
  src: string
  duration: string
}

export const samples: Sample[] = [
  // ===== AUDIO SAMPLES (all existing) =====
  {
    id: '1',
    title: 'Animation & Cartoons',
    category: 'Animation',
    type: 'audio',
    src: '/samples/animation.mp3',
    duration: '01:44',
  },
  {
    id: '2',
    title: 'Audiobooks (Fantasy)',
    category: 'Audiobook',
    type: 'audio',
    src: '/samples/audiobook-fantasy.mp3',
    duration: '04:59',
  },
  {
    id: '3',
    title: 'Commercial',
    category: 'Commercial',
    type: 'audio',
    src: '/samples/commercial.mp3',
    duration: '01:31',
  },
  {
    id: '4',
    title: 'Video Game Demo',
    category: 'Video Games',
    type: 'audio',   // keep as audio unless you have an MP4
    src: '/samples/videogame.mp3',
    duration: '01:31',
  },
  {
    id: '5',
    title: 'Educational',
    category: 'Educational',
    type: 'audio',
    src: '/samples/educational.mp3',
    duration: '01:31',
  },
  {
    id: '6',
    title: 'Internet / Promos',
    category: 'Internet',
    type: 'audio',
    src: '/samples/internet.mp3',
    duration: '01:31',
  },
  {
    id: '7',
    title: 'Radio',
    category: 'Radio',
    type: 'audio',
    src: '/samples/radio.mp3',
    duration: '01:31',
  },
  {
    id: '8',
    title: "Children's Stories (Solo)",
    category: 'Children',
    type: 'audio',
    src: '/samples/children.mp3',
    duration: '04:59',
  },
  {
    id: '9',
    title: 'Audiobook – Science Fiction (Solo)',
    category: 'Audiobook',
    type: 'audio',
    src: '/samples/scifi.mp3',
    duration: '04:13',
  },
  {
    id: '10',
    title: 'Audiobook – LiRPG (Duet)',
    category: 'Audiobook',
    type: 'audio',
    src: '/samples/lirpg-duet.mp3',
    duration: '04:57',
  },

  // ===== VIDEO SAMPLES (new) =====
  {
    id: '11',
    title: 'Demo Reel 2025',
    category: 'Showreel',
    type: 'video',
    src: '/samples/showreel.mp4',
    duration: '02:30',
  },
  {
    id: '12',
    title: 'Character Performance – Villain',
    category: 'Animation',
    type: 'video',
    src: '/samples/character-villain.mp4',
    duration: '01:15',
  },
  {
    id: '13',
    title: 'Commercial – Product Voice',
    category: 'Commercial',
    type: 'video',
    src: '/samples/commercial-video.mp4',
    duration: '00:45',
  },
]