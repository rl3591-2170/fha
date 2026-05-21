import { Trophy, Calendar, MapPin, Moon, Users, Compass, Lock, ChevronRight, Coffee, Utensils, ShoppingBag, Ticket } from "lucide-react"

const badges = [
  { name: "第一次出门", icon: Trophy, unlocked: true, color: "#12B76A" },
  { name: "七日不鸽", icon: Calendar, unlocked: true, color: "#FF7A1A" },
  { name: "操场熟人", icon: MapPin, unlocked: true, color: "#2F80ED" },
  { name: "深夜行动", icon: Moon, unlocked: false, color: "#7B61FF" },
  { name: "运动搭子", icon: Users, unlocked: false, color: "#F79009" },
  { name: "校园探索者", icon: Compass, unlocked: false, color: "#12B76A" },
]

const rewards = [
  { name: "校园咖啡券", coins: 200, icon: Coffee, available: true },
  { name: "轻食代金券", coins: 150, icon: Utensils, available: true },
  { name: "运动周边", coins: 500, icon: ShoppingBag, available: false },
  { name: "商家优惠", coins: 100, icon: Ticket, available: true },
]

interface AchievementsProps {
  coins: number
}

export function Achievements({ coins }: AchievementsProps) {
  return (
    <>
      {/* Badges Section */}
      <section className="bg-white border border-[#E4E7EC] rounded-2xl p-4 mb-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-[#101828]">成就徽章</h3>
          <button className="flex items-center gap-1 text-xs text-[#12B76A] hover:underline">
            查看全部
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-6 gap-2">
          {badges.map((badge, index) => {
            const Icon = badge.unlocked ? badge.icon : Lock
            return (
              <div 
                key={index}
                className="flex flex-col items-center"
              >
                <div className={`
                  w-10 h-10 rounded-xl flex items-center justify-center mb-1
                  ${badge.unlocked 
                    ? "" 
                    : "bg-[#F2F4F7]"
                  }
                `}
                  style={{ 
                    backgroundColor: badge.unlocked ? `${badge.color}15` : undefined
                  }}
                >
                  <Icon 
                    className="w-5 h-5" 
                    style={{ color: badge.unlocked ? badge.color : "#98A2B3" }}
                  />
                </div>
                <span className={`text-[9px] text-center leading-tight ${badge.unlocked ? "text-[#101828]" : "text-[#98A2B3]"}`}>
                  {badge.name}
                </span>
              </div>
            )
          })}
        </div>
      </section>

      {/* Coins Section */}
      <section className="bg-white border border-[#E4E7EC] rounded-2xl p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-[#101828]">Movee Coins</h3>
          </div>
          <span className="text-xs text-[#667085]">可兑换校园周边和商家优惠</span>
        </div>

        {/* Rewards Grid */}
        <div className="grid grid-cols-4 gap-2 mb-3">
          {rewards.map((reward, index) => {
            const Icon = reward.icon
            const canAfford = coins >= reward.coins
            return (
              <button
                key={index}
                className={`
                  flex flex-col items-center p-2.5 rounded-xl border transition-all
                  ${canAfford 
                    ? "bg-white border-[#E4E7EC] hover:border-[#12B76A] hover:shadow-sm" 
                    : "bg-[#F9FAFB] border-[#E4E7EC] opacity-60"
                  }
                `}
              >
                <div className={`
                  w-9 h-9 rounded-lg flex items-center justify-center mb-1.5
                  ${canAfford ? "bg-[#FFF6ED]" : "bg-[#F2F4F7]"}
                `}>
                  <Icon className={`w-4 h-4 ${canAfford ? "text-[#F79009]" : "text-[#98A2B3]"}`} />
                </div>
                <span className="text-[10px] text-[#101828] text-center leading-tight mb-0.5">{reward.name}</span>
                <span className={`text-[10px] font-medium ${canAfford ? "text-[#F79009]" : "text-[#98A2B3]"}`}>
                  {reward.coins} Coins
                </span>
              </button>
            )
          })}
        </div>

        <button className="w-full py-2 text-xs text-[#12B76A] font-medium hover:underline">
          去商城兑换更多好物
        </button>
      </section>
    </>
  )
}
