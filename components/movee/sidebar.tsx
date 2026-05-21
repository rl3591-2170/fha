"use client"

import { useState } from "react"
import { 
  Home, 
  Target, 
  ClipboardList, 
  Map, 
  Users, 
  Trophy, 
  ShoppingBag,
  Zap,
  Coins
} from "lucide-react"

interface SidebarProps {
  totalXP: number
  coins: number
  currentSection: string
  onSectionChange: (section: string) => void
}

const navItems = [
  { id: "home", label: "首页", icon: Home },
  { id: "rhythm", label: "节奏画像", icon: Target },
  { id: "tasks", label: "今日任务", icon: ClipboardList, badge: 4 },
  { id: "campus", label: "校园热度", icon: Map },
  { id: "team", label: "小队挑战", icon: Users },
  { id: "achievements", label: "成就中心", icon: Trophy },
  { id: "shop", label: "奖励商城", icon: ShoppingBag },
]

export function Sidebar({ totalXP, coins, currentSection, onSectionChange }: SidebarProps) {
  const [collapsed] = useState(false)
  const nextLevelXP = 1500
  const xpProgress = (totalXP / nextLevelXP) * 100

  return (
    <aside className="hidden lg:flex flex-col h-screen w-[220px] bg-white border-r border-[#E4E7EC] sticky top-0">
      {/* Logo */}
      <div className="h-16 flex items-center px-5 border-b border-[#E4E7EC]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#12B76A] flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M12 4L4 8L12 12L20 8L12 4Z" fill="white"/>
              <path d="M4 12L12 16L20 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M4 16L12 20L20 16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <span className="font-bold text-[#101828] text-lg">Movee</span>
            <p className="text-[10px] text-[#667085] -mt-0.5">让运动更有趣</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto sidebar-scroll">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = currentSection === item.id
            return (
              <li key={item.id}>
                <button
                  onClick={() => onSectionChange(item.id)}
                  className={`
                    w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors relative
                    ${isActive 
                      ? "bg-[#ECFDF3] text-[#12B76A] font-medium" 
                      : "text-[#667085] hover:bg-[#F9FAFB] hover:text-[#344054]"
                    }
                  `}
                >
                  <Icon className="w-[18px] h-[18px] flex-shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                  {item.badge && (
                    <span className="ml-auto w-5 h-5 rounded-full bg-[#12B76A] text-white text-[10px] flex items-center justify-center font-medium">
                      {item.badge}
                    </span>
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* User Profile */}
      <div className="px-4 py-3 border-t border-[#E4E7EC]">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#12B76A] to-[#0E9F5A] flex items-center justify-center text-white text-sm font-medium">
            鹿
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-[#101828]">小鹿同学</div>
            <div className="text-xs text-[#12B76A]">Lv.12 逛逛人</div>
          </div>
        </div>
      </div>

      {/* XP & Coins */}
      <div className="px-4 py-3 border-t border-[#E4E7EC] space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#F79009]/10 flex items-center justify-center flex-shrink-0">
            <Coins className="w-4 h-4 text-[#F79009]" />
          </div>
          <div className="flex-1">
            <div className="text-xs text-[#667085]">Movee Coins</div>
            <div className="text-sm font-semibold text-[#101828]">{coins}</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#12B76A]/10 flex items-center justify-center flex-shrink-0">
            <Zap className="w-4 h-4 text-[#12B76A]" />
          </div>
          <div className="flex-1">
            <div className="text-xs text-[#667085]">经验值 XP</div>
            <div className="text-sm font-semibold text-[#101828]">{totalXP.toLocaleString()}</div>
          </div>
        </div>
        {/* XP Progress */}
        <div>
          <div className="flex justify-between text-[10px] text-[#667085] mb-1">
            <span>距下一级还差 {nextLevelXP - totalXP} XP</span>
          </div>
          <div className="h-1.5 bg-[#E4E7EC] rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#12B76A] rounded-full transition-all"
              style={{ width: `${xpProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Invite Card */}
      <div className="p-4">
        <div className="bg-gradient-to-br from-[#ECFDF3] to-[#D1FADF] rounded-xl p-3">
          <div className="flex gap-3">
            <div className="flex-1">
              <div className="text-sm font-medium text-[#101828] mb-1">邀请好友</div>
              <div className="text-[10px] text-[#667085] mb-2">一起动起来！</div>
              <button className="px-3 py-1.5 bg-[#12B76A] text-white text-xs rounded-lg hover:bg-[#0E9F5A] transition-colors">
                去邀请
              </button>
            </div>
            <div className="w-14 h-14 flex items-center justify-center">
              <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
                <ellipse cx="18" cy="20" rx="8" ry="10" fill="#12B76A"/>
                <ellipse cx="32" cy="20" rx="8" ry="10" fill="#0E9F5A"/>
                <ellipse cx="18" cy="32" rx="4" ry="6" fill="#12B76A"/>
                <ellipse cx="32" cy="32" rx="4" ry="6" fill="#0E9F5A"/>
                <circle cx="16" cy="18" r="2" fill="white"/>
                <circle cx="30" cy="18" r="2" fill="white"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
