# Philadelphia Snow Forecast & Preparation App

A React web application that displays the weekend snow forecast for Philadelphia and provides comprehensive snowstorm preparation tips.

## Features

### Snow Forecast Display
- **Weekend Forecast**: Automatically fetches and displays Saturday-Sunday weather forecast
- **Snowfall Amount**: Shows expected snowfall in inches
- **Temperature Range**: Displays minimum, maximum, and average temperatures
- **Timing Information**: Shows when snow is expected to start and end
- **Forecast Confidence**: Indicates forecast accuracy based on timing
- **Detailed Breakdown**: Hour-by-hour forecast with weather icons

### Snowstorm Preparation Tips
- **Indoor Preparation**: Emergency supplies, power backup, pipe protection
- **Outdoor Preparation**: Gutter maintenance, tree trimming, snow removal tools
- **Vehicle Preparation**: Emergency kits, tire checks, winter fluids
- **Safety During Storm**: Travel advisories, clothing recommendations, health warnings
- **Post-Storm Cleanup**: Safe snow removal, damage inspection, ice prevention
- **Priority-Based**: Tips are prioritized based on forecast severity
- **Dynamic Alerts**: Special warnings for heavy snow and freezing temperatures

### UI/UX Features
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Clean Interface**: Modern, easy-to-read layout with intuitive navigation
- **Weather Icons**: Visual representations of forecast conditions
- **Loading States**: Clear feedback while fetching data
- **Error Handling**: Helpful messages and setup instructions
- **Color-Coded Severity**: Visual indicators for snow amounts and priorities

## Tech Stack

- **Framework**: Next.js 15 with React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI primitives with custom components
- **Weather API**: OpenWeatherMap API
- **Icons**: Lucide React

## Setup Instructions

### Prerequisites
- Node.js 18+ and npm/pnpm/yarn
- OpenWeatherMap API key (free tier available)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd <project-directory>
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   # or
   yarn install
   ```

3. **Get an API Key**
   - Visit [OpenWeatherMap](https://openweathermap.org/api)
   - Sign up for a free account
   - Navigate to API Keys section
   - Generate a new API key

4. **Configure Environment Variables**
   
   Create a `.env.local` file in the project root:
   ```bash
   cp .env.local.example .env.local
   ```
   
   Edit `.env.local` and add your API key:
   ```
   NEXT_PUBLIC_OPENWEATHER_API_KEY=your_actual_api_key_here
   ```

5. **Run the development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   # or
   yarn dev
   ```

6. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## Deployment

### Deploy to Vercel

1. **Push to GitHub** (if not already done)
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Visit [Vercel](https://vercel.com)
   - Import your GitHub repository
   - Add environment variable:
     - Key: `NEXT_PUBLIC_OPENWEATHER_API_KEY`
     - Value: Your OpenWeatherMap API key
   - Deploy!

### Environment Variables for Production

Make sure to set the following environment variable in your deployment platform:

```
NEXT_PUBLIC_OPENWEATHER_API_KEY=your_api_key
```

**Important**: Never commit your `.env.local` file to version control. It's already included in `.gitignore`.

## How It Works

1. **Location**: The app is configured for Philadelphia, PA (coordinates: 39.9526°N, 75.1652°W)

2. **Weekend Detection**: Automatically calculates the upcoming weekend (Saturday-Sunday)

3. **Forecast Fetching**: Retrieves 5-day/3-hour forecast from OpenWeatherMap API

4. **Data Processing**:
   - Filters forecast data for weekend dates
   - Calculates total snowfall (converts from mm to inches)
   - Computes temperature statistics
   - Identifies snow start/end times
   - Determines forecast confidence

5. **Tips Display**: Shows preparation tips with priority levels based on:
   - Expected snowfall amount
   - Temperature predictions
   - Freezing conditions

## Customization

### Change Location

To change the location from Philadelphia, edit `/app/page.tsx`:

```typescript
// Update these coordinates
const lat = 39.9526  // Philadelphia latitude
const lon = -75.1652 // Philadelphia longitude
```

### Modify Forecast Window

To change from weekend to another time period, modify the date logic in `/app/page.tsx`:

```typescript
// Current logic calculates next Saturday-Sunday
// Modify daysUntilSaturday calculation as needed
```

### Add/Edit Preparation Tips

Tips are defined in `/components/preparation-tips.tsx`. Edit the `categories` array to:
- Add new tip categories
- Modify existing tips
- Change priority levels
- Update icons

## API Rate Limits

OpenWeatherMap free tier includes:
- 1,000 API calls per day
- 60 calls per minute

The app makes one API call per page load, well within free tier limits.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available under the MIT License.

## Resources

- [OpenWeatherMap API Documentation](https://openweathermap.org/api)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Radix UI Documentation](https://www.radix-ui.com/docs)

## Acknowledgments

- Weather data provided by [OpenWeatherMap](https://openweathermap.org)
- Weather icons from OpenWeatherMap
- UI icons from [Lucide](https://lucide.dev)

---

**Stay safe and prepared this winter!** ❄️
