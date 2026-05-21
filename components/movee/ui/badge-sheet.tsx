"use client"

import { X } from "lucide-react"

interface BadgeSheetProps {
  badge: {
    id: string
    name: string
    unlocked: boolean
    color: string
    requirement: string
    progress: { current: number; total: number }
    description: string
  } | null
  onClose: () => void
}

export function BadgeSheet({ badge, onClose }: BadgeSheetProps) {
  if (!badge) return null

  const progressPercent = (badge.progress.current / badge.progress.total) * 100

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/40 z-[100] animate-in fade-in duration-200"
        onClick={onClose}
      />
      
      {/* Sheet */}
      <div className="fixed bottom-0 left-0 right-0 z-[101] animate-in slide-in-from-bottom duration-300">
        <div className="max-w-lg mx-auto bg-white rounded-t-3xl p-6 pb-10">
          {/* Handle */}
          <div className="w-10 h-1 bg-[#E4E7EC] rounded-full mx-auto mb-4" />
          
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#F2F4F7] flex items-center justify-center"
          >
            <X className="w-4 h-4 text-[#667085]" />
          </button>

          {/* Badge Icon */}
          <div className="flex justify-center mb-4">
            <div 
              className={`w-20 h-20 rounded-2xl flex items-center justify-center ${!badge.unlocked && "opacity-50"}`}
              style={{ backgroundColor: `${badge.color}15` }}
            >
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="18" stroke={badge.color} strokeWidth="3" fill={`${badge.color}20`} />
                {badge.unlocked ? (
                  <path d="M16 24L22 30L32 18" stroke={badge.color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                ) : (
                  <path d="M24 16v8M24 28v2" stroke={badge.color} strokeWidth="3" strokeLinecap="round" />
                )}
              </svg>
            </div>
          </div>

          {/* Badge Name */}
          <h3 className="text-[20px] font-bold text-[#101828] text-center mb-1">
            {badge.name}
          </h3>
          
          {/* Requirement */}
          <p className="text-[13px] text-[#667085] text-center mb-4">
            {badge.requirement}
          </p>

          {/* Progress */}
          <div className="bg-[#F9FAFB] rounded-2xl p-4 mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[12px] text-[#667085]">当前进度</span>
              <span className="text-[13px] font-semibold" style={{ color: badge.color }}>
                {badge.progress.current}/{badge.progress.total}
              </span>
            </div>
            <div className="h-2 bg-[#E4E7EC] rounded-full overflow-hidden">
              <div 
                className="h-full rounded-full transition-all duration-500"
                style={{ 
                  width: `${progressPercent}%`,
                  backgroundColor: badge.color 
                }}
              />
            </div>
          </div>

          {/* Description */}
          <p className="text-[13px] text-[#667085] text-center leading-relaxed">
            {badge.description}
          </p>

          {/* Status Button */}
          <button 
            className={`
              w-full mt-6 py-3.5 rounded-xl text-[15px] font-semibold transition-all
              ${badge.unlocked 
                ? "bg-[#ECFDF3] text-[#12B76A]" 
                : "bg-[#12B76A] text-white active:scale-[0.98]"
              }
            `}
          >
            {badge.unlocked ? "已解锁" : "继续努力"}
          </button>
        </div>
      </div>
    </>
  )
}
