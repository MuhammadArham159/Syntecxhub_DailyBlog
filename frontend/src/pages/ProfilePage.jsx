import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { RiTwitterXLine, RiGithubLine, RiLinkedinLine, RiGlobalLine, RiPencilLine, RiSaveLine, RiCloseLine, RiCameraLine } from 'react-icons/ri'
import { useAuth } from '../hooks/useAuth'
import { useDispatch } from 'react-redux'
import { updateProfile } from '../store/slices/authSlice'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import BlogCard from '../components/blog/BlogCard'
import Avatar from '../components/ui/Avatar'
import ScrollReveal from '../components/animations/ScrollReveal'
import { SkeletonGrid } from '../components/common/SkeletonCard'
import api from '../services/api'
import toast from 'react-hot-toast'

const BG_IMAGES = [
  'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1400&q=80',
  'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1400&q=80',
  'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1400&q=80',
  'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1400&q=80',
]

function EditProfileModal({ user, onClose, onSave }) {
  const dispatch = useDispatch()
  const [form, setForm] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    twitter: user?.socialLinks?.twitter || '',
    github: user?.socialLinks?.github || '',
    linkedin: user?.socialLinks?.linkedin || '',
    website: user?.socialLinks?.website || '',
  })
  const [avatar, setAvatar] = useState(null)
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    if (!form.name.trim()) { toast.error('Name is required'); return }
    setSaving(true)
    const fd = new FormData()
    fd.append('name', form.name.trim())
    fd.append('bio', form.bio.trim())
    fd.append('socialLinks', JSON.stringify({
      twitter: form.twitter.trim(),
      github: form.github.trim(),
      linkedin: form.linkedin.trim(),
      website: form.website.trim(),
    }))
    if (avatar instanceof File) fd.append('avatar', avatar)
    const res = await dispatch(updateProfile(fd))
    setSaving(false)
    if (updateProfile.fulfilled.match(res)) {
      toast.success('Profile updated!')
      onSave(res.payload.user)
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: 'spring', damping: 26, stiffness: 300 }}
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-ink overflow-hidden border border-cream-border"
        style={{ maxHeight: '90vh', overflowY: 'auto' }}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white border-b border-cream-border">
          <h3 className="font-editorial text-xl font-semibold text-ink">Edit Profile</h3>
          <button onClick={onClose} data-cursor-hover className="p-2 rounded-full hover:bg-cream-warm text-ink-light hover:text-ink transition-all">
            <RiCloseLine size={20} />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex items-center gap-4">
            <div className="relative">
              {avatar
                ? <img src={URL.createObjectURL(avatar)} alt="preview" className="w-20 h-20 rounded-full object-cover ring-2 ring-gold ring-offset-2" />
                : <Avatar src={user?.avatar} name={user?.name} size="2xl" ring />
              }
              <label
                data-cursor-hover
                className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-ink flex items-center justify-center cursor-pointer hover:bg-gold transition-colors shadow-md"
              >
                <RiCameraLine size={14} className="text-cream" />
                <input type="file" accept="image/*" className="hidden" onChange={(e) => setAvatar(e.target.files[0])} />
              </label>
            </div>
            <div>
              <p className="font-ui text-sm font-medium text-ink">Profile photo</p>
              <p className="font-ui text-xs text-ink-faint">Click the camera icon to change</p>
            </div>
          </div>

          <div className="space-y-2">
            <label className="font-ui text-sm font-medium text-ink-muted">Full name</label>
            <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" placeholder="Your full name" />
          </div>

          <div className="space-y-2">
            <label className="font-ui text-sm font-medium text-ink-muted">Bio</label>
            <textarea
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              rows={3}
              maxLength={300}
              placeholder="Tell readers about yourself..."
              className="input-field resize-none"
            />
            <p className="font-ui text-xs text-ink-faint text-right">{form.bio.length}/300</p>
          </div>

          <div className="space-y-3">
            <p className="font-ui text-sm font-medium text-ink-muted">Social links</p>
            {[
              { key: 'twitter', placeholder: 'https://twitter.com/username', label: 'Twitter / X' },
              { key: 'github', placeholder: 'https://github.com/username', label: 'GitHub' },
              { key: 'linkedin', placeholder: 'https://linkedin.com/in/username', label: 'LinkedIn' },
              { key: 'website', placeholder: 'https://yourwebsite.com', label: 'Website' },
            ].map((field) => (
              <input
                key={field.key}
                type="url"
                value={form[field.key]}
                onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                placeholder={field.placeholder}
                className="input-field text-sm"
              />
            ))}
          </div>

          <button
            onClick={handleSave}
            disabled={saving}
            data-cursor-hover
            className="w-full flex items-center justify-center gap-2 py-4 bg-gold text-cream rounded-2xl font-ui font-semibold hover:bg-gold-dark transition-all disabled:opacity-60"
          >
            {saving
              ? <span className="w-5 h-5 border-2 border-cream border-t-transparent rounded-full animate-spin" />
              : <><RiSaveLine size={18} /> Save changes</>
            }
          </button>
        </div>
      </motion.div>
    </div>
  )
}

