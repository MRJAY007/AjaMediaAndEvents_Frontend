// HOW TO ADD A PHOTO AFTER AN EVENT
// 1. Copy the photo into  public/images/gallery/
// 2. Add one line to galleryPhotos below (newest first is a good habit).
//      category: one of the ids in galleryCategories
//      size:     optional. 'tall' (2 rows) or 'wide' (2 columns) for a bigger tile
// The filter buttons only show categories that have at least one photo.
// The photos below are SAMPLE entries: replace the files and titles with your own.

export const galleryCategories = [
  { id: 'weddings', label: 'Weddings' },
  { id: 'kitty', label: 'Kitty Parties' },
  { id: 'birthdays', label: 'Birthdays' },
  { id: 'inauguration', label: 'Inaugurations' },
  { id: 'corporate', label: 'Corporate' },
  { id: 'together', label: 'Get-togethers' },
  { id: 'food', label: 'Food & Catering' },
]

export const galleryPhotos = [
  { src: '/images/gallery/wedding-01.jpg', title: 'Wedding stage decoration', category: 'weddings', size: 'wide' },
  { src: '/images/gallery/wedding-02.jpg', title: 'Mandap with fresh flowers', category: 'weddings', size: 'tall' },
  { src: '/images/gallery/kitty-01.jpg', title: 'Kitty party table setup', category: 'kitty' },
  { src: '/images/gallery/kitty-02.jpg', title: 'Pastel party theme', category: 'kitty' },
  { src: '/images/gallery/birthday-01.jpg', title: 'Balloon backdrop', category: 'birthdays', size: 'tall' },
  { src: '/images/gallery/birthday-02.jpg', title: 'Kids birthday celebration', category: 'birthdays' },
  { src: '/images/gallery/inauguration-01.jpg', title: 'Grand floral entrance', category: 'inauguration' },
  { src: '/images/gallery/inauguration-02.jpg', title: 'Ribbon cutting setup', category: 'inauguration' },
  { src: '/images/gallery/corporate-01.jpg', title: 'Conference stage', category: 'corporate', size: 'wide' },
  { src: '/images/gallery/together-01.jpg', title: 'Garden get-together', category: 'together' },
  { src: '/images/gallery/food-01.jpg', title: 'Live food counters', category: 'food' },
  { src: '/images/gallery/food-02.jpg', title: 'Wedding buffet spread', category: 'food' },
]