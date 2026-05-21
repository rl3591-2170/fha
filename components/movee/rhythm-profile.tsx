"use client"

import { useState } from "react"
import { Sparkles, Check } from "lucide-react"

// 糖豆人风格 - 更成熟可爱但不幼稚
function ProfileMascot({ 
  type, 
  className = "" 
}: { 
  type: "social" | "night" | "steady" | "sprint"
  className?: string 
}) {
  const configs = {
    social: {
      primary: "#12B76A",
      secondary: "#0E9F5A",
      accent: "#D1FADF"
    },
    night: {
      primary: "#7B61FF", 
      secondary: "#6B4EE6",
      accent: "#E9E5FF"
    },
    steady: {
      primary: "#2F80ED",
      secondary: "#1A6DD4", 
      accent: "#D6E8FF"
    },
    sprint: {
      primary: "#FF7A1A",
      secondary: "#E66A0A",
      accent: "#FFE4D6"
    }
  }
  
  const c = configs[type]
  
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none">
      {/* 身体阴影 */}
      <ellipse cx="32" cy="58" rx="16" ry="4" fill="#E4E7EC" opacity="0.5"/>
      
      {type === "social" && (
        <>
          {/* 身体 - 圆润豆子形 */}
          <ellipse cx="32" cy="34" rx="18" ry="22" fill={c.primary}/>
          {/* 高光 */}
          <ellipse cx="26" cy="26" rx="4" ry="6" fill={c.accent} opacity="0.4"/>
          {/* 眼睛 */}
          <ellipse cx="26" cy="30" rx="4" ry="5" fill="white"/>
          <ellipse cx="38" cy="30" rx="4" ry="5" fill="white"/>
          <circle cx="27" cy="31" r="2" fill="#1E1E1E"/>
          <circle cx="39" cy="31" r="2" fill="#1E1E1E"/>
          {/* 微笑 */}
          <path d="M26 38 Q32 42 38 38" stroke={c.secondary} strokeWidth="2" fill="none" strokeLinecap="round"/>
          {/* 腿 */}
          <ellipse cx="26" cy="54" rx="5" ry="6" fill={c.secondary}/>
          <ellipse cx="38" cy="54" rx="5" ry="6" fill={c.secondary}/>
          {/* 挥手的手臂 */}
          <ellipse cx="12" cy="32" rx="4" ry="7" fill={c.primary} transform="rotate(-20 12 32)"/>
          <ellipse cx="52" cy="36" rx="4" ry="7" fill={c.primary} transform="rotate(15 52 36)"/>
        </>
      )}
      
      {type === "night" && (
        <>
          {/* 身体 - 前倾跑步 */}
          <ellipse cx="34" cy="34" rx="17" ry="21" fill={c.primary} transform="rotate(8 34 34)"/>
          {/* 高光 */}
          <ellipse cx="28" cy="26" rx="4" ry="5" fill={c.accent} opacity="0.4"/>
          {/* 眼睛 - 专注表情 */}
          <ellipse cx="28" cy="30" rx="3.5" ry="4.5" fill="white"/>
          <ellipse cx="40" cy="30" rx="3.5" ry="4.5" fill="white"/>
          <circle cx="29" cy="31" r="2" fill="#1E1E1E"/>
          <circle cx="41" cy="31" r="2" fill="#1E1E1E"/>
          {/* 微笑 */}
          <path d="M29 37 Q34 40 39 37" stroke={c.secondary} strokeWidth="1.5" fill="none" strokeLinecap="round"/>
          {/* 腿 - 跑步姿态 */}
          <ellipse cx="24" cy="52" rx="5" ry="7" fill={c.secondary} transform="rotate(-20 24 52)"/>
          <ellipse cx="42" cy="54" rx="5" ry="6" fill={c.secondary} transform="rotate(15 42 54)"/>
          {/* 手臂 - 摆动 */}
          <ellipse cx="16" cy="28" rx="4" ry="6" fill={c.primary} transform="rotate(-40 16 28)"/>
          <ellipse cx="50" cy="40" rx="4" ry="6" fill={c.primary} transform="rotate(25 50 40)"/>
          {/* 星星装饰 */}
          <circle cx="8" cy="16" r="2" fill={c.primary} opacity="0.6"/>
          <circle cx="56" cy="12" r="1.5" fill={c.primary} opacity="0.4"/>
          <circle cx="52" cy="20" r="1" fill={c.primary} opacity="0.3"/>
        </>
      )}
      
      {type === "steady" && (
        <>
          {/* 身体 - 放松站姿 */}
          <ellipse cx="32" cy="34" rx="18" ry="22" fill={c.primary}/>
          {/* 高光 */}
          <ellipse cx="26" cy="26" rx="4" ry="6" fill={c.accent} opacity="0.4"/>
          {/* 眼睛 - 放松眯眼 */}
          <path d="M23 30 Q26 28 29 30" stroke="#1E1E1E" strokeWidth="2" fill="none" strokeLinecap="round"/>
          <path d="M35 30 Q38 28 41 30" stroke="#1E1E1E" strokeWidth="2" fill="none" strokeLinecap="round"/>
          {/* 满足微笑 */}
          <path d="M26 38 Q32 43 38 38" stroke={c.secondary} strokeWidth="2" fill="none" strokeLinecap="round"/>
          {/* 腮红 */}
          <ellipse cx="22" cy="36" rx="3" ry="2" fill={c.accent} opacity="0.6"/>
          <ellipse cx="42" cy="36" rx="3" ry="2" fill={c.accent} opacity="0.6"/>
          {/* 腿 - 稳定站立 */}
          <ellipse cx="26" cy="54" rx="5" ry="6" fill={c.secondary}/>
          <ellipse cx="38" cy="54" rx="5" ry="6" fill={c.secondary}/>
          {/* 手臂 - 叉腰放松 */}
          <ellipse cx="13" cy="38" rx="4" ry="6" fill={c.primary}/>
          <ellipse cx="51" cy="38" rx="4" ry="6" fill={c.primary}/>
        </>
      )}
      
      {type === "sprint" && (
        <>
          {/* 身体 - 强烈前倾冲刺 */}
          <ellipse cx="36" cy="32" rx="16" ry="20" fill={c.primary} transform="rotate(18 36 32)"/>
          {/* 高光 */}
          <ellipse cx="30" cy="24" rx="4" ry="5" fill={c.accent} opacity="0.4"/>
          {/* 眼睛 - 专注坚定 */}
          <ellipse cx="30" cy="28" rx="3.5" ry="4" fill="white"/>
          <ellipse cx="42" cy="26" rx="3.5" ry="4" fill="white"/>
          <circle cx="31" cy="29" r="2" fill="#1E1E1E"/>
          <circle cx="43" cy="27" r="2" fill="#1E1E1E"/>
          {/* 自信微笑 */}
          <path d="M31 34 Q36 37 41 33" stroke={c.secondary} strokeWidth="1.5" fill="none" strokeLinecap="round"/>
          {/* 腿 - 大步冲刺 */}
          <ellipse cx="20" cy="50" rx="5" ry="7" fill={c.secondary} transform="rotate(-35 20 50)"/>
          <ellipse cx="44" cy="54" rx="5" ry="6" fill={c.secondary} transform="rotate(25 44 54)"/>
          {/* 手臂 - 大幅摆动 */}
          <ellipse cx="14" cy="22" rx="4" ry="6" fill={c.primary} transform="rotate(-55 14 22)"/>
          <ellipse cx="52" cy="42" rx="4" ry="6" fill={c.primary} transform="rotate(40 52 42)"/>
          {/* 速度线 */}
          <line x1="2" y1="30" x2="8" y2="30" stroke={c.primary} strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
          <line x1="0" y1="36" x2="7" y2="36" stroke={c.primary} strokeWidth="2" strokeLinecap="round" opacity="0.3"/>
          <line x1="3" y1="42" x2="9" y2="42" stroke={c.primary} strokeWidth="1.5" strokeLinecap="round" opacity="0.2"/>
        </>
      )}
    </svg>
  )
}

