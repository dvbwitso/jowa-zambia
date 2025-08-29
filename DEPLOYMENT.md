# JOWA Deployment Guide

This guide covers deployment options for JOWA to various hosting platforms.

## 🚀 Quick Deployment

### Vercel (Recommended)

Vercel is the easiest option for Next.js deployment:

1. **Connect Repository**
   ```bash
   npm i -g vercel
   vercel login
   vercel
   ```

2. **Configure Build Settings**
   - Framework: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`

3. **Environment Variables**
   ```
   NODE_ENV=production
   NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
   ```

4. **Deploy**
   ```bash
   vercel --prod
   ```

### Netlify

For static deployment:

1. **Build Configuration**
   ```bash
   npm run build
   npm run export
   ```

2. **netlify.toml**
   ```toml
   [build]
     command = "npm run build"
     publish = ".next"

   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```

3. **Deploy**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=.next
   ```

## 🐳 Docker Deployment

### Dockerfile

```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# Automatically leverage output traces to reduce image size
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

### Docker Compose

```yaml
version: '3.8'

services:
  jowa:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - NEXT_PUBLIC_SITE_URL=https://your-domain.com
    restart: unless-stopped
    
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - jowa
    restart: unless-stopped
```

## 🌐 Traditional Web Hosting

### Build for Static Export

```bash
# Add to next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
}

module.exports = nextConfig
```

```bash
npm run build
```

Upload the `out/` directory to your web hosting provider.

### Apache Configuration (.htaccess)

```apache
RewriteEngine On
RewriteBase /

# Handle client-side routing
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]

# Cache static assets
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
</IfModule>
```

### Nginx Configuration

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/jowa;
    index index.html;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;

    # Handle client-side routing
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

## 🔧 Environment Configuration

### Production Environment Variables

Create a `.env.production` file:

```env
# Site Configuration
NEXT_PUBLIC_SITE_URL=https://jowa-zambia.com
NEXT_PUBLIC_APP_NAME=JOWA
NEXT_PUBLIC_APP_VERSION=1.0.0

# Analytics (Optional)
NEXT_PUBLIC_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
NEXT_PUBLIC_FACEBOOK_PIXEL_ID=XXXXXXXXXX

# Features
NEXT_PUBLIC_ENABLE_DEMO=true
NEXT_PUBLIC_ENABLE_CONSULTING=true
```

### Security Headers

Add to `next.config.js`:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; connect-src 'self';",
          },
        ],
      },
    ];
  },
};
```

## 📊 Performance Optimization

### Lighthouse Optimization

1. **Image Optimization**
   - Use WebP format when possible
   - Implement lazy loading
   - Optimize image sizes

2. **Code Splitting**
   - Use dynamic imports for heavy components
   - Implement route-based code splitting

3. **Caching Strategy**
   - Set proper cache headers
   - Use service workers for offline support

### Bundle Analysis

```bash
# Analyze bundle size
npm install -g @next/bundle-analyzer
ANALYZE=true npm run build
```

## 🔒 Security Checklist

- [ ] Environment variables secured
- [ ] HTTPS enabled
- [ ] Security headers configured
- [ ] Content Security Policy implemented
- [ ] Input validation on all forms
- [ ] XSS protection enabled
- [ ] CSRF protection (if using forms)

## 📱 PWA Setup

### Service Worker

Create `public/sw.js`:

```javascript
const CACHE_NAME = 'jowa-v1';
const urlsToCache = [
  '/',
  '/jobs',
  '/consulting',
  '/static/js/bundle.js',
  '/static/css/main.css',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        return response || fetch(event.request);
      }
    )
  );
});
```

## 🐛 Troubleshooting

### Common Issues

1. **Build Failures**
   - Clear `.next` directory: `rm -rf .next`
   - Clear node_modules: `rm -rf node_modules && npm install`
   - Check Node.js version compatibility

2. **Static Export Issues**
   - Ensure no server-side features are used
   - Check for dynamic imports
   - Verify image optimization settings

3. **Performance Issues**
   - Enable gzip compression
   - Optimize images
   - Use CDN for static assets

### Debugging

```bash
# Enable debug mode
DEBUG=next:* npm run dev

# Build with verbose output
npm run build -- --debug
```

## 📞 Support

For deployment support:
- Email: devops@jowa-zambia.com
- Documentation: [docs.jowa-zambia.com](https://docs.jowa-zambia.com)
- GitHub Issues: [github.com/jowa-team/jowa-zambia/issues](https://github.com/jowa-team/jowa-zambia/issues)

---

**Happy Deploying! 🚀**
