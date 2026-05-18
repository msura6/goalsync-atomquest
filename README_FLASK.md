# AtomQuest Flask App

This version runs the AtomQuest Goal Portal through Flask.

## Setup

```powershell
cd "C:\Users\manvi\Documents\Codex\2026-05-16\files-mentioned-by-the-user-6a06fcd06885a-2"
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```

Open:

```text
http://127.0.0.1:5000
```

## Useful API Checks

```text
http://127.0.0.1:5000/api/health
http://127.0.0.1:5000/api/demo
http://127.0.0.1:5000/api/features
```

The UI still stores demo interactions in browser localStorage so the hackathon demo remains fast and self-contained.
