"use client"

import { useState, useEffect, useRef } from "react"
import {
  Upload,
  CheckCircle2,
  X,
  ChevronRight,
  ExternalLink,
  MessageSquare,
  Sparkles,
  Send,
  Minus,
  TrendingUp,
  Clock,
  Building2,
  DollarSign,
  BarChart3,
  Check,
  FileText,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Cell,
} from "recharts"

// ============== RESUME UPLOAD ==============
export function ResumeUpload({ onAnalyze }: { onAnalyze?: () => void }) {
  const [file, setFile] = useState<File | null>(null)
  const [skills, setSkills] = useState<string[]>(["Python", "SQL", "Pandas", "Scikit-learn", "Git", "Jupyter"])
  const [newSkill, setNewSkill] = useState("")
  const [role, setRole] = useState("")
  const [isDragging, setIsDragging] = useState(false)

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile?.type === "application/pdf") {
      setFile(droppedFile)
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile?.type === "application/pdf") {
      setFile(selectedFile)
    }
  }

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()])
      setNewSkill("")
    }
  }

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter((s) => s !== skillToRemove))
  }

  return (
    <div className="w-full max-w-xl mx-auto space-y-6">
      {/* Upload Zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`
          relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-200 cursor-pointer
          ${isDragging ? "border-primary bg-primary/5" : "border-border hover:border-primary hover:bg-primary/5"}
          ${file ? "border-success bg-success/5" : ""}
        `}
      >
        <input
          type="file"
          accept=".pdf"
          onChange={handleFileSelect}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        {file ? (
          <div className="flex items-center justify-center gap-3">
            <FileText className="w-8 h-8 text-success" />
            <div className="text-left">
              <p className="font-medium text-foreground">{file.name}</p>
              <p className="text-sm text-muted-foreground">PDF uploaded successfully</p>
            </div>
            <CheckCircle2 className="w-5 h-5 text-success" />
            <button
              onClick={(e) => {
                e.stopPropagation()
                setFile(null)
              }}
              className="ml-2 text-muted-foreground hover:text-destructive transition-colors"
            >
              Remove
            </button>
          </div>
        ) : (
          <>
            <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-semibold text-foreground mb-1">Drop your resume</h3>
            <p className="text-sm text-muted-foreground">PDF up to 5MB</p>
          </>
        )}
      </div>

      {/* Manual Skill Input */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-foreground">Add skills manually</label>
        <div className="flex gap-2">
          <Input
            placeholder="Enter a skill..."
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addSkill()}
            className="flex-1"
          />
          <Button onClick={addSkill} variant="secondary">
            Add skill
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <Badge
              key={skill}
              className="bg-primary text-primary-foreground px-3 py-1 text-sm gap-1"
            >
              {skill}
              <button
                onClick={() => removeSkill(skill)}
                className="ml-1 hover:bg-primary-foreground/20 rounded-full"
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
        </div>
      </div>

      {/* Role Selector */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-foreground">Target role</label>
        <Select value={role} onValueChange={setRole}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select a role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ml-engineer">ML Engineer</SelectItem>
            <SelectItem value="full-stack">Full Stack Developer</SelectItem>
            <SelectItem value="data-scientist">Data Scientist</SelectItem>
            <SelectItem value="devops">DevOps Engineer</SelectItem>
            <SelectItem value="ai-engineer">AI Engineer</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* CTA Button */}
      <Button
        onClick={onAnalyze}
        className="w-full h-12 text-base font-semibold rounded-xl bg-primary hover:bg-primary/90"
      >
        Analyze My Skills
        <ChevronRight className="w-5 h-5 ml-1" />
      </Button>
    </div>
  )
}

// ============== SCAN ANIMATION ==============
const scanSteps = [
  "Scanning 12,487 job postings...",
  "Extracting market skill signals...",
  "Running semantic skill alignment...",
  "Calculating demand-weighted gap score...",
  "Generating intelligence report...",
]

