const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Password validation rules storage
let passwordRules = [];
let gameState = {
  currentPassword: '',
  completedRules: [],
  failedRules: [],
  hints: []
};

// Routes
app.get('/', (req, res) => {
  res.json({
    message: 'Password Game Backend API',
    endpoints: {
      'GET /': 'API documentation',
      'GET /health': 'Health check',
      'GET /game-state': 'Get current game state',
      'POST /validate-password': 'Validate a password against rules',
      'POST /update-state': 'Update game state',
      'GET /hints': 'Get password hints',
      'POST /calculate-sum': 'Calculate sum of digits in password',
      'POST /check-roman': 'Check roman numeral requirement'
    }
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

app.get('/game-state', (req, res) => {
  res.json(gameState);
});

app.post('/validate-password', (req, res) => {
  const { password } = req.body;
  const validation = {
    length: password.length >= 5,
    hasNumber: /\d/.test(password),
    hasUppercase: /[A-Z]/.test(password),
    hasSpecial: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    digitSum: [...password].filter(c => /\d/.test(c)).reduce((sum, d) => sum + parseInt(d), 0),
    hasRoman: /[IVXLCDM]/.test(password.toUpperCase())
  };
  
  res.json({
    password,
    validation,
    isValid: Object.values(validation).every(v => v === true || typeof v === 'number')
  });
});

app.post('/update-state', (req, res) => {
  const { password, completedRules, failedRules } = req.body;
  
  if (password !== undefined) gameState.currentPassword = password;
  if (completedRules) gameState.completedRules = completedRules;
  if (failedRules) gameState.failedRules = failedRules;
  
  res.json({
    message: 'State updated successfully',
    gameState
  });
});

app.get('/hints', (req, res) => {
  const hints = [
    'Start with a simple password and build on it',
    'Keep track of all the rules as you go',
    'Roman numerals: I=1, V=5, X=10, L=50, C=100, D=500, M=1000',
    'For digit sum, remember you can add numbers anywhere',
    'Special characters count as symbols',
    'Plan ahead for later rules that might conflict'
  ];
  
  res.json({ hints });
});

app.post('/calculate-sum', (req, res) => {
  const { password } = req.body;
  const digits = [...password].filter(c => /\d/.test(c));
  const sum = digits.reduce((total, d) => total + parseInt(d), 0);
  
  res.json({
    password,
    digits: digits.join(', '),
    sum,
    needsMore: sum < 25 ? 25 - sum : 0
  });
});

app.post('/check-roman', (req, res) => {
  const { password } = req.body;
  const romanNumerals = ['I', 'V', 'X', 'L', 'C', 'D', 'M'];
  const found = [];
  
  for (const char of password.toUpperCase()) {
    if (romanNumerals.includes(char)) {
      found.push(char);
    }
  }
  
  const romanValues = {
    'I': 1, 'V': 5, 'X': 10, 'L': 50,
    'C': 100, 'D': 500, 'M': 1000
  };
  
  const totalValue = found.reduce((sum, numeral) => sum + romanValues[numeral], 0);
  
  res.json({
    password,
    foundNumerals: found,
    totalValue,
    hasRoman: found.length > 0
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`API documentation available at http://localhost:${PORT}/`);
});
