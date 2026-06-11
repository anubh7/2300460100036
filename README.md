# Vehicle Maintenance Scheduler Repository

This repository contains a vehicle maintenance scheduler and supporting design artifacts.

## Repository Structure

- `vehicle_maintenance_scheduler/`
  - Node.js Express application for scheduling and managing maintenance tasks
  - Includes a minimal API, `.env` support, and a health endpoint
- `logging_middleware/`
  - Middleware utilities for logging and token refresh
- `notification_app_be/`
  - Backend notification service placeholder
- `notification_system_design.md`
  - Design document for the notification system

## Vehicle Maintenance Scheduler

### Features

- Express-based scheduler service
- Health check endpoint
- Environment configuration using `.env`
- Simple maintenance API structure

### Run Locally

1. Open a terminal in `vehicle_maintenance_scheduler/`
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Create or update `.env` with values such as:
   ```text
   ACCESS_TOKEN=your_token_here
   BASE_URL=http://your-base-url
   ```
4. Start the application:
   ```powershell
   npm start
   ```
5. Open:
   - `http://localhost:3000/`
   - `http://localhost:3000/health`

## Notification System Design

See `notification_system_design.md` for the design and architecture of the notification subsystem.

## Notes

- Do not commit sensitive values in `.env`
- `node_modules/` is excluded from git
- The project is configured to use ES modules (`type: module`)

## GitHub

Repository pushed to: https://github.com/anubh7/2300460100036
