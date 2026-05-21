"use client"

import { useState } from "react"
import { MapPin, Timer, Moon, Users, Check, RefreshCw } from "lucide-react"

interface Task {
  id: string
  title: string
  location?: string
  xp: number
  tag: string
  tagColor: string
  tagBg: string
  icon: typeof MapPin
  iconColor: string
  iconBg: string
  progress: { current: number; total: number; unit: string }
  completed: boolean
}

const initialTasks: Task[] = [
  {
    id: "walk",
    title: "和朋友散步 15 分钟",
    location: "宿舍区小路",
    xp: 40,
    tag: "低门槛",
    tagColor: "#12B76A",
    tagBg: "#ECFDF3",
    icon: Users,
    iconColor: "#12B76A",
    iconBg: "#ECFDF3",
    progress: { current: 10, total: 15, unit: "分钟" },
    completed: false,
  },
  {
    id: "run",
    title: "操场完成 2 公里",
    location: "田径场",
    xp: 80,
    tag: "挑战",
    tagColor: "#FF7A1A",
    tagBg: "#FFF6ED",
    icon: MapPin,
    iconColor: "#FF7A1A",
    iconBg: "#FFF6ED",
    progress: { current: 1.2, total: 2, unit: "公里" },
    completed: false,
  },
  {
    id: "stretch",
    title: "睡前拉伸 8 分钟",
    location: "宿舍或自习室",
    xp: 30,
    tag: "恢复",
    tagColor: "#2F80ED",
    tagBg: "#EFF8FF",
    icon: Moon,
    iconColor: "#2F80ED",
    iconBg: "#EFF8FF",
    progress: { current: 0, total: 8, unit: "分钟" },
    completed: false,
  },
  {
    id: "team",
    title: "加入一个小队挑战",
    location: "任意小队",
    xp: 60,
    tag: "社交",
    tagColor: "#7B61FF",
    tagBg: "#F4F3FF",
    icon: Users,
    iconColor: "#7B61FF",
    iconBg: "#F4F3FF",
    progress: { current: 0, total: 1, unit: "" },
    completed: false,
  },
]

interface DailyTasksProps {
  onXPGain: (xp: number) => void
}

export function DailyTasks({ onXPGain }: DailyTasksProps) {
  const [tasks, setTasks] = useState(initialTasks)
  const [animatingTask, setAnimatingTask] = useState<string | null>(null)

  const handleComplete = (taskId: string) => {
    const task = tasks.find(t => t.id === taskId)
    if (!task || task.completed) return

    setAnimatingTask(taskId)
    
    setTimeout(() => {
      setTasks(prev => prev.map(t => 
        t.id === taskId ? { ...t, completed: true, progress: { ...t.progress, current: t.progress.total } } : t
      ))
      onXPGain(task.xp)
      setAnimatingTask(null)
    }, 300)
  }

  const completedCount = tasks.filter(t => t.completed).length

  return (
    <section className="bg-white border border-[#E4E7EC] rounded-2xl p-5 mb-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h2 className="text-base font-semibold text-[#101828]">今日任务</h2>
          <span className="text-xs text-[#667085]">完成任务获得 XP，解锁成就</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-xs text-[#667085]">
            {completedCount}/4 <span className="text-[#12B76A]">已完成</span>
          </div>
          <button className="p-1.5 hover:bg-[#F9FAFB] rounded-lg transition-colors">
            <RefreshCw className="w-4 h-4 text-[#667085]" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {tasks.map((task) => {
          const Icon = task.icon
          const isAnimating = animatingTask === task.id
          const progressPercent = (task.progress.current / task.progress.total) * 100
          
          return (
            <div
              key={task.id}
              className={`
                border rounded-xl p-4 transition-all duration-200
                ${task.completed 
                  ? "bg-[#F9FAFB] border-[#E4E7EC] opacity-70" 
                  : "bg-white border-[#E4E7EC] hover:shadow-sm hover:border-[#D0D5DD]"
                }
                ${isAnimating ? "scale-[0.98]" : ""}
              `}
            >
              {/* Header */}
              <div className="flex items-start gap-3 mb-3">
                <div 
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: task.iconBg }}
                >
                  <Icon className="w-5 h-5" style={{ color: task.iconColor }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span 
                      className="text-[10px] px-1.5 py-0.5 rounded font-medium"
                      style={{ backgroundColor: task.tagBg, color: task.tagColor }}
                    >
                      {task.tag}
                    </span>
                  </div>
                  <h3 className={`text-sm font-medium ${task.completed ? "line-through text-[#98A2B3]" : "text-[#101828]"}`}>
                    {task.title}
                  </h3>
                  {task.location && (
                    <div className="flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-[#98A2B3]" />
                      <span className="text-xs text-[#667085]">{task.location}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Progress */}
              {!task.completed && task.progress.current > 0 && (
                <div className="mb-3">
                  <div className="flex justify-between text-[10px] text-[#667085] mb-1">
                    <span>{task.progress.current}/{task.progress.total} {task.progress.unit}</span>
                  </div>
                  <div className="h-1.5 bg-[#E4E7EC] rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all"
                      style={{ 
                        width: `${progressPercent}%`,
                        backgroundColor: task.iconColor
                      }} 
                    />
                  </div>
                </div>
              )}

              {/* Footer */}
              <div className="flex items-center justify-between">
                <span className={`text-sm font-semibold ${task.completed ? "text-[#98A2B3]" : "text-[#12B76A]"}`}>
                  +{task.xp} XP
                </span>
                <button
                  onClick={() => handleComplete(task.id)}
                  disabled={task.completed}
                  className={`
                    px-4 py-2 rounded-lg text-sm font-medium transition-colors
                    ${task.completed 
                      ? "bg-[#E4E7EC] text-[#98A2B3] cursor-not-allowed"
                      : "bg-[#12B76A] text-white hover:bg-[#0E9F5A]"
                    }
                  `}
                >
                  {task.completed ? (
                    <span className="flex items-center gap-1">
                      <Check className="w-4 h-4" />
                      已完成
                    </span>
                  ) : (
                    "去完成"
                  )}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
