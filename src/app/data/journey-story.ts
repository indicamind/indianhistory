export interface JourneyTextSegment {
  text: string;
  articleSlug?: string;
  periodSlug?: string;
}

export interface JourneyImage {
  src: string;
  webp: string;
  alt: string;
  caption: string;
  credit: string;
  fit?: 'landscape' | 'portrait' | 'wide';
}

export interface JourneyStat {
  value: string;
  label: string;
}

export interface JourneyChapter {
  id: string;
  numeral: string;
  shortNav: string;
  era: string;
  title: string;
  mood: 'ancient' | 'glacial' | 'rift' | 'ocean' | 'fire' | 'collision' | 'alpine' | 'monsoon';
  layout: 'split-right' | 'split-left' | 'feature-top';
  paragraphs: JourneyTextSegment[][];
  stats?: JourneyStat[];
  images: JourneyImage[];
  articleSlugs: string[];
}

export const JOURNEY_STORY_COPY = {
  eyebrow: 'Visual Chronology · Deep Time',
  title: 'When India Crashed Into Asia',
  range: 'c. 200 million – 2.6 million years ago',
  lede:
    'Long before empires, cities, or even human footprints, a piece of southern crust broke free from Gondwana, sprinted across a vanished ocean, erupted in sheets of fire, and slammed into Asia — raising the Himalayas, carving the rivers, and lighting the monsoon.',
  primaryCta: 'Read the complete 15-part guide →',
  scrollCta: 'Scroll the story ↓',
  guideSlug: 'india-geological-journey-guide',
  deepDiveLabel: 'Go deeper',
  readArticleLabel: 'Read article →',
  viewImageLabel: 'Enlarge',
  closeLabel: 'Close image',
  heroImage: {
    src: 'assets/media/images/india-geo-tibet-himalaya-plain-modis.jpg',
    webp: 'assets/media/images/india-geo-tibet-himalaya-plain-modis.webp',
    alt: 'NASA MODIS satellite view of the brown Tibetan Plateau, snow-capped Himalayas, and lush green Indo-Gangetic Plain below.',
    credit: 'Image: MODIS Land Rapid Response Team, NASA GSFC · Wikimedia Commons · Public domain.',
  },
  horizon: {
    eyebrow: 'Where Deep Time Becomes Human History',
    title: 'From Moving Continents to the First Stone Tools',
    body:
      'By 2.6 million years ago, the crash had forged the whole stage: ancient iron- and quartzite-bearing cratons, fertile alluvial plains, towering rain-catching peaks, and the seasonal monsoon. Step forward into Prehistory & the Stone Age — beginning with the buried handaxes of Attirampakkam.',
    periodLabel: 'Explore Prehistory & the Stone Age →',
    periodSlug: 'prehistory',
    articleLabel: 'Attirampakkam’s Million-Year-Old Stone Tools →',
    articleSlug: 'attirampakkam-acheulean-stone-tools',
    guideLabel: 'See the full 15-article index & timeline table →',
    guideSlug: 'india-geological-journey-guide',
  },
  creditsNote:
    'All photographs, satellite views, and diagrams are locally hosted Wikimedia Commons assets with creator and license attribution shown beside each image.',
} as const;

