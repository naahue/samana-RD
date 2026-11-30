(() => {
  const trip = window.TRIP;
  if (!trip) return;

  const KEY = "samana-rd-checks-v2";
  const OPEN_KEY = "samana-rd-opened-v1";
  const $ = (s) => document.querySelector(s);

  const gate = $("[data-gate]");
  const openBtn = $("[data-open]");
  const alreadyOpen = localStorage.getItem(OPEN_KEY) === "1";

  const unlock = (burstX, burstY) => {
    localStorage.setItem(OPEN_KEY, "1");
    document.body.classList.remove("is-locked");
    gate?.classList.add("is-gone");
    if (burstX != null) pushSpark(burstX, burstY, 28);
  };

  if (alreadyOpen) {
    document.body.classList.remove("is-locked");
    gate?.classList.add("is-gone");
  }

  openBtn?.addEventListener("click", (e) => {
    const r = openBtn.getBoundingClientRect();
    unlock(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2);
  });
  const money = (n) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

  const load = () => {
    try { return JSON.parse(localStorage.getItem(KEY) || "{}"); }
    catch { return {}; }
  };
  let checks = load();
  const save = () => localStorage.setItem(KEY, JSON.stringify(checks));

  const dayLabel = (iso) => {
    const d = new Date(`${iso}T12:00:00`);
    return new Intl.DateTimeFormat("es-AR", { day: "numeric", month: "short" }).format(d);
  };

  const sparks = [];
  const pushSpark = (x, y, n = 8) => {
    for (let i = 0; i < n; i++) {
      sparks.push({
        x,
        y,
        r: 2 + Math.random() * 4,
        life: 1,
        vx: (Math.random() - 0.5) * 4,
        vy: (Math.random() - 0.5) * 4 - 1,
      });
    }
  };

  const countNode = $("[data-countdown]");
  const target = new Date(`${trip.flights.outbound.date}T${trip.flights.outbound.depart}:00-03:00`);
  const tick = () => {
    const days = Math.max(0, Math.ceil((target - Date.now()) / 86400000));
    if (countNode) countNode.textContent = String(days);
  };
  tick();
  setInterval(tick, 60000);

  const total = trip.budgetPerPerson * trip.people;
  const planned = trip.expenses.reduce((s, e) => s + e.amount, 0);
  const left = total - planned;
  const leftNode = $("[data-left]");
  const sub = $("[data-money-sub]");
  if (leftNode) leftNode.textContent = money(Math.max(0, left));
  if (sub) sub.textContent = `${money(planned)} de ${money(total)} · ${money(planned / trip.people)} c/u`;

  const stack = $("[data-stack]");
  if (stack) {
    stack.replaceChildren(
      ...trip.expenses.map((e) => {
        const row = document.createElement("div");
        row.className = "money__row";
        row.innerHTML = `<span>${e.label}<em class="${e.status === "pagado" ? "paid" : ""}">${e.status}</em></span><span>${money(e.amount)}</span>`;
        return row;
      })
    );
  }

  const days = $("[data-days]");
  if (days) {
    days.replaceChildren(
      ...trip.days.map((d) => {
        const art = document.createElement("article");
        art.className = "day";
        art.innerHTML = `
          <img src="${d.img}" alt="" loading="lazy" />
          <div class="day__body">
            <p class="day__n">${dayLabel(d.date)}</p>
            <h3 class="day__title">${d.title}</h3>
            <p class="day__note">${d.note}</p>
          </div>
        `;
        return art;
      })
    );
  }

  const renderTags = (selector, items, prefix, warn = false) => {
    const root = $(selector);
    if (!root) return;
    const wrap = document.createElement("div");
    wrap.className = "tags";
    items.forEach((label, i) => {
      const id = `${prefix}${i}`;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `tag${warn ? " is-warn" : ""}${checks[id] ? " is-done" : ""}`;
      btn.textContent = label;
      btn.addEventListener("click", () => {
        checks[id] = !checks[id];
        btn.classList.toggle("is-done", Boolean(checks[id]));
        save();
        const r = btn.getBoundingClientRect();
        pushSpark(r.left + r.width / 2, r.top + r.height / 2, 12);
      });
      wrap.append(btn);
    });
    root.replaceChildren(wrap);
  };

  renderTags("[data-pending]", trip.pending, "pend-", true);
  renderTags("[data-pretrip]", trip.preTrip, "pre-");
  renderTags("[data-packing]", trip.packing, "pack-");

  $("[data-reset]")?.addEventListener("click", () => {
    localStorage.removeItem(KEY);
    localStorage.removeItem(OPEN_KEY);
    checks = {};
    renderTags("[data-pending]", trip.pending, "pend-", true);
    renderTags("[data-pretrip]", trip.preTrip, "pre-");
    renderTags("[data-packing]", trip.packing, "pack-");
    location.reload();
  });

  const photo = $("[data-parallax]");
  let sparkGate = 0;
  window.addEventListener(
    "pointermove",
    (e) => {
      if (photo) {
        const x = (e.clientX / window.innerWidth - 0.5) * 18;
        const y = (e.clientY / window.innerHeight - 0.5) * 18;
        photo.style.transform = `translate(${x}px, ${y}px) scale(1.08)`;
      }
      if (sparkGate++ % 3 === 0) pushSpark(e.clientX, e.clientY, 1);
    },
    { passive: true }
  );

  const canvas = $("[data-spark]");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const d = sparks[i];
        d.life -= 0.025;
        d.x += d.vx;
        d.y += d.vy;
        if (d.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.fillStyle = `rgba(93, 255, 198, ${d.life})`;
        ctx.arc(d.x, d.y, d.r * d.life, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(loop);
    };
    loop();
  }
})();