export function ScanAnimation({ onComplete }: { onComplete?: () => void }) {
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < scanSteps.length - 1) {
          return prev + 1
        }
        clearInterval(stepInterval)
        return prev
      })
    }, 700)

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev < 100) {
          return prev + 2.5
        }
        clearInterval(progressInterval)
        return 100
      })
    }, 100)

    const completeTimeout = setTimeout(() => {
      onComplete?.()
    }, 4500)

    return () => {
      clearInterval(stepInterval)
      clearInterval(progressInterval)
      clearTimeout(completeTimeout)
    }
  }, [onComplete])

  return (
    <div className="w-full max-w-md mx-auto text-center space-y-8 py-12">
      {/* Spinning Ring */}
      <div className="relative w-16 h-16 mx-auto">
        <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
        <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin" />
      </div>

      {/* Steps */}
      <div className="space-y-3 text-left">
        {scanSteps.map((step, index) => {
          const isCompleted = index < currentStep
          const isCurrent = index === currentStep
          const isPending = index > currentStep

          return (
            <div
              key={index}
              className={`flex items-center gap-3 transition-all duration-300 ${
                isPending ? "opacity-40" : ""
              }`}
            >
              {isCompleted && (
                <Check className="w-4 h-4 text-success flex-shrink-0" />
              )}
              {isCurrent && (
                <ChevronRight className="w-4 h-4 text-foreground flex-shrink-0" />
              )}
              {isPending && (
                <div className="w-4 h-4 flex-shrink-0" />
              )}
              <span
                className={`text-sm ${
                  isCompleted
                    ? "text-success"
                    : isCurrent
                    ? "text-foreground font-medium"
                    : "text-muted-foreground"
                }`}
              >
                {step}
              </span>
            </div>
          )
        })}
      </div>

      {/* Progress Bar */}
      <div className="w-full">
        <Progress value={progress} className="h-1.5" />
      </div>
    </div>
  )
}

// ============== SKILL GAP DASHBOARD ==============
const matchedSkills = ["Python", "SQL", "Scikit-learn"]
const priorityGaps = [
  { skill: "MLOps", importance: 9, badge: "Critical" },
  { skill: "Deep Learning", importance: 9, badge: "Critical" },
  { skill: "Docker", importance: 8, badge: "High" },
]
const otherGaps = ["PyTorch", "Kubernetes", "AWS", "TensorFlow", "Spark"]

const skillChartData = [
  { skill: "Python", importance: 10 },
  { skill: "MLOps", importance: 9 },
  { skill: "Deep Learning", importance: 9 },
  { skill: "Docker", importance: 8 },
  { skill: "PyTorch", importance: 8 },
  { skill: "Kubernetes", importance: 8 },
  { skill: "AWS", importance: 8 },
  { skill: "SQL", importance: 7 },
]

function getBarColor(importance: number) {
  if (importance >= 9) return "oklch(0.55 0.22 25)"
  if (importance >= 7) return "oklch(0.75 0.15 70)"
  return "oklch(0.50 0.02 260)"
}

