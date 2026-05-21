"use client"

import { Award, Coins, ChevronRight, Lock } from "lucide-react"
import { useRef } from "react"

export function MobileAchievements() {
  const badgeScrollRef = useRef<HTMLDivElement>(null)
  const rewardScrollRef = useRef<HTMLDivElement>(null)

  const badges = [
    { 
      name: "第一次出门", 
      icon: "🚪", 
      unlocked: true, 
      color: "#12B76A",
      desc: "完成首次运动",
    },
    { 
      name: "七日不鸽", 
      icon: "🔥", 
      unlocked: true, 
      color: "#FF7A1A",
      desc: "连续运动7天",
    },
    { 
      name: "操场熟人", 
      icon: "🏃", 
      unlocked: true, 
      color: "#2F80ED",
      desc: "操场运动10次",
    },
    { 
      name: "深夜行动", 
      icon: "🌙", 
      unlocked: true, 
      color: "#7B61FF",
      desc: "完成5次夜跑",
    },
    { 
      name: "运动搭子", 
      icon: "🤝", 
      unlocked: false, 
      color: "#98A2B3",
      desc: "邀请3位好友",
    },
    { 
      name: "校园探索者", 
      icon: "🗺️", 
      unlocked: false, 
      color: "#98A2B3",
      desc: "解锁全部场地",
    },
  ]

  const rewards = [
    { 
      name: "校园咖啡券", 
      coins: 200, 
      icon: "☕",
      bgColor: "#FEF3C7",
    },
    { 
      name: "轻食代金券", 
      coins: 150, 
      icon: "🥗",
      bgColor: "#D1FAE5",
    },
    { 
      name: "运动周边", 
      coins: 500, 
      icon: "🎽",
      bgColor: "#DBEAFE",
    },
    { 
      name: "商家优惠", 
      coins: 100, 
      icon: "🏷️",
      bgColor: "#FCE7F3",
    },
  ]

  return (
    <div className="mb-4">
      {/* Badges Section */}
      <div className="bg-white rounded-2xl border border-[#E4E7EC] p-4 mx-4 mb-3">
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#2F80ED]/10 flex items-center justify-center">
              <Award className="w-4 h-4 text-[#2F80ED]" />
            </div>
            <h3 className="text-sm font-semibold text-[#101828]">成就徽章</h3>
            <span className="text-xs text-[#667085] bg-[#F2F4F7] px-1.5 py-0.5 rounded">
              4/12
            </span>
          </div>
          <button className="text-xs text-[#12B76A] font-medium flex items-center gap-0.5">
            全部
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Badge Carousel */}
        <div 
          ref={badgeScrollRef}
          className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {badges.map((badge, i) => (
            <div
              key={i}
              className={`flex-shrink-0 w-20 flex flex-col items-center p-2.5 rounded-xl border transition-all ${
                badge.unlocked 
                  ? 'bg-white border-[#E4E7EC] hover:border-[#12B76A]/30' 
                  : 'bg-[#F9FAFB] border-[#F2F4F7]'
              }`}
            >
              <div className={`relative w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-1.5 ${
                badge.unlocked ? '' : 'opacity-40'
              }`}
                style={{ backgroundColor: badge.unlocked ? `${badge.color}15` : '#F2F4F7' }}
              >
                {badge.icon}
                {!badge.unlocked && (
                  <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-[#98A2B3] rounded-full flex items-center justify-center">
                    <Lock className="w-2.5 h-2.5 text-white" />
                  </div>
                )}
              </div>
              <span className={`text-[10px] font-medium text-center leading-tight ${
                badge.unlocked ? 'text-[#101828]' : 'text-[#98A2B3]'
              }`}>
                {badge.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Movee Coins Section */}
      <div className="bg-white rounded-2xl border border-[#E4E7EC] p-4 mx-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#FF7A1A]/10 flex items-center justify-center">
              <Coins className="w-4 h-4 text-[#FF7A1A]" />
            </div>
            <h3 className="text-sm font-semibold text-[#101828]">Movee Coins</h3>
          </div>
          <div className="flex items-center gap-1 px-2 py-1 bg-[#FFF7ED] rounded-lg">
            <span className="text-sm font-semibold text-[#FF7A1A]">320</span>
            <span className="text-[10px] text-[#667085]">可用</span>
          </div>
        </div>

        <p className="text-xs text-[#667085] mb-3">
          可兑换校园周边和商家优惠
        </p>

        {/* Rewards Carousel */}
        <div 
          ref={rewardScrollRef}
          className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {rewards.map((reward, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-[120px] p-3 rounded-xl border border-[#E4E7EC] bg-white hover:border-[#FF7A1A]/30 transition-colors"
            >
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center text-xl mb-2"
                style={{ backgroundColor: reward.bgColor }}
              >
                {reward.icon}
              </div>
              <p className="text-xs font-medium text-[#101828] mb-1">{reward.name}</p>
              <div className="flex items-center gap-1">
                <Coins className="w-3 h-3 text-[#FF7A1A]" />
                <span className="text-xs font-medium text-[#FF7A1A]">{reward.coins}</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <button className="w-full mt-3 py-2 text-sm font-medium text-[#FF7A1A] border border-[#FF7A1A] rounded-xl hover:bg-[#FFF7ED] transition-colors">
          去商城兑换更多好物
        </button>
      </div>
    </div>
  )
}
