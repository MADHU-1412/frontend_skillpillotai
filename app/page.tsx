"use client"

import { useState } from "react"
import {
  ResumeUpload,
  ScanAnimation,
  SkillGapDashboard,
  RoadmapTimeline,
  InterviewPrepPage,
  ChatWindow,
} from "@/components/skillpilot"
import { Button } from "@/components/ui/button"
import { ChevronLeft, FileText, BarChart3, Map, MessageSquare } from "lucide-react"

type AppView = "upload" | "scanning" | "dashboard" | "roadmap" | "interview"

export default function SkillPilotApp() {
  const [currentView, setCurrentView] = useState<AppView>("upload")

  const handleAnalyze = () => {
    setCurrentView("scanning")
  }

  const handleScanComplete = () => {
    setCurrentView("dashboard")
  }

  const handleGenerateRoadmap = () => {
    setCurrentView("roadmap")
  }

  const handleStartInterview = () => {
    setCurrentView("interview")
  }

  const navItems = [
    { id: "upload", label: "Upload", icon: FileText },
    { id: "dashboard", label: "Analysis", icon: BarChart3 },
    { id: "roadmap", label: "Roadmap", icon: Map },
    { id: "interview", label: "Interview", icon: MessageSquare },
  ] as const

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">SP</span>
            </div>
            <span className="text-xl font-bold text-foreground">SkillPilot</span>
          </div>

          {/* Navigation - only show after scanning */}
          {currentView !== "upload" && currentView !== "scanning" && (
            <nav className="hidden sm:flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = currentView === item.id
                const isDisabled =
                  (item.id === "dashboard" && currentView === "upload") ||
                  (item.id === "roadmap" && currentView === "upload") ||
                  (item.id === "interview" && currentView === "upload")

                return (
                  <Button
                    key={item.id}
                    variant={isActive ? "secondary" : "ghost"}
                    size="sm"
                    onClick={() => !isDisabled && setCurrentView(item.id as AppView)}
                    disabled={isDisabled}
                    className={`gap-2 ${isActive ? "bg-secondary" : ""}`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </Button>
                )
              })}
            </nav>
          )}

          <div className="w-24" />
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Back button for sub-pages */}
        {(currentView === "roadmap" || currentView === "interview") && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCurrentView("dashboard")}
            className="mb-6 gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Analysis
          </Button>
        )}

        {/* Hero Section - only on upload */}
        {currentView === "upload" && (
          <div className="text-center mb-12 pt-8">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">
              Discover Your Career{" "}
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Intelligence
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Analyze your resume against 12,000+ job postings. Get personalized skill gap reports,
              learning roadmaps, and interview prep tailored to your target role.
            </p>
          </div>
        )}

        {/* View Content */}
        <div className="relative">
          {currentView === "upload" && <ResumeUpload onAnalyze={handleAnalyze} />}

          {currentView === "scanning" && <ScanAnimation onComplete={handleScanComplete} />}

          {currentView === "dashboard" && (
            <SkillGapDashboard onGenerateRoadmap={handleGenerateRoadmap} />
          )}

          {currentView === "roadmap" && (
            <RoadmapTimeline onStartInterview={handleStartInterview} />
          )}

          {currentView === "interview" && (
            <InterviewPrepPage onStartMockInterview={() => alert("Mock interview coming soon!")} />
          )}
        </div>
      </main>

      {/* Chat Window - always visible after scanning */}
      {currentView !== "upload" && currentView !== "scanning" && <ChatWindow />}
    </div>
  )
}
