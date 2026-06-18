const statuses = ["Added", "To-do", "In Progress", "Waiting on Someone", "Needs Update", "Completed"];
const priorities = ["Low", "Normal", "High", "Urgent"];
const people = [
  "Chase Ortiz",
  "Amy Figueroa",
  "Amy Livelsberger",
  "Kelsi Rodriguez",
  "Jordan",
  "Kate",
  "Francisco",
  "Cole",
  "ABTS Accounting",
  "Ralph"
];

const companies = [
  { name: "VOS", color: "#7dff14", icon: "V", logo: "assets/company-logos/vos.png" },
  { name: "Premium Transport Group", color: "#7dff14", icon: "PT", logo: "assets/company-logos/ptg.png" },
  { name: "Premium Finish", color: "#7dff14", icon: "PF", logo: "assets/company-logos/premium-finish.png" },
  { name: "Premium PDR", color: "#7dff14", icon: "PD", logo: "assets/company-logos/pdr.png" },
  { name: "Premium Property of Lancaster", color: "#2f8a4c", icon: "PL" },
  {
    name: "Apex Property Specialists",
    shortName: "Apex",
    color: "#0f8f7a",
    icon: "⌂",
    logo: "assets/company-logos/apex.jpg",
    description:
      "Lancaster County real estate firm focused on renovation, real estate, and cash offers."
  }
];

const integrations = [
  {
    name: "Gmail",
    state: "Phase 1 ready",
    copy: "Important email intake, ad filtering, email-to-task creation, suggested tasks, response drafting, and linked email context."
  },
  {
    name: "Google Calendar",
    state: "Phase 1 ready",
    copy: "Daily brief events, meeting prep tasks, follow-up tasks, event summaries, and linked calendar records."
  },
  {
    name: "Google Drive",
    state: "Phase 1 ready",
    copy: "Drive file attachments, company document organization, SOP search, and task-level document context."
  },
  {
    name: "AI Copilot",
    state: "Phase 1 ready",
    copy: "Executive assistant support, COO-style focus recommendations, summaries, reminders, and suggested next actions."
  }
];

const storageKey = "command-center-phase-1";
const sidebarOrderKey = "command-center-sidebar-order";
let tasks = ensureDefaultTasks(loadTasks());
let activeCompany = "All";
let activePriority = "All";
let activeView = "dashboard";
let draggedTaskId = null;
let suppressSidebarClick = false;
let sidebarPointerDrag = null;

const els = {
  todayLabel: document.getElementById("todayLabel"),
  viewTitle: document.getElementById("viewTitle"),
  companyFilters: document.getElementById("companyFilters"),
  searchInput: document.getElementById("searchInput"),
  taskBoard: document.getElementById("taskBoard"),
  companySnapshots: document.getElementById("companySnapshots"),
  dailyBrief: document.getElementById("dailyBrief"),
  focusList: document.getElementById("focusList"),
  peopleGrid: document.getElementById("peopleGrid"),
  timelineViewContent: document.getElementById("timelineViewContent"),
  integrationGrid: document.getElementById("integrationGrid"),
  actionNotice: document.getElementById("actionNotice"),
  assistantPanel: document.getElementById("assistantPanel"),
  assistantToggle: document.getElementById("assistantToggle"),
  assistantClose: document.getElementById("assistantClose"),
  assistantMessages: document.getElementById("assistantMessages"),
  assistantForm: document.getElementById("assistantForm"),
  assistantInput: document.getElementById("assistantInput"),
  dialog: document.getElementById("taskDialog"),
  form: document.getElementById("taskForm"),
  dialogTitle: document.getElementById("dialogTitle"),
  deleteTask: document.getElementById("deleteTask"),
  inputs: {
    id: document.getElementById("taskId"),
    title: document.getElementById("taskTitle"),
    notes: document.getElementById("taskNotes"),
    company: document.getElementById("taskCompany"),
    status: document.getElementById("taskStatus"),
    priority: document.getElementById("taskPriority"),
    dueDate: document.getElementById("taskDueDate"),
    person: document.getElementById("taskPerson"),
    source: document.getElementById("taskSource"),
    summary: document.getElementById("taskSummary"),
    email: document.getElementById("taskEmail"),
    calendar: document.getElementById("taskCalendar"),
    drive: document.getElementById("taskDrive"),
    attachment: document.getElementById("taskAttachment")
  },
  counts: {
    open: document.getElementById("openCount"),
    urgent: document.getElementById("urgentCount"),
    waiting: document.getElementById("waitingCount"),
    today: document.getElementById("todayCount"),
    overdue: document.getElementById("overdueCount")
  }
};

