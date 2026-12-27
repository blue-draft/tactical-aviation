import { roles, type Role } from '../data/schema'
import { useLang } from '../i18n'
import type { Filters } from '../search'
import { Tryzub } from './Tryzub'

/** Пошук і фільтри над шкалою; тримаються під верхньою панеллю. */
export function Toolbar(props: {
  filters: Filters
  onChange: (next: Filters) => void
  shown: number
  total: number
}) {
  const { filters, onChange, shown, total } = props
  const { t } = useLang()
  const toggleRole = (role: Role) =>
    onChange({
      ...filters,
      roles: filters.roles.includes(role)
        ? filters.roles.filter((other) => other !== role)
        : [...filters.roles, role],
    })

  return (
    <div className="toolbar" role="search">
      <input
        type="search"
        aria-label={t.search}
        placeholder={t.searchPlaceholder}
        value={filters.query}
        onChange={(e) => onChange({ ...filters, query: e.target.value })}
      />
      <span role="status">{t.shown(shown, total)}</span>
      <div className="filters">
        <div className="filter-group" role="group" aria-label={t.roleFilter}>
          {roles.map((role) => (
            <button
              key={role}
              type="button"
              className="button"
              aria-pressed={filters.roles.includes(role)}
              onClick={() => toggleRole(role)}
            >
              {t.roles[role].many}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="button"
          aria-pressed={filters.onlyUkraine}
          title={t.ukraineNowTitle}
          onClick={() => onChange({ ...filters, onlyUkraine: !filters.onlyUkraine })}
        >
          <Tryzub /> {t.ukraineNow}
        </button>
      </div>
    </div>
  )
}
