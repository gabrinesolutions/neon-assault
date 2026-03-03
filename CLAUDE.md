# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

This is a collection of browser-based mini-games — each project is a **single self-contained HTML file** with no build step, no dependencies, and no external assets. Everything (HTML, CSS, JS, canvas art) lives in one file per project.

## Running Projects

Open any `.html` file directly in a browser — no server needed:

```bash
start tictactoe.html      # Windows
start shooter2.html
```

## Git Workflow

**Always save a local `.bak` copy before committing/pushing:**

```bash
cp shooter2.html shooter2.html.bak
git add <files>
git commit -m "..."
git push
```

`.bak` files are gitignored and stay local only.

## Project Architecture

### `tictactoe.html`
Vanilla JS, DOM-based. Single `init()` resets state; `render()` rebuilds the board via `innerHTML`. Win detection via 8 hardcoded index combos in `WINS`. Scores persist across restarts via closure (not localStorage).

### `shooter2.html`
Canvas 2D game (~1050 lines). Code is ordered as a dependency chain — each class only references classes defined above it:

```
Constants/Config → Utils → InputHandler → Camera → ParticleSystem
→ BulletSystem → Player → Enemy subclasses (Drone, Swarmer, Tank, Sniper)
→ EnemySystem → CollisionSystem → HUD → ScreenRenderer → Background → Game
```

**Game state machine:** `MENU → PLAYING ↔ PAUSED`, `PLAYING → LEVEL_COMPLETE → PLAYING`, `PLAYING → GAME_OVER | VICTORY`

**Coordinate system:** Fixed 800×600 canvas. Camera shake is applied via `ctx.save()/translate()/restore()` — HUD is drawn *after* `ctx.restore()` so it never shakes.

**Collision:** All collision logic is centralized in `CollisionSystem.check()` — circle-circle only, called once per frame from `Game.update()`.

**Spawning:** `EnemySystem` builds a flat interleaved `spawnQueue` from level config at level load; enemies drip out one per `spawnDelay` seconds.

## Adding a New Project

Create a new `.html` file in the repo root. Follow the single-file pattern: inline all CSS in `<style>` and all JS in `<script>`. Back it up as `.bak` before pushing.
