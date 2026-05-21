import { Users, ChevronRight, Zap } from "lucide-react"

const teams = [
  { 
    name: "早八不鸽队", 
    members: 32, 
    maxMembers: 50,
    xp: 12340,
    progress: 68, 
    icon: "sun",
    color: "#FF7A1A"
  },
  { 
    name: "夜跑补能站", 
    members: 28, 
    maxMembers: 50,
    xp: 9870,
    progress: 56, 
    icon: "moon",
    color: "#7B61FF"
  },
  { 
    name: "宿舍楼下走走队", 
    members: 45, 
    maxMembers: 50,
    xp: 15660,
    progress: 78, 
    icon: "walk",
    color: "#12B76A"
  },
]

const leaderboard = [
  { rank: 1, name: "周晨曦", times: 12, avatar: "周" },
  { rank: 2, name: "小鹿同学", times: 8, isMe: true, avatar: "鹿" },
  { rank: 3, name: "王星辰", times: 7, avatar: "王" },
]

export function TeamChallenge() {
  return (
    <section className="bg-white border border-[#E4E7EC] rounded-2xl p-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-[#101828]">小队挑战</h3>
        <button className="flex items-center gap-1 text-xs text-[#12B76A] hover:underline">
          查看更多
          <ChevronRight className="w-3 h-3" />
        </button>
      </div>

      {/* Teams */}
      <div className="space-y-2.5 mb-4">
        {teams.map((team, index) => (
          <div key={index} className="p-3 bg-[#F9FAFB] border border-[#E4E7EC] rounded-xl hover:bg-white hover:shadow-sm transition-all">
            <div className="flex items-center gap-3">
              <div 
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${team.color}15` }}
              >
                <Users className="w-4 h-4" style={{ color: team.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-[#101828]">{team.name}</span>
                  <span className="text-[10px] text-[#667085]">{team.members}/{team.maxMembers} 人</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-[#E4E7EC] rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full" 
                      style={{ width: `${team.progress}%`, backgroundColor: team.color }} 
                    />
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] text-[#667085]">本周</span>
                    <span className="text-xs font-semibold text-[#101828]">{team.xp.toLocaleString()} XP</span>
                  </div>
                </div>
              </div>
              <span className="text-xs font-medium" style={{ color: team.color }}>
                目标进度 {team.progress}%
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Mini Leaderboard */}
      <div className="border-t border-[#E4E7EC] pt-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-[#101828]">好友排行榜</span>
          <span className="text-[10px] text-[#667085]">本周运动榜单</span>
        </div>
        <div className="space-y-1.5">
          {leaderboard.map((user) => (
            <div 
              key={user.rank}
              className={`flex items-center gap-2.5 py-2 px-2.5 rounded-lg ${user.isMe ? "bg-[#ECFDF3]" : ""}`}
            >
              <span className={`w-5 text-xs font-medium ${user.rank <= 3 ? "text-[#12B76A]" : "text-[#667085]"}`}>
                {user.rank}
              </span>
              <div className={`
                w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-medium text-white
              `}
                style={{ backgroundColor: user.isMe ? "#12B76A" : "#98A2B3" }}
              >
                {user.avatar}
              </div>
              <span className={`flex-1 text-sm ${user.isMe ? "font-medium text-[#12B76A]" : "text-[#101828]"}`}>
                {user.name}
                {user.isMe && <span className="text-[10px] text-[#667085] ml-1">(你)</span>}
              </span>
              <div className="text-right">
                <div className="text-sm font-medium text-[#101828]">{user.times} 次</div>
              </div>
            </div>
          ))}
        </div>
        <button className="w-full mt-2 py-1.5 text-xs text-[#667085] hover:text-[#101828] transition-colors">
          查看完整排行榜
        </button>
      </div>
    </section>
  )
}
