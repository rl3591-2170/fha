"use client"

import { useState, useCallback } from "react"
import { Users, MapPin, ChevronRight, Heart, Sparkles } from "lucide-react"
import { MoveeAvatar, avatarVariants, type RhythmProfileType } from "../movee-avatar"
import { Toast } from "../ui/toast"

// Bean type info for locations
const beanInfo: Record<RhythmProfileType, { name: string; color: string; bg: string }> = {
  guangguang: { name: "逛逛人", color: "#12B76A", bg: "#E6F9EF" },
  yeye: { name: "夜夜人", color: "#7B61FF", bg: "#F0ECFD" },
  wenwen: { name: "稳稳人", color: "#2F80ED", bg: "#E8F4FD" },
  chongchong: { name: "冲冲人", color: "#FF7A1A", bg: "#FEF3E7" },
}

const hotspots = [
  { 
    id: "track", 
    name: "操场", 
    heat: 86, 
    people: 23, 
    activity: "2km 慢跑 / 小队接力", 
    color: "#12B76A", 
    x: 50, y: 32,
    desc: "今晚操场比平时热闹 18%",
    dominantBean: "chongchong" as RhythmProfileType,
    beanCount: { guangguang: 5, chongchong: 12, wenwen: 3, yeye: 3 }
  },
  { 
    id: "library", 
    name: "图书馆外圈", 
    heat: 64, 
    people: 8, 
    activity: "散步 15 分钟", 
    color: "#2F80ED", 
    x: 78, y: 58,
    desc: "适合饭后消食的好地方",
    dominantBean: "wenwen" as RhythmProfileType,
    beanCount: { guangguang: 2, chongchong: 1, wenwen: 4, yeye: 1 }
  },
  { 
    id: "dorm", 
    name: "宿舍区小路", 
    heat: 52, 
    people: 12, 
    activity: "饭后走走", 
    color: "#7B61FF", 
    x: 25, y: 72,
    desc: "最轻松的运动起点",
    dominantBean: "guangguang" as RhythmProfileType,
    beanCount: { guangguang: 6, chongchong: 2, wenwen: 2, yeye: 2 }
  },
  { 
    id: "gym", 
    name: "健身房", 
    heat: 71, 
    people: 17, 
    activity: "力量训练 / 拉伸", 
    color: "#FF7A1A", 
    x: 70, y: 78,
    desc: "晚高峰器械较紧张",
    dominantBean: "chongchong" as RhythmProfileType,
    beanCount: { guangguang: 3, chongchong: 10, wenwen: 2, yeye: 2 }
  },
]

const matchResults = [
  { name: "小明同学", preference: "喜欢晚间散步", distance: "300m", avatar: 0, beanType: "guangguang" as RhythmProfileType },
  { name: "阿花同学", preference: "正在找夜跑搭子", distance: "450m", avatar: 2, beanType: "yeye" as RhythmProfileType },
]

