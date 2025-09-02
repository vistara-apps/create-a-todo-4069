# Todo App Deployment Guide

## Overview

This document outlines the deployment process for the Todo App, including environment setup, build configuration, and deployment options.

## Prerequisites

Before deploying the Todo App, ensure you have the following:

- Node.js (v16.0.0 or higher)
- npm (v8.0.0 or higher) or yarn (v1.22.0 or higher)
- Git
- Access to a hosting platform (Vercel, Netlify, GitHub Pages, etc.)
- Domain name (optional)

## Local Development Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/vistara-apps/create-a-todo-4069.git
   cd create-a-todo-4069
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Start the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Access the app at `http://localhost:5173`

## Environment Configuration

The Todo App uses environment variables for configuration. Create a `.env` file in the root directory with the following variables:

```
# API Configuration (for future backend integration)
VITE_API_URL=https://api.example.com/v1

# Feature Flags
VITE_ENABLE_AUTH=true
VITE_ENABLE_CATEGORIES=true
VITE_ENABLE_PRIORITIES=true
VITE_ENABLE_DUE_DATES=true

# Analytics (optional)
VITE_ANALYTICS_ID=your-analytics-id
```

For production, create a `.env.production` file with production-specific values.

## Building for Production

1. Create an optimized production build:
   ```bash
   npm run build
   # or
   yarn build
   ```

2. Preview the production build locally:
   ```bash
   npm run preview
   # or
   yarn preview
   ```

3. The build output will be in the `dist` directory, ready for deployment.

## Deployment Options

### Option 1: Vercel (Recommended)

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy to Vercel:
   ```bash
   vercel
   ```

3. For production deployment:
   ```bash
   vercel --prod
   ```

### Option 2: Netlify

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Deploy to Netlify:
   ```bash
   netlify deploy
   ```

3. For production deployment:
   ```bash
   netlify deploy --prod
   ```

### Option 3: GitHub Pages

1. Add the following to `package.json`:
   ```json
   {
     "homepage": "https://yourusername.github.io/create-a-todo-4069",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

2. Install the `gh-pages` package:
   ```bash
   npm install --save-dev gh-pages
   # or
   yarn add --dev gh-pages
   ```

3. Deploy to GitHub Pages:
   ```bash
   npm run deploy
   # or
   yarn deploy
   ```

### Option 4: Docker Deployment

1. Create a `Dockerfile` in the root directory:
   ```dockerfile
   FROM node:16-alpine as build
   WORKDIR /app
   COPY package*.json ./
   RUN npm install
   COPY . .
   RUN npm run build

   FROM nginx:alpine
   COPY --from=build /app/dist /usr/share/nginx/html
   COPY nginx.conf /etc/nginx/conf.d/default.conf
   EXPOSE 80
   CMD ["nginx", "-g", "daemon off;"]
   ```

2. Create an `nginx.conf` file:
   ```
   server {
     listen 80;
     server_name _;
     root /usr/share/nginx/html;
     index index.html;
     
     location / {
       try_files $uri $uri/ /index.html;
     }
   }
   ```

3. Build and run the Docker container:
   ```bash
   docker build -t todo-app .
   docker run -p 8080:80 todo-app
   ```

## Continuous Integration/Continuous Deployment (CI/CD)

### GitHub Actions

1. Create a `.github/workflows/deploy.yml` file:
   ```yaml
   name: Deploy

   on:
     push:
       branches: [main]

   jobs:
     build-and-deploy:
       runs-on: ubuntu-latest
       steps:
         - name: Checkout
           uses: actions/checkout@v3

         - name: Setup Node.js
           uses: actions/setup-node@v3
           with:
             node-version: '16'
             cache: 'npm'

         - name: Install dependencies
           run: npm ci

         - name: Build
           run: npm run build

         - name: Deploy to Vercel
           uses: amondnet/vercel-action@v20
           with:
             vercel-token: ${{ secrets.VERCEL_TOKEN }}
             vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
             vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
             vercel-args: '--prod'
   ```

2. Add the required secrets to your GitHub repository:
   - `VERCEL_TOKEN`
   - `VERCEL_ORG_ID`
   - `VERCEL_PROJECT_ID`

## Custom Domain Configuration

### Vercel

1. Go to your project settings in the Vercel dashboard
2. Navigate to the "Domains" section
3. Add your custom domain
4. Follow the instructions to configure DNS settings

### Netlify

1. Go to your site settings in the Netlify dashboard
2. Navigate to the "Domain management" section
3. Click "Add custom domain"
4. Follow the instructions to configure DNS settings

## Performance Optimization

1. Enable Gzip compression on your server
2. Configure proper cache headers:
   ```
   Cache-Control: max-age=31536000, immutable
   ```

3. Use a Content Delivery Network (CDN) for global distribution

## Security Considerations

1. Configure Content Security Policy (CSP) headers:
   ```
   Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' https://api.example.com;
   ```

2. Enable HTTPS for all traffic
3. Set secure and HttpOnly flags for cookies
4. Implement rate limiting for API endpoints

## Monitoring and Analytics

1. Set up error tracking with Sentry:
   ```bash
   npm install @sentry/react
   # or
   yarn add @sentry/react
   ```

2. Configure Google Analytics or Plausible Analytics for usage tracking

## Backup and Disaster Recovery

1. Regularly backup your database (when backend is implemented)
2. Set up automated backups
3. Test restoration procedures
4. Document recovery steps

## Scaling Considerations

1. Use serverless functions for API endpoints
2. Implement database sharding for large datasets
3. Configure auto-scaling for backend services
4. Use edge caching for static assets

## Troubleshooting

### Common Deployment Issues

1. **Build failures**
   - Check for syntax errors in your code
   - Verify all dependencies are installed
   - Ensure environment variables are properly set

2. **Routing issues**
   - Configure server to redirect all requests to index.html
   - Check for correct base path in vite.config.js

3. **API connectivity issues**
   - Verify CORS settings
   - Check API endpoint URLs
   - Ensure proper authentication

## Maintenance

1. Regularly update dependencies:
   ```bash
   npm outdated
   npm update
   # or
   yarn outdated
   yarn upgrade
   ```

2. Monitor for security vulnerabilities:
   ```bash
   npm audit
   # or
   yarn audit
   ```

3. Schedule regular deployments for updates

## Conclusion

Following this deployment guide will help you successfully deploy the Todo App to production. For additional assistance, refer to the documentation of your chosen hosting platform.

