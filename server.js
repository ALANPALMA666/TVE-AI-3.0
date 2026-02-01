const express = require('express');
const cors = require('cors');
const WebSocket = require('ws');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Neural metrics data
let neuralData = {
  attention: 77,
  impulse: 70,
  stress: 52,
  recovery: 89,
  resistance: 50,
  accuracy: 0,
  inferenceTime: 0,
  dataPoints: 80
};

// API Routes
app.get('/api/metrics', (req, res) => {
  res.json(neuralData);
});

app.post('/api/optimize', (req, res) => {
  const { type } = req.body;
  
  // Simulate optimization
  switch(type) {
    case 'focus':
      neuralData.attention = Math.min(100, neuralData.attention + Math.random() * 10);
      break;
    case 'resistance':
      neuralData.resistance = Math.min(100, neuralData.resistance + Math.random() * 15);
      break;
    case 'recovery':
      neuralData.recovery = Math.min(100, neuralData.recovery + Math.random() * 8);
      break;
    case 'emotion':
      neuralData.stress = Math.max(0, neuralData.stress - Math.random() * 12);
      break;
  }
  
  res.json({ success: true, metrics: neuralData });
});

app.post('/api/chat', (req, res) => {
  const { message } = req.body;
  
  // Simple AI response simulation
  const responses = [
    "I'm analyzing your neural patterns. Your current stress levels suggest taking a 5-minute break.",
    "Based on your data, I recommend the Gamma Focus Pattern for improved concentration.",
    "Your recovery metrics are excellent. Consider maintaining your current routine.",
    "I detect elevated stress. Try the breathing exercise in your neural pattern library."
  ];
  
  const response = responses[Math.floor(Math.random() * responses.length)];
  res.json({ response });
});

app.post('/api/train', (req, res) => {
  const { model } = req.body;
  
  // Simulate training
  neuralData.accuracy = Math.min(100, Math.random() * 95 + 5);
  neuralData.inferenceTime = Math.floor(Math.random() * 50 + 10);
  
  res.json({ 
    success: true, 
    accuracy: neuralData.accuracy,
    inferenceTime: neuralData.inferenceTime 
  });
});

app.get('/api/predictions/:timeframe', (req, res) => {
  const { timeframe } = req.params;
  
  // Generate prediction data
  const predictions = Array.from({length: 10}, (_, i) => ({
    time: i,
    value: Math.random() * 100,
    confidence: Math.random() * 0.4 + 0.6
  }));
  
  res.json({ timeframe, predictions });
});

// WebSocket for real-time updates
const server = require('http').createServer(app);
const wss = new WebSocket.Server({ server });

wss.on('connection', (ws) => {
  console.log('Client connected');
  
  // Send real-time neural data every 2 seconds
  const interval = setInterval(() => {
    // Simulate real-time fluctuations
    neuralData.attention += (Math.random() - 0.5) * 2;
    neuralData.impulse += (Math.random() - 0.5) * 1.5;
    neuralData.stress += (Math.random() - 0.5) * 3;
    neuralData.recovery += (Math.random() - 0.5) * 1;
    
    // Keep values in bounds
    Object.keys(neuralData).forEach(key => {
      if (typeof neuralData[key] === 'number') {
        neuralData[key] = Math.max(0, Math.min(100, neuralData[key]));
      }
    });
    
    ws.send(JSON.stringify({ type: 'metrics', data: neuralData }));
  }, 2000);
  
  ws.on('close', () => {
    clearInterval(interval);
    console.log('Client disconnected');
  });
});

server.listen(PORT, () => {
  console.log(`TVE AI Backend running on http://localhost:${PORT}`);
});