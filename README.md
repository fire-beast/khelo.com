# 🎮 khelo.com

**A little arcade, right in your browser.**

Khelo.com is a collection of browser games built with HTML, CSS, and JavaScript. Pick a game, jump in, and play — no installation or account required.

<p align="center">
  <img src="docs/screenshots/home.png" alt="Khelo.com games homepage" width="850">
</p>

## 🕹️ Games

There are currently **22 games linked from the homepage**:

| Category | Games |
|---|---|
| **Classics & puzzles** | [Tic-Tac-Toe](tictactoe/tictac.html) · [Snake](snake/snake.html) · [2048](2048/2048.html) · [Memory](memory/memory.html) · [Simon Says](simonSays/simonSays.html) · [Hangman](hangman/hangman.html) · [Guess the Number](guessGame/guess.html) · [Rock Paper Scissors](rps/rps.html) · [Connect 4](con4/con4.html) |
| **Cards & casino-style games** | [Blackjack](blackjack/blackjack.html) · [UNO](uno/uno.html) · [Card War](war/war.html) · [Slots](slots/slot.html) · [Plinko](plinko/plinko.html) · [Mines](mines/mines.html) · [Crash](crash/crash.html) · [Coin Flip](coinf/coin.html) · [7 Up and Down](7ud/7ud.html) · [Strategy Game](bet/bet.html) |
| **Arcade & experiments** | [Cricket](cricket/cricket.html) · [Gravity Switch](gswitch/index.html) · [Predict Stock](stock/stock.html) |

<p align="center">
  <img src="docs/screenshots/blackjack.png" alt="Blackjack" width="260">
  <img src="docs/screenshots/plinko.png" alt="Plinko" width="260">
  <img src="docs/screenshots/uno.png" alt="UNO" width="260">
</p>

<p align="center">
  <img src="docs/screenshots/2048.png" alt="2048" width="260">
  <img src="docs/screenshots/snake.png" alt="Snake" width="260">
</p>

## ✨ Highlights

- A collection of quick-to-start games in one place.
- Separate game folders and pages, making the projects easy to explore.
- Responsive browser-based experiences.
- No installation or sign-up required.
- Built as a hands-on project for experimenting with interactive web development.

## 🧰 Built with

- **HTML5** for structure
- **CSS3** for styling and layouts
- **JavaScript** for game logic and interactions
- **GSAP** for animations in selected experiences

## 🚀 Run locally

Clone the repository:

```bash
git clone https://github.com/fire-beast/khelo.com.git
cd khelo.com
```

Start a local static server from the project root:

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

You can also open homepage.html directly in a browser, although using a local server is recommended for more consistent behaviour.

## 🌐 Publish with GitHub Pages

Khelo.com is a static HTML/CSS/JavaScript project, so it can be hosted on GitHub Pages.

1. Open the repository's **Settings** tab.
2. Select **Pages** in the sidebar.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the main branch and the /(root) folder.
5. Save and wait for GitHub Pages to publish the site.

The repository root includes an index.html entry point that forwards visitors to homepage.html.

Once published, the project URL should be:

**https://fire-beast.github.io/khelo.com/**

GitHub Pages serves static files only. Any game feature that depends on an external service or backend will still need that service to be available.

## ⚠️ About game points

Games with betting-style mechanics are for entertainment and experimentation only. They use virtual points and do not offer real-money gambling, cash prizes, or cash-outs.

## 👨‍💻 Author

**Jeet Shah** — developer and FIDE Master chess player.

- [GitHub](https://github.com/fire-beast)
- [LinkedIn](https://www.linkedin.com/in/jeet-shah-79565b454)
- [Chess with Jeet](https://chesswithjeet.com)

---

If you enjoy the games, feel free to explore the code and share the project!
