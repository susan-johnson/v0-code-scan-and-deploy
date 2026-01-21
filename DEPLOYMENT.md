# Deployment Guide

This guide covers deployment of the Philadelphia Snow Forecast app to various platforms.

## Environment Variables

Before deploying, ensure you have:

- `NEXT_PUBLIC_OPENWEATHER_API_KEY`: Your OpenWeatherMap API key

## Vercel (Recommended)

Vercel is the easiest deployment platform for Next.js applications.

### Via Vercel Dashboard

1. **Push your code to GitHub**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings

3. **Configure Environment Variables**
   - In project settings, go to "Environment Variables"
   - Add: `NEXT_PUBLIC_OPENWEATHER_API_KEY`
   - Value: Your OpenWeatherMap API key
   - Environment: Production, Preview, Development (select all)

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your app will be live at `your-project.vercel.app`

### Via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Add environment variable
vercel env add NEXT_PUBLIC_OPENWEATHER_API_KEY

# Redeploy with env vars
vercel --prod
```

## Netlify

### Via Netlify Dashboard

1. **Build Settings**
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Functions directory: `netlify/functions` (optional)

2. **Environment Variables**
   - Go to Site Settings > Build & Deploy > Environment
   - Add: `NEXT_PUBLIC_OPENWEATHER_API_KEY=your_key`

3. **Deploy**
   - Connect your Git repository
   - Click "Deploy site"

### Via Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Initialize
netlify init

# Deploy
netlify deploy --prod
```

## Railway

1. **Create New Project**
   - Go to [railway.app](https://railway.app)
   - Click "New Project"
   - Select "Deploy from GitHub repo"

2. **Configure**
   - Railway auto-detects Next.js
   - Add environment variable in "Variables" tab:
     - `NEXT_PUBLIC_OPENWEATHER_API_KEY`

3. **Deploy**
   - Railway automatically builds and deploys
   - Access via generated domain or add custom domain

## Docker Deployment

### Dockerfile

Create a `Dockerfile` in your project root:

```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json pnpm-lock.yaml* ./
RUN npm install -g pnpm && pnpm install --frozen-lockfile

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ARG NEXT_PUBLIC_OPENWEATHER_API_KEY
ENV NEXT_PUBLIC_OPENWEATHER_API_KEY=$NEXT_PUBLIC_OPENWEATHER_API_KEY

RUN npm install -g pnpm && pnpm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

### Build and Run

```bash
# Build
docker build -t philly-snow-forecast \
  --build-arg NEXT_PUBLIC_OPENWEATHER_API_KEY=your_key .

# Run
docker run -p 3000:3000 philly-snow-forecast
```

## AWS Amplify

1. **Connect Repository**
   - Go to AWS Amplify console
   - Click "New app" > "Host web app"
   - Connect GitHub repository

2. **Build Settings**
   - Amplify auto-detects Next.js
   - Add environment variables in App Settings > Environment Variables

3. **Deploy**
   - Save and deploy
   - Access via Amplify URL

## DigitalOcean App Platform

1. **Create App**
   - Go to DigitalOcean Apps
   - Create new app from GitHub

2. **Configure**
   - Set environment variables in app settings
   - DigitalOcean auto-detects Next.js

3. **Deploy**
   - Click "Create Resources"
   - App will be deployed automatically

## Self-Hosted (VPS)

### Prerequisites
- Ubuntu/Debian server
- Node.js 18+
- Nginx (recommended)
- PM2 (process manager)

### Setup

1. **Install Dependencies**
   ```bash
   # On your server
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs nginx
   sudo npm install -g pm2 pnpm
   ```

2. **Clone and Build**
   ```bash
   git clone <your-repo-url>
   cd <project-directory>
   pnpm install
   
   # Create .env.local
   echo "NEXT_PUBLIC_OPENWEATHER_API_KEY=your_key" > .env.local
   
   pnpm build
   ```

3. **Start with PM2**
   ```bash
   pm2 start pnpm --name "philly-snow" -- start
   pm2 save
   pm2 startup
   ```

4. **Configure Nginx**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

5. **Enable Site**
   ```bash
   sudo ln -s /etc/nginx/sites-available/philly-snow /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

## Environment-Specific Configuration

### Development
```bash
# .env.local
NEXT_PUBLIC_OPENWEATHER_API_KEY=your_dev_key
```

### Production
Set environment variables through your hosting platform's dashboard or CLI.

### Testing
Consider using a separate API key for testing with lower rate limits.

## Post-Deployment Checklist

- [ ] Verify API key is set correctly
- [ ] Test weather data fetching
- [ ] Check responsive design on mobile devices
- [ ] Verify all preparation tips display correctly
- [ ] Test error handling (try without API key)
- [ ] Check loading states
- [ ] Monitor API usage to stay within limits
- [ ] Set up custom domain (optional)
- [ ] Configure SSL/HTTPS (most platforms do this automatically)
- [ ] Set up monitoring/analytics (Vercel Analytics is already included)

## Troubleshooting

### Weather data not loading
- Verify API key is set: `NEXT_PUBLIC_OPENWEATHER_API_KEY`
- Check API key is active on OpenWeatherMap dashboard
- Ensure you're within API rate limits
- Check browser console for errors

### Build failures
- Ensure Node.js version is 18+
- Clear `.next` folder and rebuild
- Check all dependencies are installed

### Environment variables not working
- Ensure variable name starts with `NEXT_PUBLIC_` for client-side access
- Restart dev server after adding environment variables
- For production, redeploy after adding variables

## Monitoring

### API Usage
Monitor your OpenWeatherMap API usage:
- Log in to OpenWeatherMap dashboard
- Check API calls statistics
- Free tier: 1,000 calls/day, 60 calls/minute

### Application Performance
- Use Vercel Analytics (already included)
- Monitor load times and errors
- Check forecast accuracy and update frequency

## Scaling Considerations

### Caching
Consider implementing caching to reduce API calls:
- Cache forecast data for 30 minutes to 1 hour
- Use Next.js built-in caching mechanisms
- Consider Redis for distributed caching

### Rate Limiting
Protect your app from excessive API calls:
- Implement client-side request throttling
- Consider server-side API proxy to control requests
- Monitor API usage patterns

## Support

For deployment issues:
- Check platform documentation
- Review application logs
- Verify environment variables
- Test locally first with production build: `pnpm build && pnpm start`

---

**Happy Deploying!** 🚀
