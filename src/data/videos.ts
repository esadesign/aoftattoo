export interface StudioVideo {
  id: string;
  title: string;
  category: string;
  src: string;
  poster: string;
  duration: string;
}

export const STUDIO_VIDEOS: StudioVideo[] = [
  {
    id: 'video-1',
    title: 'Fresh Tattoo Work',
    category: 'Studio Reel',
    src: '/videos/tattoo-1.mp4',
    poster: '/videos/tattoo-1.jpg',
    duration: '0:19',
  },
  {
    id: 'video-2',
    title: 'Welcome to the studio',
    category: 'Studio Reel',
    src: '/videos/tattoo-2.mp4',
    poster: '/videos/tattoo-2.jpg',
    duration: '0:30',
  },
  {
    id: 'video-3',
    title: 'Full back tattoo',
    category: 'Studio Reel',
    src: '/videos/tattoo-3.mp4',
    poster: '/videos/tattoo-3.jpg',
    duration: '0:33',
  },
  {
    id: 'video-4',
    title: 'In Progress',
    category: 'Studio Reel',
    src: '/videos/tattoo-4.mp4',
    poster: '/videos/tattoo-4.jpg',
    duration: '0:27',
  },
  {
    id: 'video-5',
    title: 'Finished Chest Piece',
    category: 'Studio Reel',
    src: '/videos/tattoo-5.mp4',
    poster: '/videos/tattoo-5.jpg',
    duration: '0:35',
  },
  {
    id: 'video-6',
    title: 'Designed just for you',
    category: 'Studio Reel',
    src: '/videos/tattoo-6.mp4',
    poster: '/videos/tattoo-6.jpg',
    duration: '0:56',
  },
];