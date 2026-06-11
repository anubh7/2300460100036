# Notification System Design

## Overview

This document describes the design of a notification subsystem for the vehicle maintenance scheduler application. The notification system delivers reminders and alerts for scheduled maintenance events over reliable channels, supports configurable notification timing, and integrates with the existing maintenance scheduler.

## Goals

- Deliver maintenance reminders and alerts on time
- Support multiple notification channels such as email and SMS
- Keep configuration separate from code via `.env`
- Allow the service to scale with traffic and message volume
- Provide clear API contracts for integration with the scheduler
- Log notification events and failures for observability

## Architecture

### Components

1. **Notification API**
   - Exposes endpoints to create, list, update, and remove notification jobs
   - Accepts notification requests from the maintenance scheduler and admin client

2. **Scheduler / Dispatcher**
   - Processes scheduled notification jobs
   - Sends notifications at the configured delivery time
   - Retries failed deliveries based on policy

3. **Persistence**
   - Stores notification records and delivery history
   - Uses a simple JSON-backed store, SQLite, PostgreSQL, or MongoDB

4. **Delivery Adapters**
   - Email adapter
   - SMS adapter
   - Future adapter support for push notifications or webhook callbacks

5. **Templates**
   - Stores notification content templates for maintenance reminders
   - Allows variable substitution for vehicle ID, due date, and task description

6. **Configuration**
   - `.env` file provides environment variables such as API keys, base URLs, and scheduling settings
   - Example values: `BASE_URL`, `ACCESS_TOKEN`, `SMTP_HOST`, `SMS_API_KEY`

7. **Health & Monitoring**
   - `/health` endpoint for service availability
   - Logging of message attempts, successes, failures, and retry actions

## Data Model

### Notification

- `id`: string
- `vehicleId`: string
- `taskId`: string
- `taskDescription`: string
- `recipient`: string
- `channel`: string (`email`, `sms`, etc.)
- `scheduledAt`: timestamp
- `sentAt`: timestamp|null
- `status`: string (`pending`, `sent`, `failed`, `cancelled`)
- `attempts`: number
- `payload`: object

### Maintenance Task

- `id`: string
- `vehicleId`: string
- `description`: string
- `dueDate`: string
- `completed`: boolean

## API Endpoints

- `GET /api/notifications`
  - List scheduled notifications
- `GET /api/notifications/:id`
  - Retrieve a specific notification job
- `POST /api/notifications`
  - Schedule a new notification
- `PUT /api/notifications/:id`
  - Update notification details
- `DELETE /api/notifications/:id`
  - Cancel notification
- `POST /api/notifications/send`
  - Trigger immediate delivery of a notification

## Workflow

1. A maintenance task is created or updated in the vehicle maintenance scheduler.
2. The scheduler sends a request to the notification service to schedule a reminder.
3. The notification service stores the job and sets it to `pending`.
4. The dispatcher checks pending jobs and delivers messages when `scheduledAt` is reached.
5. Delivery adapters send the message through the configured channel.
6. Successful sends are marked `sent`; failures are retried or marked `failed`.

## Integration with Existing Scheduler

- Use the scheduler's `BASE_URL` and `ACCESS_TOKEN` values from `.env` to authenticate requests.
- The scheduler can call the notification API after task creation, e.g.:
  - `POST /api/notifications` with payload `{ vehicleId, taskId, description, dueDate, recipient, channel, scheduledAt }`
- This decouples maintenance task creation from notification delivery while keeping both systems aligned.

## Environment Configuration

- `.env` should include:
  - `BASE_URL`
  - `ACCESS_TOKEN`
  - `NOTIFICATION_FROM_EMAIL`
  - `SMTP_HOST`
  - `SMTP_PORT`
  - `SMS_API_KEY`
  - `SMS_SENDER`

## Security

- Validate and sanitize all incoming request payloads
- Protect `/api/notifications` with authentication or token checks
- Do not commit `.env` to GitHub
- Log only non-sensitive fields in request and delivery logs

## Operational Considerations

- Implement retry backoff for failed deliveries
- Store delivery status and error details for debugging
- Provide a health endpoint and readiness checks
- Add request logging and error tracking

## Future Enhancements

- Add user preference management for notification channels and timing
- Add push notification support via Firebase or web push
- Implement notification templates with localization
- Add a dashboard for viewing notification history and delivery status
- Use a queue system such as Redis or RabbitMQ for large-scale delivery

## Summary

This notification system design enables the vehicle maintenance scheduler to notify drivers and fleet managers reliably. It is modular, configurable, and can grow from a simple backend service into a production-ready notification platform.
