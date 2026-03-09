# Tic Tac Toe Game

A modern, interactive Tic Tac Toe game built with HTML, CSS, and JavaScript featuring multiple difficulty levels, score tracking, and keyboard support.

## ✨ Features

- **Two Game Modes**: Human vs Human and Human vs Computer
- **Three AI Difficulty Levels**:
  - **Easy**: Random moves
  - **Medium**: Strategic play with win/blocking logic
  - **Hard**: Unbeatable minimax algorithm
- **Score Tracking**: Keep track of wins, losses, and draws
- **Keyboard Support**: Use number keys (1-9) to make moves, Enter/Space to select cells
- **Responsive Design**: Works on desktop and mobile devices
- **Smooth Animations**: Hover effects and transitions
- **Visual Feedback**: Winning cells highlighted with glow effects
- **Player Names**: Customizable player names

## 🎮 How to Play

1. Choose your game mode (Human vs Human or Human vs Computer)
2. Enter player names (and select difficulty for computer mode)
3. Click "Start Game"
4. Take turns clicking on empty cells or use keyboard (1-9 keys)
5. First to get three in a row wins!

### Keyboard Controls
- **1-9**: Make a move in the corresponding cell
- **Enter/Space**: Select focused cell
- **R**: Start a new game

## 🏆 Game Rules

- Players take turns placing X's and O's on a 3x3 grid
- The first player to get three of their marks in a row (horizontally, vertically, or diagonally) wins
- If all nine squares are filled without a winner, the game is a draw

## 🤖 AI Strategy

### Easy Mode
- Computer makes completely random moves
- No strategy or planning

### Medium Mode
- Prioritizes winning moves
- Blocks opponent's winning moves
- Prefers center square, then corners
- Good balance of challenge and beatability

### Hard Mode
- Uses minimax algorithm for perfect play
- Considers all possible future moves
- Mathematically unbeatable
- Great for studying optimal Tic Tac Toe strategy

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with animations and responsive design
- **JavaScript (ES6+)**: Game logic, AI algorithms, and DOM manipulation

## 📁 Project Structure

```
tic-tac-toe/
├── game.html          # Main game interface
├── game.css           # Styling and animations
├── game.js            # Game logic and AI
├── README.md          # This file
├── .gitignore         # Git ignore rules
├── LICENSE            # MIT License
└── package.json       # Project metadata
```

## 🚀 Installation & Usage

### Option 1: Direct Browser Opening
1. Download or clone the repository
2. Open `game.html` directly in your web browser

### Option 2: Local Server (Recommended)
1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/tic-tac-toe.git
   cd tic-tac-toe
   ```

2. Start a local server:
   ```bash
   # Using Python (if installed)
   python -m http.server 8000

   # Or using Node.js (if installed)
   npx http-server

   # Or using npm script
   npm run start
   ```

3. Open `http://localhost:8000` in your browser

## 🌐 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with vanilla JavaScript for maximum compatibility
- AI algorithms inspired by classic game theory
- Responsive design principles for modern web development

## 📞 Contact

If you have any questions or suggestions, feel free to open an issue or contact the maintainers.

---

**Enjoy the game! 🎮**