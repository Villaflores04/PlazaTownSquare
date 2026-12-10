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

## Online play on Cloudflare (free)

The Cloudflare version (`public/index.html` + `server/worker.js`) lets players see each other. It keeps the board, notes, land, player registry and chat in Cloudflare's free SQLite storage.

| File | What it does |
|---|---|
| `wrangler.jsonc` | Cloudflare settings. The project name must stay `plazatownsquare` |
| `server/worker.js` | Serves the game and runs the multiplayer "World" (Durable Object + SQLite) |
| `src/net-cloudflare.js` | Connects the game to that server. Only added to `public/index.html` |

### Deploy
1. Sign up at dash.cloudflare.com on the free plan.
2. Go to **Workers & Pages → Create application → Import a repository**, connect GitHub, and pick this repo.
3. Set the project name to `plazatownsquare`, then click **Save and Deploy**.
4. Make yourself the owner: go to the Worker's **Settings → Variables and Secrets → Add**. Choose type **Secret**, name **ADMIN_KEY**, and enter any long password. Then open `https://<your-link>/?admin=<that password>` once on each of your devices.

After that, every push to the connected branch redeploys automatically.

### Notes
- Each device gets its own secret player key, stored in the browser. Clearing browser data means starting as a new player.
- While walking, a player sends about 7 updates per second. Standing still sends none. The free plan covers about 2 million player updates a day.

The live site deploys from the `cloudflare` branch.

## Legend realms

Each legendary unlocks a realm of five maps with raised ground (cliffs, stairs and one-way ledges):

| Realm | Legendary | Maps |
|---|---|---|
| Isla Biringan | Sarimanok | Port, Torogan Hill, Lake Lanao, Tugaya Bazaar, Sarimanok's Nest |
| Kalangitan | Minokawa | Sky city, Cloud Terraces, Sky Harbor, Storm Spire, Minokawa's Eyrie |
| Kaharian ng Kataw | Abyssal Axolotl | Open sea, Kataw town, Coral Gardens, Galleon Graveyard, Palace of the Kataw |
| Kailaliman | Sigbin | Ilalim, Crystal Mines, Mushroom Forest, Lake of Embers, Heart of the Balete |
| Kabuwanan | Lunar Kirin | Moon Gate, Mayari's City, Crater Gardens, Sea of Tranquility, Temple of the Seven Moons |

The realm maps are built from short descriptions in `src/realms_maps.js`. The engine (`src/realms.js`) and the art (`src/realms_art.js`) turn those descriptions into maps. `build.sh` adds all three files to the game.
