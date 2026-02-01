# TVE AI 3.0 Backend

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

3. Add this script tag to your HTML file before the closing `</body>` tag:
```html
<script src="backend.js"></script>
```

## API Endpoints

- `GET /api/metrics` - Get current neural metrics
- `POST /api/optimize` - Optimize neural patterns
- `POST /api/chat` - AI chat responses
- `POST /api/train` - Train ML models
- `GET /api/predictions/:timeframe` - Get predictions

## WebSocket

Real-time neural data updates on `ws://localhost:3000`

Server runs on http://localhost:3000