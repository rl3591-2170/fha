"use client"

// Movee Avatar System - Fall Guys Style Bean Characters
// 糖豆人体块逻辑：圆润、短肢体、极简、有运动动作、Semi-3D、有品牌感
// 材质：微磨砂、柔和高光、软胶感

interface MoveeAvatarProps {
  variant: 
    // AI节奏画像 IP
    | "guangguang" | "yeye" | "wenwen" | "chongchong"
    // 用户头像系列 - 运动状态变化
    | "bean-run-green" | "bean-run-orange" | "bean-run-blue" | "bean-run-purple"
    | "bean-walk-green" | "bean-walk-pink" | "bean-walk-yellow"
    | "bean-jump-orange" | "bean-jump-blue"
    | "bean-stretch-teal" | "bean-stretch-coral"
    // 配件变化
    | "bean-headband-green" | "bean-headphone-purple" | "bean-cap-orange"
    // 小队头像
    | "team-sunrise" | "team-night" | "team-walk"
  size?: "xs" | "sm" | "md" | "lg" | "xl"
  className?: string
}

const sizeMap = {
  xs: "w-6 h-6",
  sm: "w-8 h-8", 
  md: "w-10 h-10",
  lg: "w-12 h-12",
  xl: "w-16 h-16",
}

// 基础糖豆人体块 - Fall Guys Style
function BeanBody({ 
  bodyColor, 
  highlightColor,
  action = "stand",
  accessory,
  eyeStyle = "normal"
}: { 
  bodyColor: string
  highlightColor: string
  action?: "stand" | "run" | "walk" | "jump" | "stretch"
  accessory?: "headband" | "headphone" | "cap" | "bottle" | null
  eyeStyle?: "normal" | "happy" | "determined" | "sleepy" | "peaceful"
}) {
  // 根据动作调整身体倾斜
  const bodyRotate = action === "run" ? -12 : action === "walk" ? -5 : action === "jump" ? 0 : 0
  const armPose = action === "run" ? "running" : action === "jump" ? "up" : "down"
  
  return (
    <g>
      <defs>
        {/* Semi-3D 渐变 */}
        <radialGradient id={`body-grad-${bodyColor}`} cx="35%" cy="25%" r="70%">
          <stop offset="0%" stopColor={highlightColor}/>
          <stop offset="60%" stopColor={bodyColor}/>
          <stop offset="100%" stopColor={bodyColor} stopOpacity="0.85"/>
        </radialGradient>
        {/* 磨砂高光 */}
        <radialGradient id="bean-highlight" cx="30%" cy="20%" r="50%">
          <stop offset="0%" stopColor="white" stopOpacity="0.5"/>
          <stop offset="100%" stopColor="white" stopOpacity="0"/>
        </radialGradient>
        {/* 阴影 */}
        <filter id="bean-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="1.5"/>
          <feOffset dy="2"/>
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.15"/>
          </feComponentTransfer>
          <feMerge>
            <feMergeNode/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* 主体 - 糖豆人形状 */}
      <g filter="url(#bean-shadow)" transform={`rotate(${bodyRotate} 16 16)`}>
        {/* 身体 - 椭圆胶囊形 */}
        <ellipse cx="16" cy="18" rx="9" ry="11" fill={`url(#body-grad-${bodyColor})`}/>
        {/* 头部 - 圆形，与身体融合 */}
        <circle cx="16" cy="10" r="7" fill={`url(#body-grad-${bodyColor})`}/>
        {/* 连接处平滑 */}
        <ellipse cx="16" cy="12" rx="6" ry="3" fill={bodyColor}/>
        
        {/* 手臂 - 短圆润 */}
        {armPose === "running" ? (
          <>
            <ellipse cx="8" cy="14" rx="3" ry="2" fill={bodyColor} transform="rotate(-30 8 14)"/>
            <ellipse cx="24" cy="18" rx="3" ry="2" fill={bodyColor} transform="rotate(30 24 18)"/>
          </>
        ) : armPose === "up" ? (
          <>
            <ellipse cx="9" cy="11" rx="2.5" ry="2" fill={bodyColor} transform="rotate(-45 9 11)"/>
            <ellipse cx="23" cy="11" rx="2.5" ry="2" fill={bodyColor} transform="rotate(45 23 11)"/>
          </>
        ) : (
          <>
            <ellipse cx="8" cy="17" rx="2.5" ry="2" fill={bodyColor} transform="rotate(-15 8 17)"/>
            <ellipse cx="24" cy="17" rx="2.5" ry="2" fill={bodyColor} transform="rotate(15 24 17)"/>
          </>
        )}
        
        {/* 腿 - 短圆润 */}
        {action === "run" ? (
          <>
            <ellipse cx="13" cy="27" rx="2.5" ry="3" fill={bodyColor} transform="rotate(-25 13 27)"/>
            <ellipse cx="20" cy="26" rx="2.5" ry="3" fill={bodyColor} transform="rotate(15 20 26)"/>
          </>
        ) : action === "jump" ? (
          <>
            <ellipse cx="13" cy="26" rx="2.5" ry="2.5" fill={bodyColor} transform="rotate(-10 13 26)"/>
            <ellipse cx="19" cy="26" rx="2.5" ry="2.5" fill={bodyColor} transform="rotate(10 19 26)"/>
          </>
        ) : (
          <>
            <ellipse cx="13" cy="27" rx="2.5" ry="3" fill={bodyColor}/>
            <ellipse cx="19" cy="27" rx="2.5" ry="3" fill={bodyColor}/>
          </>
        )}
      </g>
      
      {/* 高光层 */}
      <g transform={`rotate(${bodyRotate} 16 16)`}>
        <ellipse cx="13" cy="15" rx="5" ry="7" fill="url(#bean-highlight)"/>
        <circle cx="13" cy="8" r="4" fill="url(#bean-highlight)"/>
      </g>
      
      {/* 眼睛 */}
      <g transform={`rotate(${bodyRotate} 16 16)`}>
        {eyeStyle === "normal" && (
          <>
            <ellipse cx="13" cy="9" rx="1.8" ry="2" fill="white"/>
            <ellipse cx="19" cy="9" rx="1.8" ry="2" fill="white"/>
            <circle cx="13.5" cy="9.5" r="1" fill="#1a1a2e"/>
            <circle cx="19.5" cy="9.5" r="1" fill="#1a1a2e"/>
          </>
        )}
        {eyeStyle === "happy" && (
          <>
            <path d="M11 9 Q13 11 15 9" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
            <path d="M17 9 Q19 11 21 9" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
          </>
        )}
        {eyeStyle === "determined" && (
          <>
            <ellipse cx="13" cy="9" rx="2" ry="2.2" fill="white"/>
            <ellipse cx="19" cy="9" rx="2" ry="2.2" fill="white"/>
            <circle cx="14" cy="9" r="1.2" fill="#1a1a2e"/>
            <circle cx="20" cy="9" r="1.2" fill="#1a1a2e"/>
          </>
        )}
        {eyeStyle === "sleepy" && (
          <>
            <path d="M11 9 L15 9" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            <path d="M17 9 L21 9" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          </>
        )}
        {eyeStyle === "peaceful" && (
          <>
            <path d="M11.5 8.5 Q13 10.5 14.5 8.5" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
            <path d="M17.5 8.5 Q19 10.5 20.5 8.5" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
          </>
        )}
      </g>
      
      {/* 配件 */}
      {accessory === "headband" && (
        <rect x="9" y="5" width="14" height="2" rx="1" fill="white" transform={`rotate(${bodyRotate} 16 16)`}/>
      )}
      {accessory === "headphone" && (
        <g transform={`rotate(${bodyRotate} 16 16)`}>
          <path d="M9 7 Q9 3 16 3 Q23 3 23 7" stroke="#333" strokeWidth="1.5" fill="none"/>
          <circle cx="9" cy="8" r="2" fill="#333"/>
          <circle cx="23" cy="8" r="2" fill="#333"/>
        </g>
      )}
      {accessory === "cap" && (
        <g transform={`rotate(${bodyRotate} 16 16)`}>
          <ellipse cx="16" cy="5" rx="7" ry="3" fill={bodyColor}/>
          <rect x="16" y="3" width="6" height="2" rx="1" fill={bodyColor}/>
        </g>
      )}
    </g>
  )
}

