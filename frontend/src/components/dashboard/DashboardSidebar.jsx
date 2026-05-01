import { NavLink, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  RiDashboardLine, RiPencilLine, RiFileListLine,
  RiBookmarkLine, RiUserLine, RiLogoutBoxLine,
} from 'react-icons/ri'
import { useAuth } from '../../hooks/useAuth'
import Avatar from '../ui/Avatar'

const NAV = [
  { label: 'Overview', to: '/dashboard', icon: <RiDashboardLine size={17} />, exact: true },
  { label: 'Write a story', to: '/create', icon: <RiPencilLine size={17} /> },
  { label: 'My stories', to: '/dashboard', icon: <RiFileListLine size={17} /> },
  { label: 'Saved', to: '/dashboard', icon: <RiBookmarkLine size={17} /> },
]

export default function DashboardSidebar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <motion.aside
      initial={{ x: -16, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="w-56 shrink-0 flex flex-col"
    >
      <div className="flex items-center gap-3 px-3 py-4 mb-4">
        <Avatar src={user?.avatar} name={user?.name} size="md" ring />
        <div className="min-w-0">
          <p className="font-ui text-sm font-semibold text-ink truncate">{user?.name}</p>
          <p className="font-ui text-xs text-ink-faint truncate">{user?.email}</p>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5">
        <p className="font-ui text-[10px] text-ink-faint uppercase tracking-widest px-3 mb-2">Navigation</p>
        {NAV.map((item) => (
          <NavLink
            key={item.label + item.to}
            to={item.to}
            end={item.exact}
            data-cursor-hover
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl font-ui text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-ink text-cream'
                  : 'text-ink-muted hover:bg-cream-warm hover:text-ink'
              }`
            }
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-cream-border pt-3 mt-4 space-y-0.5">
        <button
          onClick={() => navigate(`/profile/${user?._id}`)}
          data-cursor-hover
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-ui text-sm font-medium text-ink-muted hover:bg-cream-warm hover:text-ink transition-all"
        >
          <RiUserLine size={17} /> Profile
        </button>
        <button
          onClick={logout}
          data-cursor-hover
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-ui text-sm font-medium text-ink-faint hover:bg-red-50 hover:text-coral transition-all"
        >
          <RiLogoutBoxLine size={17} /> Sign out
        </button>
      </div>
    </motion.aside>
  )
}