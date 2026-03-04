import { Clock, Lock, Play, BookOpen, Headphones, FileText, GraduationCap } from 'lucide-react'
import type { ContentItem, MembershipTier } from '../../types'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const tierOrder: MembershipTier[] = ['free', 'blossom', 'ember', 'luminary']
const typeIcons = {
  article: FileText,
  video: Play,
  audio: Headphones,
  guide: BookOpen,
  course: GraduationCap,
}
const typeLabels = {
  article: 'Article',
  video: 'Video',
  audio: 'Audio',
  guide: 'Guide',
  course: 'Course',
}

function hasAccess(userTier: MembershipTier | undefined, requiredTier: MembershipTier): boolean {
  if (!userTier) return requiredTier === 'free'
  return tierOrder.indexOf(userTier) >= tierOrder.indexOf(requiredTier)
}

interface Props {
  item: ContentItem
}

export default function ContentCard({ item }: Props) {
  const { user } = useAuth()
  const navigate = useNavigate()
  const canAccess = hasAccess(user?.membershipTier, item.tier)
  const Icon = typeIcons[item.type]

  const handleClick = () => {
    if (!canAccess) {
      navigate('/membership')
    }
    // In production: navigate to the full content view
  }

  return (
    <div
      onClick={handleClick}
      className={`card-luxury group cursor-pointer flex flex-col transition-all ${
        !canAccess ? 'opacity-80' : ''
      }`}
    >
      {/* Thumbnail */}
      <div
        className="relative h-44 flex items-center justify-center overflow-hidden"
        style={{ background: item.thumbnail }}
      >
        {/* Lock overlay for premium */}
        {!canAccess && (
          <div className="absolute inset-0 bg-charcoal/60 backdrop-blur-[2px] flex items-center justify-center">
            <div className="flex flex-col items-center gap-2">
              <Lock size={22} className="text-white" />
              <span className="text-white text-xs font-medium capitalize">
                {item.tier === 'free' ? 'Free' : `${item.tier} & above`}
              </span>
            </div>
          </div>
        )}

        {/* Type badge */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-white/15 backdrop-blur-sm rounded-full px-3 py-1 border border-white/20">
          <Icon size={11} className="text-white" />
          <span className="text-[10px] text-white font-medium">{typeLabels[item.type]}</span>
        </div>

        {/* Premium badge */}
        {item.isPremium && (
          <div className="absolute top-3 right-3 bg-gold-400 text-charcoal rounded-full px-2.5 py-0.5 text-[10px] font-bold">
            Premium
          </div>
        )}

        {/* Play button for videos */}
        {item.type === 'video' && canAccess && (
          <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Play size={20} className="text-white fill-white ml-1" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <span className="text-[10px] text-plum-500 font-semibold uppercase tracking-wider mb-2">
          {item.category}
        </span>
        <h3 className="font-serif font-semibold text-charcoal text-base leading-snug mb-2 group-hover:text-plum-700 transition-colors line-clamp-2">
          {item.title}
        </h3>
        <p className="text-xs text-charcoal/55 leading-relaxed line-clamp-2 mb-4 flex-1">
          {item.description}
        </p>

        {/* Meta */}
        <div className="flex items-center justify-between text-xs text-charcoal/40">
          <span className="flex items-center gap-1">
            <Clock size={11} /> {item.duration}
          </span>
          <span>by {item.author}</span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {item.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="px-2 py-0.5 bg-plum-50 text-plum-500 text-[10px] rounded-full font-medium">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
