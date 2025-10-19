
# InsuredMine - Technical Assessment (Backend)

This repository contains a Node.js + Express + MongoDB backend for the InsuredMine technical assessment.
It supports:
- XLSX/CSV upload using a worker thread to parse & insert into MongoDB
- Search API to find policy info by username/email
- Aggregate API to provide policy counts per user
- Scheduler API to insert messages at a scheduled date/time
- CPU monitor that exits the process when usage reaches 70% (use PM2/systemd to auto-restart)

## Quick setup
1. Copy `.env.example` to `.env` and set `MONGO_URI` and `PORT`.
2. Install dependencies: `npm install`
3. Start dev server: `npm run dev` (requires nodemon)
4. For production use PM2: `pm2 start server.js --name insuredmine`

## APIs
- `POST /api/upload/upload` - multipart form `file` (xlsx/csv) - starts worker to import data
- `GET /api/policy/search?username=...` or `?email=...` - returns user + policies
- `GET /api/policy/aggregate-by-user` - aggregated policies per user
- `POST /api/scheduler/schedule-message` - body: `{ message, day: "YYYY-MM-DD", time: "HH:mm" }`

## Notes
- Worker threads connect separately to MongoDB.
- For persistent scheduled jobs across restarts consider Agenda or Bull with Redis.
- CPU monitor calls `process.exit(1)` when CPU >= 70%; run under PM2 for restart.
