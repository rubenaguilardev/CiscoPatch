import { useEffect, useMemo, useState } from "react"
import { Link } from "react-router-dom"
import {
  ArrowUpDown,
  Check,
  ChevronDown,
  Image as ImageIcon,
  Mail,
  MapPin,
  Phone,
  Search,
  Trash2,
  X,
} from "lucide-react"
import logo from "../assets/header/logo.png"

export type EstimateRequest = {
  id: string
  created_at: string
  first_name: string
  last_name: string
  email: string
  mobile: string
  address: string
  city: string
  zip: string
  description: string
  photo_paths: string[]
}

const MOCK_REQUESTS: EstimateRequest[] = [
  {
    id: "a4f9c210-8b3e-4c12-9d41-7e2f8a1b3c01",
    created_at: "2026-12-11T18:42:00Z",
    first_name: "Marcus",
    last_name: "Delgado",
    email: "marcus.delgado@example.com",
    mobile: "(619) 555-0148",
    address: "4218 Oakcrest Ave",
    city: "San Diego",
    zip: "92104",
    description:
      "Water stain and two 12-inch drywall cutouts in the hallway ceiling after a plumbing repair. Looking for patch, texture match (orange peel), and prime.",
    photo_paths: ["a4f9c210/ceiling-1.jpg", "a4f9c210/ceiling-2.jpg"],
  },
  {
    id: "7c31e805-12ab-4f90-a611-3d9c5e4b2a90",
    created_at: "2026-12-10T15:15:00Z",
    first_name: "Hannah",
    last_name: "Park",
    email: "hannah.park@example.com",
    mobile: "(858) 555-0192",
    address: "1105 Torrey Pines Rd",
    city: "La Jolla",
    zip: "92037",
    description:
      "Small hole behind the master bedroom door from a doorknob impact plus a hairline crack along the living room archway.",
    photo_paths: ["7c31e805/wall-hole.jpg"],
  },
  {
    id: "e902b41a-6d44-4821-8c3f-5a7b9d0e1f22",
    created_at: "2026-12-09T21:05:00Z",
    first_name: "Devon",
    last_name: "Brooks",
    email: "dbrooks@example.com",
    mobile: "(760) 555-0174",
    address: "834 Coast Hwy",
    city: "Encinitas",
    zip: "92024",
    description:
      "Removed built-in shelving in the dining room—need drywall patching and smooth level-4 finish across roughly an 8ft x 6ft section.",
    photo_paths: [
      "e902b41a/dining-1.jpg",
      "e902b41a/dining-2.jpg",
      "e902b41a/dining-3.jpg",
    ],
  },
  {
    id: "3f8d1c77-90e1-4b5a-b2c8-1f4e6a8d9b33",
    created_at: "2026-12-08T13:30:00Z",
    first_name: "Elena",
    last_name: "Reyes",
    email: "elena.reyes@example.com",
    mobile: "(619) 555-0115",
    address: "2910 Adams Ave",
    city: "San Diego",
    zip: "92116",
    description:
      "Electrician cut three access holes in the kitchen ceiling for recessed lighting. Need them patched and blended.",
    photo_paths: [],
  },
  {
    id: "9b12f6e4-3c09-4a88-91d2-6e4f2c8a7b55",
    created_at: "2026-12-06T17:20:00Z",
    first_name: "Trevor",
    last_name: "Kowalski",
    email: "trevor.k@example.com",
    mobile: "(619) 555-0163",
    address: "742 Garnet Ave",
    city: "Pacific Beach",
    zip: "92109",
    description:
      "Garage wall patch around a newly installed EV charger conduit, roughly 18 x 18 inches.",
    photo_paths: ["9b12f6e4/garage-1.jpg", "9b12f6e4/garage-2.jpg"],
  },
]

const formatShortId = (id: string) => `#${id.slice(0, 8).toUpperCase()}`

const formatDate = (iso: string) => {
  const date = new Date(iso)
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

const formatDateTime = (iso: string) => {
  const date = new Date(iso)
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  })
}

