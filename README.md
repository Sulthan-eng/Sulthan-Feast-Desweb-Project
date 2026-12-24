# Sulthan Feast

Website for Sulthan Feast, a Middle Eastern restaurant in Balikpapan, built as a Web Design course project. Frontend only, without a backend.

> **Note:** The reservation form is a simulation. Submitted data is not sent or stored anywhere.

## Features

| Page | Route | Description |
| --- | --- | --- |
| Home | `/` | Hero, opening hours, and best sellers |
| Menu | `/menu` | 5 category tabs and search by name across all categories |
| Room | `/room` | VIP, VVIP, and meeting rooms |
| Souvenirs & Gifts | `/souvenirs` | Snacks and crafts with prices |
| About | `/about` | Restaurant story |
| Reservation | `/reservation` | Reservation form (simulation) |

## Tech Stack

Vue 3, Vue Router, Vite, Tailwind CSS 4, Font Awesome

## Requirements

Node.js `^20.19.0 || >=22.12.0`

## Project Structure

```
src/
├── assets/      # images and global styles
├── components/  # UI components, grouped by page
├── data/        # menu, room, and souvenir data
├── pages/       # one file per route
└── router/      # route definitions
```

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

To change menu items, rooms, or souvenirs, edit the files in `src/data/`.