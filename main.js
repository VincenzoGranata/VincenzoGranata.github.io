const GITHUB = "https://github.com/VincenzoGranata";

const PROJECTS = [
  {
    name: "ocpp-central-system",
    tag: "EV charging",
    description:
      "Lightweight OCPP 1.6-J Central System in async Python: charge point sessions, transactions, meter values, remote start/stop, admin API and a charge point simulator.",
    tech: ["Python", "asyncio", "WebSocket", "OCPP", "Docker"],
  },
  {
    name: "mqtt-energy-collector",
    tag: "Energy · IoT",
    description:
      "Microservice that ingests inverter and datalogger telemetry over MQTT, normalises heterogeneous payloads, stores time series and raises rule-based alerts.",
    tech: ["Python", "MQTT", "SQLite", "Observer", "Docker Compose"],
  },
  {
    name: "amr-fleet-orchestrator",
    tag: "Intralogistics",
    description:
      "Fleet manager for autonomous mobile robots: mission scheduling with pluggable strategies, battery-aware charging, robot state machine, REST API and live dashboard.",
    tech: ["Python", "Flask", "Dijkstra", "Strategy", "JavaScript"],
  },
  {
    name: "lab-notebook-ledger",
    tag: "Research data",
    description:
      "Electronic lab notebook with hash-chained, tamper-evident records, reviewer sign-off, sample lot lineage and FAIR JSON-LD export.",
    tech: ["Python", "Flask", "SQLAlchemy", "PostgreSQL", "JSON-LD"],
  },
  {
    name: "iot-realtime-dashboard",
    tag: "Real-time web",
    description:
      "Node.js telemetry dashboard: HTTP and MQTT ingestion, rolling statistics, threshold alarms and live charts pushed to the browser over WebSocket.",
    tech: ["Node.js", "Express", "WebSocket", "MQTT", "Canvas"],
  },
  {
    name: "industrial-patterns-java",
    tag: "Software design",
    description:
      "GoF design patterns applied to realistic industrial-automation scenarios — PLC adapters, cell controller facade, undoable machine commands — fully unit-tested.",
    tech: ["Java 17", "Maven", "JUnit 5", "UML"],
  },
  {
    name: "industrial-protocol-gateway",
    tag: "IT/OT integration",
    description:
      "Asynchronous gateway that polls Modbus TCP and OPC UA devices, maps raw registers to typed tags with scaling and deadband, and publishes to MQTT and a REST API.",
    tech: ["Python", "asyncio", "Modbus", "OPC UA", "MQTT"],
  },
  {
    name: "predictive-maintenance-ml",
    tag: "Machine learning",
    description:
      "End-to-end predictive maintenance: leakage-safe rolling features, failure classifier and anomaly detector (PR-AUC 0.88), evaluation report and Flask inference API.",
    tech: ["Python", "scikit-learn", "pandas", "Flask", "Docker"],
  },
  {
    name: "maintenance-workorders-laravel",
    tag: "Web application",
    description:
      "Maintenance management app: asset hierarchy, work order state machine, scheduled preventive plans, IoT alarm intake and KPI dashboard (MTTR, MTBF).",
    tech: ["PHP", "Laravel", "Sanctum", "MySQL", "Blade"],
  },
  {
    name: "ev-smart-charging-optimizer",
    tag: "Optimisation",
    description:
      "Smart charging for multi-charger sites: equal-share and EDF heuristics against linear-programming schedules under grid limits, PV and tariffs — output as OCPP charging profiles.",
    tech: ["Python", "SciPy / HiGHS", "FastAPI", "OCPP", "matplotlib"],
  },
  {
    name: "supply-chain-traceability-contracts",
    tag: "Blockchain",
    description:
      "Smart contracts for agri-food lot traceability: lineage across merges and splits, two-step custody, recall propagation and Merkle-anchored record notarisation.",
    tech: ["Solidity", "Hardhat", "TypeScript", "OpenZeppelin"],
  },
  {
    name: "lite-bpmn-engine",
    tag: "Process automation",
    description:
      "Embeddable BPMN 2.0 engine: token-based execution with gateways, timers, messages, error boundaries and subprocesses, persistence and a REST API.",
    tech: ["TypeScript", "Node.js", "Fastify", "BPMN 2.0", "Vitest"],
  },
];

