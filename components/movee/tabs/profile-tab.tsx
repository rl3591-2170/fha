"use client"

import { useState, useRef, useCallback } from "react"
import { ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Check, Zap, Sparkles, Award, Heart } from "lucide-react"
import { MoveeAvatar, type RhythmProfileType } from "../movee-avatar"
import { Toast } from "../ui/toast"
import { BadgeSheet } from "../ui/badge-sheet"

interface ProfileTabProps {
  xp: number
  coins: number
  onCoinsChange?: (delta: number) => void
}

// Bean type info
const beanInfo: Record<RhythmProfileType, { name: string; color: string; bg: string; personality: string }> = {
  guangguang: { name: "逛逛人", color: "#12B76A", bg: "#E6F9EF", personality: "社交驱动，喜欢和朋友一起运动" },
  yeye: { name: "夜夜人", color: "#7B61FF", bg: "#F0ECFD", personality: "夜间活跃，享受安静的夜跑时光" },
  wenwen: { name: "稳稳人", color: "#2F80ED", bg: "#E8F4FD", personality: "低压力，重恢复，慢慢来也很好" },
  chongchong: { name: "冲冲人", color: "#FF7A1A", bg: "#FEF3E7", personality: "目标导向，热爱挑战和突破" },
}

// User's current Bean type
const currentBeanType: RhythmProfileType = "guangguang"
const currentBean = beanInfo[currentBeanType]

const badges = [
  { 
    id: "first", 
    name: "初次探索", 
    unlocked: true, 
    color: "#12B76A",
    beanType: "guangguang" as RhythmProfileType,
    requirement: "完成第一次运动任务",
    progress: { current: 1, total: 1 },
    description: "每一次开始都值得被记住。你迈出了第一步，运动栖息地会陪你走下去。"
  },
  { 
    id: "seven", 
    name: "七日火焰", 
    unlocked: true, 
    color: "#FF7A1A",
    beanType: "chongchong" as RhythmProfileType,
    requirement: "连续活跃 7 天解锁",
    progress: { current: 7, total: 7 },
    description: "连续七天，你证明了坚持并不难。生命力火焰持续燃烧。"
  },
  { 
    id: "track", 
    name: "操场守护者", 
    unlocked: true, 
    color: "#2F80ED",
    beanType: "wenwen" as RhythmProfileType,
    requirement: "在操场完成 10 次运动",
    progress: { current: 10, total: 10 },
    description: "操场已经认识你了。每一圈都是对自己的投资。"
  },
  { 
    id: "night", 
    name: "夜行者", 
    unlocked: true, 
    color: "#7B61FF",
    beanType: "yeye" as RhythmProfileType,
    requirement: "完成 5 次夜跑",
    progress: { current: 5, total: 5 },
    description: "夜跑达人，你享受夜晚的宁静和自由。夜夜人的荣耀。"
  },
  { 
    id: "buddy", 
    name: "同类召唤", 
    unlocked: false, 
    color: "#98A2B3",
    beanType: "guangguang" as RhythmProfileType,
    requirement: "邀请 3 位好友一起运动",
    progress: { current: 2, total: 3 },
    description: "和同类 Bean 一起运动，让坚持变得更容易。"
  },
  { 
    id: "explorer", 
    name: "栖息地探索者", 
    unlocked: false, 
    color: "#98A2B3",
    beanType: "guangguang" as RhythmProfileType,
    requirement: "在校园 5 个不同地点运动",
    progress: { current: 3, total: 5 },
    description: "探索栖息地的每一个角落，发现运动的乐趣。"
  },
]

const shopItems = [
  { id: "coffee", name: "校园咖啡券", price: 200, color: "#8B4513", desc: "可在校内咖啡厅使用", beanRecommend: "wenwen" as RhythmProfileType },
  { id: "food", name: "轻食代金券", price: 150, color: "#12B76A", desc: "可在合作餐厅使用", beanRecommend: "guangguang" as RhythmProfileType },
  { id: "merch", name: "Bean 周边", price: 500, color: "#2F80ED", desc: "Motion Bean 定制周边", beanRecommend: "chongchong" as RhythmProfileType },
  { id: "coupon", name: "商家优惠", price: 100, color: "#FF7A1A", desc: "校园周边商家优惠", beanRecommend: "yeye" as RhythmProfileType },
]

