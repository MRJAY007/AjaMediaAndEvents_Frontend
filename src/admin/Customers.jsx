
import { useEffect, useMemo, useState } from 'react'
import { Search, Eye, Phone } from 'lucide-react'

import {
  enquiryStatuses,
  formatDate,
  getCustomers
} from './adminApi'

import {
  Modal,
  PageHeader,
  StatusBadge
} from './AdminComponents'

const statusTabs = ['All', ...enquiryStatuses]

export default function Customers() {
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All')
  const [eventType, setEventType] = useState('all')
  const [selectedId, setSelectedId] = useState(null)

  // Fetch real enquiries from Spring Boot
  useEffect(() => {
    let ignore = false

    getCustomers()
      .then(list => {
        if (!ignore) {
          setCustomers(list)
          setError('')
        }
      })
      .catch(err => {
        if (!ignore) {
          setError(err.message || 'Unable to load customer enquiries')
        }
      })
      .finally(() => {
        if (!ignore) {
          setLoading(false)
        }
      })

    return () => {
      ignore = true
    }
  }, [])

  // Get available occasions
  const eventTypes = useMemo(
    () =>
      [...new Set(customers.map(c => c.eventType))]
        .filter(Boolean)
        .sort(),
    [customers]
  )

  // Count enquiries by status
  const counts = useMemo(
    () => ({
      All: customers.length,
      ...Object.fromEntries(
        enquiryStatuses.map(s => [
          s,
          customers.filter(c => c.status === s).length
        ])
      )
    }),
    [customers]
  )

  // Search and filter customers
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()

    return customers.filter(c =>
      (status === 'All' || c.status === status) &&
      (eventType === 'all' || c.eventType === eventType) &&
      (
        !q ||
        `${c.name} ${c.phone} ${c.location} ${c.eventType}`
          .toLowerCase()
          .includes(q)
      )
    )
  }, [customers, query, status, eventType])

  const selected =
    customers.find(c => c.id === selectedId) || null

  return (
    <>
      <PageHeader
        title="Customers"
        subtitle="Enquiries received through your website forms."
      />

      <div className="adm-toolbar">
        <div
          className="adm-tabs"
          role="group"
          aria-label="Filter by status"
        >
          {statusTabs.map(s => (
            <button
              key={s}
              type="button"
              className="adm-tab"
              aria-pressed={s === status}
              onClick={() => setStatus(s)}
            >
              {s} <span>{counts[s]}</span>
            </button>
          ))}
        </div>

        <div className="adm-toolbar__row">
          <div className="adm-search">
            <Search size={18} aria-hidden="true" />

            <input
              type="search"
              placeholder="Search name, phone or location"
              aria-label="Search customers"
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
          </div>

          <select
            aria-label="Filter by occasion"
            value={eventType}
            onChange={e => setEventType(e.target.value)}
          >
            <option value="all">All occasions</option>

            {eventTypes.map(t => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <section
        className="adm-card adm-card--flush"
        aria-label="Customer list"
      >
        {loading ? (
          <p className="adm-loading" role="status">
            Loading customers…
          </p>
        ) : error ? (
          <p className="adm-empty" role="alert">
            {error}
          </p>
        ) : visible.length === 0 ? (
          <p className="adm-empty">
            No customer enquiries found.
          </p>
        ) : (
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Occasion</th>
                  <th>Guests</th>
                  <th>Event date</th>
                  <th>Enquired</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {visible.map(c => (
                  <tr key={c.id}>
                    <td data-label="Name">
                      <strong>{c.name}</strong>
                    </td>

                    <td data-label="Phone">
                      {c.phone}
                    </td>

                    <td data-label="Occasion">
                      {c.eventType}
                    </td>

                    <td data-label="Guests">
                      {c.guests}
                    </td>

                    <td data-label="Event date">
                      {formatDate(c.eventDate)}
                    </td>

                    <td data-label="Enquired">
                      {formatDate(c.enquiryDate)}
                    </td>

                    <td data-label="Status">
                      <StatusBadge status={c.status} />
                    </td>

                    <td data-label="Actions">
                      <button
                        type="button"
                        className="adm-btn adm-btn--small"
                        onClick={() => setSelectedId(c.id)}
                      >
                        <Eye size={16} /> View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <Modal
        open={!!selected}
        onClose={() => setSelectedId(null)}
        title={selected ? selected.name : 'Customer'}
        size="wide"
      >
        {selected && (
          <>
            <dl className="adm-details">
              <div>
                <dt>Name</dt>
                <dd>{selected.name}</dd>
              </div>

              <div>
                <dt>Phone</dt>
                <dd>{selected.phone}</dd>
              </div>

              <div>
                <dt>Occasion</dt>
                <dd>{selected.eventType}</dd>
              </div>

              <div>
                <dt>Event date</dt>
                <dd>{formatDate(selected.eventDate)}</dd>
              </div>

              <div>
                <dt>Guests</dt>
                <dd>{selected.guests}</dd>
              </div>

              <div>
                <dt>Location</dt>
                <dd>{selected.location}</dd>
              </div>

              <div>
                <dt>Enquiry date</dt>
                <dd>{formatDate(selected.enquiryDate)}</dd>
              </div>

              <div>
                <dt>Status</dt>
                <dd>
                  <StatusBadge status={selected.status} />
                </dd>
              </div>
            </dl>

            <div className="adm-actions">
              <a
                className="adm-btn adm-btn--primary"
                href={`tel:${selected.phone.replace(/\s/g, '')}`}
              >
                <Phone size={16} /> Call
              </a>
            </div>
          </>
        )}
      </Modal>
    </>
  )
}
