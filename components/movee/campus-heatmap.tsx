import { ChevronRight } from "lucide-react"

const locations = [
  { name: "操场", heat: 86, color: "#12B76A" },
  { name: "图书馆外圈", heat: 64, color: "#FF7A1A" },
  { name: "宿舍区小路", heat: 52, color: "#2F80ED" },
  { name: "健身房", heat: 71, color: "#7B61FF" },
]

const nearbyUsers = [
  { id: 1, color: "#12B76A" },
  { id: 2, color: "#FF7A1A" },
  { id: 3, color: "#2F80ED" },
  { id: 4, color: "#7B61FF" },
  { id: 5, color: "#F79009" },
]

export function CampusHeatmap() {
  return (
    <section className="bg-white border border-[#E4E7EC] rounded-2xl p-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-[#101828]">校园热度地图</h3>
        <button className="flex items-center gap-1 text-xs text-[#12B76A] hover:underline">
          查看大图
          <ChevronRight className="w-3 h-3" />
        </button>
      </div>
      <p className="text-xs text-[#667085] mb-3">看看同学们都在哪里运动</p>

      {/* Circular Heatmap */}
      <div className="relative h-32 bg-[#F9FAFB] rounded-xl mb-4 overflow-hidden">
        <svg viewBox="0 0 200 120" className="w-full h-full">
          {/* 背景网格 */}
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E4E7EC" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="200" height="120" fill="url(#grid)"/>
          
          {/* 操场 - 中心圆 */}
          <circle cx="100" cy="60" r="35" fill="#12B76A" opacity="0.15" stroke="#12B76A" strokeWidth="2" strokeDasharray="4 2"/>
          <text x="100" y="55" textAnchor="middle" className="text-[8px] font-medium" fill="#12B76A">操场</text>
          <text x="100" y="68" textAnchor="middle" className="text-[10px] font-bold" fill="#12B76A">热度 86%</text>
          
          {/* 图书馆 - 右上 */}
          <rect x="145" y="15" width="45" height="30" rx="4" fill="#FF7A1A" opacity="0.12" stroke="#FF7A1A" strokeWidth="1"/>
          <text x="167" y="28" textAnchor="middle" className="text-[7px]" fill="#667085">图书馆外圈</text>
          <text x="167" y="38" textAnchor="middle" className="text-[8px] font-medium" fill="#FF7A1A">热度 64%</text>
          
          {/* 宿舍区 - 左下 */}
          <rect x="10" y="75" width="50" height="35" rx="4" fill="#2F80ED" opacity="0.12" stroke="#2F80ED" strokeWidth="1"/>
          <text x="35" y="90" textAnchor="middle" className="text-[7px]" fill="#667085">宿舍区小路</text>
          <text x="35" y="102" textAnchor="middle" className="text-[8px] font-medium" fill="#2F80ED">热度 52%</text>
          
          {/* 健身房 - 右下 */}
          <rect x="150" y="80" width="40" height="28" rx="4" fill="#7B61FF" opacity="0.12" stroke="#7B61FF" strokeWidth="1"/>
          <text x="170" y="92" textAnchor="middle" className="text-[7px]" fill="#667085">健身房</text>
          <text x="170" y="103" textAnchor="middle" className="text-[8px] font-medium" fill="#7B61FF">热度 71%</text>
        </svg>
      </div>

      {/* Nearby Users */}
      <div className="flex items-center justify-between p-3 bg-[#F9FAFB] rounded-xl mb-3">
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            {nearbyUsers.map((user) => (
              <div 
                key={user.id}
                className="w-7 h-7 rounded-full border-2 border-white flex items-center justify-center text-white text-[10px] font-medium"
                style={{ backgroundColor: user.color }}
              >
                {String.fromCharCode(64 + user.id)}
              </div>
            ))}
            <div className="w-7 h-7 rounded-full border-2 border-white bg-[#E4E7EC] flex items-center justify-center text-[10px] text-[#667085] font-medium">
              +7
            </div>
          </div>
          <span className="text-xs text-[#667085]">附近有 12 位同学正在运动</span>
        </div>
      </div>

      <button className="w-full py-2.5 text-sm text-white font-medium bg-[#12B76A] hover:bg-[#0E9F5A] rounded-xl transition-colors">
        找个运动搭子
      </button>
    </section>
  )
}
