"use client"

import { useState, useEffect } from "react"
import { Zap, Flame, Trophy, Activity } from "lucide-react"
import { MoveeAvatar, type RhythmProfileType } from "./movee-avatar"

interface HabitatHeroProps {
  selectedProfile: RhythmProfileType
  totalXP: number
  streakDays: number
}

// Bean personality descriptions
const beanPersonalities: Record<RhythmProfileType, {
  name: string
  greeting: string
  encouragement: string
  color: string
  bgGradient: string
}> = {
  guangguang: {
    name: "逛逛人",
    greeting: "和朋友一起动起来更有趣",
    encouragement: "今天约个伴一起走走吧",
    color: "#12B76A",
    bgGradient: "from-[#E6F9EF] via-[#D0F4E4] to-[#F0FDF4]"
  },
  yeye: {
    name: "夜夜人",
    greeting: "夜晚是你的主场",
    encouragement: "晚上的操场在等你",
    color: "#7B61FF",
    bgGradient: "from-[#F0ECFD] via-[#E4DCFB] to-[#FAF5FF]"
  },
  wenwen: {
    name: "稳稳人",
    greeting: "慢下来，感受身体的节奏",
    encouragement: "今天的目标是放松",
    color: "#2F80ED",
    bgGradient: "from-[#E8F4FD] via-[#D0E8FB] to-[#EFF6FF]"
  },
  chongchong: {
    name: "冲冲人",
    greeting: "目标在前，全力以赴",
    encouragement: "今天也要突破自己",
    color: "#FF7A1A",
    bgGradient: "from-[#FEF3E7] via-[#FDE8D3] to-[#FFF7ED]"
  }
}

// Time-based greetings
function getTimeGreeting(): string {
  const hour = new Date().getHours()
  if (hour >= 5 && hour < 12) return "早上好"
  if (hour >= 12 && hour < 14) return "中午好"
  if (hour >= 14 && hour < 18) return "下午好"
  if (hour >= 18 && hour < 22) return "晚上好"
  return "夜深了"
}

export function HabitatHero({ selectedProfile, totalXP, streakDays }: HabitatHeroProps) {
  // Initialize with empty string to avoid hydration mismatch, set real value after mount
  const [timeGreeting, setTimeGreeting] = useState("")
  const [mounted, setMounted] = useState(false)
  const personality = beanPersonalities[selectedProfile]

  useEffect(() => {
    setTimeGreeting(getTimeGreeting())
    setMounted(true)
  }, [])

  return (
    <section className="px-4 pt-4 pb-2">
      {/* Habitat Welcome Card */}
      <div 
        className={`relative overflow-hidden rounded-3xl p-5 mb-4 bg-gradient-to-br ${personality.bgGradient}`}
        style={{
          boxShadow: `0 8px 32px ${personality.color}15, 0 4px 16px ${personality.color}10`
        }}
      >
        {/* Floating ambient shapes */}
        <div 
          className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-30 animate-habitat-glow"
          style={{ backgroundColor: personality.color }}
        />
        <div 
          className="absolute -bottom-4 -left-4 w-24 h-24 rounded-full opacity-20 animate-habitat-glow"
          style={{ backgroundColor: personality.color, animationDelay: "1.5s" }}
        />

        <div className="relative z-10 flex items-start gap-4">
          {/* Bean Avatar with floating animation */}
          <div className="flex-shrink-0 animate-bean-float">
            <div 
              className="w-20 h-20 rounded-2xl flex items-center justify-center"
              style={{ 
                backgroundColor: `${personality.color}15`,
                boxShadow: `0 8px 24px ${personality.color}20`
              }}
            >
              <MoveeAvatar variant={selectedProfile} size="xl" />
            </div>
          </div>

          {/* Greeting Content */}
          <div className="flex-1 pt-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-sm text-foreground/70">{mounted ? timeGreeting : "\u00A0"}</span>
              <span 
                className="px-2 py-0.5 rounded-full text-xs font-medium"
                style={{ 
                  backgroundColor: `${personality.color}20`,
                  color: personality.color 
                }}
              >
                {personality.name}
              </span>
            </div>
            <h2 
              className="text-lg font-semibold mb-1"
              style={{ color: personality.color }}
            >
              {personality.greeting}
            </h2>
            <p className="text-sm text-muted-foreground">
              {personality.encouragement}
            </p>
          </div>
        </div>

        {/* Bean Speech Bubble */}
        {streakDays > 0 && (
          <div 
            className="relative z-10 mt-4 px-4 py-3 rounded-2xl bg-white/80 backdrop-blur-sm"
            style={{ boxShadow: `0 2px 12px ${personality.color}10` }}
          >
            <div 
              className="absolute -top-2 left-8 w-4 h-4 rotate-45 bg-white/80"
            />
            <p className="text-sm text-foreground relative z-10">
              <span className="font-medium" style={{ color: personality.color }}>
                连续 {streakDays} 天
              </span>
              <span className="text-muted-foreground ml-1">
                {streakDays >= 7 
                  ? "太厉害了，保持这个节奏" 
                  : streakDays >= 3 
                    ? "很不错，继续加油" 
                    : "好的开始，我们一起坚持"
                }
              </span>
            </p>
          </div>
        )}
      </div>

      {/* Life Force Stats */}
      <div className="grid grid-cols-4 gap-2">
        {/* Energy Accumulated */}
        <div className="habitat-card p-3 text-center">
          <div 
            className="w-8 h-8 rounded-xl mx-auto mb-2 flex items-center justify-center"
            style={{ backgroundColor: `${personality.color}15` }}
          >
            <Activity className="w-4 h-4" style={{ color: personality.color }} />
          </div>
          <p className="text-lg font-bold text-foreground">4</p>
          <p className="text-[10px] text-muted-foreground">动能积累</p>
        </div>

        {/* Life Flame */}
        <div className="habitat-card p-3 text-center">
          <div className="w-8 h-8 rounded-xl bg-accent/10 mx-auto mb-2 flex items-center justify-center">
            <Flame className="w-4 h-4 text-accent animate-flame-flicker" />
          </div>
          <p className="text-lg font-bold text-foreground">{streakDays}</p>
          <p className="text-[10px] text-muted-foreground">生命力</p>
        </div>

        {/* Habitat Rank */}
        <div className="habitat-card p-3 text-center">
          <div className="w-8 h-8 rounded-xl bg-recovery/10 mx-auto mb-2 flex items-center justify-center">
            <Trophy className="w-4 h-4 text-recovery" />
          </div>
          <p className="text-lg font-bold text-foreground">12<span className="text-xs">%</span></p>
          <p className="text-[10px] text-muted-foreground">栖息地</p>
        </div>

        {/* Today's Energy */}
        <div 
          className="p-3 text-center rounded-2xl"
          style={{ 
            background: `linear-gradient(135deg, ${personality.color}15 0%, ${personality.color}25 100%)`,
            border: `1px solid ${personality.color}20`
          }}
        >
          <div 
            className="w-8 h-8 rounded-xl mx-auto mb-2 flex items-center justify-center animate-energy-pulse"
            style={{ backgroundColor: personality.color }}
          >
            <Zap className="w-4 h-4 text-white" />
          </div>
          <p className="text-lg font-bold" style={{ color: personality.color }}>180</p>
          <p className="text-[10px] text-muted-foreground">今日能量</p>
        </div>
      </div>
    </section>
  )
}
