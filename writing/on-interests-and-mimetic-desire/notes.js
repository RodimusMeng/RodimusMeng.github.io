(() => {
  const notes = {
    "mimetic-theory": {
      title: "Mimetic theory",
      meaning: "René Girard's theory holds that human desire is learned and mediated by other people. It can also generate rivalry, conflict and scapegoating.",
      usage: "Here I borrow Girard's account of desire to think about individual interests and ambitions.",
      url: "https://en.wikipedia.org/wiki/Mimetic_theory"
    },
    "scapegoat": {
      title: "Scapegoating",
      meaning: "In Girard's account, escalating mimetic rivalry may be resolved when collective hostility converges on a victim.",
      usage: "A major part of Girard's wider theory, outside the scope of this essay.",
      url: "https://en.wikipedia.org/wiki/Scapegoat"
    },
    "mimetic-desire": {
      title: "Mimetic desire",
      meaning: "In Girard's triangular account of desire, a person comes to desire an object because another person serves as a model for that desire.",
      usage: "Here the emphasis is on aspirations we acquire by observing what others value, rather than discovering what we value through our own experience.",
      url: "https://en.wikipedia.org/wiki/Mimetic_theory"
    },
    "authenticity": {
      title: "Authenticity",
      meaning: "A concept in existential philosophy concerning how people live in accordance with their own values, rather than simply conforming to expectations imposed from outside.",
      usage: "I borrow the idea in a narrower, practical sense: an interest that can sustain us even when external recognition is removed. It need not be completely free of social influence.",
      url: "https://en.wikipedia.org/wiki/Authenticity_(philosophy)"
    },
    "gaze": {
      title: "The gaze",
      meaning: "A philosophical and psychoanalytic concept concerning looking, being seen and one's relation to other people. Sartre's look and Lacan's gaze are distinct accounts of this relation.",
      usage: "Here I use the term more broadly for the attention, recognition and expectations of others, and how they can shape what we desire.",
      url: "https://en.wikipedia.org/wiki/Gaze"
    },
    "lifeworld": {
      title: "Colonization of the lifeworld",
      meaning: "In Jürgen Habermas's theory, the mechanisms of money and administrative power can intrude upon spheres of everyday life ordinarily coordinated through communication and mutual understanding.",
      usage: "I borrow the image for how the pressures of an occupation can spill into the rest of our lives.",
      url: "https://en.wikipedia.org/wiki/The_Theory_of_Communicative_Action"
    }
  };
  const panel = document.getElementById("term-popover");
  const title = document.getElementById("term-title");
  const meaning = document.getElementById("term-meaning");
  const usage = document.getElementById("term-usage");
  const wiki = document.getElementById("term-wiki");
  const closeButton = document.getElementById("term-close");
  let active = null, closeTimer = null, suppressFocus = false;
  const triggers = [...document.querySelectorAll(".term-note")];
  triggers.forEach(btn => {
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-haspopup", "dialog");
    btn.setAttribute("aria-controls", "term-popover");
  });
  function cancelClose() {
    if (closeTimer !== null) { clearTimeout(closeTimer); closeTimer = null; }
  }
  function place() {
    if (!active || panel.hidden) return;
    const b = active.getBoundingClientRect(), w = panel.offsetWidth, h = panel.offsetHeight;
    if (b.bottom < 0 || b.top > innerHeight) { close(); return; }
    const gap = 9;
    const left = Math.max(14, Math.min(innerWidth - w - 14, b.left + b.width/2 - w/2));
    let top = b.bottom + gap;
    if (top + h > innerHeight - 12 && b.top - h - gap >= 12) top = b.top - h - gap;
    top = Math.max(12, Math.min(innerHeight - h - 12, top));
    panel.style.left = left + "px"; panel.style.top = top + "px";
  }
  function close(restoreFocus = false) {
    cancelClose();
    if (!active) return;
    const last = active;
    last.setAttribute("aria-expanded", "false");
    panel.hidden = true; active = null;
    if (restoreFocus) {
      suppressFocus = true;
      last.focus({preventScroll:true});
      suppressFocus = false;
    }
  }
  function open(btn) {
    cancelClose();
    if (active === btn) return;
    close();
    const n = notes[btn.dataset.term];
    if (!n) return;
    active = btn;
    title.textContent = n.title; meaning.textContent = n.meaning; usage.textContent = n.usage; wiki.href = n.url;
    panel.hidden = false; btn.setAttribute("aria-expanded", "true");
    place();
  }
  function scheduleClose() {
    cancelClose();
    closeTimer = setTimeout(() => {
      closeTimer = null;
      if (!active || active.matches(":hover") || panel.matches(":hover") ||
          active.matches(":focus-visible") || panel.contains(document.activeElement)) return;
      close();
    }, 260);
  }
  triggers.forEach(btn => {
    let lastPointer = "";
    btn.addEventListener("pointerenter", e => {
      if (e.pointerType !== "touch") open(btn);
    });
    btn.addEventListener("pointerleave", e => {
      if (e.pointerType !== "touch" && active === btn) scheduleClose();
    });
    btn.addEventListener("pointerdown", e => { lastPointer = e.pointerType; });
    btn.addEventListener("focus", () => {
      if (!suppressFocus && btn.matches(":focus-visible")) open(btn);
    });
    btn.addEventListener("blur", scheduleClose);
    btn.addEventListener("click", e => {
      if (lastPointer === "touch" && e.detail !== 0 && active === btn) close();
      else open(btn);
    });
  });
  panel.addEventListener("pointerenter", cancelClose);
  panel.addEventListener("pointerleave", e => { if (e.pointerType !== "touch") scheduleClose(); });
  panel.addEventListener("focusin", cancelClose);
  panel.addEventListener("focusout", scheduleClose);
  closeButton.addEventListener("click", () => close(true));
  document.addEventListener("click", e => {
    if (active && !panel.contains(e.target) && !e.target.closest(".term-note")) close();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && active) { e.preventDefault(); close(panel.contains(document.activeElement) || document.activeElement === active); }
    if (e.key === "Tab" && active && e.target === active && !e.shiftKey) { e.preventDefault(); closeButton.focus(); }
  });
  window.addEventListener("resize", place, {passive:true});
  window.addEventListener("scroll", place, {passive:true});
})();