function loadTasks() {
  const saved = localStorage.getItem(storageKey);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      localStorage.removeItem(storageKey);
    }
  }

  const today = dateToInput(new Date());
  const yesterday = dateToInput(addDays(new Date(), -1));
  const tomorrow = dateToInput(addDays(new Date(), 1));

  return [
    {
      id: crypto.randomUUID(),
      title: "Review transport title follow-up",
      notes: "Confirm whether the missing title item has been resolved and decide the next owner.",
      status: "To-do",
      company: "Premium Transport Group",
      priority: "Urgent",
      dueDate: today,
      person: "Chase Ortiz",
      source: "Gmail",
      createdDate: yesterday,
      updatedDate: today,
      completedDate: "",
      summary: "Urgent title-related transport follow-up tied to Chase.",
      attachments: [],
      linkedEmail: "https://mail.google.com/",
      linkedCalendar: "",
      linkedDrive: ""
    },
    {
      id: crypto.randomUUID(),
      title: "Send Premium Finish update",
      notes: "Package yesterday's completed work and send a concise update.",
      status: "In Progress",
      company: "Premium Finish",
      priority: "High",
      dueDate: today,
      person: "Amy Figueroa",
      source: "Manual",
      createdDate: yesterday,
      updatedDate: today,
      completedDate: "",
      summary: "High-priority customer-facing update for Premium Finish.",
      attachments: [],
      linkedEmail: "",
      linkedCalendar: "",
      linkedDrive: ""
    },
    {
      id: crypto.randomUUID(),
      title: "Wait for ABTS monthly accounting packet",
      notes: "Need the updated packet before closing out the monthly admin review.",
      status: "Waiting on Someone",
      company: "VOS",
      priority: "Normal",
      dueDate: tomorrow,
      person: "ABTS Accounting",
      source: "Gmail",
      createdDate: yesterday,
      updatedDate: yesterday,
      completedDate: "",
      summary: "Accounting packet is blocked until ABTS responds.",
      attachments: [],
      linkedEmail: "https://mail.google.com/",
      linkedCalendar: "",
      linkedDrive: ""
    },
    {
      id: crypto.randomUUID(),
      title: "Prepare property vendor call notes",
      notes: "Collect the open questions and property priorities before the next vendor call.",
      status: "Added",
      company: "Premium Property of Lancaster",
      priority: "Normal",
      dueDate: "",
      person: "Ralph",
      source: "Calendar",
      createdDate: today,
      updatedDate: today,
      completedDate: "",
      summary: "Calendar-created prep task for the property vendor conversation.",
      attachments: [],
      linkedEmail: "",
      linkedCalendar: "https://calendar.google.com/",
      linkedDrive: ""
    },
    {
      id: crypto.randomUUID(),
      title: "Update PDR SOP folder",
      notes: "Move current SOP notes into the company Drive folder and link them to active tasks.",
      status: "Needs Update",
      company: "Premium PDR",
      priority: "High",
      dueDate: yesterday,
      person: "Cole",
      source: "Drive",
      createdDate: yesterday,
      updatedDate: yesterday,
      completedDate: "",
      summary: "Drive organization is overdue and needs an SOP refresh.",
      attachments: ["SOP folder"],
      linkedEmail: "",
      linkedCalendar: "",
      linkedDrive: "https://drive.google.com/"
    },
    {
      id: crypto.randomUUID(),
      title: "Review Apex renovation project updates",
      notes: "Check Trinity Roots GC renovation timeline, open items, and next owner before the daily follow-up list.",
      status: "To-do",
      company: "Apex Property Specialists",
      priority: "High",
      dueDate: tomorrow,
      person: "Ralph",
      source: "Manual",
      createdDate: today,
      updatedDate: today,
      completedDate: "",
      summary: "Apex renovation follow-up across Trinity Roots GC timeline and open project updates.",
      attachments: [],
      linkedEmail: "",
      linkedCalendar: "",
      linkedDrive: ""
    },
    {
      id: crypto.randomUUID(),
      title: "Follow up on cash offer lead",
      notes: "Confirm seller status, property condition, and whether a cash offer or listing path is the next move.",
      status: "Added",
      company: "Apex Property Specialists",
      priority: "Normal",
      dueDate: today,
      person: "",
      source: "Gmail",
      createdDate: today,
      updatedDate: today,
      completedDate: "",
      summary: "Apex cash offer lead needs next-step review.",
      attachments: [],
      linkedEmail: "https://mail.google.com/",
      linkedCalendar: "",
      linkedDrive: ""
    },
    {
      id: crypto.randomUUID(),
      title: "Confirm yesterday's funding note",
      notes: "Funding note was reviewed and logged for follow-up.",
      status: "Completed",
      company: "Premium Transport Group",
      priority: "Normal",
      dueDate: yesterday,
      person: "Jordan",
      source: "Gmail",
      createdDate: yesterday,
      updatedDate: yesterday,
      completedDate: yesterday,
      summary: "Funding note was completed yesterday.",
      attachments: [],
      linkedEmail: "https://mail.google.com/",
      linkedCalendar: "",
      linkedDrive: ""
    }
  ];
}

function ensureDefaultTasks(existingTasks) {
  if (existingTasks.some((task) => task.company === "Apex Property Specialists")) return existingTasks;

  const today = dateToInput(new Date());
  const tomorrow = dateToInput(addDays(new Date(), 1));
  const apexTasks = [
    {
      id: crypto.randomUUID(),
      title: "Review Apex renovation project updates",
      notes: "Check Trinity Roots GC renovation timeline, open items, and next owner before the daily follow-up list.",
      status: "To-do",
      company: "Apex Property Specialists",
      priority: "High",
      dueDate: tomorrow,
      person: "Ralph",
      source: "Manual",
      createdDate: today,
      updatedDate: today,
      completedDate: "",
      summary: "Apex renovation follow-up across Trinity Roots GC timeline and open project updates.",
      attachments: [],
      linkedEmail: "",
      linkedCalendar: "",
      linkedDrive: ""
    },
    {
      id: crypto.randomUUID(),
      title: "Follow up on cash offer lead",
      notes: "Confirm seller status, property condition, and whether a cash offer or listing path is the next move.",
      status: "Added",
      company: "Apex Property Specialists",
      priority: "Normal",
      dueDate: today,
      person: "",
      source: "Gmail",
      createdDate: today,
      updatedDate: today,
      completedDate: "",
      summary: "Apex cash offer lead needs next-step review.",
      attachments: [],
      linkedEmail: "https://mail.google.com/",
      linkedCalendar: "",
      linkedDrive: ""
    }
  ];

  const mergedTasks = [...apexTasks, ...existingTasks];
  localStorage.setItem(storageKey, JSON.stringify(mergedTasks));
  return mergedTasks;
}

