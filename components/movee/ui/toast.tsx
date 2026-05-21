"use client"

import { Check, Zap } from "lucide-react"
import { useEffect, useState } from "react"

interface ToastProps {
  message: string
  xp?: number
  visible: boolean
  onHide: () => void
}

export function Toast({ message, xp, visible, onHide }: ToastProps) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (visible) {
      setShow(true)
      const timer = setTimeout(() => {
        setShow(false)
        setTimeout(onHide, 300)
      }, 1800)
      return () => clearTimeout(timer)
    }
  }, [visible, onHide])

  if (!visible && !show) return null

  return (
    <div 
      className={`
        fixed top-20 left-1/2 -translate-x-1/2 z-[100] 
        transition-all duration-300
        ${show ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}
      `}
    >
      <div className="bg-[#101828] text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3">
        <div className="w-7 h-7 rounded-full bg-[#12B76A]/20 flex items-center justify-center">
          <Check className="w-4 h-4 text-[#12B76A]" />
        </div>
        <span className="text-[13px] font-medium">{message}</span>
        {xp && (
          <span className="flex items-center gap-1 text-[13px] font-bold text-[#12B76A] bg-[#12B76A]/10 px-2 py-0.5 rounded-full">
            <Zap className="w-3 h-3" />
            +{xp} XP
          </span>
        )}
      </div>
    </div>
  )
}

// XP Floating Badge
interface XPBadgeProps {
  xp: number
  visible: boolean
}

export function XPFloatingBadge({ xp, visible }: XPBadgeProps) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (visible) {
      setShow(true)
      const timer = setTimeout(() => setShow(false), 1500)
      return () => clearTimeout(timer)
    }
  }, [visible])

  if (!show) return null

  return (
    <div 
      className={`
        fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[90]
        pointer-events-none transition-all duration-500
        ${show ? "opacity-100 scale-100" : "opacity-0 scale-150"}
      `}
    >
      <div className="bg-[#12B76A] text-white px-6 py-4 rounded-2xl shadow-2xl">
        <span className="text-[24px] font-bold flex items-center gap-2">
          <Zap className="w-6 h-6" />
          +{xp} XP
        </span>
      </div>
    </div>
  )
}
