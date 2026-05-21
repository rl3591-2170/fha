"use client"

import { useState, useCallback } from "react"
import { MapPin, Users, Trophy, ChevronRight, Check, Zap, Sparkles } from "lucide-react"
import { RhythmCarousel } from "../rhythm-carousel"
import { HabitatHero } from "../habitat-hero"
import { Toast } from "../ui/toast"
import type { RhythmProfileType } from "../movee-avatar"

interface HomeTabProps {
  onXPGain: (xp: number) => void
  onTabChange: (tab: string) => void
}

// Bean type colors
const beanColors: Record<RhythmProfileType, { main: string; bg: string; label: string }> = {
  guangguang: { main: "#12B76A", bg: "#E6F9EF", label: "逛逛人推荐" },
  yeye: { main: "#7B61FF", bg: "#F0ECFD", label: "夜夜人推荐" },
  wenwen: { main: "#2F80ED", bg: "#E8F4FD", label: "稳稳人推荐" },
  chongchong: { main: "#FF7A1A", bg: "#FEF3E7", label: "冲冲人推荐" },
}

// Profile-based task recommendations with Bean tags
const profileTasks: Record<RhythmProfileType, Array<{ 
  id: string
  title: string
  xp: number
  tag: string
  tagColor: string
  beanRecommend: RhythmProfileType
}>> = {
  guangguang: [
    { id: "g1", title: "和朋友散步 15 分钟", xp: 40, tag: "社交", tagColor: "#12B76A", beanRecommend: "guangguang" },
    { id: "g2", title: "组队完成操场 1 圈", xp: 60, tag: "小队", tagColor: "#7B61FF", beanRecommend: "guangguang" },
  ],
  yeye: [
    { id: "y1", title: "晚间操场夜跑 2 公里", xp: 80, tag: "夜跑", tagColor: "#7B61FF", beanRecommend: "yeye" },
    { id: "y2", title: "睡前拉伸 10 分钟", xp: 30, tag: "恢复", tagColor: "#2F80ED", beanRecommend: "wenwen" },
  ],
  wenwen: [
    { id: "w1", title: "午后散步 10 分钟", xp: 30, tag: "轻松", tagColor: "#2F80ED", beanRecommend: "wenwen" },
    { id: "w2", title: "肩颈放松 5 分钟", xp: 20, tag: "恢复", tagColor: "#12B76A", beanRecommend: "wenwen" },
  ],
  chongchong: [
    { id: "c1", title: "操场完成 3 公里", xp: 100, tag: "挑战", tagColor: "#FF7A1A", beanRecommend: "chongchong" },
    { id: "c2", title: "加入限时小队赛", xp: 80, tag: "冲刺", tagColor: "#FF7A1A", beanRecommend: "chongchong" },
  ],
}

