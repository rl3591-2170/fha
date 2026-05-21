"use client"

import { useState, useRef } from "react"
import { ChevronRight, Check, Sparkles } from "lucide-react"
import { MoveeAvatar, type RhythmProfileType } from "./movee-avatar"

const profiles: {
  id: RhythmProfileType
  name: string
  type: string
  color: string
  bgGradient: string
  description: string
  tags: string[]
  personality: string
}[] = [
  {
    id: "guangguang",
    name: "逛逛人",
    type: "社交驱动型",
    color: "#12B76A",
    bgGradient: "from-[#E6F9EF] to-[#D0F4E4]",
    description: "喜欢和朋友一起运动",
    tags: ["社交达人", "氛围组"],
    personality: "运动是为了相聚"
  },
  {
    id: "yeye",
    name: "夜夜人",
    type: "夜间活跃型",
    color: "#7B61FF",
    bgGradient: "from-[#F0ECFD] to-[#E4DCFB]",
    description: "喜欢夜跑，享受安静",
    tags: ["夜跑爱好者", "夜猫子"],
    personality: "夜晚是我的主场"
  },
  {
    id: "wenwen",
    name: "稳稳人",
    type: "稳定恢复型",
    color: "#2F80ED",
    bgGradient: "from-[#E8F4FD] to-[#D0E8FB]",
    description: "低压力，重恢复",
    tags: ["稳步前进", "恢复优先"],
    personality: "慢慢来，更健康"
  },
  {
    id: "chongchong",
    name: "冲冲人",
    type: "目标冲刺型",
    color: "#FF7A1A",
    bgGradient: "from-[#FEF3E7] to-[#FDE8D3]",
    description: "热爱挑战和目标",
    tags: ["挑战自我", "冲刺达人"],
    personality: "目标在前，全力以赴"
  },
]

interface RhythmCarouselProps {
  onProfileChange?: (profileId: RhythmProfileType) => void
}

export function RhythmCarousel({ onProfileChange }: RhythmCarouselProps = {}) {
  const [selectedId, setSelectedId] = useState<RhythmProfileType>("guangguang")
  
  const handleSelect = (id: RhythmProfileType) => {
    setSelectedId(id)
    onProfileChange?.(id)
  }
  const scrollRef = useRef<HTMLDivElement>(null)
  const selectedProfile = profiles.find(p => p.id === selectedId)

  return (
    <section className="px-4 py-4">
      {/* Section Header - Habitat styled */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div 
            className="w-6 h-6 rounded-lg flex items-center justify-center"
            style={{ 
              background: `linear-gradient(135deg, ${selectedProfile?.color || '#12B76A'} 0%, ${selectedProfile?.color || '#12B76A'}dd 100%)` 
            }}
          >
            <Sparkles className="w-3.5 h-3.5 text-white" />
          </div>
          <h2 className="text-[15px] font-semibold text-foreground">你的 Motion Bean</h2>
        </div>
        <button 
          className="text-xs font-medium flex items-center gap-0.5"
          style={{ color: selectedProfile?.color || '#12B76A' }}
        >
          重新测试
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Current Profile Badge - Habitat styled */}
      {selectedProfile && (
        <div 
          className={`mb-3 px-4 py-3 rounded-2xl flex items-center gap-3 bg-gradient-to-r ${selectedProfile.bgGradient}`}
          style={{ boxShadow: `0 4px 16px ${selectedProfile.color}15` }}
        >
          <div 
            className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: selectedProfile.color }}
          >
            <Check className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[14px] font-semibold" style={{ color: selectedProfile.color }}>
                {selectedProfile.name}
              </span>
              <span className="text-[11px] text-muted-foreground">
                {selectedProfile.type}
              </span>
            </div>
            <p className="text-[12px] text-muted-foreground mt-0.5">
              &ldquo;{selectedProfile.personality}&rdquo;
            </p>
          </div>
        </div>
      )}

      {/* Horizontal Carousel - Floating island style */}
      <div 
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {profiles.map((profile) => {
          const isSelected = selectedId === profile.id
          return (
            <button
              key={profile.id}
              onClick={() => handleSelect(profile.id)}
              className={`
                relative flex-shrink-0 w-[140px] snap-start
                rounded-2xl p-3 text-left transition-all duration-300
                ${isSelected 
                  ? "floating-island" 
                  : "bg-card border border-border hover:shadow-md"
                }
              `}
              style={{ 
                boxShadow: isSelected ? `0 8px 24px ${profile.color}20, 0 4px 12px ${profile.color}15` : undefined,
                border: isSelected ? `2px solid ${profile.color}` : undefined,
                background: isSelected ? `linear-gradient(135deg, white 0%, ${profile.color}08 100%)` : undefined,
              }}
            >
              {/* Selected Check */}
              {isSelected && (
                <div 
                  className="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: profile.color }}
                >
                  <Check className="w-3 h-3 text-white" />
                </div>
              )}

              {/* Mascot Avatar with breathing animation */}
              <div className={`flex justify-center mb-2 ${isSelected ? 'animate-bean-breathe' : ''}`}>
                <MoveeAvatar variant={profile.id} size="xl" />
              </div>

              {/* Info */}
              <p 
                className="text-[14px] font-semibold text-center mb-0.5"
                style={{ color: profile.color }}
              >
                {profile.name}
              </p>
              <p className="text-[10px] text-muted-foreground text-center mb-2">
                {profile.type}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap justify-center gap-1">
                {profile.tags.slice(0, 2).map((tag) => (
                  <span 
                    key={tag}
                    className={`px-2 py-0.5 rounded-full text-[9px] font-medium bg-gradient-to-r ${profile.bgGradient}`}
                    style={{ color: profile.color }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </button>
          )
        })}
      </div>

      {/* Stats Footer - Habitat styled */}
      <div className="mt-3 flex items-center justify-between text-[11px] text-muted-foreground">
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-energy-pulse" />
          已匹配 14 天
        </span>
        <span>任务完成率 <span className="font-medium text-primary">86%</span></span>
      </div>
    </section>
  )
}