// AI节奏画像专用角色
function RhythmMascot({ type, className }: { type: string; className?: string }) {
  switch (type) {
    case "guangguang":
      return (
        <svg viewBox="0 0 32 32" className={className}>
          <defs>
            <radialGradient id="gg-grad" cx="35%" cy="25%" r="70%">
              <stop offset="0%" stopColor="#6EE7A8"/>
              <stop offset="60%" stopColor="#12B76A"/>
              <stop offset="100%" stopColor="#059669"/>
            </radialGradient>
          </defs>
          {/* 小伙伴轨迹 */}
          <circle cx="6" cy="18" r="3" fill="#12B76A" opacity="0.3"/>
          <circle cx="4" cy="14" r="2" fill="#12B76A" opacity="0.2"/>
          {/* 主体糖豆人 */}
          <BeanBody bodyColor="#12B76A" highlightColor="#6EE7A8" action="walk" eyeStyle="happy"/>
          {/* 小伙伴糖豆人 */}
          <g transform="translate(-7, 2) scale(0.5)">
            <BeanBody bodyColor="#34D399" highlightColor="#A7F3D0" action="walk" eyeStyle="happy"/>
          </g>
        </svg>
      )
    
    case "yeye":
      return (
        <svg viewBox="0 0 32 32" className={className}>
          <defs>
            <radialGradient id="yy-grad" cx="35%" cy="25%" r="70%">
              <stop offset="0%" stopColor="#A78BFA"/>
              <stop offset="60%" stopColor="#7B61FF"/>
              <stop offset="100%" stopColor="#5B21B6"/>
            </radialGradient>
            <filter id="yy-glow">
              <feGaussianBlur stdDeviation="1" result="blur"/>
              <feMerge>
                <feMergeNode in="blur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          {/* 夜光氛围 */}
          <circle cx="16" cy="16" r="14" fill="#7B61FF" opacity="0.1">
            <animate attributeName="r" values="13;15;13" dur="3s" repeatCount="indefinite"/>
          </circle>
          {/* 主体糖豆人 - 微漂浮 */}
          <g>
            <animateTransform attributeName="transform" type="translate" values="0,0;0,-1;0,0" dur="2s" repeatCount="indefinite"/>
            <BeanBody bodyColor="#7B61FF" highlightColor="#A78BFA" action="run" eyeStyle="sleepy"/>
          </g>
          {/* 月牙 */}
          <g filter="url(#yy-glow)">
            <path d="M26 5 A4 4 0 1 1 26 13 A3 3 0 1 0 26 5" fill="#FCD34D"/>
          </g>
          {/* 星星 */}
          <circle cx="5" cy="8" r="1" fill="#E0E7FF" opacity="0.8">
            <animate attributeName="opacity" values="0.5;1;0.5" dur="1.5s" repeatCount="indefinite"/>
          </circle>
          <circle cx="28" cy="22" r="0.8" fill="#E0E7FF" opacity="0.6">
            <animate attributeName="opacity" values="0.4;0.9;0.4" dur="2s" repeatCount="indefinite"/>
          </circle>
        </svg>
      )
    
    case "wenwen":
      return (
        <svg viewBox="0 0 32 32" className={className}>
          <defs>
            <radialGradient id="ww-grad" cx="35%" cy="25%" r="70%">
              <stop offset="0%" stopColor="#67E8F9"/>
              <stop offset="60%" stopColor="#2F80ED"/>
              <stop offset="100%" stopColor="#1D4ED8"/>
            </radialGradient>
          </defs>
          {/* 呼吸波纹 */}
          <circle cx="16" cy="18" r="12" fill="none" stroke="#2F80ED" strokeWidth="0.5" opacity="0.3">
            <animate attributeName="r" values="12;16;12" dur="3s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.3;0;0.3" dur="3s" repeatCount="indefinite"/>
          </circle>
          <circle cx="16" cy="18" r="10" fill="none" stroke="#2F80ED" strokeWidth="0.5" opacity="0.2">
            <animate attributeName="r" values="10;14;10" dur="3s" repeatCount="indefinite" begin="0.5s"/>
          </circle>
          {/* 主体糖豆人 - 放松站姿 */}
          <BeanBody bodyColor="#2F80ED" highlightColor="#67E8F9" action="stand" eyeStyle="peaceful"/>
          {/* 禅意波浪 */}
          <path d="M4 28 Q10 26 16 28 Q22 30 28 28" stroke="#2F80ED" strokeWidth="1" fill="none" opacity="0.3">
            <animate attributeName="d" 
              values="M4 28 Q10 26 16 28 Q22 30 28 28;M4 28 Q10 30 16 28 Q22 26 28 28;M4 28 Q10 26 16 28 Q22 30 28 28" 
              dur="4s" repeatCount="indefinite"/>
          </path>
        </svg>
      )
    
    case "chongchong":
      return (
        <svg viewBox="0 0 32 32" className={className}>
          <defs>
            <radialGradient id="cc-grad" cx="40%" cy="25%" r="65%">
              <stop offset="0%" stopColor="#FDBA74"/>
              <stop offset="60%" stopColor="#FF7A1A"/>
              <stop offset="100%" stopColor="#C2410C"/>
            </radialGradient>
            <linearGradient id="cc-trail" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#FF7A1A" stopOpacity="0"/>
              <stop offset="100%" stopColor="#FF7A1A" stopOpacity="0.4"/>
            </linearGradient>
          </defs>
          {/* 速度尾迹 */}
          <rect x="0" y="12" width="8" height="2" rx="1" fill="url(#cc-trail)">
            <animate attributeName="width" values="6;10;6" dur="0.5s" repeatCount="indefinite"/>
          </rect>
          <rect x="2" y="16" width="6" height="1.5" rx="0.75" fill="url(#cc-trail)">
            <animate attributeName="width" values="4;8;4" dur="0.5s" repeatCount="indefinite" begin="0.1s"/>
          </rect>
          <rect x="1" y="20" width="5" height="1.5" rx="0.75" fill="url(#cc-trail)">
            <animate attributeName="width" values="3;7;3" dur="0.5s" repeatCount="indefinite" begin="0.2s"/>
          </rect>
          {/* 主体糖豆人 - 冲刺姿态 */}
          <g transform="translate(2, 0)">
            <BeanBody bodyColor="#FF7A1A" highlightColor="#FDBA74" action="run" eyeStyle="determined"/>
          </g>
          {/* XP火花 */}
          <g>
            <path d="M27 6 L29 4 L28 7 L30 6" stroke="#FCD34D" strokeWidth="1" fill="none" strokeLinecap="round">
              <animate attributeName="opacity" values="0.6;1;0.6" dur="0.4s" repeatCount="indefinite"/>
            </path>
            <path d="M28 12 L30 10 L29 13" stroke="#FCD34D" strokeWidth="0.8" fill="none" strokeLinecap="round">
              <animate attributeName="opacity" values="0.4;1;0.4" dur="0.5s" repeatCount="indefinite" begin="0.2s"/>
            </path>
          </g>
        </svg>
      )
    
    default:
      return null
  }
}

