"use client"

import { Sparkles, ChevronRight } from "lucide-react"

export function MobileFriendFeed() {
  const activities = [
    {
      avatar: "鹿",
      name: "小鹿同学",
      action: "完成夜跑 2.5 公里",
      time: "5分钟前",
      color: "#12B76A",
      emoji: "🏃",
    },
    {
      avatar: "爽",
      name: "阿爽同学",
      action: "连续运动 7 天",
      time: "12分钟前",
      color: "#FF7A1A",
      emoji: "🔥",
    },
    {
      avatar: "毛",
      name: "豆毛",
      action: "加入「宿舍楼下走走队」",
      time: "28分钟前",
      color: "#7B61FF",
      emoji: "🎉",
    },
    {
      avatar: "琳",
      name: "小琳同学",
      action: "在图书馆外圈散步 15 分钟",
      time: "1小时前",
      color: "#2F80ED",
      emoji: "🚶‍♀️",
    },
    {
      avatar: "浩",
      name: "浩哥",
      action: "解锁「操场熟人」徽章",
      time: "2小时前",
      color: "#12B76A",
      emoji: "🏅",
    },
  ]

  return (
    <div className="bg-white rounded-2xl border border-[#E4E7EC] p-4 mb-4 mx-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#FF7A1A]/10 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-[#FF7A1A]" />
          </div>
          <h3 className="text-sm font-semibold text-[#101828]">好友动态</h3>
        </div>
        <button className="text-xs text-[#12B76A] font-medium flex items-center gap-0.5">
          全部
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Activity Feed */}
      <div className="space-y-0">
        {activities.map((activity, i) => (
          <div 
            key={i} 
            className={`flex items-center gap-3 py-2.5 ${
              i !== activities.length - 1 ? 'border-b border-[#F2F4F7]' : ''
            }`}
          >
            {/* Avatar */}
            <div 
              className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-medium flex-shrink-0"
              style={{ backgroundColor: activity.color }}
            >
              {activity.avatar}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-medium text-[#101828] truncate">
                  {activity.name}
                </span>
                <span className="text-sm">{activity.emoji}</span>
              </div>
              <p className="text-xs text-[#667085] truncate">{activity.action}</p>
            </div>

            {/* Time */}
            <span className="text-[10px] text-[#98A2B3] flex-shrink-0">{activity.time}</span>
          </div>
        ))}
      </div>

      {/* Encouragement */}
      <div className="mt-3 py-2.5 px-3 bg-gradient-to-r from-[#F0FDF4] to-[#FFF7ED] rounded-lg">
        <p className="text-xs text-[#667085] text-center">
          今天已有 <span className="text-[#12B76A] font-medium">47</span> 位同学开始运动，一起加入吧
        </p>
      </div>
    </div>
  )
}
