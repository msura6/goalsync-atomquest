from __future__ import annotations

from pathlib import Path

try:
    from flask import Flask, jsonify, send_from_directory
except ModuleNotFoundError as exc:
    raise SystemExit(
        "Flask is not installed. Run: pip install -r requirements.txt"
    ) from exc


BASE_DIR = Path(__file__).resolve().parent

app = Flask(__name__)


@app.get("/")
@app.get("/index.html")
def index():
    return send_from_directory(BASE_DIR, "index.html")


@app.get("/styles.css")
def styles():
    return send_from_directory(BASE_DIR, "styles.css")


@app.get("/app.js")
def frontend_app():
    return send_from_directory(BASE_DIR, "app.js")


@app.get("/architecture_diagram.svg")
def architecture_diagram():
    return send_from_directory(BASE_DIR, "architecture_diagram.svg")


@app.get("/submission-plan")
def submission_plan():
    return jsonify(
        {
            "message": "Markdown submission notes were removed from the judge-facing package.",
            "architecture_diagram": "/architecture_diagram.svg",
            "credentials": "/api/demo",
        }
    )


@app.get("/api/health")
def health():
    return jsonify(
        {
            "status": "ok",
            "service": "AtomQuest Goal Portal",
            "framework": "Flask",
        }
    )


@app.get("/api/demo")
def demo_metadata():
    return jsonify(
        {
            "name": "AtomQuest Goal Setting & Tracking Portal",
            "cycle": "FY 2026 Goal Cycle",
            "roles": [
                {
                    "id": "employee",
                    "name": "Asha Sharma",
                    "role": "Employee",
                    "login_id": "employee@goalsync.local",
                    "pin": "employee123",
                },
                {
                    "id": "manager",
                    "name": "Rohan Mehta",
                    "role": "Manager (L1)",
                    "login_id": "manager@goalsync.local",
                    "pin": "manager123",
                },
                {
                    "id": "admin",
                    "name": "Priya Nair",
                    "role": "Admin / HR",
                    "login_id": "hr@goalsync.local",
                    "pin": "hr123",
                },
            ],
            "bonus_features": [
                "Email and Microsoft Teams adaptive card notifications",
                "Rule-based escalation engine",
                "QoQ analytics, heatmaps, goal distribution, and manager effectiveness",
            ],
        }
    )


@app.get("/api/features")
def features():
    return jsonify(
        {
            "demo_mode": "Role cards are provided for hackathon judging so evaluators can test one complete journey per persona without repeated sign-out steps.",
            "role_access": {
                "employee": "Create goals, submit goals, view locked goals, update quarterly actuals",
                "manager": "Review submitted goals, edit target/weightage, approve or return, log check-ins",
                "admin_hr": "Configure cycles, manage hierarchy, unlock goals, export reports, view audit logs",
            },
            "phase_1_goal_creation_approval": [
                "Thrust area, title, description, UoM, target, and weightage captured per goal",
                "Total weightage must equal 100%",
                "Minimum 10% weightage per goal",
                "Maximum 8 goals per employee",
                "Manager inline target and weightage edits during approval",
                "Approved sheets are locked unless HR/Admin unlocks them",
                "Shared goals allow recipients to edit weightage only",
            ],
            "phase_2_checkins": [
                "Quarterly actual achievement capture",
                "Not Started, On Track, and Completed status tracking",
                "Manager planned-vs-actual review and structured comments",
                "Numeric min, numeric max, percent min/max, timeline, and zero-based progress scoring",
                "Active check-in window enforcement",
            ],
            "reporting_governance": [
                "Completion dashboard",
                "CSV achievement export",
                "Audit trail",
                "Admin unlock and exception handling",
                "Employee-manager hierarchy review",
            ],
            "notifications": {
                "email": "enabled",
                "teams_bot": "AtomQuest Goals",
                "deep_links": "enabled",
            },
            "bonus_features": [
                "Email and Microsoft Teams notifications",
                "Rule-based escalation logs",
                "QoQ analytics, heatmaps, distributions, and manager effectiveness",
            ],
        }
    )


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