const Admin = () => {
  const [requests, setRequests] = useState<EstimateRequest[]>(MOCK_REQUESTS)
  const [isScrolled, setIsScrolled] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [cityFilter, setCityFilter] = useState("All")
  const [photosOnly, setPhotosOnly] = useState(false)
  const [sortNewestFirst, setSortNewestFirst] = useState(true)
  const [checkedIds, setCheckedIds] = useState<string[]>([])
  const [selectedRequest, setSelectedRequest] =
    useState<EstimateRequest | null>(null)

  useEffect(() => {
    const previousTitle = document.title
    document.title = "Admin | CiscoPatch"

    const meta = document.createElement("meta")
    meta.name = "robots"
    meta.content = "noindex, nofollow"
    document.head.appendChild(meta)

    return () => {
      document.title = previousTitle
      document.head.removeChild(meta)
    }
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const cities = useMemo(
    () => ["All", ...Array.from(new Set(requests.map((r) => r.city)))],
    [requests],
  )

  const filteredRequests = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return [...requests]
      .filter((req) => {
        if (cityFilter !== "All" && req.city !== cityFilter) return false
        if (photosOnly && req.photo_paths.length === 0) return false
        if (!query) return true
        const fullName = `${req.first_name} ${req.last_name}`.toLowerCase()
        return (
          fullName.includes(query) ||
          req.id.toLowerCase().includes(query) ||
          req.email.toLowerCase().includes(query) ||
          req.city.toLowerCase().includes(query)
        )
      })
      .sort((a, b) => {
        const diff =
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        return sortNewestFirst ? diff : -diff
      })
  }, [requests, searchQuery, cityFilter, photosOnly, sortNewestFirst])

  const totalCount = requests.length

  const allChecked =
    filteredRequests.length > 0 &&
    filteredRequests.every((r) => checkedIds.includes(r.id))

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const toggleAllChecks = () => {
    if (allChecked) {
      setCheckedIds([])
    } else {
      setCheckedIds(filteredRequests.map((r) => r.id))
    }
  }

  const deleteSelected = () => {
    setRequests((prev) => prev.filter((req) => !checkedIds.includes(req.id)))
    if (selectedRequest && checkedIds.includes(selectedRequest.id)) {
      setSelectedRequest(null)
    }
    setCheckedIds([])
  }

  return (
    <div className="min-h-screen bg-[#F3F3F3] text-foreground">
      <header
        className={`fixed top-0 left-0 right-0 py-5 z-40 transition-[background-color,box-shadow] duration-300 ${isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : ""}`}
      >
        <nav className="container mx-auto px-6 flex items-center justify-between min-h-10 md:min-h-12">
          <div className="hover:text-primary transition-colors duration-200">
            <Link to="/" className="flex gap-1">
              <img src={logo} alt="CiscoPatch logo" className="h-9 lg:h-10" />
              <span className="self-end roboto text-lg translate-y-0.5 font-bold leading-none tracking-wide">
                CiscoPatch
              </span>
            </Link>
          </div>
        </nav>
      </header>

      <main className="container mx-auto px-6 pt-28 pb-16">
        <div className="mb-7 flex items-end justify-between gap-4">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Estimate Requests
          </h1>

          <div className="size-16 sm:size-18 rounded-2xl bg-foreground text-white flex flex-col items-center justify-center shrink-0">
            <span className="text-lg sm:text-xl font-bold leading-none">
              {totalCount}
            </span>
            <span className="text-[11px] text-secondary mt-1 leading-none">
              Total
            </span>
          </div>
        </div>

        <div className="rounded-3xl bg-white/65 backdrop-blur-md p-3 sm:p-5 shadow-xl shadow-black/[0.04] border border-white/80">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-4 px-1">
            <div className="flex flex-wrap items-center gap-2 flex-1">
              <div className="relative">
                <select
                  value={cityFilter}
                  onChange={(e) => setCityFilter(e.target.value)}
                  aria-label="Filter by city"
                  className="appearance-none h-10 rounded-full bg-white pl-4 pr-9 text-xs font-medium text-foreground border border-neutral-200/80 hover:border-neutral-300 focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
                >
                  {cities.map((city) => (
                    <option key={city} value={city}>
                      {city === "All" ? "City: All" : city}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              <button
                type="button"
                onClick={() => setPhotosOnly((prev) => !prev)}
                className={`h-10 px-4 rounded-full text-xs font-medium transition-colors cursor-pointer border ${
                  photosOnly
                    ? "bg-primary text-white border-primary shadow-sm shadow-primary/25"
                    : "bg-white text-foreground border-neutral-200/80 hover:border-neutral-300"
                }`}
              >
                Has Photos
              </button>

              <div className="relative flex-1 min-w-[200px] max-w-md">
                <Search className="w-4 h-4 text-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, ID, email, or city..."
                  className="w-full h-10 bg-white border border-neutral-200/80 rounded-full pl-10 pr-4 text-xs placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              {checkedIds.length > 0 && (
                <button
                  type="button"
                  onClick={deleteSelected}
                  className="h-10 px-4 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-medium inline-flex items-center gap-1.5 shadow-sm shadow-red-600/20 transition-colors cursor-pointer animate-in fade-in duration-200"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete ({checkedIds.length})
                </button>
              )}
              <button
                type="button"
                onClick={() => setSortNewestFirst((prev) => !prev)}
                className="h-10 px-4 rounded-full bg-white border border-neutral-200/80 hover:border-neutral-300 text-xs font-medium text-foreground inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <ArrowUpDown className="w-3.5 h-3.5 text-muted" />
                {sortNewestFirst ? "Newest" : "Oldest"}
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-2 sm:p-4">
            <div className="hidden md:grid md:grid-cols-[36px_1.5fr_120px_1fr_130px_115px] gap-4 items-center px-4 pb-3.5 mb-2 border-b border-dashed border-neutral-200 text-xs font-medium text-muted">
              <button
                type="button"
                onClick={toggleAllChecks}
                aria-label="Select all requests"
                className={`w-4 h-4 rounded flex items-center justify-center border transition-colors cursor-pointer ${
                  allChecked
                    ? "bg-foreground border-foreground text-white"
                    : "border-neutral-300 bg-white"
                }`}
              >
                {allChecked && <Check className="w-3 h-3 stroke-[3]" />}
              </button>
              <span>Name</span>
              <span>ID</span>
              <span>Location</span>
              <span>Date</span>
              <span className="text-right pr-2">Photos</span>
            </div>

            {filteredRequests.length === 0 ? (
              <div className="px-6 py-14 text-center">
                <p className="text-sm font-medium text-foreground">
                  No estimate requests found
                </p>
                <p className="text-xs text-muted mt-1">
                  Try adjusting your filters or search query.
                </p>
              </div>
            ) : (
              <ul className="space-y-1.5">
                {filteredRequests.map((req, index) => {
                  const fullName = `${req.first_name} ${req.last_name}`
                  const isOpen = selectedRequest?.id === req.id
                  const isChecked = checkedIds.includes(req.id)
                  const isAlternate = index % 2 === 1

                  return (
                    <li key={req.id}>
                      <div
                        role="button"
                        tabIndex={0}
                        onClick={() => setSelectedRequest(req)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault()
                            setSelectedRequest(req)
                          }
                        }}
                        className={`group w-full text-left px-4 py-3.5 rounded-2xl transition-all cursor-pointer grid grid-cols-1 md:grid-cols-[36px_1.5fr_120px_1fr_130px_115px] gap-2 md:gap-4 items-center ${
                          isOpen
                            ? "bg-primary text-white shadow-md shadow-primary/25"
                            : `${isAlternate ? "bg-[#F3F3F3]" : "bg-white"} text-foreground hover:bg-primary hover:text-white hover:shadow-md hover:shadow-primary/25`
                        }`}
                      >
                        <div className="hidden md:flex items-center">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation()
                              toggleCheck(req.id)
                            }}
                            aria-label={`Select ${fullName}`}
                            className={`w-4 h-4 rounded flex items-center justify-center border transition-colors cursor-pointer ${
                              isChecked
                                ? "bg-foreground border-foreground text-white"
                                : isOpen
                                  ? "border-white/70 bg-white/15"
                                  : "border-neutral-300 bg-white group-hover:border-white/70 group-hover:bg-white/15"
                            }`}
                          >
                            {isChecked && (
                              <Check className="w-3 h-3 stroke-[3]" />
                            )}
                          </button>
                        </div>

                        <div className="min-w-0">
                          <p className="font-medium text-sm truncate">
                            {fullName}
                          </p>
                          <p
                            className={`text-xs truncate transition-colors ${
                              isOpen
                                ? "text-white/80"
                                : "text-muted group-hover:text-white/80"
                            }`}
                          >
                            {req.email}
                          </p>
                        </div>

                        <div className="flex items-center justify-between md:block">
                          <span
                            className={`font-mono text-xs px-2.5 py-1 rounded-full transition-colors ${
                              isOpen
                                ? "bg-white/15 text-white"
                                : `${isAlternate ? "bg-white" : "bg-[#F3F3F3]"} text-muted group-hover:bg-white/15 group-hover:text-white`
                            }`}
                          >
                            {formatShortId(req.id)}
                          </span>
                          <span
                            className={`md:hidden text-xs transition-colors ${
                              isOpen
                                ? "text-white/85"
                                : "text-muted group-hover:text-white/85"
                            }`}
                          >
                            {formatDate(req.created_at)}
                          </span>
                        </div>

                        <div
                          className={`text-sm truncate transition-colors ${
                            isOpen
                              ? "text-white/95"
                              : "text-muted group-hover:text-white/95"
                          }`}
                        >
                          {req.city}, {req.zip}
                        </div>

                        <div
                          className={`hidden md:block text-sm transition-colors ${
                            isOpen
                              ? "text-white/95"
                              : "text-muted group-hover:text-white/95"
                          }`}
                        >
                          {formatDate(req.created_at)}
                        </div>

                        <div className="flex md:justify-end">
                          <span
                            className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full transition-colors ${
                              isOpen
                                ? "bg-white text-foreground"
                                : req.photo_paths.length > 0
                                  ? "bg-primary/10 text-primary group-hover:bg-white group-hover:text-foreground"
                                  : `${isAlternate ? "bg-white" : "bg-[#F3F3F3]"} text-muted group-hover:bg-white group-hover:text-foreground`
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                req.photo_paths.length > 0
                                  ? "bg-primary"
                                  : "bg-secondary"
                              }`}
                            />
                            {req.photo_paths.length}{" "}
                            {req.photo_paths.length === 1 ? "photo" : "photos"}
                          </span>
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        </div>
      </main>

      {selectedRequest && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            onClick={() => setSelectedRequest(null)}
            className="fixed inset-0 bg-black/25 backdrop-blur-[2px] animate-in fade-in duration-200"
          />

          <aside className="relative z-10 w-full max-w-lg bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-200 sm:rounded-l-3xl overflow-hidden">
            <div className="px-6 py-5 border-b border-neutral-100 flex items-start justify-between gap-4 bg-gradient-to-r from-white to-[#fff5f1]">
              <div>
                <span className="inline-block font-mono text-xs font-medium bg-primary/10 text-primary px-2.5 py-0.5 rounded-full mb-2">
                  {formatShortId(selectedRequest.id)}
                </span>
                <h2 className="text-xl font-bold">
                  {selectedRequest.first_name} {selectedRequest.last_name}
                </h2>
                <p className="text-xs text-muted mt-0.5">
                  Submitted {formatDateTime(selectedRequest.created_at)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedRequest(null)}
                aria-label="Close details"
                className="p-2 rounded-full text-muted hover:text-foreground hover:bg-neutral-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              <section className="space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Contact Information
                </h3>
                <div className="bg-neutral-50 border border-neutral-100 rounded-2xl p-4 space-y-2.5 text-sm">
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-primary shrink-0" />
                    <a
                      href={`mailto:${selectedRequest.email}`}
                      className="hover:underline"
                    >
                      {selectedRequest.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-primary shrink-0" />
                    <a
                      href={`tel:${selectedRequest.mobile}`}
                      className="hover:underline"
                    >
                      {selectedRequest.mobile}
                    </a>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>
                      {selectedRequest.address}, {selectedRequest.city}{" "}
                      {selectedRequest.zip}
                    </span>
                  </div>
                </div>
              </section>

              <section className="space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Project Description
                </h3>
                <p className="text-sm leading-relaxed text-foreground bg-neutral-50 border border-neutral-100 rounded-2xl p-4">
                  {selectedRequest.description}
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Photos ({selectedRequest.photo_paths.length})
                </h3>
                {selectedRequest.photo_paths.length === 0 ? (
                  <p className="text-sm text-muted bg-neutral-50 border border-neutral-100 rounded-2xl p-4">
                    No photos attached.
                  </p>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    {selectedRequest.photo_paths.map((path) => (
                      <div
                        key={path}
                        className="aspect-video bg-neutral-50 border border-neutral-200/80 rounded-2xl flex flex-col items-center justify-center p-3 text-center"
                      >
                        <ImageIcon className="w-5 h-5 text-primary/70 mb-1" />
                        <span className="text-xs text-muted truncate max-w-full">
                          {path.split("/").pop()}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              <section className="space-y-1.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Request ID
                </h3>
                <p className="font-mono text-xs text-muted break-all">
                  {selectedRequest.id}
                </p>
              </section>
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}

export default Admin
