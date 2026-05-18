# AtomQuest BRD Compliance Scorecard

This document maps the submitted Flask prototype against the AtomQuest Hackathon requirements.

## 2.1 Phase 1 - Goal Creation & Approval

| Requirement | Status | Evidence |
| --- | --- | --- |
| Employee can create and submit a Goal Sheet | Implemented | Employee Goal Sheet screen with add goal and submit actions |
| Thrust Area, Goal Title, Description | Implemented | Goal form fields are available per goal |
| UoM: Numeric, %, Timeline, Zero-based | Implemented | UoM options include numeric min/max, percent min/max, timeline, and zero-based |
| Targets and Weightage per goal | Implemented | Goal form captures target and weightage |
| Total weightage must equal 100% | Implemented | Validation blocks submission if total is not 100% |
| Minimum weightage per goal is 10% | Implemented | Validation blocks goals below 10% |
| Maximum 8 goals per employee | Implemented | Add goal and validation enforce max 8 |
| Manager can review submitted goals | Implemented | Manager Approval Queue shows submitted team member sheets |
| Manager can edit targets/weightages inline | Implemented | Manager approval mode allows target and weightage edits only |
| Manager can return for rework | Implemented | Return workflow stores manager rework note |
| Approved goals are locked | Implemented | Approved sheets become read-only unless HR/Admin unlocks |
| Admin intervention for unlock | Implemented | HR/Admin dashboard includes unlock/relock capability |
| Admin/Manager can push shared goals | Implemented | Shared Goals screen available to Manager and HR/Admin |
| Recipients adjust weightage only | Implemented | Shared goal recipients cannot edit title or target |
| Primary owner achievement syncs linked goals | Implemented | Shared group actuals sync from primary owner to linked goal sheets |

## 2.2 Phase 2 - Achievement Tracking & Quarterly Check-ins

| Requirement | Status | Evidence |
| --- | --- | --- |
| Employees log Actual Achievement by quarter | Implemented | Quarterly Check-in screen captures actuals |
| Status: Not Started / On Track / Completed | Implemented | Status dropdown is available per goal |
| Manager views planned vs achievement | Implemented | Manager Check-ins screen shows planned target, actual, status, score |
| Manager adds structured check-in comment | Implemented | Check-in comment is saved and visible in the employee view |
| Min score: Achievement / Target | Implemented | Score engine calculates higher-is-better numeric and percent goals |
| Max score: Target / Achievement | Implemented | Score engine calculates lower-is-better numeric and percent goals |
| Timeline score | Implemented | Score engine evaluates completion date against deadline |
| Zero-based score | Implemented | Score engine returns 100% for zero, else 0% |

## 2.3 Check-in Schedule

| Requirement | Status | Evidence |
| --- | --- | --- |
| Phase 1 opens 1 May | Implemented in demo cycle schedule | Cycle Management displays Phase 1 window |
| Q1 opens July | Implemented in demo cycle schedule | Cycle Management displays Q1 window |
| Q2 opens October | Implemented in demo cycle schedule | Cycle Management displays Q2 window |
| Q3 opens January | Implemented in demo cycle schedule | Cycle Management displays Q3 window |
| Q4 / Annual opens March / April | Implemented in demo cycle schedule | Cycle Management displays Q4 / Annual window |
| Portal enforces active check-in window | Implemented | Closed quarter achievement inputs are disabled |

## 3. User Roles & Personas

| Role | Status | Evidence |
| --- | --- | --- |
| Employee: draft goals, update actuals/status | Implemented | Employee has Goal Sheet and Quarterly Check-in screens |
| Employee: edit goals pre-submission only | Implemented | Submitted/approved sheets are read-only for Employee |
| Employee: view locked goals | Implemented | Approved sheets show locked state |
| Manager: team dashboard | Implemented | Manager Team Dashboard shows reporting line |
| Manager: inline editing during approval | Implemented | Manager can edit target and weightage during submitted state |
| Manager: comment / feedback logs | Implemented | Rework notes and check-in comments are logged |
| Admin/HR: cycle management | Implemented | Cycle Management screen controls active windows |
| Admin/HR: manage org hierarchy | Implemented | Org Hierarchy screen reviews reporting lines |
| Admin/HR: completion rates | Implemented | Completion Dashboard and Analytics show completion/progress |
| Admin/HR: exception handling and unlock | Implemented | Admin unlock/relock is available for approved sheets |
| Admin/HR: audit logs | Implemented | Audit Trail screen logs portal activity |

## 4. Reporting & Governance

| Requirement | Status | Evidence |
| --- | --- | --- |
| Achievement Report exportable CSV / Excel | CSV implemented | Reports screen exports CSV; Excel can open the CSV |
| Planned Target vs Actual Achievement | Implemented | Export includes target, actual, status, score, quarter |
| Completion Dashboard | Implemented | HR/Admin dashboard shows goal approval and check-in completion |
| Audit Trail | Implemented | Audit log records actor, action, target, details, and timestamp |
| Changes after lock captured | Demo implementation | Admin unlock and updates are audited; production build should enforce server-side lock audit persistence |

## 5. Good-to-Have Features

| Bonus Feature | Status | Notes |
| --- | --- | --- |
| Microsoft Entra ID / Azure AD | Not included by request | SSO/Entra UI was intentionally removed from the demo |
| Email notifications | Simulated | Notification log covers submission, approval, rework, reminders |
| Microsoft Teams adaptive cards | Simulated | Teams alerts and deep links are shown in the portal |
| Rule-based escalations | Implemented in demo | Rules, escalation chain, open/resolved logs, HR-visible queue |
| Analytics module | Implemented in demo | QoQ trends, heatmaps, goal distribution, status distribution, manager effectiveness |

## 6. Evaluation Parameters

| Parameter | Expected Score | Reason |
| --- | --- | --- |
| Functionality | High | End-to-end Employee -> Manager -> Employee Check-in -> Manager Comment -> HR Tracking journey exists |
| BRD Adherence | High | All Phase 1 and Phase 2 must-haves are covered in the prototype |
| User Friendliness | High | Central landing page, role cards, Demo Mode switcher, clear validation panel, badges, dashboards |
| Presence of Bugs | Medium-High | Smoke tests passed; still a prototype using browser localStorage rather than a persistent database |
| Good-to-Have Features | Medium-High | Email/Teams, escalations, analytics are present; Entra ID is intentionally absent |
| Cost Optimisation | High for hackathon | Flask static app with localStorage demo is low-cost; production notes recommend managed services and caching |

## 7. Constraints & Ground Rules

| Constraint | Status |
| --- | --- |
| Any technology stack allowed | Satisfied: Flask + HTML/CSS/JS |
| Accessible via web browser | Satisfied: runs at http://127.0.0.1:5000 |
| Working demo with one journey per role | Satisfied: Start Full Journey and role cards support all three roles |
| Code version-controlled and repository link submitted | Local Git prepared; final action is to push to GitHub and submit the link |
| Brief architecture diagram | Satisfied: `submission-plan.md` includes a Mermaid architecture diagram |

## Honest Readiness Verdict

The project is strong for a hackathon prototype and should score well on must-have requirements, usability, and demo flow. The only notable scoring gaps are:

- Microsoft Entra ID / Azure AD is not implemented because it was intentionally removed from the UI.
- The demo uses localStorage instead of a real database, which is acceptable for a prototype but should be framed clearly.
- A GitHub repository link still needs to be created and submitted.