function saveTasks() {
  localStorage.setItem(storageKey, JSON.stringify(tasks));
}

function init() {
  els.todayLabel.textContent = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric"
  }).format(new Date());

  hydrateSelect(els.inputs.company, companies.map((company) => company.name));
  hydrateSelect(els.inputs.status, statuses);
  hydrateSelect(els.inputs.priority, priorities);
  hydrateSelect(document.getElementById("peopleOptions"), people, "option");

  renderCompanyFilters();
  renderIntegrations();
  bindEvents();
  initSortableSidebar();
  render();
}

function hydrateSelect(element, values, tagName = "option") {
  element.innerHTML = values.map((value) => `<${tagName} value="${escapeHtml(value)}">${escapeHtml(value)}</${tagName}>`).join("");
}

function bindEvents() {
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.addEventListener("click", () => {
      if (suppressSidebarClick) return;
      setActiveNav(button);
      setView(button.dataset.view, { preserveNav: true });
      if (button.dataset.view === "dashboard") applyBoardFilter("All");
    });
  });

  document.querySelectorAll("[data-priority-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      activePriority = button.dataset.priorityFilter;
      document.querySelectorAll("[data-priority-filter]").forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      render();
    });
  });

  document.getElementById("quickAddTop").addEventListener("click", () => openTaskDialog());
  document.getElementById("quickAddFloating").addEventListener("click", () => openTaskDialog());
  document.getElementById("closeDialog").addEventListener("click", closeDialog);
  document.getElementById("cancelTask").addEventListener("click", closeDialog);
  els.searchInput.addEventListener("input", render);
  els.form.addEventListener("submit", saveTaskFromForm);
  els.deleteTask.addEventListener("click", deleteActiveTask);
  document.addEventListener("click", handleTaskLinkClick);
  document.addEventListener("click", handleSnapshotClick);
  document.addEventListener("keydown", handleSnapshotKeydown);
  els.assistantToggle.addEventListener("click", openAssistant);
  els.assistantClose.addEventListener("click", closeAssistant);
  els.assistantForm.addEventListener("submit", handleAssistantSubmit);
  document.querySelectorAll("[data-assistant-prompt]").forEach((button) => {
    button.addEventListener("click", () => {
      openAssistant();
      els.assistantInput.value = button.dataset.assistantPrompt;
      handleAssistantPrompt(button.dataset.assistantPrompt);
    });
  });

  document.querySelectorAll(".page-tab").forEach((button) => {
    button.addEventListener("click", () => {
      setActivePageTab(button);
      if (button.dataset.openTask) {
        openTaskDialog();
        return;
      }
      if (button.dataset.tabView) setView(button.dataset.tabView);
      if (button.dataset.boardFilter) applyBoardFilter(button.dataset.boardFilter);
      if (button.dataset.notice) showNotice(button.dataset.notice);
    });
  });

  document.querySelectorAll("[data-board-filter]").forEach((button) => {
    if (button.classList.contains("page-tab")) return;
    button.addEventListener("click", () => {
      if (suppressSidebarClick) return;
      setView("dashboard");
      applyBoardFilter(button.dataset.boardFilter);
      showNotice("");
    });
  });

  document.querySelectorAll("[data-search-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      if (suppressSidebarClick) return;
      setView("dashboard");
      activePriority = "All";
      els.searchInput.value = button.dataset.searchFilter;
      syncPriorityButtons();
      render();
      showNotice(`Showing tasks matching "${button.dataset.searchFilter}".`);
    });
  });

  document.querySelectorAll("[data-notice]").forEach((button) => {
    button.addEventListener("click", () => {
      if (suppressSidebarClick) return;
      showNotice(button.dataset.notice);
    });
  });
}

function setView(view, options = {}) {
  activeView = view;
  if (!options.preserveNav) {
    const defaultNav =
      view === "dashboard"
        ? document.querySelector('.nav-item[data-view="dashboard"][data-nav-default="true"]')
        : document.querySelector(`.nav-item[data-view="${view}"]`);
    if (defaultNav) setActiveNav(defaultNav);
  }
  document.querySelectorAll(".view").forEach((section) => section.classList.remove("is-visible"));
  document.getElementById(`${view}View`).classList.add("is-visible");
  els.viewTitle.textContent =
    view === "brief"
      ? "Daily Brief"
      : view === "people"
        ? "People"
        : view === "timeline"
          ? "Timeline"
          : view === "integrations"
            ? "Google Hub"
            : "Command Center";
  render();
}

function setActiveNav(activeButton) {
  document.querySelectorAll(".nav-item").forEach((button) => button.classList.remove("is-active"));
  activeButton.classList.add("is-active");
}

function setActivePageTab(activeButton) {
  if (!activeButton) return;
  document.querySelectorAll(".page-tab").forEach((button) => button.classList.remove("is-active"));
  activeButton.classList.add("is-active");
}

function applyBoardFilter(filter) {
  activePriority = filter;
  if (filter !== "Waiting") els.searchInput.value = "";
  syncPriorityButtons();
  render();
}

function syncPriorityButtons() {
  document.querySelectorAll("[data-priority-filter]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.priorityFilter === activePriority);
  });
}

