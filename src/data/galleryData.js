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
    fallbackColor: '#E7DBC0',
    accentColor: '#C84B2C',
    textureSrc: FLOWER01,
    position: { x: -0.9, y: 0 },
    backgroundColor: '#F8F3E6',
    blob1Color: '#F0E7D2',
    blob2Color: '#E7DBC0',
    label: {
      word: 'Kedarnath',
      pms: 'Sacred Himalayan Peak',
      color: '#191626',
    },
  },
  {
    fallbackColor: '#E7DBC0',
    accentColor: '#C6AD76',
    textureSrc: FLOWER02,
    position: { x: 0.8, y: 0 },
    backgroundColor: '#F8F3E6',
    blob1Color: '#F0E7D2',
    blob2Color: '#E7DBC0',
    label: {
      word: 'Badrinath',
      pms: 'Valley of Alaknanda',
      color: '#191626',
    },
  },
  {
    fallbackColor: '#E7DBC0',
    accentColor: '#C84B2C',
    textureSrc: FLOWER03,
    position: { x: -0.7, y: 0 },
    backgroundColor: '#F8F3E6',
    blob1Color: '#F0E7D2',
    blob2Color: '#E7DBC0',
    label: {
      word: 'Brihadeeswarar',
      pms: 'Timeless Architecture',
      color: '#191626',
    },
  },
  {
    fallbackColor: '#E7DBC0',
    accentColor: '#C6AD76',
    textureSrc: FLOWER04,
    position: { x: 1, y: 0 },
    backgroundColor: '#F8F3E6',
    blob1Color: '#F0E7D2',
    blob2Color: '#E7DBC0',
    label: {
      word: 'Rameshwaram',
      pms: 'Sacred Corridors & Waters',
      color: '#191626',
    },
  },
  {
    fallbackColor: '#E7DBC0',
    accentColor: '#C84B2C',
    textureSrc: FLOWER05,
    position: { x: -0.7, y: 0 },
    backgroundColor: '#F8F3E6',
    blob1Color: '#F0E7D2',
    blob2Color: '#E7DBC0',
    label: {
      word: 'Somnath',
      pms: 'Eternal Jyotirlinga',
      color: '#191626',
    },
  },
]

export { galleryPlaneData }
