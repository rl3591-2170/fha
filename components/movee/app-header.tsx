"use client"

import { useState, useEffect } from "react"
import { Flame, Bell, Calendar, Check, Sparkles } from "lucide-react"
import { MoveeAvatar, type RhythmProfileType } from "./movee-avatar"

interface AppHeaderProps {
  userName: string
  streak: number
  xp: number
  beanType?: RhythmProfileType
}

// Bean type info for header
const beanInfo: Record<RhythmProfileType, { name: string; color: string; greeting: string }> = {
  guangguang: { name: "逛逛人", color: "#12B76A", greeting: "和朋友一起动起来" },
  yeye: { name: "夜夜人", color: "#7B61FF", greeting: "夜晚是你的主场" },
  wenwen: { name: "稳稳人", color: "#2F80ED", greeting: "慢慢来，更健康" },
  chongchong: { name: "冲冲人", color: "#FF7A1A", greeting: "今天也要突破自己" },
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

export function AppHeader({ userName, streak, xp, beanType = "guangguang" }: AppHeaderProps) {
  const [checkedIn, setCheckedIn] = useState(false)
  const [showCheckInFeedback, setShowCheckInFeedback] = useState(false)
  const [timeGreeting, setTimeGreeting] = useState("")
  
  const currentBean = beanInfo[beanType]

  useEffect(() => {
    setTimeGreeting(getTimeGreeting())
  }, [])

  const handleCheckIn = () => {
    if (checkedIn) return
    setCheckedIn(true)
    setShowCheckInFeedback(true)
    setTimeout(() => setShowCheckInFeedback(false), 2000)
  }

  return (
    <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-sm border-b border-border">
      {/* Check-in Feedback */}
      {showCheckInFeedback && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 z-50 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="bg-foreground text-background px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-[13px] font-medium">签到成功 +10 能量</span>
          </div>
        </div>
      )}

      <div className="px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Left: Bean Avatar + Greeting */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <MoveeAvatar variant={beanType} size="md" />
              {/* Bean type indicator */}
              <span 
                className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-card"
                style={{ backgroundColor: currentBean.color }}
              />
            </div>
            <div>
              <p className="text-[12px] text-muted-foreground flex items-center gap-1">
                {timeGreeting}, {userName}
                <span 
                  className="text-[9px] font-medium px-1.5 py-0.5 rounded-full"
                  style={{ backgroundColor: `${currentBean.color}15`, color: currentBean.color }}
                >
                  {currentBean.name}
                </span>
              </p>
              <p className="text-[14px] font-semibold text-foreground">{currentBean.greeting}</p>
            </div>
          </div>

          {/* Right: Stats + Actions */}
          <div className="flex items-center gap-1.5">
            {/* Life Flame Streak */}
            <div 
              className="flex items-center gap-1 px-2 py-1.5 rounded-full"
              style={{ backgroundColor: `${beanInfo.chongchong.color}15` }}
            >
              <Flame className="w-3.5 h-3.5 text-accent animate-flame-flicker" />
              <span className="text-[11px] font-semibold text-accent">{streak}</span>
            </div>
            
            {/* Energy XP */}
            <div 
              className="flex items-center gap-1 px-2 py-1.5 rounded-full"
              style={{ backgroundColor: `${currentBean.color}15` }}
            >
              <span className="text-[11px] font-semibold" style={{ color: currentBean.color }}>
                {xp.toLocaleString()}
              </span>
            </div>

            {/* Check-in Button */}
            <button 
              onClick={handleCheckIn}
              disabled={checkedIn}
              className={`
                flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-medium transition-all
                ${checkedIn 
                  ? "bg-secondary text-muted-foreground" 
                  : "text-white active:scale-95"
                }
              `}
              style={{ 
                backgroundColor: checkedIn ? undefined : currentBean.color,
                boxShadow: checkedIn ? undefined : `0 2px 8px ${currentBean.color}30`
              }}
            >
              {checkedIn ? (
                <>
                  <Check className="w-3 h-3" />
                  已签
                </>
              ) : (
                <>
                  <Calendar className="w-3 h-3" />
                  签到
                </>
              )}
            </button>

            {/* Notification */}
            <button className="relative p-1.5 hover:bg-secondary rounded-full transition-colors">
              <Bell className="w-4.5 h-4.5 text-muted-foreground" />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-destructive rounded-full" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
