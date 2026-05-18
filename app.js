const STORAGE_KEY = "atomquest-goal-portal-v2";

const quarters = [
  { id: "goal", label: "Phase 1", opens: "1 May", action: "Goal setting and approval" },
  { id: "Q1", label: "Q1 Check-in", opens: "July", action: "Planned vs actual" },
  { id: "Q2", label: "Q2 Check-in", opens: "October", action: "Planned vs actual" },
  { id: "Q3", label: "Q3 Check-in", opens: "January", action: "Planned vs actual" },
  { id: "Q4", label: "Q4 / Annual", opens: "March / April", action: "Final achievement" }
];

const thrustAreas = [
  "Business Growth",
  "Operational Excellence",
  "Customer Experience",
  "People Development",
  "Compliance"
];

const uomTypes = [
  { value: "numeric-min", label: "Numeric - higher better", formula: "Actual / Target" },
  { value: "numeric-max", label: "Numeric - lower better", formula: "Target / Actual" },
  { value: "percent-min", label: "% - higher better", formula: "Actual / Target" },
  { value: "percent-max", label: "% - lower better", formula: "Target / Actual" },
  { value: "timeline", label: "Timeline", formula: "Completion vs deadline" },
  { value: "zero", label: "Zero-based", formula: "0 = 100%, else 0%" }
];

const statusOptions = ["Not Started", "On Track", "Completed"];
const roleOptions = [
  { id: "employee", label: "Employee", name: "Asha" },
  { id: "manager", label: "Manager", name: "Rohan" },
  { id: "admin", label: "HR/Admin", name: "Priya" }
];
const flowSteps = [
  { id: "employee-goals", number: "1", title: "Employee Goals", hint: "Create and submit", role: "employee", tab: "goals" },
  { id: "manager-approval", number: "2", title: "Manager Approval", hint: "Review and lock", role: "manager", tab: "approval" },
  { id: "quarter-checkin", number: "3", title: "Quarterly Check-in", hint: "Actuals and comments", role: "employee", tab: "checkin" },
  { id: "hr-tracking", number: "4", title: "HR Tracking", hint: "Reports and audit", role: "admin", tab: "dashboard" }
];

const viewState = {
  landingVisible: true,
  role: "employee",
  employeeTab: "goals",
  managerTab: "team",
  adminTab: "dashboard",
  selectedTeamMember: "E1001",
  quarter: "Q1"
};

const personaSelect = document.querySelector("#personaSelect");
const app = document.querySelector("#app");
const sideNav = document.querySelector("#sideNav");
const toastEl = document.querySelector("#toast");
const cycleLabel = document.querySelector("#cycleLabel");
const portalShell = document.querySelector("#portalShell");
const landingPage = document.querySelector("#landingPage");
const roleSwitcher = document.querySelector("#roleSwitcher");
const workflowGuide = document.querySelector("#workflowGuide");

let state = normalizeState(loadState());

function seedState() {
  return {
    cycle: {
      name: "FY 2026 Goal Cycle",
      activeWindow: "Q1",
      lockDate: "2026-06-15"
    },
    employees: [
      {
        id: "E1001",
        name: "Asha Sharma",
        email: "asha.sharma@atomquest.example",
        title: "Product Analyst",
        department: "Product",
        managerId: "M2001",
        sheetStatus: "draft",
        reworkNote: "",
        unlocked: false
      },
      {
        id: "E1002",
        name: "Kabir Rao",
        email: "kabir.rao@atomquest.example",
        title: "QA Engineer",
        department: "Product",
        managerId: "M2001",
        sheetStatus: "approved",
        reworkNote: "",
        unlocked: false
      },
      {
        id: "E1003",
        name: "Meera Iyer",
        email: "meera.iyer@atomquest.example",
        title: "UX Designer",
        department: "Product",
        managerId: "M2001",
        sheetStatus: "draft",
        reworkNote: "",
        unlocked: false
      },
      {
        id: "E1004",
        name: "Dev Sethi",
        email: "dev.sethi@atomquest.example",
        title: "Data Engineer",
        department: "Analytics",
        managerId: "M2001",
        sheetStatus: "approved",
        reworkNote: "",
        unlocked: false
      }
    ],
    managers: [
      {
        id: "M2001",
        name: "Rohan Mehta",
        email: "rohan.mehta@atomquest.example",
        title: "Senior Manager",
        department: "Product"
      }
    ],
    admins: [{ id: "A3001", name: "Priya Nair", email: "priya.nair@atomquest.example", title: "HR Business Partner" }],
    goals: [
      {
        id: "G5001",
        employeeId: "E1001",
        thrustArea: "Business Growth",
        title: "Improve paid conversion",
        description: "Increase trial to paid conversion for the analytics module.",
        uom: "percent-min",
        target: "18",
        deadline: "",
        weightage: 30,
        sharedGroupId: null,
        primaryOwnerId: null,
        actuals: {}
      },
      {
        id: "G5002",
        employeeId: "E1001",
        thrustArea: "Operational Excellence",
        title: "Reduce onboarding turnaround time",
        description: "Bring average onboarding time below the agreed service threshold.",
        uom: "numeric-max",
        target: "48",
        deadline: "",
        weightage: 25,
        sharedGroupId: null,
        primaryOwnerId: null,
        actuals: {}
      },
      {
        id: "G5003",
        employeeId: "E1001",
        thrustArea: "People Development",
        title: "Complete product analytics certification",
        description: "Finish the internal certification track before the Q2 checkpoint.",
        uom: "timeline",
        target: "2026-10-15",
        deadline: "2026-10-15",
        weightage: 20,
        sharedGroupId: null,
        primaryOwnerId: null,
        actuals: {}
      },
      {
        id: "G5004",
        employeeId: "E1001",
        thrustArea: "Compliance",
        title: "Department data hygiene score",
        description: "Maintain clean and complete reporting metadata for the Product team.",
        uom: "percent-min",
        target: "95",
        deadline: "",
        weightage: 25,
        sharedGroupId: "SG9001",
        primaryOwnerId: "E1001",
        actuals: {}
      },
      {
        id: "G5005",
        employeeId: "E1002",
        thrustArea: "Compliance",
        title: "Department data hygiene score",
        description: "Maintain clean and complete reporting metadata for the Product team.",
        uom: "percent-min",
        target: "95",
        deadline: "",
        weightage: 30,
        sharedGroupId: "SG9001",
        primaryOwnerId: "E1001",
        actuals: {}
      },
      {
        id: "G5006",
        employeeId: "E1002",
        thrustArea: "Customer Experience",
        title: "Reduce defect leakage",
        description: "Lower escaped production defects across priority releases.",
        uom: "numeric-max",
        target: "3",
        deadline: "",
        weightage: 30,
        sharedGroupId: null,
        primaryOwnerId: null,
        actuals: { Q1: { value: "2", status: "Completed", updatedBy: "E1002", updatedAt: "2026-07-11" } }
      },
      {
        id: "G5007",
        employeeId: "E1002",
        thrustArea: "Operational Excellence",
        title: "Automate regression suite",
        description: "Raise automated regression coverage for business critical journeys.",
        uom: "percent-min",
        target: "75",
        deadline: "",
        weightage: 40,
        sharedGroupId: null,
        primaryOwnerId: null,
        actuals: { Q1: { value: "66", status: "On Track", updatedBy: "E1002", updatedAt: "2026-07-11" } }
      },
      {
        id: "G5008",
        employeeId: "E1003",
        thrustArea: "Customer Experience",
        title: "Research checkout friction",
        description: "Complete discovery interviews and publish prioritized UX findings.",
        uom: "numeric-min",
        target: "12",
        deadline: "",
        weightage: 40,
        sharedGroupId: null,
        primaryOwnerId: null,
        actuals: {}
      },
      {
        id: "G5009",
        employeeId: "E1003",
        thrustArea: "People Development",
        title: "Mentor design system contributors",
        description: "Support contributors through weekly design clinics.",
        uom: "numeric-min",
        target: "10",
        deadline: "",
        weightage: 30,
        sharedGroupId: null,
        primaryOwnerId: null,
        actuals: {}
      },
      {
        id: "G5010",
        employeeId: "E1004",
        thrustArea: "Operational Excellence",
        title: "Reduce pipeline failure rate",
        description: "Improve reliability of scheduled analytics jobs.",
        uom: "percent-max",
        target: "4",
        deadline: "",
        weightage: 50,
        sharedGroupId: null,
        primaryOwnerId: null,
        actuals: { Q1: { value: "4", status: "Completed", updatedBy: "E1004", updatedAt: "2026-07-10" } }
      },
      {
        id: "G5011",
        employeeId: "E1004",
        thrustArea: "Compliance",
        title: "Zero critical data incidents",
        description: "Maintain zero unresolved critical data quality incidents.",
        uom: "zero",
        target: "0",
        deadline: "",
        weightage: 50,
        sharedGroupId: null,
        primaryOwnerId: null,
        actuals: { Q1: { value: "0", status: "Completed", updatedBy: "E1004", updatedAt: "2026-07-10" } }
      }
    ],
    checkins: [
      {
        id: "C7001",
        employeeId: "E1002",
        managerId: "M2001",
        quarter: "Q1",
        comment: "Progress is on track. Regression automation needs one more dependency cleared.",
        createdAt: "2026-07-13"
      },
      {
        id: "C7002",
        employeeId: "E1004",
        managerId: "M2001",
        quarter: "Q1",
        comment: "Strong Q1 delivery. Keep monitoring incident prevention controls.",
        createdAt: "2026-07-13"
      }
    ],
    audits: [
      {
        id: "A8001",
        actor: "System",
        action: "Cycle opened",
        target: "FY 2026 Goal Cycle",
        details: "Goal creation window opened on 1 May.",
        at: "2026-05-01 09:00"
      },
      {
        id: "A8002",
        actor: "Rohan Mehta",
        action: "Shared goal pushed",
        target: "Product team",
        details: "Department data hygiene score linked to Asha and Kabir.",
        at: "2026-05-08 15:20"
      },
      {
        id: "A8003",
        actor: "Kabir Rao",
        action: "Q1 achievement updated",
        target: "Reduce defect leakage",
        details: "Actual set to 2, status Completed.",
        at: "2026-07-11 10:15"
      }
    ],
    notifications: [
      {
        id: "N9001",
        channel: "Email",
        event: "Goal sheet submitted",
        recipient: "Rohan Mehta",
        recipientRole: "Manager",
        message: "Asha Sharma submitted goals for L1 review.",
        deepLink: "/sheets/E1001/approval",
        status: "Delivered",
        at: "2026-05-10 11:24"
      },
      {
        id: "N9002",
        channel: "Teams",
        event: "Adaptive card",
        recipient: "Rohan Mehta",
        recipientRole: "Manager",
        message: "Open Asha Sharma's submitted goal sheet from Teams.",
        deepLink: "/teams/cards/approval/E1001",
        status: "Delivered",
        at: "2026-05-10 11:25"
      },
      {
        id: "N9003",
        channel: "Email",
        event: "Check-in reminder",
        recipient: "Meera Iyer",
        recipientRole: "Employee",
        message: "Q1 actual achievement capture is pending.",
        deepLink: "/sheets/E1003/checkins/Q1",
        status: "Queued",
        at: "2026-07-05 09:00"
      }
    ],
    escalations: {
      rules: [
        { id: "R1", name: "Goal submission overdue", days: 5, trigger: "Employee has not submitted goals after cycle opens", chain: "Employee -> Manager -> HR", active: true },
        { id: "R2", name: "Manager approval overdue", days: 3, trigger: "Manager has not approved submitted goals", chain: "Manager -> Skip-level -> HR", active: true },
        { id: "R3", name: "Quarterly check-in overdue", days: 4, trigger: "Check-in not completed in active window", chain: "Employee -> Manager -> HR", active: true }
      ],
      logs: [
        {
          id: "L9101",
          ruleId: "R3",
          employeeId: "E1001",
          owner: "Rohan Mehta",
          level: "Manager",
          status: "Open",
          details: "Q1 check-in comment pending for Asha Sharma.",
          triggeredAt: "2026-07-08 09:00"
        },
        {
          id: "L9102",
          ruleId: "R1",
          employeeId: "E1003",
          owner: "Meera Iyer",
          level: "Employee",
          status: "Open",
          details: "Goal sheet is still in draft after the submission threshold.",
          triggeredAt: "2026-05-07 09:00"
        }
      ]
    },
    analytics: {
      qoqTrends: {
        individual: [62, 71, 78, 84],
        team: [58, 69, 76, 82],
        department: [61, 70, 77, 83]
      }
    }
  };
}