// 用户头像 SVG
function UserAvatarSVG({ variant }: { variant: string }) {
  const configs: Record<string, { bodyColor: string; highlightColor: string; action: "stand" | "run" | "walk" | "jump" | "stretch"; accessory?: "headband" | "headphone" | "cap"; eyeStyle: "normal" | "happy" | "determined" | "sleepy" | "peaceful" }> = {
    // 跑步系列
    "bean-run-green": { bodyColor: "#12B76A", highlightColor: "#6EE7A8", action: "run", eyeStyle: "determined" },
    "bean-run-orange": { bodyColor: "#FF7A1A", highlightColor: "#FDBA74", action: "run", eyeStyle: "determined" },
    "bean-run-blue": { bodyColor: "#2F80ED", highlightColor: "#84B5F5", action: "run", eyeStyle: "determined" },
    "bean-run-purple": { bodyColor: "#7B61FF", highlightColor: "#A78BFA", action: "run", eyeStyle: "determined" },
    // 散步系列
    "bean-walk-green": { bodyColor: "#10B981", highlightColor: "#6EE7B7", action: "walk", eyeStyle: "happy" },
    "bean-walk-pink": { bodyColor: "#EC4899", highlightColor: "#F9A8D4", action: "walk", eyeStyle: "happy" },
    "bean-walk-yellow": { bodyColor: "#FBBF24", highlightColor: "#FDE68A", action: "walk", eyeStyle: "happy" },
    // 跳跃系列
    "bean-jump-orange": { bodyColor: "#F97316", highlightColor: "#FDBA74", action: "jump", eyeStyle: "happy" },
    "bean-jump-blue": { bodyColor: "#0EA5E9", highlightColor: "#7DD3FC", action: "jump", eyeStyle: "happy" },
    // 拉伸系列
    "bean-stretch-teal": { bodyColor: "#14B8A6", highlightColor: "#5EEAD4", action: "stretch", eyeStyle: "peaceful" },
    "bean-stretch-coral": { bodyColor: "#F97066", highlightColor: "#FECACA", action: "stretch", eyeStyle: "peaceful" },
    // 配件系列
    "bean-headband-green": { bodyColor: "#12B76A", highlightColor: "#6EE7A8", action: "run", accessory: "headband", eyeStyle: "determined" },
    "bean-headphone-purple": { bodyColor: "#7B61FF", highlightColor: "#A78BFA", action: "walk", accessory: "headphone", eyeStyle: "happy" },
    "bean-cap-orange": { bodyColor: "#FF7A1A", highlightColor: "#FDBA74", action: "run", accessory: "cap", eyeStyle: "determined" },
  }
  
  const config = configs[variant]
  if (!config) return null
  
  return (
    <svg viewBox="0 0 32 32" className="w-full h-full">
      <BeanBody {...config} />
    </svg>
  )
}

