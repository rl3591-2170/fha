import { ArrowRight, Target, Users, Shield, Zap, TrendingUp } from "lucide-react"

const logic = [
  { 
    pain: "一个人运动孤独", 
    solution: "AI 节奏画像",
    mechanism: "小队挑战",
    metrics: [
      { label: "周运动频率", value: "↑" },
      { label: "D7 留存", value: "↑" },
    ]
  },
  { 
    pain: "启动门槛高", 
    solution: "低门槛轻任务",
    mechanism: "校园热度地图",
    metrics: [
      { label: "任务完成率", value: "↑" },
      { label: "首次运动率", value: "↑" },
    ]
  },
  { 
    pain: "缺少即时反馈", 
    solution: "XP + 成就系统",
    mechanism: "小队多巴胺反馈",
    metrics: [
      { label: "小队参与度", value: "↑" },
      { label: "断签回流率", value: "↑" },
    ]
  },
]

const columns = [
  { title: "用户痛点", color: "#667085" },
  { title: "我们的机制", color: "#12B76A" },
  { title: "提升的指标", color: "#2F80ED" },
]

export function ProductLogic() {
  return (
    <section className="bg-white border border-[#E4E7EC] rounded-2xl p-5">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-[#101828]">为什么 Movee 能提升运动频率？</h2>
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-3 gap-4 mb-3 pb-3 border-b border-[#E4E7EC]">
        {columns.map((col, i) => (
          <div key={i} className="text-xs font-medium" style={{ color: col.color }}>
            {col.title}
          </div>
        ))}
      </div>

      {/* Table Body */}
      <div className="space-y-3">
        {logic.map((item, index) => (
          <div key={index} className="grid grid-cols-3 gap-4 py-2">
            {/* Pain */}
            <div className="flex items-center gap-2">
              <div className="w-1 h-8 bg-[#E4E7EC] rounded-full" />
              <span className="text-sm text-[#667085]">{item.pain}</span>
            </div>
            
            {/* Solution */}
            <div className="space-y-1">
              <div className="flex items-center gap-1.5">
                <Target className="w-3 h-3 text-[#12B76A]" />
                <span className="text-sm text-[#101828]">{item.solution}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="w-3 h-3 text-[#12B76A]" />
                <span className="text-sm text-[#101828]">{item.mechanism}</span>
              </div>
            </div>
            
            {/* Metrics */}
            <div className="space-y-1">
              {item.metrics.map((metric, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <TrendingUp className="w-3 h-3 text-[#2F80ED]" />
                  <span className="text-sm text-[#101828]">{metric.label}</span>
                  <span className="text-sm font-medium text-[#12B76A]">{metric.value}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-3 border-t border-[#E4E7EC] text-[10px] text-[#98A2B3] text-center">
        数据为产品设计目标，需通过 A/B 测试验证
      </div>
    </section>
  )
}
