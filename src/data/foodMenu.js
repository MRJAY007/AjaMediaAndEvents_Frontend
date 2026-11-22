// Everything shown on the Food Menus page lives here. Edit dishes freely.
// Photos go in: public/images/food/   (a missing photo never breaks the page)

// ---------- Menu collections (set menus by occasion) ----------
export const menuCollections = [
  {
    id: 'wedding', title: 'Wedding Feast', tint: '#C9A24B',
    tagline: 'A generous spread for the biggest day.',
    service: 'Buffet or table service', diet: 'Veg and non-veg',
    dishes: ['Welcome drink and live chaat', 'Paneer Tikka and Chicken 65', 'Hyderabadi Dum Biryani', 'Gutti Vankaya and Dal Tadka', 'Bobbatlu and Double ka Meetha'],
    img: '/images/food/collections/wedding.jpg',
  },
  {
    id: 'kitty', title: 'Kitty Party Spread', tint: '#B08968',
    tagline: 'Light bites and sweets for a lively afternoon.',
    service: 'Table service', diet: 'Veg and non-veg',
    dishes: ['Fresh lime soda or masala chaas', 'Crispy Corn and Veg Manchurian', 'Mini dosa live counter', 'Pulihora with raita', 'Gulab Jamun with ice cream'],
    img: '/images/food/collections/kitty.jpg',
  },
  {
    id: 'birthday', title: 'Birthday Party Menu', tint: '#A67C52',
    tagline: 'Crowd-pleasers for kids and grown-ups.',
    service: 'Buffet', diet: 'Veg and non-veg',
    dishes: ['Rose milk and mocktails', 'Finger chips and Veg Cutlets', 'Veg Fried Rice and Chilli Chicken', 'Paneer Butter Masala with naan', 'Cake and ice cream'],
    img: '/images/food/collections/birthday.jpg',
  },
  {
    id: 'corporate', title: 'Corporate Lunch', tint: '#6B4E3A',
    tagline: 'Neat, quick service for teams and guests.',
    service: 'Buffet or packed boxes', diet: 'Veg and non-veg',
    dishes: ['Tea, coffee and snacks', 'Veg Biryani with raita', 'Dal Tadka and Mixed Veg Kurma', 'Roti and jeera rice', 'Seasonal fruit or sweet'],
    img: '/images/food/collections/corporate.jpg',
  },
  {
    id: 'inauguration', title: 'Inauguration Menu', tint: '#8A6A4F',
    tagline: 'A traditional, auspicious menu for new beginnings.',
    service: 'Buffet', diet: 'Mostly vegetarian',
    dishes: ['Welcome drink', 'Medu Vada and Pesarattu', 'Pulihora and Curd Rice', 'Mixed Veg Kurma with roti', 'Bobbatlu and Payasam'],
    img: '/images/food/collections/inauguration.jpg',
  },
  {
    id: 'together', title: 'Family Get-together Buffet', tint: '#D2B48C',
    tagline: 'Home-style food for a relaxed gathering.',
    service: 'Buffet', diet: 'Veg and non-veg',
    dishes: ['Masala chaas', 'Hara Bhara Kebab and Andhra Chicken Fry', 'Chicken Dum Biryani and veg biryani', 'Paneer Butter Masala and Dal Tadka', 'Rasmalai or ice cream'],
    img: '/images/food/collections/together.jpg',
  },
]

