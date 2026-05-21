"use client"

import { ChevronRight, Lock } from "lucide-react"

// 抽象运动记忆符号徽章
function BadgeIcon({ type, earned }: { type: string; earned: boolean }) {
  const opacity = earned ? 1 : 0.4
  
  switch (type) {
    // 第一次出门：运动轨迹
    case "first-out":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full" style={{ opacity }}>
          <defs>
            <linearGradient id="grad-green" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#12B76A"/>
              <stop offset="100%" stopColor="#10B981"/>
            </linearGradient>
          </defs>
          <circle cx="20" cy="20" r="18" fill="#ECFDF3"/>
          <path 
            d="M10 25 Q15 15 20 20 T30 15" 
            stroke="url(#grad-green)" 
            strokeWidth="3" 
            fill="none" 
            strokeLinecap="round"
          />
          <circle cx="10" cy="25" r="3" fill="#12B76A"/>
          <circle cx="30" cy="15" r="2" fill="#12B76A"/>
        </svg>
      )
    
    // 七日不鸽：连续圆环
    case "seven-days":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full" style={{ opacity }}>
          <defs>
            <linearGradient id="grad-orange" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF7A1A"/>
              <stop offset="100%" stopColor="#F59E0B"/>
            </linearGradient>
          </defs>
          <circle cx="20" cy="20" r="18" fill="#FFF4ED"/>
          <circle cx="20" cy="20" r="12" stroke="url(#grad-orange)" strokeWidth="3" fill="none" strokeDasharray="75.4" strokeDashoffset="0" strokeLinecap="round"/>
          <text x="20" y="24" textAnchor="middle" fill="#FF7A1A" fontSize="12" fontWeight="600">7</text>
        </svg>
      )
    
    // 操场熟人：跑道线条
    case "track-regular":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full" style={{ opacity }}>
          <defs>
            <linearGradient id="grad-purple" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7B61FF"/>
              <stop offset="100%" stopColor="#A78BFA"/>
            </linearGradient>
          </defs>
          <circle cx="20" cy="20" r="18" fill="#F4F3FF"/>
          <ellipse cx="20" cy="20" rx="12" ry="8" stroke="url(#grad-purple)" strokeWidth="2" fill="none"/>
          <ellipse cx="20" cy="20" rx="8" ry="5" stroke="#7B61FF" strokeWidth="1.5" fill="none" opacity="0.6"/>
          <circle cx="28" cy="16" r="2.5" fill="#7B61FF"/>
        </svg>
      )
    
    // 深夜行动：夜光月牙
    case "night-action":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full" style={{ opacity }}>
          <circle cx="20" cy="20" r="18" fill="#1E1B4B"/>
          <path 
            d="M24 12 Q16 14 16 22 Q16 30 24 28 Q18 26 18 20 Q18 14 24 12" 
            fill="#C4B5FD"
          />
          <circle cx="28" cy="14" r="1.5" fill="#FDE68A"/>
          <circle cx="12" cy="16" r="1" fill="#FDE68A" opacity="0.7"/>
          <circle cx="30" cy="26" r="1" fill="#FDE68A" opacity="0.5"/>
        </svg>
      )
    
    // 运动搭子：双人轨迹
    case "buddy":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full" style={{ opacity }}>
          <defs>
            <linearGradient id="grad-blue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2F80ED"/>
              <stop offset="100%" stopColor="#60A5FA"/>
            </linearGradient>
          </defs>
          <circle cx="20" cy="20" r="18" fill="#EFF8FF"/>
          <path d="M12 28 Q16 18 20 22" stroke="url(#grad-blue)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          <path d="M20 22 Q24 18 28 28" stroke="#12B76A" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          <circle cx="12" cy="28" r="2.5" fill="#2F80ED"/>
          <circle cx="28" cy="28" r="2.5" fill="#12B76A"/>
        </svg>
      )
    
    // 校园探索者：校园地图路径
    case "campus-explorer":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full" style={{ opacity }}>
          <circle cx="20" cy="20" r="18" fill="#ECFDF5"/>
          <rect x="12" y="12" width="6" height="6" rx="1" fill="#10B981" opacity="0.6"/>
          <rect x="22" y="14" width="8" height="5" rx="1" fill="#10B981" opacity="0.4"/>
          <rect x="14" y="24" width="7" height="6" rx="1" fill="#10B981" opacity="0.5"/>
          <path d="M15 15 L18 18 L26 17 L24 24 L17 27" stroke="#059669" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 2"/>
          <circle cx="15" cy="15" r="2" fill="#059669"/>
          <circle cx="17" cy="27" r="2" fill="#059669"/>
        </svg>
      )

    default:
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full" style={{ opacity }}>
          <circle cx="20" cy="20" r="18" fill="#F2F4F0"/>
          <Lock className="w-5 h-5 text-[#98A2B3]" style={{ transform: 'translate(12px, 12px)' }}/>
        </svg>
      )
  }
}