function mergeById(fallbackRows, rows) {
  const incoming = Array.isArray(rows) ? rows : [];
  return fallbackRows.map((fallback) => ({ ...fallback, ...(incoming.find((row) => row.id === fallback.id) || {}) }));
}

function normalizeState(next) {
  const fresh = seedState();
  const current = next && typeof next === "object" ? next : {};
  return {
    ...fresh,
    ...current,
    cycle: { ...fresh.cycle, ...(current.cycle || {}) },
    employees: mergeById(fresh.employees, current.employees),
    managers: mergeById(fresh.managers, current.managers),
    admins: mergeById(fresh.admins, current.admins),
    goals: Array.isArray(current.goals) ? current.goals : fresh.goals,
    checkins: Array.isArray(current.checkins) ? current.checkins : fresh.checkins,
    audits: Array.isArray(current.audits) ? current.audits : fresh.audits,
    notifications: Array.isArray(current.notifications) ? current.notifications : fresh.notifications,
    escalations: {
      ...fresh.escalations,
      ...(current.escalations || {}),
      rules: Array.isArray(current.escalations?.rules) ? current.escalations.rules : fresh.escalations.rules,
      logs: Array.isArray(current.escalations?.logs) ? current.escalations.logs : fresh.escalations.logs
    },
    analytics: {
      ...fresh.analytics,
      ...(current.analytics || {}),
      qoqTrends: { ...fresh.analytics.qoqTrends, ...(current.analytics?.qoqTrends || {}) }
    }
  };
}

