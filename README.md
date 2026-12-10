# Plaza Town Square

A mobile 2D multiplayer RPG town with Filipino names and lore. You can explore the plaza, Isla Biringan, Kalangitan (the sky town), Ilalim (the underground city), the deep sea and Kataw. You can also fish, mine, catch bugs, forage, trade, and find the five legendaries.

## Files

- `index.html` is the whole playable game in one file. Open it in a browser to play.
- `src/game.js` is the game source code. Edit this file, not the script inside `index.html`.
- `build.sh` rebuilds `index.html` from `src/game.js` (needs Node and Python 3).

## Build

```sh
./build.sh
```

## Multiplayer

Online play (other players, the board, notes and chat) runs on Claude's artifact platform. If you open `index.html` anywhere else, such as GitHub Pages or a local file, the game runs in **preview mode**: you can play single-player, and saves stay on that device.
