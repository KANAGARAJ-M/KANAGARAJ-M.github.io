(function () {
  "use strict";

  // Theme Toggle
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const themeLabel = themeToggle ? themeToggle.querySelector(".theme-label") : null;

  function syncThemeUI() {
    const isDark = root.getAttribute("data-theme") === "dark";
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(isDark));
    }
    if (themeLabel) {
      themeLabel.textContent = isDark ? "Light" : "Dark";
    }
  }

  syncThemeUI();

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextIsDark = root.getAttribute("data-theme") !== "dark";
      if (nextIsDark) {
        root.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark");
      } else {
        root.removeAttribute("data-theme");
        localStorage.setItem("theme", "light");
      }
      syncThemeUI();
    });
  }

  // SENG Code Preview Tabs & Interactive Output
  const samples = {
    hello: {
      command: "$ seng run hello.seng",
      code: [
        "// hello.seng — SENG Language",
        "fn greet(name: str) -> str {",
        '  return "Hello from SENG, " + name + "!"',
        "}",
        "",
        'print(greet("KANAGARAJ"))'
      ].join("\n"),
      output: "Hello from SENG, KANAGARAJ!"
    },
    pipeline: {
      command: "$ seng run pipeline.seng",
      code: [
        "// pipeline.seng — Compiler stages",
        "let stages = [",
        '  "Lexer",',
        '  "Parser (AST)",',
        '  "Analyzer",',
        '  "Runtime"',
        "]",
        "",
        "for stage in stages {",
        '  print("[ok] " + stage)',
        "}"
      ].join("\n"),
      output: "[ok] Lexer  [ok] Parser (AST)  [ok] Analyzer  [ok] Runtime"
    },
    oss: {
      command: "$ seng run profile.seng",
      code: [
        "// profile.seng — Maintainer record",
        "let dev = {",
        '  name: "KANAGARAJ",',
        '  role: "Developer & OSS Contributor",',
        '  project: "SENG Language",',
        '  github: "github.com/KANAGARAJ-M"',
        "}",
        "",
        'print(dev.name + " :: " + dev.project)'
      ].join("\n"),
      output: "KANAGARAJ :: SENG Language"
    }
  };

  let activeTabKey = "hello";
  const codeContent = document.getElementById("code-content");
  const outputPrompt = document.querySelector(".output-prompt");
  const outputText = document.getElementById("output-text");
  const tabButtons = document.querySelectorAll(".code-tab");
  const runBtn = document.getElementById("run-sample");
  const copySampleBtn = document.getElementById("copy-sample");

  function renderSample(key) {
    const sample = samples[key];
    if (!sample || !codeContent) return;
    activeTabKey = key;
    codeContent.textContent = sample.code;

    if (outputPrompt) {
      outputPrompt.textContent = sample.command;
    }
    if (outputText) {
      outputText.textContent = 'Click "Run" to preview output';
      outputText.classList.remove("is-ran");
    }

    tabButtons.forEach((btn) => {
      const isSelected = btn.getAttribute("data-tab") === key;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-selected", String(isSelected));
    });
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-tab");
      if (key) renderSample(key);
    });
  });

  if (runBtn) {
    runBtn.addEventListener("click", () => {
      const sample = samples[activeTabKey];
      if (sample && outputText) {
        outputText.textContent = sample.output;
        outputText.classList.add("is-ran");
      }
    });
  }

  if (copySampleBtn) {
    copySampleBtn.addEventListener("click", async () => {
      const sample = samples[activeTabKey];
      if (!sample || !navigator.clipboard) return;
      try {
        await navigator.clipboard.writeText(sample.code);
        copySampleBtn.textContent = "Copied";
        setTimeout(() => {
          copySampleBtn.textContent = "Copy";
        }, 1500);
      } catch {
        copySampleBtn.textContent = "Failed";
      }
    });
  }

  renderSample("hello");

  // Expandable Work Rows
  const workTriggers = document.querySelectorAll(".work-trigger");
  workTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const detailId = trigger.getAttribute("aria-controls");
      const detail = detailId ? document.getElementById(detailId) : null;
      const icon = trigger.querySelector(".work-toggle-icon");
      if (!detail) return;

      const isExpanded = trigger.getAttribute("aria-expanded") === "true";
      trigger.setAttribute("aria-expanded", String(!isExpanded));
      detail.hidden = isExpanded;
      if (icon) {
        icon.textContent = isExpanded ? "+" : "−";
      }
    });
  });

  // Copy Email
  const copyEmailBtn = document.getElementById("copy-email");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      if (!navigator.clipboard) return;
      try {
        await navigator.clipboard.writeText("kanagarajm638@gmail.com");
        copyEmailBtn.textContent = "Copied";
        setTimeout(() => {
          copyEmailBtn.textContent = "Copy";
        }, 1500);
      } catch {
        copyEmailBtn.textContent = "Failed";
      }
    });
  }

  // Footer Year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
