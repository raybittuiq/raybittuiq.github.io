# Time Pass

Six little browser games for when you have ten minutes and nothing better to do.

**Play now: https://raybittuiq.github.io/**

No app, no sign-up, no ads. Open it on a phone, tablet or laptop and start.

| Game | What you do |
| --- | --- |
| [Cricket](https://raybittuiq.github.io/cricket/) | Pick a country and your XI, then bat, bowl and run in 3D with a crowd and commentary |
| [Trump cards](https://raybittuiq.github.io/trump-cards/) | Call a career number from your card. The highest takes every card. 2 to 4 players |
| [Carrom](https://raybittuiq.github.io/carrom/) | Pull back, let go, cover the queen. Or play Business: buy the arrows and lines, and collect rent |
| [Ludo](https://raybittuiq.github.io/ludo/) | 2, 3 or 4 players: friends, computer, or both |
| [Snake](https://raybittuiq.github.io/snake/) | The old phone game, plus ghosts, portals and rocks |
| [Tic tac toe](https://raybittuiq.github.io/tic-tac-toe/) | Classic, or the version where old marks vanish |

## Good for

- Waiting for food, a bus or a slow build
- Passing one phone around with friends (ludo, carrom, trump cards, tic tac toe)
- Settling who has more ODI hundreds

## Run it yourself

Plain HTML, CSS and JavaScript, with nothing to install or build.

```sh
git clone https://github.com/raybittuiq/raybittuiq.github.io.git
cd raybittuiq.github.io
python3 -m http.server
```

Then open http://localhost:8000. Your scores stay in your own browser.

## Adding a game

Make a folder with an `index.html`, use `shared/ui.css` and `shared/ui.js` for the menu, sounds and saved scores, and add a card to the home page.

## Credits

- 3D cricket uses [three.js](https://threejs.org/) (MIT).
- Trump card numbers come from [ESPNcricinfo](https://www.espncricinfo.com/), [Wikipedia](https://en.wikipedia.org/) contributors ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)) and [Cricsheet](https://cricsheet.org/) ([ODC-BY 1.0](https://opendatacommons.org/licenses/by/1-0/)). They cover matches up to at least 21 December 2026.

Fan-made and just for fun. Not linked to any player, team, board or website named here.
