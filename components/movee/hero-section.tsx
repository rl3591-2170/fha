import { Activity, Flame, Trophy, Zap, Calendar, ChevronRight } from "lucide-react"

interface HeroSectionProps {
  totalXP: number
}

// 简单的活动柱状图
function ActivityChart() {
  const data = [40, 65, 30, 80, 45, 90, 60]
  const days = ["一", "二", "三", "四", "五", "六", "日"]
  
  return (
    <div className="flex items-end gap-1 h-16">
      {data.map((value, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1">
          <div 
            className="w-full max-w-[14px] rounded-full bg-[#12B76A]/20"
            style={{ height: `${value}%` }}
          >
            <div 
              className="w-full rounded-full bg-[#12B76A]"
              style={{ height: `${Math.min(value, 70)}%` }}
            />
          </div>
          <span className="text-[8px] text-[#667085]">{days[i]}</span>
        </div>
      ))}
    </div>
  )
}

export function HeroSection({ totalXP }: HeroSectionProps) {
  return (
    <section className="mb-5">
      {/* Welcome Banner */}
      <div className="bg-white border border-[#E4E7EC] rounded-2xl p-5 mb-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-base text-[#101828]">Hi, 小鹿同学</span>
              <span className="text-lg">👋</span>
            </div>
            <h1 className="text-2xl font-bold text-[#101828] mb-1">
              让运动<span className="text-[#12B76A]">更有趣</span>，
            </h1>
            <h1 className="text-2xl font-bold text-[#101828] mb-3">
              让坚持<span className="text-[#12B76A]">更简单</span>
            </h1>
            <p className="text-sm text-[#667085] flex items-center gap-1">
              用游戏化的方式开启你的活力校园生活
              <span className="text-base">✨</span>
            </p>
          </div>
          
          {/* Illustration */}
          <div className="hidden sm:flex flex-col items-center">
            <div className="relative">
              {/* Running Shoe */}
              <svg width="80" height="50" viewBox="0 0 80 50" fill="none" className="mb-2">
                <ellipse cx="40" cy="38" rx="30" ry="8" fill="#E4E7EC" opacity="0.5"/>
                <path d="M15 35C12 30 15 20 25 18C35 16 55 18 65 22C75 26 72 35 65 38C58 41 22 41 15 35Z" fill="#12B76A"/>
                <path d="M18 33C16 29 18 22 26 20C36 18 50 19 58 22C66 25 64 32 58 35C52 38 22 37 18 33Z" fill="#0E9F5A"/>
                <path d="M20 28L35 25L50 27L60 30" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                <circle cx="25" cy="32" r="3" fill="white" opacity="0.5"/>
              </svg>
              {/* Activity Chart */}
              <div className="bg-white rounded-lg px-2 py-1 shadow-sm border border-[#E4E7EC]">
                <div className="flex items-center gap-1 mb-1">
                  <span className="text-lg font-bold text-[#12B76A]">180</span>
                  <span className="text-[10px] text-[#667085]">XP</span>
                </div>
                <ActivityChart />
              </div>
            </div>
          </div>
        </div>
        
        {/* Action buttons - removed, using daily sign-in button in header instead */}
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {/* 本周运动 */}
        <div className="bg-white border border-[#E4E7EC] rounded-xl p-4 hover:shadow-sm transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 rounded-xl bg-[#ECFDF3] flex items-center justify-center">
              <Activity className="w-[18px] h-[18px] text-[#12B76A]" />
            </div>
          </div>
          <div className="text-2xl font-bold text-[#101828] mb-0.5">
            4 <span className="text-base font-normal text-[#667085]">次</span>
          </div>
          <div className="text-xs text-[#667085]">本周运动</div>
          <div className="text-[10px] text-[#667085] mt-1">目标 5 次</div>
        </div>

        {/* 连续活跃 */}
        <div className="bg-white border border-[#E4E7EC] rounded-xl p-4 hover:shadow-sm transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 rounded-xl bg-[#FFF4ED] flex items-center justify-center">
              <Flame className="w-[18px] h-[18px] text-[#FF7A1A]" />
            </div>
          </div>
          <div className="text-2xl font-bold text-[#101828] mb-0.5">
            6 <span className="text-base font-normal text-[#667085]">天</span>
          </div>
          <div className="text-xs text-[#667085]">连续活跃</div>
          <div className="text-[10px] text-[#667085] mt-1">最长连续 9 天</div>
        </div>

        {/* 小队排名 */}
        <div className="bg-white border border-[#E4E7EC] rounded-xl p-4 hover:shadow-sm transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 rounded-xl bg-[#EEF4FF] flex items-center justify-center">
              <Trophy className="w-[18px] h-[18px] text-[#2F80ED]" />
            </div>
          </div>
          <div className="flex items-baseline gap-1 mb-0.5">
            <span className="text-2xl font-bold text-[#101828]">Top</span>
            <span className="text-xl font-bold text-[#2F80ED]">12%</span>
          </div>
          <div className="text-xs text-[#667085]">小队排名</div>
          <div className="text-[10px] text-[#667085] mt-1">超过 88% 的小队</div>
        </div>

        {/* 今日可获得 */}
        <div className="bg-[#ECFDF3] border border-[#A6F4C5] rounded-xl p-4 hover:shadow-sm transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 rounded-xl bg-[#12B76A] flex items-center justify-center">
              <Zap className="w-[18px] h-[18px] text-white" />
            </div>
          </div>
          <div className="flex items-baseline gap-1 mb-0.5">
            <span className="text-2xl font-bold text-[#12B76A]">180</span>
            <span className="text-base font-medium text-[#12B76A]">XP</span>
          </div>
          <div className="text-xs text-[#667085]">今日可获得</div>
          <div className="text-[10px] text-[#12B76A] mt-1">完成全部任务可得</div>
        </div>
      </div>
    </section>
  )
}
