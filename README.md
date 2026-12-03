<div align="center">

# ✨ Todo App

### A calm, focused place to keep the little things moving.

Built with **React**, **Vite**, and **CSS** · Frontend Mentor challenge · Assignment 3

[Repository](https://github.com/CodexTalha/to-do-list-app-Frontend-mentor-challenge-) · [Run locally](#-run-locally) · [Frontend Mentor submission](#-frontend-mentor-submission)

</div>

<br />

## A closer look

<div align="center">

### Light mode
<img src="screenshots/todo-light.png" alt="Todo app in light mode on desktop" width="820" />

### Dark mode
<img src="screenshots/todo-dark.png" alt="Todo app in dark mode on desktop" width="820" />

### Mobile layout
<img src="screenshots/todo-mobile.png" alt="Todo app in dark mode on a mobile screen" width="300" />

</div>

## What it can do

| Feature | How it works |
| --- | --- |
| Create tasks | Add a task from the entry field; blank entries are ignored. |
| Complete tasks | Toggle a task between active and completed. |
| Edit tasks | Double-click a task to edit; press Enter to save or Escape to cancel. |
| Remove tasks | Delete an individual task or clear all completed tasks. |
| Filter the list | Switch between All, Active, and Completed. |
| Reorder tasks | Drag and drop tasks into a new order. |
| Choose a theme | Switch between light and dark modes. |
| Keep your progress | Tasks and theme preference persist in browser local storage. |
| Use any screen | Responsive layout adapts to desktop and mobile widths. |

## Built with

- React functional components and the `useState` / `useEffect` hooks
- JavaScript (ES6) and JSX
- Vite for local development and production builds
- CSS custom properties, responsive media queries, and the supplied design assets
- Browser `localStorage` for persistence

## Assignment 3: React DOM Project

This project meets the requirements in the assignment brief screenshot:

- **Functional components:** the interface is composed from `App` and reusable `TodoItem` components.
- **Add, edit, and delete:** task actions are available directly in the list.
- **Completion state:** tasks can be marked complete or active.
- **React state:** task data and interface choices are managed with React hooks.
- **Dynamic JSX:** the visible task list and filter controls are rendered from state.
- **React event handlers:** form submission, buttons, editing, filtering, theme changes, and drag-and-drop respond to user input.

## 🚀 Run locally

You'll need [Node.js](https://nodejs.org/) with npm.

```bash
# Install dependencies (first run only)
npm install

# Start the development server
npm run dev
```

Open the local address printed by Vite, usually `http://localhost:5173`.

To create and preview a production build:

```bash
npm run build
npm run preview
```

## 📬 Frontend Mentor submission

These are ready to paste into the **General information** form:

| Form field | Suggested answer |
| --- | --- |
| **Solution title** | `Responsive Todo App with React, Vite & Local Storage` |
| **Repository URL** | `https://github.com/CodexTalha/to-do-list-app-Frontend-mentor-challenge-` |
| **Live site URL** | Deploy the project first, then paste its public URL here. See the guide below. |
| **Tools / libraries / frameworks / methodologies** | `React`, `Vite`, `Responsive Design`, `localStorage`, `CSS custom properties` |

### Publish a live version

The repository URL is ready, but a live site URL only exists after deployment. One straightforward option is Vercel:

1. Sign in to [Vercel](https://vercel.com/) with GitHub and import this repository.
2. Keep the detected Vite settings: build command `npm run build`, output directory `dist`.
3. Deploy. Vercel will provide a public URL such as `https://your-project.vercel.app`.
4. Paste that URL into Frontend Mentor's **Live site URL** field.

No environment variables or backend services are needed.

## Project structure

```text
src/
  main.jsx       React components and todo behavior
  style.css      Responsive layout, themes, and visual styling
images/          Supplied background and icon assets
screenshots/     README preview screenshots
```

---

<div align="center">

Made with ☕ and a little React practice.

</div>
