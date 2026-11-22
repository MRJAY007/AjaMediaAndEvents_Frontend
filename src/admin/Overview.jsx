
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Users, MessageSquare, Images, Info } from 'lucide-react'
import { getStats, getTrafficStats, formatDate, timeAgo } from './adminApi'
import { PageHeader, StatusBadge } from './AdminComponents'

function StatCard({ icon: Icon, label, value, hint }) {
  return (
    <div className="adm-card adm-stat">
      <span className="adm-stat__icon"><Icon size={22} /></span>
      <div>
        <p className="adm-stat__label">{label}</p>
        <p className="adm-stat__value">{value.toLocaleString('en-IN')}</p>
        <p className="adm-stat__hint">{hint}</p>
      </div>
    </div>
  )
}

export default function Overview() {
  const [stats, setStats] = useState(null)
  const [traffic, setTraffic] = useState(null)
  const [trafficError, setTrafficError] = useState('')

  useEffect(() => {
    let ignore = false

    getStats()
      .then(data => {
        if (!ignore) setStats(data)
      })
      .catch(error => {
        console.error('Dashboard statistics error:', error)
      })

    getTrafficStats()
      .then(data => {
        if (!ignore) setTraffic(data)
      })
      .catch(error => {
        if (!ignore) setTrafficError(error.message)
      })

    return () => {
      ignore = true
    }
  }, [])

  if (!stats) {
    return <p className="adm-loading" role="status">Loading overview…</p>
  }

  return (
    <>
      <PageHeader
        title="Overview"
        subtitle="A quick look at your website and your latest enquiries."
      />

      <p className="adm-demo-note adm-demo-note--box">
        <Info size={16} />
        Website traffic is connected to the backend. Other overview figures
        are still using sample data.
      </p>

      <div className="adm-stats">
        <StatCard
          icon={Users}
          label="Total website visits"
          value={traffic?.totalVisits ?? 0}
          hint={traffic
            ? `${traffic.uniqueVisitors.toLocaleString('en-IN')} unique visitors`
            : trafficError ? 'Unable to load traffic' : 'Loading traffic...'}
        />

        <StatCard
          icon={MessageSquare}
          label="Customer enquiries"
          value={stats.enquiries}
          hint={`${stats.newEnquiries} new`}
        />

        <StatCard
          icon={Images}
          label="Gallery images"
          value={stats.galleryImages}
          hint="Photos on your gallery"
        />
      </div>

      <div className="adm-two">
        <section className="adm-card" aria-labelledby="traffic-title">
          <h2 id="traffic-title" className="adm-card__title">
            Website traffic
          </h2>

          <p className="adm-card__sub">
            Live statistics from your website
          </p>

          {traffic ? (
            <div className="adm-activity">
              <li>
                <span>Today's visits</span>
                <strong>{traffic.todayVisits.toLocaleString('en-IN')}</strong>
              </li>
              <li>
                <span>Total page views</span>
                <strong>{traffic.totalVisits.toLocaleString('en-IN')}</strong>
              </li>
              <li>
                <span>Unique visitors</span>
                <strong>{traffic.uniqueVisitors.toLocaleString('en-IN')}</strong>
              </li>
            </div>
          ) : (
            <p role="status" className="adm-loading">
              {trafficError || 'Loading traffic statistics...'}
            </p>
          )}
        </section>

        <section className="adm-card" aria-labelledby="activity-title">
          <h2 id="activity-title" className="adm-card__title">
            Recent activity
          </h2>

          <ul className="adm-activity">
            {stats.activity.map(a => (
              <li key={a.id}>
                <span>{a.text}</span>
                <small>{timeAgo(a.time)}</small>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="adm-card" aria-labelledby="recent-title">
        <div className="adm-card__row">
          <h2 id="recent-title" className="adm-card__title">
            Recent enquiries
          </h2>
          <Link className="adm-link" to="/admin/customers">
            View all
          </Link>
        </div>

        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Event</th>
                <th>Event date</th>
                <th>Enquired</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {stats.recentEnquiries.map(c => (
                <tr key={c.id}>
                  <td data-label="Customer">
                    <strong>{c.name}</strong>
                  </td>
                  <td data-label="Event">{c.eventType}</td>
                  <td data-label="Event date">
                    {formatDate(c.eventDate)}
                  </td>
                  <td data-label="Enquired">
                    {timeAgo(c.enquiryDate)}
                  </td>
                  <td data-label="Status">
                    <StatusBadge status={c.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}
