export type GalleryImage = { src: string; label: string };

export type Suite = {
  slug: string;
  name: string;
  category: "Haveli" | "Chhatri" | "Aangan" | "Gali";
  size: number;
  guests: number;
  parking: boolean;
  price: number;
  view: string;
  short: string;
  intro: string;
  paragraphs: string[];
  features: string[];
  images: GalleryImage[];
  isNew?: boolean;
};

const IMG = (name: string) => `/images/${name}.jpg`;

const featureBase = [
  "King or queen bed with hand-block cotton linen",
  "Rain shower with kesar-soap amenities",
  "Filtered drinking water & chai kettle",
  "High-speed Wi-Fi and a quiet work nook",
  "Individually controlled air conditioning",
  "Daily housekeeping and fresh linen on request",
  "Complimentary breakfast in the aangan",
  "Local SIM assistance and airport pickup on request",
];

function gallery(cover: string, extra: string[]): GalleryImage[] {
  const labels = ["The bedroom", "The sitting room", "Details & textures", "The courtyard", "Morning chai", "The neighbourhood"];
  const sources = [cover, ...extra];
  return labels.map((label, i) => ({ src: IMG(sources[i % sources.length]), label }));
}

export const suites: Suite[] = [
  {
    slug: "haveli-n1",
    name: "Haveli N°1",
    category: "Haveli",
    size: 60,
    guests: 3,
    parking: true,
    price: 7800,
    view: "Jaali courtyard",
    short: "Our signature suite wrapped around a carved jaali window.",
    intro: "A generous first-floor suite in the old family wing, with a carved jaali window that throws honeycomb shadows across the bed every afternoon.",
    paragraphs: [
      "Haveli N°1 is the room we would choose ourselves: lime-plastered walls in warm ivory, a low charpai-style daybed by the window, and a bathroom clad in Kota stone with a rain shower open to the sky. The bed faces the inner courtyard, so the first thing you hear is the temple bell and the kettle being put on downstairs.",
      "Sleeps three with a daybed for a child or a friend. Breakfast is served wherever you like — on the terrace, in the aangan, or on your own doorstep at whatever hour your body clock asks for.",
    ],
    features: [...featureBase, "Private jaali balcony with courtyard view", "Daybed that converts for a third guest"],
    images: gallery("haveli-1", ["gallery-2", "gallery-5", "jaipur-6", "gallery-3", "jaipur-1"]),
  },
  {
    slug: "haveli-n2",
    name: "Haveli N°2",
    category: "Haveli",
    size: 45,
    guests: 3,
    parking: true,
    price: 6400,
    view: "Old-city rooftops",
    short: "A calm corner room with a deep window seat and rooftop views.",
    intro: "Tucked into the north-east corner of the haveli, Haveli N°2 is a shady retreat after a morning in the bazaar, with a deep window seat made for reading.",
    paragraphs: [
      "The room takes its palette from the pink sandstone outside: blush plaster, a rust-red quilt, and brass lamps that make everything glow after dusk. The window seat doubles as a third bed, and the rooftop beyond it is where neighbours fly kites on Makar Sankranti.",
      "A short flight of stairs leads to the shared terrace, where we serve sunset chai at six. The bathroom is compact but considered, with a rain shower and hand-pounded ubtan soap.",
    ],
    features: [...featureBase, "Deep window seat with rooftop view", "Shared terrace access"],
    images: gallery("chhatri-2", ["haveli-1", "gallery-4", "jaipur-6", "gallery-1", "jaipur-2"]),
  },
  {
    slug: "haveli-n3",
    name: "Haveli N°3",
    category: "Haveli",
    size: 120,
    guests: 6,
    parking: true,
    price: 14800,
    view: "Aangan & chhatri",
    short: "A two-bedroom haveli apartment with a private sit-out and courtyard views.",
    intro: "Our largest home-away: two bedrooms, a living room, a kitchenette and a long sit-out overlooking the aangan. Made for families and slow-travelling friends.",
    paragraphs: [
      "Haveli N°3 occupies the entire garden level of the old wing. There are two bedrooms — one king, one twin — a shared sitting room with a writing desk, and a kitchenette stocked with chai, coffee and local namkeen. The sit-out opens onto the courtyard, where the neem tree keeps things cool until noon.",
      "We can arrange a private cooking session with our khansama, or a home-style dinner under the stars. Cots, high chairs and a nanny referral are available on request. Parking is inside the gate.",
    ],
    features: [...featureBase, "Two bedrooms and a separate living room", "Kitchenette with chai and coffee pantry", "Private courtyard sit-out", "Private home-style dinner on request"],
    images: gallery("gallery-1", ["gallery-2", "haveli-3", "jaipur-6", "gallery-3", "jaipur-1"]),
  },
  {
    slug: "haveli-n4",
    name: "Haveli N°4",
    category: "Haveli",
    size: 45,
    guests: 4,
    parking: true,
    price: 6900,
    view: "Neem tree terrace",
    short: "A twin-bed suite under the neem tree, with a broad private terrace.",
    intro: "Haveli N°4 sits at the top of the east stair, opening onto a broad private terrace that catches the breeze off the Nahargarh hills.",
    paragraphs: [
      "Two full beds, a stone writing table and a string of paper kites on the wall make this the easy choice for friends travelling together. The terrace is yours alone: breakfast here, yoga here, or a plate of samosas at midnight.",
      "The bathroom is stone and brass with a skylight. If you are four, we add a rollaway bed at no extra charge. The room can also be set up as a king for couples.",
    ],
    features: [...featureBase, "Twin beds convertible to a king", "Private terrace with neem-tree shade", "Rollaway bed for a fourth guest on request"],
    images: gallery("chhatri-3", ["gallery-2", "gallery-5", "jaipur-6", "haveli-1", "jaipur-1"]),
  },
  {
    slug: "chhatri-n1",
    name: "Chhatri N°1",
    category: "Chhatri",
    size: 45,
    guests: 4,
    parking: false,
    price: 5900,
    view: "Amber hills",
    short: "A bright terrace-level room named for the little domed pavilion above it.",
    intro: "Chhatri N°1 opens directly onto the domed pavilion terrace, with a cushioned nook under the chhatri where you can watch the Amber fort turn gold at sunset.",
    paragraphs: [
      "The room is compact and cheerful: white lime walls, a rattan headboard, and a swing chair by the door. The chhatri terrace is shared with one other room, which means it almost always feels private.",
      "You are three minutes from the stepwell and a short e-rickshaw ride from the fort gate. We keep a cooler of chilled nimboo paani on the terrace through the day.",
    ],
    features: [...featureBase, "Shared chhatri terrace with hillside views", "Swing chair and outdoor seating", "E-rickshaw pickup on request"],
    images: gallery("haveli-3", ["chhatri-2", "gallery-4", "jaipur-2", "gallery-3", "jaipur-6"]),
  },
  {
    slug: "chhatri-n2",
    name: "Chhatri N°2",
    category: "Chhatri",
    size: 60,
    guests: 4,
    parking: false,
    price: 7400,
    view: "Pavilion dome",
    short: "A light-filled room with a seating alcove and a four-poster bed.",
    intro: "The upper-floor sibling of Chhatri N°1, with a four-poster bed, a low seating alcove and two arched windows framing the pavilion dome.",
    paragraphs: [
      "We wanted this room to feel like a deep breath. The four-poster is dressed in unbleached cotton, the alcove is lined with cushions for long card games, and a record player with a small stack of old Hindi film vinyl sits in the corner.",
      "The room sleeps four using the alcove's sofa bed. A candlelit dinner can be laid out on the terrace below with a day's notice.",
    ],
    features: [...featureBase, "Four-poster bed and cushioned seating alcove", "Sofa bed for two extra guests", "Record player and small vinyl library"],
    images: gallery("gallery-4", ["chhatri-3", "gallery-2", "jaipur-2", "chhatri-1", "jaipur-6"]),
  },
  {
    slug: "chhatri-n3",
    name: "Chhatri N°3",
    category: "Chhatri",
    size: 80,
    guests: 5,
    parking: false,
    price: 9200,
    view: "Fort & stepwell",
    short: "A top-floor hideaway with a private plunge pool and fort views.",
    intro: "Our top-floor hideaway, with a small cold-water plunge pool set into the terrace and an uninterrupted view of Amber fort on the ridge.",
    paragraphs: [
      "Chhatri N°3 is reached by its own stair, so you can come and go without passing anyone. Inside: a king bed, a daybed for two, and a dressing area behind a carved screen. Outside: a sun deck, an outdoor shower, and a plunge pool that is blissful after a hot day.",
      "Sleeps up to five. The terrace is wonderful for private dinners or a slow sunrise cup of coffee before the city wakes.",
    ],
    features: [...featureBase, "Private terrace with cold plunge pool", "Outdoor shower and sun deck", "Separate stair entrance", "Daybed for two extra guests"],
    images: gallery("gallery-2", ["gallery-1", "haveli-3", "jaipur-2", "gallery-5", "jaipur-6"]),
  },
  {
    slug: "aangan-n1",
    name: "Aangan N°1",
    category: "Aangan",
    size: 40,
    guests: 3,
    parking: false,
    price: 5200,
    view: "Inner courtyard",
    short: "A ground-floor room that steps straight into the courtyard.",
    intro: "The most sociable room in the house: French doors open directly onto the aangan, where breakfast, chai and impromptu conversations happen all day.",
    paragraphs: [
      "Aangan N°1 is simple, cool and full of light. Lime-washed walls, a recycled teak bed and a bathroom with traditional red-floor finish. The courtyard door is yours to throw open; the neem tree and the old marble swing are shared with everyone in the house.",
      "Ideal for solo travellers and couples who like to be in the middle of things. Sleeps three with a floor mattress for a child.",
    ],
    features: [...featureBase, "French doors opening to the courtyard", "Recycled teak furniture and lime-washed walls", "Floor mattress for a third guest"],
    images: gallery("aangan-1", ["gallery-3", "gallery-6", "jaipur-6", "gallery-2", "jaipur-1"]),
  },
  {
    slug: "gali-n1",
    name: "Gali N°1",
    category: "Gali",
    size: 40,
    guests: 2,
    parking: true,
    price: 4800,
    view: "Lane-side studio",
    short: "A neat lane-side studio for two, with its own entrance and parking.",
    intro: "A neat studio tucked beside the lane entrance, with its own door onto the street, a kitchenette and a parking spot by the gate.",
    paragraphs: [
      "Gali N°1 is our most independent space — perfect for a longer stay or for guests who value coming and going without ceremony. There is a queen bed, a two-seater table, a compact kitchenette and a window seat looking onto the lane's morning flower seller.",
      "You still get full access to the courtyard and terrace, and breakfast is delivered to your door if you'd rather not share the morning with anyone.",
    ],
    features: [...featureBase, "Private lane entrance with parking by the gate", "Kitchenette with induction hob and fridge", "Doorstep breakfast on request"],
    images: gallery("gallery-6", ["gallery-3", "gallery-5", "jaipur-6", "aangan-1", "jaipur-1"]),
  },
];

