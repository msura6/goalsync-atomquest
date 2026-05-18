# AtomQuest Hackathon 1.0 - Submission Plan

## Problem Summary

Build an in-house Goal Setting & Tracking Portal that replaces spreadsheets and email follow-ups with a structured web workflow for employees, managers, and HR/Admin.

## Must-Have Scope

- Employee goal sheet creation with thrust area, title, description, UoM, target, and weightage.
- Validation rules: total weightage equals 100%, minimum 10% per goal, maximum 8 goals.
- Manager L1 approval with inline target and weightage edits, return for rework, and lock after approval.
- Shared goals pushed to multiple employees, with only recipient weightage editable.
- Quarterly achievement capture with actuals and status.
- Manager check-in comments with planned vs actual review.
- Progress scoring for numeric, percent, timeline, and zero-based goals.
- Achievement report export, completion dashboard, audit trail, and admin unlock.

## Prototype Included

Run the Flask app with `python app.py` and open `http://127.0.0.1:5000`. The prototype uses localStorage and seeded demo data, while Flask serves the portal and exposes lightweight demo API endpoints.

Demo roles:

- Employee: Asha Sharma
- Manager: Rohan Mehta
- Admin / HR: Priya Nair

## Demo Mode Justification

The landing page intentionally exposes Employee, Manager, and HR/Admin cards with demo credentials. This is a hackathon demo accelerator, not a production security model. It lets judges verify the required one complete journey per role without wasting time on sign-out/sign-in steps.

Role access is still differentiated inside the portal:

- Employee sees Goal Sheet, Quarterly Check-in, and personal Audit Trail.
- Manager sees Team Dashboard, Approval Queue, Check-ins, Shared Goals, and Alerts.
- HR/Admin sees Completion Dashboard, Cycle Management, Org Hierarchy, Shared Goals, Reports, Audit Trail, Notifications, Escalations, and Analytics.
- HR/Admin-only exception handling includes goal unlock capability and hierarchy review.

Suggested demo journey:

1. Start on the landing page and choose Employee Portal, Manager Portal, or HR/Admin Portal.
2. Employee balances goal weightage and submits the goal sheet.
3. Manager opens Approval Queue, edits target or weightage, approves the sheet, and sees it lock.
4. Employee enters Q1 actual achievements.
5. Manager logs a structured check-in comment.
6. Admin views completion dashboard, exports CSV, checks audit trail, and unlocks a sheet.
7. Admin reviews employee-manager hierarchy for approval routing.
8. Manager pushes a shared departmental KPI and confirms linked goals.
9. Admin opens Notifications, Escalations, and Analytics to show the bonus modules.

## Bonus Features Implemented in the Demo

- Landing/login page with Employee Portal, Manager Portal, and HR/Admin Portal entry cards.
- Email and Teams simulation: notification log, Teams adaptive-card preview, deep links to approval and check-in screens, and event-triggered notifications.
- Rule-based escalation module: configurable rule thresholds, escalation chain, rule evaluation, open/resolved logs, and HR-visible queue.
- Analytics module: QoQ trends, completion heatmap, thrust-area/UoM/status distribution, at-risk count, and manager effectiveness comparison.

## Architecture

```mermaid
flowchart LR
  U[Employee / Manager / Admin] --> W[Web Portal]
  W --> A[Role-based UI]
  A --> G[Goal Sheet Workflow]
  A --> C[Quarterly Check-ins]
  A --> R[Reports and Dashboards]
  G --> V[Validation and Lock Rules]
  C --> S[Progress Score Engine]
  R --> X[CSV Export]
  V --> D[(Application Database)]
  S --> D
  X --> D
  D --> L[Audit Trail]
```

## Recommended Full-Stack Build

- Frontend: React or Next.js for role-based screens and reusable goal forms.
- Backend: Flask for the hackathon prototype; production can remain Flask/FastAPI or move to Node.js/NestJS/.NET depending on enterprise standards.
- Database: PostgreSQL or Azure SQL for employees, goals, cycles, actuals, comments, and audit records.
- Auth: role-based login for the demo with clearly separated Employee, Manager, and HR/Admin access.
- Notifications: Email plus Microsoft Teams adaptive cards for submission, approval, rework, check-in reminders, and escalations.
- Hosting: Azure App Service or Static Web Apps plus API service, with managed database and low-cost autoscaling.

## Database Model

- users: id, name, email, role, department, manager_id
- cycles: id, name, active_window, goal_open_date, lock_date, status
- goals: id, employee_id, cycle_id, thrust_area, title, description, uom, target, deadline, weightage, shared_group_id, primary_owner_id, status
- achievements: id, goal_id, quarter, actual_value, progress_status, computed_score, updated_by, updated_at
- approvals: id, employee_id, manager_id, cycle_id, status, comment, approved_at
- checkins: id, employee_id, manager_id, quarter, comment, created_at
- audit_logs: id, actor_id, action, entity_type, entity_id, before_json, after_json, created_at
- escalations: id, rule_type, assignee_id, level, status, triggered_at, resolved_at
- notifications: id, channel, event, recipient_id, message, deep_link, status, sent_at

## Bonus Feature Pitch

- Teams adaptive cards with deep links into specific goal sheets.
- Rule-based escalation for missed submissions, approvals, and check-ins.
- Analytics module for QoQ trends, thrust-area distribution, completion heatmaps, and manager effectiveness.

## Cost Optimization Notes

- Use managed auth instead of custom password infrastructure.
- Cache dashboard aggregates by cycle and quarter.
- Compute progress scores on write and recalculate only when target or actual changes.
- Keep file exports generated on demand.
- Use serverless or autoscaled hosting for hackathon/demo traffic.