function showNotice(message) {
  if (!els.actionNotice) return;
  els.actionNotice.textContent = message || "";
  els.actionNotice.classList.toggle("is-visible", Boolean(message));
}

function renderCompanyFilters() {
  const allButton = companyFilterButton({ name: "All", color: "#202124", icon: "A" });
  const companyButtons = [allButton, ...companies.map(companyFilterButton)];
  els.companyFilters.innerHTML = sortHtmlBySavedOrder("companies", companyButtons).join("");
  els.companyFilters.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      if (suppressSidebarClick) return;
      activeCompany = button.dataset.company;
      activePriority = "All";
      els.searchInput.value = "";
      syncPriorityButtons();
      els.companyFilters.querySelectorAll("button").forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      setView("dashboard");
      setActivePageTab(document.querySelector('.page-tab[data-tab-view="dashboard"][data-board-filter="All"]'));
      showNotice(activeCompany === "All" ? "" : `Showing ${button.textContent.trim()} tasks.`);
      render();
    });
  });
  const activeButton = els.companyFilters.querySelector(`[data-company="${CSS.escape(activeCompany)}"]`) || els.companyFilters.querySelector("button");
  activeButton.classList.add("is-active");
}

function companyFilterButton(company) {
  const labelMap = {
    All: "All companies",
    "Premium Transport Group": "PTG",
    "Premium Property of Lancaster": "PPL",
    "Apex Property Specialists": "Apex"
  };
  const label = company.shortName || labelMap[company.name] || company.name;
  const logo = renderCompanyMark(company);
  return `
    <button class="company-filter-button" type="button" data-company="${escapeHtml(company.name)}" data-sort-key="${escapeHtml(company.name)}">
      ${logo}
      <span>${escapeHtml(label)}</span>
    </button>
  `;
}

function initSortableSidebar() {
  restoreSidebarOrder();
  document.querySelectorAll("[data-sortable-list]").forEach((list) => {
    list.querySelectorAll("button[data-sort-key]").forEach((button) => {
      button.draggable = false;
      button.setAttribute("aria-grabbed", "false");
    });

    list.addEventListener("pointerdown", (event) => {
      const item = event.target.closest("button[data-sort-key]");
      if (!item || !list.contains(item)) return;
      sidebarPointerDrag = {
        list,
        item,
        startY: event.clientY,
        moved: false
      };
      item.setPointerCapture?.(event.pointerId);
    });
  });

  document.addEventListener("pointermove", handleSidebarPointerMove);
  document.addEventListener("pointerup", handleSidebarPointerEnd);
  document.addEventListener("pointercancel", handleSidebarPointerEnd);
}

function handleSidebarPointerMove(event) {
  if (!sidebarPointerDrag) return;
  const { list, item, startY } = sidebarPointerDrag;
  const distance = Math.abs(event.clientY - startY);
  if (!sidebarPointerDrag.moved && distance < 6) return;

  event.preventDefault();
  sidebarPointerDrag.moved = true;
  item.classList.add("is-dragging");
  item.setAttribute("aria-grabbed", "true");

  const afterElement = getDragAfterElement(list, event.clientY);
  if (afterElement) {
    list.insertBefore(item, afterElement);
  } else {
    list.appendChild(item);
  }
}

function handleSidebarPointerEnd() {
  if (!sidebarPointerDrag) return;
  const { list, item, moved } = sidebarPointerDrag;
  item.classList.remove("is-dragging");
  item.setAttribute("aria-grabbed", "false");

  if (moved) {
    saveSidebarOrder(list);
    suppressSidebarClick = true;
    window.setTimeout(() => {
      suppressSidebarClick = false;
    }, 0);
  }

  sidebarPointerDrag = null;
}

function restoreSidebarOrder() {
  document.querySelectorAll("[data-sortable-list]").forEach((list) => {
    const order = getSavedSidebarOrder(list.dataset.sortableList);
    if (!order.length) return;
    const items = [...list.querySelectorAll("button[data-sort-key]")];
    const itemMap = new Map(items.map((item) => [item.dataset.sortKey, item]));
    order.forEach((key) => {
      const item = itemMap.get(key);
      if (item) list.appendChild(item);
    });
  });
}

function saveSidebarOrder(list) {
  const orders = getSidebarOrders();
  orders[list.dataset.sortableList] = [...list.querySelectorAll("button[data-sort-key]")].map((button) => button.dataset.sortKey);
  localStorage.setItem(sidebarOrderKey, JSON.stringify(orders));
}

function sortHtmlBySavedOrder(listName, htmlItems) {
  const order = getSavedSidebarOrder(listName);
  if (!order.length) return htmlItems;
  return [...htmlItems].sort((a, b) => {
    const aKey = getSortKeyFromHtml(a);
    const bKey = getSortKeyFromHtml(b);
    const aIndex = order.indexOf(aKey);
    const bIndex = order.indexOf(bKey);
    return (aIndex === -1 ? 999 : aIndex) - (bIndex === -1 ? 999 : bIndex);
  });
}

function getSortKeyFromHtml(html) {
  const match = html.match(/data-sort-key="([^"]+)"/);
  return match ? match[1].replaceAll("&amp;", "&") : "";
}

function getSavedSidebarOrder(listName) {
  return getSidebarOrders()[listName] || [];
}

function getSidebarOrders() {
  try {
    return JSON.parse(localStorage.getItem(sidebarOrderKey) || "{}");
  } catch {
    localStorage.removeItem(sidebarOrderKey);
    return {};
  }
}