// 极简商品插画卡片
function RewardCard({ type, name, coins }: { type: string; name: string; coins: number }) {
  const getCardStyle = () => {
    switch (type) {
      case "coffee":
        return { bg: "bg-gradient-to-br from-[#FDF4E7] to-[#FDECD4]", accent: "#B45309" }
      case "food":
        return { bg: "bg-gradient-to-br from-[#ECFDF3] to-[#D1FAE5]", accent: "#059669" }
      case "gear":
        return { bg: "bg-gradient-to-br from-[#EFF8FF] to-[#DBEAFE]", accent: "#2563EB" }
      default:
        return { bg: "bg-gradient-to-br from-[#F4F3FF] to-[#EDE9FE]", accent: "#7C3AED" }
    }
  }
  
  const style = getCardStyle()
  
  return (
    <div className={`flex-1 ${style.bg} rounded-xl p-3 border border-white/50`}>
      {/* Minimal Illustration */}
      <div className="w-10 h-10 mx-auto mb-2">
        {type === "coffee" && (
          <svg viewBox="0 0 40 40" className="w-full h-full">
            <rect x="10" y="12" width="16" height="18" rx="2" fill={style.accent} opacity="0.2"/>
            <rect x="12" y="14" width="12" height="14" rx="1" fill={style.accent} opacity="0.4"/>
            <path d="M26 18 Q30 18 30 22 Q30 26 26 26" stroke={style.accent} strokeWidth="2" fill="none"/>
            <path d="M14 10 Q16 6 18 10" stroke={style.accent} strokeWidth="1.5" fill="none" opacity="0.5"/>
            <path d="M18 8 Q20 4 22 8" stroke={style.accent} strokeWidth="1.5" fill="none" opacity="0.4"/>
          </svg>
        )}
        {type === "food" && (
          <svg viewBox="0 0 40 40" className="w-full h-full">
            <ellipse cx="20" cy="24" rx="14" ry="8" fill={style.accent} opacity="0.2"/>
            <ellipse cx="20" cy="22" rx="12" ry="6" fill={style.accent} opacity="0.3"/>
            <circle cx="16" cy="20" r="3" fill={style.accent} opacity="0.5"/>
            <circle cx="24" cy="21" r="2.5" fill={style.accent} opacity="0.4"/>
            <circle cx="20" cy="18" r="2" fill={style.accent} opacity="0.6"/>
            <path d="M14 14 L16 18" stroke={style.accent} strokeWidth="1" opacity="0.4"/>
            <path d="M26 14 L24 18" stroke={style.accent} strokeWidth="1" opacity="0.4"/>
          </svg>
        )}
        {type === "gear" && (
          <svg viewBox="0 0 40 40" className="w-full h-full">
            <rect x="8" y="20" width="24" height="12" rx="6" fill={style.accent} opacity="0.2"/>
            <rect x="10" y="22" width="20" height="8" rx="4" fill={style.accent} opacity="0.4"/>
            <path d="M12 18 L14 22 L26 22 L28 18" stroke={style.accent} strokeWidth="1.5" fill="none"/>
            <circle cx="16" cy="26" r="2" fill="white" opacity="0.6"/>
            <circle cx="24" cy="26" r="2" fill="white" opacity="0.6"/>
          </svg>
        )}
        {type === "voucher" && (
          <svg viewBox="0 0 40 40" className="w-full h-full">
            <rect x="6" y="14" width="28" height="16" rx="2" fill={style.accent} opacity="0.2"/>
            <rect x="8" y="16" width="24" height="12" rx="1" fill={style.accent} opacity="0.3"/>
            <line x1="16" y1="14" x2="16" y2="30" stroke="white" strokeWidth="1" strokeDasharray="2 2"/>
            <circle cx="26" cy="22" r="4" fill={style.accent} opacity="0.4"/>
            <path d="M24 22 L26 24 L29 20" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
          </svg>
        )}
      </div>
      
      <p className="text-[11px] font-medium text-[#344054] text-center mb-1">{name}</p>
      <p className="text-[10px] font-semibold text-center" style={{ color: style.accent }}>{coins} Coins</p>
    </div>
  )
}

