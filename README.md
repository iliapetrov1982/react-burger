# Stellar Burgers

A single-page web app for a space-themed burger bar. The customer browses a catalogue of ingredients, sees the burger being assembled with its total price, and places an order.

The interface is in Russian.

## Table of contents

- [Project status](#project-status)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Scripts](#scripts)
- [Project structure](#project-structure)
- [Roadmap](#roadmap)

## Project status

In active development. The main page is ready: the catalogue and the constructor are laid out, the ingredients come from the API, and the modal windows work. The burger composition is fixed for now (the first bun and all the fillings), and the order number is a placeholder. Building a burger by hand, real orders and the other pages are next, see the [roadmap](#roadmap).

## Features

- Ingredient catalogue loaded from a REST API and grouped into buns, sauces and fillings
- Tabs that scroll the catalogue to the selected group
- Counters on the cards that show how many times an ingredient is used in the burger
- Burger constructor: fixed top and bottom buns, a scrollable list of fillings and the order total
- Modal window with ingredient details: image, name, calories, proteins, fat and carbohydrates
- Modal window with the order confirmation
- Modals are rendered through a portal and close with the close button, a click on the overlay or the Escape key
- Loading and error states for the ingredients request
- Layout that adapts to the window height: the lists scroll, the page does not

## Tech stack

| Area         | Tools                                                |
| ------------ | ---------------------------------------------------- |
| UI           | React 19, function components and hooks              |
| Styling      | CSS Modules, a third-party UI kit for basic controls |
| Build        | Vite 8                                               |
| Code quality | ESLint 9, Stylelint 18, Prettier 3                   |
| Git hooks    | Husky, lint-staged                                   |
| Testing      | Playwright (end-to-end)                              |

## Getting started

Requirements: Node.js 20.19 or newer (22.12 or newer on the 22.x line) and npm.

```bash
git clone https://github.com/iliapetrov1982/react-burger.git
cd react-burger
npm install
npm run dev
```

The dev server starts on `http://localhost:5173`.

## Scripts

| Command           | What it does                                                    |
| ----------------- | --------------------------------------------------------------- |
| `npm run dev`     | Start the dev server with hot reload                            |
| `npm run build`   | Build the app for production into `dist`                        |
| `npm run preview` | Serve the production build locally                              |
| `npm run lint`    | Run Stylelint, ESLint and Prettier with auto-fix                |
| `npm run e2e`     | Run the Playwright end-to-end test against a running dev server |

The same linters run on staged files before every commit.

## Project structure

```text
src/
  components/
    app/                  root component: data loading, page layout
    app-header/           top navigation bar
    burger-ingredients/   ingredient catalogue with tabs
    ingredient-card/      one card of the catalogue
    burger-constructor/   burger composition, total and order button
    modal/                modal window: portal, header, Escape handling
    modal-overlay/        backdrop behind the modal
    ingredient-details/   content of the ingredient modal
    order-details/        content of the order modal
  hooks/
    use-modal.js          open/closed state of a modal window
  utils/
    api.js                request wrappers
    constants.js          API address and shared constants
  index.css               global styles
  main.jsx                entry point
e2e/                      end-to-end tests
```

Each component lives in its own folder with a `.jsx` file and a CSS module. Imports use path aliases such as `@components` and `@utils`, configured in `tsconfig.app.json`.

## Roadmap

- [x] Main page layout: catalogue and constructor
- [x] Loading the ingredients from the API
- [x] Modal windows with ingredient details and order confirmation
- [ ] Global state with Redux Toolkit
- [ ] Building the burger with drag and drop, reordering and removing fillings
- [ ] Placing an order through the API and showing the real order number
- [ ] Routing: ingredient page, sign-in, registration, password recovery, profile
- [ ] Authentication and protected routes
- [ ] Live order feed and order history
- [ ] Migration to TypeScript
- [ ] Unit tests and a wider end-to-end suite
- [ ] Deployment and a live demo link
- [ ] English version of the interface