function loadState() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return seedState();
  try {
    return JSON.parse(stored);
  } catch {
    return seedState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function resetState() {
  state = seedState();
  saveState();
  render();
  toast("Demo data reset.");
}

function getEmployee(id) {
  return state.employees.find((employee) => employee.id === id);
}

function getManager(id) {
  return state.managers.find((manager) => manager.id === id);
}

function activeEmployee() {
  return getEmployee("E1001");
}

function teamMembers() {
  return state.employees.filter((employee) => employee.managerId === "M2001");
}

function goalsFor(employeeId) {
  return state.goals.filter((goal) => goal.employeeId === employeeId);
}

function checkinFor(employeeId, quarter = viewState.quarter) {
  return state.checkins.find((item) => item.employeeId === employeeId && item.quarter === quarter);
}

function isQuarterOpen(quarter = viewState.quarter) {
  return state.cycle.activeWindow === quarter;
}

function sheetLocked(employee) {
  return employee.sheetStatus === "approved" && !employee.unlocked;
}

function employeeCanEditGoals(employee) {
  return employee.sheetStatus === "draft" || employee.sheetStatus === "rework" || employee.unlocked;
}

function statusBadge(status) {
  const normalized = String(status || "").toLowerCase();
  if (normalized === "approved" || normalized === "completed") return "ok";
  if (normalized === "submitted" || normalized === "on track") return "info";
  if (normalized === "rework" || normalized === "draft" || normalized === "not started") return "warn";
  return "";
}

function h(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatDateTime() {
  const now = new Date();
  const date = now.toISOString().slice(0, 10);
  const time = now.toTimeString().slice(0, 5);
  return `${date} ${time}`;
}

function makeId(prefix) {
  return `${prefix}${Math.floor(Date.now() + Math.random() * 1000)}`;
}

function actorName() {
  if (viewState.role === "employee") return activeEmployee().name;
  if (viewState.role === "manager") return getManager("M2001").name;
  return state.admins[0].name;
}

function logAudit(action, target, details) {
  state.audits.unshift({
    id: makeId("A"),
    actor: actorName(),
    action,
    target,
    details,
    at: formatDateTime()
  });
}

function validateSheet(employeeId) {
  const employeeGoals = goalsFor(employeeId);
  const total = employeeGoals.reduce((sum, goal) => sum + Number(goal.weightage || 0), 0);
  const issues = [];
  if (employeeGoals.length === 0) issues.push("Add at least one goal.");
  if (employeeGoals.length > 8) issues.push("Maximum 8 goals are allowed.");
  if (employeeGoals.some((goal) => Number(goal.weightage || 0) < 10)) {
    issues.push("Every goal must carry at least 10% weightage.");
  }
  if (total !== 100) issues.push(`Total weightage must equal 100%. Current total is ${total}%.`);
  employeeGoals.forEach((goal) => {
    if (!goal.thrustArea || !goal.title || !goal.uom || goal.target === "") {
      issues.push("Every goal needs thrust area, title, UoM, and target.");
    }
  });
  return { issues, total, count: employeeGoals.length };
}

function scoreGoal(goal, quarter = viewState.quarter) {
  const actual = goal.actuals?.[quarter];
  if (!actual || actual.value === "") return null;

  let score = 0;
  const targetNumber = Number(goal.target);
  const actualNumber = Number(actual.value);

  if (goal.uom === "numeric-min" || goal.uom === "percent-min") {
    score = targetNumber ? actualNumber / targetNumber : 0;
  } else if (goal.uom === "numeric-max" || goal.uom === "percent-max") {
    score = actualNumber === 0 ? 1.2 : targetNumber / actualNumber;
  } else if (goal.uom === "timeline") {
    const deadline = new Date(goal.deadline || goal.target);
    const completion = new Date(actual.value);
    if (Number.isNaN(deadline.getTime()) || Number.isNaN(completion.getTime())) return null;
    const daysLate = Math.max(0, Math.ceil((completion - deadline) / 86400000));
    score = daysLate === 0 ? 1 : Math.max(0, 1 - daysLate / 30);
  } else if (goal.uom === "zero") {
    score = Number(actual.value) === 0 ? 1 : 0;
  }

  return Math.max(0, score);
}

function aggregateProgress(employeeId, quarter = viewState.quarter) {
  const employeeGoals = goalsFor(employeeId);
  if (!employeeGoals.length) return 0;
  const weighted = employeeGoals.reduce((sum, goal) => {
    const score = scoreGoal(goal, quarter);
    return sum + (score === null ? 0 : score * Number(goal.weightage || 0));
  }, 0);
  return Math.round(weighted);
}

function sheetCompletion(employeeId, quarter = viewState.quarter) {
  const employeeGoals = goalsFor(employeeId);
  if (!employeeGoals.length) return 0;
  const done = employeeGoals.filter((goal) => goal.actuals?.[quarter]?.value !== undefined && goal.actuals?.[quarter]?.value !== "").length;
  return Math.round((done / employeeGoals.length) * 100);
}

function render() {
  if (viewState.landingVisible) {
    landingPage.classList.remove("is-hidden");
    portalShell.classList.add("is-hidden");
    return;
  }

  landingPage.classList.add("is-hidden");
  portalShell.classList.remove("is-hidden");
  cycleLabel.textContent = `${state.cycle.name} - ${quarters.find((q) => q.id === state.cycle.activeWindow)?.label || ""}`;
  renderRoleSwitcher();
  renderWorkflowGuide();
  renderNav();
  if (viewState.role === "employee") renderEmployee();
  if (viewState.role === "manager") renderManager();
  if (viewState.role === "admin") renderAdmin();
}

function setRole(role, options = {}) {
  if (!roleOptions.some((item) => item.id === role)) return;
  const validTabs = {
    employee: ["goals", "checkin", "history"],
    manager: ["team", "approval", "checkins", "shared", "alerts"],
    admin: ["dashboard", "cycle", "hierarchy", "shared", "reports", "audit", "notifications", "escalations", "analytics"]
  };
  const defaultTabs = { employee: "goals", manager: "team", admin: "dashboard" };
  viewState.role = role;
  personaSelect.value = role;
  const tabKey = `${role}Tab`;
  const nextTab = options.tab || viewState[tabKey] || defaultTabs[role];
  viewState[tabKey] = validTabs[role].includes(nextTab) ? nextTab : defaultTabs[role];
  if (options.enterPortal) viewState.landingVisible = false;
  render();
}

function renderRoleSwitcher() {
  roleSwitcher.innerHTML = roleOptions
    .map(
      (role) => `
        <button class="role-chip ${viewState.role === role.id ? "active" : ""}" type="button" data-action="switch-role" data-role="${role.id}">
          ${h(role.label)}
        </button>
      `
    )
    .join("");
}

function renderWorkflowGuide() {
  workflowGuide.innerHTML = flowSteps
    .map((step) => {
      const active = step.role === viewState.role && viewState[`${step.role}Tab`] === step.tab;
      return `
        <button class="flow-step ${active ? "active" : ""}" type="button" data-action="flow-step" data-role="${step.role}" data-tab="${step.tab}">
          <span>${h(step.number)}</span>
          <div>
            <strong>${h(step.title)}</strong>
            <small>${h(step.hint)}</small>
          </div>
        </button>
      `;
    })
    .join("");
}

function renderNav() {
  const sets = {
    employee: [
      ["goals", "GS", "Goal Sheet"],
      ["checkin", "QC", "Quarterly Check-in"],
      ["history", "AT", "Audit Trail"]
    ],
    manager: [
      ["team", "TD", "Team Dashboard"],
      ["approval", "AP", "Approval Queue"],
      ["checkins", "CI", "Check-ins"],
      ["shared", "SG", "Shared Goals"],
      ["alerts", "NT", "Alerts"]
    ],
    admin: [
      ["dashboard", "CD", "Completion Dashboard"],
      ["cycle", "CM", "Cycle Management"],
      ["hierarchy", "OH", "Org Hierarchy"],
      ["shared", "SG", "Shared Goals"],
      ["reports", "RP", "Reports"],
      ["audit", "AT", "Audit Trail"],
      ["notifications", "NT", "Notifications"],
      ["escalations", "ES", "Escalations"],
      ["analytics", "AN", "Analytics"]
    ]
  };
  const tabKey = `${viewState.role}Tab`;
  sideNav.innerHTML = sets[viewState.role]
    .map(
      ([id, icon, label]) => `
        <button class="nav-button ${viewState[tabKey] === id ? "active" : ""}" type="button" data-action="tab" data-tab="${id}">
          <span>${h(icon)}</span>
          <strong>${h(label)}</strong>
        </button>
      `
    )
    .join("");
}

function renderEmployee() {
  const employee = activeEmployee();
  const validation = validateSheet(employee.id);
  const progress = aggregateProgress(employee.id);
  const completion = sheetCompletion(employee.id);
  const locked = sheetLocked(employee);
  const canEdit = employeeCanEditGoals(employee);

  if (viewState.employeeTab === "checkin") {
    app.innerHTML = employeeCheckinView(employee, progress, completion);
    return;
  }

  if (viewState.employeeTab === "history") {
    app.innerHTML = auditView("Employee audit trail", employee.name);
    return;
  }

  app.innerHTML = `
    ${pageHead("Goal Sheet", `${employee.name} - ${employee.title}`, `
      <button class="button secondary" type="button" data-action="add-goal" ${canEdit ? "" : "disabled"}>+ Goal</button>
      <button class="button" type="button" data-action="submit-goals" ${canEdit ? "" : "disabled"}>Submit to Manager</button>
    `)}
    ${journeyBanner("Employee Goal Sheet", validation.issues.length ? "Needs validation" : "Ready for L1 review", locked ? "Locked after approval" : "Next handoff: Manager Approval", validation.issues.length ? "warn" : "ok")}
    ${stats([
      ["Sheet Status", employee.sheetStatus, canEdit ? "Editable before submission" : locked ? "Locked after approval" : "Submitted for manager review"],
      ["Total Weightage", `${validation.total}%`, validation.total === 100 ? "Ready for approval" : "Needs balancing"],
      ["Goal Count", validation.count, "Maximum 8 goals"],
      ["Q1 Progress", `${progress}%`, `${completion}% actuals captured`]
    ])}
    <div class="grid-two">
      <section class="panel">
        <div class="panel-head">
          <div>
            <h3>Goals</h3>
            <p>${canEdit ? "Draft, rework, or admin-unlocked sheets can be edited." : "Submitted and approved sheets are read-only for employees."}</p>
          </div>
          <span class="badge ${statusBadge(employee.sheetStatus)}">${h(employee.sheetStatus)}</span>
        </div>
        <div class="panel-body">
          ${goalList(employee.id, { mode: "employee", locked })}
        </div>
      </section>
      <section class="panel">
        <div class="panel-head">
          <div>
            <h3>Validation</h3>
            <p>Rules enforced before manager review.</p>
          </div>
        </div>
        <div class="panel-body">
          ${validationPanel(validation)}
          ${employee.reworkNote ? `<div class="audit-item"><strong>Manager note</strong><span>${h(employee.reworkNote)}</span></div>` : ""}
          ${locked ? `<button class="button secondary" type="button" data-action="request-unlock">Request Admin Unlock</button>` : ""}
        </div>
      </section>
    </div>
  `;
}

function employeeCheckinView(employee, progress, completion) {
  return `
    ${pageHead("Quarterly Check-in", `${employee.name} - ${quarters.find((q) => q.id === viewState.quarter).label}`, quarterToolbar())}
    ${journeyBanner("Quarterly Achievement Capture", isQuarterOpen() ? `${completion}% actuals captured` : `${viewState.quarter} window closed`, checkinFor(employee.id) ? "Manager comment logged" : "Next handoff: Manager Check-in", isQuarterOpen() && completion === 100 ? "ok" : "warn")}
    ${stats([
      ["Progress Score", `${progress}%`, "Tracking score only"],
      ["Actuals Captured", `${completion}%`, "Goal-level updates"],
      ["Manager Comment", checkinFor(employee.id) ? "Logged" : "Pending", "Structured check-in note"],
      ["Sheet Status", employee.sheetStatus, sheetLocked(employee) ? "Goal definitions locked" : "Goal definitions editable"]
    ])}
    <section class="panel">
      <div class="panel-head">
        <div>
          <h3>Achievement Updates</h3>
          <p>Actual achievement and status are captured by quarter.</p>
        </div>
      </div>
      <div class="panel-body">
        ${achievementList(employee.id, "employee")}
      </div>
    </section>
    ${managerCommentPanel(employee.id)}
  `;
}

function renderManager() {
  const selected = getEmployee(viewState.selectedTeamMember) || teamMembers()[0];
  viewState.selectedTeamMember = selected.id;

  if (viewState.managerTab === "approval") {
    app.innerHTML = managerApprovalView(selected);
    return;
  }
  if (viewState.managerTab === "checkins") {
    app.innerHTML = managerCheckinView(selected);
    return;
  }
  if (viewState.managerTab === "shared") {
    app.innerHTML = sharedGoalView("manager");
    return;
  }
  if (viewState.managerTab === "alerts") {
    app.innerHTML = managerAlertsView();
    return;
  }

  app.innerHTML = `
    ${pageHead("Team Dashboard", "Rohan Mehta - Product team", quarterToolbar())}
    ${journeyBanner("Manager Work Queue", `${countStatus("submitted")} sheets awaiting review`, "Next handoff: Approval Queue", countStatus("submitted") ? "warn" : "ok")}
    ${stats([
      ["Team Members", teamMembers().length, "Active reporting line"],
      ["Submitted Sheets", countStatus("submitted") + countStatus("approved"), "Submitted or approved"],
      ["Q1 Check-ins", state.checkins.filter((item) => item.quarter === viewState.quarter).length, "Manager comments logged"],
      ["Average Progress", `${teamAverageProgress()}%`, "Weighted by goal weightage"]
    ])}
    <section class="panel">
      <div class="panel-head">
        <div>
          <h3>Team Members</h3>
          <p>Select a row for approval and check-in workspaces.</p>
        </div>
      </div>
      <div class="panel-body">
        ${teamTable()}
      </div>
    </section>
  `;
}

function renderAdmin() {
  if (viewState.adminTab === "notifications") {
    app.innerHTML = notificationsView();
    return;
  }
  if (viewState.adminTab === "escalations") {
    app.innerHTML = escalationView();
    return;
  }
  if (viewState.adminTab === "analytics") {
    app.innerHTML = analyticsView();
    return;
  }
  if (viewState.adminTab === "cycle") {
    app.innerHTML = adminCycleView();
    return;
  }
  if (viewState.adminTab === "hierarchy") {
    app.innerHTML = hierarchyView();
    return;
  }
  if (viewState.adminTab === "shared") {
    app.innerHTML = sharedGoalView("admin");
    return;
  }
  if (viewState.adminTab === "reports") {
    app.innerHTML = reportsView();
    return;
  }
  if (viewState.adminTab === "audit") {
    app.innerHTML = auditView("Audit Trail", "All portal activity");
    return;
  }

  app.innerHTML = `
    ${pageHead("Completion Dashboard", "HR overview across employees, managers, and quarterly windows", `
      <button class="button secondary" type="button" data-action="export-csv">Export CSV</button>
    `)}
    ${journeyBanner("HR Governance View", `${countStatus("approved")}/${state.employees.length} goal sheets approved`, "Reports, audit, escalations", countStatus("approved") === state.employees.length ? "ok" : "warn")}
    ${stats([
      ["Goal Sheets Approved", `${countStatus("approved")}/${state.employees.length}`, "Current cycle"],
      ["Q1 Check-ins", `${state.checkins.filter((item) => item.quarter === viewState.quarter).length}/${state.employees.length}`, "Manager logged"],
      ["Audit Events", state.audits.length, "Change history"],
      ["Avg Progress", `${teamAverageProgress()}%`, "Tracking score only"]
    ])}
    <div class="grid-two">
      <section class="panel">
        <div class="panel-head">
          <div>
            <h3>Quarter Completion</h3>
            <p>Employee actuals and manager comments.</p>
          </div>
        </div>
        <div class="panel-body">
          ${completionHeatmap()}
        </div>
      </section>
      <section class="panel">
        <div class="panel-head">
          <div>
            <h3>Goal Distribution</h3>
            <p>Breakdown by thrust area.</p>
          </div>
        </div>
        <div class="panel-body">
          ${distributionChart()}
        </div>
      </section>
    </div>
    <section class="panel">
      <div class="panel-head">
        <div>
          <h3>Org Overview</h3>
          <p>Goal status, check-in status, and progress.</p>
        </div>
      </div>
      <div class="panel-body">
        ${teamTable(true)}
      </div>
    </section>
  `;
}

function pageHead(title, subtitle, actions = "") {
  return `
    <div class="page-head">
      <div>
        <h2>${h(title)}</h2>
        <p>${h(subtitle)}</p>
      </div>
      <div class="toolbar">${actions}</div>
    </div>
  `;
}

function journeyBanner(stage, status, handoff, tone = "info") {
  return `
    <div class="journey-banner ${tone}">
      <div>
        <span>Current stage</span>
        <strong>${h(stage)}</strong>
      </div>
      <div>
        <span>Status</span>
        <strong>${h(status)}</strong>
      </div>
      <div>
        <span>Business handoff</span>
        <strong>${h(handoff)}</strong>
      </div>
    </div>
  `;
}

function stats(items) {
  return `
    <div class="stats-grid">
      ${items
        .map(
          ([label, value, hint]) => `
            <div class="stat">
              <span>${h(label)}</span>
              <strong>${h(value)}</strong>
              <small>${h(hint)}</small>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function quarterToolbar() {
  return `
    <label class="field compact-field">
      <span>Quarter</span>
      <select data-action="quarter-change">
        ${quarters
          .filter((q) => q.id !== "goal")
          .map((quarter) => `<option value="${quarter.id}" ${viewState.quarter === quarter.id ? "selected" : ""}>${quarter.label}</option>`)
          .join("")}
      </select>
    </label>
  `;
}

function validationPanel(validation) {
  const checks = [
    ["Total weightage equals 100%", validation.total === 100],
    ["Minimum 10% per goal", !validation.issues.some((issue) => issue.includes("at least 10"))],
    ["Maximum 8 goals", validation.count <= 8],
    ["Required goal fields complete", !validation.issues.some((issue) => issue.includes("Every goal needs"))]
  ];
  return `
    <ul class="validation-list">
      ${checks
        .map(
          ([label, ok]) => `
            <li><span class="dot ${ok ? "ok" : "warn"}"></span>${h(label)}</li>
          `
        )
        .join("")}
    </ul>
    ${
      validation.issues.length
        ? `<div class="audit-item"><strong>Open items</strong><span>${validation.issues.map(h).join(" ")}</span></div>`
        : `<div class="audit-item"><strong>Ready</strong><span>This goal sheet can move to manager approval.</span></div>`
    }
  `;
}

function goalList(employeeId, options = {}) {
  const employee = getEmployee(employeeId);
  const employeeGoals = goalsFor(employeeId);
  if (!employeeGoals.length) return `<div class="empty-state">No goals yet.</div>`;
  return `
    <div class="goal-list">
      ${employeeGoals.map((goal) => goalRow(goal, employee, options)).join("")}
    </div>
  `;
}

function goalRow(goal, employee, options) {
  const locked = options.locked || sheetLocked(employee);
  const mode = options.mode || "employee";
  const managerEdit = mode === "manager-approval" && employee.sheetStatus === "submitted";
  const employeeEdit = mode === "employee" && employeeCanEditGoals(employee);
  const sharedReadonly = Boolean(goal.sharedGroupId) && goal.primaryOwnerId !== employee.id;
  const editable = employeeEdit || managerEdit;
  const canEditText = editable && !sharedReadonly && mode !== "manager-approval";
  const canEditTarget = editable && !sharedReadonly;
  const canEditWeight = editable;
  const score = scoreGoal(goal);
  const actual = goal.actuals?.[viewState.quarter];

  return `
    <article class="goal-row ${locked ? "locked" : ""}" data-goal-id="${goal.id}">
      <div class="goal-row-head">
        <div class="goal-title">
          <strong>${h(goal.title || "Untitled goal")}</strong>
          <span class="badge">${h(goal.thrustArea || "Thrust area")}</span>
          ${goal.sharedGroupId ? `<span class="badge info">Shared</span>` : ""}
          ${locked ? `<span class="badge ok">Locked</span>` : ""}
          ${score !== null ? `<span class="badge ${score >= 1 ? "ok" : "warn"}">${Math.round(score * 100)}% score</span>` : ""}
        </div>
        <div class="goal-actions">
          ${mode === "employee" && employeeEdit ? `<button class="icon-button danger" type="button" title="Remove goal" aria-label="Remove goal" data-action="delete-goal" data-goal-id="${goal.id}">x</button>` : ""}
        </div>
      </div>
      <div class="goal-fields">
        <label class="field">
          <span>Thrust Area</span>
          <select data-action="goal-change" data-goal-id="${goal.id}" data-field="thrustArea" ${canEditText ? "" : "disabled"}>
            ${thrustAreas.map((area) => `<option value="${h(area)}" ${goal.thrustArea === area ? "selected" : ""}>${h(area)}</option>`).join("")}
          </select>
        </label>
        <label class="field">
          <span>Goal Title</span>
          <input value="${h(goal.title)}" data-action="goal-change" data-goal-id="${goal.id}" data-field="title" ${canEditText ? "" : "disabled"} />
        </label>
        <label class="field">
          <span>UoM</span>
          <select data-action="goal-change" data-goal-id="${goal.id}" data-field="uom" ${canEditText ? "" : "disabled"}>
            ${uomTypes.map((type) => `<option value="${type.value}" ${goal.uom === type.value ? "selected" : ""}>${h(type.label)}</option>`).join("")}
          </select>
        </label>
        <label class="field">
          <span>Target</span>
          <input type="${goal.uom === "timeline" ? "date" : "text"}" value="${h(goal.target)}" data-action="goal-change" data-goal-id="${goal.id}" data-field="target" ${canEditTarget ? "" : "disabled"} />
        </label>
        <label class="field">
          <span>Weightage</span>
          <input type="number" min="10" max="100" step="5" value="${h(goal.weightage)}" data-action="goal-change" data-goal-id="${goal.id}" data-field="weightage" ${canEditWeight ? "" : "disabled"} />
        </label>
      </div>
      <div class="goal-fields">
        <label class="field wide-field">
          <span>Description</span>
          <textarea data-action="goal-change" data-goal-id="${goal.id}" data-field="description" ${canEditText ? "" : "disabled"}>${h(goal.description)}</textarea>
        </label>
        <div class="field">
          <span>Formula</span>
          <input value="${h(uomTypes.find((type) => type.value === goal.uom)?.formula || "")}" disabled />
        </div>
        <div class="field">
          <span>${viewState.quarter} Actual</span>
          <input value="${h(actual?.value ?? "")}" disabled />
        </div>
        <div class="field">
          <span>Status</span>
          <input value="${h(actual?.status ?? "Pending")}" disabled />
        </div>
      </div>
    </article>
  `;
}

function achievementList(employeeId, mode) {
  const employee = getEmployee(employeeId);
  const employeeGoals = goalsFor(employeeId);
  if (!employeeGoals.length) return `<div class="empty-state">No goals available.</div>`;
  const quarterOpen = isQuarterOpen();
  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Goal</th>
            <th>Planned Target</th>
            <th>Actual</th>
            <th>Status</th>
            <th>Score</th>
          </tr>
        </thead>
        <tbody>
          ${employeeGoals
            .map((goal) => {
              const actual = goal.actuals?.[viewState.quarter] || {};
              const sharedReadonly = goal.sharedGroupId && goal.primaryOwnerId !== employee.id && mode === "employee";
              const inputLocked = sharedReadonly || !quarterOpen;
              const score = scoreGoal(goal);
              return `
                <tr>
                  <td>
                    <strong>${h(goal.title)}</strong>
                    <br><span class="badge">${h(goal.thrustArea)}</span>
                    ${goal.sharedGroupId ? `<span class="badge info">Shared</span>` : ""}
                  </td>
                  <td>${h(goal.target)}<br><span class="badge">${h(uomTypes.find((type) => type.value === goal.uom)?.label || goal.uom)}</span></td>
                  <td>
                    <input class="table-input" type="${goal.uom === "timeline" ? "date" : "text"}" value="${h(actual.value ?? "")}" data-action="actual-change" data-goal-id="${goal.id}" data-field="value" ${inputLocked ? "disabled" : ""} />
                  </td>
                  <td>
                    <select class="table-input" data-action="actual-change" data-goal-id="${goal.id}" data-field="status" ${inputLocked ? "disabled" : ""}>
                      ${statusOptions.map((status) => `<option value="${status}" ${actual.status === status ? "selected" : ""}>${status}</option>`).join("")}
                    </select>
                    ${!quarterOpen ? `<br><span class="badge warn">Window closed</span>` : ""}
                  </td>
                  <td>${score === null ? "Pending" : `${Math.round(score * 100)}%`}</td>
                </tr>
              `;
            })
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

function managerCommentPanel(employeeId) {
  const comment = checkinFor(employeeId);
  return `
    <section class="panel">
      <div class="panel-head">
        <div>
          <h3>Manager Check-in Comment</h3>
          <p>${comment ? `${comment.createdAt} by ${getManager(comment.managerId)?.name || "Manager"}` : "Pending for this quarter."}</p>
        </div>
      </div>
      <div class="panel-body">
        ${comment ? `<div class="audit-item"><strong>${h(comment.quarter)}</strong><span>${h(comment.comment)}</span></div>` : `<div class="empty-state">No comment logged yet.</div>`}
      </div>
    </section>
  `;
}

function teamTable(adminMode = false) {
  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Employee</th>
            <th>Department</th>
            <th>Sheet</th>
            <th>Goals</th>
            <th>Check-in</th>
            <th>Progress</th>
            ${adminMode ? "<th>Admin</th>" : ""}
          </tr>
        </thead>
        <tbody>
          ${teamMembers()
            .map((employee) => {
              const progress = aggregateProgress(employee.id);
              const completion = sheetCompletion(employee.id);
              const checkin = checkinFor(employee.id);
              return `
                <tr class="selectable ${viewState.selectedTeamMember === employee.id ? "active-row" : ""}" data-action="select-team-member" data-employee-id="${employee.id}">
                  <td><strong>${h(employee.name)}</strong><br><span>${h(employee.title)}</span></td>
                  <td>${h(employee.department)}</td>
                  <td><span class="badge ${statusBadge(employee.sheetStatus)}">${h(employee.sheetStatus)}</span></td>
                  <td>${goalsFor(employee.id).length} goals<br>${validateSheet(employee.id).total}% weightage</td>
                  <td><span class="badge ${checkin ? "ok" : "warn"}">${checkin ? "Logged" : "Pending"}</span><br>${completion}% actuals</td>
                  <td>
                    <div class="metric-bar" aria-hidden="true"><span style="width:${Math.min(progress, 120)}%"></span></div>
                    ${progress}%
                  </td>
                  ${adminMode ? `<td>${
                    employee.sheetStatus === "approved" || employee.unlocked
                      ? `<button class="button secondary" type="button" data-action="unlock-sheet" data-employee-id="${employee.id}">${employee.unlocked ? "Relock" : "Unlock"}</button>`
                      : `<button class="button secondary" type="button" disabled>Not locked</button>`
                  }</td>` : ""}
                </tr>
              `;
            })
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

function managerApprovalView(employee) {
  const validation = validateSheet(employee.id);
  return `
    ${pageHead("Approval Queue", `${employee.name} - ${employee.sheetStatus}`, `
      <button class="button secondary" type="button" data-action="back-team">Team</button>
      <button class="button warning" type="button" data-action="return-rework" ${employee.sheetStatus !== "submitted" ? "disabled" : ""}>Return</button>
      <button class="button" type="button" data-action="approve-sheet" ${employee.sheetStatus !== "submitted" || validation.issues.length ? "disabled" : ""}>Approve</button>
    `)}
    ${journeyBanner("L1 Goal Review", validation.issues.length ? "Validation open" : "Ready to approve", "Approved goals lock immediately", validation.issues.length ? "warn" : "ok")}
    ${stats([
      ["Weightage", `${validation.total}%`, validation.total === 100 ? "Balanced" : "Needs adjustment"],
      ["Goal Count", validation.count, "Maximum 8"],
      ["Validation", validation.issues.length ? "Open" : "Clear", validation.issues[0] || "Ready for approval"],
      ["Lock State", sheetLocked(employee) ? "Locked" : "Open", employee.unlocked ? "Admin unlocked" : "Cycle controlled"]
    ])}
    <section class="panel">
      <div class="panel-head">
        <div>
          <h3>Inline Review</h3>
          <p>Manager can adjust targets and weightage while the sheet is submitted.</p>
        </div>
      </div>
      <div class="panel-body">
        ${goalList(employee.id, { mode: "manager-approval", locked: false })}
      </div>
    </section>
    <section class="panel">
      <div class="panel-head">
        <div>
          <h3>Rework Note</h3>
          <p>Visible to the employee when returned.</p>
        </div>
      </div>
      <div class="panel-body">
        <label class="field">
          <span>Comment</span>
          <textarea id="reworkNote">${h(employee.reworkNote || "Please rebalance goal weightage and refine success measures.")}</textarea>
        </label>
      </div>
    </section>
  `;
}

function managerCheckinView(employee) {
  const comment = checkinFor(employee.id);
  return `
    ${pageHead("Manager Check-ins", `${employee.name} - ${quarters.find((q) => q.id === viewState.quarter).label}`, `
      ${quarterToolbar()}
      <button class="button secondary" type="button" data-action="back-team">Team</button>
      <button class="button" type="button" data-action="save-checkin" data-employee-id="${employee.id}">Save Comment</button>
    `)}
    ${journeyBanner("Manager Check-in", comment ? "Comment logged" : "Comment pending", "Next handoff: HR Completion Tracking", comment ? "ok" : "warn")}
    ${stats([
      ["Actuals Captured", `${sheetCompletion(employee.id)}%`, "Employee entered actuals"],
      ["Progress Score", `${aggregateProgress(employee.id)}%`, "Tracking score only"],
      ["Comment", comment ? "Logged" : "Pending", comment?.createdAt || "No check-in yet"],
      ["Sheet", employee.sheetStatus, sheetLocked(employee) ? "Locked" : "Open"]
    ])}
    <section class="panel">
      <div class="panel-head">
        <div>
          <h3>Planned vs Achievement</h3>
          <p>Review goal-level progress before logging the check-in.</p>
        </div>
      </div>
      <div class="panel-body">
        ${achievementList(employee.id, "manager")}
      </div>
    </section>
    <section class="panel">
      <div class="panel-head">
        <div>
          <h3>Structured Comment</h3>
          <p>Captured for quarterly governance.</p>
        </div>
      </div>
      <div class="panel-body">
        <label class="field">
          <span>Comment</span>
          <textarea id="checkinComment">${h(comment?.comment || "")}</textarea>
        </label>
      </div>
    </section>
  `;
}

function managerAlertsView() {
  const managerNotifications = state.notifications.filter((item) => item.recipient === getManager("M2001").name || item.recipientRole === "Manager");
  const managerEscalations = state.escalations.logs.filter((log) => log.owner === getManager("M2001").name || log.level === "Manager");
  return `
    ${pageHead("Manager Alerts", "Email, Teams adaptive cards, and escalation work queue", `
      <button class="button secondary" type="button" data-action="send-reminders">Send Reminders</button>
      <button class="button" type="button" data-action="simulate-teams-card">Send Teams Card</button>
    `)}
    ${stats([
      ["Teams Cards", managerNotifications.filter((item) => item.channel === "Teams").length, "Adaptive card notifications"],
      ["Email Alerts", managerNotifications.filter((item) => item.channel === "Email").length, "Submission and reminder emails"],
      ["Open Escalations", managerEscalations.filter((item) => item.status === "Open").length, "Manager-owned items"],
      ["Deep Links", managerNotifications.length, "Direct links to goal sheets"]
    ])}
    <div class="grid-two">
      <section class="panel">
        <div class="panel-head">
          <div>
            <h3>Notification Inbox</h3>
            <p>Simulated outbound messages for the L1 manager.</p>
          </div>
        </div>
        <div class="panel-body">
          ${notificationList(managerNotifications)}
        </div>
      </section>
      <section class="panel">
        <div class="panel-head">
          <div>
            <h3>Escalation Queue</h3>
            <p>Rule-triggered items needing manager action.</p>
          </div>
        </div>
        <div class="panel-body">
          ${escalationList(managerEscalations)}
        </div>
      </section>
    </div>
  `;
}

function sharedGoalView(owner = "manager") {
  return `
    ${pageHead("Shared Goals", `${owner === "admin" ? "HR/Admin" : "Manager"} can push a departmental KPI to multiple employees`)}
    <div class="grid-two">
      <section class="panel">
        <div class="panel-head">
          <div>
            <h3>New Shared Goal</h3>
            <p>Recipients can adjust only weightage.</p>
          </div>
        </div>
        <div class="panel-body">
          <div class="grid-three">
            <label class="field">
              <span>Thrust Area</span>
              <select id="sharedArea">${thrustAreas.map((area) => `<option value="${h(area)}">${h(area)}</option>`).join("")}</select>
            </label>
            <label class="field">
              <span>UoM</span>
              <select id="sharedUom">${uomTypes.map((type) => `<option value="${type.value}">${h(type.label)}</option>`).join("")}</select>
            </label>
            <label class="field">
              <span>Target</span>
              <input id="sharedTarget" value="95" />
            </label>
          </div>
          <label class="field">
            <span>Goal Title</span>
            <input id="sharedTitle" value="Improve departmental SLA adherence" />
          </label>
          <label class="field">
            <span>Description</span>
            <textarea id="sharedDescription">Shared departmental KPI for the current goal cycle.</textarea>
          </label>
          <label class="field">
            <span>Default Weightage</span>
            <input id="sharedWeightage" type="number" min="10" max="100" value="20" />
          </label>
          <div class="toolbar" style="justify-content:flex-start;">
            ${teamMembers()
              .map(
                (employee) => `
                  <label class="badge">
                    <input type="checkbox" class="recipient-check" value="${employee.id}" ${employee.id === "E1001" || employee.id === "E1003" ? "checked" : ""} />
                    ${h(employee.name)}
                  </label>
                `
              )
              .join("")}
          </div>
          <br>
          <button class="button" type="button" data-action="push-shared-goal">Push Shared Goal</button>
        </div>
      </section>
      <section class="panel">
        <div class="panel-head">
          <div>
            <h3>Linked Goals</h3>
            <p>Primary-owner achievements sync to recipients.</p>
          </div>
        </div>
        <div class="panel-body">
          ${sharedGoalTable()}
        </div>
      </section>
    </div>
  `;
}

function sharedGoalTable() {
  const shared = state.goals.filter((goal) => goal.sharedGroupId);
  if (!shared.length) return `<div class="empty-state">No shared goals yet.</div>`;
  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Group</th>
            <th>Goal</th>
            <th>Employee</th>
            <th>Weightage</th>
            <th>Q1 Actual</th>
          </tr>
        </thead>
        <tbody>
          ${shared
            .map((goal) => {
              const employee = getEmployee(goal.employeeId);
              const actual = goal.actuals?.Q1;
              return `
                <tr>
                  <td>${h(goal.sharedGroupId)}</td>
                  <td>${h(goal.title)}</td>
                  <td>${h(employee?.name || "")}</td>
                  <td>${h(goal.weightage)}%</td>
                  <td>${h(actual?.value ?? "Pending")}</td>
                </tr>
              `;
            })
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

function notificationsView() {
  return `
    ${pageHead("Email & Teams Notifications", "Outbound event log with deep-link support", `
      <button class="button secondary" type="button" data-action="send-reminders">Send Reminders</button>
      <button class="button" type="button" data-action="simulate-teams-card">Send Teams Card</button>
    `)}
    ${stats([
      ["Total Notifications", state.notifications.length, "Email and Teams"],
      ["Delivered", state.notifications.filter((item) => item.status === "Delivered").length, "Sent successfully"],
      ["Queued", state.notifications.filter((item) => item.status === "Queued").length, "Waiting to send"],
      ["Teams Cards", state.notifications.filter((item) => item.channel === "Teams").length, "Adaptive cards"]
    ])}
    <section class="panel">
      <div class="panel-head">
        <div>
          <h3>Notification Log</h3>
          <p>Key events: submission, approval, rework, check-ins, reminders.</p>
        </div>
      </div>
      <div class="panel-body">
        ${notificationList(state.notifications)}
      </div>
    </section>
  `;
}

function escalationView() {
  return `
    ${pageHead("Rule-Based Escalations", "Configurable reminders with employee, manager, and HR escalation chains", `
      <button class="button secondary" type="button" data-action="send-reminders">Send Reminders</button>
      <button class="button" type="button" data-action="run-escalations">Run Rules</button>
    `)}
    ${stats([
      ["Active Rules", state.escalations.rules.filter((rule) => rule.active).length, "Configured conditions"],
      ["Open Logs", state.escalations.logs.filter((log) => log.status === "Open").length, "Visible to HR"],
      ["Resolved Logs", state.escalations.logs.filter((log) => log.status === "Resolved").length, "Closed exceptions"],
      ["Escalation Chain", "3 levels", "Employee -> Manager -> HR"]
    ])}
    <div class="grid-two">
      <section class="panel">
        <div class="panel-head">
          <div>
            <h3>Rules</h3>
            <p>Rule thresholds can be tuned per cycle.</p>
          </div>
        </div>
        <div class="panel-body">
          ${escalationRules()}
        </div>
      </section>
      <section class="panel">
        <div class="panel-head">
          <div>
            <h3>Escalation Log</h3>
            <p>Admin / HR tracking and resolution.</p>
          </div>
        </div>
        <div class="panel-body">
          ${escalationList(state.escalations.logs, true)}
        </div>
      </section>
    </div>
  `;
}

function analyticsView() {
  return `
    ${pageHead("Analytics", "QoQ achievement trends, distribution analysis, heatmaps, and manager effectiveness")}
    ${stats([
      ["Team QoQ Trend", `${lastTrend("team")}%`, "Q4 projected achievement"],
      ["Check-in Completion", `${managerCheckinRate("M2001")}%`, "Rohan Mehta"],
      ["At-Risk Employees", atRiskEmployees().length, "Draft, pending, or low completion"],
      ["Goal Mix", `${state.goals.length} goals`, "By thrust area, UoM, and status"]
    ])}
    <div class="grid-two">
      <section class="panel">
        <div class="panel-head">
          <div>
            <h3>Quarter-on-Quarter Trends</h3>
            <p>Individual, team, and department level achievement.</p>
          </div>
        </div>
        <div class="panel-body">
          ${qoqTrendChart()}
        </div>
      </section>
      <section class="panel">
        <div class="panel-head">
          <div>
            <h3>Completion Heatmap</h3>
            <p>Quarterly actuals and manager comments.</p>
          </div>
        </div>
        <div class="panel-body">
          ${completionHeatmap()}
        </div>
      </section>
    </div>
    <div class="grid-two">
      <section class="panel">
        <div class="panel-head">
          <div>
            <h3>Goal Distribution</h3>
            <p>Breakdown by thrust area, UoM type, and status.</p>
          </div>
        </div>
        <div class="panel-body">
          ${distributionChart()}
          ${uomDistributionChart()}
          ${statusDistributionChart()}
        </div>
      </section>
      <section class="panel">
        <div class="panel-head">
          <div>
            <h3>Manager Effectiveness</h3>
            <p>Comparison of check-in completion rates across L1 managers.</p>
          </div>
        </div>
        <div class="panel-body">
          ${managerEffectivenessTable()}
        </div>
      </section>
    </div>
  `;
}

function adminCycleView() {
  return `
    ${pageHead("Cycle Management", `${state.cycle.name} - lock date ${state.cycle.lockDate}`)}
    <section class="panel">
      <div class="panel-head">
        <div>
          <h3>Quarterly Windows</h3>
          <p>Active window controls goal and achievement capture.</p>
        </div>
      </div>
      <div class="panel-body">
        <div class="timeline">
          ${quarters
            .map(
              (quarter) => `
                <button class="window-card ${state.cycle.activeWindow === quarter.id ? "active" : ""}" type="button" data-action="set-window" data-window="${quarter.id}">
                  <strong>${h(quarter.label)}</strong>
                  <span>${h(quarter.opens)}</span>
                  <span>${h(quarter.action)}</span>
                </button>
              `
            )
            .join("")}
        </div>
      </div>
    </section>
    <section class="panel">
      <div class="panel-head">
        <div>
          <h3>Exception Handling</h3>
          <p>Admin can unlock approved sheets and keep an audit trail.</p>
        </div>
      </div>
      <div class="panel-body">
        ${teamTable(true)}
      </div>
    </section>
  `;
}

function hierarchyView() {
  return `
    ${pageHead("Org Hierarchy", "Employee-manager mapping for approval routing and completion tracking", `
      <button class="button" type="button" data-action="save-hierarchy">Mark Reviewed</button>
    `)}
    ${stats([
      ["Employees", state.employees.length, "Mapped into reporting lines"],
      ["Managers", state.managers.length, "L1 approval owners"],
      ["Departments", new Set(state.employees.map((employee) => employee.department)).size, "Active departments"],
      ["Unmapped Users", state.employees.filter((employee) => !employee.managerId).length, "Need HR attention"]
    ])}
    <div class="grid-two">
      <section class="panel">
        <div class="panel-head">
          <div>
            <h3>Reporting Lines</h3>
            <p>Defines who approves goals and conducts check-ins.</p>
          </div>
        </div>
        <div class="panel-body">
          ${hierarchyTable()}
        </div>
      </section>
      <section class="panel">
        <div class="panel-head">
          <div>
            <h3>Access Boundaries</h3>
            <p>Each role sees only the workflows required for their responsibility.</p>
          </div>
        </div>
        <div class="panel-body">
          <div class="role-map">
            <div class="role-map-row"><strong>Employee</strong><span>Create and edit pre-submission goals; update actuals</span><em>Self only</em></div>
            <div class="role-map-row"><strong>Manager (L1)</strong><span>Approve team goals; add check-in comments</span><em>Direct reports</em></div>
            <div class="role-map-row"><strong>HR / Admin</strong><span>Cycles, hierarchy, unlocks, reports, audit trail</span><em>Organization</em></div>
          </div>
        </div>
      </section>
    </div>
  `;
}

function hierarchyTable() {
  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Employee</th>
            <th>Department</th>
            <th>Manager</th>
            <th>Approval Route</th>
          </tr>
        </thead>
        <tbody>
          ${state.employees
            .map((employee) => {
              const manager = getManager(employee.managerId);
              return `
                <tr>
                  <td><strong>${h(employee.name)}</strong><br>${h(employee.email)}</td>
                  <td>${h(employee.department)}</td>
                  <td>${h(manager?.name || "Unassigned")}</td>
                  <td><span class="badge ${manager ? "ok" : "danger"}">${manager ? "Mapped to L1" : "Needs mapping"}</span></td>
                </tr>
              `;
            })
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

function reportsView() {
  return `
    ${pageHead("Achievement Report", "Exportable planned target vs actual achievement", `
      <button class="button" type="button" data-action="export-csv">Export CSV</button>
    `)}
    <section class="panel">
      <div class="panel-head">
        <div>
          <h3>Report Preview</h3>
          <p>Includes all employees, goals, targets, actuals, and tracking scores.</p>
        </div>
      </div>
      <div class="panel-body">
        ${reportTable()}
      </div>
    </section>
  `;
}

function reportTable() {
  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Employee</th>
            <th>Goal</th>
            <th>UoM</th>
            <th>Target</th>
            <th>${viewState.quarter} Actual</th>
            <th>Status</th>
            <th>Weight</th>
            <th>Score</th>
          </tr>
        </thead>
        <tbody>
          ${state.goals
            .map((goal) => {
              const employee = getEmployee(goal.employeeId);
              const actual = goal.actuals?.[viewState.quarter] || {};
              const score = scoreGoal(goal);
              return `
                <tr>
                  <td>${h(employee?.name || "")}</td>
                  <td>${h(goal.title)}</td>
                  <td>${h(uomTypes.find((type) => type.value === goal.uom)?.label || goal.uom)}</td>
                  <td>${h(goal.target)}</td>
                  <td>${h(actual.value ?? "")}</td>
                  <td>${h(actual.status ?? "Pending")}</td>
                  <td>${h(goal.weightage)}%</td>
                  <td>${score === null ? "Pending" : `${Math.round(score * 100)}%`}</td>
                </tr>
              `;
            })
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

function auditView(title, subtitle) {
  return `
    ${pageHead(title, subtitle)}
    <section class="panel">
      <div class="panel-head">
        <div>
          <h3>Change Log</h3>
          <p>Who changed what and when.</p>
        </div>
      </div>
      <div class="panel-body">
        <div class="audit-list">
          ${state.audits
            .map(
              (audit) => `
                <div class="audit-item">
                  <strong>${h(audit.action)} - ${h(audit.target)}</strong>
                  <span>${h(audit.details)}</span>
                  <span>${h(audit.actor)} - ${h(audit.at)}</span>
                </div>
              `
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

function completionHeatmap() {
  return `
    <div class="heatmap">
      ${teamMembers()
        .map((employee) => {
          const completion = sheetCompletion(employee.id);
          const checkin = checkinFor(employee.id);
          const quality = checkin && completion === 100 ? "good" : completion > 0 ? "mid" : "";
          return `
            <div class="heat-cell ${quality}">
              <strong>${h(employee.name.split(" ")[0])}</strong>
              <span>${completion}% actuals</span>
              <span>${checkin ? "Comment logged" : "Comment pending"}</span>
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

function distributionChart() {
  const counts = thrustAreas.map((area) => {
    const count = state.goals.filter((goal) => goal.thrustArea === area).length;
    return { area, count };
  });
  const max = Math.max(1, ...counts.map((item) => item.count));
  return `
    <div class="chart">
      ${counts
        .map(
          (item) => `
            <div class="chart-row">
              <strong>${h(item.area)}</strong>
              <div class="metric-bar"><span style="width:${Math.round((item.count / max) * 100)}%"></span></div>
              <span>${item.count}</span>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function notificationList(items) {
  if (!items.length) return `<div class="empty-state">No notifications yet.</div>`;
  return `
    <div class="notification-list">
      ${items
        .map(
          (item) => `
            <article class="notification-item">
              <div>
                <strong>${h(item.event)}</strong>
                <span>${h(item.message)}</span>
                <small>${h(item.recipient)} - ${h(item.at)} - ${h(item.deepLink)}</small>
              </div>
              <span class="badge ${item.status === "Delivered" ? "ok" : "warn"}">${h(item.channel)} / ${h(item.status)}</span>
            </article>
          `
        )
        .join("")}
    </div>
  `;
}

function escalationRules() {
  return `
    <div class="rule-list">
      ${state.escalations.rules
        .map(
          (rule) => `
            <article class="rule-item">
              <div>
                <strong>${h(rule.name)}</strong>
                <span>${h(rule.trigger)}</span>
                <small>${h(rule.chain)}</small>
              </div>
              <span class="badge ${rule.active ? "ok" : "warn"}">${rule.days} days</span>
            </article>
          `
        )
        .join("")}
    </div>
  `;
}

function escalationList(items, showActions = false) {
  if (!items.length) return `<div class="empty-state">No escalation logs yet.</div>`;
  return `
    <div class="escalation-list">
      ${items
        .map((log) => {
          const rule = state.escalations.rules.find((item) => item.id === log.ruleId);
          const employee = getEmployee(log.employeeId);
          return `
            <article class="escalation-item">
              <div>
                <strong>${h(rule?.name || log.ruleId)} - ${h(employee?.name || log.employeeId)}</strong>
                <span>${h(log.details)}</span>
                <small>${h(log.owner)} - ${h(log.level)} - ${h(log.triggeredAt)}</small>
              </div>
              <div class="escalation-actions">
                <span class="badge ${log.status === "Resolved" ? "ok" : "danger"}">${h(log.status)}</span>
                ${showActions && log.status !== "Resolved" ? `<button class="button secondary" type="button" data-action="resolve-escalation" data-log-id="${log.id}">Resolve</button>` : ""}
              </div>
            </article>
          `;
        })
        .join("")}
    </div>
  `;
}

function qoqTrendChart() {
  const rows = [
    ["Individual", state.analytics.qoqTrends.individual],
    ["Team", state.analytics.qoqTrends.team],
    ["Department", state.analytics.qoqTrends.department]
  ];
  return `
    <div class="trend-grid">
      ${rows
        .map(
          ([label, values]) => `
            <div class="trend-row">
              <strong>${h(label)}</strong>
              <div class="trend-bars">
                ${values.map((value) => `<span style="height:${value}%"><em>${value}%</em></span>`).join("")}
              </div>
              <small>Q1&nbsp;&nbsp;Q2&nbsp;&nbsp;Q3&nbsp;&nbsp;Q4</small>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function uomDistributionChart() {
  const counts = uomTypes.map((type) => ({
    label: type.label,
    count: state.goals.filter((goal) => goal.uom === type.value).length
  }));
  return compactChart("UoM Type", counts);
}

function statusDistributionChart() {
  const statuses = ["Not Started", "On Track", "Completed", "Pending"];
  const counts = statuses.map((status) => ({
    label: status,
    count: state.goals.filter((goal) => (goal.actuals?.[viewState.quarter]?.status || "Pending") === status).length
  }));
  return compactChart("Progress Status", counts);
}

function compactChart(title, counts) {
  const max = Math.max(1, ...counts.map((item) => item.count));
  return `
    <div class="compact-chart">
      <h4>${h(title)}</h4>
      ${counts
        .map(
          (item) => `
            <div class="chart-row">
              <strong>${h(item.label)}</strong>
              <div class="metric-bar"><span style="width:${Math.round((item.count / max) * 100)}%"></span></div>
              <span>${item.count}</span>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function managerCheckinRate(managerId) {
  const members = state.employees.filter((employee) => employee.managerId === managerId);
  if (!members.length) return 0;
  const done = members.filter((employee) => Boolean(checkinFor(employee.id))).length;
  return Math.round((done / members.length) * 100);
}

function managerEffectivenessTable() {
  const comparison = [
    { name: "Rohan Mehta", team: "Product", rate: managerCheckinRate("M2001"), avg: teamAverageProgress() },
    { name: "Nisha Kapoor", team: "Sales", rate: 88, avg: 79 },
    { name: "Arun Das", team: "Operations", rate: 67, avg: 71 }
  ];
  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Manager</th>
            <th>Team</th>
            <th>Check-ins</th>
            <th>Avg Progress</th>
          </tr>
        </thead>
        <tbody>
          ${comparison
            .map(
              (row) => `
                <tr>
                  <td><strong>${h(row.name)}</strong></td>
                  <td>${h(row.team)}</td>
                  <td><div class="metric-bar"><span style="width:${row.rate}%"></span></div>${row.rate}%</td>
                  <td>${row.avg}%</td>
                </tr>
              `
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

function lastTrend(key) {
  const values = state.analytics.qoqTrends[key] || [];
  return values[values.length - 1] || 0;
}

function atRiskEmployees() {
  return state.employees.filter((employee) => employee.sheetStatus === "draft" || !checkinFor(employee.id) || sheetCompletion(employee.id) < 100);
}

function countStatus(status) {
  return state.employees.filter((employee) => employee.sheetStatus === status).length;
}

function teamAverageProgress() {
  const members = teamMembers();
  if (!members.length) return 0;
  const total = members.reduce((sum, employee) => sum + aggregateProgress(employee.id), 0);
  return Math.round(total / members.length);
}

function toast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  window.clearTimeout(toastEl._timer);
  toastEl._timer = window.setTimeout(() => toastEl.classList.remove("show"), 2600);
}

function addNotification({ channel, event, recipient, recipientRole, message, deepLink, status = "Delivered" }) {
  state.notifications.unshift({
    id: makeId("N"),
    channel,
    event,
    recipient,
    recipientRole,
    message,
    deepLink,
    status,
    at: formatDateTime()
  });
}

function simulateTeamsCard() {
  addNotification({
    channel: "Teams",
    event: "Adaptive card",
    recipient: getManager("M2001").name,
    recipientRole: "Manager",
    message: "A goal workflow card was posted with approve, return, and open-sheet actions.",
    deepLink: "/teams/cards/approval/E1001"
  });
  logAudit("Teams adaptive card sent", getManager("M2001").name, "Deep-linked goal sheet notification generated.");
  saveState();
  render();
  toast("Teams adaptive card queued.");
}

function sendReminders() {
  const pending = state.employees.filter((employee) => employee.sheetStatus === "draft" || !checkinFor(employee.id));
  pending.forEach((employee) => {
    addNotification({
      channel: "Email",
      event: employee.sheetStatus === "draft" ? "Goal submission reminder" : "Check-in reminder",
      recipient: employee.name,
      recipientRole: "Employee",
      message: employee.sheetStatus === "draft" ? "Please submit your goal sheet for manager approval." : `${viewState.quarter} actual achievement capture is pending.`,
      deepLink: employee.sheetStatus === "draft" ? `/sheets/${employee.id}` : `/sheets/${employee.id}/checkins/${viewState.quarter}`,
      status: "Queued"
    });
  });
  logAudit("Reminder batch queued", `${pending.length} employees`, "Email reminders generated for pending workflow items.");
  saveState();
  render();
  toast(`${pending.length} reminder notifications queued.`);
}

function runEscalations() {
  const candidates = [];
  state.employees.forEach((employee) => {
    if (employee.sheetStatus === "draft") {
      candidates.push({
        ruleId: "R1",
        employeeId: employee.id,
        owner: employee.name,
        level: "Employee",
        details: "Goal sheet is still in draft after the submission threshold."
      });
    }
    if (employee.sheetStatus === "submitted") {
      candidates.push({
        ruleId: "R2",
        employeeId: employee.id,
        owner: getManager(employee.managerId)?.name || "Manager",
        level: "Manager",
        details: "Submitted goal sheet is awaiting L1 approval."
      });
    }
    if (!checkinFor(employee.id)) {
      candidates.push({
        ruleId: "R3",
        employeeId: employee.id,
        owner: getManager(employee.managerId)?.name || employee.name,
        level: employee.sheetStatus === "draft" ? "Employee" : "Manager",
        details: `${viewState.quarter} check-in is incomplete in the active window.`
      });
    }
  });

  let created = 0;
  candidates.forEach((candidate) => {
    const exists = state.escalations.logs.some(
      (log) => log.ruleId === candidate.ruleId && log.employeeId === candidate.employeeId && log.status === "Open"
    );
    if (!exists) {
      state.escalations.logs.unshift({
        id: makeId("L"),
        status: "Open",
        triggeredAt: formatDateTime(),
        ...candidate
      });
      created += 1;
    }
  });

  logAudit("Escalation rules evaluated", state.cycle.name, `${created} new escalation logs created.`);
  saveState();
  render();
  toast(`${created} new escalation logs created.`);
}

function resolveEscalation(logId) {
  const log = state.escalations.logs.find((item) => item.id === logId);
  if (!log) return;
  log.status = "Resolved";
  log.resolvedAt = formatDateTime();
  log.resolvedBy = actorName();
  logAudit("Escalation resolved", log.employeeId, log.details);
  saveState();
  render();
  toast("Escalation resolved.");
}

function updateGoal(goalId, field, value) {
  const goal = state.goals.find((item) => item.id === goalId);
  if (!goal) return;
  const employee = getEmployee(goal.employeeId);
  if (viewState.role === "employee" && !employeeCanEditGoals(employee)) {
    toast("This goal sheet is read-only after submission unless HR/Admin unlocks it.");
    render();
    return;
  }
  if (viewState.role === "manager" && !(viewState.managerTab === "approval" && employee.sheetStatus === "submitted")) {
    toast("Managers can edit targets and weightage only during approval.");
    render();
    return;
  }
  if (viewState.role === "manager" && !["target", "weightage"].includes(field)) {
    toast("Managers can edit only target and weightage during approval.");
    render();
    return;
  }
  if (goal.sharedGroupId && goal.primaryOwnerId !== goal.employeeId && field !== "weightage") {
    toast("Shared goal title and target are read-only for recipients.");
    render();
    return;
  }
  const oldValue = goal[field];
  goal[field] = field === "weightage" ? Number(value) : value;
  if (field === "target" && goal.uom === "timeline") {
    goal.deadline = value;
  }
  logAudit("Goal updated", goal.title || goalId, `${field} changed from ${oldValue ?? "blank"} to ${goal[field] ?? "blank"}.`);
  saveState();
  render();
}

function updateActual(goalId, field, value) {
  if (!isQuarterOpen()) {
    toast(`${viewState.quarter} achievement capture is not open.`);
    render();
    return;
  }
  const goal = state.goals.find((item) => item.id === goalId);
  if (!goal) return;
  goal.actuals = goal.actuals || {};
  goal.actuals[viewState.quarter] = {
    value: goal.actuals[viewState.quarter]?.value ?? "",
    status: goal.actuals[viewState.quarter]?.status ?? "On Track",
    updatedBy: actorName(),
    updatedAt: new Date().toISOString().slice(0, 10),
    ...goal.actuals[viewState.quarter],
    [field]: value
  };

  if (goal.sharedGroupId && goal.primaryOwnerId === goal.employeeId) {
    state.goals
      .filter((item) => item.sharedGroupId === goal.sharedGroupId && item.id !== goal.id)
      .forEach((linked) => {
        linked.actuals = linked.actuals || {};
        linked.actuals[viewState.quarter] = { ...goal.actuals[viewState.quarter] };
      });
  }

  logAudit("Achievement updated", goal.title, `${viewState.quarter} ${field} changed.`);
  saveState();
  render();
}

function addGoal() {
  const employee = activeEmployee();
  if (!employeeCanEditGoals(employee)) {
    toast("This goal sheet is read-only after submission unless HR/Admin unlocks it.");
    return;
  }
  if (goalsFor(employee.id).length >= 8) {
    toast("Maximum 8 goals are allowed.");
    return;
  }
  state.goals.push({
    id: makeId("G"),
    employeeId: employee.id,
    thrustArea: thrustAreas[0],
    title: "New goal",
    description: "",
    uom: "numeric-min",
    target: "100",
    deadline: "",
    weightage: 10,
    sharedGroupId: null,
    primaryOwnerId: null,
    actuals: {}
  });
  if (employee.sheetStatus === "rework") employee.sheetStatus = "draft";
  logAudit("Goal added", employee.name, "Employee added a new goal.");
  saveState();
  render();
}

function deleteGoal(goalId) {
  const employee = activeEmployee();
  if (!employeeCanEditGoals(employee)) {
    toast("This goal sheet is read-only after submission unless HR/Admin unlocks it.");
    return;
  }
  const goal = state.goals.find((item) => item.id === goalId);
  state.goals = state.goals.filter((item) => item.id !== goalId);
  logAudit("Goal removed", goal?.title || goalId, "Goal removed before approval.");
  saveState();
  render();
}

function submitGoals() {
  const employee = activeEmployee();
  if (!employeeCanEditGoals(employee)) {
    toast("This goal sheet has already been submitted or locked.");
    return;
  }
  const validation = validateSheet(employee.id);
  if (validation.issues.length) {
    toast(validation.issues[0]);
    return;
  }
  employee.sheetStatus = "submitted";
  employee.reworkNote = "";
  employee.unlocked = false;
  addNotification({
    channel: "Email",
    event: "Goal sheet submitted",
    recipient: getManager(employee.managerId)?.name || "Manager",
    recipientRole: "Manager",
    message: `${employee.name} submitted goals for L1 review.`,
    deepLink: `/sheets/${employee.id}/approval`
  });
  addNotification({
    channel: "Teams",
    event: "Adaptive card",
    recipient: getManager(employee.managerId)?.name || "Manager",
    recipientRole: "Manager",
    message: `Review ${employee.name}'s submitted goal sheet from Teams.`,
    deepLink: `/teams/cards/approval/${employee.id}`
  });
  logAudit("Goal sheet submitted", employee.name, "Employee submitted goals for L1 approval.");
  saveState();
  render();
  toast("Goal sheet submitted.");
}

function approveSheet() {
  const employee = getEmployee(viewState.selectedTeamMember);
  const validation = validateSheet(employee.id);
  if (validation.issues.length) {
    toast(validation.issues[0]);
    return;
  }
  employee.sheetStatus = "approved";
  employee.reworkNote = "";
  employee.unlocked = false;
  addNotification({
    channel: "Email",
    event: "Goal sheet approved",
    recipient: employee.name,
    recipientRole: "Employee",
    message: "Your goals were approved and locked for the cycle.",
    deepLink: `/sheets/${employee.id}`
  });
  logAudit("Goal sheet approved", employee.name, "Goals locked after L1 approval.");
  saveState();
  render();
  toast("Goal sheet approved and locked.");
}

function returnForRework() {
  const employee = getEmployee(viewState.selectedTeamMember);
  const note = document.querySelector("#reworkNote")?.value || "Please rework the submitted goals.";
  employee.sheetStatus = "rework";
  employee.reworkNote = note;
  employee.unlocked = true;
  addNotification({
    channel: "Email",
    event: "Goal sheet returned",
    recipient: employee.name,
    recipientRole: "Employee",
    message: `Manager requested rework: ${note}`,
    deepLink: `/sheets/${employee.id}`
  });
  logAudit("Goal sheet returned", employee.name, note);
  saveState();
  render();
  toast("Returned for rework.");
}

function saveCheckin(employeeId) {
  const commentText = document.querySelector("#checkinComment")?.value.trim();
  if (!commentText) {
    toast("Add a check-in comment before saving.");
    return;
  }
  let comment = checkinFor(employeeId);
  if (!comment) {
    comment = {
      id: makeId("C"),
      employeeId,
      managerId: "M2001",
      quarter: viewState.quarter,
      comment: commentText,
      createdAt: new Date().toISOString().slice(0, 10)
    };
    state.checkins.push(comment);
  } else {
    comment.comment = commentText;
    comment.createdAt = new Date().toISOString().slice(0, 10);
  }
  logAudit("Check-in comment saved", getEmployee(employeeId).name, `${viewState.quarter} manager comment logged.`);
  addNotification({
    channel: "Teams",
    event: "Check-in completed",
    recipient: getEmployee(employeeId).name,
    recipientRole: "Employee",
    message: `${viewState.quarter} manager check-in comment was saved.`,
    deepLink: `/sheets/${employeeId}/checkins/${viewState.quarter}`
  });
  saveState();
  render();
  toast("Check-in saved.");
}

function pushSharedGoal() {
  const recipients = [...document.querySelectorAll(".recipient-check:checked")].map((item) => item.value);
  if (!recipients.length) {
    toast("Choose at least one recipient.");
    return;
  }
  const groupId = makeId("SG");
  const primaryOwnerId = recipients[0];
  recipients.forEach((employeeId) => {
    state.goals.push({
      id: makeId("G"),
      employeeId,
      thrustArea: document.querySelector("#sharedArea").value,
      title: document.querySelector("#sharedTitle").value,
      description: document.querySelector("#sharedDescription").value,
      uom: document.querySelector("#sharedUom").value,
      target: document.querySelector("#sharedTarget").value,
      deadline: "",
      weightage: Number(document.querySelector("#sharedWeightage").value || 10),
      sharedGroupId: groupId,
      primaryOwnerId,
      actuals: {}
    });
  });
  logAudit("Shared goal pushed", `${recipients.length} recipients`, document.querySelector("#sharedTitle").value);
  recipients.forEach((employeeId) => {
    const employee = getEmployee(employeeId);
    addNotification({
      channel: "Email",
      event: "Shared goal assigned",
      recipient: employee?.name || employeeId,
      recipientRole: "Employee",
      message: "A departmental KPI was added to your goal sheet.",
      deepLink: `/sheets/${employeeId}`
    });
  });
  saveState();
  render();
  toast("Shared goal pushed.");
}

function unlockSheet(employeeId) {
  const employee = getEmployee(employeeId);
  if (!employee.unlocked && employee.sheetStatus !== "approved") {
    toast("Only approved locked sheets need HR/Admin unlock.");
    return;
  }
  employee.unlocked = !employee.unlocked;
  logAudit(employee.unlocked ? "Goal sheet unlocked" : "Goal sheet relocked", employee.name, "Admin exception handling updated.");
  saveState();
  render();
}

function requestUnlock() {
  const employee = activeEmployee();
  addNotification({
    channel: "Email",
    event: "Unlock request",
    recipient: state.admins[0].name,
    recipientRole: "Admin / HR",
    message: `${employee.name} requested an admin unlock for approved goals.`,
    deepLink: `/admin/exceptions/${employee.id}`
  });
  logAudit("Unlock requested", employee.name, "Employee requested admin intervention for locked goals.");
  saveState();
  render();
  toast("Unlock request logged for Admin.");
}

function setWindow(windowId) {
  state.cycle.activeWindow = windowId;
  if (windowId !== "goal") viewState.quarter = windowId;
  logAudit("Cycle window changed", state.cycle.name, `Active window set to ${windowId}.`);
  saveState();
  render();
}

function saveHierarchyReview() {
  logAudit("Org hierarchy reviewed", state.cycle.name, "HR confirmed employee-manager mappings for approval routing.");
  saveState();
  render();
  toast("Hierarchy review logged.");
}

function exportCsv() {
  const rows = [
    ["Employee", "Department", "Goal", "Thrust Area", "UoM", "Target", `${viewState.quarter} Actual`, "Status", "Weightage", "Score"]
  ];
  state.goals.forEach((goal) => {
    const employee = getEmployee(goal.employeeId);
    const actual = goal.actuals?.[viewState.quarter] || {};
    const score = scoreGoal(goal);
    rows.push([
      employee?.name || "",
      employee?.department || "",
      goal.title,
      goal.thrustArea,
      uomTypes.find((type) => type.value === goal.uom)?.label || goal.uom,
      goal.target,
      actual.value || "",
      actual.status || "Pending",
      `${goal.weightage}%`,
      score === null ? "Pending" : `${Math.round(score * 100)}%`
    ]);
  });
  const csv = rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `atomquest-achievement-report-${viewState.quarter}.csv`;
  link.click();
  URL.revokeObjectURL(url);
  logAudit("Achievement report exported", viewState.quarter, "CSV report generated.");
  saveState();
  render();
  toast("CSV export generated.");
}

document.addEventListener("change", (event) => {
  const action = event.target.dataset.action;
  if (action === "quarter-change") {
    viewState.quarter = event.target.value;
    render();
  }
  if (action === "goal-change") {
    updateGoal(event.target.dataset.goalId, event.target.dataset.field, event.target.value);
  }
  if (action === "actual-change") {
    updateActual(event.target.dataset.goalId, event.target.dataset.field, event.target.value);
  }
});

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;

  if (action === "tab") {
    viewState[`${viewState.role}Tab`] = target.dataset.tab;
    render();
  }
  if (action === "enter-portal") {
    viewState.landingVisible = false;
    render();
  }
  if (action === "show-landing") {
    viewState.landingVisible = true;
    render();
  }
  if (action === "landing-role") {
    setRole(target.dataset.role, { enterPortal: true });
  }
  if (action === "start-demo") {
    setRole("employee", { enterPortal: true, tab: "goals" });
  }
  if (action === "switch-role") {
    setRole(target.dataset.role);
  }
  if (action === "flow-step") {
    setRole(target.dataset.role, { tab: target.dataset.tab });
  }
  if (action === "add-goal") addGoal();
  if (action === "delete-goal") deleteGoal(target.dataset.goalId);
  if (action === "submit-goals") submitGoals();
  if (action === "request-unlock") requestUnlock();
  if (action === "simulate-teams-card") simulateTeamsCard();
  if (action === "send-reminders") sendReminders();
  if (action === "run-escalations") runEscalations();
  if (action === "resolve-escalation") resolveEscalation(target.dataset.logId);
  if (action === "save-hierarchy") saveHierarchyReview();
  if (action === "select-team-member") {
    viewState.selectedTeamMember = target.dataset.employeeId;
    if (viewState.role === "manager") viewState.managerTab = "approval";
    render();
  }
  if (action === "back-team") {
    viewState.managerTab = "team";
    render();
  }
  if (action === "approve-sheet") approveSheet();
  if (action === "return-rework") returnForRework();
  if (action === "save-checkin") saveCheckin(target.dataset.employeeId);
  if (action === "push-shared-goal") pushSharedGoal();
  if (action === "unlock-sheet") unlockSheet(target.dataset.employeeId);
  if (action === "set-window") setWindow(target.dataset.window);
  if (action === "export-csv") exportCsv();
});

personaSelect.addEventListener("change", (event) => {
  setRole(event.target.value);
});

document.querySelector("#resetDemo").addEventListener("click", resetState);

saveState();
render();