export function CampusTab() {
  const [isMatching, setIsMatching] = useState(false)
  const [matchFound, setMatchFound] = useState(false)
  const [selectedSpot, setSelectedSpot] = useState<string | null>(null)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState("")

  const selectedHotspot = hotspots.find(h => h.id === selectedSpot)

  const handleFindBuddy = () => {
    setIsMatching(true)
    setMatchFound(false)
    setTimeout(() => {
      setIsMatching(false)
      setMatchFound(true)
    }, 1200)
  }

  const handleInvite = (name: string) => {
    setToastMessage(`已向${name}发送邀请`)
    setShowToast(true)
  }

  const hideToast = useCallback(() => {
    setShowToast(false)
  }, [])

  return (
    <div className="pb-4">
      {/* Toast */}
      <Toast message={toastMessage} visible={showToast} onHide={hideToast} />

      {/* Habitat Pulse Card */}
      <section className="px-4 pt-4">
        <div 
          className="rounded-2xl p-4 relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #E6F9EF 0%, #E8F4FD 50%, #F0ECFD 100%)',
            boxShadow: '0 4px 24px rgba(18, 183, 106, 0.1)'
          }}
        >
          {/* Animated pulse circles */}
          <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full bg-primary/10 animate-habitat-glow" />
          <div className="absolute -left-4 -bottom-4 w-20 h-20 rounded-full bg-social/10 animate-habitat-glow" style={{ animationDelay: '1s' }} />
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-[14px] font-semibold text-foreground">栖息地脉动</span>
            </div>
            
            {/* Bean Distribution Visual */}
            <div className="flex items-center gap-3 mb-3">
              <div className="flex -space-x-2">
                {(['guangguang', 'chongchong', 'wenwen', 'yeye'] as RhythmProfileType[]).map((bean) => (
                  <div 
                    key={bean}
                    className="w-8 h-8 rounded-full border-2 border-white shadow-sm flex items-center justify-center"
                    style={{ backgroundColor: beanInfo[bean].bg }}
                  >
                    <MoveeAvatar variant={bean} size="xs" />
                  </div>
                ))}
              </div>
              <div className="text-[12px] text-muted-foreground">
                <span className="font-semibold text-primary">60</span> 位 Bean 正在活动
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="text-[12px] text-muted-foreground flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                今晚操场比平时热闹 <span className="font-semibold text-primary">18%</span>
              </p>
              <p className="text-[12px] text-muted-foreground flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span className="font-semibold text-accent">23</span> 位冲冲人正在夜跑
              </p>
              <p className="text-[12px] text-muted-foreground flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-social" />
                <span className="font-semibold text-social">12</span> 位逛逛人正在散步
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Campus Heat Map - Habitat styled */}
      <section className="px-4 mt-4">
        <div className="habitat-card overflow-hidden">
          <div className="p-4 border-b border-border">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              <h3 className="text-[15px] font-semibold text-foreground">栖息地地图</h3>
            </div>
            <p className="text-[12px] text-muted-foreground mt-0.5">看看 Bean 们都在哪里运动</p>
          </div>

          {/* Abstract Campus Map */}
          <div className="relative h-[280px] bg-habitat-soft">
            {/* Map Grid Background */}
            <div className="absolute inset-0 opacity-20">
              <svg className="w-full h-full" preserveAspectRatio="none">
                <defs>
                  <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#12B76A" strokeWidth="0.3"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>

            {/* Campus Map SVG */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
              {/* Roads / Paths */}
              <path d="M10 50 Q30 50 50 35 Q70 20 90 30" stroke="#D0D5DD" strokeWidth="1.5" fill="none" strokeLinecap="round" />
              <path d="M15 80 Q40 70 50 60 Q60 50 85 55" stroke="#D0D5DD" strokeWidth="1" fill="none" strokeLinecap="round" />
              <path d="M50 10 Q50 40 55 60 Q60 80 60 95" stroke="#D0D5DD" strokeWidth="1" fill="none" strokeLinecap="round" />
              
              {/* Track - Oval */}
              <ellipse cx="50" cy="32" rx="20" ry="12" fill="#E6F9EF" stroke="#12B76A" strokeWidth="1.5" strokeDasharray="2,2" />
              <ellipse cx="50" cy="32" rx="16" ry="9" fill="none" stroke="#12B76A" strokeWidth="0.8" opacity="0.5" />
              
              {/* Library Area */}
              <rect x="68" y="50" rx="2" width="18" height="14" fill="#E8F4FD" stroke="#2F80ED" strokeWidth="1" />
              <path d="M66 50 Q66 64 77 66 Q88 64 88 50" stroke="#2F80ED" strokeWidth="1" fill="none" strokeDasharray="2,1" />
              
              {/* Dorm Area */}
              <rect x="16" y="66" rx="1" width="8" height="10" fill="#F0ECFD" stroke="#7B61FF" strokeWidth="0.8" />
              <rect x="26" y="68" rx="1" width="8" height="8" fill="#F0ECFD" stroke="#7B61FF" strokeWidth="0.8" />
              <path d="M20 76 Q28 80 34 76" stroke="#7B61FF" strokeWidth="0.8" fill="none" strokeDasharray="1,1" />
              
              {/* Gym */}
              <rect x="62" y="72" rx="2" width="14" height="10" fill="#FEF3E7" stroke="#FF7A1A" strokeWidth="1" />
              
              {/* Trees */}
              <circle cx="38" cy="48" r="3" fill="#D1FAE5" />
              <circle cx="82" cy="42" r="2" fill="#D1FAE5" />
              <circle cx="22" cy="58" r="2.5" fill="#D1FAE5" />
              <circle cx="45" cy="75" r="2" fill="#D1FAE5" />
            </svg>

            {/* Hotspots with Bean icons */}
            {hotspots.map((spot) => (
              <button
                key={spot.id}
                onClick={() => setSelectedSpot(selectedSpot === spot.id ? null : spot.id)}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              >
                {/* Heat glow */}
                <span 
                  className="absolute inset-[-10px] rounded-full opacity-25 animate-habitat-glow"
                  style={{ backgroundColor: spot.color }}
                />
                {/* Pulse */}
                <span 
                  className="absolute inset-[-6px] rounded-full animate-ping opacity-30"
                  style={{ backgroundColor: spot.color, animationDuration: "2.5s" }}
                />
                {/* Bean indicator */}
                <span 
                  className={`
                    relative block w-8 h-8 rounded-xl border-2 border-white shadow-lg
                    flex items-center justify-center overflow-hidden
                    transition-transform duration-200
                    ${selectedSpot === spot.id ? "scale-125" : ""}
                  `}
                  style={{ backgroundColor: beanInfo[spot.dominantBean].bg }}
                >
                  <MoveeAvatar variant={spot.dominantBean} size="xs" />
                </span>
                {/* Count badge */}
                <span 
                  className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[8px] font-bold text-white flex items-center justify-center"
                  style={{ backgroundColor: spot.color }}
                >
                  {spot.people}
                </span>
              </button>
            ))}

            {/* Legend */}
            <div className="absolute bottom-3 left-3 bg-card/90 backdrop-blur-sm rounded-xl px-3 py-2 shadow-sm border border-border">
              <div className="flex items-center gap-3">
                {(['guangguang', 'chongchong', 'wenwen', 'yeye'] as RhythmProfileType[]).map((bean) => (
                  <div key={bean} className="flex items-center gap-1">
                    <div className="w-4 h-4 rounded-full overflow-hidden">
                      <MoveeAvatar variant={bean} size="xs" />
                    </div>
                    <span className="text-[9px] text-muted-foreground">{beanInfo[bean].name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Selected Spot Detail with Bean distribution */}
          {selectedHotspot && (
            <div className="p-4 border-t border-border bg-secondary/30 animate-in slide-in-from-bottom-2 duration-200">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden"
                    style={{ backgroundColor: beanInfo[selectedHotspot.dominantBean].bg }}
                  >
                    <MoveeAvatar variant={selectedHotspot.dominantBean} size="sm" />
                  </div>
                  <div>
                    <h4 className="text-[14px] font-semibold text-foreground">{selectedHotspot.name}</h4>
                    <p className="text-[11px] text-muted-foreground">{selectedHotspot.desc}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[16px] font-bold" style={{ color: selectedHotspot.color }}>
                    {selectedHotspot.heat}%
                  </p>
                  <p className="text-[10px] text-muted-foreground">{selectedHotspot.people} 位 Bean</p>
                </div>
              </div>
              
              {/* Bean Distribution */}
              <div className="flex items-center gap-2 mb-3">
                {(Object.entries(selectedHotspot.beanCount) as [RhythmProfileType, number][]).map(([bean, count]) => (
                  <div 
                    key={bean}
                    className="flex items-center gap-1 px-2 py-1 rounded-full"
                    style={{ backgroundColor: beanInfo[bean].bg }}
                  >
                    <div className="w-3 h-3 rounded-full overflow-hidden">
                      <MoveeAvatar variant={bean} size="xs" />
                    </div>
                    <span className="text-[10px] font-medium" style={{ color: beanInfo[bean].color }}>{count}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-border">
                <p className="text-[11px] text-muted-foreground mb-1">推荐活动</p>
                <p className="text-[13px] font-medium text-foreground">{selectedHotspot.activity}</p>
              </div>
            </div>
          )}

          {/* Nearby Status */}
          <div className="p-4 border-t border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {(['guangguang', 'chongchong', 'wenwen'] as RhythmProfileType[]).map((bean, i) => (
                    <div key={i} className="border-2 border-white rounded-full">
                      <MoveeAvatar variant={bean} size="xs" />
                    </div>
                  ))}
                  <div className="w-6 h-6 rounded-full border-2 border-white bg-secondary flex items-center justify-center">
                    <span className="text-[9px] font-medium text-muted-foreground">+9</span>
                  </div>
                </div>
                <span className="text-[12px] text-muted-foreground">附近 12 位 Bean 正在运动</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Find Buddy Button - "寻找同类" */}
      <section className="px-4 mt-4">
        <button
          onClick={handleFindBuddy}
          disabled={isMatching}
          className="w-full py-4 rounded-2xl text-[15px] font-semibold active:scale-[0.98] transition-all disabled:opacity-70 text-white"
          style={{
            background: 'linear-gradient(135deg, #12B76A 0%, #059669 100%)',
            boxShadow: '0 8px 24px rgba(18, 183, 106, 0.3)'
          }}
        >
          {isMatching ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              正在寻找同类 Bean...
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <Heart className="w-5 h-5" />
              寻找同类
            </span>
          )}
        </button>

        {/* Match Results with Bean types */}
        {matchFound && (
          <div 
            className="mt-4 rounded-2xl p-4 animate-in fade-in slide-in-from-bottom-2 duration-300"
            style={{
              background: 'linear-gradient(135deg, #E6F9EF 0%, #D0F4E4 100%)',
              border: '1px solid rgba(18, 183, 106, 0.2)'
            }}
          >
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-[13px] font-medium text-foreground">Bean 共鸣 - 已找到 2 位同类</span>
            </div>
            <div className="space-y-3">
              {matchResults.map((match, index) => {
                const matchBean = beanInfo[match.beanType]
                return (
                  <div key={index} className="flex items-center gap-3 p-3 bg-card rounded-xl">
                    <div className="relative">
                      <MoveeAvatar variant={match.beanType} size="md" />
                      {/* Bean type badge */}
                      <span 
                        className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full border border-white flex items-center justify-center"
                        style={{ backgroundColor: matchBean.bg }}
                      >
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: matchBean.color }} />
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-[13px] font-medium text-foreground">{match.name}</p>
                        <span 
                          className="text-[9px] font-medium px-1.5 py-0.5 rounded-full"
                          style={{ backgroundColor: matchBean.bg, color: matchBean.color }}
                        >
                          {matchBean.name}
                        </span>
                      </div>
                      <p className="text-[11px] text-muted-foreground">{match.preference}</p>
                      <p className="text-[10px] text-muted-foreground mt-0.5">距你 {match.distance}</p>
                    </div>
                    <button 
                      onClick={() => handleInvite(match.name)}
                      className="text-[12px] font-medium px-3 py-2 rounded-xl active:scale-95 transition-transform text-white"
                      style={{ backgroundColor: matchBean.color }}
                    >
                      邀请一起走走
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </section>

      {/* Quick Location List */}
      <section className="px-4 mt-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[15px] font-semibold text-foreground">热门栖息点</h3>
          <button className="text-[12px] text-primary font-medium flex items-center">
            查看全部
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="space-y-3">
          {hotspots.slice(0, 3).map((spot) => (
            <button 
              key={spot.id} 
              onClick={() => setSelectedSpot(spot.id)}
              className="w-full habitat-card p-4 active:scale-[0.98] transition-transform text-left"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden"
                    style={{ backgroundColor: beanInfo[spot.dominantBean].bg }}
                  >
                    <MoveeAvatar variant={spot.dominantBean} size="sm" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-[14px] font-medium text-foreground">{spot.name}</p>
                      <span 
                        className="text-[9px] font-medium px-1.5 py-0.5 rounded-full"
                        style={{ backgroundColor: beanInfo[spot.dominantBean].bg, color: beanInfo[spot.dominantBean].color }}
                      >
                        {beanInfo[spot.dominantBean].name}聚集地
                      </span>
                    </div>
                    <p className="text-[11px] text-muted-foreground">{spot.activity}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[14px] font-semibold" style={{ color: spot.color }}>{spot.heat}%</p>
                  <p className="text-[10px] text-muted-foreground">{spot.people} 位 Bean</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