// 小队头像 SVG
function TeamAvatarSVG({ variant }: { variant: string }) {
  switch (variant) {
    case "team-sunrise":
      return (
        <svg viewBox="0 0 32 32" className="w-full h-full">
          <defs>
            <radialGradient id="sun-grad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FCD34D"/>
              <stop offset="100%" stopColor="#F97316"/>
            </radialGradient>
          </defs>
          <rect x="0" y="0" width="32" height="32" rx="6" fill="#FFF7ED"/>
          <rect x="0" y="20" width="32" height="12" rx="0" fill="#FFEDD5"/>
          <circle cx="16" cy="18" r="6" fill="url(#sun-grad)"/>
          <path d="M16 10 v3 M10 18 h3 M19 18 h3 M11.5 13.5 l2 2 M18.5 15.5 l2 -2" stroke="#FBBF24" strokeWidth="1.5" strokeLinecap="round"/>
          {/* 小糖豆人 */}
          <g transform="translate(5, 20) scale(0.35)">
            <BeanBody bodyColor="#FF7A1A" highlightColor="#FDBA74" action="jump" eyeStyle="happy"/>
          </g>
          <g transform="translate(16, 21) scale(0.35)">
            <BeanBody bodyColor="#12B76A" highlightColor="#6EE7A8" action="jump" eyeStyle="happy"/>
          </g>
        </svg>
      )
    
    case "team-night":
      return (
        <svg viewBox="0 0 32 32" className="w-full h-full">
          <rect x="0" y="0" width="32" height="32" rx="6" fill="#1E1B4B"/>
          <path d="M22 8 A6 6 0 1 1 22 20 A4 4 0 1 0 22 8" fill="#C4B5FD"/>
          <circle cx="8" cy="10" r="1" fill="#FDE68A" opacity="0.8"/>
          <circle cx="28" cy="14" r="0.8" fill="#FDE68A" opacity="0.6"/>
          <circle cx="6" cy="24" r="0.6" fill="#FDE68A" opacity="0.7"/>
          {/* 夜跑糖豆人 */}
          <g transform="translate(4, 16) scale(0.4)">
            <BeanBody bodyColor="#7B61FF" highlightColor="#A78BFA" action="run" eyeStyle="determined"/>
          </g>
        </svg>
      )
    
    case "team-walk":
      return (
        <svg viewBox="0 0 32 32" className="w-full h-full">
          <rect x="0" y="0" width="32" height="32" rx="6" fill="#ECFDF5"/>
          <ellipse cx="16" cy="26" rx="12" ry="4" fill="#D1FAE5"/>
          {/* 三个散步糖豆人 */}
          <g transform="translate(3, 12) scale(0.38)">
            <BeanBody bodyColor="#10B981" highlightColor="#6EE7B7" action="walk" eyeStyle="happy"/>
          </g>
          <g transform="translate(11, 10) scale(0.42)">
            <BeanBody bodyColor="#059669" highlightColor="#34D399" action="walk" eyeStyle="happy"/>
          </g>
          <g transform="translate(19, 13) scale(0.36)">
            <BeanBody bodyColor="#34D399" highlightColor="#A7F3D0" action="walk" eyeStyle="happy"/>
          </g>
        </svg>
      )
    
    default:
      return null
  }
}