export function ProfileTab({ xp, coins, onCoinsChange }: ProfileTabProps) {
  const [redeemedItems, setRedeemedItems] = useState<string[]>([])
  const [currentCoins, setCurrentCoins] = useState(coins)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState("")
  const [logicExpanded, setLogicExpanded] = useState(false)
  const [selectedBadge, setSelectedBadge] = useState<typeof badges[0] | null>(null)
  const badgeScrollRef = useRef<HTMLDivElement>(null)
  const shopScrollRef = useRef<HTMLDivElement>(null)

  const handleRedeem = (item: typeof shopItems[0]) => {
    if (redeemedItems.includes(item.id)) return
    if (currentCoins < item.price) {
      setToastMessage("能量不足，继续运动获取更多")
      setShowToast(true)
      return
    }
    
    setRedeemedItems(prev => [...prev, item.id])
    setCurrentCoins(prev => prev - item.price)
    onCoinsChange?.(-item.price)
    setToastMessage("兑换成功，奖励已加入卡包")
    setShowToast(true)
  }

  const scrollBadges = (direction: "left" | "right") => {
    if (badgeScrollRef.current) {
      badgeScrollRef.current.scrollBy({
        left: direction === "left" ? -120 : 120,
        behavior: "smooth"
      })
    }
  }

  const scrollShop = (direction: "left" | "right") => {
    if (shopScrollRef.current) {
      shopScrollRef.current.scrollBy({
        left: direction === "left" ? -160 : 160,
        behavior: "smooth"
      })
    }
  }

  const hideToast = useCallback(() => {
    setShowToast(false)
  }, [])

  return (
    <div className="pb-4 relative">
      {/* Toast */}
      <Toast message={toastMessage} visible={showToast} onHide={hideToast} />

      {/* Badge Sheet */}
      <BadgeSheet badge={selectedBadge} onClose={() => setSelectedBadge(null)} />

      {/* Bean Profile Card - Large Bean centered */}
      <section className="px-4 pt-4">
        <div 
          className="rounded-3xl p-5 relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${currentBean.bg} 0%, ${currentBean.color}15 100%)`,
            boxShadow: `0 8px 32px ${currentBean.color}15`
          }}
        >
          {/* Background glow */}
          <div 
            className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-20 animate-habitat-glow"
            style={{ backgroundColor: currentBean.color }}
          />
          
          <div className="relative z-10 flex items-start gap-4">
            {/* Large Bean Avatar with breathing animation */}
            <div className="flex-shrink-0 animate-bean-breathe">
              <div 
                className="w-24 h-24 rounded-2xl flex items-center justify-center"
                style={{ 
                  backgroundColor: `${currentBean.color}20`,
                  boxShadow: `0 8px 24px ${currentBean.color}25`
                }}
              >
                <MoveeAvatar variant={currentBeanType} size="xl" className="scale-150" />
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1 pt-1">
              <h2 className="text-[20px] font-bold text-foreground">小鹿同学</h2>
              <div className="flex items-center gap-2 mt-1.5">
                <span 
                  className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
                  style={{ backgroundColor: currentBean.color, color: 'white' }}
                >
                  {currentBean.name}
                </span>
                <span className="text-[11px] font-semibold text-accent flex items-center gap-0.5">
                  <Zap className="w-3 h-3" />
                  Lv.8
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground mt-2">
                &ldquo;{currentBean.personality}&rdquo;
              </p>
            </div>
          </div>
          
          {/* Stats Grid */}
          <div className="relative z-10 grid grid-cols-3 gap-3 mt-5 pt-4 border-t" style={{ borderColor: `${currentBean.color}20` }}>
            <div className="text-center">
              <p className="text-[22px] font-bold text-foreground">4</p>
              <p className="text-[10px] text-muted-foreground">动能积累</p>
            </div>
            <div className="text-center">
              <p className="text-[22px] font-bold text-accent">6</p>
              <p className="text-[10px] text-muted-foreground">生命力火焰</p>
            </div>
            <div className="text-center">
              <p className="text-[22px] font-bold" style={{ color: currentBean.color }}>{xp.toLocaleString()}</p>
              <p className="text-[10px] text-muted-foreground">总能量</p>
            </div>
          </div>
        </div>
      </section>

      {/* Achievement Badges with Bean elements */}
      <section className="mt-6">
        <div className="flex items-center justify-between px-4 mb-3">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-accent" />
            <h3 className="text-[15px] font-semibold text-foreground">成就勋章</h3>
          </div>
          <div className="flex gap-1">
            <button onClick={() => scrollBadges("left")} className="p-1.5 rounded-full bg-secondary active:bg-muted transition-colors">
              <ChevronLeft className="w-4 h-4 text-muted-foreground" />
            </button>
            <button onClick={() => scrollBadges("right")} className="p-1.5 rounded-full bg-secondary active:bg-muted transition-colors">
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </div>

        <div 
          ref={badgeScrollRef}
          className="flex gap-3 overflow-x-auto scrollbar-hide px-4"
        >
          {badges.map((badge) => {
            const badgeBean = beanInfo[badge.beanType]
            return (
              <button
                key={badge.id}
                onClick={() => setSelectedBadge(badge)}
                className={`
                  flex-shrink-0 w-[100px] rounded-2xl p-3 text-center transition-all active:scale-95
                  ${badge.unlocked 
                    ? "habitat-card hover:shadow-lg" 
                    : "bg-secondary border border-dashed border-muted"
                  }
                `}
              >
                {/* Badge with Bean character */}
                <div 
                  className={`
                    w-14 h-14 rounded-xl mx-auto mb-2 flex items-center justify-center relative
                    ${badge.unlocked ? "" : "opacity-40"}
                  `}
                  style={{ backgroundColor: badge.unlocked ? `${badge.color}15` : undefined }}
                >
                  <MoveeAvatar variant={badge.beanType} size="md" />
                  {badge.unlocked && (
                    <span 
                      className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: badge.color }}
                    >
                      <Check className="w-2.5 h-2.5 text-white" />
                    </span>
                  )}
                </div>
                <p className={`text-[10px] font-medium ${badge.unlocked ? "text-foreground" : "text-muted-foreground"}`}>
                  {badge.name}
                </p>
                {badge.unlocked && (
                  <p className="text-[8px] mt-0.5" style={{ color: badgeBean.color }}>
                    {badgeBean.name}
                  </p>
                )}
              </button>
            )
          })}
        </div>
      </section>

      {/* Habitat Shop - "栖息地商店" */}
      <section className="mt-6">
        <div className="flex items-center justify-between px-4 mb-3">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <h3 className="text-[15px] font-semibold text-foreground">栖息地商店</h3>
            </div>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              当前能量: <span className="font-semibold text-accent">{currentCoins}</span>
            </p>
          </div>
          <div className="flex gap-1">
            <button onClick={() => scrollShop("left")} className="p-1.5 rounded-full bg-secondary active:bg-muted transition-colors">
              <ChevronLeft className="w-4 h-4 text-muted-foreground" />
            </button>
            <button onClick={() => scrollShop("right")} className="p-1.5 rounded-full bg-secondary active:bg-muted transition-colors">
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </div>

        <div 
          ref={shopScrollRef}
          className="flex gap-3 overflow-x-auto scrollbar-hide px-4"
        >
          {shopItems.map((item) => {
            const isRedeemed = redeemedItems.includes(item.id)
            const canAfford = currentCoins >= item.price
            const recommendBean = beanInfo[item.beanRecommend]
            return (
              <div
                key={item.id}
                className="flex-shrink-0 w-[150px] habitat-card p-4"
              >
                {/* Item Icon with Bean recommendation */}
                <div 
                  className="w-full h-16 rounded-xl mb-3 flex items-center justify-center relative"
                  style={{ backgroundColor: `${item.color}10` }}
                >
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <rect x="6" y="8" width="20" height="16" rx="3" fill={`${item.color}30`} stroke={item.color} strokeWidth="1.5" />
                    <circle cx="16" cy="16" r="4" fill={item.color} opacity="0.5" />
                  </svg>
                  {/* Bean recommend badge */}
                  <span 
                    className="absolute -top-1 -right-1 w-5 h-5 rounded-full border border-white overflow-hidden"
                    style={{ backgroundColor: recommendBean.bg }}
                  >
                    <MoveeAvatar variant={item.beanRecommend} size="xs" />
                  </span>
                </div>
                <p className="text-[12px] font-medium text-foreground mb-0.5">{item.name}</p>
                <p className="text-[10px] text-muted-foreground mb-2">{item.desc}</p>
                <p className="text-[11px] text-accent font-semibold mb-2">{item.price} 能量</p>
                <button
                  onClick={() => handleRedeem(item)}
                  disabled={isRedeemed}
                  className={`
                    w-full py-1.5 rounded-xl text-[11px] font-medium transition-all
                    ${isRedeemed 
                      ? "bg-secondary text-muted-foreground" 
                      : canAfford 
                        ? "bg-primary text-primary-foreground active:scale-95" 
                        : "bg-secondary text-muted-foreground"
                    }
                  `}
                >
                  {isRedeemed ? (
                    <span className="flex items-center justify-center gap-1">
                      <Check className="w-3 h-3" />
                      已兑换
                    </span>
                  ) : (
                    "兑换"
                  )}
                </button>
              </div>
            )
          })}
        </div>
      </section>

      {/* Habitat Philosophy Card - "栖息地宣言" */}
      <section className="px-4 mt-6">
        <div className="habitat-card overflow-hidden">
          <button
            onClick={() => setLogicExpanded(!logicExpanded)}
            className="w-full p-4 flex items-center justify-between active:bg-secondary/50 transition-colors"
          >
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-social" />
              <span className="text-[14px] font-semibold text-foreground">
                栖息地宣言
              </span>
            </div>
            {logicExpanded ? (
              <ChevronUp className="w-5 h-5 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-5 h-5 text-muted-foreground" />
            )}
          </button>

          {logicExpanded && (
            <div className="px-4 pb-5 border-t border-border pt-4 animate-in slide-in-from-top-2 duration-200">
              {/* Bean Representatives */}
              <div className="flex justify-center gap-2 mb-4">
                {(['guangguang', 'chongchong', 'wenwen', 'yeye'] as RhythmProfileType[]).map((bean) => (
                  <div 
                    key={bean}
                    className="w-10 h-10 rounded-xl flex items-center justify-center animate-bean-float"
                    style={{ 
                      backgroundColor: beanInfo[bean].bg,
                      animationDelay: `${(['guangguang', 'chongchong', 'wenwen', 'yeye'].indexOf(bean)) * 0.3}s`
                    }}
                  >
                    <MoveeAvatar variant={bean} size="sm" />
                  </div>
                ))}
              </div>

              <p className="text-[13px] text-muted-foreground leading-relaxed mb-4 text-center">
                很多大学生不是不知道运动重要，而是很难在疲惫、孤独和高压力生活里重新开始。
              </p>
              <p className="text-[13px] text-muted-foreground leading-relaxed mb-4">
                运动栖息地用 <span className="text-primary font-medium">Motion Bean</span>、
                <span className="text-primary font-medium">轻享时刻</span>、
                <span className="text-primary font-medium">部落陪伴</span>、
                <span className="text-primary font-medium">栖息地脉动</span> 和 
                <span className="text-primary font-medium">成就勋章</span>，
                把运动从一种自律要求，变成一种更容易被开始的校园日常。
              </p>
              
              <div 
                className="rounded-2xl p-4 mt-4"
                style={{
                  background: `linear-gradient(135deg, ${currentBean.bg} 0%, ${currentBean.color}20 100%)`
                }}
              >
                <p className="text-[14px] font-semibold text-center" style={{ color: currentBean.color }}>
                  运动栖息地不是让你更卷，
                </p>
                <p className="text-[14px] font-semibold text-center" style={{ color: currentBean.color }}>
                  而是让你更容易回来。
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