function getDragAfterElement(list, y) {
  const draggableElements = [...list.querySelectorAll("button[data-sort-key]:not(.is-dragging)")];
  return draggableElements.reduce(
    (closest, child) => {
      const box = child.getBoundingClientRect();
      const offset = y - box.top - box.height / 2;
      if (offset < 0 && offset > closest.offset) return { offset, element: child };
      return closest;
    },
    { offset: Number.NEGATIVE_INFINITY, element: null }
  ).element;
}

function renderCompanyMark(company) {
  return company.logo
    ? `<img class="company-logo" src="${escapeHtml(company.logo)}" alt="" loading="lazy" />`
    : `<span class="company-dot" style="background:${company.color}">${escapeHtml(company.icon)}</span>`;
}

function render() {
  renderCounts();
  renderBoard();
  renderSnapshots();
  renderDailyBrief();
  renderPeople();
  renderTimeline();
}

function getVisibleTasks() {
  const term = els.searchInput.value.trim().toLowerCase();
  return tasks.filter((task) => {
    const matchesCompany = activeCompany === "All" || task.company === activeCompany;
    const matchesPriority =
      activePriority === "All" ||
      task.priority === activePriority ||
      (activePriority === "Waiting" && task.status === "Waiting on Someone");
    const haystack = [
      task.title,
      task.notes,
      task.company,
      task.priority,
      task.status,
      task.person,
      task.source,
      task.summary
    ]
      .join(" ")
      .toLowerCase();
    return matchesCompany && matchesPriority && (!term || haystack.includes(term));
  });
}

function renderCounts() {
  const scoped = activeCompany === "All" ? tasks : tasks.filter((task) => task.company === activeCompany);
  els.counts.open.textContent = scoped.filter((task) => task.status !== "Completed").length;
  els.counts.urgent.textContent = scoped.filter((task) => task.priority === "Urgent" && task.status !== "Completed").length;
  els.counts.waiting.textContent = scoped.filter((task) => task.status === "Waiting on Someone").length;
  els.counts.today.textContent = scoped.filter((task) => task.dueDate === dateToInput(new Date()) && task.status !== "Completed").length;
  els.counts.overdue.textContent = scoped.filter(isOverdue).length;
}

function renderBoard() {
  const visible = getVisibleTasks();
  els.taskBoard.innerHTML = statuses
    .map((status) => {
      const statusTasks = visible.filter((task) => task.status === status);
      return `
        <article class="column" data-status="${escapeHtml(status)}">
          <header class="column-header">
            <h4>${escapeHtml(status)}</h4>
            <span class="count-pill">${statusTasks.length}</span>
          </header>
          <div class="task-list" data-status="${escapeHtml(status)}">
            ${statusTasks.length ? statusTasks.map(renderTaskCard).join("") : `<div class="empty-state">No tasks here</div>`}
            <button class="new-task-row" type="button" data-new-status="${escapeHtml(status)}">+ New task</button>
          </div>
        </article>
      `;
    })
    .join("");

  els.taskBoard.querySelectorAll(".task-card").forEach((card) => {
    card.addEventListener("dragstart", () => {
      draggedTaskId = card.dataset.id;
      card.classList.add("dragging");
    });
    card.addEventListener("dragend", () => {
      draggedTaskId = null;
      card.classList.remove("dragging");
    });
  });

  els.taskBoard.querySelectorAll(".task-open").forEach((button) => {
    button.addEventListener("click", () => openTaskDialog(button.dataset.id));
  });

  els.taskBoard.querySelectorAll(".new-task-row").forEach((button) => {
    button.addEventListener("click", () => {
      openTaskDialog();
      els.inputs.status.value = button.dataset.newStatus;
    });
  });

  els.taskBoard.querySelectorAll(".task-list").forEach((list) => {
    list.addEventListener("dragover", (event) => {
      event.preventDefault();
      list.classList.add("drop-active");
    });
    list.addEventListener("dragleave", () => list.classList.remove("drop-active"));
    list.addEventListener("drop", () => {
      list.classList.remove("drop-active");
      if (!draggedTaskId) return;
      updateTaskStatus(draggedTaskId, list.dataset.status);
    });
  });
}

function renderTaskCard(task) {
  const company = companies.find((item) => item.name === task.company) || companies[0];
  const dueLabel = task.dueDate ? formatShortDate(task.dueDate) : "No due date";
  const priorityClass = task.priority === "Urgent" ? "priority-urgent" : task.priority === "High" ? "priority-high" : "";
  return `
    <article class="task-card ${task.priority === "Urgent" ? "is-urgent" : ""}" draggable="true" data-id="${task.id}" style="border-left-color:${company.color}">
      <div class="task-title-row">
        <h5 class="task-title">${escapeHtml(task.title)}</h5>
        <button class="task-open" type="button" data-id="${task.id}" aria-label="Edit ${escapeHtml(task.title)}">...</button>
      </div>
      <p class="task-notes">${escapeHtml(task.notes || task.summary || "No notes yet")}</p>
      <div class="task-tags">
        <span class="tag" style="background:${company.color}1f;color:${company.color}">${escapeHtml(task.company)}</span>
        <span class="tag ${priorityClass}">${escapeHtml(task.priority)}</span>
        <span class="tag">${escapeHtml(dueLabel)}</span>
        ${task.person ? `<span class="tag">${escapeHtml(task.person)}</span>` : ""}
        <span class="tag">${escapeHtml(task.source)}</span>
      </div>
    </article>
  `;
}

