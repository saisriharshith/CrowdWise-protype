# CrowdWise-protype

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Docker Deployment

Build and run with Docker:

```bash
docker build -t crowdwise-protype .
docker run -d -p 8080:80 crowdwise-protype
```

Or with Docker Compose:

```bash
docker compose up -d --build
```

The app will be available at `http://localhost:8080`.
