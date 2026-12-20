export type Artwork = {
  id: number;
  slug: string;
  src: string;
  alt: string;
  title: string;
  description: string;
  // SEO titles omit the artist suffix; pageMetadata adds it once.
  seoTitle?: string;
  seoDescription?: string;
  subject?: string[];
  location?: string;
  keywords?: string[];
  medium: "Oil" | "Acrylic" | "Acrylic/Oil";
  year: string;
  orientation: "horizontal" | "vertical";
  categories: string[];
  width: number;
  height: number;
};

export const artworks: Artwork[] = [
  {
    id: 1,
    src: "/cafe_terrace_at_night.jpg",
    width: 2823,
    height: 3624,
    alt: "A yellow café awning and tables beside a cobbled street under a deep blue night sky",
    title: "Cafe Terrace at Night",
    slug: "cafe-terrace-at-night",
    seoDescription: "Ritul Jain revisits Van Gogh’s Café Terrace at Night in acrylic and oil, contrasting a yellow café with the deep blue of the night sky.",
    description:
      "Inspired by Van Gogh's iconic painting, this piece captures the vibrant nightlife of a café terrace. Funny story about this one is that this was my 3rd attempt at painting this.",
    medium: "Acrylic/Oil",
    year: "June, 2024",
    orientation: "vertical",
    categories: ["urban", "nature"],
  },
  {
    id: 2,
    src: "/candle_rain.jpg",
    width: 3024,
    height: 4032,
    alt: "A candle flame reflected in a dark window streaked with rain",
    title: "Reflections",
    slug: "reflections",
    seoDescription: "A single candle lights a rainy window in Reflections, an acrylic painting by Ritul Jain. A second flame appears in the dark blue glass.",
    description:
      "This contemplative piece explores the theme of reflection both literally and metaphorically. The raindrops on the window create a distorted view of the world outside, while the candle's flame casts dancing shadows. The interplay of light and water creates a dreamlike quality, inviting viewers to reflect on their own inner thoughts and emotions.",
    medium: "Acrylic",
    year: "September, 2022",
    orientation: "vertical",
    categories: ["urban", "water"],
  },
  {
    id: 3,
    src: "/cat_rain.jpg",
    width: 3024,
    height: 4032,
    alt: "A gray cat on a windowsill looking out through rain at a green field",
    title: "The Cat on the Window",
    slug: "the-cat-on-the-window",
    seoTitle: "The Cat on the Window — Acrylic Art",
    seoDescription: "An acrylic painting by Ritul Jain of a cat watching the rain, with a warm interior contrasting with the wet world outside.",
    subject: ["cat", "rainy window"],
    keywords: ["cat painting", "rainy window", "acrylic animal portrait"],
    description:
      "A serene moment captured in this intimate portrait of a cat watching the rain. The contrast between the warm interior and the cool, wet world outside creates a sense of comfort and security. The detailed rendering of the raindrops and the cat's fur texture showcases the artist's attention to detail and ability to convey mood through subtle elements.",
    medium: "Acrylic",
    year: "November, 2023",
    orientation: "vertical",
    categories: ["urban", "water"],
  },
  {
    id: 4,
    src: "/mount_rainier.jpg",
    width: 3024,
    height: 4032,
    alt: "Snow-covered Mount Rainier above evergreens and a meadow of wildflowers",
    title: "Mount Rainier",
    slug: "mount-rainier",
    seoTitle: "Mount Rainier Acrylic Painting",
    seoDescription: "An acrylic painting of snow-capped Mount Rainier and the surrounding wilderness by Seattle artist Ritul Jain.",
    subject: ["Mount Rainier", "mountains"],
    keywords: ["Mount Rainier painting", "Washington landscape", "acrylic landscape"],
    location: "Mount Rainier, Washington",
    description:
      "This majestic landscape captures the awe-inspiring presence of Mount Rainier. The snow-capped peak rises dramatically against the sky, while the surrounding wilderness is rendered with rich detail. The painting conveys both the grandeur of nature and the peaceful solitude found in wild places, inviting viewers to contemplate their relationship with the natural world.",
    medium: "Acrylic",
    year: "December, 2022",
    orientation: "vertical",
    categories: ["landscape", "nature"],
  },
  {
    id: 5,
    src: "/whispers_of_the_valley.jpg",
    width: 5022,
    height: 3766,
    alt: "A rocky stream winding through a green valley under pink clouds",
    title: "Whispers of the Valley",
    slug: "whispers-of-the-valley",
    seoDescription: "A mountain stream runs between boulders and evergreens in Whispers of the Valley, an oil landscape by Ritul Jain.",
    description:
      "A serene valley landscape where mist dances between rolling hills. The soft morning light creates a dreamlike atmosphere, while subtle details in the foreground add depth and texture. This piece captures the quiet moments when nature speaks in whispers.",
    medium: "Oil",
    year: "January, 2025",
    orientation: "horizontal",
    categories: ["landscape", "nature"],
  },
  {
    id: 6,
    src: "/chasing_the_horizon.jpg",
    width: 4946,
    height: 3710,
    alt: "An open road leading through evergreen forest toward snowcapped mountains",
    title: "Chasing the Horizon",
    slug: "chasing-the-horizon",
    seoDescription: "A drive back from the mountains inspired Chasing the Horizon, an acrylic landscape by Ritul Jain of an open road beneath snowcapped peaks.",
    description:
      "An expansive landscape that captures the endless pursuit of the horizon. The dramatic sky meets the earth in a symphony of colors, while the foreground elements create a sense of journey and discovery. I was driving back from the mountains and this was the view that greeted me. I love the colors and the vibe of this one.",
    medium: "Acrylic",
    year: "February, 2025",
    orientation: "horizontal",
    categories: ["landscape", "nature"],
  },
  {
    id: 7,
    src: "/california_dreaming.jpg",
    width: 3494,
    height: 2620,
    alt: "Golden light on coastal cliffs with a rocky outcrop in the ocean",
    title: "California Dreaming",
    slug: "california-dreaming",
    seoDescription: "In California Dreaming, Ritul Jain paints a childhood idea of the California coast, with golden light falling across cliffs and blue water.",
    description:
      "A vibrant interpretation of California's iconic landscapes, where golden light meets coastal beauty. I think this is how i thought how California would be when i was a kid and saw the movies. I love the colors and the vibe of this one.",
    medium: "Acrylic",
    year: "March, 2025",
    orientation: "horizontal",
    categories: ["landscape", "nature", "urban"],
  },
  {
    id: 8,
    src: "/enchanted_falls.jpg",
    width: 4032,
    height: 3024,
    alt: "A wide waterfall spilling between green cliffs into a blue pool",
    title: "Enchanted Falls",
    slug: "enchanted-falls",
    seoDescription: "Water spills over a broad cliff into a blue pool in Enchanted Falls, an oil painting by Ritul Jain set among green hills.",
    description:
      "A mystical waterfall scene that feels like stepping into a fantasy world. The cascading water creates a mesmerizing pattern, while the surrounding vegetation is rendered in rich, vibrant greens. The play of light through the water creates a magical atmosphere, suggesting a hidden realm where nature's beauty is amplified beyond the ordinary.",
    medium: "Oil",
    year: "April, 2024",
    orientation: "horizontal",
    categories: ["landscape", "nature", "water"],
  },
  {
    id: 9,
    src: "/gasworks.jpeg",
    width: 4032,
    height: 3024,
    alt: "Seattle skyline and Space Needle across Lake Union from Gas Works Park",
    title: "Gasworks Park",
    slug: "gasworks-park",
    seoTitle: "Gas Works Park Painting, Seattle",
    seoDescription: "Ritul Jain’s acrylic view from Gas Works Park looks across Lake Union toward the Seattle skyline and the Space Needle.",
    subject: ["Seattle skyline", "Space Needle", "Lake Union"],
    keywords: ["Gas Works Park painting", "Seattle skyline", "acrylic painting"],
    location: "Gas Works Park, Seattle, Washington",
    description:
      "From Gas Works Park, the Seattle skyline stretches across Lake Union. The Space Needle stands off to the right, and broad strokes of blue fill the foreground with ripples on the water.",
    medium: "Acrylic",
    year: "May, 2023",
    orientation: "horizontal",
    categories: ["urban", "landscape"],
  },
  {
    id: 10,
    src: "/half_mountain.jpeg",
    width: 4032,
    height: 3024,
    alt: "Snowy peaks and evergreen trees reflected in a still mountain lake",
    title: "Somewhere in the Mountains",
    slug: "somewhere-in-the-mountains",
    seoDescription: "In Somewhere in the Mountains, Ritul Jain uses oil paint to capture snow-covered peaks and a line of evergreens reflected in a lake.",
    description:
      "A contemplative mountain scene that captures the quiet majesty of alpine landscapes. The partial view of the mountain peak creates a sense of mystery and wonder, inviting viewers to imagine what lies beyond the frame. The subtle color palette and careful attention to light and shadow convey the changing moods of mountain weather and the timeless quality of these ancient formations.",
    medium: "Oil",
    year: "June, 2023",
    orientation: "horizontal",
    categories: ["landscape", "nature"],
  },
  {
    id: 11,
    src: "/whispering_peaks.jpg",
    width: 3857,
    height: 2858,
    alt: "Snowy mountain peaks framed by two fir trees against a red and gold sky",
    title: "Whispering Peaks",
    slug: "whispering-peaks",
    seoDescription: "Dark fir trees frame snowy peaks against a red and gold sky in Whispering Peaks, an acrylic mountain landscape by Ritul Jain.",
    description:
      "This atmospheric landscape captures the ethereal quality of mountain peaks shrouded in mist. The soft, diffused light creates a dreamlike atmosphere, while the jagged peaks emerge dramatically from the clouds. The painting conveys both the physical grandeur of the mountains and the spiritual resonance they hold, suggesting the whispers of ancient stories carried on the mountain winds.",
    medium: "Acrylic",
    year: "July, 2022",
    orientation: "horizontal",
    categories: ["landscape", "nature"],
  },
  {
    id: 12,
    src: "/sunset_paradise.jpg",
    width: 4032,
    height: 3024,
    alt: "An orange cloud above a winding river reflecting the sunset",
    title: "Sunset Paradise",
    slug: "sunset-paradise",
    seoDescription: "A winding river catches the last light beneath a glowing orange cloud in Sunset Paradise, an oil landscape by Ritul Jain.",
    description:
      "A vibrant sunset scene that captures the magical transition between day and night. The rich oranges, pinks, and purples of the sky create a dramatic backdrop, while the silhouetted landscape adds depth and contrast. The painting conveys the fleeting beauty of these moments and the sense of peace that comes with watching the day draw to a close.",
    medium: "Oil",
    year: "August, 2023",
    orientation: "horizontal",
    categories: ["landscape", "nature"],
  },
  {
    id: 13,
    src: "/the_watson.jpg",
    width: 4281,
    height: 5708,
    alt: "A gray and white cat sitting upright on a blue surface",
    title: "The Watson",
    slug: "the-watson",
    seoDescription: "Meet Watson, a friend’s gray and white cat. Ritul Jain painted this acrylic portrait during a cat painting class.",
    description:
      "Meet Watson — my friends cat! We went to a cat painting class and, of course, ended up painting the legend himself. Honestly, Watson is a poser haha — I love the way he poses for the camera! The colors, the vibe, the whiskers… I’m obsessed! This one was such a purr-fect experience!",
    medium: "Acrylic",
    year: "May, 2025",
    orientation: "vertical",
    categories: ["urban", "cat"],
  },
  {
    id: 14,
    src: "/the_cat_on_the_ladder.jpg",
    width: 4272,
    height: 5712,
    alt: "A black cat stretched out on a yellow step beside a potted plant",
    title: "The Cat on the Ladder",
    slug: "the-cat-on-the-ladder",
    seoDescription: "A black cat stretches across a yellow step in The Cat on the Ladder, an acrylic painting Ritul Jain started at a work event.",
    description:
      "Just a random cat on a ladder. I went to a work event where we were painting cats and I ended up painting this one. It's a bit incomplete but it did turn out pretty good.",
    medium: "Acrylic",
    year: "June, 2025",
    orientation: "vertical",
    categories: ["urban", "cat"],
  },
  {
    id: 16,
    src: "/the_house_in_the_valley.jpg",
    width: 5712,
    height: 4284,
    alt: "A lone house with a red roof in a meadow below a mountain range",
    title: "The House in the Valley",
    slug: "the-house-in-the-valley",
    seoDescription: "A sleepless night gave Ritul Jain time to paint an imagined mountain valley, with a small red-roofed house in a sunlit meadow.",
    description:
      "This one's one of my favorites. It was late at night, and for some reason I could not sleep. I ended up painting this one. I had the scene in my head for a while, and I'm glad I finally got to paint it. The house turned out to be really good, and I'm happy with the colors and the vibe of this one.",
    medium: "Acrylic",
    year: "July, 2025",
    orientation: "horizontal",
    categories: ["landscape", "nature"],
  },
  {
    id: 15,
    src: "/wicked_waves.jpg",
    width: 5712,
    height: 4284,
    alt: "Purple-gray waves breaking against rocks beneath a pale sky",
    title: "Wicked Waves",
    slug: "wicked-waves",
    seoDescription: "In Wicked Waves, Ritul Jain takes on the challenge of painting breaking waves in acrylic at a Bob Ross–inspired paint night.",
    description:
      "So I went for this Bob Ross paint night at work where we were painting this one. I was a bit nervous but I'm glad I got to paint it. The waves are uhhh... tricky to paint. Still a long way to go with seascapes but its a good start. Still need to finish up the waves, but thats for another day!",
    medium: "Acrylic",
    year: "July, 2025",
    orientation: "horizontal",
    categories: ["seascape", "water"],
  },
  {
    id: 24,
    src: "/hiking_in_the_pacific_northwest.jpg",
    width: 2843,
    height: 2293,
    alt: "A hillside trail overlooking blue mountain ridges beneath a pink and orange sky",
    title: "Hiking in the Pacific Northwest",
    slug: "hiking-in-the-pacific-northwest",
    seoDescription: "Ritul Jain painted this Pacific Northwest mountain trail in acrylic as a farewell gift for a colleague who loves hiking.",
    description:
      "One of my colleagues at work was leaving the company. He's someone who enjoys hiking a lot and I wanted to give him something to remember me by. The Pacific Northwest is full of beautiful places with sunrises, sunsets, and hikes. This one was inspired by all of that.",
    medium: "Acrylic",
    year: "September, 2025",
    orientation: "horizontal",
    categories: ["landscape", "nature"],
  },
  {
    id: 23,
    src: "/under_the_moonlight.jpg",
    width: 3024,
    height: 4032,
    alt: "A glowing full moon behind a leafy tree against a starry sky",
    title: "Under the Moonlight",
    slug: "under-the-moonlight",
    seoDescription: "Ritul Jain used cotton swabs instead of a brush to paint this moonlit tree in acrylic, an early work after moving to Seattle.",
    description:
      "This one is old — I was feeling creative and was like, what if I try painting without a brush? What if I do it with just... ear buds? And that's what I did. It took a long time but we finally made it haha. One of my first paintings after moving to Seattle!",
    medium: "Acrylic",
    year: "April, 2022",
    orientation: "vertical",
    categories: ["landscape", "nature"],
  },
  {
    id: 22,
    src: "/sunset_at_the_lighthouse.jpg",
    width: 1242,
    height: 1148,
    alt: "A white lighthouse on a rocky shore in the pink light of sunset",
    title: "Sunset at the Lighthouse",
    slug: "sunset-at-the-lighthouse",
    seoDescription: "A sunset in a Pacific Northwest coastal town inspired this acrylic lighthouse painting by Ritul Jain, made for a friend moving to London.",
    description:
      "A close friend of mine was moving to London and he wanted some artwork from me. I painted this as it reminds me of a sunset I saw in a small coastal town in the Pacific Northwest. I don't have the proper picture for it but this is what I have so oh well. It was fun painting this!",
    medium: "Acrylic",
    year: "June, 2026",
    orientation: "horizontal",
    categories: ["landscape", "water"],
  },
  {
    id: 21,
    src: "/some_random_objects.jpg",
    width: 3246,
    height: 2552,
    alt: "Pink flowers in a vase beside a yellow kettle, a brown pot and fruit on a blue table",
    title: "Some Random Objects",
    slug: "some-random-objects",
    seoDescription: "Ritul Jain spent four weeks studying underpainting and oil techniques for this still life of flowers, a yellow kettle and fruit.",
    description:
      "Another art school assignment, but this one we painted for 4 weeks. The objects came out hyper-realistic for sure. We learned how to use oil and medium the right way, apply underpainting and what not. Super fun — and yep, not thaaat terrible!",
    medium: "Oil",
    year: "July, 2026",
    orientation: "horizontal",
    categories: ["still-life"],
  },
  {
    id: 20,
    src: "/some_random_fruits.jpg",
    width: 1242,
    height: 994,
    alt: "Red, yellow and green fruit arranged against a deep blue background",
    title: "Some Random Fruits",
    slug: "some-random-fruits",
    seoDescription: "For a first art school assignment, Ritul Jain returned to oil painting with a study of fruit set against a deep blue background.",
    description:
      "I joined art school and the first assignment we got was to paint some fruits in front of us. I tried oil paints for the first time after a long time and uhh — it wasn't terrible? A humble beginning!",
    medium: "Oil",
    year: "June, 2026",
    orientation: "horizontal",
    categories: ["still-life"],
  },
  {
    id: 19,
    src: "/i_wish_i_were_in_italy.jpg",
    width: 2584,
    height: 2042,
    alt: "Flower-lined steps descending past a seaside house to bright blue water",
    title: "I Wish I Were in Italy",
    slug: "i-wish-i-were-in-italy",
    seoDescription: "A seaside house, flowers and steps to the water make up the imagined coastal getaway in Ritul Jain’s acrylic painting I Wish I Were in Italy.",
    description:
      "Everyone wants to go to Italy! While this isn't Italy, the idea is the same — beaches, colorful houses, colorful flowers. Probably some coastal town that makes me want to go on a vacation. One day!",
    medium: "Acrylic",
    year: "May, 2026",
    orientation: "horizontal",
    categories: ["landscape", "urban", "water"],
  },
  {
    id: 18,
    src: "/bedtime_stories.jpg",
    width: 2998,
    height: 3998,
    alt: "A black cat reading a book in bed among blue and white striped pillows",
    title: "Bedtime Stories",
    slug: "bedtime-stories",
    seoDescription: "A cat reads in bed in Bedtime Stories. Ritul Jain used thick, glossy acrylic paint inspired by impasto works at the Seattle Art Museum.",
    description:
      "I was very much into impasto painting after seeing a few pieces at Seattle Art Museum — loved how textured things can be. So I ended up making this one. It's a cat in bed, reading a book, following its bedtime routine. Very textured and glossy. I have this one hanging on my balcony because why not!",
    medium: "Acrylic",
    year: "April, 2026",
    orientation: "vertical",
    categories: ["cat", "whimsical"],
  },
  {
    id: 17,
    src: "/a_ducky_outing.jpg",
    width: 1477,
    height: 2041,
    alt: "Two ducks in sunglasses sharing a picnic with pizza against a pink background",
    title: "A Ducky Outing",
    slug: "a-ducky-outing",
    seoDescription: "Two ducks in sunglasses share a pizza on a picnic date in A Ducky Outing, a playful acrylic painting by Ritul Jain.",
    description:
      "Two ducks out on a date on a picnic — how cute is that? I made this one at work's art studio and honestly it just makes me want to go for a picnic haha. Such a fun one to paint!",
    medium: "Acrylic",
    year: "March, 2026",
    orientation: "vertical",
    categories: ["nature", "whimsical"],
  },
];

export const orderedArtworks = [...artworks].sort(
  (a, b) =>
    Date.parse(b.year.replace(",", " 1,")) -
      Date.parse(a.year.replace(",", " 1,")) || b.id - a.id,
);

// Only send fields used by the interactive archive to the browser.
export function artworkPreview({
  id, slug, src, alt, title, medium, year, width, height, orientation,
}: Artwork) {
  return { id, slug, src, alt, title, medium, year, width, height, orientation };
}

export type ArtworkPreview = ReturnType<typeof artworkPreview>;

export function getArtwork(slug: string) {
  return artworks.find((artwork) => artwork.slug === slug);
}
