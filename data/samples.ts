export interface Sample {
  id: string
  title: string
  category: string
  type: 'audio' | 'video'
  src: string
  duration: string
}

export const samples: Sample[] = [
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
    type: 'audio',   // change to 'video' if you have an MP4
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
]