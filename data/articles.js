// Field Notes articles metadata
// Each article has a corresponding HTML file in /field-notes/ directory
// Format: /field-notes/{slug}

const articles = [
  {
    id: "why-im-buying-a-baritone-acoustic-guitar",
    slug: "why-im-buying-a-baritone-acoustic-guitar",
    title: "Why I'm Buying a Baritone Acoustic Guitar in 2027",
    excerpt: "Some of my favorite songs are too high for me, and I want to keep the original riff. Here's how I plan to get them back.",
    description: "Some of my favorite songs are too high for me, and I want to keep the original riff. Here's why a baritone acoustic guitar is my answer, and what's on my list.",
    category: "Gear & Technology",
    subcategories: ["Guitars", "Singing"],
    featured_image: "/images/articles/devin-frank-acoustic-guitar.jpg",
    webp: "/images/articles/devin-frank-acoustic-guitar-640.webp 640w, /images/articles/devin-frank-acoustic-guitar-1200.webp 1200w",
    featured_image_alt: "Devin Frank singing and playing an acoustic guitar",
    author: "Devin Frank",
    publication_date: "2026-12-23",
    updated_date: "2026-12-29",
    reading_time: 6,
    keywords: ["baritone acoustic guitar", "baritone guitar capo chart", "singing in a lower key", "Alvarez AEBT70ce", "Guild BT-258E", "Furch baritone"],
    related_gear: ["taylor-gs-mini-e-koa-plus"],
    related_articles: ["ev-evolve-50m-review", "your-setlist-shouldnt-survive-the-audience"],
    preview_html: "/field-notes/why-im-buying-a-baritone-acoustic-guitar"
  },

  {
    id: "allen-heath-cq-20b-virtual-soundcheck-review",
    slug: "allen-heath-cq-20b-virtual-soundcheck-review",
    title: "Allen & Heath CQ-20B Review: The Virtual Soundcheck Feature That Changed My Workflow",
    excerpt: "How SD-card multitrack playback changed my soundcheck—and why a wireless-control failure reminded me to bring a backup mixer.",
    description: "How I use the Allen & Heath CQ-20B's SD-card multitrack recording for virtual soundcheck, plus the wireless-control failure that taught me to carry a backup.",
    category: "Gear & Technology",
    subcategories: ["Sound & Production", "Mixers", "Gear Reviews"],
    featured_image: "/images/gear/cq-20b.png",
    webp: "/images/gear/cq-20b.webp",
    featured_image_alt: "Allen & Heath CQ-20B digital mixer",
    author: "Devin Frank",
    publication_date: "2026-11-02",
    updated_date: null,
    reading_time: 5,
    keywords: ["Allen & Heath CQ-20B review", "virtual soundcheck", "SD card multitrack recording", "digital mixer", "live sound"],
    related_gear: ["allen-heath-cq-20b"],
    related_articles: ["ev-evolve-50m-review"],
    preview_html: "/field-notes/allen-heath-cq-20b-virtual-soundcheck-review"
  },

  {
    id: "ev-evolve-50m-review",
    slug: "ev-evolve-50m-review",
    title: "EVOLVE 50M Review: The PA I Keep Taking to Gigs",
    excerpt: "After more than two years using one EVOLVE 50M for wine cafés, outdoor events and everything between, here's why it stays in my rig.",
    description: "My real-world EVOLVE 50M review after two-plus years of gigs: coverage, sound quality, portability, built-in mixing, and who should buy it.",
    category: "Gear & Technology",
    subcategories: ["Sound & Production", "PA Speakers", "Gear Reviews"],
    featured_image: "/images/gear/evolve-50m.png",
    webp: "/images/gear/evolve-50m.webp",
    featured_image_alt: "Electro-Voice EVOLVE 50M column PA speaker",
    author: "Devin Frank",
    publication_date: "2026-10-14",
    updated_date: null,
    reading_time: 6,
    keywords: ["EVOLVE 50M review", "Electro-Voice", "column PA", "portable PA", "solo musician", "acoustic duo", "live sound"],
    related_gear: ["ev-evolve-50m", "allen-heath-cq-20b"],
    related_articles: ["what-venues-actually-want", "your-setlist-shouldnt-survive-the-audience"],
    preview_html: "/field-notes/ev-evolve-50m-review"
  },

  {
    id: "your-setlist-shouldnt-survive-the-audience",
    slug: "your-setlist-shouldnt-survive-the-audience",
    title: "Your Setlist Shouldn't Survive the Audience",
    excerpt: "Why a setlist should be a starting point—not a script—and how requests, crowd reactions, repertoire depth, and a willingness to change direction can make every show feel different.",
    description: "Why the best live setlists change with the room. Devin Frank shares lessons on requests, reading the audience, building a flexible repertoire, and making every show worth coming back to.",
    category: "Live Performance",
    subcategories: ["Performing", "Audience Engagement", "Professional Development"],
    featured_image: "/images/articles/Devin.jpg",
    webp: "/images/articles/Devin-640.webp 640w, /images/articles/Devin-1200.webp 1200w",
    featured_image_alt: "Devin Frank performing piano for a live audience.",
    author: "Devin Frank",
    publication_date: "2026-09-02",
    updated_date: null,
    reading_time: 8,
    keywords: [
      "live music",
      "setlist",
      "performing",
      "audience engagement",
      "repertoire",
      "song requests",
      "reading the room",
      "live performance",
      "cover songs",
      "professional musician",
      "flexible setlist",
      "audience interaction"
    ],
    related_gear: [],
    related_articles: [],
    preview_html: "/field-notes/your-setlist-shouldnt-survive-the-audience"
  },
  {
    id: "what-venues-actually-want",
    slug: "what-venues-actually-want",
    title: "What Venues Actually Want From Musicians",
    excerpt: "I've stood on both sides of the stage—as a musician, sound engineer, venue operator, and customer. Here's what every working musician should know about what venues actually want.",
    description: "After 15 years away from music and years working as a sound engineer and venue operator, I've gained a unique perspective on what venues really want from live musicians—and it's bigger than just playing the right notes.",
    category: "Live Performance",
    subcategories: ["Gig Tips", "Professional Development", "Music Business"],
    featured_image: "/images/articles/what-venues-actually-want-from-musicians.jpg",
    webp: "/images/articles/what-venues-actually-want-from-musicians-640.webp 640w, /images/articles/what-venues-actually-want-from-musicians-1200.webp 1200w",
    featured_image_alt: "Working musician setup with a microphone and keyboard in a warmly lit intimate venue.",
    author: "Devin Frank",
    publication_date: "2026-07-29",
    updated_date: null,
    reading_time: 5,
    keywords: [
      "live music",
      "venues",
      "musicians",
      "booking",
      "performing",
      "live performance",
      "professional musician",
      "restaurant music",
      "wedding music",
      "event entertainment",
      "getting booked",
      "live music tips"
    ],
    related_gear: [],
    related_articles: [],
    preview_html: "/field-notes/what-venues-actually-want"
  }
];

// Export for use in HTML
if (typeof module !== 'undefined' && module.exports) {
  module.exports = articles;
}