export function HomeTab({ onXPGain, onTabChange }: HomeTabProps) {
  const [completedTasks, setCompletedTasks] = useState<string[]>([])
  const [selectedProfile, setSelectedProfile] = useState<RhythmProfileType>("guangguang")
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState("")
  const [toastXP, setToastXP] = useState(0)
  const [bounceProfile, setBounceProfile] = useState(false)

  const currentTasks = profileTasks[selectedProfile]
  const currentBeanColor = beanColors[selectedProfile]

  const handleComplete = (taskId: string, xp: number) => {
    if (completedTasks.includes(taskId)) return
    
    setCompletedTasks(prev => [...prev, taskId])
    onXPGain(xp)
    
    // Show toast
    setToastMessage("很好，今天已经动起来了")
    setToastXP(xp)
    setShowToast(true)
    
    // Bounce profile
    setBounceProfile(true)
    setTimeout(() => setBounceProfile(false), 600)
  }

  const handleProfileChange = useCallback((profileId: RhythmProfileType) => {
    setSelectedProfile(profileId)
    // Clear completed tasks when changing profile
    setCompletedTasks([])
  }, [])

  const hideToast = useCallback(() => {
    setShowToast(false)
  }, [])

  return (
    <div className="pb-4">
      {/* Toast */}
      <Toast 
        message={toastMessage} 
        xp={toastXP} 
        visible={showToast} 
        onHide={hideToast} 
      />

      {/* Habitat Hero - Bean centered welcome */}
      <HabitatHero 
        selectedProfile={selectedProfile}
        totalXP={180}
        streakDays={6}
      />

      {/* AI Rhythm Profile Carousel with bounce effect */}
      <div className={`transition-transform duration-300 ${bounceProfile ? "scale-[1.02]" : ""}`}>
        <RhythmCarousel onProfileChange={handleProfileChange} />
      </div>

      {/* Today's Exploration Tasks - Bean themed */}
      <section className="px-4 mt-2">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4" style={{ color: currentBeanColor.main }} />
            <h3 className="text-[15px] font-semibold text-foreground">今日探索</h3>
          </div>
          <button 
            onClick={() => onTabChange("tasks")}
            className="text-[12px] font-medium flex items-center gap-0.5"
            style={{ color: currentBeanColor.main }}
          >
            全部任务
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-3">
          {currentTasks.map((task) => {
            const isCompleted = completedTasks.includes(task.id)
            const recommendBean = beanColors[task.beanRecommend]
            return (
              <div
                key={task.id}
                className={`
                  rounded-2xl border p-4 transition-all duration-300
                  ${isCompleted 
                    ? "border-primary bg-primary/5 shadow-[0_0_0_1px_var(--primary)/30]" 
                    : "bg-card border-border active:scale-[0.98] hover:shadow-md"
                  }
                `}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1.5">
                      {/* Bean Recommend Tag */}
                      <span 
                        className="text-[10px] font-medium px-2 py-0.5 rounded-full flex items-center gap-1"
                        style={{ 
                          backgroundColor: recommendBean.bg,
                          color: recommendBean.main 
                        }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: recommendBean.main }} />
                        {recommendBean.label}
                      </span>
                      <span 
                        className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                        style={{ 
                          backgroundColor: `${task.tagColor}15`,
                          color: task.tagColor 
                        }}
                      >
                        {task.tag}
                      </span>
                    </div>
                    <h4 className={`text-[14px] font-medium transition-all ${isCompleted ? "text-muted-foreground" : "text-foreground"}`}>
                      {task.title}
                    </h4>
                    <p className="text-[12px] font-medium mt-1.5 flex items-center gap-1" style={{ color: currentBeanColor.main }}>
                      <Zap className="w-3 h-3" />
                      +{task.xp} 能量
                    </p>
                  </div>
                  <button
                    onClick={() => handleComplete(task.id, task.xp)}
                    disabled={isCompleted}
                    className={`
                      px-4 py-2 rounded-xl text-[13px] font-medium transition-all duration-300
                      ${isCompleted
                        ? "bg-primary text-primary-foreground"
                        : "text-white active:scale-95 hover:shadow-lg"
                      }
                    `}
                    style={{ 
                      backgroundColor: isCompleted ? undefined : currentBeanColor.main,
                      boxShadow: isCompleted ? undefined : `0 4px 12px ${currentBeanColor.main}30`
                    }}
                  >
                    {isCompleted ? (
                      <span className="flex items-center gap-1">
                        <Check className="w-4 h-4" />
                        已完成
                      </span>
                    ) : (
                      "去探索"
                    )}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Quick Entry Cards - Habitat themed */}
      <section className="px-4 mt-6">
        <div className="grid grid-cols-3 gap-3">
          <button 
            onClick={() => onTabChange("campus")}
            className="habitat-card p-4 text-center active:scale-95 transition-all hover:shadow-lg"
          >
            <div 
              className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2"
              style={{ backgroundColor: `${beanColors.guangguang.main}15` }}
            >
              <MapPin className="w-5 h-5" style={{ color: beanColors.guangguang.main }} />
            </div>
            <span className="text-[12px] font-medium text-foreground">寻找同类</span>
          </button>

          <button 
            onClick={() => onTabChange("team")}
            className="habitat-card p-4 text-center active:scale-95 transition-all hover:shadow-lg"
          >
            <div 
              className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2"
              style={{ backgroundColor: `${beanColors.chongchong.main}15` }}
            >
              <Users className="w-5 h-5" style={{ color: beanColors.chongchong.main }} />
            </div>
            <span className="text-[12px] font-medium text-foreground">加入部落</span>
          </button>

          <button 
            onClick={() => onTabChange("me")}
            className="habitat-card p-4 text-center active:scale-95 transition-all hover:shadow-lg"
          >
            <div 
              className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2"
              style={{ backgroundColor: `${beanColors.yeye.main}15` }}
            >
              <Trophy className="w-5 h-5" style={{ color: beanColors.yeye.main }} />
            </div>
            <span className="text-[12px] font-medium text-foreground">查看档案</span>
          </button>
        </div>
      </section>
    </div>
  )
}