export default function ProfilePage() {
  const { id } = useParams()
  const { user: me, isAuthenticated } = useAuth()
  const [profile, setProfile] = useState(null)
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [following, setFollowing] = useState(false)
  const [followCount, setFollowCount] = useState(0)
  const [editing, setEditing] = useState(false)
  const [bgIndex] = useState(() => Math.floor(Math.random() * BG_IMAGES.length))

  const targetId = id === 'me' ? me?._id : id
  const isOwn = me?._id === targetId

  useEffect(() => {
    if (!targetId) return
    setLoading(true)
    api.get(`/users/${targetId}`)
      .then((res) => {
        setProfile(res.data.user)
        setPosts(res.data.posts)
        setFollowCount(res.data.user.followers?.length || 0)
        setFollowing(me && res.data.user.followers?.some((f) => f === me._id || f?._id === me._id))
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [targetId, me])

  const handleFollow = async () => {
    if (!isAuthenticated) { toast.error('Sign in to follow'); return }
    try {
      const res = await api.post(`/users/${profile._id}/follow`)
      setFollowing(res.data.isFollowing)
      setFollowCount(res.data.followersCount)
    } catch { toast.error('Failed to update follow') }
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="max-w-4xl mx-auto px-6 pt-32 space-y-6">
          <div className="skeleton h-48 rounded-3xl" />
          <div className="flex gap-4">
            <div className="skeleton w-24 h-24 rounded-full" />
            <div className="flex-1 space-y-3 pt-12">
              <div className="skeleton h-7 w-48 rounded-xl" />
              <div className="skeleton h-4 w-64 rounded-lg" />
            </div>
          </div>
          <SkeletonGrid count={3} />
        </div>
      </>
    )
  }

  if (!profile) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <p className="font-editorial text-2xl text-ink-light">Profile not found</p>
        </div>
      </>
    )
  }

  return (
    <>
      <Navbar />

      <AnimatePresence>
        {editing && (
          <EditProfileModal
            user={me}
            onClose={() => setEditing(false)}
            onSave={(updated) => setProfile((p) => ({ ...p, ...updated }))}
          />
        )}
      </AnimatePresence>

      <div className="min-h-screen bg-cream pt-[72px]">
        <div className="relative h-56 overflow-hidden">
          <img
            src={BG_IMAGES[bgIndex]}
            alt="profile background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/20 to-cream" />
          {isOwn && (
            <button
              onClick={() => setEditing(true)}
              data-cursor-hover
              className="absolute top-4 right-4 flex items-center gap-2 px-4 py-2 bg-white/15 backdrop-blur-sm border border-white/25 text-cream rounded-full font-ui text-sm font-medium hover:bg-white/25 transition-all"
            >
              <RiCameraLine size={15} /> Edit cover
            </button>
          )}
        </div>

        <div className="max-w-4xl mx-auto px-6 pb-20">
          <div className="flex items-end justify-between flex-wrap gap-4 -mt-14 mb-10 relative z-10">
            <div className="flex items-end gap-4">
              <div className="relative">
                <Avatar src={profile.avatar} name={profile.name} size="2xl" ring />
                {isOwn && (
                  <button
                    onClick={() => setEditing(true)}
                    data-cursor-hover
                    className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-ink flex items-center justify-center hover:bg-gold transition-colors shadow-md"
                  >
                    <RiCameraLine size={13} className="text-cream" />
                  </button>
                )}
              </div>
              <div className="pb-2">
                <h1 className="font-editorial text-3xl font-bold text-ink leading-none">{profile.name}</h1>
                <p className="font-ui text-sm text-ink-light mt-1">{profile.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 pb-2">
              {isOwn ? (
                <button
                  onClick={() => setEditing(true)}
                  data-cursor-hover
                  className="flex items-center gap-2 px-5 py-2.5 border border-cream-border rounded-full font-ui text-sm font-medium text-ink-muted hover:border-ink hover:text-ink transition-all"
                >
                  <RiPencilLine size={15} /> Edit profile
                </button>
              ) : isAuthenticated && (
                <button
                  onClick={handleFollow}
                  data-cursor-hover
                  className={`px-5 py-2.5 rounded-full font-ui text-sm font-medium transition-all ${
                    following
                      ? 'border border-cream-border text-ink-muted hover:bg-coral-pale hover:text-coral hover:border-coral/30'
                      : 'bg-ink text-cream hover:bg-gold'
                  }`}
                >
                  {following ? 'Following' : 'Follow'}
                </button>
              )}
            </div>
          </div>

          <div className="mb-10 space-y-4">
            {profile.bio && (
              <p className="font-reading text-ink-muted max-w-lg leading-relaxed">{profile.bio}</p>
            )}

            <div className="flex items-center flex-wrap gap-6">
              <div className="flex items-center gap-6">
                <span className="font-ui text-sm text-ink-muted">
                  <strong className="font-semibold text-ink text-base">{posts.length}</strong> <span className="text-ink-light">posts</span>
                </span>
                <span className="font-ui text-sm text-ink-muted">
                  <strong className="font-semibold text-ink text-base">{followCount}</strong> <span className="text-ink-light">followers</span>
                </span>
                <span className="font-ui text-sm text-ink-muted">
                  <strong className="font-semibold text-ink text-base">{profile.following?.length || 0}</strong> <span className="text-ink-light">following</span>
                </span>
              </div>

              {(profile.socialLinks?.twitter || profile.socialLinks?.github || profile.socialLinks?.linkedin || profile.socialLinks?.website) && (
                <div className="flex items-center gap-3 ml-auto">
                  {profile.socialLinks.twitter && <a href={profile.socialLinks.twitter} target="_blank" rel="noopener noreferrer" data-cursor-hover className="w-9 h-9 rounded-full border border-cream-border flex items-center justify-center text-ink-light hover:text-ink hover:border-ink transition-all"><RiTwitterXLine size={16} /></a>}
                  {profile.socialLinks.github && <a href={profile.socialLinks.github} target="_blank" rel="noopener noreferrer" data-cursor-hover className="w-9 h-9 rounded-full border border-cream-border flex items-center justify-center text-ink-light hover:text-ink hover:border-ink transition-all"><RiGithubLine size={16} /></a>}
                  {profile.socialLinks.linkedin && <a href={profile.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" data-cursor-hover className="w-9 h-9 rounded-full border border-cream-border flex items-center justify-center text-ink-light hover:text-ink hover:border-ink transition-all"><RiLinkedinLine size={16} /></a>}
                  {profile.socialLinks.website && <a href={profile.socialLinks.website} target="_blank" rel="noopener noreferrer" data-cursor-hover className="w-9 h-9 rounded-full border border-cream-border flex items-center justify-center text-ink-light hover:text-ink hover:border-ink transition-all"><RiGlobalLine size={16} /></a>}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4 mb-8">
            <h2 className="font-editorial text-2xl font-semibold text-ink">
              {isOwn ? 'Your stories' : `Stories by ${profile.name.split(' ')[0]}`}
            </h2>
            <div className="flex-1 h-px bg-cream-border" />
            {posts.length > 0 && <span className="font-ui text-xs text-ink-faint">{posts.length} published</span>}
          </div>

          {posts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {posts.map((post, i) => <BlogCard key={post._id} post={post} index={i} />)}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border border-cream-border">
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity }}>
                <span className="text-7xl block mb-6">📝</span>
              </motion.div>
              <p className="font-editorial text-2xl text-ink-light mb-2">No stories yet</p>
              <p className="font-ui text-sm text-ink-faint mb-8">
                {isOwn ? 'Your first published post will appear here' : `${profile.name.split(' ')[0]} hasn't published yet`}
              </p>
              {isOwn && (
                <Link to="/create" data-cursor-hover className="btn-primary">
                  Write your first story
                </Link>
              )}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  )
}