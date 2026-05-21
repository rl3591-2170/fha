"use client"

import { Bell, Calendar, Zap, Coins } from "lucide-react"

interface MobileHeaderProps {
  totalXP: number
  coins: number
}

export function MobileHeader({ totalXP, coins }: MobileHeaderProps) {
  return (
    <header className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#E4E7EC]">
      <div className="flex items-center justify-between px-4 h-14">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#12B76A] flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 4L4 8L12 12L20 8L12 4Z" fill="white"/>
              <path d="M4 12L12 16L20 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M4 16L12 20L20 16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="font-bold text-[#101828]">Movee</span>
        </div>

        {/* Stats & Actions */}
        <div className="flex items-center gap-2">
          {/* XP */}
          <div className="flex items-center gap-1 px-2 py-1 bg-[#ECFDF3] rounded-lg">
            <Zap className="w-3.5 h-3.5 text-[#12B76A]" />
            <span className="text-xs font-semibold text-[#12B76A]">{totalXP.toLocaleString()}</span>
          </div>
          
          {/* Coins */}
          <div className="flex items-center gap-1 px-2 py-1 bg-[#FFF6ED] rounded-lg">
            <Coins className="w-3.5 h-3.5 text-[#F79009]" />
            <span className="text-xs font-semibold text-[#F79009]">{coins}</span>
          </div>

          {/* Notification */}
          <button className="p-1.5 hover:bg-[#F9FAFB] rounded-lg">
            <Bell className="w-5 h-5 text-[#667085]" />
          </button>

          {/* Sign in */}
          <button className="flex items-center gap-1 px-2.5 py-1.5 bg-[#12B76A] text-white text-xs font-medium rounded-lg hover:bg-[#0E9F5A] transition-colors">
            <Calendar className="w-3.5 h-3.5" />
            签到
          </button>
        </div>
      </div>
    </header>
  )
}
