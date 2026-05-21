"use client"

import { useState, useCallback } from "react"
import { Check, RefreshCw, Shield, Users, Battery, Zap, Feather, Compass, Heart, Sparkles } from "lucide-react"
import { Toast } from "../ui/toast"
import { MoveeAvatar, type RhythmProfileType } from "../movee-avatar"

interface TasksTabProps {
  onXPGain: (xp: number) => void
}

// Bean type info for task recommendations
const beanInfo: Record<RhythmProfileType, { name: string; color: string; bg: string }> = {
  guangguang: { name: "逛逛人", color: "#12B76A", bg: "#E6F9EF" },
  yeye: { name: "夜夜人", color: "#7B61FF", bg: "#F0ECFD" },
  wenwen: { name: "稳稳人", color: "#2F80ED", bg: "#E8F4FD" },
  chongchong: { name: "冲冲人", color: "#FF7A1A", bg: "#FEF3E7" },
}

const normalTasks = [
  { id: "1", title: "和朋友散步 15 分钟", location: "宿舍区小路", xp: 40, tag: "低门槛", tagColor: "#12B76A", beanType: "guangguang" as RhythmProfileType },
  { id: "2", title: "操场完成 2 公里", location: "田径场", xp: 80, tag: "挑战", tagColor: "#FF7A1A", beanType: "chongchong" as RhythmProfileType },
  { id: "3", title: "睡前拉伸 8 分钟", location: "宿舍或自习室", xp: 30, tag: "恢复", tagColor: "#2F80ED", beanType: "wenwen" as RhythmProfileType },
  { id: "4", title: "加入一个小队挑战", location: "任意小队", xp: 60, tag: "社交", tagColor: "#7B61FF", beanType: "guangguang" as RhythmProfileType },
]

const lightTasks = [
  { id: "l1", title: "下楼晒 5 分钟太阳", location: "宿舍楼下", xp: 15, tag: "轻量", tagColor: "#12B76A", beanType: "wenwen" as RhythmProfileType },
  { id: "l2", title: "睡前肩颈拉伸", location: "宿舍", xp: 15, tag: "恢复", tagColor: "#2F80ED", beanType: "wenwen" as RhythmProfileType },
  { id: "l3", title: "去宿舍楼下走一圈", location: "宿舍区", xp: 20, tag: "散步", tagColor: "#12B76A", beanType: "guangguang" as RhythmProfileType },
]

// Habitat Shelter - protection mechanisms with Bean guardians
const shelterMechanisms = [
  {
    icon: Shield,
    title: "稳稳人守护",
    desc: "每周 1 次断签不清零，帮你重新开始",
    color: "#2F80ED",
    bgColor: "#E8F4FD",
    status: "本周可用",
    beanType: "wenwen" as RhythmProfileType,
  },
  {
    icon: Users,
    title: "逛逛人陪伴",
    desc: "朋友可以送你复活卡，拉你回来继续前进",
    color: "#12B76A",
    bgColor: "#E6F9EF",
    status: "已收到 2 次",
    beanType: "guangguang" as RhythmProfileType,
  },
  {
    icon: Battery,
    title: "Bean 自动适配",
    desc: "状态低迷时自动推荐轻松任务，减轻压力",
    color: "#7B61FF",
    bgColor: "#F0ECFD",
    status: "自动开启",
    beanType: "yeye" as RhythmProfileType,
  },
]