function renderProjects() {
  const list = document.getElementById("project-list");
  list.innerHTML = PROJECTS.map(
    (p) => `
    <article class="project reveal">
      <div class="project-head">
        <span class="project-tag">${p.tag}</span>
      </div>
      <h3>${p.name}</h3>
      <p>${p.description}</p>
      <ul class="tech">${p.tech.map((t) => `<li>${t}</li>`).join("")}</ul>
      <div class="links">
        <a href="${GITHUB}/${p.name}" target="_blank" rel="noopener">source ↗</a>
        <a href="${GITHUB}/${p.name}#readme" target="_blank" rel="noopener">docs ↗</a>
      </div>
    </article>`
  ).join("");
}

function typeRoles() {
  const el = document.getElementById("typed");
  const roles = ["IoT platforms", "industrial integration", "EV charging", "event-driven backends", "web dashboards"];
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let r = 0, i = roles[0].length, deleting = true;
  const tick = () => {
    const word = roles[r];
    el.textContent = word.slice(0, i);
    if (deleting) {
      i--;
      if (i < 0) { deleting = false; r = (r + 1) % roles.length; i = 0; }
    } else {
      i++;
      if (i > roles[r].length) { deleting = true; setTimeout(tick, 1600); return; }
    }
    setTimeout(tick, deleting ? 40 : 80);
  };
  setTimeout(tick, 1800);
}

function drawGrid() {
  const canvas = document.getElementById("grid");
  const ctx = canvas.getContext("2d");
  const nodes = [];
  const resize = () => {
    canvas.width = innerWidth * devicePixelRatio;
    canvas.height = innerHeight * devicePixelRatio;
    nodes.length = 0;
    const count = Math.min(60, Math.floor((innerWidth * innerHeight) / 26000));
    for (let n = 0; n < count; n++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.25 * devicePixelRatio,
        vy: (Math.random() - 0.5) * 0.25 * devicePixelRatio,
      });
    }
  };
  const max = 150 * devicePixelRatio;
  const frame = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const a of nodes) {
      a.x += a.vx; a.y += a.vy;
      if (a.x < 0 || a.x > canvas.width) a.vx *= -1;
      if (a.y < 0 || a.y > canvas.height) a.vy *= -1;
    }
    const css = getComputedStyle(document.documentElement);
    const gridLine = css.getPropertyValue("--grid-line").trim();
    const gridDot = css.getPropertyValue("--grid-dot").trim();
    const alpha = document.documentElement.dataset.theme === "light" ? 0.22 : 0.12;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < max) {
          ctx.strokeStyle = `rgba(${gridLine}, ${alpha * (1 - d / max)})`;
          ctx.lineWidth = devicePixelRatio;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      ctx.fillStyle = gridDot;
      ctx.fillRect(nodes[i].x - devicePixelRatio, nodes[i].y - devicePixelRatio, 2 * devicePixelRatio, 2 * devicePixelRatio);
    }
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) requestAnimationFrame(frame);
  };
  addEventListener("resize", resize);
  resize();
  frame();
}

function reveal() {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".section, .project").forEach((el) => {
    el.classList.add("reveal");
    io.observe(el);
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("project-count").textContent = PROJECTS.length;
renderProjects();
typeRoles();
drawGrid();
reveal();

// Theme toggle
(() => {
  const btn = document.getElementById("theme-toggle");
  const root = document.documentElement;
  const render = () => {
    const light = root.dataset.theme === "light";
    btn.textContent = light ? "☾" : "☀";
    btn.title = light ? "Dark mode" : "Light mode";
  };
  btn.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    localStorage.setItem("theme", root.dataset.theme);
    render();
  });
  render();
})();