// ---------- Browse the menu (veg: true = vegetarian) ----------
export const menuCategories = [
  {
    id: 'starters', title: 'Starters & Snacks', blurb: 'Hot, crisp and ready for the first round.',
    items: [
      { name: 'Paneer Tikka', veg: true, note: 'Char-grilled paneer with peppers' },
      { name: 'Veg Manchurian', veg: true, note: 'Crisp dry or with gravy' },
      { name: 'Hara Bhara Kebab', veg: true, note: 'Spinach and green pea patties' },
      { name: 'Crispy Corn', veg: true, note: 'Tossed with pepper and spice' },
      { name: 'Chicken 65', veg: false, note: 'Spicy, curry-leaf fried chicken' },
      { name: 'Andhra Chicken Fry', veg: false, note: 'Bold, peppery and dry-fried' },
      { name: 'Fish Fingers', veg: false, note: 'Golden crumb-coated fish' },
      { name: 'Chilli Chicken', veg: false, note: 'Indo-Chinese, with onion and capsicum' },
    ],
  },
  {
    id: 'mains', title: 'Main Course', blurb: 'Curries made the way the family likes them.',
    items: [
      { name: 'Paneer Butter Masala', veg: true, note: 'Rich, creamy tomato gravy' },
      { name: 'Gutti Vankaya', veg: true, note: 'Stuffed brinjal in a spiced masala' },
      { name: 'Dal Tadka', veg: true, note: 'Yellow dal with ghee tempering' },
      { name: 'Mixed Veg Kurma', veg: true, note: 'Vegetables in a mild coconut gravy' },
      { name: 'Butter Chicken', veg: false, note: 'Smooth, mildly spiced and buttery' },
      { name: 'Gongura Chicken', veg: false, note: 'Tangy sorrel leaves, Andhra style' },
      { name: 'Mutton Curry', veg: false, note: 'Slow-cooked with whole spices' },
      { name: 'Fish Curry', veg: false, note: 'Tamarind-based coastal curry' },
    ],
  },
  {
    id: 'rice', title: 'Rice & Breads', blurb: 'Biryani, rice and fresh-from-the-tawa breads.',
    items: [
      { name: 'Hyderabadi Veg Dum Biryani', veg: true, note: 'Sealed and slow-cooked' },
      { name: 'Pulihora', veg: true, note: 'Tamarind rice with peanuts' },
      { name: 'Jeera Rice', veg: true, note: 'Light and cumin-scented' },
      { name: 'Curd Rice', veg: true, note: 'Cool and soothing, with tempering' },
      { name: 'Butter Naan', veg: true, note: 'Soft, from the tandoor' },
      { name: 'Rumali Roti', veg: true, note: 'Thin, handkerchief-style' },
      { name: 'Chicken Dum Biryani', veg: false, note: 'Aromatic, served with raita' },
      { name: 'Mutton Biryani', veg: false, note: 'Tender mutton, layered with rice' },
    ],
  },
  {
    id: 'desserts', title: 'Sweets & Desserts', blurb: 'The part everyone saves room for.',
    items: [
      { name: 'Bobbatlu', veg: true, note: 'Sweet stuffed flatbread with ghee' },
      { name: 'Double ka Meetha', veg: true, note: 'Bread pudding with dry fruits' },
      { name: 'Gulab Jamun', veg: true, note: 'Warm, soaked in rose syrup' },
      { name: 'Rasmalai', veg: true, note: 'Soft paneer discs in saffron milk' },
      { name: 'Payasam', veg: true, note: 'Slow-cooked milk and vermicelli' },
      { name: 'Ice Cream Cups', veg: true, note: 'Vanilla, strawberry or chocolate' },
    ],
  },
  {
    id: 'drinks', title: 'Beverages', blurb: 'To welcome guests and cool the spice.',
    items: [
      { name: 'Welcome Drink', veg: true, note: 'Chilled and fruity' },
      { name: 'Masala Chaas', veg: true, note: 'Spiced buttermilk' },
      { name: 'Fresh Lime Soda', veg: true, note: 'Sweet, salted or mixed' },
      { name: 'Rose Milk', veg: true, note: 'Cold, with basil seeds' },
      { name: 'Virgin Mojito', veg: true, note: 'Mint, lime and soda' },
      { name: 'Filter Coffee', veg: true, note: 'Strong, frothy and hot' },
    ],
  },
  {
    id: 'live', title: 'Live Counters', blurb: 'Made fresh in front of your guests.',
    items: [
      { name: 'Dosa Counter', veg: true, note: 'Plain, masala and ghee roast' },
      { name: 'Chaat Counter', veg: true, note: 'Pani puri, bhel and sev puri' },
      { name: 'Pasta Counter', veg: true, note: 'Tossed to order, red or white sauce' },
      { name: 'Tawa Roti Counter', veg: true, note: 'Hot rotis, straight off the tawa' },
      { name: 'Kebab Grill', veg: false, note: 'Chicken and fish, grilled live' },
      { name: 'Egg Counter', veg: false, note: 'Omelettes and egg dosas' },
    ],
  },
]