const badges = [
  { id: "1", type: "first-out", name: "第一次出门", earned: true },
  { id: "2", type: "seven-days", name: "七日不鸽", earned: true },
  { id: "3", type: "track-regular", name: "操场熟人", earned: true },
  { id: "4", type: "night-action", name: "深夜行动", earned: false },
  { id: "5", type: "buddy", name: "运动搭子", earned: false },
  { id: "6", type: "campus-explorer", name: "校园探索", earned: false },
]

const rewards = [
  { id: "1", type: "coffee", name: "校园咖啡券", coins: 200 },
  { id: "2", type: "food", name: "轻食代金券", coins: 150 },
  { id: "3", type: "gear", name: "运动周边", coins: 500 },
  { id: "4", type: "voucher", name: "商家优惠", coins: 100 },
]

interface BadgesSectionProps {
  coins: number
}

export function BadgesSection({ coins }: BadgesSectionProps) {
  const earnedCount = badges.filter(b => b.earned).length

  return (
    <section className="py-4">
      {/* Badges */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-3 px-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5">
              <svg viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="8" stroke="#12B76A" strokeWidth="2"/>
                <path d="M7 10 L9 12 L13 8" stroke="#12B76A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h2 className="text-[15px] font-semibold text-[#101828]">成就徽章</h2>
            <span className="text-[12px] text-[#667085]">{earnedCount}/{badges.length}</span>
          </div>
          <button className="text-xs text-[#12B76A] font-medium flex items-center gap-0.5">
            全部
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Horizontal Badges */}
        <div 
          className="flex gap-3 overflow-x-auto px-4 pb-2 scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {badges.map((badge) => (
            <div
              key={badge.id}
              className="flex-shrink-0 w-[72px] flex flex-col items-center"
            >
              <div className="w-14 h-14 mb-1.5">
                <BadgeIcon type={badge.type} earned={badge.earned} />
              </div>
              <span className={`text-[10px] text-center leading-tight ${badge.earned ? "text-[#344054]" : "text-[#98A2B3]"}`}>
                {badge.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Movee Coins */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5">
              <svg viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="8" fill="#FFF4ED"/>
                <circle cx="10" cy="10" r="6" fill="#FF7A1A" opacity="0.2"/>
                <text x="10" y="13" textAnchor="middle" fill="#FF7A1A" fontSize="8" fontWeight="600">M</text>
              </svg>
            </div>
            <h2 className="text-[15px] font-semibold text-[#101828]">Movee Coins</h2>
            <span className="text-[12px] font-semibold text-[#FF7A1A]">{coins}</span>
          </div>
          <button className="text-xs text-[#12B76A] font-medium flex items-center gap-0.5">
            商城
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Reward Cards */}
        <div className="flex gap-2">
          {rewards.map((reward) => (
            <RewardCard 
              key={reward.id}
              type={reward.type}
              name={reward.name}
              coins={reward.coins}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
