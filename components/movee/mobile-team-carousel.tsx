"use client"

import { Users, ChevronRight, Zap } from "lucide-react"
import { useRef } from "react"

export function MobileTeamCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const teams = [
    {
      name: "早八不鸽队",
      emoji: "☀️",
      members: 32,
      maxMembers: 50,
      weeklyXP: 12340,
      progress: 68,
      color: "#FF7A1A",
      bgColor: "#FFF7ED",
    },
    {
      name: "夜跑补能站",
      emoji: "🌙",
      members: 28,
      maxMembers: 50,
      weeklyXP: 9870,
      progress: 56,
      color: "#7B61FF",
      bgColor: "#F5F3FF",
    },
    {
      name: "宿舍楼下走走队",
      emoji: "🚶",
      members: 45,
      maxMembers: 50,
      weeklyXP: 15660,
      progress: 78,
      color: "#12B76A",
      bgColor: "#F0FDF4",
    },
    {
      name: "图书馆散步党",
      emoji: "📚",
      members: 22,
      maxMembers: 40,
      weeklyXP: 6280,
      progress: 42,
      color: "#2F80ED",
      bgColor: "#EFF6FF",
    },
  ]

  return (
    <div className="mb-4">
      {/* Header */}
      <div className="flex items-center justify-between px-4 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#7B61FF]/10 flex items-center justify-center">
            <Users className="w-4 h-4 text-[#7B61FF]" />
          </div>
          <h3 className="text-sm font-semibold text-[#101828]">热门小队挑战</h3>
        </div>
        <button className="text-xs text-[#12B76A] font-medium flex items-center gap-0.5">
          查看更多
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Carousel */}
      <div 
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto px-4 pb-2 scrollbar-hide snap-x snap-mandatory"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {teams.map((team, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-[260px] bg-white rounded-2xl border border-[#E4E7EC] p-4 snap-start"
          >
            {/* Team Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div 
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                  style={{ backgroundColor: team.bgColor }}
                >
                  {team.emoji}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#101828]">{team.name}</h4>
                  <p className="text-xs text-[#667085]">{team.members}/{team.maxMembers} 人</p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-1 px-2 py-1 bg-[#F9FAFB] rounded-md">
                <Zap className="w-3 h-3 text-[#FF7A1A]" />
                <span className="text-xs font-medium text-[#101828]">
                  {team.weeklyXP.toLocaleString()} XP
                </span>
              </div>
              <span className="text-xs text-[#667085]">本周累计</span>
            </div>

            {/* Progress */}
            <div className="mb-3">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-[#667085]">目标进度</span>
                <span className="font-medium" style={{ color: team.color }}>{team.progress}%</span>
              </div>
              <div className="h-2 bg-[#F2F4F7] rounded-full overflow-hidden">
                <div 
                  className="h-full rounded-full transition-all duration-500"
                  style={{ 
                    width: `${team.progress}%`,
                    backgroundColor: team.color,
                  }}
                />
              </div>
            </div>

            {/* Join Button */}
            <button 
              className="w-full py-2 text-sm font-medium rounded-lg border transition-colors"
              style={{ 
                borderColor: team.color,
                color: team.color,
              }}
            >
              加入挑战
            </button>
          </div>
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="flex justify-center gap-1.5 mt-2">
        {teams.map((_, i) => (
          <div
            key={i}
            className={`w-1.5 h-1.5 rounded-full ${i === 0 ? 'bg-[#12B76A]' : 'bg-[#E4E7EC]'}`}
          />
        ))}
      </div>
    </div>
  )
}