const profiles = [
  {
    id: "social" as const,
    name: "逛逛人",
    type: "社交驱动型",
    desc: "喜欢和朋友一起运动，享受互动和陪伴的快乐",
    tags: ["社交达人", "氛围组"],
    color: "#12B76A",
    bgColor: "#ECFDF3",
  },
  {
    id: "night" as const,
    name: "夜夜人", 
    type: "夜间活跃型",
    desc: "夜晚更有精力，适合夜跑和睡前放松",
    tags: ["夜跑爱好者", "夜猫子"],
    color: "#7B61FF",
    bgColor: "#F4F3FF",
  },
  {
    id: "steady" as const,
    name: "稳稳人",
    type: "稳定恢复型", 
    desc: "不追求强度，重在规律和身心平衡",
    tags: ["稳步前进", "恢复优先"],
    color: "#2F80ED",
    bgColor: "#EFF8FF",
  },
  {
    id: "sprint" as const,
    name: "冲冲人",
    type: "目标冲刺型",
    desc: "喜欢挑战和竞争，适合限时任务冲刺",
    tags: ["挑战自我", "冲刺达人"],
    color: "#FF7A1A",
    bgColor: "#FFF6ED",
  },
]

export function RhythmProfile() {
  const [activeProfile] = useState<"social" | "night" | "steady" | "sprint">("social")
  const currentProfile = profiles.find(p => p.id === activeProfile)!

  return (
    <section className="bg-white border border-[#E4E7EC] rounded-2xl p-5 mb-4">
      {/* 标题区 */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#ECFDF3] flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-[#12B76A]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-semibold text-[#101828]">你的 AI 运动节奏画像</h2>
              <span 
                className="text-xs px-2 py-0.5 rounded-full font-medium"
                style={{ backgroundColor: currentProfile.bgColor, color: currentProfile.color }}
              >
                {currentProfile.name}
              </span>
            </div>
            <p className="text-xs text-[#667085] mt-0.5">
              {currentProfile.type}，{currentProfile.desc}
            </p>
          </div>
        </div>
        <button className="px-3 py-1.5 text-xs text-[#12B76A] font-medium bg-[#ECFDF3] hover:bg-[#D1FADF] rounded-lg transition-colors">
          重新测试
        </button>
      </div>

      {/* 四个画像卡片 - 2x2 网格 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {profiles.map((profile) => {
          const isActive = profile.id === activeProfile
          return (
            <button
              key={profile.id}
              className={`
                relative p-3 rounded-xl text-left transition-all
                ${isActive 
                  ? "bg-white border-2 shadow-sm" 
                  : "bg-[#F9FAFB] border border-[#E4E7EC] hover:bg-white hover:shadow-sm"
                }
              `}
              style={{
                borderColor: isActive ? profile.color : undefined,
              }}
            >
              {/* 选中标记 */}
              {isActive && (
                <div 
                  className="absolute -top-2 -right-2 w-5 h-5 rounded-full flex items-center justify-center text-white shadow-sm"
                  style={{ backgroundColor: profile.color }}
                >
                  <Check className="w-3 h-3" />
                </div>
              )}
              
              {/* 糖豆人头像 */}
              <div className="flex justify-center mb-2">
                <div 
                  className="w-16 h-16 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: profile.bgColor }}
                >
                  <ProfileMascot type={profile.id} className="w-14 h-14" />
                </div>
              </div>
              
              {/* 名称 */}
              <div 
                className="text-sm font-semibold text-center mb-0.5"
                style={{ color: profile.color }}
              >
                {profile.name}
              </div>
              {/* 类型 */}
              <div className="text-[10px] text-[#667085] text-center mb-2">
                {profile.type}
              </div>
              
              {/* 标签 */}
              <div className="flex flex-wrap justify-center gap-1">
                {profile.tags.map((tag, i) => (
                  <span 
                    key={i}
                    className="text-[10px] px-1.5 py-0.5 rounded"
                    style={{ 
                      backgroundColor: `${profile.color}12`,
                      color: profile.color 
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}
