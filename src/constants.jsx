import slider1 from './assets/slider1.png';
import slider2 from './assets/slider2.png';
import slider3 from './assets/slider3.png';
import slider4 from './assets/slider4.png';
export const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products' },
  { to: '/contact', label: 'Contact' },
]

export const slides = [
  {
    id: 'slide1',
    src: slider1,
    alt: 'RRICO turmeric, raisins and room freshener range',
    subtitle: 'RRICO',
    title: 'Everyday essentials for the Indian home',
    description: 'A focused range of turmeric, raisins and room freshener.',
    cta: 'Explore Products',
    tone: 'light',
  },
  {
    id: 'slide2',
    src: slider2,
    alt: 'Turmeric powder with fresh turmeric in bowls',
    subtitle: 'Spices',
    title: 'Turmeric Powder',
    description: 'View the turmeric powder range from RRICO.',
    cta: 'View product',
    productId: 'turmeric-powder',
    tone: 'light',
  },
  {
    id: 'slide3',
    src: slider3,
    alt: 'Golden and dark raisins in bowls',
    subtitle: 'Dry Fruits',
    title: 'Raisins',
    description: 'Explore raisins in the RRICO product range.',
    cta: 'View product',
    productId: 'raisins',
    tone: 'light',
  },
  {
    id: 'slide4',
    src: slider4,
    alt: 'Room freshener spray bottle on a neutral background',
    subtitle: 'Home Fragrance',
    title: 'Room Freshener',
    description: 'Explore room freshener in the RRICO product range.',
    cta: 'View product',
    productId: 'room-freshener',
    tone: 'light',
  },
]