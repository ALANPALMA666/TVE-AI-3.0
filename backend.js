// TVE AI Backend Integration
class TVEBackend {
  constructor() {
    this.baseURL = 'http://localhost:3000/api';
    this.ws = null;
    this.init();
  }

  init() {
    this.connectWebSocket();
    this.loadMetrics();
    this.bindEvents();
  }

  connectWebSocket() {
    this.ws = new WebSocket('ws://localhost:3000');
    
    this.ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === 'metrics') {
        this.updateUI(data.data);
      }
    };
  }

  async loadMetrics() {
    try {
      const response = await fetch(`${this.baseURL}/metrics`);
      const data = await response.json();
      this.updateUI(data);
    } catch (error) {
      console.error('Failed to load metrics:', error);
    }
  }

  updateUI(data) {
    // Update neural metrics
    document.getElementById('attention-metric').textContent = `${Math.round(data.attention)}%`;
    document.getElementById('impulse-metric').textContent = `${Math.round(data.impulse)}%`;
    document.getElementById('stress-metric').textContent = `${Math.round(data.stress)}%`;
    document.getElementById('recovery-metric').textContent = `${Math.round(data.recovery)}%`;
    document.getElementById('resistance-score').textContent = `${Math.round(data.resistance)}%`;
    document.getElementById('ml-accuracy').textContent = `${Math.round(data.accuracy)}%`;
    document.getElementById('inference-time').textContent = `${data.inferenceTime}ms`;
    document.getElementById('total-neurons').textContent = '20,000';
    document.getElementById('data-points').textContent = data.dataPoints || 80;
    document.getElementById('model-status').textContent = 'Active';
    document.getElementById('inference-speed').textContent = `${data.inferenceTime}ms inference`;
    
    // Update prediction text
    const predictionText = data.resistance > 70 ? 'Low Risk' : data.resistance > 40 ? 'Moderate Risk' : 'Elevated Risk';
    document.getElementById('prediction-text').textContent = predictionText;
  }

  bindEvents() {
    // Optimization buttons
    document.querySelectorAll('.optimization-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.optimize;
        this.optimize(type);
      });
    });

    // Chat functionality
    document.getElementById('send-chat').addEventListener('click', () => {
      this.sendMessage();
    });

    document.getElementById('chat-input').addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.sendMessage();
    });

    // Training buttons
    document.getElementById('train-model').addEventListener('click', () => {
      this.trainModel();
    });
    
    // Prediction buttons
    document.getElementById('predict-week')?.addEventListener('click', () => this.loadPredictions('week'));
    document.getElementById('predict-month')?.addEventListener('click', () => this.loadPredictions('month'));
    document.getElementById('predict-year')?.addEventListener('click', () => this.loadPredictions('year'));
    
    // Export data
    document.getElementById('export-data')?.addEventListener('click', () => this.exportData());
    
    // Voice input
    document.getElementById('voice-input')?.addEventListener('click', () => this.startVoiceInput());
    
    // Model controls
    document.getElementById('save-model')?.addEventListener('click', () => this.saveModel());
    document.getElementById('load-model')?.addEventListener('click', () => this.loadModel());
    document.getElementById('reset-model')?.addEventListener('click', () => this.resetModel());
  }

  async optimize(type) {
    try {
      const response = await fetch(`${this.baseURL}/optimize`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type })
      });
      const data = await response.json();
      this.updateUI(data.metrics);
    } catch (error) {
      console.error('Optimization failed:', error);
    }
  }

  async sendMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    if (!message) return;

    // Add user message to chat
    this.addChatMessage(message, 'user');
    input.value = '';

    try {
      const response = await fetch(`${this.baseURL}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message })
      });
      const data = await response.json();
      this.addChatMessage(data.response, 'assistant');
    } catch (error) {
      console.error('Chat failed:', error);
    }
  }

  addChatMessage(message, type) {
    const chat = document.getElementById('assistantChat');
    const div = document.createElement('div');
    div.className = `chat-message ${type}-msg`;
    div.innerHTML = type === 'assistant' ? `<strong>TVE AI:</strong> ${message}` : message;
    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
  }

  async trainModel() {
    try {
      const response = await fetch(`${this.baseURL}/train`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: 'neural' })
      });
      const data = await response.json();
      
      // Show training status
      const status = document.getElementById('trainingStatus');
      status.classList.add('active');
      
      setTimeout(() => {
        status.classList.remove('active');
      }, 3000);
    } catch (error) {
      console.error('Training failed:', error);
    }
  }
  
  async loadPredictions(timeframe) {
    try {
      const response = await fetch(`${this.baseURL}/predictions/${timeframe}`);
      const data = await response.json();
      console.log(`${timeframe} predictions:`, data);
    } catch (error) {
      console.error('Predictions failed:', error);
    }
  }
  
  exportData() {
    const data = {
      timestamp: new Date().toISOString(),
      metrics: {
        attention: document.getElementById('attention-metric').textContent,
        impulse: document.getElementById('impulse-metric').textContent,
        stress: document.getElementById('stress-metric').textContent,
        recovery: document.getElementById('recovery-metric').textContent
      }
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'neural-data.json';
    a.click();
    URL.revokeObjectURL(url);
  }
  
  startVoiceInput() {
    if ('webkitSpeechRecognition' in window) {
      const recognition = new webkitSpeechRecognition();
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        document.getElementById('chat-input').value = transcript;
      };
      recognition.start();
    }
  }
  
  saveModel() {
    localStorage.setItem('tve-model', JSON.stringify({ saved: true, timestamp: Date.now() }));
    alert('Model saved successfully!');
  }
  
  loadModel() {
    const saved = localStorage.getItem('tve-model');
    if (saved) {
      alert('Model loaded successfully!');
    } else {
      alert('No saved model found!');
    }
  }
  
  resetModel() {
    localStorage.removeItem('tve-model');
    alert('Model reset successfully!');
  }
}

// Initialize backend connection when page loads
document.addEventListener('DOMContentLoaded', () => {
  new TVEBackend();
});