"use client"

import { useState, useCallback } from "react"
import { AppHeader } from "@/components/movee/app-header"
import { BottomTabBar } from "@/components/movee/bottom-tab-bar"
import { HomeTab } from "@/components/movee/tabs/home-tab"
import { TasksTab } from "@/components/movee/tabs/tasks-tab"
import { CampusTab } from "@/components/movee/tabs/campus-tab"
import { TeamTab } from "@/components/movee/tabs/team-tab"
import { ProfileTab } from "@/components/movee/tabs/profile-tab"

export default function Home() {
  const [totalXP, setTotalXP] = useState(1240)
  const [coins, setCoins] = useState(320)
  const [activeTab, setActiveTab] = useState("home")
  const [isTransitioning, setIsTransitioning] = useState(false)

  const handleXPGain = useCallback((xp: number) => {
    setTotalXP(prev => prev + xp)
    // Also gain some coins when gaining XP
    setCoins(prev => prev + Math.floor(xp / 10))
  }, [])

  const handleCoinsChange = useCallback((delta: number) => {
    setCoins(prev => Math.max(0, prev + delta))
  }, [])

  const handleTabChange = useCallback((tab: string) => {
    if (tab === activeTab) return
    setIsTransitioning(true)
    setTimeout(() => {
      setActiveTab(tab)
      setIsTransitioning(false)
    }, 150)
  }, [activeTab])

  const renderTabContent = () => {
    switch (activeTab) {
      case "home":
        return <HomeTab onXPGain={handleXPGain} onTabChange={handleTabChange} />
      case "tasks":
        return <TasksTab onXPGain={handleXPGain} />
      case "campus":
        return <CampusTab />
      case "team":
        return <TeamTab />
      case "me":
        return <ProfileTab xp={totalXP} coins={coins} onCoinsChange={handleCoinsChange} />
      default:
        return <HomeTab onXPGain={handleXPGain} onTabChange={handleTabChange} />
    }
  }

  return (
    <div className="min-h-screen bg-[#FAFBF7] max-w-lg mx-auto relative overflow-hidden">
      {/* App Header */}
      <AppHeader 
        userName="小鹿同学" 
        streak={6} 
        xp={totalXP} 
      />

      {/* Tab Content with smooth transition */}
      <main 
        className={`
          pb-24 overflow-y-auto transition-all duration-200 ease-out
          ${isTransitioning ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"}
        `}
        style={{ minHeight: "calc(100vh - 120px)" }}
      >
        {renderTabContent()}
      </main>

      {/* Bottom Tab Bar */}
      <BottomTabBar 
        activeTab={activeTab} 
        onTabChange={handleTabChange} 
      />
    </div>
  )
}
