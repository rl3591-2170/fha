"use client"

import { useState } from "react"
import { MapPin, Clock, Zap, ChevronRight, Check } from "lucide-react"

interface Task {
  id: string
  title: string
  type: "低门槛" | "挑战" | "恢复" | "社交"
  typeColor: string
  location: string
  progress: string
  xp: number
  completed: boolean
}

const initialTasks: Task[] = [
  {
    id: "1",
    title: "和朋友散步 15 分钟",
    type: "低门槛",
    typeColor: "#12B76A",
    location: "宿舍区小路",
    progress: "10/15 分钟",
    xp: 40,
    completed: false,
  },
  {
    id: "2",
    title: "操场完成 2 公里",
    type: "挑战",
    typeColor: "#FF7A1A",
    location: "田径场",
    progress: "1.2/2 公里",
    xp: 80,
    completed: false,
  },
  {
    id: "3",
    title: "睡前拉伸 8 分钟",
    type: "恢复",
    typeColor: "#2F80ED",
    location: "宿舍或自习室",
    progress: "0/8 分钟",
    xp: 30,
    completed: false,
  },
]

interface TaskListProps {
  onXPGain?: (xp: number) => void
}

export function TaskList({ onXPGain }: TaskListProps) {
  const [tasks, setTasks] = useState(initialTasks)
  const completedCount = tasks.filter(t => t.completed).length

  const handleComplete = (taskId: string) => {
    setTasks(prev => prev.map(task => {
      if (task.id === taskId && !task.completed) {
        onXPGain?.(task.xp)
        return { ...task, completed: true }
      }
      return task
    }))
  }

  return (
    <section className="px-4 py-4">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-base">📋</span>
          <h2 className="text-[15px] font-semibold text-[#101828]">今日任务</h2>
          <span className="text-[12px] text-[#667085]">
            {completedCount}/{tasks.length} 已完成
          </span>
        </div>
        <button className="text-xs text-[#12B76A] font-medium flex items-center gap-0.5">
          全部
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Task Cards */}
      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`
              bg-white rounded-2xl border p-4 transition-all duration-200
              ${task.completed 
                ? "border-[#D1FADF] bg-[#ECFDF3]/30" 
                : "border-[#E4E7EC]"
              }
            `}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                {/* Type Badge */}
                <span 
                  className="inline-block px-2 py-0.5 rounded-full text-[10px] font-medium mb-2"
                  style={{ 
                    backgroundColor: `${task.typeColor}15`,
                    color: task.typeColor 
                  }}
                >
                  {task.type}
                </span>

                {/* Title */}
                <h3 className={`text-[14px] font-medium mb-2 ${task.completed ? "text-[#667085] line-through" : "text-[#101828]"}`}>
                  {task.title}
                </h3>

                {/* Meta */}
                <div className="flex items-center gap-3 text-[12px] text-[#667085]">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {task.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {task.progress}
                  </span>
                </div>
              </div>

              {/* Right: XP + Action */}
              <div className="flex flex-col items-end gap-2">
                <span className="flex items-center gap-1 text-[12px] font-semibold text-[#12B76A]">
                  <Zap className="w-3.5 h-3.5" />
                  +{task.xp} XP
                </span>

                {task.completed ? (
                  <div className="w-9 h-9 rounded-full bg-[#12B76A] flex items-center justify-center">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                ) : (
                  <button
                    onClick={() => handleComplete(task.id)}
                    className="px-4 py-2 bg-[#12B76A] text-white text-[12px] font-medium rounded-full hover:bg-[#0E9F5A] transition-colors"
                  >
                    去完成
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
