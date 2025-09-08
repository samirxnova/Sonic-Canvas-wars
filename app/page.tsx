"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Wallet,
  Timer,
  Gamepad2,
  Trophy,
  User,
  Palette,
  Activity,
  TrendingUp,
  Users,
  Zap,
  Crown,
  Flame,
  ZoomIn,
  ZoomOut,
  Map,
  Paintbrush,
  Target,
  Medal,
  Star,
  Gift,
  PieChart,
  ExternalLink,
  Award,
} from "lucide-react"

export default function SonicCanvasWars() {
  const [currentView, setCurrentView] = useState("dashboard")
  const [selectedPixel, setSelectedPixel] = useState<any>(null)
  const [bidAmount, setBidAmount] = useState("")
  const [selectedColor, setSelectedColor] = useState("#0000ff")
  const [customColor, setCustomColor] = useState("#0000ff")
  const [rgbR, setRgbR] = useState(0)
  const [rgbG, setRgbG] = useState(0)
  const [rgbB, setRgbB] = useState(255)
  const [showZoom, setShowZoom] = useState(false)
  const [zoomLevel, setZoomLevel] = useState(1)
  const [showMiniMap, setShowMiniMap] = useState(false)
  const [connectedWallet] = useState("0x12a4...f9d2")

  return (
    <div className="min-h-screen bg-background text-foreground font-mono">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-2xl font-bold neon-text text-primary">SONIC CANVAS WARS</div>
            <Badge variant="secondary" className="neon-glow">
              BETA
            </Badge>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <Button
              variant={currentView === "dashboard" ? "default" : "ghost"}
              onClick={() => setCurrentView("dashboard")}
            >
              <Gamepad2 className="w-4 h-4 mr-2" />
              Dashboard
            </Button>
            <Button variant={currentView === "canvas" ? "default" : "ghost"} onClick={() => setCurrentView("canvas")}>
              <Palette className="w-4 h-4 mr-2" />
              Canvas
            </Button>
            <Button
              variant={currentView === "leaderboard" ? "default" : "ghost"}
              onClick={() => setCurrentView("leaderboard")}
            >
              <Trophy className="w-4 h-4 mr-2" />
              Leaderboard
            </Button>
            <Button variant={currentView === "profile" ? "default" : "ghost"} onClick={() => setCurrentView("profile")}>
              <User className="w-4 h-4 mr-2" />
              Profile
            </Button>
            <Button
              variant={currentView === "achievements" ? "default" : "ghost"}
              onClick={() => setCurrentView("achievements")}
            >
              <Award className="w-4 h-4 mr-2" />
              Achievements
            </Button>
          </nav>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm">
              <Wallet className="w-4 h-4 text-primary" />
              <span className="text-muted-foreground">Connected:</span>
              <span className="text-primary font-bold">{connectedWallet}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {currentView === "dashboard" && <DashboardView setCurrentView={setCurrentView} />}
        {currentView === "canvas" && <CanvasView />}
        {currentView === "leaderboard" && <LeaderboardView />}
        {currentView === "profile" && <ProfileView />}
        {currentView === "round-end" && <RoundEndView />}
        {currentView === "achievements" && <AchievementsView setCurrentView={setCurrentView} />}
      </main>
    </div>
  )
}

