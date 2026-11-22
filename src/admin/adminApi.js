
// ---------------------------------------------------------------------------
// ADMIN DATA LAYER
// Authentication and Gallery use the real Spring Boot backend.
// Customers are fetched from PostgreSQL.
// Dashboard statistics are still demo data for now.
// ---------------------------------------------------------------------------

export const galleryCategories = [
  { id: 'weddings', label: 'Weddings' },
  { id: 'engagements', label: 'Engagements' },
  { id: 'birthdays', label: 'Birthdays' },
  { id: 'kitty', label: 'Kitty Parties' },
  { id: 'corporate', label: 'Corporate Events' },
  { id: 'inauguration', label: 'Inaugurations' },
  { id: 'together', label: 'Get-togethers' },
  { id: 'food', label: 'Food & Catering' },
  { id: 'other', label: 'Other Events' },
]

export const enquiryStatuses = ['New', 'Contacted', 'Completed']

export const categoryLabel = id =>
  galleryCategories.find(c => c.id === id)?.label ?? 'Other Events'

export const formatDate = iso => {
  if (!iso) return '—'

  const date = new Date(iso)

  if (Number.isNaN(date.getTime())) return '—'

  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}

export function timeAgo(iso) {
  if (!iso) return '—'

  const seconds = Math.max(
    0,
    (Date.now() - new Date(iso).getTime()) / 1000
  )

  if (seconds < 60) return 'Just now'
  if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} hr ago`

  const days = Math.floor(seconds / 86400)
  return `${days} day${days > 1 ? 's' : ''} ago`
}

// ---------------------------------------------------------------------------
// DEMO DATA — Dashboard statistics only, until the stats API is connected.
// ---------------------------------------------------------------------------

const daysAgo = n =>
  new Date(Date.now() - n * 86400000).toISOString()

// let nextId = 1000

let gallery = [
  { id: 1, title: 'Wedding stage decoration', description: 'Royal stage with fresh flowers and warm lighting.', category: 'weddings', src: '/images/gallery/wedding-01.jpg', createdAt: daysAgo(2) },
  { id: 2, title: 'Mandap with fresh flowers', description: 'Traditional mandap styled with marigolds and roses.', category: 'weddings', src: '/images/gallery/wedding-02.jpg', createdAt: daysAgo(3) },
  { id: 3, title: 'Balloon backdrop', description: 'Pastel balloon arch for a birthday celebration.', category: 'birthdays', src: '/images/gallery/birthday-01.jpg', createdAt: daysAgo(6) },
  { id: 4, title: 'Kitty party table setup', description: 'Floral table styling with dessert counter.', category: 'kitty', src: '/images/gallery/kitty-01.jpg', createdAt: daysAgo(8) },
  { id: 5, title: 'Conference stage', description: 'Branded stage and seating for a product launch.', category: 'corporate', src: '/images/gallery/corporate-01.jpg', createdAt: daysAgo(12) },
  { id: 6, title: 'Ring ceremony setup', description: 'Soft ivory theme with candles and flowers.', category: 'engagements', src: '/images/gallery/engagement-01.jpg', createdAt: daysAgo(15) },
  { id: 7, title: 'Ribbon cutting setup', description: 'Entrance gateway and ribbon for an opening.', category: 'inauguration', src: '/images/gallery/inauguration-01.jpg', createdAt: daysAgo(20) },
  { id: 8, title: 'Live food counters', description: 'Dosa and chaat counters at a wedding reception.', category: 'food', src: '/images/gallery/food-01.jpg', createdAt: daysAgo(24) },
]

let customers = [
  { id: 1, name: 'Priya Sharma', status: 'New' },
  { id: 2, name: 'Rahul Verma', status: 'New' },
  { id: 3, name: 'Ananya Reddy', status: 'Contacted' },
]

let activity = [
  { id: 1, text: 'New enquiry received from Priya Sharma', time: daysAgo(0) },
  { id: 2, text: 'New enquiry received from Rahul Verma', time: daysAgo(1) },
  { id: 3, text: 'Photo added to the gallery', time: daysAgo(2) },
]

const trafficVisits = [
  210, 245, 198, 260, 310, 288, 342,
  300, 276, 330, 365, 298, 402, 380
]

const TOTAL_VISITORS = 12480

// const log = text => {
//   activity = [
//     { id: nextId++, text, time: new Date().toISOString() },
//     ...activity
//   ].slice(0, 20)
// }

const respond = value =>
  new Promise(resolve =>
    setTimeout(
      () => resolve(JSON.parse(JSON.stringify(value))),
      250
    )
  )

// ---------------------------------------------------------------------------
// AUTHENTICATION — REAL BACKEND
// ---------------------------------------------------------------------------

const API_BASE_URL = 'http://localhost:8080'
const AUTH_KEY = 'aja-admin-session'

export const adminProfile = {
  name: 'Admin',
  role: 'Administrator'
}

export const isLoggedIn = () => {
  try {
    return sessionStorage.getItem(AUTH_KEY) === '1'
  } catch {
    return false
  }
}

async function getCsrfToken() {
  const response = await fetch(
    `${API_BASE_URL}/api/admin/csrf`,
    { credentials: 'include' }
  )

  if (!response.ok) {
    throw new Error('Unable to get CSRF token')
  }

  const cookie = document.cookie
    .split('; ')
    .find(row => row.startsWith('XSRF-TOKEN='))

  if (!cookie) {
    throw new Error('CSRF token cookie not found')
  }

  return decodeURIComponent(
    cookie.substring('XSRF-TOKEN='.length)
  )
}

export async function login(email, password) {
  if (!email.trim() || !password) {
    throw new Error('Please enter your email and password')
  }

  const csrfToken = await getCsrfToken()

  const response = await fetch(
    `${API_BASE_URL}/api/admin/login`,
    {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        'X-XSRF-TOKEN': csrfToken
      },
      body: JSON.stringify({ email, password })
    }
  )

  if (!response.ok) {
    throw new Error('Invalid email or password')
  }

  sessionStorage.setItem(AUTH_KEY, '1')
  return adminProfile
}

export async function logout() {
  try {
    const csrfToken = await getCsrfToken()

    await fetch(
      `${API_BASE_URL}/api/admin/logout`,
      {
        method: 'POST',
        credentials: 'include',
        headers: {
          'X-XSRF-TOKEN': csrfToken
        }
      }
    )
  } finally {
    sessionStorage.removeItem(AUTH_KEY)
  }
}

// ---------------------------------------------------------------------------
// DASHBOARD STATISTICS — STILL DEMO DATA
// ---------------------------------------------------------------------------

export function getStats() {
  const traffic = trafficVisits.map((visits, i) => ({
    label: new Date(
      Date.now() -
      (trafficVisits.length - 1 - i) * 86400000
    ).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short'
    }),
    visits,
  }))

  return respond({
    visitors: TOTAL_VISITORS,
    visitorsThisWeek: trafficVisits
      .slice(-7)
      .reduce((sum, v) => sum + v, 0),
    enquiries: customers.length,
    newEnquiries: customers.filter(
      c => c.status === 'New'
    ).length,
    galleryImages: gallery.length,
    traffic,
    recentEnquiries: customers.slice(0, 5),
    activity: activity.slice(0, 6),
  })
}


export async function getTrafficStats() {
  const response = await fetch(
    `${API_BASE_URL}/api/admin/traffic/stats`,
    {
      method: 'GET',
      credentials: 'include'
    }
  )

  if (!response.ok) {
    throw new Error(
      `Unable to fetch website traffic. Server returned ${response.status}.`
    )
  }

  const data = await response.json()

  return {
    totalVisits: data.totalVisits ?? 0,
    uniqueVisitors: data.uniqueVisitors ?? 0,
    todayVisits: data.todayVisits ?? 0
  }
}


// ---------------------------------------------------------------------------
// GALLERY — REAL BACKEND
// ---------------------------------------------------------------------------

export async function getGalleryImages() {
  const response = await fetch(
    `${API_BASE_URL}/api/gallery`,
    { credentials: 'include' }
  )

  if (!response.ok) {
    throw new Error('Unable to fetch gallery images')
  }

  const data = await response.json()

  return data.map(image => ({
    id: image.id,
    title: image.title,
    description: '',
    category: image.category,
    src: image.imageUrl,
    createdAt: image.createdAt,
    demo: false
  }))
}

export async function uploadGalleryImages(items) {
  const csrfToken = await getCsrfToken()
  const created = []

  for (const item of items) {
    const formData = new FormData()

    formData.append('title', item.title.trim())
    formData.append('category', item.category)
    formData.append('image', item.file)

    const response = await fetch(
      `${API_BASE_URL}/api/admin/gallery`,
      {
        method: 'POST',
        credentials: 'include',
        headers: {
          'X-XSRF-TOKEN': csrfToken
        },
        body: formData
      }
    )

    if (!response.ok) {
      throw new Error('Gallery image upload failed')
    }

    const image = await response.json()

    created.push({
      id: image.id,
      title: image.title,
      description: '',
      category: image.category,
      src: image.imageUrl,
      createdAt: image.createdAt,
      demo: false
    })
  }

  return created
}

export async function updateGalleryImage(id, changes) {
  const csrfToken = await getCsrfToken()

  const params = new URLSearchParams({
    title: changes.title.trim(),
    category: changes.category
  })

  const response = await fetch(
    `${API_BASE_URL}/api/admin/gallery/${id}?${params.toString()}`,
    {
      method: 'PUT',
      credentials: 'include',
      headers: {
        'X-XSRF-TOKEN': csrfToken
      }
    }
  )

  if (!response.ok) {
    throw new Error('Gallery image update failed')
  }

  const image = await response.json()

  return {
    id: image.id,
    title: image.title,
    description: '',
    category: image.category,
    src: image.imageUrl,
    createdAt: image.createdAt,
    demo: false
  }
}

export async function deleteGalleryImage(id) {
  const csrfToken = await getCsrfToken()

  const response = await fetch(
    `${API_BASE_URL}/api/admin/gallery/${id}`,
    {
      method: 'DELETE',
      credentials: 'include',
      headers: {
        'X-XSRF-TOKEN': csrfToken
      }
    }
  )

  if (!response.ok) {
    throw new Error('Gallery image deletion failed')
  }

  return true
}

// ---------------------------------------------------------------------------
// CUSTOMERS / ENQUIRIES — REAL POSTGRESQL DATA
// GET /api/admin/enquiries
// ---------------------------------------------------------------------------

const mapEnquiryStatus = status => {
  const normalized = String(status || '').toUpperCase()

  if (normalized === 'PENDING' || normalized === 'NEW') {
    return 'New'
  }

  if (normalized === 'CONTACTED') {
    return 'Contacted'
  }

  if (normalized === 'COMPLETED') {
    return 'Completed'
  }

  return status || 'New'
}

export async function getCustomers() {
  const response = await fetch(
    `${API_BASE_URL}/api/admin/enquiries`,
    {
      method: 'GET',
      credentials: 'include'
    }
  )

  if (!response.ok) {
    throw new Error(
      `Unable to fetch enquiries. Server returned ${response.status}.`
    )
  }

  const data = await response.json()

  if (!Array.isArray(data)) {
    throw new Error('Unexpected response received from enquiries API')
  }

  return data.map(enquiry => ({
    id: enquiry.id,
    name: enquiry.name,
    phone: enquiry.phone,
    eventType: enquiry.occasion,
    guests: enquiry.guests,
    eventDate: enquiry.date,
    location: enquiry.location,
    enquiryDate: enquiry.createdAt,
    status: mapEnquiryStatus(enquiry.status)
  }))
}

// Status update will be connected when the backend update endpoint is ready.
export async function updateCustomerStatus(id, status) {
  throw new Error('Enquiry status update API is not connected yet')
}


