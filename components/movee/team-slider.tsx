"use client"

import { ChevronRight, Users, Zap } from "lucide-react"
import { MoveeAvatar } from "./movee-avatar"

const teams = [
  {
    id: "1",
    name: "早八不鸽队",
    icon: "team-sunrise" as const,
    members: 32,
    maxMembers: 50,
    weekXP: 12340,
    progress: 68,
    color: "#FF7A1A",
  },
  {
    id: "2",
    name: "夜跑补能站",
    icon: "team-night" as const,
    members: 28,
    maxMembers: 50,
    weekXP: 9870,
    progress: 56,
    color: "#7B61FF",
  },
  {
    id: "3",
    name: "宿舍楼下走走队",
    icon: "team-walk" as const,
    members: 45,
    maxMembers: 50,
    weekXP: 15660,
    progress: 78,
    color: "#12B76A",
  },
]

export function TeamSlider() {
  return (
    <section className="py-4">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-3 px-4">
        <div className="flex items-center gap-2">
          <span className="text-base">👥</span>
          <h2 className="text-[15px] font-semibold text-[#101828]">热门小队</h2>
        </div>
        <button className="text-xs text-[#12B76A] font-medium flex items-center gap-0.5">
          查看更多
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Horizontal Scroll */}
      <div 
        className="flex gap-3 overflow-x-auto pb-2 px-4 snap-x snap-mandatory"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {teams.map((team) => (
          <div
            key={team.id}
            className="flex-shrink-0 w-[200px] snap-start bg-white rounded-2xl border border-[#E4E7EC] p-4"
          >
            {/* Header */}
            <div className="flex items-center gap-2 mb-3">
              <MoveeAvatar variant={team.icon} size="md" />
              <div className="flex-1 min-w-0">
                <h3 className="text-[13px] font-semibold text-[#101828] truncate">
                  {team.name}
                </h3>
                <p className="text-[11px] text-[#667085] flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  {team.members}/{team.maxMembers} 人
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="mb-3">
              <div className="flex items-center justify-between text-[11px] mb-1">
                <span className="text-[#667085]">本周 XP</span>
                <span className="font-semibold text-[#101828] flex items-center gap-0.5">
                  <Zap className="w-3 h-3 text-[#12B76A]" />
                  {team.weekXP.toLocaleString()}
                </span>
              </div>
              <div className="h-1.5 bg-[#E4E7EC] rounded-full overflow-hidden">
                <div 
                  className="h-full rounded-full transition-all duration-500"
                  style={{ 
                    width: `${team.progress}%`,
                    backgroundColor: team.color 
                  }}
                />
              </div>
              <p className="text-[10px] text-[#667085] mt-1 text-right">
                目标进度 {team.progress}%
              </p>
            </div>

            {/* Action */}
            <button className="w-full py-2 text-[12px] font-medium text-[#12B76A] bg-[#ECFDF3] rounded-full hover:bg-[#D1FADF] transition-colors">
              加入小队
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}
