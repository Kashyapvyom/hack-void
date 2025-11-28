# SubmiTrack — Frontend (Vite + React + Tailwind)

## Quick start

1. Install dependencies
   ```bash
   npm install
   ```

2. Run dev server
   ```bash
   npm run dev
   ```

3. Build for production
   ```bash
   npm run build
   npm run preview
   ```

## Deployment

- A Dockerfile and docker-compose.yml are included for containerized deployment.
- A GitHub Actions workflow is included to build the site and publish to GitHub Pages (adjust settings as needed).

## Notes

- This frontend expects backend API endpoints under `/api/*`. For local development you can proxy or use a simple mock server.
