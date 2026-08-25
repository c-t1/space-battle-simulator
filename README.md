# Space Battle Simulator

A turn-based battle game built with React. You and an enemy ship
start at 100 health and trade randomized damage until one side falls.

## Features

- Each shot deals independent random damage to both ships
- Live health tracking for player and enemy
- Round commentary showing who's currently ahead
- Win, loss, and draw detection
- Restart without reloading the page

## Built with

- React 19
- Vite

## Getting started

​```bash
npm install
npm run dev
​```

Then open the URL Vite prints (usually http://localhost:5173).

## What I learned

Managing multiple pieces of related state with `useState`, and using
the functional form of the setter (`setHealth(prev => ...)`) so that
two updates in the same event handler don't overwrite each other.
Also passing derived values down to child components as props rather
than recalculating them in each one.
