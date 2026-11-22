// Decoration themes for every occasion on the Decorations page.
// Keys match the `id` values in src/data/Occasions.js.
// Photos go in: public/images/decorations/<occasion-id>/<slug>.jpg
// A missing photo never breaks the page; the card shows a warm gradient instead.

const theme = (occasionId, slug, name, text) => ({
  id: `${occasionId}-${slug}`,
  name,
  text,
  img: `/images/decorations/${occasionId}/${slug}.jpg`,
})

export const decorationThemes = {
  weddings: {
    heading: 'KittyParties',
    intro: 'From a grand royal mandap to a quiet candlelit evening, pick the look that tells your story.',
    themes: [
      theme('weddings', 'royal', 'Royal Wedding Decoration', 'Rich drapes, gold accents and regal stage details for a palace-style celebration.'),
      theme('weddings', 'floral', 'Floral Wedding Decoration', 'Fresh blooms in full bloom, arranged into arches, aisles and centrepieces.'),
      theme('weddings', 'mandap', 'Traditional Wedding Mandap', 'Handcrafted mandaps that honour every ritual with colour and warmth.'),
      theme('weddings', 'luxury-stage', 'Luxury Stage Decoration', 'A statement stage with layered lighting, crystal details and elegant backdrops.'),
      ],
  },
  kitty: {
    heading: 'Naming Ceremony',
    intro: 'Fun, photogenic setups that give your girl gang something to talk about.',
    themes: [
      theme('kitty', 'floral', 'Floral Kitty Party Theme', 'Pretty blooms, flower walls and pastel table styling.'),
      theme('kitty', 'bollywood', 'Bollywood Theme', 'Bright colours, film-style props and a filmy photo corner.'),
      theme('kitty', 'royal', 'Royal Theme', 'Gold, deep jewel tones and plush seating for a queen-for-a-day feel.'),
      theme('kitty', 'garden', 'Garden Party Theme', 'Greenery, lanterns and light fabrics for a fresh outdoor mood.'),
      ],
  },
  inaug: {
    heading: 'Inauguration',
    intro: 'Open your new venture with an entrance and setup that make a strong first impression.',
    themes: [
      theme('inaug', 'ribbon-cutting', 'Ribbon Cutting Setup', 'A styled ribbon, lamp and photo spot built for the big moment.'),
      theme('inaug', 'floral-entrance', 'Grand Floral Entrance', 'A welcoming gateway of flowers that guests walk through.'),
      theme('inaug', 'corporate-stage', 'Corporate Inauguration Stage', 'A clean, branded stage for speeches and the launch ceremony.'),
      theme('inaug', 'traditional', 'Traditional Inauguration Setup', 'Pooja-ready styling with brass lamps, marigolds and rangoli.'),
    ],
  },
  together: {
    heading: 'Get-together',
    intro: 'Relaxed, welcoming setups for family and friends to enjoy together.',
    themes: [
      theme('together', 'garden-party', 'Garden Party Setup', 'Lounge seating, string lights and greenery for an easy afternoon.'),
      theme('together', 'elegant-dinner', 'Elegant Dinner Theme', 'Styled long tables, candles and warm lighting for a sit-down dinner.'),
      theme('together', 'outdoor', 'Outdoor Celebration', 'Canopies, bunting and comfortable seating for open-air gatherings.'),
      theme('together', 'casual-floral', 'Casual Floral Theme', 'Simple flower arrangements that keep things warm and relaxed.'),
    ],
  },
  corporate: {
    heading: 'Corporate Event',
    intro: 'Polished, on-brand setups that make your event look as professional as your team.',
    themes: [
      theme('corporate', 'stage', 'Corporate Stage Decoration', 'Branded backdrops, LED walls and lighting for keynotes and meetings.'),
      theme('corporate', 'conference', 'Conference Setup', 'Clear seating layouts, registration desks and signage that guide guests.'),
      theme('corporate', 'award', 'Award Ceremony Theme', 'A red-carpet look with spotlight lighting and a trophy display.'),
      theme('corporate', 'product-launch', 'Product Launch Decoration', 'A reveal-ready stage and display zones that put your product first.'),
    ],
  },
  anniv: {
    heading: 'Anniversary',
    intro: 'Romantic settings that celebrate the years you have shared.',
    themes: [
      theme('anniv', 'rose', 'Romantic Rose Theme', 'Red and blush roses, hearts and soft draping.'),
      theme('anniv', 'candlelight', 'Candlelight Dinner Setup', 'A private table for two with candles, flowers and warm light.'),
      theme('anniv', 'golden', 'Golden Jubilee Theme', 'Gold and ivory styling for milestone years like the 25th and 50th.'),
      theme('anniv', 'vintage', 'Vintage Love Theme', 'Photo memories, lace and antique details from your story.'),
    ],
  },
  baby: {
    heading: 'Baby Shower',
    intro: 'Soft, sweet decor to welcome the little one.',
    themes: [
      theme('baby', 'pastel', 'Pastel Baby Shower', 'Gentle pinks, blues and creams with a dessert table to match.'),
      theme('baby', 'teddy', 'Teddy Bear Theme', 'Cuddly bears, soft textures and a cosy photo corner.'),
      theme('baby', 'floral-garden', 'Floral Garden Theme', 'Fresh flowers and greenery for a calm, natural setting.'),
      theme('baby', 'balloon-cloud', 'Balloon Cloud Theme', 'Cloud-style balloon clusters and dreamy, light colours.'),
    ],
  },
  grownup: {
    heading: 'Birthday',
    intro: 'Stylish backdrops and details that make a grown-up birthday feel special.',
    themes: [
      theme('grownup', 'luxury', 'Luxury Birthday Theme', 'Gold, black and champagne tones with a statement backdrop.'),
      theme('grownup', 'floral', 'Floral Birthday Theme', 'Flower walls and soft arrangements for a graceful celebration.'),
      theme('grownup', 'balloon', 'Balloon Decoration', 'Balloon arches, garlands and a photo-ready backdrop.'),
      theme('grownup', 'rooftop', 'Rooftop Evening Setup', 'String lights, lounge seating and a city-night mood.'),
      ],
  },
  kids: {
    heading: 'Kids Birthday',
    intro: 'Playful themes and fun-filled setups that kids will love.',
    themes: [
      theme('kids', 'princess', 'Princess Theme', 'Pink drapes, crowns and a fairy-tale throne for the birthday star.'),
      theme('kids', 'cartoon', 'Cartoon Theme', 'Favourite cartoon characters on backdrops, cut-outs and table styling.'),
      theme('kids', 'balloon', 'Balloon Decoration', 'Colourful balloon arches and clusters across the whole venue.'),
      theme('kids', 'superhero', 'Superhero Theme', 'Bold colours, hero logos and an action-ready photo wall.'),
        ],
  },
}