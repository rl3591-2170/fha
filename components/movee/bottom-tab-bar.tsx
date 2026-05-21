"use client"

import { Home, Compass, Activity, Users, User } from "lucide-react"

interface BottomTabBarProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

// Updated tab names for Motion Habitat worldview
const tabs = [
  { id: "home", label: "栖息地", icon: Home, badge: false },
  { id: "tasks", label: "探索", icon: Compass, badge: true, badgeCount: 4 },
  { id: "campus", label: "脉动", icon: Activity, badge: false },
  { id: "team", label: "部落", icon: Users, badge: false },
  { id: "me", label: "档案", icon: User, badge: false },
]

export function BottomTabBar({ activeTab, onTabChange }: BottomTabBarProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-sm border-t border-border pb-safe">
      <div className="flex items-center justify-around h-14 max-w-lg mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`
                flex flex-col items-center justify-center gap-0.5 flex-1 h-full
                transition-all duration-200 active:scale-90
                ${isActive ? "text-primary" : "text-muted-foreground"}
              `}
            >
              <div className="relative">
                <Icon 
                  className={`w-5 h-5 transition-all ${isActive ? "stroke-[2.5]" : "stroke-[1.5]"}`} 
                />
                {/* Active indicator dot */}
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary" />
                )}
                {/* Badge for tasks */}
                {tab.badge && tab.badgeCount && !isActive && (
                  <span className="absolute -top-1 -right-2 min-w-[14px] h-[14px] bg-accent text-white text-[9px] font-bold rounded-full flex items-center justify-center px-0.5">
                    {tab.badgeCount}
                  </span>
                )}
              </div>
              <span className={`text-[10px] ${isActive ? "font-semibold" : "font-medium"}`}>
                {tab.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