export function SkillGapDashboard({ onGenerateRoadmap }: { onGenerateRoadmap?: () => void }) {
  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Skill Analysis */}
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold text-foreground">Your Skill Analysis</h2>
            <Badge className="bg-primary text-primary-foreground px-3 py-1">
              61% Match
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground -mt-4">
            Based on 12,487 job postings for ML Engineer
          </p>

          {/* Matched Skills */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-success" />
                You have
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {matchedSkills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="bg-success/10 text-success border-success/20 px-3 py-1"
                  >
                    <Check className="w-3 h-3 mr-1" />
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Priority Gaps */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Priority gaps</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {priorityGaps.map((gap) => (
                <div
                  key={gap.skill}
                  className="p-3 bg-secondary/50 rounded-lg space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-foreground">{gap.skill}</span>
                    <Badge
                      className={`text-xs ${
                        gap.badge === "Critical"
                          ? "bg-destructive/10 text-destructive border-destructive/20"
                          : "bg-warning/10 text-warning-foreground border-warning/20"
                      }`}
                    >
                      {gap.badge}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          gap.importance >= 9 ? "bg-destructive" : "bg-warning"
                        }`}
                        style={{ width: `${gap.importance * 10}%` }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">
                      Importance: {gap.importance}/10
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Other Gaps */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Other gaps</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {otherGaps.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="px-3 py-1"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Skills Chart */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Top Required Skills</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={skillChartData}
                    layout="vertical"
                    margin={{ top: 0, right: 20, left: 70, bottom: 0 }}
                  >
                    <XAxis type="number" domain={[0, 10]} hide />
                    <YAxis
                      type="category"
                      dataKey="skill"
                      tick={{ fontSize: 12, fill: "oklch(0.50 0.02 260)" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Bar dataKey="importance" radius={[0, 4, 4, 0]}>
                      {skillChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={getBarColor(entry.importance)} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Market Intel */}
        <MarketIntelCard onGenerateRoadmap={onGenerateRoadmap} />
      </div>
    </div>
  )
}

// ============== MARKET INTEL CARD ==============
function MarketIntelCard({ onGenerateRoadmap }: { onGenerateRoadmap?: () => void }) {
  const [demandProgress, setDemandProgress] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => setDemandProgress(91), 300)
    return () => clearTimeout(timer)
  }, [])

  const trendingSkills = ["LLMs", "LangChain", "MLflow", "Kubernetes"]
  const companies = ["Google", "Amazon", "Flipkart", "Swiggy", "PhonePe"]

  return (
    <Card className="h-fit">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl">ML Engineer</CardTitle>
            <p className="text-sm text-muted-foreground">Market Intelligence</p>
          </div>
          <Badge className="bg-success/10 text-success border-success/20">
            12,400+ open roles
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-3 bg-secondary/50 rounded-lg">
            <DollarSign className="w-5 h-5 mx-auto mb-1 text-muted-foreground" />
            <p className="text-lg font-semibold text-foreground">₹12-22 LPA</p>
            <p className="text-xs text-muted-foreground">Avg Salary</p>
          </div>
          <div className="text-center p-3 bg-secondary/50 rounded-lg">
            <BarChart3 className="w-5 h-5 mx-auto mb-1 text-muted-foreground" />
            <p className="text-lg font-semibold text-foreground">91/100</p>
            <p className="text-xs text-muted-foreground">Demand Score</p>
          </div>
          <div className="text-center p-3 bg-secondary/50 rounded-lg">
            <TrendingUp className="w-5 h-5 mx-auto mb-1 text-muted-foreground" />
            <p className="text-lg font-semibold text-success">+34%</p>
            <p className="text-xs text-muted-foreground">YoY Growth</p>
          </div>
        </div>

        {/* Demand Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Market Demand</span>
            <span className="font-medium text-foreground">{demandProgress}%</span>
          </div>
          <Progress value={demandProgress} className="h-2" />
        </div>

        {/* Trending Now */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-foreground">Trending now</h4>
          <div className="flex flex-wrap gap-2">
            {trendingSkills.map((skill) => (
              <Badge
                key={skill}
                className="bg-warning/10 text-warning-foreground border-warning/20 px-3 py-1"
              >
                <TrendingUp className="w-3 h-3 mr-1" />
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        {/* Actively Hiring */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-foreground flex items-center gap-2">
            <Building2 className="w-4 h-4" />
            Actively hiring
          </h4>
          <div className="flex flex-wrap gap-2">
            {companies.map((company) => (
              <Badge
                key={company}
                variant="outline"
                className="px-3 py-1"
              >
                {company}
              </Badge>
            ))}
          </div>
        </div>

        {/* CTA */}
        <Button
          onClick={onGenerateRoadmap}
          className="w-full h-12 text-base font-semibold rounded-xl"
        >
          Generate My Roadmap
          <ChevronRight className="w-5 h-5 ml-1" />
        </Button>
      </CardContent>
    </Card>
  )
}

// ============== ROADMAP TIMELINE ==============
const roadmapData = [
  {
    week: 1,
    topic: "MLOps Fundamentals",
    resource: "Made With ML - MLOps Course",
    hours: 10,
    priority: "CRITICAL",
  },
  {
    week: 2,
    topic: "Deep Learning with PyTorch",
    resource: "Fast.ai Practical Deep Learning",
    hours: 12,
    priority: "CRITICAL",
  },
  {
    week: 3,
    topic: "Docker & Containerization",
    resource: "Docker for Data Science - Coursera",
    hours: 8,
    priority: "HIGH",
  },
  {
    week: 4,
    topic: "Kubernetes Basics",
    resource: "Kubernetes for ML - Pluralsight",
    hours: 10,
    priority: "MEDIUM",
  },
]

export function RoadmapTimeline({ onStartInterview }: { onStartInterview?: () => void }) {
  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground">Your Personalized Roadmap</h2>
        <p className="text-muted-foreground mt-1">Prioritized by market demand</p>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />

        <div className="space-y-6">
          {roadmapData.map((item, index) => (
            <div key={item.week} className="relative flex gap-6">
              {/* Week Badge */}
              <div className="relative z-10 flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                  W{item.week}
                </div>
              </div>

              {/* Card */}
              <Card className="flex-1 hover:shadow-lg transition-shadow duration-200 cursor-pointer group">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {item.topic}
                    </h3>
                    <Badge
                      className={`text-xs ${
                        item.priority === "CRITICAL"
                          ? "bg-destructive/10 text-destructive"
                          : item.priority === "HIGH"
                          ? "bg-warning/10 text-warning-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {item.priority}
                    </Badge>
                  </div>
                  <a
                    href="#"
                    className="text-sm text-primary hover:underline flex items-center gap-1 mb-2"
                  >
                    {item.resource}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    ~{item.hours} hrs
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-8 text-center">
        <Button
          onClick={onStartInterview}
          className="h-12 px-8 text-base font-semibold rounded-xl"
        >
          Start Mock Interview
          <ChevronRight className="w-5 h-5 ml-1" />
        </Button>
      </div>
    </div>
  )
}

// ============== INTERVIEW PREP PAGE ==============
const interviewQuestions = [
  {
    difficulty: "Easy",
    topic: "MLOps",
    question: "What is the difference between ML training and ML inference?",
    tips: [
      "Training involves learning patterns from data to create a model",
      "Inference uses the trained model to make predictions on new data",
      "Discuss computational requirements for each",
    ],
  },
  {
    difficulty: "Medium",
    topic: "Deep Learning",
    question: "Explain the vanishing gradient problem and how to address it.",
    tips: [
      "Gradients become very small during backpropagation in deep networks",
      "Solutions include ReLU activation, batch normalization, residual connections",
      "Mention specific architectures like ResNet",
    ],
  },
  {
    difficulty: "Hard",
    topic: "MLOps",
    question: "How would you design a real-time ML inference system at scale?",
    tips: [
      "Discuss model serving frameworks (TensorFlow Serving, TorchServe)",
      "Cover load balancing, caching, and auto-scaling strategies",
      "Mention monitoring, A/B testing, and model versioning",
    ],
  },
  {
    difficulty: "Medium",
    topic: "Docker",
    question: "How do you optimize Docker images for ML workloads?",
    tips: [
      "Use multi-stage builds to reduce image size",
      "Leverage caching for dependencies installation",
      "Consider GPU-enabled base images when needed",
    ],
  },
  {
    difficulty: "Easy",
    topic: "Python",
    question: "What are generators in Python and when would you use them?",
    tips: [
      "Generators yield values one at a time, saving memory",
      "Useful for processing large datasets that don't fit in memory",
      "Created using yield keyword or generator expressions",
    ],
  },
  {
    difficulty: "Hard",
    topic: "System Design",
    question: "Design a feature store for a large-scale ML platform.",
    tips: [
      "Cover online (low-latency) and offline (batch) feature serving",
      "Discuss feature versioning and point-in-time correctness",
      "Mention tools like Feast, Tecton, or custom solutions",
    ],
  },
]

export function InterviewPrepPage({ onStartMockInterview }: { onStartMockInterview?: () => void }) {
  const [revealedAnswers, setRevealedAnswers] = useState<Set<number>>(new Set())

  const toggleAnswer = (index: number) => {
    const newRevealed = new Set(revealedAnswers)
    if (newRevealed.has(index)) {
      newRevealed.delete(index)
    } else {
      newRevealed.add(index)
    }
    setRevealedAnswers(newRevealed)
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-success/10 text-success border-success/20"
      case "Medium":
        return "bg-warning/10 text-warning-foreground border-warning/20"
      case "Hard":
        return "bg-destructive/10 text-destructive border-destructive/20"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground">Interview Prep</h2>
        <p className="text-muted-foreground mt-1">Questions tailored to your skill gaps</p>
      </div>

      {/* Question Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {interviewQuestions.map((q, index) => (
          <Card
            key={index}
            className="hover:border-primary transition-colors duration-200 cursor-pointer"
            onClick={() => toggleAnswer(index)}
          >
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <Badge className={getDifficultyColor(q.difficulty)}>{q.difficulty}</Badge>
                <Badge variant="secondary" className="text-xs">
                  {q.topic}
                </Badge>
              </div>
              <p className="font-medium text-foreground leading-relaxed">{q.question}</p>
              <button className="text-sm text-primary hover:underline">
                {revealedAnswers.has(index) ? "Hide answer tips" : "Reveal answer tips"}
              </button>
              {revealedAnswers.has(index) && (
                <div className="bg-primary/5 border border-primary/10 rounded-lg p-3 mt-2">
                  <ul className="space-y-2">
                    {q.tips.map((tip, tipIndex) => (
                      <li
                        key={tipIndex}
                        className="text-sm text-muted-foreground flex items-start gap-2"
                      >
                        <span className="text-primary mt-1">•</span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Mock Interview Banner */}
      <Card className="bg-primary text-primary-foreground">
        <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold">Ready for a full mock interview?</h3>
            <p className="text-primary-foreground/80 mt-1">
              AI interviewer, real-time feedback
            </p>
          </div>
          <Button
            onClick={onStartMockInterview}
            variant="secondary"
            className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold px-6"
          >
            Start Mock Interview
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

// ============== CHAT WINDOW ==============
const starterSuggestions = [
  "What should I learn first?",
  "Compare ML vs AI Engineer",
  "Am I ready to apply?",
]

type Message = {
  role: "user" | "ai"
  content: string
}

export function ChatWindow() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping])

  const sendMessage = async (content: string) => {
    if (!content.trim()) return

    setMessages((prev) => [...prev, { role: "user", content }])
    setInput("")
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      setIsTyping(false)
      const responses: Record<string, string> = {
        "What should I learn first?":
          "Based on your profile and market demand, I recommend starting with MLOps fundamentals. It has a 9/10 importance score and is in high demand across 12,400+ job postings for ML Engineers.",
        "Compare ML vs AI Engineer":
          "ML Engineers focus on building and deploying machine learning models at scale, while AI Engineers work on broader AI systems including NLP, computer vision, and generative AI. Both roles overlap in Python and deep learning skills.",
        "Am I ready to apply?":
          "With a 61% match score, you have a solid foundation. I recommend closing the MLOps and Deep Learning gaps first - that would boost your match to ~80% and make you highly competitive for ML Engineer roles.",
      }
      const aiResponse =
        responses[content] ||
        "That's a great question! Based on your skill analysis, I can help you create a personalized learning path. What specific area would you like to focus on?"
      setMessages((prev) => [...prev, { role: "ai", content: aiResponse }])
    }, 1500)
  }

  if (!isExpanded) {
    return (
      <button
        onClick={() => setIsExpanded(true)}
        className="fixed bottom-6 right-6 flex items-center gap-2 bg-primary text-primary-foreground px-5 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 animate-pulse hover:animate-none z-50"
      >
        <Sparkles className="w-5 h-5" />
        <span className="font-medium">Ask SkillPilot</span>
      </button>
    )
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[500px] bg-card border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          <span className="font-semibold text-foreground">SkillPilot AI</span>
          <span className="w-2 h-2 bg-success rounded-full" />
        </div>
        <button
          onClick={() => setIsExpanded(false)}
          className="text-muted-foreground hover:text-foreground transition-colors"
        >
          <Minus className="w-5 h-5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground text-center">
              How can I help with your career journey?
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {starterSuggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => sendMessage(suggestion)}
                  className="text-sm bg-secondary hover:bg-secondary/80 text-secondary-foreground px-3 py-1.5 rounded-full transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm ${
                  message.role === "user"
                    ? "bg-primary text-primary-foreground rounded-br-sm"
                    : "bg-secondary text-secondary-foreground rounded-bl-sm"
                }`}
              >
                {message.content}
              </div>
            </div>
          ))
        )}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-secondary text-secondary-foreground px-4 py-2 rounded-2xl rounded-bl-sm">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                <span
                  className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                  style={{ animationDelay: "0.1s" }}
                />
                <span
                  className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-border">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
            placeholder="Ask anything..."
            className="flex-1"
          />
          <Button onClick={() => sendMessage(input)} size="icon" className="flex-shrink-0">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
