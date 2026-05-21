"use client"

import { ChevronRight } from "lucide-react"
import { MoveeAvatar, getAvatarVariant } from "./movee-avatar"

const activities = [
  {
    id: "1",
    name: "周黄黄学",
    action: "完成了操场夜跑 3 公里",
    time: "10 分钟前",
    xp: 120,
  },
  {
    id: "2",
    name: "小鹿同学",
    action: "已连续运动 6 天",
    time: "32 分钟前",
    badge: "fire",
  },
  {
    id: "3",
    name: "百里同学",
    action: "加入了「夜跑补能站」小队",
    time: "1 小时前",
  },
]

export function FriendActivity() {
  return (
    <section className="px-4 py-4">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-base">✨</span>
          <h2 className="text-[15px] font-semibold text-[#101828]">好友动态</h2>
        </div>
        <button className="text-xs text-[#12B76A] font-medium flex items-center gap-0.5">
          查看全部
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Activity List */}
      <div className="bg-white rounded-2xl border border-[#E4E7EC] divide-y divide-[#E4E7EC]">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-center gap-3 p-3">
            {/* Avatar */}
            <MoveeAvatar variant={getAvatarVariant(activity.name)} size="md" />

            {/* Content */}
            <div className="flex-1 min-w-0">
              <p className="text-[13px] text-[#101828]">
                <span className="font-medium">{activity.name}</span>
                <span className="text-[#667085]"> {activity.action}</span>
                {activity.badge === "fire" && (
                  <span className="inline-flex ml-1 w-4 h-4 bg-[#FF7A1A] rounded-full items-center justify-center">
                    <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 23c-4.97 0-9-3.58-9-8s3.14-7.28 4.28-8.33C7.76 5.76 8 4.5 8 3s3.5 2 4 4c.5-2 3-4.5 4.5-5 0 2.5-.5 4-1.5 5.5C16.58 9.2 21 12.58 21 15c0 4.42-4.03 8-9 8z"/>
                    </svg>
                  </span>
                )}
              </p>
              <p className="text-[11px] text-[#98A2B3] mt-0.5">{activity.time}</p>
            </div>

            {/* XP Badge */}
            {activity.xp && (
              <span className="text-[11px] font-semibold text-[#12B76A] bg-[#ECFDF3] px-2 py-1 rounded-full">
                +{activity.xp} XP
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
