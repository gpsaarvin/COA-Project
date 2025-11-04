# COA Project

A Computer Organization and Architecture educational project with both web and mobile applications.

## Project Structure

- `apps/web/` - React Router v7 web application
- `apps/mobile/` - React Native/Expo mobile application

## Getting Started

### Web Application

1. Navigate to the web app directory:
   ```bash
   cd _/apps/web
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:4001/`

### Mobile Application

1. Navigate to the mobile app directory:
   ```bash
   cd _/apps/mobile
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Expo development server:
   ```bash
   npx expo start
   ```

## Deployment

The web application is configured for deployment on Vercel with the included `vercel.json` configuration.

## Tech Stack

### Web App
- React Router v7
- Vite
- TypeScript
- Tailwind CSS
- Hono (Backend)

### Mobile App
- React Native
- Expo
- TypeScript

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request