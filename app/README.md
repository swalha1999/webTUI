# webTUI

A terminal-inspired portfolio website built with React and TypeScript. Features a TUI-style dashboard with interactive panels and a full-screen terminal emulator with persistent sessions.

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=fff)
![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=000)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=fff)

## Features

**Dashboard View** — A two-column TUI layout with navigable panels:

- ASCII art header with animated intro
- About, Experience, Projects, Skills, and Links panels
- Tab/Shift+Tab keyboard navigation between panels
- Live clock and status bar

**Terminal View** — A full-screen terminal emulator:

- Type a command to switch from dashboard to terminal
- Scrollback history persists across view switches
- Command history with arrow key navigation
- 12 built-in commands (`help`, `about`, `skills`, `projects`, `experience`, `links`, `email`, `cv`, `repo`, `theme`, `clear`, `sudo`)
- Press Escape to return to the dashboard

**Boot Sequence** — A BIOS-style startup animation before the UI loads.

## Quick Start

```bash
cd app
pnpm install
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
pnpm build
pnpm preview
```

## Project Structure

```
app/src/
├── components/
│   ├── CommandInput.tsx        # Bottom bar input (always focused)
│   ├── StartupScreen.tsx       # Boot sequence animation
│   ├── TerminalView.tsx        # Full-screen terminal emulator
│   ├── TUIPanel.tsx            # Base panel wrapper
│   ├── TopBar.tsx              # Status bar with clock
│   └── panels/
│       ├── AboutPanel.tsx
│       ├── AsciiHeader.tsx
│       ├── ExperiencePanel.tsx
│       ├── LinksPanel.tsx
│       ├── ProjectsPanel.tsx
│       └── SkillsPanel.tsx
├── data/
│   └── profile.ts              # All personal/professional data
├── hooks/
│   ├── useCommands.ts          # Command processing logic
│   ├── useKeyboardNav.ts       # Panel focus navigation
│   └── useTerminalSession.ts   # Terminal state management
├── styles/
│   ├── global.css              # Theme variables, fonts, animations
│   ├── layout.module.css       # Layout grid and bar styles
│   ├── terminal.module.css     # Terminal view styles
│   └── TUIPanel.module.css     # Panel component styles
├── App.tsx                     # Root component, view switching
└── main.tsx                    # Entry point
```

## Keyboard Shortcuts

| Key | Action |
|---|---|
| `Enter` | Execute command, switch to terminal |
| `Escape` | Return to dashboard |
| `Tab` / `Shift+Tab` | Navigate between panels |
| `Arrow Up` / `Arrow Down` | Browse command history |

## Customization

All personal data lives in `app/src/data/profile.ts`. Edit this single file to make it your own — name, bio, experience, projects, skills, and links.

## Tech Stack

- **React 19** with TypeScript
- **Vite 7** for builds
- **CSS Modules** for scoped styling
- **JetBrains Mono** font

## License

MIT
