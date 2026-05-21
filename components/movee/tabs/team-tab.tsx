"use client"

import { useState, useRef, useCallback } from "react"
import { ChevronRight, Users, Zap, Sparkles, ChevronLeft, Check, Crown } from "lucide-react"
import { MoveeAvatar, avatarVariants, type RhythmProfileType } from "../movee-avatar"
import { Toast } from "../ui/toast"

// Bean type info
const beanInfo: Record<RhythmProfileType, { name: string; color: string; bg: string }> = {
  guangguang: { name: "逛逛人", color: "#12B76A", bg: "#E6F9EF" },
  yeye: { name: "夜夜人", color: "#7B61FF", bg: "#F0ECFD" },
  wenwen: { name: "稳稳人", color: "#2F80ED", bg: "#E8F4FD" },
  chongchong: { name: "冲冲人", color: "#FF7A1A", bg: "#FEF3E7" },
}

const teams = [
  {
    id: "1",
    name: "早八不鸽队",
    icon: "team-sunrise" as const,
    members: 32,
    maxMembers: 50,
    weekXP: 12340,
    progress: 68,
    color: "#FF7A1A",
    dominantBean: "chongchong" as RhythmProfileType,
    beanDistribution: { guangguang: 8, chongchong: 15, wenwen: 5, yeye: 4 }
  },
  {
    id: "2",
    name: "夜跑补能站",
    icon: "team-night" as const,
    members: 28,
    maxMembers: 50,
    weekXP: 9870,
    progress: 56,
    color: "#7B61FF",
    dominantBean: "yeye" as RhythmProfileType,
    beanDistribution: { guangguang: 4, chongchong: 6, wenwen: 3, yeye: 15 }
  },
  {
    id: "3",
    name: "宿舍楼下走走队",
    icon: "team-walk" as const,
    members: 45,
    maxMembers: 50,
    weekXP: 15660,
    progress: 78,
    color: "#12B76A",
    dominantBean: "guangguang" as RhythmProfileType,
    beanDistribution: { guangguang: 22, chongchong: 8, wenwen: 10, yeye: 5 }
  },
]

const activities = [
  { id: "1", name: "小鹿同学", action: "完成了操场夜跑 3 公里", time: "5 分钟前", avatar: 0, xp: 120, beanType: "chongchong" as RhythmProfileType },
  { id: "2", name: "阿爽同学", action: "已连续运动 7 天", time: "18 分钟前", avatar: 1, streak: true, beanType: "guangguang" as RhythmProfileType },
  { id: "3", name: "豆毛", action: "加入了「宿舍楼下走走队」", time: "32 分钟前", avatar: 2, beanType: "wenwen" as RhythmProfileType },
  { id: "4", name: "Lynn", action: "完成了睡前拉伸", time: "1 小时前", avatar: 3, xp: 30, beanType: "yeye" as RhythmProfileType },
]

const teamContributions = [
  { rank: 1, name: "小鹿同学", xp: 420, avatar: 0, beanType: "chongchong" as RhythmProfileType },
  { rank: 2, name: "阿爽同学", xp: 380, avatar: 1, beanType: "guangguang" as RhythmProfileType },
  { rank: 3, name: "Lynn", xp: 350, avatar: 3, beanType: "yeye" as RhythmProfileType },
]