export const JOURNEY_CHAPTERS: readonly JourneyChapter[] = [
  {
    id: 'ancient-core',
    numeral: 'I',
    shortNav: 'Ancient Core',
    era: 'c. 3.6 – 1.0 billion years ago',
    title: 'Stone Older Than Complex Life',
    mood: 'ancient',
    layout: 'split-right',
    stats: [
      { value: '5 cratons', label: 'Rigid Archean nuclei stitched into peninsular India' },
      { value: 'c. 3.5 Ga', label: 'Oldest crustal cores in Singhbhum, Dharwar & Bastar' },
    ],
    paragraphs: [
      [
        { text: 'Before India ever drifted across an ocean, its bedrock had already lived several lifetimes. Beneath Karnataka, Jharkhand, Chhattisgarh, and Rajasthan lie five ancient continental blocks — ' },
        { text: 'Dharwar, Singhbhum, Bastar, Bundelkhand, and Aravalli', articleSlug: 'indias-ancient-cratons-and-shields' },
        { text: ' — forged more than 2.5 billion years ago and welded together along old mountain seams long before dinosaurs existed.' },
      ],
      [
        { text: 'That rigid Precambrian shield explains why peninsular India later behaved like a solid battering ram rather than crumpling evenly. It also holds the iron ores, gold belts, building granites, and eroded roots of the ' },
        { text: 'Aravalli Range', articleSlug: 'indias-ancient-cratons-and-shields' },
        { text: ' that would anchor human landscapes billions of years later.' },
      ],
    ],
    images: [
      {
        src: 'assets/media/images/india-geo-hampi-granite.jpg',
        webp: 'assets/media/images/india-geo-hampi-granite.webp',
        alt: 'Weathered Neoarchean granite boulders stacked across Matanga Hill at Hampi in Karnataka.',
        caption: 'Hampi’s boulder hills sit on the Eastern Dharwar Craton — granite crystallized roughly 2.5 billion years ago.',
        credit: 'Image: Vyacheslav Argenberg · Wikimedia Commons · CC BY 4.0.',
        fit: 'landscape',
      },
      {
        src: 'assets/media/images/india-geo-aravalli.jpg',
        webp: 'assets/media/images/india-geo-aravalli.webp',
        alt: 'Layered ridges of the Aravalli Range stretching across Rajasthan.',
        caption: 'The worn ridges of the Aravalli Range preserve Proterozoic mountain-building over a billion years old.',
        credit: 'Image: Creator not listed on Wikimedia Commons · Wikimedia Commons · CC BY-SA 2.5.',
        fit: 'landscape',
      },
    ],
    articleSlugs: ['indias-ancient-cratons-and-shields'],
  },
  {
    id: 'gondwana-ice',
    numeral: 'II',
    shortNav: 'Ice & Coal',
    era: 'c. 320 – 250 million years ago',
    title: 'When Central India Sat Near the South Pole',
    mood: 'glacial',
    layout: 'split-left',
    stats: [
      { value: '90%+', label: 'Share of India’s coal trapped in Permian Gondwana basins' },
      { value: '1885', label: 'Eduard Suess names “Gondwana-Land” after central India' },
    ],
    paragraphs: [
      [
        { text: 'Under the blazing sun of Odisha and Jharkhand, nineteenth-century geologists uncovered a shock: scratched boulders dumped by ancient ice sheets. Three hundred million years ago, India sat deep in the southern hemisphere inside ' },
        { text: 'Gondwana', articleSlug: 'gondwana-glaciers-glossopteris-and-coal' },
        { text: ', pressed tightly against Africa, Antarctica, Australia, and South America.' },
      ],
      [
        { text: 'When those glaciers retreated, vast swamps of the tongue-leafed seed fern ' },
        { text: 'Glossopteris', articleSlug: 'gondwana-glaciers-glossopteris-and-coal' },
        { text: ' filled rift valleys across the Damodar, Son, Mahanadi, and Godavari basins. Buried peat hardened into India’s richest coalfields — while matching leaves and reptiles like ' },
        { text: 'Lystrosaurus', articleSlug: 'gondwana-glaciers-glossopteris-and-coal' },
        { text: ' handed Alfred Wegener the smoking gun for continental drift.' },
      ],
    ],
    images: [
      {
        src: 'assets/media/images/india-geo-wegener-fossils.png',
        webp: 'assets/media/images/india-geo-wegener-fossils.webp',
        alt: 'Map showing Permian and Triassic fossils including Glossopteris and Lystrosaurus spanning southern continents including India.',
        caption: 'Identical plants and land reptiles spanned five continents that are now separated by thousands of kilometres of ocean.',
        credit: 'Image: Osvaldocangaspadilla · Wikimedia Commons · Public domain.',
        fit: 'landscape',
      },
      {
        src: 'assets/media/images/india-geo-glossopteris-leaf.jpg',
        webp: 'assets/media/images/india-geo-glossopteris-leaf.webp',
        alt: 'Fossilized Permian leaf of Glossopteris preserved in dark sedimentary rock.',
        caption: 'A Permian Glossopteris leaf (from Antarctica) matching species found throughout India’s coal basins.',
        credit: 'Image: James St. John · Wikimedia Commons · CC BY 2.0.',
        fit: 'landscape',
      },
      {
        src: 'assets/media/images/india-geo-jharia-coal.jpg',
        webp: 'assets/media/images/india-geo-jharia-coal.webp',
        alt: 'Layered dark sedimentary rock and coal seams exposed in an open-pit mine in Jharia, Jharkhand.',
        caption: 'Coal seams in the Jharia basin, Jharkhand — ancient Gondwana forests compressed under rock for 270 million years.',
        credit: 'Image: international accountability project · Wikimedia Commons · CC BY 2.0.',
        fit: 'landscape',
      },
    ],
    articleSlugs: ['gondwana-glaciers-glossopteris-and-coal'],
  },
  {
    id: 'breakup',
    numeral: 'III',
    shortNav: 'The Breakup',
    era: 'c. 180 – 115 million years ago',
    title: 'Unzipping a Supercontinent',
    mood: 'rift',
    layout: 'feature-top',
    stats: [
      { value: '~165 Ma', label: 'Somali & Mozambique basins split Africa from East Gondwana' },
      { value: '~118 Ma', label: 'Rajmahal & Sylhet Traps erupt above the Kerguelen plume' },
    ],
    paragraphs: [
      [
        { text: 'Breaking up a supercontinent takes nearly a hundred million years. Starting around 180 million years ago, rifting sliced West Gondwana (Africa and South America) from East Gondwana (Madagascar, India, Antarctica, and Australia). By 130–120 million years ago, India’s east coast tore free of Australia and Antarctica — opening the young Indian Ocean and Bay of Bengal in ' },
        { text: 'a rolling tectonic divorce', articleSlug: 'breakup-of-gondwana-india-leaves-africa-antarctica' },
        { text: '.' },
      ],
      [
        { text: 'As eastern India pulled away, it skimmed past the fiery ' },
        { text: 'Kerguelen mantle plume', articleSlug: 'breakup-of-gondwana-india-leaves-africa-antarctica' },
        { text: ', erupting the dark volcanic hills of the Rajmahal and Sylhet Traps around 118 million years ago — fifty million years older than the Deccan Traps across the peninsula.' },
      ],
    ],
    images: [
      {
        src: 'assets/media/images/india-geo-gondwana-map.png',
        webp: 'assets/media/images/india-geo-gondwana-map.webp',
        alt: 'Reconstruction of the southern supercontinent Gondwana with India fitted between Madagascar, Antarctica, and Australia.',
        caption: 'India’s tight pre-breakup neighborhood inside Gondwana.',
        credit: 'Image: Mikocheung · Wikimedia Commons · CC BY-SA 4.0.',
        fit: 'landscape',
      },
      {
        src: 'assets/media/images/india-geo-opening-indian-ocean.png',
        webp: 'assets/media/images/india-geo-opening-indian-ocean.webp',
        alt: 'Paleogeographic map showing the opening of the western Indian Ocean around 150 million years ago.',
        caption: 'Around 150 million years ago, oceanic crust opens between Africa and the still-joined India–Madagascar–Antarctica block.',
        credit: 'Image: Fama Clamosa · Wikimedia Commons · CC BY-SA 4.0.',
        fit: 'landscape',
      },
      {
        src: 'assets/media/images/india-geo-rajmahal-hills.jpg',
        webp: 'assets/media/images/india-geo-rajmahal-hills.webp',
        alt: 'Rounded volcanic hills of the Rajmahal region rising above plains in Jharkhand.',
        caption: 'The Rajmahal Hills in Jharkhand — remnants of Early Cretaceous flood basalts tied to the Kerguelen hotspot.',
        credit: 'Image: Prashant mandal · Wikimedia Commons · CC BY-SA 3.0.',
        fit: 'landscape',
      },
    ],
    articleSlugs: ['breakup-of-gondwana-india-leaves-africa-antarctica'],
  },
  {
    id: 'madagascar-ghats',
    numeral: 'IV',
    shortNav: 'Western Ghats',
    era: 'c. 90 – 88 million years ago',
    title: 'Leaving Madagascar & Raising the Western Wall',
    mood: 'rift',
    layout: 'split-right',
    stats: [
      { value: '~88 Ma', label: 'Columnar volcanics of St. Mary’s Islands erupt during rifting' },
      { value: '2,695 m', label: 'Anamudi rises along the ancient southern rift rim' },
    ],
    paragraphs: [
      [
        { text: 'One last southern bond remained: Madagascar. Around 88 million years ago, the Marion mantle plume weakened the crust between the two landmasses, leaving behind the vertical, hexagonal volcanic pillars of ' },
        { text: 'St. Mary’s Islands off Karnataka', articleSlug: 'madagascar-split-and-the-western-ghats' },
        { text: ' and opening the Mascarene Basin.' },
      ],
      [
        { text: 'That western rift — sharpened again when the Seychelles broke away — raised a broken plateau edge all along the Arabian Sea: the ' },
        { text: 'Western Ghats', articleSlug: 'madagascar-split-and-the-western-ghats' },
        { text: '. Unlike the Himalayas, they are not folded collision peaks, but a towering passive-margin escarpment that still intercepts summer monsoon rains and casts a dry shadow across the Deccan.' },
      ],
    ],
    images: [
      {
        src: 'assets/media/images/india-geo-st-marys-basalt.jpg',
        webp: 'assets/media/images/india-geo-st-marys-basalt.webp',
        alt: 'Hexagonal columnar volcanic rock formations at St. Mary’s Islands off Udupi, Karnataka.',
        caption: 'Polygonal lava pillars on St. Mary’s Islands — solidified evidence of the India–Madagascar split (~88 Ma).',
        credit: 'Image: Dil Shad Roshan · Wikimedia Commons · CC BY-SA 4.0.',
        fit: 'landscape',
      },
      {
        src: 'assets/media/images/india-geo-western-ghats-matheran.jpg',
        webp: 'assets/media/images/india-geo-western-ghats-matheran.webp',
        alt: 'Steep flat-topped volcanic cliffs of the Western Ghats escarpment at Matheran in Maharashtra.',
        caption: 'The dramatic escarpment at Matheran plunges from flat plateau tops down to the Konkan coast.',
        credit: 'Image: Nicholas (Nichalp) · Wikimedia Commons · CC BY-SA 2.5.',
        fit: 'landscape',
      },
    ],
    articleSlugs: ['madagascar-split-and-the-western-ghats'],
  },
  {
    id: 'fastest-continent',
    numeral: 'V',
    shortNav: 'The Sprint',
    era: 'c. 85 – 55 million years ago',
    title: 'The Fastest Continent on Earth',
    mood: 'ocean',
    layout: 'split-left',
    stats: [
      { value: '15–20 cm/yr', label: 'Peak northward drift rate across the Neo-Tethys Ocean' },
      { value: '~100 km', label: 'Unusually thin Indian lithosphere measured seismically' },
    ],
    paragraphs: [
      [
        { text: 'Normal continents creep at 2 to 5 centimetres a year. Once freed from Madagascar, the Indian plate broke every tectonic speed limit — racing north across the ' },
        { text: 'Neo-Tethys Ocean at 15 to 20 centimetres per year', articleSlug: 'fastest-continent-racing-across-tethys' },
        { text: ', crossing an entire hemisphere in just a few tens of millions of years.' },
      ],
      [
        { text: 'How? Geologists point to a double engine: hot mantle plumes may have shaved away the deep dragging keel beneath the continent, while ' },
        { text: 'two parallel subduction trenches', articleSlug: 'fastest-continent-racing-across-tethys' },
        { text: ' in the Tethys Ocean pulled the plate northward at twice normal force — briefly boosted even higher by the arriving Réunion plume.' },
      ],
    ],
    images: [
      {
        src: 'assets/media/images/india-geo-tethys-100ma.png',
        webp: 'assets/media/images/india-geo-tethys-100ma.webp',
        alt: 'Paleogeographic globe around 100 million years ago showing the wide Tethys Ocean separating India from Eurasia.',
        caption: 'Around 100 million years ago, a vast stretch of the Neo-Tethys Sea still lay north of drifting India.',
        credit: 'Image: Pierre Dèzes (1999), University of Basel (uploaded by Moumine) · Wikimedia Commons · Attribution.',
        fit: 'landscape',
      },
      {
        src: 'assets/media/images/india-geo-drift-timeline.jpg',
        webp: 'assets/media/images/india-geo-drift-timeline.webp',
        alt: 'Diagram tracing the northward motion of the Indian plate from 71 million years ago through collision with Eurasia.',
        caption: 'Step-by-step track of India’s sprint from southern latitudes into Asia from 71 Ma onward.',
        credit: 'Image: Haakon Fossen; English labels by Fowler&fowler · Wikimedia Commons · CC BY 3.0.',
        fit: 'portrait',
      },
    ],
    articleSlugs: ['fastest-continent-racing-across-tethys'],
  },
  {
    id: 'island-india',
    numeral: 'VI',
    shortNav: 'Island India',
    era: 'c. 69 – 66 million years ago',
    title: 'Dinosaurs & Lost Life on a Drifting Ark',
    mood: 'ancient',
    layout: 'split-right',
    stats: [
      { value: '6.6–9 m', label: 'Length of Rajasaurus, India’s horned Cretaceous predator' },
      { value: '3.5 m', label: 'Sanajeh indicus, fossilized coiled inside a dinosaur nest' },
    ],
    paragraphs: [
      [
        { text: 'For thirty million years, India was a subcontinent-sized island sailing across warm tropical seas. Along muddy riverbanks preserved in the Lameta Formation of Gujarat and Madhya Pradesh lived long-necked titanosaurs, early grass-eating dinosaurs, and the stout horned carnivore ' },
        { text: 'Rajasaurus narmadensis', articleSlug: 'dinosaurs-and-lost-life-of-island-india' },
        { text: '.' },
      ],
      [
        { text: 'At Dholi Dungri in Gujarat, paleontologists even unearthed a moment frozen in sand: the 3.5-metre snake ' },
        { text: 'Sanajeh indicus', articleSlug: 'dinosaurs-and-lost-life-of-island-india' },
        { text: ' coiled beside a crushed titanosaur egg and newly hatched baby — proof of a vibrant, Gondwanan-rooted ecosystem riding the drifting Indian ark right up to the eve of catastrophe.' },
      ],
    ],
    images: [
      {
        src: 'assets/media/images/india-geo-rajasaurus-exhibit.jpg',
        webp: 'assets/media/images/india-geo-rajasaurus-exhibit.webp',
        alt: 'Museum exhibit model of the horned dinosaur Rajasaurus narmadensis at the Regional Museum of Natural History in Bhopal.',
        caption: 'Reconstruction of Rajasaurus narmadensis in Bhopal — a Late Cretaceous abelisaurid closely kin to predators in Madagascar and South America.',
        credit: 'Image: Swapnil.Karambelkar · Wikimedia Commons · CC BY-SA 4.0.',
        fit: 'landscape',
      },
      {
        src: 'assets/media/images/india-geo-sanajeh-fossil.png',
        webp: 'assets/media/images/india-geo-sanajeh-fossil.webp',
        alt: 'Fossil slab of the snake Sanajeh indicus coiled inside a Late Cretaceous titanosaur nest.',
        caption: 'The extraordinary Dholi Dungri fossil slab capturing Sanajeh indicus inside a dinosaur hatchery.',
        credit: 'Image: Jeffrey A. Wilson, Dhananjay M. Mohabey, Shanan E. Peters, Jason J. Head · Wikimedia Commons · CC BY 2.5.',
        fit: 'landscape',
      },
    ],
    articleSlugs: ['dinosaurs-and-lost-life-of-island-india'],
  },
  {
    id: 'deccan-fire',
    numeral: 'VII',
    shortNav: 'Deccan Fire',
    era: 'c. 67 – 63 million years ago',
    title: 'A Peninsula on Fire & the End of the Dinosaurs',
    mood: 'fire',
    layout: 'feature-top',
    stats: [
      { value: '500,000+ km²', label: 'Surviving footprint of Deccan Traps basalt across India' },
      { value: '~66 Ma', label: 'Both Deccan peak eruptions & Chicxulub impact coincide' },
    ],
    paragraphs: [
      [
        { text: 'As India slid across the Réunion mantle plume, colossal cracks tore open across the west-central crust. Sheet after sheet of molten basalt poured across the landscape, piling up the stepped plateaus of the ' },
        { text: 'Deccan Traps', articleSlug: 'deccan-traps-fire-across-the-peninsula' },
        { text: ' — burying half a million square kilometres, splitting off the Seychelles, and later weathering into Maharashtra’s black cotton soil and Ajanta’s carved rock walls.' },
      ],
      [
        { text: 'At that exact horizon — 66 million years ago — a 10-kilometre asteroid struck Mexico’s Yucatán Peninsula. High-precision 2019 Science studies sharpened one of Earth’s greatest debates: ' },
        { text: 'did Deccan volcanism prime the planet before Chicxulub delivered the knockout blow?', articleSlug: 'deccan-traps-and-end-cretaceous-extinction' },
      ],
    ],
    images: [
      {
        src: 'assets/media/images/india-geo-deccan-skysat.jpg',
        webp: 'assets/media/images/india-geo-deccan-skysat.webp',
        alt: 'Satellite view of stepped basalt plateaus of the Deccan Traps in Maharashtra.',
        caption: 'Terraced volcanic plateaus of the Deccan Traps in Maharashtra — “trap” comes from the Swedish word for stairs.',
        credit: 'Image: Planet Labs, Inc · Wikimedia Commons · CC BY-SA 4.0.',
        fit: 'landscape',
      },
      {
        src: 'assets/media/images/india-geo-deccan-traps-photo.jpg',
        webp: 'assets/media/images/india-geo-deccan-traps-photo.webp',
        alt: 'Stacked horizontal layers of dark Deccan basalt exposed across steep hillsides.',
        caption: 'Individual flood-basalt lava flows stacked neatly like pages of a volcanic book.',
        credit: 'Image: Shyamal L. · Wikimedia Commons · CC0.',
        fit: 'landscape',
      },
      {
        src: 'assets/media/images/india-geo-chicxulub-crater.jpg',
        webp: 'assets/media/images/india-geo-chicxulub-crater.webp',
        alt: 'Gravity and topography image of the buried Chicxulub impact crater rim on the Yucatán Peninsula.',
        caption: 'Half a world away, the Chicxulub impact crater marks the sudden K–Pg boundary.',
        credit: 'Image: NASA/JPL-Caltech; labelled by David Fuchs · Wikimedia Commons · Public domain.',
        fit: 'landscape',
      },
    ],
    articleSlugs: [
      'deccan-traps-fire-across-the-peninsula',
      'deccan-traps-and-end-cretaceous-extinction',
    ],
  },
  {
    id: 'the-collision',
    numeral: 'VIII',
    shortNav: 'The Crash',
    era: 'c. 59 – 45 million years ago',
    title: 'When India Slammed Into Eurasia — Closing a Sea',
    mood: 'collision',
    layout: 'feature-top',
    stats: [
      { value: '59 → 50 Ma', label: 'Window from first Asian sand arrival to hard suturing' },
      { value: '4,200+ m', label: 'Elevation of marine ammonite beds in Spiti Valley today' },
    ],
    paragraphs: [
      [
        { text: 'Light, buoyant continental crust refuses to sink cleanly into the mantle. Between roughly 59 and 50 million years ago, India’s northern margin jammed against southern Eurasia along the 2,000-kilometre ' },
        { text: 'Indus–Yarlung Tsangpo suture zone', articleSlug: 'collision-closing-the-tethys-sea' },
        { text: ', trapping slices of crushed ocean floor between two continents and slamming India’s brakes from ~15–20 cm/year down to ~4–5 cm/year.' },
      ],
      [
        { text: 'The vanished Neo-Tethys did not disappear without witnesses. In Spiti Valley, Ladakh, and Nepal’s Kali Gandaki gorge, coiled Jurassic ammonites — including sacred ' },
        { text: 'shaligrams', articleSlug: 'tethys-fossils-high-in-the-himalayas' },
        { text: ' — now lie locked inside limestone cliffs four kilometres above the sea.' },
      ],
    ],
    images: [
      {
        src: 'assets/media/images/india-geo-himalaya-zones-map.jpg',
        webp: 'assets/media/images/india-geo-himalaya-zones-map.webp',
        alt: 'Tectonostratigraphic map showing the Indus–Yarlung suture zone dividing Indian rock belts from Tibet.',
        caption: 'Major tectonic belts stitched together along the Indus–Yarlung suture seam.',
        credit: 'Image: 11lawpt1 · Wikimedia Commons · CC BY-SA 4.0.',
        fit: 'landscape',
      },
      {
        src: 'assets/media/images/india-geo-spiti-valley.jpg',
        webp: 'assets/media/images/india-geo-spiti-valley.webp',
        alt: 'Folded high-altitude sedimentary mountains in Spiti Valley, Himachal Pradesh.',
        caption: 'Folded Tethyan seabed strata towering over Spiti Valley.',
        credit: 'Image: Carlos Adampol Galindo · Wikimedia Commons · CC BY-SA 2.0.',
        fit: 'landscape',
      },
      {
        src: 'assets/media/images/india-geo-shaligram-stones.jpg',
        webp: 'assets/media/images/india-geo-shaligram-stones.webp',
        alt: 'Smooth black river-worn shaligram stones displaying coiled Jurassic ammonite shells.',
        caption: 'Shaligram concretions from the Kali Gandaki gorge — Jurassic cephalopods carried from the high Himalaya into sacred memory.',
        credit: 'Image: Prajina Khatiwada · Wikimedia Commons · CC BY-SA 4.0.',
        fit: 'landscape',
      },
    ],
    articleSlugs: [
      'collision-closing-the-tethys-sea',
      'tethys-fossils-high-in-the-himalayas',
    ],
  },
  {
    id: 'himalayas',
    numeral: 'IX',
    shortNav: 'Himalayas',
    era: 'c. 25 – 5 million years ago',
    title: 'Raising the Roof of the World',
    mood: 'alpine',
    layout: 'split-left',
    stats: [
      { value: '8,848.86 m', label: 'Summit of Everest, capped by Ordovician marine limestone' },
      { value: '65–75 km', label: 'Double-thickened crust beneath southern Tibet' },
    ],
    paragraphs: [
      [
        { text: 'India did not stop on contact. It plowed another 2,000 to 3,000 kilometres northward, slicing giant rock sheets off its margin and stacking them south across the Main Central, Main Boundary, and Main Frontal thrusts — ' },
        { text: 'raising the Himalayas and the Tibetan Plateau', articleSlug: 'building-the-himalayas-and-tibetan-plateau' },
        { text: '.' },
      ],
      [
        { text: 'At Everest’s summit pyramid, ancient Ordovician sea-lily limestone rests above a giant fault that pulled the crystalline core upward. At both ends of the arc — Nanga Parbat and Namcha Barwa — ferocious rivers cut deep gorges while hot basement rock races skyward at up to 5–10 millimetres per year.' },
      ],
    ],
    images: [
      {
        src: 'assets/media/images/india-geo-everest-north-face.jpg',
        webp: 'assets/media/images/india-geo-everest-north-face.webp',
        alt: 'Mount Everest’s towering North Face rising above Tibet, showing banded sedimentary strata near the summit.',
        caption: 'Mount Everest’s North Face — banded Ordovician ocean limestone perched nearly nine kilometres high.',
        credit: 'Image: Luca Galuzzi (Lucag) · Wikimedia Commons · CC BY-SA 2.5.',
        fit: 'landscape',
      },
      {
        src: 'assets/media/images/india-geo-nanga-parbat.jpg',
        webp: 'assets/media/images/india-geo-nanga-parbat.webp',
        alt: 'Aerial view of the towering snow-covered massif of Nanga Parbat.',
        caption: 'Nanga Parbat (8,126 m) anchors the western hairpin bend of the Himalayan arc.',
        credit: 'Image: Guilhem Vellut · Wikimedia Commons · CC BY-SA 2.0.',
        fit: 'landscape',
      },
    ],
    articleSlugs: ['building-the-himalayas-and-tibetan-plateau'],
  },
  {
    id: 'rivers-monsoon',
    numeral: 'X',
    shortNav: 'Rivers & Rain',
    era: 'c. 24 – 7 million years ago',
    title: 'Forging the Plains, the Fan & the Monsoon',
    mood: 'monsoon',
    layout: 'feature-top',
    stats: [
      { value: '~1 billion t/yr', label: 'Sediment swept down the Ganga–Brahmaputra into the sea' },
      { value: '3,000 km', label: 'Length of the underwater Bengal Fan in the Indian Ocean' },
    ],
    paragraphs: [
      [
        { text: 'The sheer weight of the Himalayas bowed the front of India downward into a trough up to six kilometres deep. Eroded mountain silt poured off the peaks, filling the ' },
        { text: 'Indo-Gangetic Plain', articleSlug: 'indo-gangetic-plains-and-himalayan-rivers' },
        { text: ' and spilling through the Ganga–Brahmaputra Delta to build the gigantic underwater Bengal Fan — Earth’s largest pile of sediment.' },
      ],
      [
        { text: 'At the same time, the mountain wall reshaped the sky. By insulating northern India from cold Central Asian air — not just acting as a solar stove over Tibet — the collision locked in the seasonal ' },
        { text: 'South Asian monsoon', articleSlug: 'how-the-crash-created-the-indian-monsoon' },
        { text: '. Around 8–7 million years ago, monsoon shifts and falling CO₂ turned dense woodlands across northern India into vast open C₄ grasslands.' },
      ],
    ],
    images: [
      {
        src: 'assets/media/images/india-geo-ganges-delta-modis.jpg',
        webp: 'assets/media/images/india-geo-ganges-delta-modis.webp',
        alt: 'NASA MODIS satellite view showing milky pale Himalayan sediment plumes pouring from the Ganga–Brahmaputra Delta.',
        caption: 'Pulverized Himalaya flowing straight into the Bay of Bengal through the world’s largest delta.',
        credit: 'Image: MODIS Land Rapid Response Team, NASA GSFC · Wikimedia Commons · Public domain.',
        fit: 'landscape',
      },
      {
        src: 'assets/media/images/india-geo-bengal-fan.png',
        webp: 'assets/media/images/india-geo-bengal-fan.webp',
        alt: 'Bathymetric map showing the huge extent of the Bengal Fan across the Bay of Bengal.',
        caption: 'The Bengal Fan stores more than 17 million years of continuous Himalayan erosion.',
        credit: 'Image: Ryan et al. (2009) via GeoMapApp; labelled by DeWikiMan · Wikimedia Commons · CC BY 4.0.',
        fit: 'landscape',
      },
      {
        src: 'assets/media/images/india-geo-aerosols-india-modis.jpg',
        webp: 'assets/media/images/india-geo-aerosols-india-modis.webp',
        alt: 'Satellite image showing haze trapped south of the Himalayan wall while skies over Tibet stay clear.',
        caption: 'Dust and moisture banked cleanly against the Himalayas — the atmospheric barrier in a single glance.',
        credit: 'Image: MODIS Land Rapid Response Team, NASA GSFC · Wikimedia Commons · Public domain.',
        fit: 'landscape',
      },
    ],
    articleSlugs: [
      'indo-gangetic-plains-and-himalayan-rivers',
      'how-the-crash-created-the-indian-monsoon',
    ],
  },
  {
    id: 'siwaliks-today',
    numeral: 'XI',
    shortNav: 'Today',
    era: '18 million years ago – present',
    title: 'Lost Giants & a Collision That Never Stopped',
    mood: 'alpine',
    layout: 'split-right',
    stats: [
      { value: '~20 mm/yr', label: 'Current convergence absorbed across the Himalayan arc' },
      { value: 'M 7.8–8.6', label: 'Historic earthquakes along the locked plate boundary' },
    ],
    paragraphs: [
      [
        { text: 'Along the folded outer edge of the Himalayas, the young ' },
        { text: 'Siwalik foothills', articleSlug: 'siwaliks-ancient-mammals-and-india-today' },
        { text: ' preserve a vivid parade of Neogene life: the moose-antlered giant giraffid Sivatherium, forest apes like Sivapithecus, early horses, and colossal tortoises roaming just before Pleistocene hominins arrived.' },
      ],
      [
        { text: 'And the crash is not over. Bedrock GPS stations catch India still pushing northeast beneath Asia today — locking strain along the Main Himalayan Thrust that snaps periodically in great earthquakes from 1897 Assam and 1934 Bihar–Nepal to 2005 Kashmir and 2015 Gorkha.' },
      ],
    ],
    images: [
      {
        src: 'assets/media/images/india-geo-shivalik-rishikesh.jpg',
        webp: 'assets/media/images/india-geo-shivalik-rishikesh.webp',
        alt: 'The Ganga river emerging past the forested folded Shivalik foothills near Rishikesh.',
        caption: 'The Shivalik foothills near Rishikesh — ancient river sediments folded up by the advancing Himalayan front.',
        credit: 'Image: Ken Wieland · Wikimedia Commons · CC BY-SA 2.0.',
        fit: 'landscape',
      },
      {
        src: 'assets/media/images/india-geo-sivatherium-skeleton.jpg',
        webp: 'assets/media/images/india-geo-sivatherium-skeleton.webp',
        alt: 'Mounted fossil skeleton of the giant extinct giraffid Sivatherium giganteum.',
        caption: 'Sivatherium giganteum — a massive extinct giraffid from the Siwalik beds.',
        credit: 'Image: Basu et al. · Wikimedia Commons · CC BY 4.0.',
        fit: 'landscape',
      },
      {
        src: 'assets/media/images/india-geo-nepal-2015-usgs.png',
        webp: 'assets/media/images/india-geo-nepal-2015-usgs.webp',
        alt: 'USGS map of the 2015 Gorkha, Nepal magnitude 7.8 earthquake and its aftershocks.',
        caption: 'The April 2015 Gorkha earthquake (M 7.8) mapped by the U.S. Geological Survey along the locked Himalayan fault.',
        credit: 'Image: U.S. Geological Survey · Wikimedia Commons · Public domain.',
        fit: 'landscape',
      },
    ],
    articleSlugs: ['siwaliks-ancient-mammals-and-india-today'],
  },
];