function updateTaskStatus(id, status) {
  tasks = tasks.map((task) => {
    if (task.id !== id) return task;
    const now = dateToInput(new Date());
    return {
      ...task,
      status,
      updatedDate: now,
      completedDate: status === "Completed" ? now : ""
    };
  });
  saveTasks();
  render();
}

function renderSnapshots() {
  els.companySnapshots.innerHTML = companies
    .map((company) => {
      const companyTasks = tasks.filter((task) => task.company === company.name);
      const open = companyTasks.filter((task) => task.status !== "Completed");
      const urgent = open.filter((task) => task.priority === "Urgent");
      const waiting = companyTasks.filter((task) => task.status === "Waiting on Someone");
      const completedYesterday = companyTasks.filter((task) => task.completedDate === dateToInput(addDays(new Date(), -1)));
      const recent = [...companyTasks].sort((a, b) => b.updatedDate.localeCompare(a.updatedDate))[0];
      const focus = urgent[0] || open.find(isOverdue) || waiting[0] || open[0];

      return `
        <article class="snapshot-card" data-snapshot-company="${escapeHtml(company.name)}" tabindex="0" role="button" aria-label="Show ${escapeHtml(company.name)} tasks">
          <header class="snapshot-card-header">
            ${renderCompanyMark(company)}
            <div>
              <h4>${escapeHtml(company.name)}</h4>
              ${company.description ? `<p>${escapeHtml(company.description)}</p>` : ""}
            </div>
          </header>
          <div class="snapshot-stats">
            <div class="snapshot-stat"><span>Open</span><strong>${open.length}</strong></div>
            <div class="snapshot-stat"><span>Urgent</span><strong>${urgent.length}</strong></div>
            <div class="snapshot-stat"><span>Waiting</span><strong>${waiting.length}</strong></div>
            <div class="snapshot-stat"><span>Done yesterday</span><strong>${completedYesterday.length}</strong></div>
          </div>
          <div class="snapshot-detail">
            <span>Recent</span>
            <p>${recent ? taskLink(recent) : "No activity yet"}</p>
          </div>
          <div class="snapshot-detail snapshot-focus">
            <span>Suggested focus</span>
            <p>${focus ? taskLink(focus) : "No open focus item"}</p>
          </div>
        </article>
      `;
    })
    .join("");
}

function handleSnapshotClick(event) {
  const card = event.target.closest("[data-snapshot-company]");
  if (!card || event.target.closest("[data-open-task-id]")) return;
  showCompanyTasks(card.dataset.snapshotCompany);
}

function handleSnapshotKeydown(event) {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest("[data-snapshot-company]");
  if (!card) return;
  event.preventDefault();
  showCompanyTasks(card.dataset.snapshotCompany);
}

function showCompanyTasks(companyName) {
  activeCompany = companyName;
  activePriority = "All";
  els.searchInput.value = "";
  syncPriorityButtons();
  setView("dashboard");
  setActivePageTab(document.querySelector('.page-tab[data-tab-view="dashboard"][data-board-filter="All"]'));
  renderCompanyFilters();
  showNotice(companyName === "All" ? "" : `Showing ${getCompanyLabel(companyName)} tasks.`);
  render();
}

function getCompanyLabel(companyName) {
  const company = companies.find((item) => item.name === companyName);
  return company?.shortName || company?.name || companyName;
}

function renderDailyBrief() {
  const today = dateToInput(new Date());
  const yesterday = dateToInput(addDays(new Date(), -1));
  const dueToday = tasks.filter((task) => task.dueDate === today && task.status !== "Completed");
  const overdue = tasks.filter(isOverdue);
  const waiting = tasks.filter((task) => task.status === "Waiting on Someone");
  const importantEmail = tasks.filter((task) => task.source === "Gmail" && task.status !== "Completed");
  const calendar = tasks.filter((task) => task.source === "Calendar" && task.status !== "Completed");
  const completedYesterday = tasks.filter((task) => task.completedDate === yesterday);

  const groups = [
    ["Tasks due today", dueToday],
    ["Overdue tasks", overdue],
    ["Waiting on people", waiting],
    ["New important emails", importantEmail],
    ["Calendar events", calendar],
    ["Yesterday's completed items", completedYesterday]
  ];

  els.dailyBrief.innerHTML = groups
    .map(([title, items]) => briefBlock(title, items))
    .join("");

  const focusItems = [...overdue, ...dueToday, ...tasks.filter((task) => task.priority === "Urgent" && task.status !== "Completed")];
  const uniqueFocus = [...new Map(focusItems.map((task) => [task.id, task])).values()].slice(0, 5);
  els.focusList.innerHTML = `
    <article class="focus-item">
      <h4>Recommended focus for today</h4>
      ${
        uniqueFocus.length
          ? `<ul>${uniqueFocus.map((task) => `<li>${taskLink(task)} <span class="tag">${escapeHtml(task.company)}</span></li>`).join("")}</ul>`
          : "<p>Nothing urgent is open. Use the Added column to triage new work.</p>"
      }
    </article>
    <article class="focus-item">
      <h4>Assistant note</h4>
      <p>${escapeHtml(generateAssistantNote(uniqueFocus))}</p>
    </article>
  `;
}

function briefBlock(title, items) {
  return `
    <article class="brief-item">
      <h4>${escapeHtml(title)}</h4>
      ${
        items.length
          ? `<ul>${items.slice(0, 6).map((task) => `<li>${taskLink(task)} <span class="tag">${escapeHtml(task.company)}</span></li>`).join("")}</ul>`
          : "<p>No items in this bucket.</p>"
      }
    </article>
  `;
}

