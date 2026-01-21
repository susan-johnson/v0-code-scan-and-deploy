import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Home,
  Car,
  ShieldCheck,
  Wrench,
  AlertTriangle,
  Package,
  Droplet,
  Battery,
  Flashlight,
  Wind,
  Snowflake,
  Shovel
} from "lucide-react"

interface ForecastSummary {
  totalSnowfall: number
  avgTemp: number
  minTemp: number
  maxTemp: number
  hasSnow: boolean
}

interface PreparationTipsProps {
  forecast: ForecastSummary
}

interface Tip {
  icon: React.ReactNode
  title: string
  description: string
  priority: 'high' | 'medium' | 'low'
}

interface TipCategory {
  title: string
  icon: React.ReactNode
  color: string
  tips: Tip[]
}

export function PreparationTips({ forecast }: PreparationTipsProps) {
  const isFreezingTemp = forecast.minTemp <= 32
  const isHeavySnow = forecast.totalSnowfall >= 4
  const isModerateSnow = forecast.totalSnowfall >= 2 && forecast.totalSnowfall < 4
  const isLightSnow = forecast.totalSnowfall > 0 && forecast.totalSnowfall < 2

  const categories: TipCategory[] = [
    {
      title: 'Indoor Preparation',
      icon: <Home className="w-5 h-5" />,
      color: 'bg-blue-100 text-blue-700',
      tips: [
        {
          icon: <Package className="w-5 h-5" />,
          title: 'Stock Emergency Supplies',
          description: 'Keep at least 3 days of non-perishable food, water (1 gallon per person per day), medications, and essential supplies.',
          priority: isHeavySnow ? 'high' : 'medium'
        },
        {
          icon: <Flashlight className="w-5 h-5" />,
          title: 'Prepare Emergency Kit',
          description: 'Flashlights, batteries, first aid kit, battery-powered radio, blankets, and phone chargers.',
          priority: isHeavySnow ? 'high' : 'low'
        },
        {
          icon: <Battery className="w-5 h-5" />,
          title: 'Charge Devices',
          description: 'Fully charge phones, tablets, laptops, and portable battery packs before the storm.',
          priority: 'medium'
        },
        {
          icon: <Droplet className="w-5 h-5" />,
          title: 'Protect Pipes',
          description: 'Let faucets drip slightly if temperatures drop below freezing. Open cabinet doors under sinks to allow warm air circulation.',
          priority: isFreezingTemp ? 'high' : 'low'
        }
      ]
    },
    {
      title: 'Outdoor Preparation',
      icon: <Wind className="w-5 h-5" />,
      color: 'bg-purple-100 text-purple-700',
      tips: [
        {
          icon: <Wind className="w-5 h-5" />,
          title: 'Clear Gutters & Drains',
          description: 'Remove leaves and debris from gutters, downspouts, and storm drains to prevent ice dams and water damage.',
          priority: forecast.hasSnow ? 'high' : 'low'
        },
        {
          icon: <Snowflake className="w-5 h-5" />,
          title: 'Trim Trees & Branches',
          description: 'Remove dead or overhanging branches that could break under snow weight and cause damage.',
          priority: isHeavySnow ? 'high' : 'medium'
        },
        {
          icon: <Shovel className="w-5 h-5" />,
          title: 'Prepare Snow Removal Tools',
          description: 'Have snow shovels, ice melt/salt, and snow brushes ready. Consider a snow blower for heavy accumulation.',
          priority: forecast.hasSnow ? 'high' : 'low'
        },
        {
          icon: <Home className="w-5 h-5" />,
          title: 'Secure Outdoor Items',
          description: 'Bring in or secure patio furniture, decorations, and other items that could be damaged or blown around.',
          priority: 'medium'
        }
      ]
    },
    {
      title: 'Vehicle Preparation',
      icon: <Car className="w-5 h-5" />,
      color: 'bg-amber-100 text-amber-700',
      tips: [
        {
          icon: <Car className="w-5 h-5" />,
          title: 'Winter Emergency Kit',
          description: 'Pack blankets, snacks, water, ice scraper, jumper cables, flashlight, and a small shovel in your vehicle.',
          priority: forecast.hasSnow ? 'high' : 'medium'
        },
        {
          icon: <Wrench className="w-5 h-5" />,
          title: 'Check Tire Condition',
          description: 'Ensure tires have adequate tread and proper inflation. Consider snow tires for better traction.',
          priority: isHeavySnow ? 'high' : 'medium'
        },
        {
          icon: <Droplet className="w-5 h-5" />,
          title: 'Winter Fluids',
          description: 'Fill gas tank, check antifreeze levels, use winter windshield washer fluid rated for freezing temperatures.',
          priority: isFreezingTemp ? 'high' : 'low'
        },
        {
          icon: <Battery className="w-5 h-5" />,
          title: 'Battery Check',
          description: 'Test battery and charging system. Cold weather reduces battery capacity significantly.',
          priority: isFreezingTemp ? 'medium' : 'low'
        }
      ]
    },
    {
      title: 'Safety During Storm',
      icon: <ShieldCheck className="w-5 h-5" />,
      color: 'bg-red-100 text-red-700',
      tips: [
        {
          icon: <AlertTriangle className="w-5 h-5" />,
          title: 'Stay Indoors',
          description: 'Avoid unnecessary travel during heavy snow. If you must go out, inform someone of your route and expected arrival time.',
          priority: isHeavySnow ? 'high' : 'medium'
        },
        {
          icon: <ShieldCheck className="w-5 h-5" />,
          title: 'Dress Appropriately',
          description: 'Wear layers of warm clothing, waterproof outer layer, insulated boots, gloves, and a hat if you must go outside.',
          priority: 'medium'
        },
        {
          icon: <Wind className="w-5 h-5" />,
          title: 'Watch for Hypothermia',
          description: 'Know the signs: shivering, exhaustion, confusion, fumbling hands. Seek warmth immediately if symptoms appear.',
          priority: isFreezingTemp ? 'high' : 'low'
        },
        {
          icon: <Flashlight className="w-5 h-5" />,
          title: 'Stay Informed',
          description: 'Monitor local weather updates and emergency alerts. Keep a battery-powered radio or charged phone nearby.',
          priority: 'high'
        }
      ]
    },
    {
      title: 'Post-Storm Cleanup',
      icon: <Wrench className="w-5 h-5" />,
      color: 'bg-green-100 text-green-700',
      tips: [
        {
          icon: <Shovel className="w-5 h-5" />,
          title: 'Clear Snow Safely',
          description: 'Shovel in small amounts, lift with legs not back, take frequent breaks. Avoid overexertion.',
          priority: forecast.hasSnow ? 'high' : 'low'
        },
        {
          icon: <Home className="w-5 h-5" />,
          title: 'Check for Damage',
          description: 'Inspect roof, gutters, and property for damage. Look for ice dams and icicles that could be dangerous.',
          priority: forecast.hasSnow ? 'medium' : 'low'
        },
        {
          icon: <Droplet className="w-5 h-5" />,
          title: 'Prevent Refreezing',
          description: 'Apply ice melt or salt to walkways and driveways. Focus on high-traffic areas and slopes.',
          priority: forecast.hasSnow ? 'high' : 'low'
        },
        {
          icon: <AlertTriangle className="w-5 h-5" />,
          title: 'Watch for Black Ice',
          description: 'Be cautious of refrozen melted snow, especially in shaded areas and on bridges. Walk and drive carefully.',
          priority: isFreezingTemp && forecast.hasSnow ? 'high' : 'low'
        }
      ]
    }
  ]

  const getPriorityBadge = (priority: 'high' | 'medium' | 'low') => {
    const colors = {
      high: 'bg-red-100 text-red-700 border-red-200',
      medium: 'bg-amber-100 text-amber-700 border-amber-200',
      low: 'bg-slate-100 text-slate-700 border-slate-200'
    }
    const labels = {
      high: 'High Priority',
      medium: 'Medium',
      low: 'Low Priority'
    }
    return <Badge className={`text-xs ${colors[priority]}`}>{labels[priority]}</Badge>
  }

  const getRelevantTips = (tips: Tip[]) => {
    if (!forecast.hasSnow && !isFreezingTemp) {
      return tips.filter(tip => tip.priority !== 'low')
    }
    return tips
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Snowstorm Preparation Tips</h2>
          <p className="text-slate-600 mt-1">
            {forecast.hasSnow 
              ? `Prepare for ${forecast.totalSnowfall.toFixed(1)} inches of snow this weekend`
              : 'Stay prepared even without significant snowfall expected'}
          </p>
        </div>
      </div>

      {/* Alert for Heavy Snow */}
      {isHeavySnow && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="py-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
              <div>
                <h3 className="font-semibold text-red-900">Heavy Snow Alert</h3>
                <p className="text-sm text-red-700 mt-1">
                  Heavy snowfall expected. Prioritize high-priority preparations and consider stocking extra supplies. 
                  Travel may be dangerous or impossible during the storm.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Freezing Temperature Alert */}
      {isFreezingTemp && (
        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="py-4">
            <div className="flex items-start gap-3">
              <Snowflake className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <h3 className="font-semibold text-blue-900">Freezing Temperature Warning</h3>
                <p className="text-sm text-blue-700 mt-1">
                  Temperatures will drop below freezing. Protect pipes, ensure heating systems work, 
                  and be prepared for icy conditions.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Preparation Categories */}
      <div className="grid gap-6">
        {categories.map((category, categoryIndex) => {
          const relevantTips = getRelevantTips(category.tips)
          if (relevantTips.length === 0) return null

          return (
            <Card key={categoryIndex} className="border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${category.color}`}>
                    {category.icon}
                  </div>
                  <CardTitle className="text-xl">{category.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {relevantTips.map((tip, tipIndex) => (
                    <div 
                      key={tipIndex}
                      className="flex gap-4 p-4 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-200"
                    >
                      <div className="flex-shrink-0 mt-1 text-slate-600">
                        {tip.icon}
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-semibold text-slate-900">{tip.title}</h4>
                          {getPriorityBadge(tip.priority)}
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed">{tip.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Additional Resources */}
      <Card className="border-0 shadow-lg bg-gradient-to-br from-slate-50 to-white">
        <CardHeader>
          <CardTitle className="text-lg">Additional Resources</CardTitle>
          <CardDescription>Stay informed and prepared</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-slate-600">
            <li>• <a href="https://www.weather.gov/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">National Weather Service</a> - Official weather forecasts and warnings</li>
            <li>• <a href="https://www.ready.gov/winter-weather" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Ready.gov Winter Weather Guide</a> - Comprehensive winter weather preparation</li>
            <li>• <a href="https://www.phila.gov/services/streets-sidewalks-alleys/snow-removal/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Philadelphia Snow Removal</a> - Local snow emergency information</li>
            <li>• <a href="https://www.redcross.org/get-help/how-to-prepare-for-emergencies/types-of-emergencies/winter-storm.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Red Cross Winter Storm Safety</a> - Emergency preparedness tips</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
