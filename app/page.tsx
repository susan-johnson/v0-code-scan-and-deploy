'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { 
  CloudSnow, 
  Thermometer, 
  Calendar, 
  AlertTriangle,
  Home,
  Car,
  ShieldCheck,
  Wrench,
  AlertCircle,
  Loader2
} from "lucide-react"
import { WeatherForecast } from "@/components/weather-forecast"
import { PreparationTips } from "@/components/preparation-tips"

interface WeatherData {
  list: Array<{
    dt: number
    main: {
      temp: number
      temp_min: number
      temp_max: number
    }
    weather: Array<{
      main: string
      description: string
      icon: string
    }>
    snow?: {
      '3h': number
    }
    dt_txt: string
  }>
  city: {
    name: string
  }
}

interface ForecastSummary {
  totalSnowfall: number
  avgTemp: number
  minTemp: number
  maxTemp: number
  snowStart: string | null
  snowEnd: string | null
  confidence: string
  hasSnow: boolean
  details: Array<{
    date: string
    temp: number
    snow: number
    description: string
    icon: string
  }>
}

export default function HomePage() {
  const [weatherData, setWeatherData] = useState<ForecastSummary | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchWeatherData()
  }, [])

  const fetchWeatherData = async () => {
    try {
      setLoading(true)
      setError(null)

      const apiKey = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY
      
      if (!apiKey) {
        throw new Error('Weather API key not configured. Please set NEXT_PUBLIC_OPENWEATHER_API_KEY environment variable.')
      }

      // Philadelphia coordinates
      const lat = 39.9526
      const lon = -75.1652
      
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=imperial`
      )

      if (!response.ok) {
        throw new Error('Failed to fetch weather data')
      }

      const data: WeatherData = await response.json()
      
      // Process weekend forecast (next Saturday and Sunday)
      const now = new Date()
      const currentDay = now.getDay()
      const daysUntilSaturday = (6 - currentDay + 7) % 7 || 7
      
      const saturdayStart = new Date(now)
      saturdayStart.setDate(now.getDate() + daysUntilSaturday)
      saturdayStart.setHours(0, 0, 0, 0)
      
      const sundayEnd = new Date(saturdayStart)
      sundayEnd.setDate(saturdayStart.getDate() + 2)
      sundayEnd.setHours(0, 0, 0, 0)

      const weekendForecasts = data.list.filter(item => {
        const forecastDate = new Date(item.dt * 1000)
        return forecastDate >= saturdayStart && forecastDate < sundayEnd
      })

      let totalSnowfall = 0
      let totalTemp = 0
      let minTemp = Infinity
      let maxTemp = -Infinity
      let snowStart: string | null = null
      let snowEnd: string | null = null
      const details: ForecastSummary['details'] = []

      weekendForecasts.forEach(item => {
        const snow = item.snow?.['3h'] || 0
        const snowInches = snow * 0.0393701 // Convert mm to inches
        totalSnowfall += snowInches
        totalTemp += item.main.temp
        minTemp = Math.min(minTemp, item.main.temp_min)
        maxTemp = Math.max(maxTemp, item.main.temp_max)

        if (snow > 0) {
          if (!snowStart) snowStart = new Date(item.dt * 1000).toLocaleString()
          snowEnd = new Date(item.dt * 1000).toLocaleString()
        }

        details.push({
          date: new Date(item.dt * 1000).toLocaleString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            hour: 'numeric',
            minute: '2-digit'
          }),
          temp: Math.round(item.main.temp),
          snow: snowInches,
          description: item.weather[0].description,
          icon: item.weather[0].icon
        })
      })

      const avgTemp = totalTemp / weekendForecasts.length

      // Determine confidence based on forecast timeline
      const hoursUntilWeekend = (saturdayStart.getTime() - now.getTime()) / (1000 * 60 * 60)
      let confidence = 'High'
      if (hoursUntilWeekend > 120) confidence = 'Moderate'
      if (hoursUntilWeekend > 168) confidence = 'Low'

      setWeatherData({
        totalSnowfall: Math.round(totalSnowfall * 10) / 10,
        avgTemp: Math.round(avgTemp),
        minTemp: Math.round(minTemp),
        maxTemp: Math.round(maxTemp),
        snowStart,
        snowEnd,
        confidence,
        hasSnow: totalSnowfall > 0,
        details
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-slate-50 to-blue-100">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <CloudSnow className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Philadelphia Snow Forecast</h1>
                <p className="text-xs text-slate-500">Weekend Weather & Preparation</p>
              </div>
            </div>
            <Badge variant="outline" className="hidden sm:flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              This Weekend
            </Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Loading State */}
        {loading && (
          <Card className="border-0 shadow-lg">
            <CardContent className="py-12">
              <div className="flex flex-col items-center justify-center gap-4">
                <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
                <p className="text-slate-600">Fetching weekend weather forecast for Philadelphia...</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Error State */}
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              {error}
            </AlertDescription>
          </Alert>
        )}

        {/* Weather Forecast */}
        {weatherData && !loading && (
          <>
            <WeatherForecast data={weatherData} />
            <PreparationTips forecast={weatherData} />
          </>
        )}

        {/* Setup Instructions */}
        {!loading && !weatherData && !error && (
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                Setup Required
              </CardTitle>
              <CardDescription>
                To use this app, you need to configure an OpenWeatherMap API key.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ol className="list-decimal list-inside space-y-2 text-sm text-slate-600">
                <li>Get a free API key from <a href="https://openweathermap.org/api" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">OpenWeatherMap</a></li>
                <li>Create a <code className="bg-slate-100 px-2 py-1 rounded">.env.local</code> file in the project root</li>
                <li>Add: <code className="bg-slate-100 px-2 py-1 rounded">NEXT_PUBLIC_OPENWEATHER_API_KEY=your_api_key</code></li>
                <li>Restart the development server</li>
              </ol>
            </CardContent>
          </Card>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-sm text-slate-500">
            <p>Weather data provided by OpenWeatherMap</p>
            <p className="mt-2">Stay safe and prepared this winter! ❄️</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
