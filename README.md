# CAGED Filing Cabinet

A self-assessment tool for tracking proficiency across every technique and shape in the CAGED system. Built with Next.js 16, TypeScript, and SQLite.

## Features

- 7 categories: Scales, 7th Chords, Triads, Arpeggios, Shell Chords, Diminished 7th, Extended Chords
- ~215 trackable cells — each cycles through Not yet rated → In progress → Know it
- Per-shape proficiency bars and overall progress ring
- Anonymous sessions — progress is tied to your browser, no account needed
- Export to CSV for sharing with a mentor
- Progress saved server-side; survives page reloads

## Setup

```bash
git clone <repo> caged && cd caged
npm install
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000).

**Custom port:**
```bash
PORT=8080 npm start
```

## Development

```bash
npm run dev
```

## Configuration

Copy `.env.local` and adjust as needed:

```bash
DB_PATH=./data/caged.db   # path to SQLite file
```

The `data/` directory and database file are created automatically on first run.

## Self-hosting

### PM2

```bash
npm run build
pm2 start npm --name caged -- start
pm2 save
```

### systemd

```ini
[Unit]
Description=CAGED Filing Cabinet
After=network.target

[Service]
WorkingDirectory=/path/to/caged
ExecStart=/usr/bin/npm start
Restart=always
Environment=PORT=3000

[Install]
WantedBy=multi-user.target
```

## Backup

The entire database is a single file:

```bash
cp data/caged.db data/caged.db.bak
```

## Credits

Curriculum designed by **Curt Henderson** of [Sonora](https://go.learnwithsonora.com/).

## Tech stack

- [Next.js 16](https://nextjs.org) — App Router, TypeScript
- [better-sqlite3](https://github.com/WiseLibs/better-sqlite3) — synchronous SQLite driver
- [nanoid](https://github.com/ai/nanoid) — anonymous session IDs
- CSS Modules — no framework, styles ported from the original single-file app
