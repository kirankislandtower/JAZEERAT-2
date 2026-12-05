import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { slugify } from '../lib/slugify'

// Links every project from the page it sits on, so visitors (and Google) can
// reach each project page directly instead of only through /projects.
export default function RecentProjects() {
  const [projects, setProjects] = useState([])

  useEffect(() => {
    let cancelled = false
    supabase
      .from('projects')
      .select('title,location,scope,image_url,gallery')
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!cancelled && !error && data) setProjects(data)
      })
    return () => { cancelled = true }
  }, [])

  if (projects.length === 0) return null

  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-steel-light">Recent Projects</h2>
        <NavLink to="/projects" className="text-xs font-mono uppercase tracking-widest text-steel hover:text-white transition-colors">
          All projects →
        </NavLink>
      </div>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {projects.map((p) => (
          <li key={p.title}>
            <NavLink
              to={`/projects/${slugify(p.title)}`}
              className="group flex h-24 border border-panel-line bg-graphite/40 hover:border-white/50 transition-colors"
            >
              <img
                src={p.gallery?.[0] || p.image_url}
                alt={`${p.title}, ${p.location}`}
                loading="lazy"
                className="w-24 sm:w-28 h-full shrink-0 object-cover"
              />
              <span className="flex flex-col justify-center gap-1 p-4">
                <span className="font-display uppercase text-sm text-steel-light group-hover:text-white transition-colors">{p.title}</span>
                <span className="flex items-center gap-1 text-xs text-steel">
                  <MapPin size={11} /> {p.location}
                </span>
              </span>
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  )
}