function generateAssistantNote(focusItems) {
  if (!focusItems.length) return "The board is calm. Review Added, then pick one high-leverage company update to move forward.";
  const first = focusItems[0];
  if (isOverdue(first)) return `Start with "${first.title}" because it is overdue and still open.`;
  if (first.priority === "Urgent") return `Start with "${first.title}" because it is marked urgent.`;
  return `Start with "${first.title}" because it is due today.`;
}

function renderPeople() {
  const knownPeople = [...new Set([...people, ...tasks.map((task) => task.person).filter(Boolean)])];
  els.peopleGrid.innerHTML = knownPeople
    .map((person) => {
      const personTasks = tasks.filter((task) => task.person === person);
      const open = personTasks.filter((task) => task.status !== "Completed");
      const waiting = personTasks.filter((task) => task.status === "Waiting on Someone");
      const overdue = personTasks.filter(isOverdue);
      return `
        <article class="person-card">
          <h4>${escapeHtml(person)}</h4>
          <p>${open.length} open, ${waiting.length} waiting, ${overdue.length} overdue</p>
          ${
            open.length
              ? `<ul>${open.slice(0, 4).map((task) => `<li>${taskLink(task)} <span class="tag">${escapeHtml(task.status)}</span></li>`).join("")}</ul>`
              : "<p>No open follow-ups.</p>"
          }
        </article>
      `;
    })
    .join("");
}

function renderTimeline() {
  if (!els.timelineViewContent) return;
  const upcoming = [...tasks]
    .filter((task) => task.dueDate)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  const created = [...tasks].sort((a, b) => b.createdDate.localeCompare(a.createdDate)).slice(0, 12);

  els.timelineViewContent.innerHTML = `
    <section class="timeline-panel">
      <h4>Due date calendar</h4>
      ${timelineList(upcoming, "dueDate", "No due dates yet.")}
    </section>
    <section class="timeline-panel">
      <h4>Recently added</h4>
      ${timelineList(created, "createdDate", "No created dates yet.")}
    </section>
  `;
}

function timelineList(items, dateField, emptyText) {
  if (!items.length) return `<p>${emptyText}</p>`;
  const grouped = items.reduce((groups, task) => {
    const dateValue = task[dateField] || "No date";
    if (!groups.has(dateValue)) groups.set(dateValue, []);
    groups.get(dateValue).push(task);
    return groups;
  }, new Map());

  return [...grouped.entries()]
    .map(
      ([dateValue, groupTasks]) => `
        <article class="timeline-day">
          <time>${escapeHtml(dateValue === "No date" ? dateValue : formatTimelineDate(dateValue))}</time>
          <div class="timeline-items">
            ${groupTasks
              .map(
                (task) => `
                  <div class="timeline-task">
                    ${taskLink(task)}
                    <span class="tag">${escapeHtml(task.company)}</span>
                    <span class="tag">${escapeHtml(task.status)}</span>
                  </div>
                `
              )
              .join("")}
          </div>
        </article>
      `
    )
    .join("");
}

function taskLink(task) {
  return `<button class="task-link" type="button" data-open-task-id="${escapeHtml(task.id)}">${escapeHtml(task.title)}</button>`;
}

function handleTaskLinkClick(event) {
  const button = event.target.closest("[data-open-task-id]");
  if (!button) return;
  openTaskDialog(button.dataset.openTaskId);
}

function renderIntegrations() {
  els.integrationGrid.innerHTML = integrations
    .map(
      (integration) => `
        <article class="integration-card">
          <span class="integration-state">${escapeHtml(integration.state)}</span>
          <h4>${escapeHtml(integration.name)}</h4>
          <p>${escapeHtml(integration.copy)}</p>
        </article>
      `
    )
    .join("");
}

function openTaskDialog(id = "") {
  const task = tasks.find((item) => item.id === id);
  els.dialogTitle.textContent = task ? "Edit task" : "New task";
  els.deleteTask.style.display = task ? "inline-flex" : "none";
  els.inputs.id.value = task?.id || "";
  els.inputs.title.value = task?.title || "";
  els.inputs.notes.value = task?.notes || "";
  els.inputs.company.value = task?.company || companies[0].name;
  els.inputs.status.value = task?.status || "Added";
  els.inputs.priority.value = task?.priority || "Normal";
  els.inputs.dueDate.value = task?.dueDate || "";
  els.inputs.person.value = task?.person || "";
  els.inputs.source.value = task?.source || "Manual";
  els.inputs.summary.value = task?.summary || "";
  els.inputs.email.value = task?.linkedEmail || "";
  els.inputs.calendar.value = task?.linkedCalendar || "";
  els.inputs.drive.value = task?.linkedDrive || "";
  els.inputs.attachment.value = task?.attachments?.[0] || "";
  els.dialog.showModal();
  els.inputs.title.focus();
}

function closeDialog() {
  els.dialog.close();
}