// Dashboard View Component
function DashboardView({ setCurrentView }: { setCurrentView: (view: string) => void }) {
  const [timeLeft, setTimeLeft] = useState({ hours: 17, minutes: 23, seconds: 45 })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="space-y-8">
      {/* Round Timer - Enhanced */}
      <Card className="neon-glow border-primary/50 bg-gradient-to-r from-card/80 to-card/60 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center justify-between text-primary neon-text">
            <div className="flex items-center gap-2">
              <Timer className="w-5 h-5" />
              Round #47 - Neon Dreams
            </div>
            <Badge variant="secondary" className="neon-glow animate-pulse">
              LIVE
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center space-y-4">
            <div className="text-5xl font-bold text-accent neon-text mb-2 font-mono">
              {String(timeLeft.hours).padStart(2, "0")}:{String(timeLeft.minutes).padStart(2, "0")}:
              {String(timeLeft.seconds).padStart(2, "0")}
            </div>
            <p className="text-muted-foreground">Round ends in</p>
            <Progress value={65} className="w-full h-2" />
            <p className="text-xs text-muted-foreground">65% of round completed</p>
          </div>
        </CardContent>
      </Card>

      {/* Enhanced Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="neon-glow border-secondary/50 hover:border-secondary transition-colors">
          <CardHeader className="pb-2">
            <CardTitle className="text-secondary flex items-center gap-2">
              <Wallet className="w-4 h-4" />
              Your Balance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-secondary neon-text">1,250 $S</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3" />
              +125 $S today
            </p>
          </CardContent>
        </Card>

        <Card className="neon-glow border-accent/50 hover:border-accent transition-colors">
          <CardHeader className="pb-2">
            <CardTitle className="text-accent flex items-center gap-2">
              <Crown className="w-4 h-4" />
              Pixels Owned
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-accent neon-text">34</div>
            <p className="text-xs text-muted-foreground">1.36% of board • Rank #7</p>
          </CardContent>
        </Card>

        <Card className="neon-glow border-primary/50 hover:border-primary transition-colors">
          <CardHeader className="pb-2">
            <CardTitle className="text-primary flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Floor Price
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary neon-text">6 $S</div>
            <p className="text-xs text-muted-foreground">+2 $S from yesterday</p>
          </CardContent>
        </Card>

        <Card className="neon-glow border-chart-4/50 hover:border-chart-4 transition-colors">
          <CardHeader className="pb-2">
            <CardTitle className="text-chart-4 flex items-center gap-2">
              <Flame className="w-4 h-4" />
              Streak
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-chart-4 neon-text">12</div>
            <p className="text-xs text-muted-foreground">Consecutive paints</p>
          </CardContent>
        </Card>
      </div>

      {/* Global Stats and Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Global Stats */}
        <Card className="neon-glow border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Users className="w-5 h-5" />
              Global Stats
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Active Players</span>
              <span className="font-bold text-primary">1,247</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Total Pixels Painted</span>
              <span className="font-bold text-secondary">2,156</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Prize Pool</span>
              <span className="font-bold text-accent">45,230 $S</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Canvas Completion</span>
              <span className="font-bold text-chart-4">86.2%</span>
            </div>
            <Separator />
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">Most Active Color</p>
              <div className="flex items-center justify-center gap-2">
                <div className="w-6 h-6 bg-accent rounded pixel-border neon-glow"></div>
                <span className="font-bold text-accent">Neon Pink</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Live Activity Feed */}
        <Card className="neon-glow border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Activity className="w-5 h-5" />
              Live Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {[
                {
                  user: "0x9f1c...aa92",
                  action: "overpainted",
                  pixel: "#1247",
                  amount: "15 $S",
                  time: "2s ago",
                  color: "bg-primary",
                },
                {
                  user: "0x67b8...e321",
                  action: "painted",
                  pixel: "#0892",
                  amount: "8 $S",
                  time: "5s ago",
                  color: "bg-secondary",
                },
                {
                  user: "0x12a4...f9d2",
                  action: "overpainted",
                  pixel: "#2156",
                  amount: "22 $S",
                  time: "12s ago",
                  color: "bg-accent",
                },
                {
                  user: "0x4d2f...c847",
                  action: "painted",
                  pixel: "#1893",
                  amount: "6 $S",
                  time: "18s ago",
                  color: "bg-chart-4",
                },
                {
                  user: "0x8b3e...9f12",
                  action: "overpainted",
                  pixel: "#0445",
                  amount: "11 $S",
                  time: "25s ago",
                  color: "bg-primary",
                },
                {
                  user: "0x5c7a...d234",
                  action: "painted",
                  pixel: "#1678",
                  amount: "7 $S",
                  time: "31s ago",
                  color: "bg-secondary",
                },
              ].map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-2 rounded-lg bg-muted/20 hover:bg-muted/40 transition-colors"
                >
                  <div className={`w-3 h-3 rounded-full ${activity.color} neon-glow`}></div>
                  <div className="flex-1 text-sm">
                    <span className="text-primary font-mono">{activity.user}</span>
                    <span className="text-muted-foreground"> {activity.action} </span>
                    <span className="text-accent font-bold">Pixel {activity.pixel}</span>
                    <span className="text-muted-foreground"> for </span>
                    <span className="text-secondary font-bold">{activity.amount}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{activity.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Enhanced Enter Canvas Section */}
      <Card className="neon-glow border-primary/50 bg-gradient-to-r from-primary/10 to-accent/10">
        <CardContent className="text-center py-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-primary neon-text">Ready to Paint?</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              Join the battle for canvas supremacy. Paint pixels, defend your territory, and claim your share of the
              prize pool.
            </p>
            <Button
              size="lg"
              className="text-xl px-12 py-6 neon-glow bg-primary hover:bg-primary/80 text-primary-foreground transform hover:scale-105 transition-all duration-200"
              onClick={() => setCurrentView("canvas")}
            >
              <Palette className="w-6 h-6 mr-3" />
              Enter Canvas
            </Button>
            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground mt-4">
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                1,247 players online
              </div>
              <div className="flex items-center gap-1">
                <Zap className="w-4 h-4" />
                High activity zone
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Canvas View Component
function CanvasView() {
  const [zoom, setZoom] = useState(1)
  const [selectedPixel, setSelectedPixel] = useState<{ id: number; x: number; y: number } | null>(null)
  const [bidAmount, setBidAmount] = useState("")
  const [selectedColor, setSelectedColor] = useState("#00ffff")
  const [showMiniMap, setShowMiniMap] = useState(false)
  const [hoveredPixel, setHoveredPixel] = useState<{ id: number; x: number; y: number } | null>(null)
  const [customColor, setCustomColor] = useState("#0000ff")
  const [rgbR, setRgbR] = useState(0)
  const [rgbG, setRgbG] = useState(0)
  const [rgbB, setRgbB] = useState(255)

  // Generate dummy pixel data for 50x50 grid
  const generatePixelData = () => {
    const pixels = []
    const colors = ["#00ffff", "#ff00ff", "#ffff00", "#ff6600", "#00ff00", "#ff0066", "#6600ff", "#ffffff"]
    const owners = ["0x12a4...f9d2", "0x9f1c...aa92", "0x67b8...e321", "0x4d2f...c847", "0x8b3e...9f12"]

    const primaryColors = [
      { name: "Blue", value: "#0000ff" },
      { name: "Red", value: "#ff0000" },
      { name: "Yellow", value: "#ffff00" },
      { name: "Green", value: "#00ff00" },
      { name: "Magenta", value: "#ff00ff" },
      { name: "Cyan", value: "#00ffff" },
      { name: "White", value: "#ffffff" },
      { name: "Black", value: "#000000" },
    ]

    const rgbToHex = (r: number, g: number, b: number) => {
      return (
        "#" +
        [r, g, b]
          .map((x) => {
            const hex = x.toString(16)
            return hex.length === 1 ? "0" + hex : hex
          })
          .join("")
      )
    }

    const hexToRgb = (hex: string) => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
      return result
        ? {
            r: Number.parseInt(result[1], 16),
            g: Number.parseInt(result[2], 16),
            b: Number.parseInt(result[3], 16),
          }
        : null
    }

    const handleCustomColorChange = (color: string) => {
      setCustomColor(color)
      setSelectedColor(color)
      const rgb = hexToRgb(color)
      if (rgb) {
        setRgbR(rgb.r)
        setRgbG(rgb.g)
        setRgbB(rgb.b)
      }
    }

    const handleRgbChange = (r: number, g: number, b: number) => {
      setRgbR(r)
      setRgbG(g)
      setRgbB(b)
      const hex = rgbToHex(r, g, b)
      setCustomColor(hex)
      setSelectedColor(hex)
    }

    for (let i = 0; i < 2500; i++) {
      const x = i % 50
      const y = Math.floor(i / 50)
      pixels.push({
        id: i,
        x,
        y,
        color: colors[Math.floor(Math.random() * colors.length)],
        owner: owners[Math.floor(Math.random() * owners.length)],
        price: Math.floor(Math.random() * 20) + 5,
        contested: Math.random() > 0.9,
      })
    }
    return pixels
  }

  const [pixels] = useState(generatePixelData())

  const neonColors = [
    { name: "Cyan", value: "#00ffff" },
    { name: "Magenta", value: "#ff00ff" },
    { name: "Yellow", value: "#ffff00" },
    { name: "Orange", value: "#ff6600" },
    { name: "Green", value: "#00ff00" },
    { name: "Pink", value: "#ff0066" },
    { name: "Purple", value: "#6600ff" },
    { name: "White", value: "#ffffff" },
  ]

  const handlePixelClick = (pixel: any) => {
    setSelectedPixel(pixel)
    setBidAmount((pixel.price + 1).toString())
  }

  const handlePaintPixel = () => {
    if (selectedPixel && bidAmount) {
      // Simulate painting animation
      const pixelElement = document.getElementById(`pixel-${selectedPixel.id}`)
      if (pixelElement) {
        pixelElement.style.backgroundColor = selectedColor
        pixelElement.classList.add("animate-pulse")
        setTimeout(() => {
          pixelElement.classList.remove("animate-pulse")
        }, 1000)
      }
      setSelectedPixel(null)
      setBidAmount("")
    }
  }

  const primaryColors = [
    { name: "Blue", value: "#0000ff" },
    { name: "Red", value: "#ff0000" },
    { name: "Yellow", value: "#ffff00" },
    { name: "Green", value: "#00ff00" },
    { name: "Magenta", value: "#ff00ff" },
    { name: "Cyan", value: "#00ffff" },
    { name: "White", value: "#ffffff" },
    { name: "Black", value: "#000000" },
  ]

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return result
      ? {
          r: Number.parseInt(result[1], 16),
          g: Number.parseInt(result[2], 16),
          b: Number.parseInt(result[3], 16),
        }
      : null
  }

  const rgbToHex = (r: number, g: number, b: number) => {
    return (
      "#" +
      [r, g, b]
        .map((x) => {
          const hex = x.toString(16)
          return hex.length === 1 ? "0" + hex : hex
        })
        .join("")
    )
  }

  const handleCustomColorChange = (color: string) => {
    setCustomColor(color)
    setSelectedColor(color)
    const rgb = hexToRgb(color)
    if (rgb) {
      setRgbR(rgb.r)
      setRgbG(rgb.g)
      setRgbB(rgb.b)
    }
  }

  const handleRgbChange = (r: number, g: number, b: number) => {
    setRgbR(r)
    setRgbG(g)
    setRgbB(b)
    const hex = rgbToHex(r, g, b)
    setCustomColor(hex)
    setSelectedColor(hex)
  }

  return (
    <div className="space-y-6">
      {/* Canvas Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-bold text-primary neon-text">Canvas Battlefield</h2>
          <Badge variant="secondary" className="neon-glow animate-pulse">
            LIVE
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setZoom(Math.max(0.5, zoom - 0.25))} className="neon-glow">
            <ZoomOut className="w-4 h-4" />
          </Button>
          <span className="text-sm font-mono px-2">{Math.round(zoom * 100)}%</span>
          <Button variant="outline" size="sm" onClick={() => setZoom(Math.min(3, zoom + 0.25))} className="neon-glow">
            <ZoomIn className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={() => setShowMiniMap(!showMiniMap)} className="neon-glow">
            <Map className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Canvas Area */}
        <div className="lg:col-span-3">
          <Card className="neon-glow border-primary/50 overflow-hidden">
            <CardContent className="p-4">
              <div className="relative">
                {/* Canvas Grid */}
                <div
                  className="grid grid-cols-50 gap-0 mx-auto border-2 border-primary/50 neon-glow"
                  style={{
                    transform: `scale(${zoom})`,
                    transformOrigin: "top left",
                    width: "500px",
                    height: "500px",
                  }}
                >
                  <TooltipProvider>
                    {pixels.map((pixel) => (
                      <Tooltip key={pixel.id}>
                        <TooltipTrigger asChild>
                          <div
                            id={`pixel-${pixel.id}`}
                            className={`w-2 h-2 cursor-pointer transition-all duration-200 hover:scale-150 hover:z-10 relative pixel-border ${
                              pixel.contested ? "ring-2 ring-destructive animate-pulse" : ""
                            }`}
                            style={{ backgroundColor: pixel.color }}
                            onClick={() => handlePixelClick(pixel)}
                            onMouseEnter={() => setHoveredPixel(pixel)}
                            onMouseLeave={() => setHoveredPixel(null)}
                          />
                        </TooltipTrigger>
                        <TooltipContent className="bg-card border-primary/50 neon-glow">
                          <div className="text-xs space-y-1">
                            <div className="font-bold text-primary">Pixel #{pixel.id}</div>
                            <div className="text-muted-foreground">Owner: {pixel.owner}</div>
                            <div className="text-secondary font-bold">{pixel.price} $S</div>
                            {pixel.contested && <div className="text-destructive font-bold">CONTESTED!</div>}
                          </div>
                        </TooltipContent>
                      </Tooltip>
                    ))}
                  </TooltipProvider>
                </div>

                {/* Mini Map */}
                {showMiniMap && (
                  <div className="absolute top-4 right-4 w-32 h-32 border-2 border-accent/50 bg-card/90 backdrop-blur-sm neon-glow">
                    <div className="grid grid-cols-50 gap-0 w-full h-full">
                      {pixels.map((pixel) => (
                        <div
                          key={`mini-${pixel.id}`}
                          className="w-full h-full"
                          style={{ backgroundColor: pixel.color }}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Color Picker */}
          <Card className="border-accent/50 mt-4">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-accent">
                <Palette className="w-5 h-5" />
                Color Palette
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3 flex-wrap mb-4">
                {primaryColors.map((color) => (
                  <button
                    key={color.value}
                    className={`w-12 h-12 border-2 transition-all duration-200 hover:scale-110 pixel-border ${
                      selectedColor === color.value ? "border-accent ring-2 ring-accent" : "border-border"
                    }`}
                    style={{ backgroundColor: color.value }}
                    onClick={() => setSelectedColor(color.value)}
                    title={color.name}
                  />
                ))}
              </div>

              <div className="space-y-4 border-t border-border pt-4">
                <div className="text-sm font-semibold">Custom Color</div>

                {/* HEX Input */}
                <div className="flex items-center gap-2">
                  <label className="text-sm text-muted-foreground w-12">HEX:</label>
                  <Input
                    type="text"
                    value={customColor}
                    onChange={(e) => handleCustomColorChange(e.target.value)}
                    className="w-24 font-mono"
                    placeholder="#000000"
                  />
                  <div className="w-8 h-8 border-2 border-border" style={{ backgroundColor: customColor }} />
                </div>

                {/* RGB Inputs */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <label className="text-sm text-muted-foreground w-12">R:</label>
                    <Input
                      type="number"
                      min="0"
                      max="255"
                      value={rgbR}
                      onChange={(e) => handleRgbChange(Number.parseInt(e.target.value) || 0, rgbG, rgbB)}
                      className="w-20"
                    />
                    <input
                      type="range"
                      min="0"
                      max="255"
                      value={rgbR}
                      onChange={(e) => handleRgbChange(Number.parseInt(e.target.value), rgbG, rgbB)}
                      className="flex-1"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="text-sm text-muted-foreground w-12">G:</label>
                    <Input
                      type="number"
                      min="0"
                      max="255"
                      value={rgbG}
                      onChange={(e) => handleRgbChange(rgbR, Number.parseInt(e.target.value) || 0, rgbB)}
                      className="w-20"
                    />
                    <input
                      type="range"
                      min="0"
                      max="255"
                      value={rgbG}
                      onChange={(e) => handleRgbChange(rgbR, Number.parseInt(e.target.value), rgbB)}
                      className="flex-1"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="text-sm text-muted-foreground w-12">B:</label>
                    <Input
                      type="number"
                      min="0"
                      max="255"
                      value={rgbB}
                      onChange={(e) => handleRgbChange(rgbR, rgbG, Number.parseInt(e.target.value) || 0)}
                      className="w-20"
                    />
                    <input
                      type="range"
                      min="0"
                      max="255"
                      value={rgbB}
                      onChange={(e) => handleRgbChange(rgbR, rgbG, Number.parseInt(e.target.value))}
                      className="flex-1"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <div className="text-sm text-muted-foreground">Selected:</div>
                <div className="w-6 h-6 border-2 border-accent" style={{ backgroundColor: selectedColor }} />
                <div className="text-sm font-bold text-accent">
                  {primaryColors.find((c) => c.value === selectedColor)?.name || selectedColor}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Activity Feed Sidebar */}
        <div className="space-y-6">
          {/* Live Activity */}
          <Card className="neon-glow border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <Activity className="w-5 h-5" />
                Live Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {[
                  {
                    user: "0x9f1c...aa92",
                    action: "overpainted",
                    pixel: "#1247",
                    amount: "15 $S",
                    time: "2s ago",
                    color: "#00ffff",
                  },
                  {
                    user: "0x67b8...e321",
                    action: "painted",
                    pixel: "#0892",
                    amount: "8 $S",
                    time: "5s ago",
                    color: "#ff00ff",
                  },
                  {
                    user: "0x12a4...f9d2",
                    action: "overpainted",
                    pixel: "#2156",
                    amount: "22 $S",
                    time: "12s ago",
                    color: "#ffff00",
                  },
                  {
                    user: "0x4d2f...c847",
                    action: "painted",
                    pixel: "#1893",
                    amount: "6 $S",
                    time: "18s ago",
                    color: "#ff6600",
                  },
                  {
                    user: "0x8b3e...9f12",
                    action: "overpainted",
                    pixel: "#0445",
                    amount: "11 $S",
                    time: "25s ago",
                    color: "#00ff00",
                  },
                  {
                    user: "0x5c7a...d234",
                    action: "painted",
                    pixel: "#1678",
                    amount: "7 $S",
                    time: "31s ago",
                    color: "#ff0066",
                  },
                ].map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-2 rounded-lg bg-muted/20 hover:bg-muted/40 transition-colors"
                  >
                    <div className="w-3 h-3 rounded-full neon-glow" style={{ backgroundColor: activity.color }} />
                    <div className="flex-1 text-xs">
                      <div className="text-primary font-mono">{activity.user}</div>
                      <div className="text-muted-foreground">
                        {activity.action} <span className="text-accent font-bold">#{activity.pixel}</span>
                      </div>
                      <div className="text-secondary font-bold">{activity.amount}</div>
                    </div>
                    <span className="text-xs text-muted-foreground">{activity.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Canvas Stats */}
          <Card className="neon-glow border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <Target className="w-5 h-5" />
                Canvas Stats
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">Painted Pixels</span>
                <span className="font-bold text-primary">2,156/2,500</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">Contested</span>
                <span className="font-bold text-destructive">47</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">Avg Price</span>
                <span className="font-bold text-secondary">12.4 $S</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">Your Pixels</span>
                <span className="font-bold text-accent">34</span>
              </div>
              <Progress value={86.2} className="w-full h-2" />
              <p className="text-xs text-muted-foreground text-center">86.2% Complete</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Paint Pixel Modal */}
      <Dialog open={!!selectedPixel} onOpenChange={() => setSelectedPixel(null)}>
        <DialogContent className="neon-glow border-primary/50">
          <DialogHeader>
            <DialogTitle className="text-primary neon-text">Paint Pixel #{selectedPixel?.id}</DialogTitle>
          </DialogHeader>
          {selectedPixel && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <Label className="text-muted-foreground">Current Owner</Label>
                  <div className="font-mono text-primary">{pixels[selectedPixel.id]?.owner}</div>
                </div>
                <div>
                  <Label className="text-muted-foreground">Current Price</Label>
                  <div className="font-bold text-secondary">{pixels[selectedPixel.id]?.price} $S</div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bid-amount">Your Bid (minimum: {(pixels[selectedPixel.id]?.price || 0) + 1} $S)</Label>
                <Input
                  id="bid-amount"
                  type="number"
                  value={bidAmount}
                  onChange={(e) => setBidAmount(e.target.value)}
                  min={(pixels[selectedPixel.id]?.price || 0) + 1}
                  className="neon-glow"
                />
              </div>

              <div className="space-y-2">
                <Label>Selected Color</Label>
                <div className="flex items-center gap-2">
                  <div
                    className="w-8 h-8 rounded border-2 border-accent neon-glow"
                    style={{ backgroundColor: selectedColor }}
                  />
                  <span className="text-accent font-bold">
                    {primaryColors.find((c) => c.value === selectedColor)?.name || "Custom"}
                  </span>
                </div>
              </div>

              <Button
                onClick={handlePaintPixel}
                className="w-full neon-glow bg-primary hover:bg-primary/80"
                disabled={!bidAmount || Number.parseInt(bidAmount) <= (pixels[selectedPixel.id]?.price || 0)}
              >
                <Paintbrush className="w-4 h-4 mr-2" />
                Paint Pixel for {bidAmount} $S
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

// Leaderboard View Component
function LeaderboardView() {
  const [selectedTab, setSelectedTab] = useState<"current" | "rewards">("current")

  // Dummy leaderboard data
  const leaderboardData = [
    {
      rank: 1,
      wallet: "0x12a4...f9d2",
      pixels: 340,
      percentage: 13.6,
      projectedReward: 22615,
      badge: "👑",
      tier: "gold",
      isCurrentUser: true,
    },
    {
      rank: 2,
      wallet: "0x9f1c...aa92",
      pixels: 210,
      percentage: 8.4,
      projectedReward: 3618,
      badge: "🥈",
      tier: "silver",
      isCurrentUser: false,
    },
    {
      rank: 3,
      wallet: "0x67b8...e321",
      pixels: 150,
      percentage: 6.0,
      projectedReward: 2712,
      badge: "🥉",
      tier: "bronze",
      isCurrentUser: false,
    },
    {
      rank: 4,
      wallet: "0x4d2f...c847",
      pixels: 125,
      percentage: 5.0,
      projectedReward: 2260,
      badge: "🏅",
      tier: "top10",
      isCurrentUser: false,
    },
    {
      rank: 5,
      wallet: "0x8b3e...9f12",
      pixels: 98,
      percentage: 3.9,
      projectedReward: 1769,
      badge: "🏅",
      tier: "top10",
      isCurrentUser: false,
    },
    {
      rank: 6,
      wallet: "0x5c7a...d234",
      pixels: 87,
      percentage: 3.5,
      projectedReward: 1571,
      badge: "🏅",
      tier: "top10",
      isCurrentUser: false,
    },
    {
      rank: 7,
      wallet: "0x2f9b...8e45",
      pixels: 76,
      percentage: 3.0,
      projectedReward: 1372,
      badge: "🏅",
      tier: "top10",
      isCurrentUser: false,
    },
    {
      rank: 8,
      wallet: "0x7e3c...1a67",
      pixels: 65,
      percentage: 2.6,
      projectedReward: 1174,
      badge: "🏅",
      tier: "top10",
      isCurrentUser: false,
    },
    {
      rank: 9,
      wallet: "0x9a8f...4b23",
      pixels: 54,
      percentage: 2.2,
      projectedReward: 975,
      badge: "🏅",
      tier: "top10",
      isCurrentUser: false,
    },
    {
      rank: 10,
      wallet: "0x6d5e...7c89",
      pixels: 43,
      percentage: 1.7,
      projectedReward: 777,
      badge: "🏅",
      tier: "top10",
      isCurrentUser: false,
    },
  ]

  const totalPrizePool = 45230
  const topPlayerReward = Math.round(totalPrizePool * 0.5)
  const othersReward = Math.round(totalPrizePool * 0.3)
  const treasuryReward = Math.round(totalPrizePool * 0.2)

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "gold":
        return "text-yellow-400 border-yellow-400/50"
      case "silver":
        return "text-gray-300 border-gray-300/50"
      case "bronze":
        return "text-orange-400 border-orange-400/50"
      case "top10":
        return "text-primary border-primary/50"
      default:
        return "text-muted-foreground border-border"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-bold text-primary neon-text">Leaderboard</h2>
          <Badge variant="secondary" className="neon-glow animate-pulse">
            LIVE
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant={selectedTab === "current" ? "default" : "outline"}
            onClick={() => setSelectedTab("current")}
            className="neon-glow"
          >
            <Trophy className="w-4 h-4 mr-2" />
            Rankings
          </Button>
          <Button
            variant={selectedTab === "rewards" ? "default" : "outline"}
            onClick={() => setSelectedTab("rewards")}
            className="neon-glow"
          >
            <Gift className="w-4 h-4 mr-2" />
            Rewards
          </Button>
        </div>
      </div>

      {selectedTab === "current" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Leaderboard */}
          <div className="lg:col-span-2">
            <Card className="neon-glow border-primary/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <Crown className="w-5 h-5" />
                  Top Players - Round #47
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-border/50">
                      <TableHead className="text-muted-foreground">Rank</TableHead>
                      <TableHead className="text-muted-foreground">Player</TableHead>
                      <TableHead className="text-muted-foreground">Pixels</TableHead>
                      <TableHead className="text-muted-foreground">Share</TableHead>
                      <TableHead className="text-muted-foreground">Projected</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {leaderboardData.map((player) => (
                      <TableRow
                        key={player.rank}
                        className={`border-border/30 hover:bg-muted/20 transition-colors ${
                          player.isCurrentUser ? "bg-primary/10 border-primary/30" : ""
                        }`}
                      >
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className="text-2xl">{player.badge}</span>
                            <span className="font-bold text-foreground">#{player.rank}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span
                              className={`font-mono ${player.isCurrentUser ? "text-primary font-bold" : "text-foreground"}`}
                            >
                              {player.wallet}
                            </span>
                            {player.isCurrentUser && (
                              <Badge variant="secondary" className="text-xs neon-glow">
                                YOU
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="font-bold text-accent">{player.pixels}</span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-secondary">{player.percentage}%</span>
                            <Progress value={player.percentage} className="w-16 h-2" />
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="font-bold text-chart-4">{player.projectedReward.toLocaleString()} $S</span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>

          {/* Stats Sidebar */}
          <div className="space-y-6">
            {/* Your Position */}
            <Card className="neon-glow border-accent/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-accent">
                  <Star className="w-5 h-5" />
                  Your Position
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-4xl font-bold text-accent neon-text mb-2">#1</div>
                  <p className="text-muted-foreground">Current Rank</p>
                </div>
                <Separator />
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Pixels Owned</span>
                    <span className="font-bold text-primary">340</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Board Share</span>
                    <span className="font-bold text-secondary">13.6%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Projected Reward</span>
                    <span className="font-bold text-chart-4">22,615 $S</span>
                  </div>
                </div>
                <div className="text-center pt-2">
                  <Badge variant="secondary" className="neon-glow">
                    👑 LEADING
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Competition Stats */}
            <Card className="neon-glow border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <Target className="w-5 h-5" />
                  Competition Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground text-sm">Total Players</span>
                  <span className="font-bold text-primary">1,247</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground text-sm">Active Painters</span>
                  <span className="font-bold text-secondary">892</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground text-sm">Prize Pool</span>
                  <span className="font-bold text-accent">45,230 $S</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground text-sm">Avg Pixels/Player</span>
                  <span className="font-bold text-chart-4">1.7</span>
                </div>
                <Separator />
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-2">Time Remaining</p>
                  <div className="text-xl font-bold text-destructive neon-text">17h 23m</div>
                </div>
              </CardContent>
            </Card>

            {/* Badge Showcase */}
            <Card className="neon-glow border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <Medal className="w-5 h-5" />
                  Badge Tiers
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between p-2 rounded-lg bg-yellow-400/10 border border-yellow-400/30">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">👑</span>
                    <span className="text-yellow-400 font-bold">Gold Crown</span>
                  </div>
                  <span className="text-xs text-muted-foreground">#1</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-gray-300/10 border border-gray-300/30">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🥈</span>
                    <span className="text-gray-300 font-bold">Silver Medal</span>
                  </div>
                  <span className="text-xs text-muted-foreground">#2</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-orange-400/10 border border-orange-400/30">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🥉</span>
                    <span className="text-orange-400 font-bold">Bronze Medal</span>
                  </div>
                  <span className="text-xs text-muted-foreground">#3</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-primary/10 border border-primary/30">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🏅</span>
                    <span className="text-primary font-bold">Top 10 Badge</span>
                  </div>
                  <span className="text-xs text-muted-foreground">#4-10</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {selectedTab === "rewards" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Reward Distribution */}
          <Card className="neon-glow border-primary/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-primary">
                <PieChart className="w-5 h-5" />
                Reward Distribution
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-accent neon-text mb-2">
                  {totalPrizePool.toLocaleString()} $S
                </div>
                <p className="text-muted-foreground">Total Prize Pool</p>
              </div>

              <div className="space-y-4">
                {/* Top Player Reward */}
                <div className="flex items-center justify-between p-4 rounded-lg bg-yellow-400/10 border border-yellow-400/30">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-yellow-400/20 flex items-center justify-center">
                      <Crown className="w-6 h-6 text-yellow-400" />
                    </div>
                    <div>
                      <div className="font-bold text-yellow-400">Top Player (50%)</div>
                      <div className="text-sm text-muted-foreground">Winner takes all</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-yellow-400 text-xl">{topPlayerReward.toLocaleString()} $S</div>
                    <div className="text-xs text-muted-foreground">0x12a4...f9d2</div>
                  </div>
                </div>

                {/* Other Players Reward */}
                <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/10 border border-secondary/30">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
                      <Users className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <div className="font-bold text-secondary">Other Players (30%)</div>
                      <div className="text-sm text-muted-foreground">Pro-rata distribution</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-secondary text-xl">{othersReward.toLocaleString()} $S</div>
                    <div className="text-xs text-muted-foreground">1,246 players</div>
                  </div>
                </div>

                {/* Treasury Reward */}
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/10 border border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-muted/20 flex items-center justify-center">
                      <Wallet className="w-6 h-6 text-muted-foreground" />
                    </div>
                    <div>
                      <div className="font-bold text-muted-foreground">Treasury (20%)</div>
                      <div className="text-sm text-muted-foreground">Platform development</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-muted-foreground text-xl">{treasuryReward.toLocaleString()} $S</div>
                    <div className="text-xs text-muted-foreground">Protocol fund</div>
                  </div>
                </div>
              </div>

              <div className="text-center pt-4">
                <p className="text-sm text-muted-foreground">Rewards distributed automatically when round ends</p>
              </div>
            </CardContent>
          </Card>

          {/* Your Projected Rewards */}
          <Card className="neon-glow border-accent/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-accent">
                <Gift className="w-5 h-5" />
                Your Projected Rewards
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-accent neon-text mb-2">22,615 $S</div>
                <p className="text-muted-foreground">If round ended now</p>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-primary/10 border border-primary/30">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-primary">Top Player Bonus</span>
                    <span className="text-primary">50%</span>
                  </div>
                  <div className="text-2xl font-bold text-primary">22,615 $S</div>
                  <p className="text-xs text-muted-foreground mt-1">You're currently #1!</p>
                </div>

                <div className="p-4 rounded-lg bg-muted/10 border border-border">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-muted-foreground">Badge NFT</span>
                    <span className="text-2xl">👑</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Gold Crown Badge</p>
                  <p className="text-xs text-muted-foreground mt-1">Exclusive NFT for #1 player</p>
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <h4 className="font-bold text-foreground">Scenarios:</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">If you stay #1:</span>
                    <span className="font-bold text-primary">22,615 $S + 👑</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">If you drop to #2:</span>
                    <span className="font-bold text-secondary">3,618 $S + 🥈</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">If you drop to #3:</span>
                    <span className="font-bold text-chart-4">2,712 $S + 🥉</span>
                  </div>
                </div>
              </div>

              <div className="text-center pt-4">
                <Button className="neon-glow bg-accent hover:bg-accent/80" size="lg">
                  <Zap className="w-4 h-4 mr-2" />
                  Defend Your Lead!
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

function ProfileView() {
  const [selectedTab, setSelectedTab] = useState<"overview" | "history" | "nfts" | "settings">("overview")

  // Mock player data
  const playerData = {
    wallet: "0x12a4...f9d2",
    joinDate: "2024-01-15",
    totalRounds: 47,
    totalPixelsPainted: 15420,
    totalEarned: 125340,
    averageRank: 3.2,
    bestRank: 1,
    winRate: 23.4,
    favoriteColor: "#0000ff",
    currentStreak: 12,
    longestStreak: 28,
  }

  const roundHistory = [
    { round: 47, rank: 1, pixels: 340, earned: 22615, date: "2024-03-15", status: "winner" },
    { round: 46, rank: 3, pixels: 210, earned: 3200, date: "2024-03-14", status: "top3" },
    { round: 45, rank: 7, pixels: 150, earned: 1800, date: "2024-03-13", status: "top10" },
    { round: 44, rank: 2, pixels: 280, earned: 4500, date: "2024-03-12", status: "top3" },
    { round: 43, rank: 1, pixels: 320, earned: 21000, date: "2024-03-11", status: "winner" },
    { round: 42, rank: 5, pixels: 180, earned: 2100, date: "2024-03-10", status: "top10" },
  ]

  const achievements = [
    { name: "First Victory", description: "Win your first round", earned: true, date: "2024-01-20" },
    { name: "Pixel Master", description: "Paint 10,000+ pixels", earned: true, date: "2024-02-15" },
    { name: "Streak King", description: "Maintain 20+ round streak", earned: true, date: "2024-03-01" },
    { name: "Color Collector", description: "Use all 8 primary colors", earned: true, date: "2024-02-28" },
    { name: "Canvas Dominator", description: "Own 20%+ of canvas", earned: false, date: null },
    { name: "Speed Painter", description: "Paint 100 pixels in 1 minute", earned: false, date: null },
  ]

  const nftCollection = [
    { id: 1, name: "Canvas Master #001", round: 43, rarity: "Legendary", value: "2.5 ETH" },
    { id: 2, name: "Pixel Warrior #045", round: 41, rarity: "Epic", value: "1.2 ETH" },
    { id: 3, name: "Color Champion #123", round: 38, rarity: "Rare", value: "0.8 ETH" },
  ]

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card className="border-primary/50">
        <CardContent className="p-6">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-primary/20 border-2 border-primary flex items-center justify-center text-4xl font-bold text-primary">
              {playerData.wallet.slice(2, 4).toUpperCase()}
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-primary mb-2">{playerData.wallet}</h1>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <div className="text-muted-foreground">Member Since</div>
                  <div className="font-bold">{playerData.joinDate}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Total Rounds</div>
                  <div className="font-bold text-secondary">{playerData.totalRounds}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Best Rank</div>
                  <div className="font-bold text-accent">#{playerData.bestRank}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Total Earned</div>
                  <div className="font-bold text-chart-4">{playerData.totalEarned.toLocaleString()} $S</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2">
        <Button variant={selectedTab === "overview" ? "default" : "outline"} onClick={() => setSelectedTab("overview")}>
          <User className="w-4 h-4 mr-2" />
          Overview
        </Button>
        <Button variant={selectedTab === "history" ? "default" : "outline"} onClick={() => setSelectedTab("history")}>
          <Activity className="w-4 h-4 mr-2" />
          History
        </Button>
        <Button variant={selectedTab === "nfts" ? "default" : "outline"} onClick={() => setSelectedTab("nfts")}>
          <Award className="w-4 h-4 mr-2" />
          NFTs
        </Button>
        <Button variant={selectedTab === "settings" ? "default" : "outline"} onClick={() => setSelectedTab("settings")}>
          <Gamepad2 className="w-4 h-4 mr-2" />
          Settings
        </Button>
      </div>

      {/* Tab Content */}
      {selectedTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Stats Cards */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="border-primary/30">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-primary">
                    {playerData.totalPixelsPainted.toLocaleString()}
                  </div>
                  <div className="text-sm text-muted-foreground">Pixels Painted</div>
                </CardContent>
              </Card>
              <Card className="border-secondary/30">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-secondary">{playerData.averageRank}</div>
                  <div className="text-sm text-muted-foreground">Avg Rank</div>
                </CardContent>
              </Card>
              <Card className="border-accent/30">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-accent">{playerData.winRate}%</div>
                  <div className="text-sm text-muted-foreground">Win Rate</div>
                </CardContent>
              </Card>
              <Card className="border-chart-4/30">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-chart-4">{playerData.currentStreak}</div>
                  <div className="text-sm text-muted-foreground">Current Streak</div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Performance */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Recent Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {roundHistory.slice(0, 5).map((round) => (
                    <div key={round.round} className="flex items-center justify-between p-3 border border-border">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 flex items-center justify-center text-sm font-bold ${
                            round.status === "winner"
                              ? "bg-yellow-400/20 text-yellow-400"
                              : round.status === "top3"
                                ? "bg-primary/20 text-primary"
                                : "bg-muted/20 text-muted-foreground"
                          }`}
                        >
                          #{round.rank}
                        </div>
                        <div>
                          <div className="font-bold">Round {round.round}</div>
                          <div className="text-sm text-muted-foreground">{round.date}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-secondary">{round.pixels} pixels</div>
                        <div className="text-sm text-chart-4">+{round.earned.toLocaleString()} $S</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Achievements Sidebar */}
          <div className="space-y-6">
            <Card className="border-accent/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-accent">
                  <Medal className="w-5 h-5" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {achievements.map((achievement, index) => (
                    <div
                      key={index}
                      className={`p-3 border ${
                        achievement.earned ? "border-primary/30 bg-primary/5" : "border-border bg-muted/5"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <div className={`w-4 h-4 ${achievement.earned ? "text-primary" : "text-muted-foreground"}`}>
                          {achievement.earned ? "✓" : "○"}
                        </div>
                        <div
                          className={`font-bold text-sm ${achievement.earned ? "text-primary" : "text-muted-foreground"}`}
                        >
                          {achievement.name}
                        </div>
                      </div>
                      <div className="text-xs text-muted-foreground">{achievement.description}</div>
                      {achievement.earned && achievement.date && (
                        <div className="text-xs text-primary mt-1">Earned: {achievement.date}</div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="w-5 h-5" />
                  Favorite Color
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div
                  className="w-16 h-16 mx-auto mb-3 border-2 border-primary"
                  style={{ backgroundColor: playerData.favoriteColor }}
                />
                <div className="font-bold text-primary">{playerData.favoriteColor}</div>
                <div className="text-sm text-muted-foreground">Most used color</div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {selectedTab === "history" && (
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Round History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Round</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Rank</TableHead>
                  <TableHead>Pixels</TableHead>
                  <TableHead>Earned</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {roundHistory.map((round) => (
                  <TableRow key={round.round}>
                    <TableCell className="font-bold">#{round.round}</TableCell>
                    <TableCell>{round.date}</TableCell>
                    <TableCell>
                      <Badge variant={round.rank === 1 ? "default" : round.rank <= 3 ? "secondary" : "outline"}>
                        #{round.rank}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-bold text-secondary">{round.pixels}</TableCell>
                    <TableCell className="font-bold text-chart-4">{round.earned.toLocaleString()} $S</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          round.status === "winner" ? "default" : round.status === "top3" ? "secondary" : "outline"
                        }
                      >
                        {round.status === "winner" ? "Winner" : round.status === "top3" ? "Top 3" : "Top 10"}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {selectedTab === "nfts" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {nftCollection.map((nft) => (
            <Card key={nft.id} className="border-primary/30">
              <CardContent className="p-4">
                <div className="aspect-square mb-4 bg-muted border-2 border-border">
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                    NFT #{nft.id}
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold">{nft.name}</h3>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Round:</span>
                    <span className="text-primary">#{nft.round}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Rarity:</span>
                    <span
                      className={`font-bold ${
                        nft.rarity === "Legendary"
                          ? "text-accent"
                          : nft.rarity === "Epic"
                            ? "text-secondary"
                            : "text-primary"
                      }`}
                    >
                      {nft.rarity}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Value:</span>
                    <span className="font-bold text-chart-4">{nft.value}</span>
                  </div>
                </div>
                <Button className="w-full mt-4 bg-transparent" variant="outline">
                  View on OpenSea
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {selectedTab === "settings" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Account Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-sm text-muted-foreground">Wallet Address</Label>
                <div className="flex items-center gap-2 mt-1">
                  <Input value={playerData.wallet} readOnly className="font-mono" />
                  <Button variant="outline" size="sm">
                    Copy
                  </Button>
                </div>
              </div>
              <div>
                <Label className="text-sm text-muted-foreground">Display Name</Label>
                <Input placeholder="Enter display name" className="mt-1" />
              </div>
              <div>
                <Label className="text-sm text-muted-foreground">Email (Optional)</Label>
                <Input type="email" placeholder="Enter email for notifications" className="mt-1" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gamepad2 className="w-5 h-5" />
                Game Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Auto-bid notifications</div>
                  <div className="text-sm text-muted-foreground">Get notified when outbid</div>
                </div>
                <input type="checkbox" defaultChecked className="w-4 h-4" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Round end alerts</div>
                  <div className="text-sm text-muted-foreground">Alert 1 hour before round ends</div>
                </div>
                <input type="checkbox" defaultChecked className="w-4 h-4" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Show pixel tooltips</div>
                  <div className="text-sm text-muted-foreground">Display pixel info on hover</div>
                </div>
                <input type="checkbox" defaultChecked className="w-4 h-4" />
              </div>
              <div>
                <Label className="text-sm text-muted-foreground">Default bid increment</Label>
                <Input type="number" defaultValue="1" min="1" className="mt-1" />
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

// Placeholder components for other views
function RoundEndView() {
  const [showFireworks, setShowFireworks] = useState(true)
  const [mintingNFT, setMintingNFT] = useState(false)
  const [nftMinted, setNftMinted] = useState(false)

  // Dummy final results data
  const finalResults = {
    roundNumber: 47,
    roundName: "Neon Dreams",
    totalPixels: 2500,
    paintedPixels: 2487,
    totalPlayers: 1247,
    prizePool: 45230,
    canvasIPFS: "QmX4k9Zj2mN8pL7qR5tY6wE3uI9oP1aS2dF4gH7jK8lM9nB",
    winner: {
      wallet: "0x12a4...f9d2",
      pixels: 340,
      percentage: 13.6,
      reward: 22615,
    },
  }

  const badgeWinners = [
    { rank: 1, wallet: "0x12a4...f9d2", badge: "Gold Crown", emoji: "👑", color: "text-yellow-400", reward: 22615 },
    { rank: 2, wallet: "0x9f1c...aa92", badge: "Silver Medal", emoji: "🥈", color: "text-gray-300", reward: 3618 },
    { rank: 3, wallet: "0x67b8...e321", badge: "Bronze Medal", emoji: "🥉", color: "text-orange-400", reward: 2712 },
    { rank: 4, wallet: "0x4d2f...c847", badge: "Top 10 Badge", emoji: "🏅", color: "text-primary", reward: 2260 },
    { rank: 5, wallet: "0x8b3e...9f12", badge: "Top 10 Badge", emoji: "🏅", color: "text-primary", reward: 1769 },
    { rank: 6, wallet: "0x5c7a...d234", badge: "Top 10 Badge", emoji: "🏅", color: "text-primary", reward: 1571 },
    { rank: 7, wallet: "0x2f9b...8e45", badge: "Top 10 Badge", emoji: "🏅", color: "text-primary", reward: 1372 },
    { rank: 8, wallet: "0x7e3c...1a67", badge: "Top 10 Badge", emoji: "🏅", color: "text-primary", reward: 1174 },
    { rank: 9, wallet: "0x9a8f...4b23", badge: "Top 10 Badge", emoji: "🏅", color: "text-primary", reward: 975 },
    { rank: 10, wallet: "0x6d5e...7c89", badge: "Top 10 Badge", emoji: "🏅", color: "text-primary", reward: 777 },
  ]

  // Generate final canvas colors (locked state)
  const generateFinalCanvas = () => {
    const pixels = []
    const colors = ["#00ffff", "#ff00ff", "#ffff00", "#ff6600", "#00ff00", "#ff0066", "#6600ff", "#ffffff"]

    for (let i = 0; i < 2500; i++) {
      pixels.push({
        id: i,
        color: colors[Math.floor(Math.random() * colors.length)],
      })
    }
    return pixels
  }

  const [finalCanvas] = useState(generateFinalCanvas())

  const handleMintNFT = async () => {
    setMintingNFT(true)
    // Simulate minting process
    setTimeout(() => {
      setMintingNFT(false)
      setNftMinted(true)
    }, 3000)
  }

  useEffect(() => {
    // Hide fireworks after 5 seconds
    const timer = setTimeout(() => {
      setShowFireworks(false)
    }, 5000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="space-y-8 relative">
      {/* Fireworks Overlay */}
      {showFireworks && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-accent rounded-full animate-ping"></div>
          <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-primary rounded-full animate-ping animation-delay-500"></div>
          <div className="absolute top-1/2 left-1/3 w-5 h-5 bg-secondary rounded-full animate-ping animation-delay-1000"></div>
          <div className="absolute top-2/3 right-1/3 w-4 h-4 bg-chart-4 rounded-full animate-ping animation-delay-1500"></div>
          <div className="absolute top-1/5 right-1/5 w-3 h-3 bg-chart-5 rounded-full animate-ping animation-delay-2000"></div>
          <div className="absolute bottom-1/4 left-1/5 w-4 h-4 bg-accent rounded-full animate-ping animation-delay-2500"></div>
        </div>
      )}

      {/* Victory Header */}
      <div className="text-center space-y-4">
        <div className="space-y-2">
          <h1 className="text-5xl font-bold text-primary neon-text animate-pulse">ROUND COMPLETE!</h1>
          <h2 className="text-2xl text-accent neon-text">
            Round #{finalResults.roundNumber} - {finalResults.roundName}
          </h2>
        </div>

        <div className="flex items-center justify-center gap-8 text-lg">
          <div className="flex items-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-400" />
            <span className="text-muted-foreground">Winner:</span>
            <span className="font-bold text-yellow-400 font-mono">{finalResults.winner.wallet}</span>
          </div>
          <div className="flex items-center gap-2">
            <Gift className="w-6 h-6 text-accent" />
            <span className="text-muted-foreground">Prize:</span>
            <span className="font-bold text-accent">{finalResults.winner.reward.toLocaleString()} $S</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Final Canvas Showcase */}
        <div className="space-y-6">
          <Card className="neon-glow border-primary/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-primary">
                <Palette className="w-5 h-5" />
                Final Canvas - LOCKED
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Canvas Display */}
              <div className="relative mx-auto" style={{ width: "400px", height: "400px" }}>
                <div className="grid grid-cols-50 gap-0 w-full h-full border-4 border-primary/50 neon-glow">
                  {finalCanvas.map((pixel) => (
                    <div
                      key={pixel.id}
                      className="w-full h-full pixel-border"
                      style={{ backgroundColor: pixel.color }}
                    />
                  ))}
                </div>
                {/* Locked Overlay */}
                <div className="absolute inset-0 bg-background/20 backdrop-blur-[1px] flex items-center justify-center">
                  <div className="text-6xl text-primary neon-text animate-pulse">🔒</div>
                </div>
              </div>

              {/* Canvas Stats */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="text-center p-3 rounded-lg bg-muted/20">
                  <div className="font-bold text-primary">{finalResults.paintedPixels}</div>
                  <div className="text-muted-foreground">Pixels Painted</div>
                </div>
                <div className="text-center p-3 rounded-lg bg-muted/20">
                  <div className="font-bold text-secondary">{finalResults.totalPlayers}</div>
                  <div className="text-muted-foreground">Total Players</div>
                </div>
              </div>

              {/* NFT Minting */}
              <div className="space-y-4">
                <Separator />
                <div className="text-center space-y-3">
                  <h3 className="font-bold text-accent">Mint Canvas NFT</h3>
                  <p className="text-sm text-muted-foreground">Immortalize this epic battle on the blockchain</p>

                  {!nftMinted ? (
                    <Button
                      onClick={handleMintNFT}
                      disabled={mintingNFT}
                      className="neon-glow bg-accent hover:bg-accent/80 text-accent-foreground"
                      size="lg"
                    >
                      {mintingNFT ? (
                        <>
                          <div className="w-4 h-4 border-2 border-accent-foreground border-t-transparent rounded-full animate-spin mr-2" />
                          Minting...
                        </>
                      ) : (
                        <>
                          <Zap className="w-4 h-4 mr-2" />
                          Mint Canvas NFT
                        </>
                      )}
                    </Button>
                  ) : (
                    <div className="space-y-2">
                      <div className="text-green-400 font-bold">✅ NFT Minted Successfully!</div>
                      <div className="text-xs text-muted-foreground font-mono break-all">
                        IPFS: {finalResults.canvasIPFS}
                      </div>
                      <Button variant="outline" className="neon-glow bg-transparent" size="sm">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View on OpenSea
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Badge Winners & Results */}
        <div className="space-y-6">
          {/* Final Results Summary */}
          <Card className="neon-glow border-accent/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-accent">
                <Crown className="w-5 h-5" />
                Final Results
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 rounded-lg bg-primary/10 border border-primary/30">
                  <div className="text-2xl font-bold text-primary neon-text">
                    {finalResults.prizePool.toLocaleString()}
                  </div>
                  <div className="text-sm text-muted-foreground">Total Prize Pool</div>
                </div>
                <div className="text-center p-3 rounded-lg bg-secondary/10 border border-secondary/30">
                  <div className="text-2xl font-bold text-secondary neon-text">
                    {Math.round((finalResults.paintedPixels / finalResults.totalPixels) * 100)}%
                  </div>
                  <div className="text-sm text-muted-foreground">Canvas Complete</div>
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <h4 className="font-bold text-foreground">Reward Distribution:</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center p-2 rounded bg-yellow-400/10">
                    <span className="text-yellow-400">👑 Top Player (50%)</span>
                    <span className="font-bold text-yellow-400">
                      {Math.round(finalResults.prizePool * 0.5).toLocaleString()} $S
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded bg-secondary/10">
                    <span className="text-secondary">👥 Others (30%)</span>
                    <span className="font-bold text-secondary">
                      {Math.round(finalResults.prizePool * 0.3).toLocaleString()} $S
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded bg-muted/10">
                    <span className="text-muted-foreground">🏛️ Treasury (20%)</span>
                    <span className="font-bold text-muted-foreground">
                      {Math.round(finalResults.prizePool * 0.2).toLocaleString()} $S
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Badge Winners */}
          <Card className="neon-glow border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <Medal className="w-5 h-5" />
                Badge Winners - Top 10
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {badgeWinners.map((winner) => (
                  <div
                    key={winner.rank}
                    className={`flex items-center justify-between p-3 rounded-lg border transition-all duration-200 hover:scale-105 ${
                      winner.rank === 1
                        ? "bg-yellow-400/10 border-yellow-400/30 neon-glow"
                        : winner.rank <= 3
                          ? "bg-primary/10 border-primary/30"
                          : "bg-muted/10 border-border"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">{winner.emoji}</div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-foreground">#{winner.rank}</span>
                          <span className={`font-mono text-sm ${winner.color}`}>{winner.wallet}</span>
                          {winner.wallet === "0x12a4...f9d2" && (
                            <Badge variant="secondary" className="text-xs neon-glow">
                              YOU
                            </Badge>
                          )}
                        </div>
                        <div className="text-xs text-muted-foreground">{winner.badge}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`font-bold ${winner.color}`}>{winner.reward.toLocaleString()} $S</div>
                      <div className="text-xs text-muted-foreground">Reward</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Next Round Teaser */}
      <Card className="neon-glow border-primary/50 bg-gradient-to-r from-primary/10 to-accent/10">
        <CardContent className="text-center py-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-primary neon-text">Ready for Round #48?</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              The next battle begins soon. New canvas, new opportunities, bigger prizes!
            </p>
            <div className="flex items-center justify-center gap-6 text-sm">
              <div className="flex items-center gap-1">
                <Timer className="w-4 h-4 text-accent" />
                <span className="text-muted-foreground">Next round starts in:</span>
                <span className="font-bold text-accent">2h 15m</span>
              </div>
            </div>
            <Button
              size="lg"
              className="text-xl px-12 py-6 neon-glow bg-primary hover:bg-primary/80 text-primary-foreground transform hover:scale-105 transition-all duration-200"
            >
              <Gamepad2 className="w-6 h-6 mr-3" />
              Join Next Round
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

const AchievementsView = ({ setCurrentView }: { setCurrentView: (view: string) => void }) => {
  const mockNFTs = [
    {
      id: 1,
      name: "Canvas Master #001",
      image: "/pixel-art-canvas-nft.jpg",
      round: "Round 1",
      date: "2024-01-15",
      rank: 1,
      pixels: 1250,
      rarity: "Legendary",
    },
    {
      id: 2,
      name: "Pixel Warrior #045",
      image: "/pixel-warrior-nft.jpg",
      round: "Round 3",
      date: "2024-02-20",
      rank: 3,
      pixels: 890,
      rarity: "Epic",
    },
    {
      id: 3,
      name: "Color Champion #123",
      image: "/colorful-pixel-champion-nft.jpg",
      round: "Round 5",
      date: "2024-03-10",
      rank: 2,
      pixels: 1100,
      rarity: "Rare",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-primary mb-2">Your Achievements</h1>
        <p className="text-muted-foreground">Collection of earned NFTs from previous rounds</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockNFTs.map((nft) => (
          <Card key={nft.id} className="border-primary/20 hover:border-primary/40 transition-colors">
            <CardContent className="p-4">
              <div className="aspect-square mb-4 bg-muted border-2 border-border overflow-hidden">
                <img
                  src={nft.image || "/placeholder.svg"}
                  alt={nft.name}
                  className="w-full h-full object-cover pixel-border"
                />
              </div>
              <div className="space-y-2">
                <h3 className="font-bold text-lg">{nft.name}</h3>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Round:</span>
                  <span className="text-primary">{nft.round}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Date:</span>
                  <span>{nft.date}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Rank:</span>
                  <span className="text-accent">#{nft.rank}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Pixels:</span>
                  <span className="text-secondary">{nft.pixels}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Rarity:</span>
                  <span
                    className={`font-bold ${
                      nft.rarity === "Legendary"
                        ? "text-accent"
                        : nft.rarity === "Epic"
                          ? "text-secondary"
                          : "text-primary"
                    }`}
                  >
                    {nft.rarity}
                  </span>
                </div>
              </div>
              <Button className="w-full mt-4 bg-transparent" variant="outline">
                View on OpenSea
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-muted">
        <CardContent className="p-6 text-center">
          <Award className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-2">More NFTs Coming Soon!</h3>
          <p className="text-muted-foreground mb-4">Keep playing to earn more unique NFTs from future rounds</p>
          <Button onClick={() => setCurrentView("canvas")}>Join Current Round</Button>
        </CardContent>
      </Card>
    </div>
  )
}
