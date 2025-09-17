# Password Game Helper 🔐

A full-stack application to help you conquer the infamous Password Game! This project includes both a backend API and a frontend helper tool.

## 🚀 Live Demo

- **Frontend**: https://frontend-app-morphvm-ydx8gkcq.http.cloud.morph.so
- **Backend API**: https://backend-api-morphvm-ydx8gkcq.http.cloud.morph.so

## 📁 Project Structure

```
password-game-helper/
├── server.js           # Backend API server
├── package.json        # Backend dependencies
├── password-game-frontend/
│   ├── index.html      # Frontend UI
│   ├── server.js       # Frontend server
│   └── package.json    # Frontend dependencies
└── README.md          # This file
```

## 🎮 Features

### Backend API Endpoints

- `GET /` - API documentation
- `GET /health` - Health check
- `GET /game-state` - Get current game state
- `POST /validate-password` - Validate a password against rules
- `POST /update-state` - Update game state
- `GET /hints` - Get password hints
- `POST /calculate-sum` - Calculate sum of digits in password
- `POST /check-roman` - Check roman numeral requirement

### Frontend Features

- Real-time password validation
- Digit sum calculator
- Roman numeral product calculator
- Interactive hints system
- Beautiful, responsive UI
- Live statistics display

## 🛠️ Installation

### Backend Setup

```bash
# Install dependencies
npm install

# Start the backend server (port 3000)
npm start
```

### Frontend Setup

```bash
cd password-game-frontend

# Install dependencies
npm install

# Start the frontend server (port 4000)
npm start
```

## 📝 Password Game Rules Covered

1. ✅ Password must be at least 5 characters
2. ✅ Must include a number
3. ✅ Must include an uppercase letter
4. ✅ Must include a special character
5. ✅ Digits must add up to 25
6. ✅ Must include a month of the year
7. ✅ Must include a roman numeral
8. ✅ Must include a sponsor (Pepsi, Starbucks, Shell)
9. 🔧 Roman numerals should multiply to 35

## 🎯 How to Use

1. Visit the frontend URL
2. Enter your password attempt
3. Use the validation tools to check requirements
4. Get real-time feedback on what rules you're meeting
5. Use hints when stuck
6. Conquer the Password Game!

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📜 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- Neal.fun for creating the hilarious Password Game
- The Fern platform for hosting this application

---

Built with ❤️ while playing the Password Game!