function saveTaskFromForm(event) {
  event.preventDefault();
  const id = els.inputs.id.value || crypto.randomUUID();
  const existing = tasks.find((task) => task.id === id);
  const now = dateToInput(new Date());
  const status = els.inputs.status.value;
  const notes = els.inputs.notes.value.trim();
  const title = els.inputs.title.value.trim();
  const summary = els.inputs.summary.value.trim() || makeSummary(title, notes, els.inputs.person.value, els.inputs.company.value);
  const nextTask = {
    id,
    title,
    notes,
    status,
    company: els.inputs.company.value,
    priority: els.inputs.priority.value,
    dueDate: els.inputs.dueDate.value,
    person: els.inputs.person.value.trim(),
    source: els.inputs.source.value,
    createdDate: existing?.createdDate || now,
    updatedDate: now,
    completedDate: status === "Completed" ? existing?.completedDate || now : "",
    summary,
    attachments: els.inputs.attachment.value.trim() ? [els.inputs.attachment.value.trim()] : [],
    linkedEmail: els.inputs.email.value.trim(),
    linkedCalendar: els.inputs.calendar.value.trim(),
    linkedDrive: els.inputs.drive.value.trim()
  };

  tasks = existing ? tasks.map((task) => (task.id === id ? nextTask : task)) : [nextTask, ...tasks];
  saveTasks();
  closeDialog();
  render();
}

function deleteActiveTask() {
  const id = els.inputs.id.value;
  if (!id) return;
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  closeDialog();
  render();
}

function openAssistant() {
  els.assistantPanel.classList.add("is-open");
  els.assistantPanel.setAttribute("aria-hidden", "false");
  els.assistantInput.focus();
}

function closeAssistant() {
  els.assistantPanel.classList.remove("is-open");
  els.assistantPanel.setAttribute("aria-hidden", "true");
}

function handleAssistantSubmit(event) {
  event.preventDefault();
  const prompt = els.assistantInput.value.trim();
  if (!prompt) return;
  handleAssistantPrompt(prompt);
}

function handleAssistantPrompt(prompt) {
  addAssistantMessage(prompt, "user");
  els.assistantInput.value = "";

  const lowerPrompt = prompt.toLowerCase();
  if (lowerPrompt.startsWith("add ") || lowerPrompt.includes(" add ")) {
    const task = createTaskFromAssistantPrompt(prompt);
    addAssistantMessage(`Added "${task.title}" to ${task.company}.`, "bot");
    return;
  }

  if (lowerPrompt.includes("urgent")) {
    applyBoardFilter("Urgent");
    setView("dashboard");
    addAssistantMessage("Showing urgent tasks on the board.", "bot");
    return;
  }

  const query = lowerPrompt.replace(/^(find|show|open)\s+/i, "").trim();
  const matches = tasks
    .filter((task) =>
      [task.title, task.notes, task.company, task.person, task.status, task.priority, task.source]
        .join(" ")
        .toLowerCase()
        .includes(query)
    )
    .slice(0, 5);

  if (!matches.length) {
    addAssistantMessage("I did not find a matching task yet. Try a company, person, status, or task title.", "bot");
    return;
  }

  addAssistantMessage(
    `Found ${matches.length} match${matches.length === 1 ? "" : "es"}: ${matches.map((task) => taskLink(task)).join(" ")}`,
    "bot",
    true
  );
}

function createTaskFromAssistantPrompt(prompt) {
  const now = dateToInput(new Date());
  const lowerPrompt = prompt.toLowerCase();
  const company =
    companies.find((item) => lowerPrompt.includes(item.name.toLowerCase()) || (item.shortName && lowerPrompt.includes(item.shortName.toLowerCase()))) ||
    companies[0];
  const dueDate = lowerPrompt.includes("tomorrow") ? dateToInput(addDays(new Date(), 1)) : lowerPrompt.includes("today") ? now : "";
  const priority = lowerPrompt.includes("urgent") ? "Urgent" : lowerPrompt.includes("high") ? "High" : "Normal";
  const title = prompt
    .replace(/^add\s+/i, "")
    .replace(/\btask\b/i, "")
    .replace(/\btoday\b/i, "")
    .replace(/\btomorrow\b/i, "")
    .trim()
    .replace(/\s+/g, " ");

  const task = {
    id: crypto.randomUUID(),
    title: title || "New assistant task",
    notes: `Created from assistant prompt: ${prompt}`,
    status: "Added",
    company: company.name,
    priority,
    dueDate,
    person: "",
    source: "AI suggestion",
    createdDate: now,
    updatedDate: now,
    completedDate: "",
    summary: `Assistant-created task for ${company.name}.`,
    attachments: [],
    linkedEmail: "",
    linkedCalendar: "",
    linkedDrive: ""
  };

  tasks = [task, ...tasks];
  saveTasks();
  activeCompany = "All";
  activePriority = "All";
  els.searchInput.value = "";
  syncPriorityButtons();
  setView("dashboard");
  renderCompanyFilters();
  render();
  return task;
}

function addAssistantMessage(content, type, allowHtml = false) {
  const message = document.createElement("div");
  message.className = `assistant-message assistant-message-${type}`;
  if (allowHtml) {
    message.innerHTML = content;
  } else {
    message.textContent = content;
  }
  els.assistantMessages.appendChild(message);
  els.assistantMessages.scrollTop = els.assistantMessages.scrollHeight;
}

function makeSummary(title, notes, person, company) {
  const personPart = person ? ` tied to ${person}` : "";
  const notePart = notes ? `: ${notes.slice(0, 96)}` : "";
  return `${title} for ${company}${personPart}${notePart}`;
}

function isOverdue(task) {
  return Boolean(task.dueDate && task.dueDate < dateToInput(new Date()) && task.status !== "Completed");
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function dateToInput(date) {
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

function formatShortDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(new Date(year, month - 1, day));
}

function formatTimelineDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric"
  }).format(new Date(year, month - 1, day));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

init();