export function MoveeAvatar({ variant, size = "md", className = "" }: MoveeAvatarProps) {
  const sizeClass = sizeMap[size]
  
  // AI节奏画像
  if (["guangguang", "yeye", "wenwen", "chongchong"].includes(variant)) {
    return (
      <div className={`${sizeClass} rounded-full overflow-hidden flex-shrink-0 ${className}`}>
        <RhythmMascot type={variant} className="w-full h-full" />
      </div>
    )
  }
  
  // 小队头像
  if (variant.startsWith("team-")) {
    return (
      <div className={`${sizeClass} rounded-xl overflow-hidden flex-shrink-0 ${className}`}>
        <TeamAvatarSVG variant={variant} />
      </div>
    )
  }
  
  // 用户头像
  return (
    <div className={`${sizeClass} rounded-full overflow-hidden flex-shrink-0 bg-[#F2F4F0] ${className}`}>
      <UserAvatarSVG variant={variant} />
    </div>
  )
}

// 预定义的用户头像列表
export const avatarVariants: MoveeAvatarProps["variant"][] = [
  "bean-run-green", "bean-run-orange", "bean-run-blue", "bean-run-purple",
  "bean-walk-green", "bean-walk-pink", "bean-walk-yellow",
  "bean-jump-orange", "bean-jump-blue",
  "bean-stretch-teal", "bean-stretch-coral",
  "bean-headband-green", "bean-headphone-purple", "bean-cap-orange"
]

// 根据用户名获取一致的头像
export function getAvatarVariant(seed: string): MoveeAvatarProps["variant"] {
  let hash = 0
  for (let i = 0; i < seed.length; i++) {
    const char = seed.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash
  }
  const index = Math.abs(hash) % avatarVariants.length
  return avatarVariants[index]
}

// AI节奏画像导出
export const rhythmProfiles = ["guangguang", "yeye", "wenwen", "chongchong"] as const
export type RhythmProfileType = typeof rhythmProfiles[number]