export function TasksTab({ onXPGain }: TasksTabProps) {
  const [completedTasks, setCompletedTasks] = useState<string[]>([])
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [weeklyCount, setWeeklyCount] = useState(4)
  const [streak, setStreak] = useState(6)
  const [lightMode, setLightMode] = useState(false)
  const [lightModeLoading, setLightModeLoading] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState("")
  const [toastXP, setToastXP] = useState(0)

  const currentTasks = lightMode ? lightTasks : normalTasks

  const handleComplete = (taskId: string, xp: number) => {
    if (completedTasks.includes(taskId)) return
    setCompletedTasks(prev => [...prev, taskId])
    setWeeklyCount(prev => Math.min(prev + 1, 5))
    setStreak(prev => prev + 1)
    onXPGain(xp)
    
    setToastMessage("能量已获取，继续探索吧")
    setToastXP(xp)
    setShowToast(true)
  }

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => {
      setIsRefreshing(false)
      setCompletedTasks([])
    }, 1000)
  }

  const handleLightMode = () => {
    if (lightMode) {
      setLightMode(false)
      setCompletedTasks([])
      return
    }
    
    setLightModeLoading(true)
    setTimeout(() => {
      setLightModeLoading(false)
      setLightMode(true)
      setCompletedTasks([])
      setToastMessage("已切换为轻享时刻，慢慢来也可以")
      setToastXP(0)
      setShowToast(true)
    }, 800)
  }

  const hideToast = useCallback(() => {
    setShowToast(false)
  }, [])

  // Calculate energy fullness percentage
  const energyFullness = (weeklyCount / 5) * 100

  return (
    <div className="pb-4">
      {/* Toast */}
      <Toast 
        message={toastMessage} 
        xp={toastXP} 
        visible={showToast} 
        onHide={hideToast} 
      />

      {/* Energy Fullness Card - Bean visualization */}
      <section className="px-4 pt-4">
        <div className="habitat-card p-5">
          <div className="flex items-center gap-4">
            {/* Bean Energy Visualization */}
            <div className="relative">
              <div 
                className="w-20 h-20 rounded-2xl flex items-center justify-center overflow-hidden"
                style={{ 
                  background: `linear-gradient(to top, #12B76A ${energyFullness}%, #E6F9EF ${energyFullness}%)`,
                  boxShadow: '0 4px 16px rgba(18, 183, 106, 0.15)'
                }}
              >
                <div className={`${energyFullness >= 80 ? 'animate-bean-breathe' : ''}`}>
                  <MoveeAvatar variant="guangguang" size="xl" />
                </div>
              </div>
              {/* Energy glow effect */}
              {energyFullness >= 60 && (
                <div 
                  className="absolute -inset-1 rounded-2xl animate-energy-pulse -z-10"
                  style={{ backgroundColor: '#12B76A20' }}
                />
              )}
            </div>

            {/* Stats */}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Compass className="w-4 h-4 text-primary" />
                <p className="text-[13px] text-muted-foreground">能量充盈度</p>
              </div>
              <p className="text-[28px] font-bold text-foreground">
                {weeklyCount}<span className="text-[14px] font-normal text-muted-foreground"> / 5 次</span>
              </p>
              <div className="flex items-center gap-3 mt-2">
                <div className="flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-accent" />
                  <span className={`text-[13px] font-semibold text-accent ${streak > 6 ? "animate-pulse" : ""}`}>
                    {streak} 天
                  </span>
                </div>
                <span className="text-[11px] text-muted-foreground">
                  生命力火焰
                </span>
              </div>
            </div>
          </div>

          {/* Progress bar with gradient */}
          <div className="mt-4">
            <div className="h-2.5 bg-secondary rounded-full overflow-hidden">
              <div 
                className="h-full rounded-full transition-all duration-700 ease-out"
                style={{ 
                  width: `${energyFullness}%`,
                  background: 'linear-gradient(90deg, #12B76A 0%, #32D583 100%)'
                }}
              />
            </div>
            <p className="text-[11px] text-muted-foreground mt-2">
              {weeklyCount >= 5 ? "能量已满，状态极佳" : `再完成 ${5 - weeklyCount} 次即可充满能量`}
            </p>
          </div>
        </div>
      </section>

      {/* Light Mode Toggle - renamed to "轻享时刻" */}
      <section className="px-4 mt-4">
        <div 
          className="rounded-2xl p-4 transition-all"
          style={{ 
            background: lightMode 
              ? 'linear-gradient(135deg, #E8F4FD 0%, #D0E8FB 100%)' 
              : 'linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 100%)',
            border: `1px solid ${lightMode ? '#2F80ED20' : '#12B76A20'}`
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: lightMode ? '#2F80ED15' : '#12B76A15' }}
              >
                {lightMode ? (
                  <Heart className="w-5 h-5 text-recovery" />
                ) : (
                  <Feather className="w-5 h-5 text-primary" />
                )}
              </div>
              <div>
                <p className="text-[14px] font-semibold text-foreground">轻享时刻</p>
                <p className="text-[11px] text-muted-foreground">
                  {lightMode ? "稳稳人陪你，慢慢恢复" : "今天状态一般？让稳稳人陪你"}
                </p>
              </div>
            </div>
            <button
              onClick={handleLightMode}
              disabled={lightModeLoading}
              className={`
                px-4 py-2 rounded-xl text-[12px] font-medium transition-all
                ${lightMode 
                  ? "bg-recovery text-white" 
                  : "bg-card border border-primary text-primary active:scale-95"
                }
              `}
            >
              {lightModeLoading ? (
                <span className="flex items-center gap-1">
                  <span className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  切换中
                </span>
              ) : lightMode ? (
                "已开启"
              ) : (
                "开启"
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Today's Exploration Tasks */}
      <section className="px-4 mt-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            <h3 className="text-[15px] font-semibold text-foreground">
              {lightMode ? "轻享任务" : "探索任务"}
            </h3>
          </div>
          <button 
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="flex items-center gap-1 text-[12px] text-primary font-medium"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
            刷新推荐
          </button>
        </div>

        {isRefreshing ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="habitat-card p-4 animate-pulse">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="h-4 bg-secondary rounded w-24 mb-2" />
                    <div className="h-5 bg-secondary rounded w-40 mb-2" />
                    <div className="h-3 bg-secondary rounded w-20" />
                  </div>
                  <div className="h-9 w-20 bg-secondary rounded-xl" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {currentTasks.map((task) => {
              const isCompleted = completedTasks.includes(task.id)
              const bean = beanInfo[task.beanType]
              return (
                <div
                  key={task.id}
                  className={`
                    rounded-2xl border p-4 transition-all duration-300
                    ${isCompleted 
                      ? "border-primary bg-primary/5" 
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
                          style={{ backgroundColor: bean.bg, color: bean.color }}
                        >
                          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: bean.color }} />
                          {bean.name}推荐
                        </span>
                        <span 
                          className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                          style={{ backgroundColor: `${task.tagColor}15`, color: task.tagColor }}
                        >
                          {task.tag}
                        </span>
                      </div>
                      <h4 className={`text-[14px] font-medium transition-all ${isCompleted ? "text-muted-foreground line-through" : "text-foreground"}`}>
                        {task.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className="text-[10px] text-muted-foreground">{task.location}</span>
                        <span className="text-[12px] font-medium flex items-center gap-1" style={{ color: bean.color }}>
                          <Zap className="w-3 h-3" />
                          +{task.xp} 能量
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleComplete(task.id, task.xp)}
                      disabled={isCompleted}
                      className={`
                        px-4 py-2 rounded-xl text-[13px] font-medium transition-all duration-300 min-w-[80px]
                        ${isCompleted
                          ? "bg-primary text-primary-foreground"
                          : "text-white active:scale-95"
                        }
                      `}
                      style={{ 
                        backgroundColor: isCompleted ? undefined : bean.color,
                        boxShadow: isCompleted ? undefined : `0 4px 12px ${bean.color}30`
                      }}
                    >
                      {isCompleted ? (
                        <span className="flex items-center justify-center gap-1">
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
        )}
      </section>

      {/* Habitat Shelter - Protection mechanisms with Bean guardians */}
      <section className="px-4 mt-6">
        <div className="habitat-card p-4">
          <div className="flex items-center gap-2 mb-1">
            <Shield className="w-4 h-4 text-recovery" />
            <h3 className="text-[15px] font-semibold text-foreground">栖息地庇护所</h3>
          </div>
          <p className="text-[12px] text-muted-foreground mb-4">断签不是失败，回来才是关键</p>
          
          <div className="space-y-3">
            {shelterMechanisms.map((item, index) => {
              const Icon = item.icon
              return (
                <div 
                  key={index} 
                  className="flex items-center gap-3 p-3 rounded-xl active:scale-[0.98] transition-all cursor-pointer"
                  style={{ backgroundColor: `${item.bgColor}80` }}
                >
                  {/* Bean Guardian */}
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden">
                    <MoveeAvatar variant={item.beanType} size="md" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[13px] font-medium text-foreground">{item.title}</p>
                    <p className="text-[11px] text-muted-foreground">{item.desc}</p>
                  </div>
                  <span 
                    className="text-[10px] font-medium px-2 py-1 rounded-full flex-shrink-0"
                    style={{ backgroundColor: item.bgColor, color: item.color }}
                  >
                    {item.status}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
