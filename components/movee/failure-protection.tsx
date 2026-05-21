import { Shield, Heart, Battery, ChevronRight } from "lucide-react"

const mechanisms = [
  {
    icon: Shield,
    iconColor: "#12B76A",
    iconBg: "#ECFDF3",
    title: "缓冲保护",
    desc: "每周 1 次断签不清零，帮你重新开始的机会",
    status: "剩余 1 次",
    statusColor: "#12B76A",
  },
  {
    icon: Heart,
    iconColor: "#F04438",
    iconBg: "#FEF3F2",
    title: "好友救援",
    desc: "朋友可以送你复活卡，拉你回来继续前进",
    status: "2 张可用",
    statusColor: "#F04438",
  },
  {
    icon: Battery,
    iconColor: "#2F80ED",
    iconBg: "#EFF8FF",
    title: "低能量模式",
    desc: "状态低迷时自动推荐轻松任务，减轻压力",
    status: "已开启",
    statusColor: "#2F80ED",
  },
]

export function FailureProtection() {
  return (
    <section className="mx-4 bg-white border border-[#E4E7EC] rounded-2xl p-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-base">🛡️</span>
          <h2 className="text-[15px] font-semibold text-[#101828]">失败保护机制</h2>
        </div>
        <button className="flex items-center gap-0.5 text-xs text-[#12B76A] font-medium">
          了解更多
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <p className="text-[12px] text-[#667085] mb-3">断签不是失败，回来才是失望</p>

      <div className="space-y-2">
        {mechanisms.map((item, index) => {
          const Icon = item.icon
          return (
            <div 
              key={index} 
              className="flex items-center gap-3 p-3 bg-[#F9FAFB] rounded-xl"
            >
              <div 
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: item.iconBg }}
              >
                <Icon className="w-4.5 h-4.5" style={{ color: item.iconColor }} />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-[13px] font-medium text-[#101828]">{item.title}</span>
                <p className="text-[11px] text-[#667085]">{item.desc}</p>
              </div>
              <span 
                className="text-[11px] font-medium flex-shrink-0"
                style={{ color: item.statusColor }}
              >
                {item.status}
              </span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
