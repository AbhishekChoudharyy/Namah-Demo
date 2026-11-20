import FLOWER01_IMG from '@/assets/flower-01.webp'
import FLOWER02_IMG from '@/assets/flower-02.webp'
import FLOWER03_IMG from '@/assets/flower-03.webp'
import FLOWER04_IMG from '@/assets/flower-04.webp'
import FLOWER05_IMG from '@/assets/flower-05.webp'

const resolveSrc = (img, fallback) =>
  typeof img === 'string' ? img : img?.src || fallback

const FLOWER01 = resolveSrc(FLOWER01_IMG, '/assets/flower-01.webp')
const FLOWER02 = resolveSrc(FLOWER02_IMG, '/assets/flower-02.webp')
const FLOWER03 = resolveSrc(FLOWER03_IMG, '/assets/flower-03.webp')
const FLOWER04 = resolveSrc(FLOWER04_IMG, '/assets/flower-04.webp')
const FLOWER05 = resolveSrc(FLOWER05_IMG, '/assets/flower-05.webp')

const galleryPlaneData = [
  {
    fallbackColor: '#feca4f',
    accentColor: '#E85D26',
    textureSrc: FLOWER01,
    position: { x: -0.9, y: 0 },
    backgroundColor: '#fffaf0',
    blob1Color: '#ffdf94',
    blob2Color: '#fce7c4',
    label: {
      word: 'Kedarnath',
      pms: 'Sacred Himalayan Peak',
      color: '#2e2e2e',
    },
  },
  {
    fallbackColor: '#80455a',
    accentColor: '#C5A059',
    textureSrc: FLOWER02,
    position: { x: 0.8, y: 0 },
    backgroundColor: '#fffaf0',
    blob1Color: '#d29a41',
    blob2Color: '#bb96af',
    label: {
      word: 'Badrinath',
      pms: 'Valley of Alaknanda',
      color: '#2e2e2e',
    },
  },
  {
    fallbackColor: '#fa7b71',
    accentColor: '#E85D26',
    textureSrc: FLOWER03,
    position: { x: -0.7, y: 0 },
    backgroundColor: '#5f81ab',
    blob1Color: '#f88b8d',
    blob2Color: '#cfbbdd',
    label: {
      word: 'Brihadeeswarar',
      pms: 'Timeless Architecture',
      color: '#f4f4f4',
    },
  },
  {
    fallbackColor: '#3c72c6',
    accentColor: '#C5A059',
    textureSrc: FLOWER04,
    position: { x: 1, y: 0 },
    backgroundColor: '#5b9bc2',
    blob1Color: '#ffaa00',
    blob2Color: '#00e1ff',
    label: {
      word: 'Rameshwaram',
      pms: 'Sacred Corridors & Waters',
      color: '#f4f4f4',
    },
  },
  {
    fallbackColor: '#fdd895',
    accentColor: '#E85D26',
    textureSrc: FLOWER05,
    position: { x: -0.7, y: 0 },
    backgroundColor: '#7d936e',
    blob1Color: '#fdd895',
    blob2Color: '#a5b599',
    label: {
      word: 'Somnath',
      pms: 'Eternal Jyotirlinga',
      color: '#f4f4f4',
    },
  },
]

export { galleryPlaneData }
