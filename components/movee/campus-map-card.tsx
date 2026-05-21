"use client"

import { ChevronRight, Users } from "lucide-react"
import { MoveeAvatar, avatarVariants } from "./movee-avatar"

const hotspots = [
  { name: "操场", heat: 86, x: 55, y: 40 },
  { name: "图书馆", heat: 64, x: 30, y: 25 },
  { name: "宿舍区", heat: 52, x: 75, y: 65 },
  { name: "健身房", heat: 71, x: 40, y: 70 },
]

export function CampusMapCard() {
  return (
    <section className="px-4 py-4">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-base">🗺️</span>
          <h2 className="text-[15px] font-semibold text-[#101828]">校园热度地图</h2>
        </div>
        <button className="text-xs text-[#12B76A] font-medium flex items-center gap-0.5">
          查看大图
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Map Card */}
      <div className="bg-white rounded-2xl border border-[#E4E7EC] overflow-hidden">
        {/* Mini Map */}
        <div className="relative h-[140px] bg-gradient-to-br from-[#ECFDF3] via-[#F2F4F0] to-[#EFF8FF]">
          {/* Simplified Campus Layout */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
            {/* Paths */}
            <path d="M20 50 L80 50" stroke="#D0D5DD" strokeWidth="1" strokeDasharray="2 2" fill="none"/>
            <path d="M50 20 L50 80" stroke="#D0D5DD" strokeWidth="1" strokeDasharray="2 2" fill="none"/>
            
            {/* Buildings */}
            <rect x="25" y="18" width="14" height="14" rx="2" fill="#E4E7EC"/>
            <rect x="50" y="32" width="16" height="20" rx="2" fill="#E4E7EC"/>
            <rect x="70" y="58" width="12" height="16" rx="2" fill="#E4E7EC"/>
            <rect x="34" y="62" width="14" height="14" rx="2" fill="#E4E7EC"/>
          </svg>

          {/* Hotspots */}
          {hotspots.map((spot, i) => (
            <div
              key={i}
              className="absolute transform -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
            >
              {/* Pulse Ring */}
              <div 
                className="absolute inset-0 rounded-full animate-ping opacity-30"
                style={{ 
                  backgroundColor: spot.heat > 70 ? "#12B76A" : "#2F80ED",
                  width: 24,
                  height: 24,
                  marginLeft: -12,
                  marginTop: -12,
                }}
              />
              {/* Dot */}
              <div 
                className="relative w-4 h-4 rounded-full border-2 border-white shadow-sm flex items-center justify-center"
                style={{ 
                  backgroundColor: spot.heat > 70 ? "#12B76A" : "#2F80ED",
                }}
              />
              {/* Label */}
              <div className="absolute top-5 left-1/2 -translate-x-1/2 whitespace-nowrap">
                <span className="text-[10px] font-medium text-[#344054] bg-white/80 px-1.5 py-0.5 rounded">
                  {spot.name} {spot.heat}%
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Info */}
        <div className="p-3 border-t border-[#E4E7EC]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="border-2 border-white rounded-full">
                    <MoveeAvatar variant={avatarVariants[i]} size="xs" />
                  </div>
                ))}
                <div className="w-6 h-6 rounded-full border-2 border-white bg-[#F2F4F0] flex items-center justify-center">
                  <span className="text-[9px] font-medium text-[#667085]">+9</span>
                </div>
              </div>
              <span className="text-[12px] text-[#667085]">附近 12 位同学</span>
            </div>

            <button className="px-3 py-1.5 bg-[#12B76A] text-white text-[11px] font-medium rounded-full flex items-center gap-1">
              <Users className="w-3.5 h-3.5" />
              找个搭子
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
