import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  CloudSnow, 
  Thermometer, 
  Clock,
  TrendingDown,
  TrendingUp,
  AlertCircle
} from "lucide-react"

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

interface WeatherForecastProps {
  data: ForecastSummary
}

export function WeatherForecast({ data }: WeatherForecastProps) {
  const getSeverityColor = (snowfall: number) => {
    if (snowfall === 0) return 'bg-green-100 text-green-800 border-green-200'
    if (snowfall < 2) return 'bg-blue-100 text-blue-800 border-blue-200'
    if (snowfall < 4) return 'bg-amber-100 text-amber-800 border-amber-200'
    return 'bg-red-100 text-red-800 border-red-200'
  }

  const getConfidenceColor = (confidence: string) => {
    if (confidence === 'High') return 'bg-green-100 text-green-800 border-green-200'
    if (confidence === 'Moderate') return 'bg-amber-100 text-amber-800 border-amber-200'
    return 'bg-slate-100 text-slate-800 border-slate-200'
  }

  return (
    <div className="space-y-6">
      {/* Main Forecast Card */}
      <Card className="border-0 shadow-xl bg-gradient-to-br from-blue-50 to-white">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <CardTitle className="text-2xl flex items-center gap-2">
                <CloudSnow className="w-7 h-7 text-blue-600" />
                Weekend Snow Forecast
              </CardTitle>
              <CardDescription>Philadelphia, PA</CardDescription>
            </div>
            <Badge className={getConfidenceColor(data.confidence)}>
              {data.confidence} Confidence
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Snow Amount */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <div className={`p-2 rounded-lg ${data.hasSnow ? 'bg-blue-100' : 'bg-green-100'}`}>
                  <CloudSnow className={`w-5 h-5 ${data.hasSnow ? 'text-blue-600' : 'text-green-600'}`} />
                </div>
                <h3 className="font-semibold text-slate-700">Snowfall</h3>
              </div>
              <p className="text-3xl font-bold text-slate-900 mb-1">
                {data.totalSnowfall}
                <span className="text-lg text-slate-500 ml-1">inches</span>
              </p>
              <Badge className={getSeverityColor(data.totalSnowfall)}>
                {data.totalSnowfall === 0 ? 'No Snow Expected' :
                 data.totalSnowfall < 2 ? 'Light Snow' :
                 data.totalSnowfall < 4 ? 'Moderate Snow' : 'Heavy Snow'}
              </Badge>
            </div>

            <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-orange-100">
                  <Thermometer className="w-5 h-5 text-orange-600" />
                </div>
                <h3 className="font-semibold text-slate-700">Temperature</h3>
              </div>
              <div className="flex items-baseline gap-2 mb-1">
                <p className="text-3xl font-bold text-slate-900">
                  {data.avgTemp}°F
                </p>
                <span className="text-sm text-slate-500">avg</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <div className="flex items-center gap-1">
                  <TrendingDown className="w-4 h-4 text-blue-500" />
                  <span>{data.minTemp}°F</span>
                </div>
                <div className="flex items-center gap-1">
                  <TrendingUp className="w-4 h-4 text-red-500" />
                  <span>{data.maxTemp}°F</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-purple-100">
                  <Clock className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="font-semibold text-slate-700">Timing</h3>
              </div>
              {data.hasSnow && data.snowStart && data.snowEnd ? (
                <div className="space-y-2">
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-medium">Starts</p>
                    <p className="text-sm font-medium text-slate-900">{data.snowStart}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-medium">Ends</p>
                    <p className="text-sm font-medium text-slate-900">{data.snowEnd}</p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-green-700">
                  <AlertCircle className="w-4 h-4" />
                  <p className="text-sm font-medium">No snow timing to report</p>
                </div>
              )}
            </div>
          </div>

          {/* Detailed Forecast */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-slate-50 px-6 py-3 border-b border-slate-200">
              <h3 className="font-semibold text-slate-900">Detailed Forecast</h3>
            </div>
            <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
              {data.details.map((detail, index) => (
                <div key={index} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-4 flex-1">
                    <img
                      src={`https://openweathermap.org/img/wn/${detail.icon}.png`}
                      alt={detail.description}
                      className="w-12 h-12"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-slate-900">{detail.date}</p>
                      <p className="text-sm text-slate-500 capitalize">{detail.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-sm text-slate-500">Temp</p>
                      <p className="font-semibold text-slate-900">{detail.temp}°F</p>
                    </div>
                    {detail.snow > 0 && (
                      <div className="text-right">
                        <p className="text-sm text-slate-500">Snow</p>
                        <p className="font-semibold text-blue-600">{detail.snow.toFixed(1)}"</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
