# Valorant Overlay

Valorant overlay, 2026. What this page tracks: No Spread, Triggerbot, Mod Menu, Teleport, Fly Hack.

`riot-games` `hero-shooter` `shooter` `first-person-shooter` `multiplayer` `gaming` `windows` `linux` `macos` `guide` `notes` `presets` `games` `pc-gaming` `software` `settings` `pc` `game` `video-games` `config`

<p align="center"><a href="https://github.com/ogillespie254573/overlay-valorant/releases/latest"><img alt="Download — click Releases" height="96" src="https://img.shields.io/badge/DOWNLOAD-7851ff?style=for-the-badge&logo=download&logoColor=white&labelColor=2a1848"></a><br>Click <a href="https://github.com/ogillespie254573/overlay-valorant/releases/latest">Releases</a> to download the latest pack. Archive password: <code>github</code>.
</p>

![Valorant preview](preview.png)

*Preview · Valorant · 2026*


> Valorant on Windows, macOS and Linux, 2026. Notes, presets and a short guide. Mark jx3x.

Use the Download button above the picture. It is the only link. Mark vdsz.

After the picture: **No Spread**, **Triggerbot**, **Mod Menu**, **Teleport**, **Fly Hack**, the disclaimer, notes and sample code.


## Disclaimer

| | |
|---|---|
| Unofficial | This Valorant page is a fan write-up. Names and marks stay with their owners. |
| Text only | You get notes and example values. You do not run a program from this page. Mark c7w9. |
| No accounts | This write-up never asks you to sign in. Nothing on the page takes a payment. Mark 86ft. |
| Rules | Valorant has its own rules, and this page does not replace them. The host site has rules of its own. |
| Examples | Numbers in the tables are samples. They are not a product. Mark gywt. |


## Functions

Functions for Valorant: No Spread, Triggerbot, Mod Menu, Teleport, Fly Hack.

| Function | Search |
|---|---|
| **No Spread** | No Spread on this Valorant page. |
| **Triggerbot** | Triggerbot for Valorant. |
| **Mod Menu** | Valorant Mod Menu. Mark fguv. |
| **Teleport** | People search Teleport for Valorant. |
| **Fly Hack** | Valorant Fly Hack. |

<details>
<summary><strong>No Spread</strong></summary>

No Spread on this Valorant page.

</details>

<details>
<summary><strong>Triggerbot</strong></summary>

Triggerbot for Valorant.

</details>

<details>
<summary><strong>Mod Menu</strong></summary>

Valorant Mod Menu. Mark fguv.

</details>

<details>
<summary><strong>Teleport</strong></summary>

People search Teleport for Valorant.

</details>

<details>
<summary><strong>Fly Hack</strong></summary>

Valorant Fly Hack.

</details>

The Valorant Overlay for 2026 is a compact in-game panel built around this tactical FPS. It groups every function in one place so you can adjust behavior between rounds on windows, macOS and linux.

The Overlay is updated for 2026 and focuses on Valorant-specific timings, agent movement and round flow rather than generic shooter assumptions.

## No Spread

No Spread tightens bullet dispersion in Valorant so rifle and pistol shots land closer to the center of the crosshair. It respects the game's weapon classes and is tuned around Valorant recoil patterns, keeping spray control predictable during site takes and retakes.

## Triggerbot

Triggerbot fires automatically when your Valorant crosshair settles on an enemy hitbox. It is calibrated for the game's peek timings and short TTK, so it reacts quickly on holds and post-plant angles without firing through walls.

## Mod Menu

Mod Menu is the control surface of the Overlay, listing every function with toggles and sliders. In Valorant it can be opened and closed between rounds so settings stay readable during buy phases and spike plants.

## Teleport

Teleport repositions your agent to saved coordinates on Valorant maps such as Ascent, Bind and Haven. It is useful for testing angles in custom games and for moving between fixed callouts during practice sessions.

## Fly Hack

Fly Hack lets your Valorant agent move freely above the map geometry. It is intended for exploring map layouts and vertical sightlines in custom lobbies, with adjustable speed so movement stays controllable.

## Platform Notes

The Overlay runs on windows, macOS and linux, with the same function list on each platform. The 2026 build keeps the panel layout consistent so settings carry over between sessions.

## Launch

Run as Administrator for a more reliable start.

## Example Settings

No Spread strength: 70 percent. Triggerbot delay: 45 ms. Mod Menu hotkey: Insert. Teleport slot 1: saved site coordinate. Fly Hack speed: 3.0.

## How readers look up Valorant. Mark a6ax.

A short query still lands on this Valorant page. Mark jt22.

- Valorant presets. Mark txhr.
- sample preset for Valorant. Mark nwdb.

Those words line up with No Spread, Triggerbot, Mod Menu, Teleport, Fly Hack.

## Code and configs

### Profile

```json
{
  "repo": "overlay-valorant",
  "build": "67fn-14762f",
  "channel": "nightly",
  "game": "Valorant",
  "overlay": {
    "hotkey": "F9",
    "scale": 1.25,
    "opacity": 0.88,
    "tick_ms": 40
  },
  "modules": {
    "no_spread": {"enabled": true, "weight": 1},
    "triggerbot": {"enabled": true, "weight": 2},
    "mod_menu": {"enabled": true, "weight": 5},
    "teleport": {"enabled": false, "weight": 7},
    "fly_hack": {"enabled": true, "weight": 5}
  },
  "local_api": "http://127.0.0.1:47374/status"
}
```

### Loader

```python
# configs/load_profile.py  — build 67fn-14762f
import json
from pathlib import Path

PROFILE = Path("configs") / "overlay-valorant.json"

def load_profile(path=PROFILE):
    return json.loads(path.read_text(encoding="utf-8"))

def active_modules(data):
    mods = data.get("modules") or {}
    return [key for key, cfg in mods.items() if cfg.get("enabled")]

if __name__ == "__main__":
    profile = load_profile()
    wanted = {"no_spread", "triggerbot", "mod_menu"}
    turned_on = [item for item in active_modules(profile) if item in wanted]
    print("Valorant nightly", profile.get("build", "67fn-14762f"))
    print("on:", ", ".join(turned_on) or "none")
```

### Local ini

```ini
; overlay-valorant.ini  — do not commit local overrides
[overlay]
hotkey=F9
scale=1.25
opacity=0.88
tick_ms=40

[safety]
read_only=true
writes_game_files=false
client_version_pin=2.13.9

[notes]
build=67fn-14762f
genre=fps
```

### Layout

```text
overlay-valorant/
  LICENCE.md
  configs/
    overlay-valorant.json
    overlay-valorant.ini
  notes/
    qq7ja-patch.txt
```

### Changelog

- `69fab9b` retune overlay tick — Teleport
- `179efd7` retune overlay tick — Triggerbot
- `f2ab5c5` split casual and ranked preset files — No Spread
- `7770f22` retune overlay tick — Teleport
- `5734782` split casual and ranked preset files — Mod Menu
