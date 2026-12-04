/* 전원대 포트폴리오 — interactions */
(() => {
  "use strict";

  /* 문의 접수: 구글 폼(전원대 님 계정)으로 바로 전송 — 서버 없이 동작하고 응답은 구글 계정에 보관된다. */
  const FORM_ACTION = "https://docs.google.com/forms/d/e/1FAIpQLSdfq5DyO3IQJ87_LAeX3lt8u6aA4pRnx6ETg9NaKna4JX_uPg/formResponse";
  const ENTRY = {
    name: "entry.666648990",
    contact: "entry.538672710",
    message: "entry.2129560080",
    type: "entry.1820084257",
    budget: "entry.577936221"
  };

  const header = document.getElementById("header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 12);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* 스크롤 등장 */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  /* 숫자 카운트 */
  const counters = document.querySelectorAll("[data-count]");
  const runCounter = (el) => {
    const target = Number(el.dataset.count) || 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = target; return; }
    const dur = 900;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ("IntersectionObserver" in window) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { runCounter(e.target); co.unobserve(e.target); } });
    }, { threshold: 0.6 });
    counters.forEach((el) => co.observe(el));
  }

  /* 현재 섹션 표시 */
  const navLinks = [...document.querySelectorAll(".nav a")];
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    const so = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => so.observe(s));
  }

  /* 부드러운 앵커 이동 (고정 헤더 보정) */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (ev) => {
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const el = document.querySelector(id);
      if (!el) return;
      ev.preventDefault();
      const top = el.getBoundingClientRect().top + window.scrollY - 78;
      window.scrollTo({ top, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      history.replaceState(null, "", id);
    });
  });

  /* 문의 폼 */
  const form = document.getElementById("inquiry-form");
  const note = document.getElementById("form-note");
  const btn = document.getElementById("submit-btn");
  const success = document.getElementById("form-success");
  const again = document.getElementById("again-btn");
  if (!form) return;

  /* 전송용 숨은 iframe (구글 폼은 CORS를 열지 않아 화면 이동 없이 iframe으로 보낸다) */
  let frame = document.getElementById("inquiry-frame");
  if (!frame) {
    frame = document.createElement("iframe");
    frame.id = "inquiry-frame";
    frame.name = "inquiry-frame";
    frame.title = "문의 전송";
    frame.setAttribute("aria-hidden", "true");
    frame.style.cssText = "position:absolute;width:1px;height:1px;border:0;opacity:0;pointer-events:none;left:-9999px";
    document.body.appendChild(frame);
  }

  const setError = (field, msg) => {
    const wrap = field.closest(".field") || field.closest(".agree");
    if (wrap) wrap.classList.add("error");
    note.textContent = msg;
    field.focus({ preventScroll: false });
  };
  const clearErrors = () => {
    form.querySelectorAll(".error").forEach((el) => el.classList.remove("error"));
    note.textContent = "";
  };

  form.addEventListener("input", (e) => {
    const w = e.target.closest(".field");
    if (w) w.classList.remove("error");
    if (note.textContent && note.dataset.state === "error") note.textContent = "";
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();

    const name = form.elements.name.value.trim();
    const contact = form.elements.contact.value.trim();
    const message = form.elements.message.value.trim();
    const agree = document.getElementById("f-agree").checked;

    if (!name) return setError(form.elements.name, "이름을 적어 주세요.");
    if (!contact) return setError(form.elements.contact, "연락처(이메일 또는 휴대폰 번호)를 적어 주세요.");
    if (contact.replace(/[^0-9]/g, "").length < 8 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) {
      return setError(form.elements.contact, "이메일 주소나 휴대폰 번호 형식을 확인해 주세요.");
    }
    if (message.length < 10) return setError(form.elements.message, "어떤 프로젝트인지 10자 이상 적어 주세요.");
    if (!agree) {
      note.dataset.state = "error";
      note.textContent = "상담을 위해 이름·연락처 수집 동의가 필요합니다.";
      document.getElementById("f-agree").focus();
      return;
    }

    const stamp = Date.now();
    const fields = {
      [ENTRY.name]: name,
      [ENTRY.contact]: contact,
      [ENTRY.type]: form.elements.type.value || "기타·아직 모름",
      [ENTRY.budget]: form.elements.budget.value || "상담 후 결정",
      [ENTRY.message]: message,
      fvv: "1",
      pageHistory: "0",
      fbzx: String(stamp),
      partialResponse: `[null,null,"${stamp}"]`,
      submissionTimestamp: String(stamp)
    };

    btn.disabled = true;
    const label = btn.textContent;
    btn.textContent = "보내는 중…";
    note.dataset.state = "info";
    note.style.color = "var(--muted)";
    note.textContent = "잠시만 기다려 주세요.";

    const poster = document.createElement("form");
    poster.method = "POST";
    poster.action = FORM_ACTION;
    poster.target = frame.name;
    poster.style.display = "none";
    Object.entries(fields).forEach(([k, v]) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = k;
      input.value = v;
      poster.appendChild(input);
    });
    document.body.appendChild(poster);

    let done = false;
    const finish = (ok) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      poster.remove();
      btn.disabled = false;
      btn.textContent = label;
      if (ok) {
        form.hidden = true;
        success.hidden = false;
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        note.dataset.state = "error";
        note.style.color = "#f8b4b4";
        note.innerHTML = '전송을 확인하지 못했습니다. 잠시 뒤 다시 보내 주시거나 <a href="https://www.threads.net/@wondae.dev" target="_blank" rel="noopener" style="color:var(--accent-2);text-decoration:underline">스레드 @wondae.dev</a>로 DM 주세요.';
      }
    };

    frame.addEventListener("load", () => setTimeout(() => finish(true), 350), { once: true });
    const timer = setTimeout(() => finish(false), 20000);
    poster.submit();
  });

  again.addEventListener("click", () => {
    form.reset();
    form.hidden = false;
    success.hidden = true;
    form.elements.name.focus();
  });
})();
