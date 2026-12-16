export type VedaId = 'rigveda' | 'yajurveda' | 'samaveda' | 'atharvaveda' | 'vedangas' | 'upavedas';

export type VedicLayer = 'Saṃhitā' | 'Brāhmaṇa' | 'Āraṇyaka' | 'Upaniṣad' | 'Vedāṅga' | 'Upaveda';

export interface VedaHub {
  id: VedaId;
  name: string;
  originalTitle: string;
  shareImage: string;
  shortDescription: string;
  traditionNote: string;
}

export const VEDIC_LAYERS: readonly VedicLayer[] = [
  'Saṃhitā',
  'Brāhmaṇa',
  'Āraṇyaka',
  'Upaniṣad',
  'Vedāṅga',
  'Upaveda',
];

export const VEDIC_LAYER_PLURALS: Record<VedicLayer, string> = {
  'Saṃhitā': 'Saṃhitās',
  'Brāhmaṇa': 'Brāhmaṇas',
  'Āraṇyaka': 'Āraṇyakas',
  'Upaniṣad': 'Upaniṣads',
  'Vedāṅga': 'Vedāṅgas',
  'Upaveda': 'Upavedas',
};

export const VEDA_HUBS: readonly VedaHub[] = [
  {
    id: 'rigveda',
    name: 'Rigveda',
    originalTitle: 'ऋग्वेदः',
    shareImage: 'assets/media/images/vedas-ashram-recitation.jpg',
    shortDescription: 'The oldest Vedic corpus of 10,552 hymns across 10 Maṇḍalas, with its Aitareya and Kauṣītaki Brāhmaṇas, Āraṇyaka, and Upaniṣads.',
    traditionNote: 'Śākala & Bāṣkala (Śāṅkhāyana) Śākhās · Hotṛ tradition',
  },
  {
    id: 'yajurveda',
    name: 'Yajurveda',
    originalTitle: 'यजुर्वेदः',
    shareImage: 'assets/media/images/veda-yajurveda.jpg',
    shortDescription: 'Surviving Śukla (Vājasaneyi) and Kṛṣṇa (Taittirīya, Maitrāyaṇī, Kaṭha) Śākhās, Śatapatha and Taittirīya Brāhmaṇas, Āraṇyaka, and 6 Principal Upaniṣads.',
    traditionNote: 'Śukla (Mādhyandina) & Kṛṣṇa (Taittirīya, Maitrāyaṇī, Kaṭha) Śākhās · Adhvaryu tradition',
  },
  {
    id: 'samaveda',
    name: 'Samaveda',
    originalTitle: 'सामवेदः',
    shareImage: 'assets/media/images/veda-samaveda.jpg',
    shortDescription: 'The Veda of sacred chants (Kauthuma & Jaiminīya Śākhās), Pañcaviṃśa, Ṣaḍviṃśa, Ārṣeya & Sāmavidhāna Brāhmaṇas, Āraṇyaka, Chāndogya & Kena Upaniṣads.',
    traditionNote: 'Kauthuma & Jaiminīya (Talavakāra) Śākhās · Udgātṛ tradition',
  },
  {
    id: 'atharvaveda',
    name: 'Atharvaveda',
    originalTitle: 'अथर्ववेदः',
    shareImage: 'assets/media/images/veda-atharvaveda.jpg',
    shortDescription: 'Śaunaka Saṃhitā (20 Kāṇḍas, 5,619 mantras), Gopatha Brāhmaṇa, and the Muṇḍaka, Praśna, and Māṇḍūkya Upaniṣads.',
    traditionNote: 'Śaunaka & Pippalāda Śākhās · Brahman tradition',
  },
  {
    id: 'vedangas',
    name: 'Vedangas',
    originalTitle: 'वेदाङ्गाः',
    shareImage: 'assets/media/images/veda-vedangas.jpg',
    shortDescription: 'The six auxiliary limbs of Vedic study: Śikṣā (phonetics), Chandas (prosody), Vyākaraṇa (grammar), Nirukta (etymology), Jyotiṣa (astronomy), and Kalpa (ritual & geometry).',
    traditionNote: 'Śikṣā · Chandas · Vyākaraṇa · Nirukta · Jyotiṣa · Kalpa',
  },
  {
    id: 'upavedas',
    name: 'Upavedas',
    originalTitle: 'उपवेदाः',
    shareImage: 'assets/media/images/veda-upavedas.jpg',
    shortDescription: 'The four auxiliary Vedic sciences: Āyurveda (Caraka & Suśruta Saṃhitās), Dhanurveda, Gāndharvaveda (Nāṭyaśāstra), and Arthaśāstra.',
    traditionNote: 'Āyurveda · Dhanurveda · Gāndharvaveda · Arthaśāstra',
  },
];
