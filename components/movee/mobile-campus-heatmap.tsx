"use client"

import { MapPin, Users } from "lucide-react"

export function MobileCampusHeatmap() {
  const locations = [
    { name: "操场", heat: 86, x: 55, y: 35, color: "#12B76A" },
    { name: "图书馆外圈", heat: 64, x: 25, y: 25, color: "#2F80ED" },
    { name: "宿舍区小路", heat: 52, x: 75, y: 70, color: "#7B61FF" },
    { name: "健身房", heat: 71, x: 40, y: 65, color: "#FF7A1A" },
  ]

  return (
    <div className="bg-white rounded-2xl border border-[#E4E7EC] p-4 mb-4 mx-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#12B76A]/10 flex items-center justify-center">
            <MapPin className="w-4 h-4 text-[#12B76A]" />
          </div>
          <h3 className="text-sm font-semibold text-[#101828]">校园热度地图</h3>
        </div>
        <button className="text-xs text-[#12B76A] font-medium">查看大图</button>
      </div>

      {/* Mini Map */}
      <div className="relative h-36 bg-gradient-to-br from-[#F0FDF4] via-[#FAFBF7] to-[#EEF4FF] rounded-xl overflow-hidden mb-3">
        {/* Abstract campus paths */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Main paths */}
          <path d="M10 50 Q 30 40 50 50 T 90 50" stroke="#E4E7EC" strokeWidth="1.5" fill="none" />
          <path d="M50 10 Q 45 30 50 50 T 55 90" stroke="#E4E7EC" strokeWidth="1.5" fill="none" />
          <path d="M20 80 Q 40 60 60 70 T 85 30" stroke="#E4E7EC" strokeWidth="1" fill="none" opacity="0.6" />
          
          {/* Building outlines */}
          <rect x="20" y="18" width="15" height="12" rx="2" fill="#E4E7EC" opacity="0.5" />
          <rect x="48" y="28" width="18" height="14" rx="2" fill="#E4E7EC" opacity="0.5" />
          <rect x="35" y="58" width="14" height="12" rx="2" fill="#E4E7EC" opacity="0.5" />
          <rect x="68" y="62" width="16" height="14" rx="2" fill="#E4E7EC" opacity="0.5" />
        </svg>

        {/* Heat spots */}
        {locations.map((loc, i) => (
          <div
            key={i}
            className="absolute transform -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
          >
            {/* Pulse animation */}
            <div 
              className="absolute inset-0 rounded-full animate-ping opacity-30"
              style={{ 
                backgroundColor: loc.color,
                width: `${20 + loc.heat / 5}px`,
                height: `${20 + loc.heat / 5}px`,
                marginLeft: `-${(20 + loc.heat / 5) / 2 - 8}px`,
                marginTop: `-${(20 + loc.heat / 5) / 2 - 8}px`,
              }}
            />
            {/* Core dot */}
            <div 
              className="relative w-4 h-4 rounded-full border-2 border-white shadow-sm flex items-center justify-center"
              style={{ backgroundColor: loc.color }}
            >
              <span className="text-[6px] font-bold text-white">{loc.heat}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Location List */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        {locations.map((loc, i) => (
          <div key={i} className="flex items-center gap-2 text-xs">
            <div 
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: loc.color }}
            />
            <span className="text-[#667085] truncate">{loc.name}</span>
            <span className="text-[#101828] font-medium ml-auto">{loc.heat}%</span>
          </div>
        ))}
      </div>

      {/* Nearby Activity */}
      <div className="flex items-center gap-2 py-2.5 px-3 bg-[#F9FAFB] rounded-lg mb-3">
        <div className="flex -space-x-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-6 h-6 rounded-full border-2 border-white bg-gradient-to-br from-[#12B76A] to-[#2F80ED] flex items-center justify-center"
            >
              <span className="text-[8px] text-white font-medium">
                {["鹿", "爽", "毛"][i]}
              </span>
            </div>
          ))}
          <div className="w-6 h-6 rounded-full border-2 border-white bg-[#E4E7EC] flex items-center justify-center">
            <span className="text-[8px] text-[#667085] font-medium">+9</span>
          </div>
        </div>
        <span className="text-xs text-[#667085]">
          附近有<span className="text-[#12B76A] font-medium">12</span>位同学正在散步 / 夜跑 / 拉伸
        </span>
      </div>

      {/* CTA Button */}
      <button className="w-full py-2.5 bg-[#12B76A] text-white text-sm font-medium rounded-xl hover:bg-[#0E9F5A] transition-colors flex items-center justify-center gap-2">
        <Users className="w-4 h-4" />
        找个运动搭子
      </button>
    </div>
  )
}