export function TeamTab() {
  const [joinedTeams, setJoinedTeams] = useState<string[]>([])
  const [cheeredActivities, setCheeredActivities] = useState<string[]>([])
  const [teamProgress, setTeamProgress] = useState<Record<string, number>>({
    "1": 68, "2": 56, "3": 78
  })
  const scrollRef = useRef<HTMLDivElement>(null)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState("")

  const handleJoinTeam = (teamId: string, teamName: string) => {
    if (joinedTeams.includes(teamId)) return
    setJoinedTeams(prev => [...prev, teamId])
    setTeamProgress(prev => ({
      ...prev,
      [teamId]: Math.min((prev[teamId] || 0) + 5, 100)
    }))
    setToastMessage(`已加入${teamName}部落，本周一起完成目标`)
    setShowToast(true)
  }

  const handleCheer = (activityId: string, name: string) => {
    if (cheeredActivities.includes(activityId)) return
    setCheeredActivities(prev => [...prev, activityId])
    setToastMessage(`已为${name}加油`)
    setShowToast(true)
  }

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 220
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      })
    }
  }

  const hideToast = useCallback(() => {
    setShowToast(false)
  }, [])

  return (
    <div className="pb-4">
      {/* Toast */}
      <Toast message={toastMessage} visible={showToast} onHide={hideToast} />

      {/* Tribe Challenges Carousel - Floating island style */}
      <section className="pt-4">
        <div className="flex items-center justify-between px-4 mb-3">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-primary" />
            <h3 className="text-[15px] font-semibold text-foreground">热门部落挑战</h3>
          </div>
          <div className="flex gap-1">
            <button onClick={() => scroll("left")} className="p-1.5 rounded-full bg-secondary active:bg-muted transition-colors">
              <ChevronLeft className="w-4 h-4 text-muted-foreground" />
            </button>
            <button onClick={() => scroll("right")} className="p-1.5 rounded-full bg-secondary active:bg-muted transition-colors">
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto scrollbar-hide px-4 pb-2"
        >
          {teams.map((team) => {
            const isJoined = joinedTeams.includes(team.id)
            const progress = teamProgress[team.id] || team.progress
            const dominantBeanInfo = beanInfo[team.dominantBean]
            return (
              <div
                key={team.id}
                className={`
                  flex-shrink-0 w-[210px] rounded-2xl p-4 transition-all duration-300 floating-island
                  ${isJoined ? "border-2 border-primary" : "border border-border"}
                `}
                style={{
                  background: isJoined 
                    ? `linear-gradient(135deg, white 0%, ${dominantBeanInfo.bg} 100%)`
                    : `linear-gradient(135deg, white 0%, ${dominantBeanInfo.bg}50 100%)`
                }}
              >
                {/* Header with Bean distribution */}
                <div className="flex items-center gap-2 mb-3">
                  <div 
                    className="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden"
                    style={{ backgroundColor: dominantBeanInfo.bg }}
                  >
                    <MoveeAvatar variant={team.dominantBean} size="sm" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[13px] font-semibold text-foreground truncate">{team.name}</h4>
                    <p className="text-[11px] text-muted-foreground flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {team.members + (isJoined ? 1 : 0)}/{team.maxMembers} 位 Bean
                    </p>
                  </div>
                </div>

                {/* Bean Distribution Mini View */}
                <div className="flex items-center gap-1 mb-3">
                  {(Object.entries(team.beanDistribution) as [RhythmProfileType, number][])
                    .sort((a, b) => b[1] - a[1])
                    .slice(0, 3)
                    .map(([bean, count]) => (
                      <div 
                        key={bean}
                        className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-full"
                        style={{ backgroundColor: beanInfo[bean].bg }}
                      >
                        <div className="w-3 h-3 rounded-full overflow-hidden">
                          <MoveeAvatar variant={bean} size="xs" />
                        </div>
                        <span className="text-[9px] font-medium" style={{ color: beanInfo[bean].color }}>{count}</span>
                      </div>
                    ))}
                </div>

                {/* Progress with gradient */}
                <div className="mb-3">
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="text-muted-foreground">本周能量</span>
                    <span className="font-semibold text-foreground">{team.weekXP.toLocaleString()}</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-700 ease-out"
                      style={{ 
                        width: `${progress}%`,
                        background: `linear-gradient(90deg, ${dominantBeanInfo.color} 0%, ${dominantBeanInfo.color}cc 100%)`
                      }}
                    />
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-1">目标进度 {progress}%</p>
                </div>

                {/* Join Button */}
                <button
                  onClick={() => handleJoinTeam(team.id, team.name)}
                  disabled={isJoined}
                  className={`
                    w-full py-2 rounded-xl text-[12px] font-medium transition-all
                    ${isJoined 
                      ? "text-primary" 
                      : "text-white active:scale-95"
                    }
                  `}
                  style={{
                    backgroundColor: isJoined ? `${dominantBeanInfo.color}15` : dominantBeanInfo.color,
                    color: isJoined ? dominantBeanInfo.color : 'white',
                    boxShadow: isJoined ? undefined : `0 4px 12px ${dominantBeanInfo.color}30`
                  }}
                >
                  {isJoined ? (
                    <span className="flex items-center justify-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      已加入部落
                    </span>
                  ) : (
                    "加入部落"
                  )}
                </button>
              </div>
            )
          })}
        </div>
      </section>

      {/* Habitat Activity Feed - "栖息地动态" */}
      <section className="px-4 mt-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-social" />
            <h3 className="text-[15px] font-semibold text-foreground">栖息地动态</h3>
          </div>
          <button className="text-[12px] text-primary font-medium flex items-center">
            全部
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="habitat-card divide-y divide-border">
          {activities.map((activity) => {
            const isCheered = cheeredActivities.includes(activity.id)
            const activityBean = beanInfo[activity.beanType]
            return (
              <div key={activity.id} className="flex items-center gap-3 p-4">
                {/* Bean Avatar */}
                <div className="relative">
                  <MoveeAvatar variant={activity.beanType} size="md" />
                  {/* Bean type indicator */}
                  <span 
                    className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border border-white"
                    style={{ backgroundColor: activityBean.bg }}
                  >
                    <span 
                      className="block w-1.5 h-1.5 rounded-full mx-auto mt-0.5"
                      style={{ backgroundColor: activityBean.color }}
                    />
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] text-foreground">
                    <span className="font-medium">{activity.name}</span>
                    <span 
                      className="text-[10px] font-medium ml-1.5 px-1.5 py-0.5 rounded-full"
                      style={{ backgroundColor: activityBean.bg, color: activityBean.color }}
                    >
                      {activityBean.name}
                    </span>
                  </p>
                  <p className="text-[12px] text-muted-foreground mt-0.5">
                    {activity.action}
                    {activity.streak && (
                      <span className="inline-flex ml-1 w-4 h-4 bg-accent rounded-full items-center justify-center">
                        <Zap className="w-2.5 h-2.5 text-white" />
                      </span>
                    )}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <p className="text-[11px] text-muted-foreground">{activity.time}</p>
                    {activity.xp && (
                      <span className="text-[10px] font-medium text-primary bg-primary/10 px-1.5 py-0.5 rounded">
                        +{activity.xp} 能量
                      </span>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => handleCheer(activity.id, activity.name)}
                  disabled={isCheered}
                  className={`
                    px-3 py-1.5 rounded-xl text-[11px] font-medium transition-all active:scale-95
                    ${isCheered 
                      ? "text-white" 
                      : "bg-secondary text-muted-foreground hover:bg-muted"
                    }
                  `}
                  style={{
                    backgroundColor: isCheered ? activityBean.color : undefined
                  }}
                >
                  {isCheered ? "已加油" : "为 TA 加油"}
                </button>
              </div>
            )
          })}
        </div>
      </section>

      {/* Tribe Contribution Card - "部落贡献榜" */}
      <section className="px-4 mt-4">
        <div className="habitat-card p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Crown className="w-4 h-4 text-accent" />
              <h3 className="text-[14px] font-semibold text-foreground">部落贡献榜</h3>
            </div>
            <span className="text-[10px] text-muted-foreground px-2 py-0.5 rounded-full bg-secondary">宿舍楼下走走队</span>
          </div>
          <div className="space-y-3">
            {teamContributions.map((member) => {
              const memberBean = beanInfo[member.beanType]
              return (
                <div key={member.rank} className="flex items-center gap-3">
                  <span className={`
                    w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold
                    ${member.rank === 1 ? "bg-accent/15 text-accent" : "bg-secondary text-muted-foreground"}
                  `}>
                    {member.rank}
                  </span>
                  {/* Bean Avatar with type */}
                  <div className="relative">
                    <MoveeAvatar variant={member.beanType} size="sm" />
                  </div>
                  <div className="flex-1 flex items-center gap-2">
                    <span className="text-[13px] text-foreground">{member.name}</span>
                    <span 
                      className="text-[9px] font-medium px-1.5 py-0.5 rounded-full"
                      style={{ backgroundColor: memberBean.bg, color: memberBean.color }}
                    >
                      {memberBean.name}
                    </span>
                  </div>
                  <span 
                    className="text-[12px] font-semibold flex items-center gap-0.5"
                    style={{ color: memberBean.color }}
                  >
                    <Zap className="w-3 h-3" />
                    +{member.xp}
                  </span>
                </div>
              )
            })}
          </div>
          <p className="text-[11px] text-muted-foreground text-center mt-4 pt-3 border-t border-border">
            在栖息地一起成长，共同进步
          </p>
        </div>
      </section>
    </div>
  )
}