export const getSuite = (slug: string) => suites.find((s) => s.slug === slug);
export const formatINR = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const philosophy = [
  {
    index: "1",
    title: "Design",
    icon: "circles" as const,
    body: "Nothing in Nimboo House is loud. Lime plaster, recycled teak, hand-block cotton and lamps low enough to make you put your phone down. We restored what we could and quietly added only what a modern traveller needs.",
  },
  {
    index: "2",
    title: "Warmth",
    icon: "sun" as const,
    body: "A haveli is only as lovely as the people in it. We remember how you take your chai, leave a diya burning when you're out late, and treat your holiday as if you were staying with an old friend in Jaipur.",
  },
  {
    index: "3",
    title: "Vintage",
    icon: "arch" as const,
    body: "The house is 120 years young. Its arches, jaalis and stone floors have seen four generations of our family. We kept their patina intact — the chips and the hairline cracks are part of the story you're sleeping inside.",
  },
];

export const reviews = [
  { name: "Ananya & Rohan", from: "Mumbai", quote: "We came for two nights and stayed five. Meera's team made our anniversary feel like a family celebration, right down to the marigolds on the bed and a cake we never asked for.", avatar: "/images/avatar-1.jpg" },
  { name: "Claire Dubois", from: "Lyon, France", quote: "The most thoughtful stay of our three weeks in India. The room was beautiful, yes, but it was the small things — the peppermint chai at 5 pm, the umbrella left by the door when it rained.", avatar: "/images/avatar-2.jpg" },
  { name: "Kabir Mehta", from: "Bengaluru", quote: "I worked remotely from the terrace for a week. Fast Wi-Fi, filter coffee at seven sharp, and Jaipur's best views when I closed the laptop. I'm already looking for an excuse to return.", avatar: "/images/avatar-3.jpg" },
  { name: "Sofia Rossi", from: "Milan, Italy", quote: "Breakfast in the courtyard under the neem tree is a memory I'll keep for a long time. The team helped us plan every day — and told us where the locals actually eat.", avatar: "/images/avatar-4.jpg" },
  { name: "Priya Nair", from: "Kochi", quote: "Travelling alone as a woman, I felt completely at home here. The lane is quiet, the doors lock properly, and Meera checked in each evening without ever being intrusive.", avatar: "/images/avatar-5.jpg" },
  { name: "James & Mira Whitfield", from: "London, UK", quote: "A proper old haveli, restored with real restraint. It felt like staying in a design magazine spread that also happened to smell of cardamom and freshly baked biscuits.", avatar: "/images/avatar-6.jpg" },
];

export const nearby = [
  { name: "Amber Fort", time: "10 min by car" },
  { name: "Panna Meena ka Kund", time: "4 min walk" },
  { name: "Jal Mahal", time: "8 min by car" },
  { name: "Hawa Mahal", time: "16 min by car" },
  { name: "Johari Bazaar", time: "18 min by car" },
  { name: "Nahargarh Fort", time: "22 min by car" },
];

export const contact = {
  addressLines: ["Nimboo House, 14 Gali No. 3", "Brahmpuri, Amer Road", "Jaipur, Rajasthan 302002"],
  email: "hello@nimboohouse.in",
  phone: "+91 98290 45120",
  phoneHref: "+919829045120",
  checkIn: "2:00 pm",
  checkOut: "11:00 am",
};
