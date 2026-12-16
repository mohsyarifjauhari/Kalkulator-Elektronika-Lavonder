const resistorColors = [
  {
    name: "Hitam",
    hex: "#1c1c1c",
    textColor: "#ffffff",
    labelText: "#cbd5e1",
    optionBg: "#11141c",
    digit: 0,
    multiplier: 1,
    multCode: "×1",
    tolerance: null,
    tolCode: "",
  },
  {
    name: "Cokelat",
    hex: "#8b4513",
    textColor: "#ffffff",
    labelText: "#d9824b",
    optionBg: "#1c1410",
    digit: 1,
    multiplier: 10,
    multCode: "×10",
    tolerance: 1,
    tolCode: "1%",
  },
  {
    name: "Merah",
    hex: "#e61919",
    textColor: "#ffffff",
    labelText: "#f87171",
    optionBg: "#211114",
    digit: 2,
    multiplier: 100,
    multCode: "×100",
    tolerance: 2,
    tolCode: "2%",
  },
  {
    name: "Oranye",
    hex: "#ff8c00",
    textColor: "#111827",
    labelText: "#fb923c",
    optionBg: "#211810",
    digit: 3,
    multiplier: 1000,
    multCode: "1k",
    tolerance: null,
    tolCode: "",
  },
  {
    name: "Kuning",
    hex: "#ffd700",
    textColor: "#111827",
    labelText: "#facc15",
    optionBg: "#211f10",
    digit: 4,
    multiplier: 10000,
    multCode: "10k",
    tolerance: null,
    tolCode: "",
  },
  {
    name: "Hijau",
    hex: "#228b22",
    textColor: "#ffffff",
    labelText: "#4ade80",
    optionBg: "#102116",
    digit: 5,
    multiplier: 100000,
    multCode: "100k",
    tolerance: 0.5,
    tolCode: "0.5%",
  },
  {
    name: "Biru",
    hex: "#1e90ff",
    textColor: "#ffffff",
    labelText: "#60a5fa",
    optionBg: "#101926",
    digit: 6,
    multiplier: 1000000,
    multCode: "1M",
    tolerance: 0.25,
    tolCode: "0.25%",
  },
  {
    name: "Ungu",
    hex: "#8a2be2",
    textColor: "#ffffff",
    labelText: "#c084fc",
    optionBg: "#1b1126",
    digit: 7,
    multiplier: 10000000,
    multCode: "10M",
    tolerance: 0.1,
    tolCode: "0.1%",
  },
  {
    name: "Abu-abu",
    hex: "#808080",
    textColor: "#ffffff",
    labelText: "#9ca3af",
    optionBg: "#17191f",
    digit: 8,
    multiplier: 100000000,
    multCode: "100M",
    tolerance: 0.05,
    tolCode: "0.05%",
  },
  {
    name: "Putih",
    hex: "#ffffff",
    textColor: "#111827",
    labelText: "#f8fafc",
    optionBg: "#1e222b",
    digit: 9,
    multiplier: 1000000000,
    multCode: "1G",
    tolerance: null,
    tolCode: "",
  },
  {
    name: "Emas",
    hex: "#d4af37",
    textColor: "#111827",
    labelText: "#eab308",
    optionBg: "#211d11",
    digit: null,
    multiplier: 0.1,
    multCode: "0.1",
    tolerance: 5,
    tolCode: "5%",
  },
  {
    name: "Perak",
    hex: "#c0c0c0",
    textColor: "#111827",
    labelText: "#d1d5db",
    optionBg: "#1b1e24",
    digit: null,
    multiplier: 0.01,
    multCode: "0.01",
    tolerance: 10,
    tolCode: "10%",
  },
];

const eia96Values = [
  100, 102, 105, 107, 110, 113, 115, 118, 121, 124, 127, 130, 133, 137, 140,
  143, 147, 150, 154, 158, 162, 165, 169, 174, 178, 182, 187, 191, 196, 200,
  205, 210, 215, 221, 226, 232, 237, 243, 249, 255, 261, 267, 274, 280, 287,
  294, 301, 309, 316, 324, 332, 340, 348, 357, 365, 374, 383, 392, 402, 412,
  422, 432, 442, 453, 464, 475, 487, 499, 511, 523, 536, 549, 562, 576, 590,
  604, 619, 634, 649, 665, 681, 698, 715, 732, 750, 768, 787, 806, 825, 845,
  866, 887, 909, 931, 953, 976,
];

const eia96Multipliers = {
  Z: 0.001,
  Y: 0.01,
  R: 0.01,
  X: 0.1,
  S: 0.1,
  A: 1,
  B: 10,
  H: 10,
  C: 100,
  D: 1000,
  E: 10000,
  F: 100000,
};

function cleanNumber(num) {
  return Number(num.toPrecision(6)).toString();
}

function formatMultiplier(val) {
  if (val >= 1000000000) return cleanNumber(val / 1000000000) + "G";
  if (val >= 1000000) return cleanNumber(val / 1000000) + "M";
  if (val >= 1000) return cleanNumber(val / 1000) + "k";
  return cleanNumber(val);
}

function formatOhms(ohms) {
  if (ohms === 0) return "0 Ω";
  if (ohms >= 1e9) return cleanNumber(ohms / 1e9) + " GΩ";
  if (ohms >= 1e6) return cleanNumber(ohms / 1e6) + " MΩ";
  if (ohms >= 1e3) return cleanNumber(ohms / 1e3) + " kΩ";
  return cleanNumber(ohms) + " Ω";
}

function parseResistanceInput(rawText, unitSetting) {
  let cleaned = String(rawText || "")
    .trim()
    .toLowerCase()
    .replace(/,/g, ".")
    .replace(/ohm|ω/g, "")
    .trim();

  if (!cleaned) return null;

  const shorthandMatch = cleaned.match(/^(\d+)([rkmg])(\d+)$/);
  if (shorthandMatch) {
    const [, whole, prefix, frac] = shorthandMatch;
    const num = parseFloat(`${whole}.${frac}`);
    const prefixMap = { r: 1, k: 1e3, m: 1e6, g: 1e9 };
    if (isNaN(num) || num <= 0) return null;
    return num * prefixMap[prefix];
  }

  const standardMatch = cleaned.match(/^(\d+(?:\.\d+)?)\s*([rkmg])?$/);
  if (!standardMatch) return null;

  const num = parseFloat(standardMatch[1]);
  const suffix = standardMatch[2];
  if (isNaN(num) || num <= 0) return null;

  if (suffix) {
    const suffixMap = { r: 1, k: 1e3, m: 1e6, g: 1e9 };
    return num * suffixMap[suffix];
  }

  if (unitSetting !== "auto") {
    return num * Number(unitSetting);
  }

  return num;
}

function initKebabMenu() {
  const trigger = document.getElementById("kebab-trigger");
  const menu = document.getElementById("kebab-menu");
  if (!trigger || !menu || trigger.dataset.initialized === "true") return;
  trigger.dataset.initialized = "true";

  function closeMenu() {
    menu.classList.remove("open");
    trigger.setAttribute("aria-expanded", "false");
  }

  function openMenu() {
    menu.classList.add("open");
    trigger.setAttribute("aria-expanded", "true");
  }

  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = menu.classList.contains("open");
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target) && !trigger.contains(e.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) {
      closeMenu();
      trigger.focus();
    }
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      closeMenu();
    });
  });
}

function initCopyrightYear() {
  const yearEl = document.getElementById("copyright-year");
  if (!yearEl || yearEl.dataset.initialized === "true") return;
  yearEl.dataset.initialized = "true";
  const startYear = 2026;
  const currentYear = new Date().getFullYear();
  yearEl.textContent =
    currentYear > startYear ? `${startYear}–${currentYear}` : `${startYear}`;
}

// ============================================================
// 1. HALAMAN BERANDA (index.html)
// ============================================================
function initHomePage() {
  const tbody = document.getElementById("reference-color-tbody");
  if (!tbody || tbody.dataset.initialized === "true") return;
  tbody.dataset.initialized = "true";

  tbody.innerHTML = "";
  resistorColors.forEach((color) => {
    const row = document.createElement("tr");
    const digitText = color.digit !== null ? String(color.digit) : "—";
    const multText =
      color.multiplier !== null
        ? `×${formatMultiplier(color.multiplier)}`
        : "—";
    const tolText = color.tolerance !== null ? `±${color.tolerance}%` : "—";

    row.innerHTML = `
      <td>
        <span class="color-chip">
          <span class="chip-swatch" style="background-color: ${color.hex};"></span>
          <span style="color: ${color.labelText}; font-weight: 700;">${color.name}</span>
        </span>
      </td>
      <td style="color: ${color.labelText}; font-weight: 600;">${digitText}</td>
      <td style="color: ${color.labelText}; font-weight: 600;">${multText}</td>
      <td style="color: ${color.labelText}; font-weight: 600;">${tolText}</td>
    `;
    tbody.appendChild(row);
  });
}

// ============================================================
// 2. HALAMAN PENGUKURAN GELANG WARNA (pengukuran.html)
// ============================================================
function initMeasurementPage() {
  const band1Select = document.getElementById("band1");
  if (!band1Select || band1Select.dataset.initialized === "true") return;
  band1Select.dataset.initialized = "true";

  const modeRadios = document.querySelectorAll('input[name="bandMode"]');
  const band2Select = document.getElementById("band2");
  const band3Select = document.getElementById("band3");
  const groupBand3 = document.getElementById("group-band3");
  const groupTolerance = document.getElementById("group-tolerance");
  const multSelect = document.getElementById("multiplier");
  const tolSelect = document.getElementById("tolerance");

  const searchInput = document.getElementById("resistance-search-input");
  const searchUnit = document.getElementById("resistance-search-unit");
  const searchBtn = document.getElementById("resistance-search-btn");
  const searchFeedback = document.getElementById("search-feedback");
  const quickChips = document.querySelectorAll(".quick-chip");

  const visBand1 = document.getElementById("vis-band1");
  const visBand2 = document.getElementById("vis-band2");
  const visBand3 = document.getElementById("vis-band3");
  const visMult = document.getElementById("vis-multiplier");
  const visTol = document.getElementById("vis-tolerance");

  const resValueText = document.getElementById("resistor-value");
  const resRangeText = document.getElementById("resistor-range");
  const pcbOhmLabel = document.getElementById("pcb-ohm-label");

  const controlConfigs = [
    {
      key: "band1",
      select: band1Select,
      filter: (c) => c.digit !== null && c.digit !== 0,
      codeFn: (c) => String(c.digit),
      labelFn: (c) => `${c.name} (${c.digit})`,
    },
    {
      key: "band2",
      select: band2Select,
      filter: (c) => c.digit !== null,
      codeFn: (c) => String(c.digit),
      labelFn: (c) => `${c.name} (${c.digit})`,
    },
    {
      key: "band3",
      select: band3Select,
      filter: (c) => c.digit !== null,
      codeFn: (c) => String(c.digit),
      labelFn: (c) => `${c.name} (${c.digit})`,
    },
    {
      key: "multiplier",
      select: multSelect,
      filter: (c) => c.multiplier !== null,
      codeFn: (c) => c.multCode,
      labelFn: (c) => `${c.name} (×${formatMultiplier(c.multiplier)})`,
    },
    {
      key: "tolerance",
      select: tolSelect,
      filter: (c) => c.tolerance !== null,
      codeFn: (c) => c.tolCode,
      labelFn: (c) => `${c.name} (±${c.tolerance}%)`,
    },
  ];

  function buildControls() {
    controlConfigs.forEach(({ key, select, filter, codeFn, labelFn }) => {
      const swatchContainer = document.getElementById(`swatches-${key}`);
      if (!select || !swatchContainer) return;
      select.innerHTML = "";
      swatchContainer.innerHTML = "";

      resistorColors.forEach((color, colorIndex) => {
        if (!filter(color)) return;

        const opt = new Option(labelFn(color), String(colorIndex));
        opt.style.color = color.labelText;
        opt.style.backgroundColor = color.optionBg;
        opt.style.fontWeight = "700";
        select.add(opt);

        const codeText = codeFn(color);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "swatch-btn";
        btn.style.backgroundColor = color.hex;
        btn.style.color = color.textColor;
        btn.textContent = codeText;
        btn.title = labelFn(color);
        btn.dataset.colorIndex = String(colorIndex);

        btn.addEventListener("click", () => {
          select.value = String(colorIndex);
          clearSearchFeedback();
          calculateResistor();
        });

        swatchContainer.appendChild(btn);
      });
    });

    band1Select.value = "1";
    band2Select.value = "0";
    band3Select.value = "0";
    multSelect.value = "2";
    tolSelect.value = "10";
  }

  function syncControlColorIndicators(
    key,
    selectEl,
    color,
    selectedIndex,
    codeFn,
  ) {
    const previewEl = document.getElementById(`preview-${key}`);
    const dotEl = document.getElementById(`dot-${key}`);
    const textEl = document.getElementById(`text-${key}`);
    const swatchButtons = document.querySelectorAll(
      `#swatches-${key} .swatch-btn`,
    );

    if (previewEl) {
      previewEl.style.backgroundColor = color.hex;
      previewEl.style.color = color.textColor;
      previewEl.textContent = codeFn(color);
    }

    if (selectEl) {
      selectEl.style.color = color.labelText;
      selectEl.style.backgroundColor = color.optionBg;
      selectEl.style.fontWeight = "700";
      selectEl.style.borderColor =
        color.hex === "#ffffff" ? "#cbd5e1" : color.hex;
    }

    if (dotEl) dotEl.style.backgroundColor = color.hex;
    if (textEl) {
      textEl.textContent = color.name;
      textEl.style.color = color.labelText;
    }

    swatchButtons.forEach((btn) => {
      btn.classList.toggle(
        "selected",
        btn.dataset.colorIndex === String(selectedIndex),
      );
    });
  }

  function calculateResistor() {
    const checkedMode = document.querySelector(
      'input[name="bandMode"]:checked',
    );
    const isFiveBand = checkedMode ? checkedMode.value === "5" : false;

    const c1 = resistorColors[Number(band1Select.value)];
    const c2 = resistorColors[Number(band2Select.value)];
    const c3 = resistorColors[Number(band3Select.value)];
    const cMult = resistorColors[Number(multSelect.value)];
    const cTol = resistorColors[Number(tolSelect.value)];

    if (!c1 || !c2 || !c3 || !cMult || !cTol) return;

    syncControlColorIndicators(
      "band1",
      band1Select,
      c1,
      band1Select.value,
      (c) => String(c.digit),
    );
    syncControlColorIndicators(
      "band2",
      band2Select,
      c2,
      band2Select.value,
      (c) => String(c.digit),
    );
    syncControlColorIndicators(
      "band3",
      band3Select,
      c3,
      band3Select.value,
      (c) => String(c.digit),
    );
    syncControlColorIndicators(
      "multiplier",
      multSelect,
      cMult,
      multSelect.value,
      (c) => c.multCode,
    );
    syncControlColorIndicators(
      "tolerance",
      tolSelect,
      cTol,
      tolSelect.value,
      (c) => c.tolCode,
    );

    if (visBand1) visBand1.setAttribute("fill", c1.hex);
    if (visBand2) visBand2.setAttribute("fill", c2.hex);
    if (visBand3) visBand3.setAttribute("fill", c3.hex);
    if (visMult) visMult.setAttribute("fill", cMult.hex);
    if (visTol) visTol.setAttribute("fill", cTol.hex);

    const baseDigits = isFiveBand
      ? c1.digit * 100 + c2.digit * 10 + c3.digit
      : c1.digit * 10 + c2.digit;

    const totalOhms = baseDigits * cMult.multiplier;
    const tolerancePercent = cTol.tolerance;

    const formattedOhm = formatOhms(totalOhms);
    if (resValueText)
      resValueText.textContent = `${formattedOhm} ±${tolerancePercent}%`;
    if (resRangeText)
      resRangeText.textContent = `Nilai murni: ${formattedOhm} (Toleransi ±${tolerancePercent}%)`;
    if (pcbOhmLabel) pcbOhmLabel.textContent = formattedOhm;
  }

  function updateBandLayout(isFive) {
    if (isFive) {
      if (groupBand3) groupBand3.style.display = "flex";
      if (groupTolerance) groupTolerance.classList.add("full-width");

      if (visBand3) visBand3.style.display = "block";
      if (visBand1) visBand1.setAttribute("x", "160");
      if (visBand2) visBand2.setAttribute("x", "190");
      if (visBand3) visBand3.setAttribute("x", "220");
      if (visMult) visMult.setAttribute("x", "250");
    } else {
      if (groupBand3) groupBand3.style.display = "none";
      if (groupTolerance) groupTolerance.classList.remove("full-width");

      if (visBand3) visBand3.style.display = "none";
      if (visBand1) visBand1.setAttribute("x", "165");
      if (visBand2) visBand2.setAttribute("x", "205");
      if (visMult) visMult.setAttribute("x", "245");
    }
  }

  function findBestBandCombination(targetOhms, isFiveBand) {
    const validMultipliers = resistorColors
      .map((c, idx) => ({ idx, mult: c.multiplier }))
      .filter((item) => item.mult !== null);

    let bestMatch = null;
    let smallestRelError = Infinity;

    const minBase = isFiveBand ? 100 : 10;
    const maxBase = isFiveBand ? 999 : 99;

    validMultipliers.forEach(({ idx: multIdx, mult }) => {
      const rawBase = Math.round(targetOhms / mult);
      if (rawBase < minBase || rawBase > maxBase) return;

      const actualOhms = rawBase * mult;
      const relError = Math.abs(actualOhms - targetOhms) / targetOhms;

      if (relError < smallestRelError) {
        smallestRelError = relError;
        bestMatch = { baseDigits: rawBase, multIdx, actualOhms, relError };
      }
    });

    return bestMatch;
  }

  function showSearchFeedback(htmlMessage, type) {
    if (!searchFeedback) return;
    searchFeedback.innerHTML = htmlMessage;
    searchFeedback.className = `search-feedback ${type}`;
  }

  function clearSearchFeedback() {
    if (!searchFeedback) return;
    searchFeedback.className = "search-feedback";
    searchFeedback.innerHTML = "";
  }

  function formatColoredName(colorObj) {
    return `<span style="color: ${colorObj.labelText}; font-weight: 800; text-decoration: underline; text-decoration-color: ${colorObj.hex}; text-underline-offset: 2px;">${colorObj.name}</span>`;
  }

  function handleSearchResistance() {
    if (!searchInput || !searchUnit) return;
    const targetOhms = parseResistanceInput(
      searchInput.value,
      searchUnit.value,
    );

    if (targetOhms === null) {
      showSearchFeedback(
        "Format tidak valid. Contoh yang benar: 220, 4.7k, 4k7, 10k, atau 1M.",
        "error",
      );
      return;
    }

    if (targetOhms < 0.1 || targetOhms > 999e9) {
      showSearchFeedback(
        "Nilai di luar jangkauan kode warna resistor standar (0.1 Ω – 999 GΩ).",
        "error",
      );
      return;
    }

    const checkedMode = document.querySelector(
      'input[name="bandMode"]:checked',
    );
    const isFiveBand = checkedMode ? checkedMode.value === "5" : false;
    const match = findBestBandCombination(targetOhms, isFiveBand);

    if (!match) {
      showSearchFeedback(
        "Tidak ditemukan kombinasi gelang yang sesuai untuk nilai tersebut.",
        "error",
      );
      return;
    }

    const digitsStr = String(match.baseDigits);
    const d1 = Number(digitsStr[0]);
    const d2 = Number(digitsStr[1]);
    const d3 = isFiveBand ? Number(digitsStr[2]) : 0;

    const idx1 = resistorColors.findIndex(
      (c) => c.digit === d1 && c.digit !== 0,
    );
    const idx2 = resistorColors.findIndex((c) => c.digit === d2);
    const idx3 = resistorColors.findIndex((c) => c.digit === d3);

    if (idx1 !== -1) band1Select.value = String(idx1);
    if (idx2 !== -1) band2Select.value = String(idx2);
    if (isFiveBand && idx3 !== -1) band3Select.value = String(idx3);
    multSelect.value = String(match.multIdx);

    calculateResistor();

    const selectedColors = isFiveBand
      ? [
          resistorColors[Number(band1Select.value)],
          resistorColors[Number(band2Select.value)],
          resistorColors[Number(band3Select.value)],
          resistorColors[Number(multSelect.value)],
        ]
      : [
          resistorColors[Number(band1Select.value)],
          resistorColors[Number(band2Select.value)],
          resistorColors[Number(multSelect.value)],
        ];

    const coloredNamesHtml = selectedColors.map(formatColoredName).join(" – ");

    if (match.relError > 0.0001) {
      showSearchFeedback(
        `Nilai terdekat (${formatOhms(match.actualOhms)}): ${coloredNamesHtml}`,
        "info",
      );
    } else {
      showSearchFeedback(`Kode warna ditemukan: ${coloredNamesHtml}`, "info");
    }
  }

  if (searchBtn) searchBtn.addEventListener("click", handleSearchResistance);
  if (searchInput) {
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleSearchResistance();
      }
    });
  }

  quickChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      if (!searchInput || !searchUnit) return;
      searchInput.value = chip.dataset.val;
      searchUnit.value = "auto";
      handleSearchResistance();
    });
  });

  modeRadios.forEach((radio) => {
    radio.addEventListener("change", (e) => {
      const isFive = e.target.value === "5";
      updateBandLayout(isFive);
      if (searchInput && searchInput.value.trim()) {
        handleSearchResistance();
      } else {
        calculateResistor();
      }
    });
  });

  [band1Select, band2Select, band3Select, multSelect, tolSelect].forEach(
    (select) => {
      if (!select) return;
      select.addEventListener("change", () => {
        clearSearchFeedback();
        calculateResistor();
      });
    },
  );

  buildControls();
  updateBandLayout(false);
  calculateResistor();
}

// ============================================================
// 3. HALAMAN RESISTOR SMD (smd.html)
// ============================================================
function initSmdPage() {
  const codeInput = document.getElementById("smd-code-input");
  if (!codeInput || codeInput.dataset.initialized === "true") return;
  codeInput.dataset.initialized = "true";

  const formatRadios = document.querySelectorAll('input[name="smdFormatMode"]');
  const decodeBtn = document.getElementById("smd-decode-btn");
  const decodeFeedback = document.getElementById("smd-decode-feedback");

  const ohmInput = document.getElementById("smd-ohm-input");
  const ohmUnit = document.getElementById("smd-ohm-unit");
  const encodeBtn = document.getElementById("smd-encode-btn");
  const encodeFeedback = document.getElementById("smd-encode-feedback");

  const codeChips = document.querySelectorAll(".smd-code-chip");
  const ohmChips = document.querySelectorAll(".smd-ohm-chip");

  const smdBodyCode = document.getElementById("smd-body-code");
  const smdPcbOhmLabel = document.getElementById("smd-pcb-ohm-label");
  const smdValueText = document.getElementById("smd-resistor-value");
  const smdRangeText = document.getElementById("smd-resistor-range");

  const outCode3 = document.getElementById("out-code-3digit");
  const subCode3 = document.getElementById("sub-code-3digit");
  const outCode4 = document.getElementById("out-code-4digit");
  const subCode4 = document.getElementById("sub-code-4digit");
  const outCodeEia = document.getElementById("out-code-eia96");
  const subCodeEia = document.getElementById("sub-code-eia96");

  function decodeSmdCode(rawCode, forcedMode) {
    const code = String(rawCode || "")
      .trim()
      .toUpperCase();
    if (!code) {
      return { error: "Masukkan kode yang tertera pada bodi resistor SMD." };
    }

    if (/^0{1,4}$/.test(code)) {
      return {
        code,
        ohms: 0,
        tolerance: "Jumper",
        formatLabel: "Jumper 0 Ω",
        detail: "Penghubung jalur (Zero-Ohm Link)",
      };
    }

    const letterDecimalMatch = code.match(/^(\d*)([RKM])(\d+)$/);
    if (
      letterDecimalMatch &&
      (forcedMode === "auto" ||
        forcedMode === "3digit" ||
        forcedMode === "4digit")
    ) {
      const [, wholePart, letter, fracPart] = letterDecimalMatch;
      const numericVal = parseFloat(`${wholePart || "0"}.${fracPart}`);
      const multMap = { R: 1, K: 1e3, M: 1e6 };
      const ohms = numericVal * multMap[letter];
      const isFourChar = code.length >= 4;
      return {
        code,
        ohms,
        tolerance: isFourChar ? "±1%" : "±5%",
        formatLabel: `Notasi Desimal (${letter})`,
        detail: `Huruf '${letter}' sebagai titik desimal (${numericVal} × ${formatMultiplier(multMap[letter])} Ω)`,
      };
    }

    const eiaMatch = code.match(/^(0[1-9]|[1-8][0-9]|9[0-6])([ZYRXSABHCDEF])$/);
    if (eiaMatch && (forcedMode === "auto" || forcedMode === "eia96")) {
      const idx = parseInt(eiaMatch[1], 10) - 1;
      const multLetter = eiaMatch[2];
      const baseVal = eia96Values[idx];
      const mult = eia96Multipliers[multLetter];
      const ohms = baseVal * mult;
      return {
        code,
        ohms,
        tolerance: "±1%",
        formatLabel: "EIA-96 (1% Presisi)",
        detail: `Kode ${eiaMatch[1]} = ${baseVal} × pengali '${multLetter}' (${mult})`,
      };
    }

    if (
      /^\d{3}$/.test(code) &&
      (forcedMode === "auto" || forcedMode === "3digit")
    ) {
      const digits = parseInt(code.slice(0, 2), 10);
      const exp = parseInt(code[2], 10);
      const mult = Math.pow(10, exp);
      const ohms = digits * mult;
      return {
        code,
        ohms,
        tolerance: "±5%",
        formatLabel: "3 Digit Standar",
        detail: `Digit: ${digits} × 10^${exp} (${formatOhms(mult)})`,
      };
    }

    if (
      /^\d{4}$/.test(code) &&
      (forcedMode === "auto" || forcedMode === "4digit")
    ) {
      const digits = parseInt(code.slice(0, 3), 10);
      const exp = parseInt(code[3], 10);
      const mult = Math.pow(10, exp);
      const ohms = digits * mult;
      return {
        code,
        ohms,
        tolerance: "±1%",
        formatLabel: "4 Digit Presisi",
        detail: `Digit: ${digits} × 10^${exp} (${formatOhms(mult)})`,
      };
    }

    return {
      error: `Kode "${code}" tidak dikenali pada mode yang dipilih. Coba mode Otomatis atau periksa kembali kode (contoh: 103, 4702, 4R7, 01C).`,
    };
  }

  function encodeOhmsToSmd(ohms) {
    if (ohms === 0) {
      return {
        code3: "000",
        sub3: "Jumper 0 Ω",
        code4: "0000",
        sub4: "Jumper 0 Ω",
        codeEia: "—",
        subEia: "Tidak berlaku untuk 0 Ω",
      };
    }

    let code3 = "—";
    let sub3 = "Di luar jangkauan";
    if (ohms < 10) {
      const str = cleanNumber(ohms);
      if (str.includes(".")) {
        const [w, f] = str.split(".");
        code3 = `${w === "0" ? "" : w}R${f.slice(0, 2)}`;
        sub3 = "Notasi huruf R";
      } else {
        code3 = `${str}R0`;
        sub3 = "Notasi huruf R";
      }
    } else {
      const exp3 = Math.floor(Math.log10(ohms)) - 1;
      if (exp3 >= 0 && exp3 <= 9) {
        const sig2 = Math.round(ohms / Math.pow(10, exp3));
        if (sig2 >= 10 && sig2 <= 99) {
          code3 = `${sig2}${exp3}`;
          sub3 = `Aktual: ${formatOhms(sig2 * Math.pow(10, exp3))}`;
        }
      }
    }

    let code4 = "—";
    let sub4 = "Di luar jangkauan";
    if (ohms < 100) {
      const str = cleanNumber(ohms);
      if (str.includes(".")) {
        const [w, f] = str.split(".");
        code4 = `${w === "0" ? "" : w}R${f.slice(0, 3)}`;
        sub4 = "Notasi huruf R";
      } else {
        code4 = `${str}R0`;
        sub4 = "Notasi huruf R";
      }
    } else {
      const exp4 = Math.floor(Math.log10(ohms)) - 2;
      if (exp4 >= 0 && exp4 <= 9) {
        const sig3 = Math.round(ohms / Math.pow(10, exp4));
        if (sig3 >= 100 && sig3 <= 999) {
          code4 = `${sig3}${exp4}`;
          sub4 = `Aktual: ${formatOhms(sig3 * Math.pow(10, exp4))}`;
        }
      }
    }

    const preferredLetters = ["Z", "Y", "X", "A", "B", "C", "D", "E", "F"];
    let bestEia = null;
    let smallestErr = Infinity;

    preferredLetters.forEach((letter) => {
      const mult = eia96Multipliers[letter];
      eia96Values.forEach((baseVal, idx) => {
        const candidateOhms = baseVal * mult;
        const err = Math.abs(candidateOhms - ohms) / ohms;
        if (err < smallestErr) {
          smallestErr = err;
          const numCode = String(idx + 1).padStart(2, "0");
          bestEia = {
            code: `${numCode}${letter}`,
            actualOhms: candidateOhms,
            err,
          };
        }
      });
    });

    let codeEia = "—";
    let subEia = "Tidak tersedia";
    if (bestEia && bestEia.err <= 0.02) {
      codeEia = bestEia.code;
      subEia =
        bestEia.err < 0.0001
          ? "Cocok presisi (1%)"
          : `Terdekat: ${formatOhms(bestEia.actualOhms)}`;
    } else if (bestEia) {
      codeEia = bestEia.code;
      subEia = `Pendekatan: ${formatOhms(bestEia.actualOhms)}`;
    }

    return { code3, sub3, code4, sub4, codeEia, subEia };
  }

  function updateSummaryCards(ohms) {
    const encoded = encodeOhmsToSmd(ohms);
    if (outCode3) outCode3.textContent = encoded.code3;
    if (subCode3) subCode3.textContent = encoded.sub3;
    if (outCode4) outCode4.textContent = encoded.code4;
    if (subCode4) subCode4.textContent = encoded.sub4;
    if (outCodeEia) outCodeEia.textContent = encoded.codeEia;
    if (subCodeEia) subCodeEia.textContent = encoded.subEia;
    return encoded;
  }

  function handleDecodeSmd() {
    const checkedMode = document.querySelector(
      'input[name="smdFormatMode"]:checked',
    );
    const mode = checkedMode ? checkedMode.value : "auto";
    const result = decodeSmdCode(codeInput.value, mode);

    if (result.error) {
      if (decodeFeedback) {
        decodeFeedback.textContent = result.error;
        decodeFeedback.className = "search-feedback error";
      }
      return;
    }

    if (decodeFeedback) {
      decodeFeedback.textContent = `Terbaca (${result.formatLabel}): ${formatOhms(result.ohms)}`;
      decodeFeedback.className = "search-feedback info";
    }

    const formattedOhm = formatOhms(result.ohms);
    if (smdBodyCode) smdBodyCode.textContent = result.code;
    if (smdPcbOhmLabel) smdPcbOhmLabel.textContent = formattedOhm;
    if (smdValueText) {
      smdValueText.textContent =
        result.tolerance === "Jumper"
          ? "0 Ω (Jumper)"
          : `${formattedOhm} ${result.tolerance}`;
    }
    if (smdRangeText) {
      smdRangeText.textContent = `${result.formatLabel} • ${result.detail}`;
    }

    updateSummaryCards(result.ohms);
  }

  function handleEncodeSmd() {
    if (!ohmInput || !ohmUnit) return;
    const targetOhms = parseResistanceInput(ohmInput.value, ohmUnit.value);
    if (targetOhms === null) {
      if (encodeFeedback) {
        encodeFeedback.textContent =
          "Format nilai tidak valid. Contoh: 220, 4.7k, 4k7, 10k, atau 1M.";
        encodeFeedback.className = "search-feedback error";
      }
      return;
    }

    if (targetOhms < 0.001 || targetOhms > 999e9) {
      if (encodeFeedback) {
        encodeFeedback.textContent =
          "Nilai di luar jangkauan standar resistor SMD.";
        encodeFeedback.className = "search-feedback error";
      }
      return;
    }

    const encoded = updateSummaryCards(targetOhms);
    const chosenCode = encoded.code3 !== "—" ? encoded.code3 : encoded.code4;

    if (encodeFeedback) {
      encodeFeedback.textContent = `Kode untuk ${formatOhms(targetOhms)} → 3 Digit: ${encoded.code3} | 4 Digit: ${encoded.code4} | EIA-96: ${encoded.codeEia}`;
      encodeFeedback.className = "search-feedback info";
    }

    if (chosenCode !== "—") {
      codeInput.value = chosenCode;
      if (smdBodyCode) smdBodyCode.textContent = chosenCode;
      if (smdPcbOhmLabel) smdPcbOhmLabel.textContent = formatOhms(targetOhms);
      if (smdValueText)
        smdValueText.textContent = `${formatOhms(targetOhms)} ±5%`;
      if (smdRangeText) {
        smdRangeText.textContent = `Hasil konversi nilai ke kode bodi SMD (${chosenCode})`;
      }
    }
  }

  if (decodeBtn) decodeBtn.addEventListener("click", handleDecodeSmd);
  codeInput.addEventListener("input", () => {
    codeInput.value = codeInput.value.toUpperCase();
    if (codeInput.value.trim()) {
      handleDecodeSmd();
    }
  });
  codeInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleDecodeSmd();
    }
  });

  if (encodeBtn) encodeBtn.addEventListener("click", handleEncodeSmd);
  if (ohmInput) {
    ohmInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleEncodeSmd();
      }
    });
  }

  formatRadios.forEach((radio) => {
    radio.addEventListener("change", handleDecodeSmd);
  });

  codeChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      codeInput.value = chip.dataset.code;
      handleDecodeSmd();
    });
  });

  ohmChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      if (!ohmInput || !ohmUnit) return;
      ohmInput.value = chip.dataset.val;
      ohmUnit.value = "auto";
      handleEncodeSmd();
    });
  });

  handleDecodeSmd();
}

// ============================================================
// 4. HALAMAN TRANSISTOR & MOSFET (transistor.html)
// ============================================================
function initTransistorPage() {
  const codeInput = document.getElementById("tr-code-input");
  if (!codeInput || codeInput.dataset.initialized === "true") return;
  codeInput.dataset.initialized = "true";

  const pcbInput = document.getElementById("tr-pcb-input");
  const pcbInlineWrap = document.getElementById("pcb-inline-wrap");
  const codeBtn = document.getElementById("tr-code-btn");
  const clearBtn = document.getElementById("tr-clear-btn");
  const filterChips = document.querySelectorAll(
    ".filter-chip:not(.ic-filter-chip)",
  );
  const codeChips = document.querySelectorAll(".tr-code-chip");
  const codeFeedback = document.getElementById("tr-code-feedback");
  const matchSuggestions = document.getElementById("tr-match-suggestions");
  const catalogCountEl = document.getElementById("tr-catalog-count");

  const pkgLabel = document.getElementById("tr-pkg-label");
  const pkgTo92 = document.getElementById("pkg-to92");
  const pkgTo220 = document.getElementById("pkg-to220");
  const pkgTo3 = document.getElementById("pkg-to3");

  const pinBadge2 = document.getElementById("pin-badge-2");
  const pinCircle1 = document.getElementById("pin-circle-1");
  const pinCircle2 = document.getElementById("pin-circle-2");
  const pinCircle3 = document.getElementById("pin-circle-3");
  const pinLbl1 = document.getElementById("pin-lbl-1");
  const pinLbl2 = document.getElementById("pin-lbl-2");
  const pinLbl3 = document.getElementById("pin-lbl-3");
  const pinOrderCaption = document.getElementById("pin-order-caption");

  const schBjtGroup = document.getElementById("sch-bjt-group");
  const schMosfetGroup = document.getElementById("sch-mosfet-group");
  const schLblCtrl = document.getElementById("sch-lbl-ctrl");
  const schLblMain1 = document.getElementById("sch-lbl-main1");
  const schLblMain2 = document.getElementById("sch-lbl-main2");

  const pcbBadge = document.getElementById("tr-pcb-badge");
  const arrowNpn = document.getElementById("tr-arrow-npn");
  const arrowPnp = document.getElementById("tr-arrow-pnp");
  const mosArrowNch = document.getElementById("mos-arrow-nch");
  const mosArrowPch = document.getElementById("mos-arrow-pch");
  const resultBox = document.getElementById("tr-result-box");
  const accuracyBadge = document.getElementById("tr-accuracy-badge");
  const resultType = document.getElementById("tr-result-type");
  const resultDetail = document.getElementById("tr-result-detail");

  const specLbl1 = document.getElementById("spec-lbl-1");
  const specLbl2 = document.getElementById("spec-lbl-2");
  const specLbl3 = document.getElementById("spec-lbl-3");
  const specLbl4 = document.getElementById("spec-lbl-4");

  const specPolarity = document.getElementById("spec-polarity");
  const specPinout = document.getElementById("spec-pinout");
  const specVi = document.getElementById("spec-vi");
  const specPh = document.getElementById("spec-ph");

  let activeTypeFilter = "ALL";

  const pinColorMap = {
    B: { stroke: "#facc15", fill: "rgba(250, 204, 21, 0.22)", text: "#facc15" },
    C: { stroke: "#38bdf8", fill: "rgba(56, 189, 248, 0.22)", text: "#38bdf8" },
    E: { stroke: "#4ade80", fill: "rgba(74, 222, 128, 0.22)", text: "#4ade80" },
    G: { stroke: "#facc15", fill: "rgba(250, 204, 21, 0.22)", text: "#facc15" },
    D: { stroke: "#38bdf8", fill: "rgba(56, 189, 248, 0.22)", text: "#38bdf8" },
    S: { stroke: "#4ade80", fill: "rgba(74, 222, 128, 0.22)", text: "#4ade80" },
  };

  const transistorCatalog = {
    BC107: {
      type: "NPN",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "45V",
      ic: "0.1A",
      pd: "0.3W",
      hfe: "110–450",
      note: "Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC108: {
      type: "NPN",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "20V",
      ic: "0.1A",
      pd: "0.3W",
      hfe: "110–800",
      note: "Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC109: {
      type: "NPN",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "20V",
      ic: "0.1A",
      pd: "0.3W",
      hfe: "200–800",
      note: "Low-Noise • Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC140: {
      type: "NPN",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "40V",
      ic: "1A",
      pd: "0.6W",
      hfe: "40–400",
      note: "Driver/Umum • Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC141: {
      type: "NPN",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "60V",
      ic: "1A",
      pd: "0.6W",
      hfe: "40–400",
      note: "Driver/Umum • Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC147: {
      type: "NPN",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "45V",
      ic: "0.1A",
      pd: "0.3W",
      hfe: "110–450",
      note: "Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC167: {
      type: "NPN",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "45V",
      ic: "0.1A",
      pd: "0.3W",
      hfe: "110–450",
      note: "Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC171: {
      type: "NPN",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "45V",
      ic: "0.1A",
      pd: "0.3W",
      hfe: "110–450",
      note: "Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC337: {
      type: "NPN",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "45V",
      ic: "0.8A",
      pd: "0.62W",
      hfe: "100–600",
      note: "Driver/Umum • Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC338: {
      type: "NPN",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "25V",
      ic: "0.8A",
      pd: "0.62W",
      hfe: "100–600",
      note: "Driver/Umum • Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC547: {
      type: "NPN",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "45V",
      ic: "0.1A",
      pd: "0.5W",
      hfe: "110–800",
      note: "Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC548: {
      type: "NPN",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "30V",
      ic: "0.1A",
      pd: "0.5W",
      hfe: "110–800",
      note: "Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC549: {
      type: "NPN",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "30V",
      ic: "0.1A",
      pd: "0.5W",
      hfe: "200–800",
      note: "Low-Noise • Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC550: {
      type: "NPN",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "45V",
      ic: "0.1A",
      pd: "0.5W",
      hfe: "200–800",
      note: "Low-Noise Audio • Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC635: {
      type: "NPN",
      pkg: "TO-92",
      pins: ["E", "C", "B"],
      vceo: "45V",
      ic: "1A",
      pd: "0.83W",
      hfe: "40–250",
      note: "Kaki 1-2-3 (sisi datar depan): E – C – B",
    },
    BC636: {
      type: "NPN",
      pkg: "TO-92",
      pins: ["E", "C", "B"],
      vceo: "60V",
      ic: "1A",
      pd: "0.83W",
      hfe: "40–250",
      note: "Kaki 1-2-3 (sisi datar depan): E – C – B",
    },
    BC637: {
      type: "NPN",
      pkg: "TO-92",
      pins: ["E", "C", "B"],
      vceo: "60V",
      ic: "1A",
      pd: "0.83W",
      hfe: "40–160",
      note: "Kaki 1-2-3 (sisi datar depan): E – C – B",
    },
    BC639: {
      type: "NPN",
      pkg: "TO-92",
      pins: ["E", "C", "B"],
      vceo: "80V",
      ic: "1A",
      pd: "0.83W",
      hfe: "40–160",
      note: "Kaki 1-2-3 (sisi datar depan): E – C – B",
    },
    "2N2222": {
      type: "NPN",
      pkg: "TO-92",
      pins: ["E", "B", "C"],
      vceo: "40V",
      ic: "0.8A",
      pd: "0.62W",
      hfe: "100–300",
      note: "Switching/Umum • Kaki 1-2-3 (sisi datar depan): E – B – C",
    },
    "2N2222A": {
      type: "NPN",
      pkg: "TO-92",
      pins: ["E", "B", "C"],
      vceo: "40V",
      ic: "0.8A",
      pd: "0.62W",
      hfe: "100–300",
      note: "Switching/Umum • Kaki 1-2-3 (sisi datar depan): E – B – C",
    },
    "2N3904": {
      type: "NPN",
      pkg: "TO-92",
      pins: ["E", "B", "C"],
      vceo: "40V",
      ic: "0.2A",
      pd: "0.62W",
      hfe: "100–300",
      note: "Switching/Umum • Kaki 1-2-3 (sisi datar depan): E – B – C",
    },
    "2N3055": {
      type: "NPN",
      pkg: "TO-3",
      pins: ["B", "C", "E"],
      vceo: "60V",
      ic: "15A",
      pd: "115W",
      hfe: "20–70",
      note: "Power/Audio Kaleng TO-3 • Pin Kiri = B, Pin Kanan = E, Bodi Metal = C",
    },
    TIP3055: {
      type: "NPN",
      pkg: "TO-3",
      pins: ["B", "C", "E"],
      vceo: "60V",
      ic: "15A",
      pd: "90W",
      hfe: "20–70",
      note: "Power/Audio Kaleng TO-3 • Pin Kiri = B, Pin Kanan = E, Bodi Metal = C",
    },
    "2SC1815": {
      type: "NPN",
      pkg: "TO-92",
      pins: ["E", "C", "B"],
      vceo: "50V",
      ic: "0.15A",
      pd: "0.4W",
      hfe: "70–700",
      note: "Alias C1815 • Audio/Umum • Kaki 1-2-3 (tulisan depan): E – C – B",
      aliases: ["C1815"],
    },
    "2SC945": {
      type: "NPN",
      pkg: "TO-92",
      pins: ["E", "C", "B"],
      vceo: "50V",
      ic: "0.15A",
      pd: "0.4W",
      hfe: "90–600",
      note: "Alias C945 • Audio/Umum • Kaki 1-2-3 (tulisan depan): E – C – B",
      aliases: ["C945"],
    },
    "2SD882": {
      type: "NPN",
      pkg: "TO-126",
      pins: ["E", "C", "B"],
      vceo: "30V",
      ic: "3A",
      pd: "10W",
      hfe: "60–400",
      note: "Alias D882 • Switching/Audio • Kaki 1-2-3: E – C – B",
      aliases: ["D882"],
    },
    TIP31: {
      type: "NPN",
      pkg: "TO-220",
      pins: ["B", "C", "E"],
      vceo: "40V",
      ic: "3A",
      pd: "40W",
      hfe: "10–50",
      note: "Audio/Power • Kaki 1-2-3 (tulisan depan): B – C – E",
      aliases: ["TIP31C"],
    },
    TIP41: {
      type: "NPN",
      pkg: "TO-220",
      pins: ["B", "C", "E"],
      vceo: "40V",
      ic: "6A",
      pd: "65W",
      hfe: "15–75",
      note: "Audio/Power • Kaki 1-2-3 (tulisan depan): B – C – E",
      aliases: ["TIP41C"],
    },
    BD139: {
      type: "NPN",
      pkg: "TO-126",
      pins: ["E", "C", "B"],
      vceo: "80V",
      ic: "1.5A",
      pd: "12.5W",
      hfe: "40–250",
      note: "Driver Audio/Umum • Kaki 1-2-3 (tulisan depan): E – C – B",
    },
    BD135: {
      type: "NPN",
      pkg: "TO-126",
      pins: ["E", "C", "B"],
      vceo: "45V",
      ic: "1.5A",
      pd: "12.5W",
      hfe: "40–250",
      note: "Driver Audio/Umum • Kaki 1-2-3 (tulisan depan): E – C – B",
    },
    MJE340: {
      type: "NPN",
      pkg: "TO-126",
      pins: ["E", "C", "B"],
      vceo: "300V",
      ic: "0.5A",
      pd: "20W",
      hfe: "30–240",
      note: "HV/Audio VAS • Kaki 1-2-3 (tulisan depan): E – C – B",
    },
    "2SC5200": {
      type: "NPN",
      pkg: "TO-3P",
      pins: ["B", "C", "E"],
      vceo: "230V",
      ic: "15A",
      pd: "150W",
      hfe: "55–160",
      note: "Alias C5200 • Final Audio Power • Kaki 1-2-3: B – C – E",
      aliases: ["C5200"],
    },
    "2SC5198": {
      type: "NPN",
      pkg: "TO-3P",
      pins: ["B", "C", "E"],
      vceo: "140V",
      ic: "10A",
      pd: "100W",
      hfe: "80–160",
      note: "Alias C5198 • Final Audio • Kaki 1-2-3: B – C – E",
      aliases: ["C5198"],
    },
    "2SC2240": {
      type: "NPN",
      pkg: "TO-92",
      pins: ["E", "C", "B"],
      vceo: "120V",
      ic: "0.1A",
      pd: "0.3W",
      hfe: "200–700",
      note: "Alias C2240 • Audio Preamp Low-Noise • Kaki 1-2-3: E – C – B",
      aliases: ["C2240"],
    },
    MJE15032: {
      type: "NPN",
      pkg: "TO-220",
      pins: ["B", "C", "E"],
      vceo: "250V",
      ic: "8A",
      pd: "50W",
      hfe: "50–200",
      note: "Audio Driver HV • Kaki 1-2-3 (tulisan depan): B – C – E",
    },
    13003: {
      type: "NPN",
      pkg: "TO-126",
      pins: ["B", "C", "E"],
      vceo: "400V",
      ic: "1.5A",
      pd: "14W",
      hfe: "8–40",
      note: "Switching SMPS • Kaki 1-2-3 (tulisan depan): B – C – E",
      aliases: ["MJE13003"],
    },
    13007: {
      type: "NPN",
      pkg: "TO-220",
      pins: ["B", "C", "E"],
      vceo: "400V",
      ic: "8A",
      pd: "80W",
      hfe: "8–60",
      note: "Switching SMPS/PSU • Kaki 1-2-3 (tulisan depan): B – C – E",
      aliases: ["MJE13007"],
    },
    13009: {
      type: "NPN",
      pkg: "TO-220",
      pins: ["B", "C", "E"],
      vceo: "400V",
      ic: "12A",
      pd: "100W",
      hfe: "8–60",
      note: "Switching SMPS • Kaki 1-2-3 (tulisan depan): B – C – E",
      aliases: ["MJE13009"],
    },
    "2SD718": {
      type: "NPN",
      pkg: "TO-3P",
      pins: ["B", "C", "E"],
      vceo: "120V",
      ic: "8A",
      pd: "80W",
      hfe: "55–160",
      note: "Alias D718 (NPN JIS) • Audio/Power • Kaki 1-2-3: B – C – E",
      aliases: ["D718"],
    },
    BC157: {
      type: "PNP",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "45V",
      ic: "0.1A",
      pd: "0.3W",
      hfe: "75–500",
      note: "Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC158: {
      type: "PNP",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "30V",
      ic: "0.1A",
      pd: "0.3W",
      hfe: "75–800",
      note: "Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC159: {
      type: "PNP",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "20V",
      ic: "0.1A",
      pd: "0.3W",
      hfe: "240–800",
      note: "Low-Noise • Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC177: {
      type: "PNP",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "45V",
      ic: "0.1A",
      pd: "0.3W",
      hfe: "75–500",
      note: "Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC178: {
      type: "PNP",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "30V",
      ic: "0.1A",
      pd: "0.3W",
      hfe: "75–800",
      note: "Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC179: {
      type: "PNP",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "20V",
      ic: "0.1A",
      pd: "0.3W",
      hfe: "240–800",
      note: "Low-Noise • Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC204: {
      type: "PNP",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "45V",
      ic: "0.1A",
      pd: "0.3W",
      hfe: "110–450",
      note: "Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC207: {
      type: "PNP",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "45V",
      ic: "0.1A",
      pd: "0.3W",
      hfe: "110–450",
      note: "Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC212: {
      type: "PNP",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "50V",
      ic: "0.1A",
      pd: "0.3W",
      hfe: "90–460",
      note: "Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC213: {
      type: "PNP",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "30V",
      ic: "0.1A",
      pd: "0.3W",
      hfe: "90–460",
      note: "Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC251: {
      type: "PNP",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "45V",
      ic: "0.1A",
      pd: "0.3W",
      hfe: "110–450",
      note: "Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC256: {
      type: "PNP",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "30V",
      ic: "0.1A",
      pd: "0.3W",
      hfe: "75–800",
      note: "Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC307: {
      type: "PNP",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "45V",
      ic: "0.1A",
      pd: "0.3W",
      hfe: "75–500",
      note: "Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC308: {
      type: "PNP",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "30V",
      ic: "0.1A",
      pd: "0.3W",
      hfe: "75–800",
      note: "Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC327: {
      type: "PNP",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "45V",
      ic: "0.8A",
      pd: "0.62W",
      hfe: "100–600",
      note: "Driver/Umum • Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC516: {
      type: "PNP",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "30V",
      ic: "0.5A",
      pd: "0.62W",
      hfe: "1000+",
      note: "Darlington PNP • Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC556: {
      type: "PNP",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "65V",
      ic: "0.1A",
      pd: "0.5W",
      hfe: "110–800",
      note: "Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC557: {
      type: "PNP",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "45V",
      ic: "0.1A",
      pd: "0.5W",
      hfe: "110–800",
      note: "Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC558: {
      type: "PNP",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "30V",
      ic: "0.1A",
      pd: "0.5W",
      hfe: "110–800",
      note: "Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    BC559: {
      type: "PNP",
      pkg: "TO-92",
      pins: ["C", "B", "E"],
      vceo: "30V",
      ic: "0.1A",
      pd: "0.5W",
      hfe: "200–800",
      note: "Low-Noise • Kaki 1-2-3 (sisi datar depan): C – B – E",
    },
    "2N2905": {
      type: "PNP",
      pkg: "TO-39",
      pins: ["E", "B", "C"],
      vceo: "60V",
      ic: "0.6A",
      pd: "0.6W",
      hfe: "100–300",
      note: "Switching/Umum • Kaki 1-2-3: E – B – C",
    },
    "2N2907": {
      type: "PNP",
      pkg: "TO-92",
      pins: ["E", "B", "C"],
      vceo: "60V",
      ic: "0.6A",
      pd: "0.62W",
      hfe: "100–300",
      note: "Switching/Umum • Kaki 1-2-3 (sisi datar depan): E – B – C",
    },
    "2N3906": {
      type: "PNP",
      pkg: "TO-92",
      pins: ["E", "B", "C"],
      vceo: "40V",
      ic: "0.2A",
      pd: "0.62W",
      hfe: "100–300",
      note: "Switching/Umum • Kaki 1-2-3 (sisi datar depan): E – B – C",
    },
    "2SA1015": {
      type: "PNP",
      pkg: "TO-92",
      pins: ["E", "C", "B"],
      vceo: "50V",
      ic: "0.15A",
      pd: "0.4W",
      hfe: "70–700",
      note: "Alias A1015 • Audio/Umum • Kaki 1-2-3 (tulisan depan): E – C – B",
      aliases: ["A1015"],
    },
    "2SA733": {
      type: "PNP",
      pkg: "TO-92",
      pins: ["E", "C", "B"],
      vceo: "50V",
      ic: "0.15A",
      pd: "0.4W",
      hfe: "90–600",
      note: "Alias A733 • Audio/Umum • Kaki 1-2-3 (tulisan depan): E – C – B",
      aliases: ["A733"],
    },
    "2SB772": {
      type: "PNP",
      pkg: "TO-126",
      pins: ["E", "C", "B"],
      vceo: "30V",
      ic: "3A",
      pd: "10W",
      hfe: "60–400",
      note: "Alias B772 • Switching/Audio • Kaki 1-2-3: E – C – B",
      aliases: ["B772"],
    },
    TIP30: {
      type: "PNP",
      pkg: "TO-220",
      pins: ["B", "C", "E"],
      vceo: "40V",
      ic: "1A",
      pd: "15W",
      hfe: "15–75",
      note: "Audio/Power • Kaki 1-2-3 (tulisan depan): B – C – E",
      aliases: ["TIP30C"],
    },
    TIP32: {
      type: "PNP",
      pkg: "TO-220",
      pins: ["B", "C", "E"],
      vceo: "40V",
      ic: "3A",
      pd: "40W",
      hfe: "10–50",
      note: "Audio/Power • Kaki 1-2-3 (tulisan depan): B – C – E",
      aliases: ["TIP32C"],
    },
    TIP42: {
      type: "PNP",
      pkg: "TO-220",
      pins: ["B", "C", "E"],
      vceo: "40V",
      ic: "6A",
      pd: "65W",
      hfe: "15–75",
      note: "Audio/Power • Kaki 1-2-3 (tulisan depan): B – C – E",
      aliases: ["TIP42C"],
    },
    BD136: {
      type: "PNP",
      pkg: "TO-126",
      pins: ["E", "C", "B"],
      vceo: "45V",
      ic: "1.5A",
      pd: "12.5W",
      hfe: "40–250",
      note: "Driver Audio/Umum • Kaki 1-2-3 (tulisan depan): E – C – B",
    },
    BD138: {
      type: "PNP",
      pkg: "TO-126",
      pins: ["E", "C", "B"],
      vceo: "60V",
      ic: "1.5A",
      pd: "12.5W",
      hfe: "40–250",
      note: "Driver Audio/Umum • Kaki 1-2-3 (tulisan depan): E – C – B",
    },
    BD140: {
      type: "PNP",
      pkg: "TO-126",
      pins: ["E", "C", "B"],
      vceo: "80V",
      ic: "1.5A",
      pd: "12.5W",
      hfe: "40–250",
      note: "Driver Audio/Umum • Kaki 1-2-3 (tulisan depan): E – C – B",
    },
    BD242: {
      type: "PNP",
      pkg: "TO-220",
      pins: ["B", "C", "E"],
      vceo: "45V",
      ic: "3A",
      pd: "40W",
      hfe: "25–100",
      note: "Audio/Power • Kaki 1-2-3 (tulisan depan): B – C – E",
    },
    BD244: {
      type: "PNP",
      pkg: "TO-220",
      pins: ["B", "C", "E"],
      vceo: "45V",
      ic: "6A",
      pd: "65W",
      hfe: "20–100",
      note: "Audio/Power • Kaki 1-2-3 (tulisan depan): B – C – E",
    },
    MJ2955: {
      type: "PNP",
      pkg: "TO-3",
      pins: ["B", "C", "E"],
      vceo: "60V",
      ic: "15A",
      pd: "115W",
      hfe: "20–70",
      note: "Power/Audio Kaleng TO-3 • Pin Kiri = B, Pin Kanan = E, Bodi Metal = C",
    },
    TIP2955: {
      type: "PNP",
      pkg: "TO-3",
      pins: ["B", "C", "E"],
      vceo: "60V",
      ic: "15A",
      pd: "90W",
      hfe: "20–70",
      note: "Power/Audio Kaleng TO-3 • Pin Kiri = B, Pin Kanan = E, Bodi Metal = C",
    },
    MJE350: {
      type: "PNP",
      pkg: "TO-126",
      pins: ["E", "C", "B"],
      vceo: "300V",
      ic: "0.5A",
      pd: "20W",
      hfe: "30–240",
      note: "HV/Audio VAS • Kaki 1-2-3 (tulisan depan): E – C – B",
    },
    MPSA92: {
      type: "PNP",
      pkg: "TO-92",
      pins: ["E", "B", "C"],
      vceo: "300V",
      ic: "0.5A",
      pd: "0.62W",
      hfe: "25–200",
      note: "HV/Audio VAS • Kaki 1-2-3 (sisi datar depan): E – B – C",
    },
    S8550: {
      type: "PNP",
      pkg: "TO-92",
      pins: ["E", "B", "C"],
      vceo: "25V",
      ic: "1.5A",
      pd: "1W",
      hfe: "85–300",
      note: "Switching/Driver • Kaki 1-2-3 (sisi datar depan): E – B – C",
    },
    S9012: {
      type: "PNP",
      pkg: "TO-92",
      pins: ["E", "B", "C"],
      vceo: "25V",
      ic: "0.5A",
      pd: "0.62W",
      hfe: "64–1000",
      note: "Switching/Audio • Kaki 1-2-3 (sisi datar depan): E – B – C",
    },
    S9015: {
      type: "PNP",
      pkg: "TO-92",
      pins: ["E", "B", "C"],
      vceo: "45V",
      ic: "0.1A",
      pd: "0.62W",
      hfe: "100–1000",
      note: "Audio Low-Noise • Kaki 1-2-3 (sisi datar depan): E – B – C",
    },
    "2SA1943": {
      type: "PNP",
      pkg: "TO-3P",
      pins: ["B", "C", "E"],
      vceo: "230V",
      ic: "15A",
      pd: "150W",
      hfe: "55–160",
      note: "Alias A1943 • Final Audio Power • Kaki 1-2-3: B – C – E",
      aliases: ["A1943"],
    },
    "2SA1941": {
      type: "PNP",
      pkg: "TO-3P",
      pins: ["B", "C", "E"],
      vceo: "140V",
      ic: "10A",
      pd: "100W",
      hfe: "80–160",
      note: "Alias A1941 • Final Audio • Kaki 1-2-3: B – C – E",
      aliases: ["A1941"],
    },
    "2SA970": {
      type: "PNP",
      pkg: "TO-92",
      pins: ["E", "C", "B"],
      vceo: "120V",
      ic: "0.1A",
      pd: "0.3W",
      hfe: "200–700",
      note: "Alias A970 • Audio Preamp Low-Noise • Kaki 1-2-3: E – C – B",
      aliases: ["A970"],
    },
    MJE15033: {
      type: "PNP",
      pkg: "TO-220",
      pins: ["B", "C", "E"],
      vceo: "250V",
      ic: "8A",
      pd: "50W",
      hfe: "50–200",
      note: "Audio Driver HV • Kaki 1-2-3 (tulisan depan): B – C – E",
    },
    "2N7000": {
      type: "MOSFET",
      channel: "N-CH",
      pkg: "TO-92",
      pins: ["S", "G", "D"],
      vceo: "60V",
      ic: "0.2A",
      pd: "0.4W",
      hfe: "5Ω Rds",
      note: "MOSFET N-Channel • Kaki 1-2-3 (sisi datar depan): S – G – D",
    },
    BS170: {
      type: "MOSFET",
      channel: "N-CH",
      pkg: "TO-92",
      pins: ["D", "G", "S"],
      vceo: "60V",
      ic: "0.5A",
      pd: "0.83W",
      hfe: "5Ω Rds",
      note: "MOSFET N-Channel • Kaki 1-2-3 (sisi datar depan): D – G – S",
    },
    IRF510: {
      type: "MOSFET",
      channel: "N-CH",
      pkg: "TO-220",
      pins: ["G", "D", "S"],
      vceo: "100V",
      ic: "5.6A",
      pd: "43W",
      hfe: "0.54Ω",
      note: "MOSFET N-Channel • Kaki 1-2-3 (tulisan depan): G – D – S",
    },
    IRF520N: {
      type: "MOSFET",
      channel: "N-CH",
      pkg: "TO-220",
      pins: ["G", "D", "S"],
      vceo: "100V",
      ic: "9.7A",
      pd: "60W",
      hfe: "0.27Ω",
      note: "MOSFET N-Channel • Kaki 1-2-3 (tulisan depan): G – D – S",
    },
    IRF530N: {
      type: "MOSFET",
      channel: "N-CH",
      pkg: "TO-220",
      pins: ["G", "D", "S"],
      vceo: "100V",
      ic: "17A",
      pd: "88W",
      hfe: "0.11Ω",
      note: "MOSFET N-Channel • Kaki 1-2-3 (tulisan depan): G – D – S",
    },
    IRF540N: {
      type: "MOSFET",
      channel: "N-CH",
      pkg: "TO-220",
      pins: ["G", "D", "S"],
      vceo: "100V",
      ic: "33A",
      pd: "150W",
      hfe: "0.044Ω",
      note: "MOSFET N-Channel • Kaki 1-2-3 (tulisan depan): G – D – S",
    },
    IRF630N: {
      type: "MOSFET",
      channel: "N-CH",
      pkg: "TO-220",
      pins: ["G", "D", "S"],
      vceo: "200V",
      ic: "9.3A",
      pd: "74W",
      hfe: "0.40Ω",
      note: "MOSFET N-Channel • Kaki 1-2-3 (tulisan depan): G – D – S",
    },
    IRF640N: {
      type: "MOSFET",
      channel: "N-CH",
      pkg: "TO-220",
      pins: ["G", "D", "S"],
      vceo: "200V",
      ic: "18A",
      pd: "150W",
      hfe: "0.18Ω",
      note: "MOSFET N-Channel • Kaki 1-2-3 (tulisan depan): G – D – S",
    },
    IRF740: {
      type: "MOSFET",
      channel: "N-CH",
      pkg: "TO-220",
      pins: ["G", "D", "S"],
      vceo: "400V",
      ic: "10A",
      pd: "125W",
      hfe: "0.55Ω",
      note: "MOSFET N-Channel HV • Kaki 1-2-3 (tulisan depan): G – D – S",
    },
    IRF840: {
      type: "MOSFET",
      channel: "N-CH",
      pkg: "TO-220",
      pins: ["G", "D", "S"],
      vceo: "500V",
      ic: "8A",
      pd: "125W",
      hfe: "0.85Ω",
      note: "MOSFET N-Channel HV • Kaki 1-2-3 (tulisan depan): G – D – S",
    },
    IRFZ44N: {
      type: "MOSFET",
      channel: "N-CH",
      pkg: "TO-220",
      pins: ["G", "D", "S"],
      vceo: "55V",
      ic: "49A",
      pd: "94W",
      hfe: "0.0175Ω",
      note: "MOSFET N-Channel Logic/Power • Kaki 1-2-3: G – D – S",
    },
    IRL540N: {
      type: "MOSFET",
      channel: "N-CH",
      pkg: "TO-220",
      pins: ["G", "D", "S"],
      vceo: "100V",
      ic: "36A",
      pd: "140W",
      hfe: "0.044Ω",
      note: "Logic-Level N-MOSFET • Kaki 1-2-3 (tulisan depan): G – D – S",
    },
    IRFP250N: {
      type: "MOSFET",
      channel: "N-CH",
      pkg: "TO-3P",
      pins: ["G", "D", "S"],
      vceo: "200V",
      ic: "30A",
      pd: "214W",
      hfe: "0.075Ω",
      note: "Power MOSFET N-Channel • Kaki 1-2-3 (tulisan depan): G – D – S",
    },
    IRFP460: {
      type: "MOSFET",
      channel: "N-CH",
      pkg: "TO-3P",
      pins: ["G", "D", "S"],
      vceo: "500V",
      ic: "20A",
      pd: "280W",
      hfe: "0.27Ω",
      note: "Power MOSFET N-Channel HV • Kaki 1-2-3: G – D – S",
    },
    "2SK2231": {
      type: "MOSFET",
      channel: "N-CH",
      pkg: "TO-220",
      pins: ["G", "D", "S"],
      vceo: "60V",
      ic: "15A",
      pd: "30W",
      hfe: "0.046Ω",
      note: "Alias K2231 • MOSFET N-Channel • Kaki 1-2-3: G – D – S",
      aliases: ["K2231"],
    },
    IRF9530N: {
      type: "MOSFET",
      channel: "P-CH",
      pkg: "TO-220",
      pins: ["G", "D", "S"],
      vceo: "100V",
      ic: "12A",
      pd: "79W",
      hfe: "0.20Ω",
      note: "MOSFET P-Channel • Kaki 1-2-3 (tulisan depan): G – D – S",
    },
    IRF9540N: {
      type: "MOSFET",
      channel: "P-CH",
      pkg: "TO-220",
      pins: ["G", "D", "S"],
      vceo: "100V",
      ic: "23A",
      pd: "140W",
      hfe: "0.117Ω",
      note: "MOSFET P-Channel • Kaki 1-2-3 (tulisan depan): G – D – S",
    },
    IRF9640: {
      type: "MOSFET",
      channel: "P-CH",
      pkg: "TO-220",
      pins: ["G", "D", "S"],
      vceo: "200V",
      ic: "11A",
      pd: "125W",
      hfe: "0.50Ω",
      note: "MOSFET P-Channel • Kaki 1-2-3 (tulisan depan): G – D – S",
    },
    IRFP9240: {
      type: "MOSFET",
      channel: "P-CH",
      pkg: "TO-3P",
      pins: ["G", "D", "S"],
      vceo: "200V",
      ic: "12A",
      pd: "190W",
      hfe: "0.23Ω",
      note: "Power MOSFET P-Channel • Kaki 1-2-3 (tulisan depan): G – D – S",
    },
    "2SJ334": {
      type: "MOSFET",
      channel: "P-CH",
      pkg: "TO-220",
      pins: ["G", "D", "S"],
      vceo: "60V",
      ic: "15A",
      pd: "30W",
      hfe: "0.065Ω",
      note: "Alias J334 • MOSFET P-Channel • Kaki 1-2-3: G – D – S",
      aliases: ["J334"],
    },
  };

  function updateCatalogCounter() {
    if (!catalogCountEl) return;
    const keys = Object.keys(transistorCatalog);
    const filteredCount = keys.filter(
      (k) =>
        activeTypeFilter === "ALL" ||
        transistorCatalog[k].type === activeTypeFilter,
    ).length;
    const labelFilter = activeTypeFilter === "ALL" ? "Total" : activeTypeFilter;
    catalogCountEl.textContent = `Database ${labelFilter}: ${filteredCount} Seri Presisi`;
  }

  function styleSinglePinBadge(circleEl, textEl, letter) {
    if (!circleEl || !textEl) return;
    const style = pinColorMap[letter] || pinColorMap.B;
    textEl.textContent = letter;
    textEl.setAttribute("fill", style.text);
    circleEl.setAttribute("stroke", style.stroke);
    circleEl.setAttribute("fill", style.fill);
  }

  function renderNotFoundState(queryCode, reasonText) {
    if (resultBox) resultBox.classList.add("error-state");
    if (accuracyBadge) {
      accuracyBadge.textContent = "TIDAK SINKRON / BELUM TERDATA";
      accuracyBadge.className = "accuracy-badge error";
    }
    resultType.style.color = "#f87171";
    resultType.textContent = queryCode
      ? `${queryCode} • TIDAK DITEMUKAN`
      : "KOSONG • BELUM DIPILIH";
    resultDetail.textContent = reasonText;

    pcbBadge.textContent = queryCode ? `KODE ${queryCode}` : "MENUNGGU KODE";
    pcbBadge.setAttribute("fill", "#f87171");

    specPolarity.style.color = "#f87171";
    specPolarity.textContent = "—";
    specPinout.textContent = "—";
    specVi.textContent = "—";
    specPh.textContent = "—";

    codeChips.forEach((chip) => chip.classList.remove("selected"));
  }

  function applyPackageShape(partCode, info, isExactMatch) {
    if (resultBox) resultBox.classList.remove("error-state");

    const isMosfet = info.type === "MOSFET";
    const isTo3 = info.pkg === "TO-3";
    const isTo220 =
      info.pkg === "TO-220" || info.pkg === "TO-126" || info.pkg === "TO-3P";

    pkgLabel.textContent = info.pkg;
    pkgTo92.style.display = !isTo220 && !isTo3 ? "block" : "none";
    pkgTo220.style.display = isTo220 ? "block" : "none";
    pkgTo3.style.display = isTo3 ? "block" : "none";

    if (pcbInlineWrap) {
      if (isTo3) {
        pcbInlineWrap.style.top = "45.5%";
        pcbInlineWrap.style.width = "76px";
      } else if (isTo220) {
        pcbInlineWrap.style.top = "49.5%";
        pcbInlineWrap.style.width = "88px";
      } else {
        pcbInlineWrap.style.top = "42.5%";
        pcbInlineWrap.style.width = "90px";
      }
    }

    if (isTo3) {
      pinBadge2.style.display = "none";
      styleSinglePinBadge(pinCircle1, pinLbl1, "B");
      styleSinglePinBadge(pinCircle3, pinLbl3, "E");
      pinOrderCaption.textContent = "PIN KIRI: B • PIN KANAN: E • BODI: C";
      specPinout.textContent = "Pin1:B Pin2:E Case:C";
    } else if (info.pins && info.pins.length === 3) {
      pinBadge2.style.display = "inline";
      styleSinglePinBadge(pinCircle1, pinLbl1, info.pins[0]);
      styleSinglePinBadge(pinCircle2, pinLbl2, info.pins[1]);
      styleSinglePinBadge(pinCircle3, pinLbl3, info.pins[2]);
      pinOrderCaption.textContent = `URUTAN KAKI: ${info.pins[0]} – ${info.pins[1]} – ${info.pins[2]}`;
      specPinout.textContent = `1:${info.pins[0]} 2:${info.pins[1]} 3:${info.pins[2]}`;
    }

    if (isMosfet) {
      schBjtGroup.style.display = "none";
      schMosfetGroup.style.display = "block";
      arrowNpn.style.display = "none";
      arrowPnp.style.display = "none";

      schLblCtrl.textContent = "G (Gate)";
      schLblMain1.textContent = "D (Drain)";
      schLblMain2.textContent = "S (Source)";

      specLbl1.textContent = "Tipe / Kanal";
      specLbl3.textContent = "Maks Vds / Id";
      specLbl4.textContent = "Daya / Rds(on)";

      const isPch = info.channel === "P-CH";
      mosArrowNch.style.display = isPch ? "none" : "block";
      mosArrowPch.style.display = isPch ? "block" : "none";

      const accentColor = isPch ? "#38bdf8" : "#4ade80";
      pcbBadge.textContent = `${partCode} • ${info.channel || "MOSFET"}`;
      pcbBadge.setAttribute("fill", accentColor);
      resultType.style.color = accentColor;
      specPolarity.style.color = accentColor;
      resultType.textContent = `${partCode} • ${info.channel || "N-CH"} MOSFET`;
      specPolarity.textContent = `${info.channel || "N-CH"} MOSFET`;
    } else {
      schBjtGroup.style.display = "block";
      schMosfetGroup.style.display = "none";
      mosArrowNch.style.display = "none";
      mosArrowPch.style.display = "none";

      schLblCtrl.textContent = "B (Basis)";
      schLblMain1.textContent = "C (Kolektor)";
      schLblMain2.textContent = "E (Emitor)";

      specLbl1.textContent = "Tipe / Polaritas";
      specLbl3.textContent = "Maks Vceo / Ic";
      specLbl4.textContent = "Daya / hFE";

      if (info.type === "NPN") {
        arrowNpn.style.display = "block";
        arrowPnp.style.display = "none";
        pcbBadge.textContent = `${partCode} • NPN`;
        pcbBadge.setAttribute("fill", "#facc15");
        resultType.style.color = "#facc15";
        specPolarity.style.color = "#facc15";
      } else {
        arrowNpn.style.display = "none";
        arrowPnp.style.display = "block";
        pcbBadge.textContent = `${partCode} • PNP`;
        pcbBadge.setAttribute("fill", "#38bdf8");
        resultType.style.color = "#38bdf8";
        specPolarity.style.color = "#38bdf8";
      }
      resultType.textContent = `${partCode} • TIPE ${info.type}`;
      specPolarity.textContent = `${info.type} (Silikon)`;
    }

    if (accuracyBadge) {
      if (isExactMatch) {
        accuracyBadge.textContent = "HASIL MURNI • DATASHEET PRESISI";
        accuracyBadge.className = "accuracy-badge";
      } else {
        accuracyBadge.textContent = "IDENTIFIKASI PREFIKS STANDAR";
        accuracyBadge.className = "accuracy-badge warn";
      }
    }

    const cleanNote = info.note.replace(/^Kemasan\s+[A-Z0-9-]+\s*•\s*/i, "");
    resultDetail.textContent = `Kemasan ${info.pkg} • ${cleanNote}`;
    specVi.textContent = `${info.vceo} / ${info.ic}`;
    specPh.textContent = `${info.pd} / ${info.hfe}`;

    codeChips.forEach((chip) => {
      chip.classList.toggle("selected", chip.dataset.code === partCode);
    });
  }

  function resolvePartInfo(normalizedCode) {
    const allKeys = Object.keys(transistorCatalog).filter(
      (k) =>
        activeTypeFilter === "ALL" ||
        transistorCatalog[k].type === activeTypeFilter,
    );

    for (const key of allKeys) {
      const item = transistorCatalog[key];
      if (
        key === normalizedCode ||
        (item.aliases && item.aliases.includes(normalizedCode))
      ) {
        return {
          matchedCode: key,
          info: item,
          candidates: [key],
          isExact: true,
        };
      }
    }

    const scoredCandidates = [];
    for (const key of allKeys) {
      const item = transistorCatalog[key];
      const numericPart = key.replace(/^[A-Z0-9]*?[A-Z]+/, "");
      let score = 0;

      if (numericPart && numericPart === normalizedCode) {
        score = 100;
      } else if (key.startsWith(normalizedCode)) {
        score = 85;
      } else if (
        numericPart &&
        numericPart.startsWith(normalizedCode) &&
        normalizedCode.length >= 2
      ) {
        score = 70;
      } else if (key.endsWith(normalizedCode) && normalizedCode.length >= 3) {
        score = 60;
      } else if (key.includes(normalizedCode) && normalizedCode.length >= 3) {
        score = 40;
      }

      if (score > 0) {
        scoredCandidates.push({ key, score });
      }
    }

    if (scoredCandidates.length > 0) {
      scoredCandidates.sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return a.key.length - b.key.length;
      });
      const bestKey = scoredCandidates[0].key;
      const candidateKeys = scoredCandidates.map((c) => c.key);
      return {
        matchedCode: bestKey,
        info: transistorCatalog[bestKey],
        candidates: candidateKeys,
        isExact: true,
      };
    }

    if (activeTypeFilter === "ALL" || activeTypeFilter === "MOSFET") {
      if (
        /^IRF9\d{3,4}[A-Z]?$/.test(normalizedCode) ||
        /^IRFP9\d{3,4}[A-Z]?$/.test(normalizedCode) ||
        /^2SJ\d{3,4}[A-Z]?$/.test(normalizedCode)
      ) {
        const pkg = /^IRFP/.test(normalizedCode) ? "TO-3P" : "TO-220";
        return {
          matchedCode: normalizedCode,
          info: {
            type: "MOSFET",
            channel: "P-CH",
            pkg,
            pins: ["G", "D", "S"],
            vceo: "Standar P-MOS",
            ic: "Cek Datasheet",
            pd: "—",
            hfe: "Rds(on)",
            note: "MOSFET P-Channel • Kaki 1-2-3 (tulisan depan): G – D – S",
          },
          candidates: [],
          isExact: false,
        };
      }

      if (
        /^(IRF|IRFZ|IRL|IRFP)\d{3,4}[A-Z]?$/.test(normalizedCode) ||
        /^2SK\d{3,4}[A-Z]?$/.test(normalizedCode)
      ) {
        const pkg = /^IRFP/.test(normalizedCode) ? "TO-3P" : "TO-220";
        return {
          matchedCode: normalizedCode,
          info: {
            type: "MOSFET",
            channel: "N-CH",
            pkg,
            pins: ["G", "D", "S"],
            vceo: "Standar N-MOS",
            ic: "Cek Datasheet",
            pd: "—",
            hfe: "Rds(on)",
            note: "MOSFET N-Channel • Kaki 1-2-3 (tulisan depan): G – D – S",
          },
          candidates: [],
          isExact: false,
        };
      }
    }

    if (activeTypeFilter === "ALL" || activeTypeFilter === "NPN") {
      if (
        /^2S[CD]\d{3,4}[A-Z]?$/.test(normalizedCode) ||
        /^BD(13[579]|24[135])$/.test(normalizedCode) ||
        /^TIP(31|41|120|121|122)[A-C]?$/.test(normalizedCode) ||
        /^(MJE)?1300[1-9]$/.test(normalizedCode) ||
        /^MJE1503[024]$/.test(normalizedCode)
      ) {
        const isTo220 = /^(TIP|MJE1503|13007|13009|BD24)/.test(normalizedCode);
        const isTo126 = /^(BD13|13003)/.test(normalizedCode);
        const pkg = isTo220 ? "TO-220" : isTo126 ? "TO-126" : "TO-92";
        const pins = isTo220 ? ["B", "C", "E"] : ["E", "C", "B"];
        return {
          matchedCode: normalizedCode,
          info: {
            type: "NPN",
            pkg,
            pins,
            vceo: "Standar Industri",
            ic: "Cek Datasheet",
            pd: "—",
            hfe: "—",
            note: `Kaki 1-2-3 (tulisan depan): ${pins.join(" – ")}`,
          },
          candidates: [],
          isExact: false,
        };
      }
    }

    if (activeTypeFilter === "ALL" || activeTypeFilter === "PNP") {
      if (
        /^2S[AB]\d{3,4}[A-Z]?$/.test(normalizedCode) ||
        /^BD(13[68]|14[02]|24[246])$/.test(normalizedCode) ||
        /^TIP(30|32|42|125|126|127)[A-C]?$/.test(normalizedCode) ||
        /^MJE1503[135]$/.test(normalizedCode)
      ) {
        const isTo220 = /^(TIP|MJE1503|BD24)/.test(normalizedCode);
        const isTo126 = /^BD1(3[68]|4[02])/.test(normalizedCode);
        const pkg = isTo220 ? "TO-220" : isTo126 ? "TO-126" : "TO-92";
        const pins = isTo220 ? ["B", "C", "E"] : ["E", "C", "B"];
        return {
          matchedCode: normalizedCode,
          info: {
            type: "PNP",
            pkg,
            pins,
            vceo: "Standar Industri",
            ic: "Cek Datasheet",
            pd: "—",
            hfe: "—",
            note: `Kaki 1-2-3 (tulisan depan): ${pins.join(" – ")}`,
          },
          candidates: [],
          isExact: false,
        };
      }
    }

    return null;
  }

  function renderSuggestions(candidates, activeCode) {
    if (!matchSuggestions) return;
    matchSuggestions.innerHTML = "";
    const unique = [...new Set(candidates)].slice(0, 7);
    if (unique.length <= 1) {
      matchSuggestions.classList.remove("visible");
      return;
    }

    const label = document.createElement("span");
    label.className = "quick-label";
    label.textContent = `Ditemukan ${unique.length} seri cocok:`;
    matchSuggestions.appendChild(label);

    unique.forEach((cand) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "suggestion-chip";
      const tag =
        transistorCatalog[cand].type === "MOSFET"
          ? transistorCatalog[cand].channel
          : transistorCatalog[cand].type;
      btn.textContent = `${cand} (${tag})`;
      if (cand === activeCode) {
        btn.style.background = "#38bdf8";
        btn.style.color = "#090b10";
      }
      btn.addEventListener("click", () => {
        syncInputs(cand, "both");
        evaluatePartNumber(cand, true, true);
      });
      matchSuggestions.appendChild(btn);
    });

    matchSuggestions.classList.add("visible");
  }

  function syncInputs(val, source) {
    if (source !== "right" && codeInput.value !== val) {
      codeInput.value = val;
    }
    if (pcbInput && source !== "pcb" && pcbInput.value !== val) {
      pcbInput.value = val;
    }
  }

  function evaluatePartNumber(rawValue, showEmptyError, completeInputOnExact) {
    const raw = String(rawValue || "")
      .trim()
      .toUpperCase()
      .replace(/[\s-]+/g, "");
    if (!raw) {
      if (matchSuggestions) matchSuggestions.classList.remove("visible");
      renderNotFoundState(
        "",
        "Silakan ketik kode seri transistor atau MOSFET pada kotak input atau pilih seri populer di samping.",
      );
      if (codeFeedback) {
        if (showEmptyError) {
          codeFeedback.textContent =
            "Masukkan kode seri komponen (contoh: BC547, TIP3055, TIP2955, IRFZ44N, 2N7000).";
          codeFeedback.className = "search-feedback error";
        } else {
          codeFeedback.textContent = "";
          codeFeedback.className = "search-feedback";
        }
      }
      return;
    }

    if (raw === "FR207") {
      if (matchSuggestions) matchSuggestions.classList.remove("visible");
      renderNotFoundState(
        "FR207 (DIODA)",
        "FR207 adalah Dioda Fast Recovery Rectifier (2 kaki: Anoda & Katoda, 1000V / 2A), bukan MOSFET 3 kaki.",
      );
      if (codeFeedback) {
        codeFeedback.textContent =
          "Catatan: FR207 bukan MOSFET—komponen ini adalah dioda rectifier cepat (2 kaki). Untuk MOSFET coba IRFZ44N, IRF540N, atau 2N7000.";
        codeFeedback.className = "search-feedback error";
      }
      return;
    }

    const resolved = resolvePartInfo(raw);
    if (!resolved) {
      if (matchSuggestions) matchSuggestions.classList.remove("visible");
      const filterNotice =
        activeTypeFilter !== "ALL" ? ` pada filter ${activeTypeFilter}` : "";
      renderNotFoundState(
        raw,
        `Seri "${raw}" tidak ada di database presisi${filterNotice}. Hasil output dikosongkan agar tidak salah baca.`,
      );
      if (codeFeedback) {
        codeFeedback.textContent = `Seri "${raw}" tidak ditemukan${filterNotice}. Periksa kembali kode bodi komponen atau ubah filter ke "Semua".`;
        codeFeedback.className = "search-feedback error";
      }
      return;
    }

    const { matchedCode, info, candidates, isExact } = resolved;
    applyPackageShape(matchedCode, info, isExact);
    renderSuggestions(candidates, matchedCode);

    if (completeInputOnExact) {
      syncInputs(matchedCode, "both");
    }

    if (codeFeedback) {
      const autoNote =
        matchedCode !== raw ? ` (hasil presisi dari "${raw}")` : "";
      const kindLabel =
        info.type === "MOSFET" ? `${info.channel} MOSFET` : `Tipe ${info.type}`;
      codeFeedback.textContent = `Terverifikasi: ${matchedCode}${autoNote} • ${kindLabel} (${info.pkg}) • Kaki: ${info.pins.join(" – ")} • Maks: ${info.vceo} / ${info.ic}.`;
      codeFeedback.className = "search-feedback info";
    }
  }

  if (pcbInput) {
    pcbInput.addEventListener("input", () => {
      const upper = pcbInput.value.toUpperCase();
      pcbInput.value = upper;
      syncInputs(upper, "pcb");
      evaluatePartNumber(upper, false, false);
    });
    pcbInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        evaluatePartNumber(pcbInput.value, true, true);
      }
    });
  }

  codeInput.addEventListener("input", () => {
    const upper = codeInput.value.toUpperCase();
    codeInput.value = upper;
    syncInputs(upper, "right");
    evaluatePartNumber(upper, false, false);
  });
  codeInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      evaluatePartNumber(codeInput.value, true, true);
    }
  });

  if (codeBtn) {
    codeBtn.addEventListener("click", () => {
      evaluatePartNumber(codeInput.value, true, true);
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      activeTypeFilter = "ALL";
      filterChips.forEach((c) =>
        c.classList.toggle("active", c.dataset.filter === "ALL"),
      );
      codeChips.forEach((c) => {
        c.style.display = "inline-flex";
      });
      updateCatalogCounter();
      syncInputs("", "both");
      if (matchSuggestions) matchSuggestions.classList.remove("visible");
      renderNotFoundState(
        "",
        "Input telah dikosongkan. Ketik seri komponen atau klik salah satu seri populer.",
      );
      if (codeFeedback) {
        codeFeedback.textContent =
          "Input dikosongkan. Silakan ketik kode seri.";
        codeFeedback.className = "search-feedback info";
      }
      codeInput.focus();
    });
  }

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      activeTypeFilter = chip.dataset.filter;
      filterChips.forEach((c) => c.classList.toggle("active", c === chip));
      updateCatalogCounter();

      codeChips.forEach((c) => {
        const show =
          activeTypeFilter === "ALL" || c.dataset.type === activeTypeFilter;
        c.style.display = show ? "inline-flex" : "none";
      });

      if (codeInput.value.trim()) {
        evaluatePartNumber(codeInput.value, false, false);
      }
    });
  });

  codeChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const chosen = chip.dataset.code;
      syncInputs(chosen, "both");
      evaluatePartNumber(chosen, true, true);
    });
  });

  updateCatalogCounter();
  syncInputs("BC547", "both");
  evaluatePartNumber("BC547", true, true);
}

// ============================================================
// 5. HALAMAN IC & PINOUT (ic.html) — KATALOG & DETEKSI LENGKAP
// ============================================================
function initIcPage() {
  const searchInput = document.getElementById("ic-search-input");
  if (!searchInput || searchInput.dataset.initialized === "true") return;
  searchInput.dataset.initialized = "true";

  const searchBtn = document.getElementById("ic-search-btn");
  const resetBtn = document.getElementById("ic-reset-btn");
  const filterChips = document.querySelectorAll(".ic-filter-chip");
  const codeChips = document.querySelectorAll(".ic-code-chip");
  const suggestionsEl = document.getElementById("ic-match-suggestions");
  const feedbackEl = document.getElementById("ic-search-feedback");
  const catalogCountEl = document.getElementById("ic-catalog-count");

  const pkgSvg = document.getElementById("ic-package-svg");
  const resultBox = document.getElementById("ic-result-box");
  const accuracyBadge = document.getElementById("ic-accuracy-badge");
  const resultTitle = document.getElementById("ic-result-title");
  const resultDesc = document.getElementById("ic-result-desc");
  const specPkg = document.getElementById("ic-spec-pkg");
  const specPos = document.getElementById("ic-spec-pos");
  const specNeg = document.getElementById("ic-spec-neg");
  const specVcc = document.getElementById("ic-spec-vcc");

  const circuitIcName = document.getElementById("circuit-ic-name");
  const circuitIcSubtitle = document.getElementById("circuit-ic-subtitle");
  const circuitIcTag = document.getElementById("circuit-ic-tag");
  const circuitSvg = document.getElementById("ic-circuit-svg");
  const pinlistIcName = document.getElementById("pinlist-ic-name");
  const pinListContainer = document.getElementById("ic-pin-list");

  let activeCategoryFilter = "ALL";

  const dualOpAmp8Pins = [
    { num: 1, name: "OUT A", role: "sig", desc: "Output Op-Amp Kanal A" },
    { num: 2, name: "IN A-", role: "sig", desc: "Input Inverting (-) Kanal A" },
    {
      num: 3,
      name: "IN A+",
      role: "sig",
      desc: "Input Non-Inverting (+) Kanal A",
    },
    {
      num: 4,
      name: "VEE / GND",
      role: "neg",
      desc: "Negatif (-) Suplai Simetris (-V) / GND",
    },
    {
      num: 5,
      name: "IN B+",
      role: "sig",
      desc: "Input Non-Inverting (+) Kanal B",
    },
    { num: 6, name: "IN B-", role: "sig", desc: "Input Inverting (-) Kanal B" },
    { num: 7, name: "OUT B", role: "sig", desc: "Output Op-Amp Kanal B" },
    {
      num: 8,
      name: "VCC / V+",
      role: "pos",
      desc: "Positif (+) Suplai Daya Utama (+V)",
    },
  ];

  function createRegulatorIc(name, outVolt, aliases) {
    return {
      name,
      category: "REG",
      categoryLabel: "Regulator",
      title: `Positive Voltage Regulator ${outVolt} (1.5A)`,
      pkg: "TO-220 (3-Pin)",
      pkgType: "TO220_3",
      pinCount: 3,
      vccRange: "7V – 35V (In)",
      posSummary: `Pin 1 (+Vin) & Pin 3 (${outVolt} Out)`,
      negSummary: "Pin 2 (GND & Tab Bodi)",
      circuitSubtitle: `Regulator Tegangan Linear ${outVolt} DC dengan Kapasitor Filter`,
      circuitType: "LINEAR_REG",
      outLabel: `${outVolt} OUT`,
      aliases: aliases || [],
      pins: [
        {
          num: 1,
          name: "INPUT (+)",
          role: "pos",
          desc: "Positif (+) Tegangan Masuk DC",
        },
        {
          num: 2,
          name: "GND (-)",
          role: "neg",
          desc: "Negatif (-) Ground & Tab Heatsink",
        },
        {
          num: 3,
          name: "OUTPUT (+)",
          role: "pos",
          desc: `Positif (+) Keluaran Stabil ${outVolt}`,
        },
      ],
    };
  }

  function createNegRegulatorIc(name, outVolt, aliases) {
    return {
      name,
      category: "REG",
      categoryLabel: "Regulator",
      title: `Negative Voltage Regulator ${outVolt} (1.5A)`,
      pkg: "TO-220 (3-Pin)",
      pkgType: "TO220_3",
      pinCount: 3,
      vccRange: "-7V s/d -35V",
      posSummary: "Pin 1 (GND / 0V Referensi)",
      negSummary: `Pin 2 (-Vin) & Pin 3 (${outVolt} Out)`,
      circuitSubtitle: `Regulator Tegangan Negatif Linear ${outVolt} DC`,
      circuitType: "LINEAR_REG",
      outLabel: `${outVolt} OUT`,
      aliases: aliases || [],
      pins: [
        {
          num: 1,
          name: "GND (0V)",
          role: "pos",
          desc: "Referensi Ground (0V)",
        },
        {
          num: 2,
          name: "INPUT (-)",
          role: "neg",
          desc: "Negatif (-) Tegangan Masuk DC",
        },
        {
          num: 3,
          name: "OUTPUT (-)",
          role: "neg",
          desc: `Negatif (-) Keluaran Stabil ${outVolt}`,
        },
      ],
    };
  }

  const icCatalog = {
    4558: {
      name: "4558",
      category: "AUDIO",
      categoryLabel: "Audio",
      title:
        "Dual High-Gain Low-Noise Operational Amplifier (Tone Control / Preamp)",
      pkg: "DIP-8",
      pkgType: "DIP",
      pinCount: 8,
      vccRange: "±4V – ±18V (8V–36V)",
      posSummary: "Pin 8 (VCC+)",
      negSummary: "Pin 4 (VEE- / GND)",
      circuitSubtitle:
        "Penguat Preamp / Tone Control Audio dengan Suplai Ganda (+V / 0 / -V)",
      circuitType: "OPAMP_NONINV",
      aliases: [
        "NJM4558",
        "JRC4558",
        "RC4558",
        "BA4558",
        "M5218",
        "4558D",
        "NJM4558D",
      ],
      pins: [
        { num: 1, name: "OUT A", role: "sig", desc: "Output Sinyal Kanal A" },
        {
          num: 2,
          name: "IN A-",
          role: "sig",
          desc: "Input Inverting (-) Kanal A",
        },
        {
          num: 3,
          name: "IN A+",
          role: "sig",
          desc: "Input Non-Inverting (+) Kanal A",
        },
        {
          num: 4,
          name: "VEE (-)",
          role: "neg",
          desc: "Negatif (-) Suplai Daya / Ground",
        },
        {
          num: 5,
          name: "IN B+",
          role: "sig",
          desc: "Input Non-Inverting (+) Kanal B",
        },
        {
          num: 6,
          name: "IN B-",
          role: "sig",
          desc: "Input Inverting (-) Kanal B",
        },
        { num: 7, name: "OUT B", role: "sig", desc: "Output Sinyal Kanal B" },
        {
          num: 8,
          name: "VCC (+)",
          role: "pos",
          desc: "Positif (+) Suplai Daya Utama",
        },
      ],
    },
    IR2990: {
      name: "IR2990",
      category: "PWM",
      categoryLabel: "PWM / SMPS",
      title: "High-Voltage Half-Bridge SMPS Controller & Driver",
      pkg: "DIP-16",
      pkgType: "DIP",
      pinCount: 16,
      vccRange: "10V – 20V",
      posSummary: "Pin 1 (VCC) & Pin 15 (VB)",
      negSummary: "Pin 2 (COM) & Pin 13 (VS)",
      circuitSubtitle:
        "Skema Dasar Half-Bridge SMPS dengan Bootstrap (VB/HO/LO)",
      circuitType: "HALF_BRIDGE_SMPS",
      aliases: ["IR2990S", "IR2990PBF"],
      pins: [
        {
          num: 1,
          name: "VCC",
          role: "pos",
          desc: "Positif (+) Suplai Logika & Low-Side",
        },
        {
          num: 2,
          name: "COM",
          role: "neg",
          desc: "Negatif (-) Ground Daya & Logika",
        },
        {
          num: 3,
          name: "LO",
          role: "sig",
          desc: "Output Gate MOSFET Low-Side",
        },
        {
          num: 4,
          name: "DT",
          role: "sig",
          desc: "Pengatur Dead-Time (Resistor)",
        },
        {
          num: 5,
          name: "RT",
          role: "sig",
          desc: "Resistor Osilator Frekuensi",
        },
        {
          num: 6,
          name: "CT",
          role: "sig",
          desc: "Kapasitor Osilator Sawtooth",
        },
        {
          num: 7,
          name: "FB",
          role: "sig",
          desc: "Umpan Balik Tegangan (Optocoupler)",
        },
        {
          num: 8,
          name: "CS",
          role: "sig",
          desc: "Sensor Arus Over-Current (OCP)",
        },
        {
          num: 9,
          name: "SD",
          role: "sig",
          desc: "Shutdown / Proteksi Aktif Tinggi",
        },
        { num: 10, name: "SS", role: "sig", desc: "Soft-Start Kapasitor" },
        {
          num: 11,
          name: "VREF",
          role: "pos",
          desc: "Referensi Tegangan +5V Internal",
        },
        {
          num: 12,
          name: "NC",
          role: "sig",
          desc: "Tidak Terhubung (Isolasi HV)",
        },
        {
          num: 13,
          name: "VS",
          role: "neg",
          desc: "Return / Negatif Floating High-Side",
        },
        {
          num: 14,
          name: "HO",
          role: "sig",
          desc: "Output Gate MOSFET High-Side",
        },
        {
          num: 15,
          name: "VB",
          role: "pos",
          desc: "Positif (+) Suplai Bootstrap High-Side",
        },
        {
          num: 16,
          name: "NC",
          role: "sig",
          desc: "Tidak Terhubung (Isolasi HV)",
        },
      ],
    },
    TL494: {
      name: "TL494",
      category: "PWM",
      categoryLabel: "PWM / SMPS",
      title: "PWM Switching Regulator Control Circuit",
      pkg: "DIP-16",
      pkgType: "DIP",
      pinCount: 16,
      vccRange: "7V – 40V",
      posSummary: "Pin 12 (VCC)",
      negSummary: "Pin 7 (GND)",
      circuitSubtitle: "Rangkaian Push-Pull SMPS / Inverter DC-to-DC",
      circuitType: "PUSH_PULL_PWM",
      aliases: ["KA7500", "KA7500B", "TL494CN"],
      pins: [
        {
          num: 1,
          name: "1IN+",
          role: "sig",
          desc: "Input Non-Inverting Error Amp 1",
        },
        {
          num: 2,
          name: "1IN-",
          role: "sig",
          desc: "Input Inverting Error Amp 1",
        },
        { num: 3, name: "FB", role: "sig", desc: "Feedback / Kompensasi PWM" },
        { num: 4, name: "DTC", role: "sig", desc: "Dead-Time Control" },
        { num: 5, name: "CT", role: "sig", desc: "Kapasitor Osilator" },
        { num: 6, name: "RT", role: "sig", desc: "Resistor Osilator" },
        {
          num: 7,
          name: "GND",
          role: "neg",
          desc: "Negatif (-) Ground Utama IC",
        },
        {
          num: 8,
          name: "C1",
          role: "sig",
          desc: "Kolektor Transistor Output 1",
        },
        { num: 9, name: "E1", role: "sig", desc: "Emitor Transistor Output 1" },
        {
          num: 10,
          name: "E2",
          role: "sig",
          desc: "Emitor Transistor Output 2",
        },
        {
          num: 11,
          name: "C2",
          role: "sig",
          desc: "Kolektor Transistor Output 2",
        },
        {
          num: 12,
          name: "VCC",
          role: "pos",
          desc: "Positif (+) Catu Daya Utama IC",
        },
        {
          num: 13,
          name: "OUTCTRL",
          role: "sig",
          desc: "Mode Single/Push-Pull (ke VREF)",
        },
        {
          num: 14,
          name: "VREF",
          role: "pos",
          desc: "Output Tegangan Referensi +5V",
        },
        {
          num: 15,
          name: "2IN-",
          role: "sig",
          desc: "Input Inverting Error Amp 2",
        },
        {
          num: 16,
          name: "2IN+",
          role: "sig",
          desc: "Input Non-Inverting Error Amp 2",
        },
      ],
    },
    SG3525: {
      name: "SG3525",
      category: "PWM",
      categoryLabel: "PWM / SMPS",
      title: "Regulating Pulse Width Modulator (Totem-Pole)",
      pkg: "DIP-16",
      pkgType: "DIP",
      pinCount: 16,
      vccRange: "8V – 35V",
      posSummary: "Pin 15 (VCC) & Pin 13 (VC)",
      negSummary: "Pin 12 (GND)",
      circuitSubtitle:
        "Driver Totem-Pole Ganda untuk MOSFET Push-Pull / Half-Bridge",
      circuitType: "PUSH_PULL_PWM",
      aliases: ["KA3525", "KA3525A", "UC3525", "SG2525"],
      pins: [
        {
          num: 1,
          name: "INV",
          role: "sig",
          desc: "Input Inverting Error Amplifier",
        },
        {
          num: 2,
          name: "NON-INV",
          role: "sig",
          desc: "Input Non-Inverting Error Amp",
        },
        { num: 3, name: "SYNC", role: "sig", desc: "Sinkronisasi Osilator" },
        {
          num: 4,
          name: "OSC OUT",
          role: "sig",
          desc: "Keluaran Clock Osilator",
        },
        { num: 5, name: "CT", role: "sig", desc: "Kapasitor Timing Osilator" },
        { num: 6, name: "RT", role: "sig", desc: "Resistor Timing Osilator" },
        {
          num: 7,
          name: "DISCH",
          role: "sig",
          desc: "Pengatur Dead-Time Discharge",
        },
        { num: 8, name: "SS", role: "sig", desc: "Kapasitor Soft-Start" },
        {
          num: 9,
          name: "COMP",
          role: "sig",
          desc: "Kompensasi Error Amplifier",
        },
        { num: 10, name: "SHUTDOWN", role: "sig", desc: "Shutdown Proteksi" },
        {
          num: 11,
          name: "OUT A",
          role: "sig",
          desc: "Output Totem-Pole Kanal A",
        },
        {
          num: 12,
          name: "GND",
          role: "neg",
          desc: "Negatif (-) Ground Utama IC",
        },
        {
          num: 13,
          name: "VC",
          role: "pos",
          desc: "Positif (+) Suplai Driver Output",
        },
        {
          num: 14,
          name: "OUT B",
          role: "sig",
          desc: "Output Totem-Pole Kanal B",
        },
        {
          num: 15,
          name: "VCC",
          role: "pos",
          desc: "Positif (+) Catu Daya Utama IC",
        },
        { num: 16, name: "VREF", role: "pos", desc: "Referensi Presisi +5.1V" },
      ],
    },
    IR2153: {
      name: "IR2153",
      category: "PWM",
      categoryLabel: "PWM / SMPS",
      title: "Self-Oscillating Half-Bridge Gate Driver",
      pkg: "DIP-8",
      pkgType: "DIP",
      pinCount: 8,
      vccRange: "10V – 15.6V",
      posSummary: "Pin 1 (VCC) & Pin 8 (VB)",
      negSummary: "Pin 4 (COM) & Pin 6 (VS)",
      circuitSubtitle: "Rangkaian SMPS Self-Oscillating Half-Bridge Sederhana",
      circuitType: "HALF_BRIDGE_SMPS",
      aliases: ["IR2153D", "IR21531", "IR2151"],
      pins: [
        {
          num: 1,
          name: "VCC",
          role: "pos",
          desc: "Positif (+) Suplai Daya & Logika",
        },
        {
          num: 2,
          name: "RT",
          role: "sig",
          desc: "Resistor Pengatur Frekuensi",
        },
        { num: 3, name: "CT", role: "sig", desc: "Kapasitor Timing Osilator" },
        {
          num: 4,
          name: "COM",
          role: "neg",
          desc: "Negatif (-) Ground IC & Low-Side",
        },
        {
          num: 5,
          name: "LO",
          role: "sig",
          desc: "Output Gate MOSFET Low-Side",
        },
        {
          num: 6,
          name: "VS",
          role: "neg",
          desc: "Negatif / Return Floating High-Side",
        },
        {
          num: 7,
          name: "HO",
          role: "sig",
          desc: "Output Gate MOSFET High-Side",
        },
        {
          num: 8,
          name: "VB",
          role: "pos",
          desc: "Positif (+) Suplai Bootstrap High-Side",
        },
      ],
    },
    IR2110: {
      name: "IR2110",
      category: "PWM",
      categoryLabel: "PWM / SMPS",
      title: "High & Low Side Driver (500V)",
      pkg: "DIP-14",
      pkgType: "DIP",
      pinCount: 14,
      vccRange: "10V – 20V",
      posSummary: "Pin 13 (VCC), Pin 9 (VDD) & Pin 6 (VB)",
      negSummary: "Pin 2 (VSS), Pin 12 (COM) & Pin 5 (VS)",
      circuitSubtitle:
        "Driver Half-Bridge Terpisah (HIN/LIN) untuk SMPS & Inverter",
      circuitType: "HALF_BRIDGE_SMPS",
      aliases: ["IR2113"],
      pins: [
        { num: 1, name: "LO", role: "sig", desc: "Output Gate Low-Side" },
        { num: 2, name: "VSS", role: "neg", desc: "Negatif (-) Ground Logika" },
        { num: 3, name: "NC", role: "sig", desc: "Tidak Terhubung" },
        { num: 4, name: "NC", role: "sig", desc: "Tidak Terhubung" },
        { num: 5, name: "VS", role: "neg", desc: "Return Floating High-Side" },
        {
          num: 6,
          name: "VB",
          role: "pos",
          desc: "Positif (+) Suplai Bootstrap High-Side",
        },
        { num: 7, name: "HO", role: "sig", desc: "Output Gate High-Side" },
        { num: 8, name: "NC", role: "sig", desc: "Tidak Terhubung" },
        { num: 9, name: "VDD", role: "pos", desc: "Positif (+) Suplai Logika" },
        { num: 10, name: "HIN", role: "sig", desc: "Input Sinyal High-Side" },
        { num: 11, name: "SD", role: "sig", desc: "Shutdown Proteksi" },
        { num: 12, name: "COM", role: "neg", desc: "Negatif (-) Ground Daya" },
        {
          num: 13,
          name: "VCC",
          role: "pos",
          desc: "Positif (+) Suplai Driver",
        },
        { num: 14, name: "LIN", role: "sig", desc: "Input Sinyal Low-Side" },
      ],
    },
    UC3842: {
      name: "UC3842",
      category: "PWM",
      categoryLabel: "PWM / SMPS",
      title: "Current-Mode PWM Flyback Controller",
      pkg: "DIP-8",
      pkgType: "DIP",
      pinCount: 8,
      vccRange: "12V – 30V",
      posSummary: "Pin 7 (VCC)",
      negSummary: "Pin 5 (GND)",
      circuitSubtitle:
        "Rangkaian Power Supply Flyback AC-DC dengan Optocoupler",
      circuitType: "FLYBACK_SMPS",
      aliases: ["UC3843", "UC3844", "UC3845", "KA3842", "UC3842AN"],
      pins: [
        {
          num: 1,
          name: "COMP",
          role: "sig",
          desc: "Kompensasi Error Amplifier",
        },
        {
          num: 2,
          name: "VFB",
          role: "sig",
          desc: "Umpan Balik Tegangan (Feedback)",
        },
        {
          num: 3,
          name: "ISENSE",
          role: "sig",
          desc: "Sensor Arus Sumber MOSFET",
        },
        {
          num: 4,
          name: "RT/CT",
          role: "sig",
          desc: "Resistor & Kapasitor Osilator",
        },
        {
          num: 5,
          name: "GND",
          role: "neg",
          desc: "Negatif (-) Ground Utama IC",
        },
        { num: 6, name: "OUT", role: "sig", desc: "Output Gate Drive MOSFET" },
        {
          num: 7,
          name: "VCC",
          role: "pos",
          desc: "Positif (+) Catu Daya Utama IC",
        },
        { num: 8, name: "VREF", role: "pos", desc: "Referensi Tegangan +5V" },
      ],
    },
    NE555: {
      name: "NE555",
      category: "TIMER",
      categoryLabel: "Timer / Op-Amp / Logika",
      title: "Precision Timer / Pulse & PWM Generator",
      pkg: "DIP-8",
      pkgType: "DIP",
      pinCount: 8,
      vccRange: "4.5V – 16V",
      posSummary: "Pin 8 (VCC) & Pin 4 (RESET)",
      negSummary: "Pin 1 (GND)",
      circuitSubtitle:
        "Rangkaian Astable Multivibrator (Pembangkit Pulsa / LED Blinker)",
      circuitType: "ASTABLE_555",
      aliases: ["LM555", "SE555", "NA555", "NE555P", "555"],
      pins: [
        {
          num: 1,
          name: "GND",
          role: "neg",
          desc: "Negatif (-) Ground Utama IC",
        },
        {
          num: 2,
          name: "TRIG",
          role: "sig",
          desc: "Pemicu Awal Pulsa (< 1/3 VCC)",
        },
        {
          num: 3,
          name: "OUT",
          role: "sig",
          desc: "Output Gelombang Kotak / PWM",
        },
        {
          num: 4,
          name: "RESET",
          role: "pos",
          desc: "Reset Aktif Rendah (Hubung ke +VCC)",
        },
        {
          num: 5,
          name: "CTRL",
          role: "sig",
          desc: "Tegangan Kontrol (Kapasitor 10nF)",
        },
        {
          num: 6,
          name: "THRES",
          role: "sig",
          desc: "Ambang Batas Atas (> 2/3 VCC)",
        },
        {
          num: 7,
          name: "DISCH",
          role: "sig",
          desc: "Pengosongan Kapasitor Timing",
        },
        {
          num: 8,
          name: "VCC",
          role: "pos",
          desc: "Positif (+) Catu Daya Utama IC",
        },
      ],
    },
    LM358: {
      name: "LM358",
      category: "TIMER",
      categoryLabel: "Timer / Op-Amp / Logika",
      title: "Dual Operational Amplifier (Low-Power)",
      pkg: "DIP-8",
      pkgType: "DIP",
      pinCount: 8,
      vccRange: "3V – 32V",
      posSummary: "Pin 8 (VCC+)",
      negSummary: "Pin 4 (GND / VEE-)",
      circuitSubtitle:
        "Penguat Non-Inverting Gain (Preamp Sinyal / Komparator)",
      circuitType: "OPAMP_NONINV",
      aliases: ["LM358P", "LM358N", "LM358D"],
      pins: [
        { num: 1, name: "OUT 1", role: "sig", desc: "Output Op-Amp Kanal 1" },
        {
          num: 2,
          name: "IN 1-",
          role: "sig",
          desc: "Input Inverting (-) Kanal 1",
        },
        {
          num: 3,
          name: "IN 1+",
          role: "sig",
          desc: "Input Non-Inverting (+) Kanal 1",
        },
        {
          num: 4,
          name: "GND / V-",
          role: "neg",
          desc: "Negatif (-) Ground atau Suplai -V",
        },
        {
          num: 5,
          name: "IN 2+",
          role: "sig",
          desc: "Input Non-Inverting (+) Kanal 2",
        },
        {
          num: 6,
          name: "IN 2-",
          role: "sig",
          desc: "Input Inverting (-) Kanal 2",
        },
        { num: 7, name: "OUT 2", role: "sig", desc: "Output Op-Amp Kanal 2" },
        {
          num: 8,
          name: "VCC+",
          role: "pos",
          desc: "Positif (+) Catu Daya Utama IC",
        },
      ],
    },
    NE5532: {
      name: "NE5532",
      category: "AUDIO",
      categoryLabel: "Audio",
      title: "Dual Low-Noise High-Speed Audio Operational Amplifier",
      pkg: "DIP-8",
      pkgType: "DIP",
      pinCount: 8,
      vccRange: "±3V – ±20V",
      posSummary: "Pin 8 (VCC+)",
      negSummary: "Pin 4 (VEE-)",
      circuitSubtitle: "Preamp & Mixer Audio Hi-Fi Low-Noise",
      circuitType: "OPAMP_NONINV",
      aliases: ["NE5532P", "NE5532N", "TL072", "TL072CP", "TL082", "TL082CP"],
      pins: dualOpAmp8Pins,
    },
    LM324: {
      name: "LM324",
      category: "TIMER",
      categoryLabel: "Timer / Op-Amp / Logika",
      title: "Quad Low-Power Operational Amplifier (4 Op-Amp)",
      pkg: "DIP-14",
      pkgType: "DIP",
      pinCount: 14,
      vccRange: "3V – 32V",
      posSummary: "Pin 4 (VCC+)",
      negSummary: "Pin 11 (GND / VEE-)",
      circuitSubtitle: "Penguat / Komparator 4 Kanal dalam Satu Kemasan DIP-14",
      circuitType: "OPAMP_NONINV",
      aliases: ["LM324N", "TL074", "TL074CN", "TL084", "TL084CN"],
      pins: [
        { num: 1, name: "OUT 1", role: "sig", desc: "Output Op-Amp 1" },
        {
          num: 2,
          name: "IN 1-",
          role: "sig",
          desc: "Input Inverting (-) Op-Amp 1",
        },
        {
          num: 3,
          name: "IN 1+",
          role: "sig",
          desc: "Input Non-Inverting (+) Op-Amp 1",
        },
        {
          num: 4,
          name: "VCC+",
          role: "pos",
          desc: "Positif (+) Suplai Utama IC",
        },
        {
          num: 5,
          name: "IN 2+",
          role: "sig",
          desc: "Input Non-Inverting (+) Op-Amp 2",
        },
        {
          num: 6,
          name: "IN 2-",
          role: "sig",
          desc: "Input Inverting (-) Op-Amp 2",
        },
        { num: 7, name: "OUT 2", role: "sig", desc: "Output Op-Amp 2" },
        { num: 8, name: "OUT 3", role: "sig", desc: "Output Op-Amp 3" },
        {
          num: 9,
          name: "IN 3-",
          role: "sig",
          desc: "Input Inverting (-) Op-Amp 3",
        },
        {
          num: 10,
          name: "IN 3+",
          role: "sig",
          desc: "Input Non-Inverting (+) Op-Amp 3",
        },
        {
          num: 11,
          name: "GND / V-",
          role: "neg",
          desc: "Negatif (-) Ground / Suplai -V",
        },
        {
          num: 12,
          name: "IN 4+",
          role: "sig",
          desc: "Input Non-Inverting (+) Op-Amp 4",
        },
        {
          num: 13,
          name: "IN 4-",
          role: "sig",
          desc: "Input Inverting (-) Op-Amp 4",
        },
        { num: 14, name: "OUT 4", role: "sig", desc: "Output Op-Amp 4" },
      ],
    },
    LM393: {
      name: "LM393",
      category: "TIMER",
      categoryLabel: "Timer / Op-Amp / Logika",
      title: "Dual Differential Voltage Comparator (Open-Collector)",
      pkg: "DIP-8",
      pkgType: "DIP",
      pinCount: 8,
      vccRange: "2V – 36V",
      posSummary: "Pin 8 (VCC+)",
      negSummary: "Pin 4 (GND)",
      circuitSubtitle: "Komparator Tegangan Ganda (Sensor / Detektor Level)",
      circuitType: "OPAMP_NONINV",
      aliases: ["LM393P", "LM393N", "LM311"],
      pins: [
        { num: 1, name: "OUT A", role: "sig", desc: "Output Komparator A" },
        { num: 2, name: "IN A-", role: "sig", desc: "Input Inverting (-) A" },
        {
          num: 3,
          name: "IN A+",
          role: "sig",
          desc: "Input Non-Inverting (+) A",
        },
        { num: 4, name: "GND", role: "neg", desc: "Negatif (-) Ground Utama" },
        {
          num: 5,
          name: "IN B+",
          role: "sig",
          desc: "Input Non-Inverting (+) B",
        },
        { num: 6, name: "IN B-", role: "sig", desc: "Input Inverting (-) B" },
        { num: 7, name: "OUT B", role: "sig", desc: "Output Komparator B" },
        { num: 8, name: "VCC+", role: "pos", desc: "Positif (+) Suplai Daya" },
      ],
    },
    LM741: {
      name: "LM741",
      category: "TIMER",
      categoryLabel: "Timer / Op-Amp / Logika",
      title: "Single General-Purpose Operational Amplifier",
      pkg: "DIP-8",
      pkgType: "DIP",
      pinCount: 8,
      vccRange: "±5V – ±18V",
      posSummary: "Pin 7 (VCC+)",
      negSummary: "Pin 4 (VEE-)",
      circuitSubtitle:
        "Penguat Operasional Tunggal Klasik (Buffer / Integrator / Gain)",
      circuitType: "OPAMP_NONINV",
      aliases: ["UA741", "741", "LF351"],
      pins: [
        { num: 1, name: "OFFSET N1", role: "sig", desc: "Offset Null 1" },
        { num: 2, name: "IN-", role: "sig", desc: "Input Inverting (-)" },
        { num: 3, name: "IN+", role: "sig", desc: "Input Non-Inverting (+)" },
        {
          num: 4,
          name: "VEE (-)",
          role: "neg",
          desc: "Negatif (-) Suplai Daya",
        },
        { num: 5, name: "OFFSET N2", role: "sig", desc: "Offset Null 2" },
        { num: 6, name: "OUT", role: "sig", desc: "Output Sinyal" },
        {
          num: 7,
          name: "VCC (+)",
          role: "pos",
          desc: "Positif (+) Suplai Daya",
        },
        { num: 8, name: "NC", role: "sig", desc: "Tidak Terhubung" },
      ],
    },
    CD4017: {
      name: "CD4017",
      category: "TIMER",
      categoryLabel: "Timer / Op-Amp / Logika",
      title: "CMOS Decade Counter / Divider (LED Running / Sequencer)",
      pkg: "DIP-16",
      pkgType: "DIP",
      pinCount: 16,
      vccRange: "3V – 15V",
      posSummary: "Pin 16 (VDD)",
      negSummary: "Pin 8 (VSS / GND)",
      circuitSubtitle: "Pencacah Urutan 10 Langkah (Running LED / Sequencer)",
      circuitType: "ASTABLE_555",
      aliases: ["HEF4017", "CD4017BE"],
      pins: [
        { num: 1, name: "Q5", role: "sig", desc: "Output Urutan ke-5" },
        { num: 2, name: "Q1", role: "sig", desc: "Output Urutan ke-1" },
        { num: 3, name: "Q0", role: "sig", desc: "Output Urutan ke-0" },
        { num: 4, name: "Q2", role: "sig", desc: "Output Urutan ke-2" },
        { num: 5, name: "Q6", role: "sig", desc: "Output Urutan ke-6" },
        { num: 6, name: "Q7", role: "sig", desc: "Output Urutan ke-7" },
        { num: 7, name: "Q3", role: "sig", desc: "Output Urutan ke-3" },
        {
          num: 8,
          name: "VSS (GND)",
          role: "neg",
          desc: "Negatif (-) Ground CMOS",
        },
        { num: 9, name: "Q8", role: "sig", desc: "Output Urutan ke-8" },
        { num: 10, name: "Q4", role: "sig", desc: "Output Urutan ke-4" },
        { num: 11, name: "Q9", role: "sig", desc: "Output Urutan ke-9" },
        {
          num: 12,
          name: "CARRY OUT",
          role: "sig",
          desc: "Carry Output setiap 10 Pulsa",
        },
        {
          num: 13,
          name: "CLK INH",
          role: "sig",
          desc: "Clock Inhibit (ke GND)",
        },
        { num: 14, name: "CLK", role: "sig", desc: "Input Pulsa Clock" },
        { num: 15, name: "RESET", role: "sig", desc: "Reset ke Q0 (ke GND)" },
        {
          num: 16,
          name: "VDD (+)",
          role: "pos",
          desc: "Positif (+) Suplai CMOS",
        },
      ],
    },
    ULN2003: {
      name: "ULN2003",
      category: "TIMER",
      categoryLabel: "Timer / Op-Amp / Logika",
      title: "7-Channel High-Voltage High-Current Darlington Driver",
      pkg: "DIP-16",
      pkgType: "DIP",
      pinCount: 16,
      vccRange: "5V – 50V (Beban)",
      posSummary: "Pin 9 (COM / Flyback +)",
      negSummary: "Pin 8 (GND / E)",
      circuitSubtitle: "Driver Relay / Stepper / Beban Induktif 7 Kanal",
      circuitType: "GENERIC_IC",
      aliases: ["ULN2003A", "ULN2003AN", "ULN2004"],
      pins: [
        { num: 1, name: "IN 1", role: "sig", desc: "Input Kanal 1" },
        { num: 2, name: "IN 2", role: "sig", desc: "Input Kanal 2" },
        { num: 3, name: "IN 3", role: "sig", desc: "Input Kanal 3" },
        { num: 4, name: "IN 4", role: "sig", desc: "Input Kanal 4" },
        { num: 5, name: "IN 5", role: "sig", desc: "Input Kanal 5" },
        { num: 6, name: "IN 6", role: "sig", desc: "Input Kanal 6" },
        { num: 7, name: "IN 7", role: "sig", desc: "Input Kanal 7" },
        {
          num: 8,
          name: "GND",
          role: "neg",
          desc: "Negatif (-) Ground / Emitor",
        },
        {
          num: 9,
          name: "COM (+)",
          role: "pos",
          desc: "Positif (+) Dioda Flyback / Suplai Beban",
        },
        {
          num: 10,
          name: "OUT 7",
          role: "sig",
          desc: "Output Open-Collector 7",
        },
        {
          num: 11,
          name: "OUT 6",
          role: "sig",
          desc: "Output Open-Collector 6",
        },
        {
          num: 12,
          name: "OUT 5",
          role: "sig",
          desc: "Output Open-Collector 5",
        },
        {
          num: 13,
          name: "OUT 4",
          role: "sig",
          desc: "Output Open-Collector 4",
        },
        {
          num: 14,
          name: "OUT 3",
          role: "sig",
          desc: "Output Open-Collector 3",
        },
        {
          num: 15,
          name: "OUT 2",
          role: "sig",
          desc: "Output Open-Collector 2",
        },
        {
          num: 16,
          name: "OUT 1",
          role: "sig",
          desc: "Output Open-Collector 1",
        },
      ],
    },
    MAX232: {
      name: "MAX232",
      category: "TIMER",
      categoryLabel: "Timer / Op-Amp / Logika",
      title: "Dual RS-232 Transmitter / Receiver (+5V)",
      pkg: "DIP-16",
      pkgType: "DIP",
      pinCount: 16,
      vccRange: "4.5V – 5.5V",
      posSummary: "Pin 16 (VCC +5V)",
      negSummary: "Pin 15 (GND)",
      circuitSubtitle: "Konverter Level TTL UART ke RS-232 dengan Charge Pump",
      circuitType: "GENERIC_IC",
      aliases: ["MAX232N", "MAX232CPE"],
      pins: [
        {
          num: 1,
          name: "C1+",
          role: "sig",
          desc: "Kapasitor Charge Pump 1 (+)",
        },
        {
          num: 2,
          name: "V+",
          role: "pos",
          desc: "Positif (+) Doubler (~+10V)",
        },
        {
          num: 3,
          name: "C1-",
          role: "sig",
          desc: "Kapasitor Charge Pump 1 (-)",
        },
        {
          num: 4,
          name: "C2+",
          role: "sig",
          desc: "Kapasitor Charge Pump 2 (+)",
        },
        {
          num: 5,
          name: "C2-",
          role: "sig",
          desc: "Kapasitor Charge Pump 2 (-)",
        },
        {
          num: 6,
          name: "V-",
          role: "neg",
          desc: "Negatif (-) Inverter (~-10V)",
        },
        {
          num: 7,
          name: "T2 OUT",
          role: "sig",
          desc: "Output RS-232 Transmitter 2",
        },
        { num: 8, name: "R2 IN", role: "sig", desc: "Input RS-232 Receiver 2" },
        { num: 9, name: "R2 OUT", role: "sig", desc: "Output TTL Receiver 2" },
        {
          num: 10,
          name: "T2 IN",
          role: "sig",
          desc: "Input TTL Transmitter 2",
        },
        {
          num: 11,
          name: "T1 IN",
          role: "sig",
          desc: "Input TTL Transmitter 1",
        },
        { num: 12, name: "R1 OUT", role: "sig", desc: "Output TTL Receiver 1" },
        {
          num: 13,
          name: "R1 IN",
          role: "sig",
          desc: "Input RS-232 Receiver 1",
        },
        {
          num: 14,
          name: "T1 OUT",
          role: "sig",
          desc: "Output RS-232 Transmitter 1",
        },
        { num: 15, name: "GND", role: "neg", desc: "Negatif (-) Ground Utama" },
        {
          num: 16,
          name: "VCC (+5V)",
          role: "pos",
          desc: "Positif (+) Catu Daya +5V",
        },
      ],
    },
    TDA2030: {
      name: "TDA2030",
      category: "AUDIO",
      categoryLabel: "Audio",
      title: "14W–18W Hi-Fi Audio Power Amplifier",
      pkg: "Pentawatt-5",
      pkgType: "TO220_5",
      pinCount: 5,
      vccRange: "±6V – ±18V",
      posSummary: "Pin 5 (+Vs Positif)",
      negSummary: "Pin 3 (-Vs Negatif / Tab)",
      circuitSubtitle:
        "Rangkaian Power Amplifier Audio OCL Suplai Simetris (+Vs / 0 / -Vs)",
      circuitType: "AUDIO_AMP_TDA",
      aliases: ["TDA2030A", "TDA2050", "LM1875"],
      pins: [
        {
          num: 1,
          name: "IN+",
          role: "sig",
          desc: "Input Sinyal Audio Non-Inverting",
        },
        {
          num: 2,
          name: "IN-",
          role: "sig",
          desc: "Umpan Balik Gain (Feedback)",
        },
        {
          num: 3,
          name: "-Vs",
          role: "neg",
          desc: "Negatif (-) Suplai Simetris & Tab Bodi",
        },
        {
          num: 4,
          name: "OUT",
          role: "sig",
          desc: "Output Menuju Speaker (4Ω / 8Ω)",
        },
        {
          num: 5,
          name: "+Vs",
          role: "pos",
          desc: "Positif (+) Suplai Daya Simetris",
        },
      ],
    },
    PT2399: {
      name: "PT2399",
      category: "AUDIO",
      categoryLabel: "Audio",
      title: "Echo / Delay Digital Audio Processor IC",
      pkg: "DIP-16",
      pkgType: "DIP",
      pinCount: 16,
      vccRange: "4.5V – 5.5V",
      posSummary: "Pin 1 (VCC +5V) & Pin 2 (REF)",
      negSummary: "Pin 3 (AGND) & Pin 4 (DGND)",
      circuitSubtitle: "Prosesor Efek Echo / Delay Audio dengan Suplai +5V",
      circuitType: "OPAMP_NONINV",
      aliases: ["PT2399N"],
      pins: [
        {
          num: 1,
          name: "VCC (+5V)",
          role: "pos",
          desc: "Positif (+) Catu Daya +5V",
        },
        {
          num: 2,
          name: "REF (+2.5V)",
          role: "pos",
          desc: "Referensi Tegangan Bias Tengah",
        },
        {
          num: 3,
          name: "AGND",
          role: "neg",
          desc: "Negatif (-) Analog Ground",
        },
        {
          num: 4,
          name: "DGND",
          role: "neg",
          desc: "Negatif (-) Digital Ground",
        },
        { num: 5, name: "CLK_O", role: "sig", desc: "Clock Output" },
        { num: 6, name: "COMP1", role: "sig", desc: "Kompensasi Loop 1" },
        { num: 7, name: "COMP2", role: "sig", desc: "Kompensasi Loop 2" },
        {
          num: 8,
          name: "LPF2_IN",
          role: "sig",
          desc: "Input Low-Pass Filter 2",
        },
        {
          num: 9,
          name: "LPF2_OUT",
          role: "sig",
          desc: "Output Low-Pass Filter 2",
        },
        {
          num: 10,
          name: "LPF1_OUT",
          role: "sig",
          desc: "Output Low-Pass Filter 1",
        },
        {
          num: 11,
          name: "LPF1_IN",
          role: "sig",
          desc: "Input Low-Pass Filter 1",
        },
        {
          num: 12,
          name: "VCO",
          role: "sig",
          desc: "Pengatur Delay / Clock VCO",
        },
        { num: 13, name: "MODE", role: "sig", desc: "Mode Operasional" },
        {
          num: 14,
          name: "OP2_OUT",
          role: "sig",
          desc: "Output Op-Amp 2 (Echo/Delay)",
        },
        { num: 15, name: "OP2_IN", role: "sig", desc: "Input Op-Amp 2" },
        { num: 16, name: "OP1_IN", role: "sig", desc: "Input Op-Amp 1" },
      ],
    },
    TDA7294: {
      name: "TDA7294",
      category: "AUDIO",
      categoryLabel: "Audio",
      title: "100W DMOS Audio Power Amplifier (Standby / Mute)",
      pkg: "Multiwatt-15",
      pkgType: "TO220_5",
      pinCount: 5,
      vccRange: "±10V – ±40V",
      posSummary: "Pin 5 (+Vs Positif)",
      negSummary: "Pin 3 (-Vs Negatif)",
      circuitSubtitle:
        "Power Amplifier Audio Daya Tinggi dengan Suplai Simetris",
      circuitType: "AUDIO_AMP_TDA",
      aliases: ["TDA7293", "TDA7294V"],
      pins: [
        {
          num: 1,
          name: "STBY",
          role: "sig",
          desc: "Kontrol Standby (Aktif Tinggi)",
        },
        { num: 2, name: "MUTE", role: "sig", desc: "Kontrol Mute Audio" },
        {
          num: 3,
          name: "-Vs",
          role: "neg",
          desc: "Negatif (-) Suplai Simetris",
        },
        { num: 4, name: "OUT", role: "sig", desc: "Output Speaker" },
        {
          num: 5,
          name: "+Vs",
          role: "pos",
          desc: "Positif (+) Suplai Simetris",
        },
      ],
    },
    LM7805: createRegulatorIc("LM7805", "+5V", [
      "7805",
      "L7805",
      "MC7805",
      "KA7805",
    ]),
    LM7806: createRegulatorIc("LM7806", "+6V", ["7806", "L7806"]),
    LM7808: createRegulatorIc("LM7808", "+8V", ["7808", "L7808"]),
    LM7809: createRegulatorIc("LM7809", "+9V", ["7809", "L7809"]),
    LM7812: createRegulatorIc("LM7812", "+12V", [
      "7812",
      "L7812",
      "MC7812",
      "KA7812",
    ]),
    LM7815: createRegulatorIc("LM7815", "+15V", ["7815", "L7815"]),
    LM7824: createRegulatorIc("LM7824", "+24V", ["7824", "L7824"]),
    LM7905: createNegRegulatorIc("LM7905", "-5V", ["7905", "L7905"]),
    LM7912: createNegRegulatorIc("LM7912", "-12V", ["7912", "L7912"]),
    LM7915: createNegRegulatorIc("LM7915", "-15V", ["7915", "L7915"]),
    LM317: {
      name: "LM317",
      category: "REG",
      categoryLabel: "Regulator",
      title: "Adjustable Positive Voltage Regulator (1.25V – 37V)",
      pkg: "TO-220 (3-Pin)",
      pkgType: "TO220_3",
      pinCount: 3,
      vccRange: "3V – 40V (Vin–Vout)",
      posSummary: "Pin 3 (+Vin) & Pin 2 (+Vout)",
      negSummary: "Pin 1 (ADJ / Referensi Divider)",
      circuitSubtitle:
        "Regulator Tegangan Variabel dengan Pembagi Tegangan R1 & R2",
      circuitType: "LINEAR_REG",
      outLabel: "VOUT ADJ",
      aliases: ["LM317T", "317"],
      pins: [
        {
          num: 1,
          name: "ADJ",
          role: "neg",
          desc: "Pin Adjust / Referensi Pembagi Tegangan",
        },
        {
          num: 2,
          name: "VOUT (+)",
          role: "pos",
          desc: "Positif (+) Keluaran Tegangan Teratur",
        },
        {
          num: 3,
          name: "VIN (+)",
          role: "pos",
          desc: "Positif (+) Tegangan Masuk DC",
        },
      ],
    },
  };

  function updateCatalogCounter() {
    if (!catalogCountEl) return;
    const keys = Object.keys(icCatalog);
    const filtered = keys.filter(
      (k) =>
        activeCategoryFilter === "ALL" ||
        icCatalog[k].category === activeCategoryFilter,
    ).length;
    const label =
      activeCategoryFilter === "ALL" ? "Total" : activeCategoryFilter;
    catalogCountEl.textContent = `Database ${label}: ${filtered} Seri IC`;
  }

  function renderIcPackageSvg(ic) {
    if (!pkgSvg) return;

    if (ic.pkgType === "DIP") {
      const half = ic.pinCount / 2;
      const bodyW = half <= 4 ? 220 : half <= 7 ? 286 : 330;
      const bodyH = 112;
      const bodyX = (540 - bodyW) / 2;
      const bodyY = 82;
      const stepX = bodyW / (half + 1);

      let pinsSvg = "";
      for (let i = 0; i < half; i++) {
        const px = bodyX + stepX * (i + 1);

        const botPin = ic.pins[i];
        const botColor =
          botPin.role === "pos"
            ? "#ef4444"
            : botPin.role === "neg"
              ? "#38bdf8"
              : "#cbd5e1";
        const botTextColor =
          botPin.role === "pos"
            ? "#fca5a5"
            : botPin.role === "neg"
              ? "#7dd3fc"
              : "#fde047";

        pinsSvg += `
          <rect x="${px - 7}" y="${bodyY + bodyH}" width="14" height="24" rx="2" fill="${botColor}" stroke="#0f172a" stroke-width="1.2"/>
          <text x="${px}" y="${bodyY + bodyH - 8}" text-anchor="middle" fill="#f8fafc" font-family="monospace" font-size="10.5" font-weight="bold">${botPin.num}</text>
          <text x="${px}" y="${bodyY + bodyH + 39}" text-anchor="middle" fill="${botTextColor}" font-family="monospace" font-size="9.5" font-weight="bold">${botPin.name}</text>
        `;

        const topPin = ic.pins[ic.pinCount - 1 - i];
        const topColor =
          topPin.role === "pos"
            ? "#ef4444"
            : topPin.role === "neg"
              ? "#38bdf8"
              : "#cbd5e1";
        const topTextColor =
          topPin.role === "pos"
            ? "#fca5a5"
            : topPin.role === "neg"
              ? "#7dd3fc"
              : "#fde047";

        pinsSvg += `
          <rect x="${px - 7}" y="${bodyY - 24}" width="14" height="24" rx="2" fill="${topColor}" stroke="#0f172a" stroke-width="1.2"/>
          <text x="${px}" y="${bodyY + 16}" text-anchor="middle" fill="#f8fafc" font-family="monospace" font-size="10.5" font-weight="bold">${topPin.num}</text>
          <text x="${px}" y="${bodyY - 31}" text-anchor="middle" fill="${topTextColor}" font-family="monospace" font-size="9.5" font-weight="bold">${topPin.name}</text>
        `;
      }

      pkgSvg.innerHTML = `
        <defs>
          <linearGradient id="icDipGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#282d38"/>
            <stop offset="50%" stop-color="#14171f"/>
            <stop offset="100%" stop-color="#0a0c10"/>
          </linearGradient>
        </defs>
        <text x="18" y="24" fill="rgba(255,255,255,0.9)" font-family="monospace" font-weight="bold" font-size="13">U1 (${ic.pkg})</text>
        <text x="522" y="24" text-anchor="end" fill="#facc15" font-family="monospace" font-weight="bold" font-size="13">${ic.name}</text>

        ${pinsSvg}

        <rect x="${bodyX}" y="${bodyY}" width="${bodyW}" height="${bodyH}" rx="8" fill="url(#icDipGrad)" stroke="#64748b" stroke-width="2"/>
        <path d="M ${bodyX},${bodyY + bodyH / 2 - 14} A 14,14 0 0,1 ${bodyX},${bodyY + bodyH / 2 + 14}" fill="#0b5d33" stroke="#64748b" stroke-width="1.8"/>
        <circle cx="${bodyX + 18}" cy="${bodyY + bodyH - 18}" r="5.5" fill="#facc15"/>
        <text x="${bodyX + 29}" y="${bodyY + bodyH - 14}" fill="#fde047" font-family="monospace" font-size="10" font-weight="bold">PIN 1</text>

        <text x="270" y="${bodyY + bodyH / 2 + 6}" text-anchor="middle" fill="#ffffff" font-family="monospace" font-weight="bold" font-size="22" letter-spacing="2">${ic.name}</text>
      `;
      return;
    }

    const count = ic.pinCount;
    const bodyW = 150;
    const bodyX = (540 - bodyW) / 2;
    const stepX = bodyW / (count + 1);
    let pinsSvg = "";

    for (let i = 0; i < count; i++) {
      const pin = ic.pins[i];
      const px = bodyX + stepX * (i + 1);
      const pinColor =
        pin.role === "pos"
          ? "#ef4444"
          : pin.role === "neg"
            ? "#38bdf8"
            : "#cbd5e1";
      const txtColor =
        pin.role === "pos"
          ? "#fca5a5"
          : pin.role === "neg"
            ? "#7dd3fc"
            : "#fde047";

      pinsSvg += `
        <rect x="${px - 5}" y="152" width="10" height="48" rx="2.5" fill="${pinColor}" stroke="#0f172a" stroke-width="1.2"/>
        <circle cx="${px}" cy="218" r="12" fill="rgba(15,23,42,0.85)" stroke="${pinColor}" stroke-width="1.6"/>
        <text x="${px}" y="222" text-anchor="middle" fill="${txtColor}" font-family="monospace" font-size="11" font-weight="bold">${pin.num}</text>
        <text x="${px}" y="246" text-anchor="middle" fill="${txtColor}" font-family="monospace" font-size="10" font-weight="bold">${pin.name}</text>
      `;
    }

    pkgSvg.innerHTML = `
      <text x="18" y="26" fill="rgba(255,255,255,0.9)" font-family="monospace" font-weight="bold" font-size="13">U1 (${ic.pkg})</text>
      <text x="522" y="26" text-anchor="end" fill="#facc15" font-family="monospace" font-weight="bold" font-size="13">${ic.name}</text>

      <rect x="${bodyX + 10}" y="38" width="${bodyW - 20}" height="44" rx="4" fill="#cbd5e1" stroke="#f8fafc" stroke-width="1.5"/>
      <circle cx="270" cy="58" r="10" fill="#0b5d33" stroke="#475569" stroke-width="2"/>
      ${pinsSvg}
      <rect x="${bodyX}" y="82" width="${bodyW}" height="72" rx="6" fill="#181c24" stroke="#64748b" stroke-width="2"/>
      <text x="270" y="124" text-anchor="middle" fill="#ffffff" font-family="monospace" font-weight="bold" font-size="20" letter-spacing="1.5">${ic.name}</text>
    `;
  }

  function renderIcCircuitSvg(ic) {
    if (!circuitSvg) return;

    if (ic.circuitType === "HALF_BRIDGE_SMPS") {
      circuitSvg.innerHTML = `
        <g font-family="monospace" font-size="11" font-weight="bold">
          <line x1="60" y1="26" x2="465" y2="26" stroke="#ef4444" stroke-width="2.5"/>
          <text x="64" y="20" fill="#f87171">+VCC / +HV BUS</text>

          <line x1="60" y1="205" x2="465" y2="205" stroke="#38bdf8" stroke-width="2.5"/>
          <text x="64" y="198" fill="#7dd3fc">-GND / COM (NEGATIF)</text>

          <rect x="85" y="54" width="145" height="122" rx="8" fill="#161e2e" stroke="#facc15" stroke-width="2"/>
          <text x="157" y="80" text-anchor="middle" fill="#facc15" font-size="15">${ic.name}</text>
          <text x="157" y="96" text-anchor="middle" fill="#94a3b8" font-size="10">HALF-BRIDGE DRIVER</text>

          <line x1="120" y1="26" x2="120" y2="54" stroke="#ef4444" stroke-width="2"/>
          <text x="126" y="45" fill="#fca5a5">VCC(+)</text>

          <polygon points="182,36 196,43 182,50" fill="#ef4444"/>
          <line x1="120" y1="43" x2="255" y2="43" stroke="#ef4444" stroke-width="1.8"/>
          <line x1="255" y1="43" x2="255" y2="74" stroke="#ef4444" stroke-width="1.8"/>
          <text x="262" y="54" fill="#fca5a5">VB(+)</text>
          <rect x="247" y="76" width="16" height="6" fill="#facc15"/>
          <rect x="247" y="86" width="16" height="6" fill="#facc15"/>
          <text x="269" y="87" fill="#fde047" font-size="9.5">C-BOOT</text>
          <line x1="255" y1="92" x2="255" y2="116" stroke="#38bdf8" stroke-width="1.8"/>

          <line x1="120" y1="176" x2="120" y2="205" stroke="#38bdf8" stroke-width="2"/>
          <text x="126" y="193" fill="#7dd3fc">COM(-)</text>

          <line x1="230" y1="74" x2="325" y2="74" stroke="#4ade80" stroke-width="2"/>
          <text x="236" y="69" fill="#4ade80">HO</text>

          <line x1="230" y1="154" x2="325" y2="154" stroke="#4ade80" stroke-width="2"/>
          <text x="236" y="149" fill="#4ade80">LO</text>

          <rect x="325" y="48" width="54" height="44" rx="5" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8"/>
          <text x="352" y="68" text-anchor="middle" fill="#ffffff">Q1</text>
          <text x="352" y="82" text-anchor="middle" fill="#94a3b8" font-size="9">N-MOS</text>
          <line x1="352" y1="26" x2="352" y2="48" stroke="#ef4444" stroke-width="2"/>
          <line x1="352" y1="92" x2="352" y2="132" stroke="#facc15" stroke-width="2"/>

          <line x1="230" y1="116" x2="352" y2="116" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="4,3"/>
          <text x="236" y="111" fill="#7dd3fc">VS(-)</text>

          <rect x="325" y="132" width="54" height="44" rx="5" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8"/>
          <text x="352" y="152" text-anchor="middle" fill="#ffffff">Q2</text>
          <text x="352" y="166" text-anchor="middle" fill="#94a3b8" font-size="9">N-MOS</text>
          <line x1="352" y1="176" x2="352" y2="205" stroke="#38bdf8" stroke-width="2"/>

          <line x1="352" y1="116" x2="425" y2="116" stroke="#facc15" stroke-width="2"/>
          <rect x="425" y="86" width="52" height="60" rx="6" fill="#0f172a" stroke="#facc15" stroke-width="1.8"/>
          <text x="451" y="113" text-anchor="middle" fill="#facc15">TRAFO</text>
          <text x="451" y="127" text-anchor="middle" fill="#cbd5e1" font-size="9.5">SMPS</text>
        </g>
      `;
      return;
    }

    if (ic.circuitType === "ASTABLE_555") {
      circuitSvg.innerHTML = `
        <g font-family="monospace" font-size="11" font-weight="bold">
          <line x1="45" y1="24" x2="495" y2="24" stroke="#ef4444" stroke-width="2.5"/>
          <text x="50" y="18" fill="#f87171">+VCC / +VDD (${ic.posSummary})</text>

          <line x1="45" y1="206" x2="495" y2="206" stroke="#38bdf8" stroke-width="2.5"/>
          <text x="50" y="199" fill="#7dd3fc">-GND / VSS (${ic.negSummary})</text>

          <line x1="115" y1="24" x2="115" y2="48" stroke="#ef4444" stroke-width="2"/>
          <rect x="105" y="48" width="20" height="32" rx="3" fill="#1e293b" stroke="#facc15" stroke-width="1.6"/>
          <text x="98" y="68" text-anchor="end" fill="#fde047">R1</text>

          <line x1="115" y1="80" x2="115" y2="104" stroke="#cbd5e1" stroke-width="2"/>
          <rect x="105" y="104" width="20" height="32" rx="3" fill="#1e293b" stroke="#facc15" stroke-width="1.6"/>
          <text x="98" y="124" text-anchor="end" fill="#fde047">R2</text>

          <line x1="115" y1="136" x2="115" y2="164" stroke="#cbd5e1" stroke-width="2"/>
          <line x1="102" y1="164" x2="128" y2="164" stroke="#38bdf8" stroke-width="3"/>
          <line x1="102" y1="173" x2="128" y2="173" stroke="#38bdf8" stroke-width="3"/>
          <text x="96" y="172" text-anchor="end" fill="#7dd3fc">C1</text>
          <line x1="115" y1="173" x2="115" y2="206" stroke="#38bdf8" stroke-width="2"/>

          <rect x="205" y="54" width="145" height="122" rx="8" fill="#161e2e" stroke="#facc15" stroke-width="2"/>
          <text x="277" y="108" text-anchor="middle" fill="#facc15" font-size="18">${ic.name}</text>
          <text x="277" y="126" text-anchor="middle" fill="#94a3b8" font-size="10">${ic.pkg}</text>

          <line x1="277" y1="24" x2="277" y2="54" stroke="#ef4444" stroke-width="2"/>
          <text x="284" y="45" fill="#fca5a5">POS(+)</text>

          <line x1="277" y1="176" x2="277" y2="206" stroke="#38bdf8" stroke-width="2"/>
          <text x="284" y="194" fill="#7dd3fc">NEG(-)</text>

          <line x1="115" y1="92" x2="205" y2="92" stroke="#cbd5e1" stroke-width="1.8"/>
          <line x1="115" y1="148" x2="205" y2="148" stroke="#cbd5e1" stroke-width="1.8"/>

          <line x1="350" y1="115" x2="435" y2="115" stroke="#4ade80" stroke-width="2.2"/>
          <text x="357" y="108" fill="#4ade80">OUT</text>
          <rect x="435" y="103" width="65" height="26" rx="5" fill="#064e3b" stroke="#4ade80" stroke-width="1.6"/>
          <text x="467" y="120" text-anchor="middle" fill="#4ade80">OUTPUT</text>
        </g>
      `;
      return;
    }

    if (ic.circuitType === "AUDIO_AMP_TDA") {
      circuitSvg.innerHTML = `
        <g font-family="monospace" font-size="11" font-weight="bold">
          <line x1="45" y1="24" x2="495" y2="24" stroke="#ef4444" stroke-width="2.5"/>
          <text x="50" y="18" fill="#f87171">+Vs POSITIF (${ic.posSummary})</text>

          <line x1="45" y1="206" x2="495" y2="206" stroke="#38bdf8" stroke-width="2.5"/>
          <text x="50" y="199" fill="#7dd3fc">-Vs NEGATIF (${ic.negSummary})</text>

          <rect x="48" y="84" width="64" height="28" rx="5" fill="#1e293b" stroke="#facc15" stroke-width="1.6"/>
          <text x="80" y="102" text-anchor="middle" fill="#fde047">AUDIO IN</text>
          <line x1="112" y1="98" x2="195" y2="98" stroke="#facc15" stroke-width="2"/>

          <polygon points="195,58 195,172 345,115" fill="#161e2e" stroke="#facc15" stroke-width="2.2"/>
          <text x="242" y="112" text-anchor="middle" fill="#ffffff" font-size="15">${ic.name}</text>
          <text x="242" y="128" text-anchor="middle" fill="#94a3b8" font-size="9.5">AUDIO AMP</text>
          <text x="204" y="102" fill="#4ade80">IN+</text>
          <text x="204" y="142" fill="#cbd5e1">IN-</text>

          <line x1="255" y1="24" x2="255" y2="81" stroke="#ef4444" stroke-width="2"/>
          <text x="262" y="45" fill="#fca5a5">+Vs</text>

          <line x1="255" y1="149" x2="255" y2="206" stroke="#38bdf8" stroke-width="2"/>
          <text x="262" y="192" fill="#7dd3fc">-Vs</text>

          <polyline points="365,115 365,165 165,165 165,138 195,138" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4,3"/>

          <line x1="345" y1="115" x2="430" y2="115" stroke="#4ade80" stroke-width="2.4"/>
          <text x="352" y="108" fill="#4ade80">OUT</text>
          <rect x="430" y="94" width="68" height="42" rx="6" fill="#1e293b" stroke="#4ade80" stroke-width="1.8"/>
          <text x="464" y="113" text-anchor="middle" fill="#4ade80">SPEAKER</text>
          <text x="464" y="127" text-anchor="middle" fill="#cbd5e1" font-size="9.5">4Ω / 8Ω</text>
        </g>
      `;
      return;
    }

    if (ic.circuitType === "LINEAR_REG") {
      const outBadge = ic.outLabel || "VOUT";
      circuitSvg.innerHTML = `
        <g font-family="monospace" font-size="11" font-weight="bold">
          <line x1="45" y1="196" x2="495" y2="196" stroke="#38bdf8" stroke-width="2.5"/>
          <text x="50" y="189" fill="#7dd3fc">REFERENSI / NEGATIF (${ic.negSummary})</text>

          <rect x="42" y="72" width="76" height="34" rx="6" fill="#1e293b" stroke="#ef4444" stroke-width="1.8"/>
          <text x="80" y="88" text-anchor="middle" fill="#fca5a5">VIN DC</text>
          <text x="80" y="100" text-anchor="middle" fill="#cbd5e1" font-size="9.5">${ic.vccRange}</text>
          <line x1="118" y1="89" x2="205" y2="89" stroke="#ef4444" stroke-width="2.4"/>

          <line x1="158" y1="89" x2="158" y2="132" stroke="#ef4444" stroke-width="2"/>
          <line x1="145" y1="132" x2="171" y2="132" stroke="#facc15" stroke-width="3"/>
          <line x1="145" y1="141" x2="171" y2="141" stroke="#facc15" stroke-width="3"/>
          <line x1="158" y1="141" x2="158" y2="196" stroke="#38bdf8" stroke-width="2"/>
          <text x="139" y="140" text-anchor="end" fill="#fde047">C-IN</text>

          <rect x="205" y="62" width="130" height="72" rx="8" fill="#161e2e" stroke="#facc15" stroke-width="2"/>
          <text x="270" y="96" text-anchor="middle" fill="#facc15" font-size="17">${ic.name}</text>
          <text x="270" y="114" text-anchor="middle" fill="#94a3b8" font-size="10">${ic.pkg}</text>

          <line x1="270" y1="134" x2="270" y2="196" stroke="#38bdf8" stroke-width="2.2"/>
          <text x="277" y="168" fill="#7dd3fc">REF / GND</text>

          <line x1="335" y1="89" x2="422" y2="89" stroke="#4ade80" stroke-width="2.4"/>
          <line x1="382" y1="89" x2="382" y2="132" stroke="#4ade80" stroke-width="2"/>
          <line x1="369" y1="132" x2="395" y2="132" stroke="#facc15" stroke-width="3"/>
          <line x1="369" y1="141" x2="395" y2="141" stroke="#facc15" stroke-width="3"/>
          <line x1="382" y1="141" x2="382" y2="196" stroke="#38bdf8" stroke-width="2"/>
          <text x="401" y="140" fill="#fde047">C-OUT</text>

          <rect x="422" y="72" width="84" height="34" rx="6" fill="#064e3b" stroke="#4ade80" stroke-width="1.8"/>
          <text x="464" y="88" text-anchor="middle" fill="#4ade80">${outBadge}</text>
          <text x="464" y="100" text-anchor="middle" fill="#cbd5e1" font-size="9.5">STABIL</text>
        </g>
      `;
      return;
    }

    circuitSvg.innerHTML = `
      <g font-family="monospace" font-size="11" font-weight="bold">
        <line x1="45" y1="26" x2="495" y2="26" stroke="#ef4444" stroke-width="2.5"/>
        <text x="50" y="19" fill="#f87171">+VCC / +VDD (${ic.posSummary})</text>

        <line x1="45" y1="204" x2="495" y2="204" stroke="#38bdf8" stroke-width="2.5"/>
        <text x="50" y="197" fill="#7dd3fc">-GND / VSS (${ic.negSummary})</text>

        <rect x="65" y="88" width="90" height="52" rx="6" fill="#1e293b" stroke="#facc15" stroke-width="1.6"/>
        <text x="110" y="111" text-anchor="middle" fill="#fde047">INPUT / FB</text>
        <text x="110" y="126" text-anchor="middle" fill="#94a3b8" font-size="9.5">SINYAL / RT-CT</text>
        <line x1="155" y1="114" x2="200" y2="114" stroke="#facc15" stroke-width="2"/>

        <rect x="200" y="58" width="145" height="114" rx="8" fill="#161e2e" stroke="#facc15" stroke-width="2.2"/>
        <text x="272" y="110" text-anchor="middle" fill="#facc15" font-size="18">${ic.name}</text>
        <text x="272" y="128" text-anchor="middle" fill="#94a3b8" font-size="10">${ic.pkg}</text>

        <line x1="272" y1="26" x2="272" y2="58" stroke="#ef4444" stroke-width="2.2"/>
        <text x="279" y="46" fill="#fca5a5">POS(+)</text>

        <line x1="272" y1="172" x2="272" y2="204" stroke="#38bdf8" stroke-width="2.2"/>
        <text x="279" y="191" fill="#7dd3fc">NEG(-)</text>

        <line x1="345" y1="96" x2="405" y2="96" stroke="#4ade80" stroke-width="2"/>
        <line x1="345" y1="132" x2="405" y2="132" stroke="#4ade80" stroke-width="2"/>

        <rect x="405" y="76" width="88" height="76" rx="7" fill="#064e3b" stroke="#4ade80" stroke-width="1.8"/>
        <text x="449" y="110" text-anchor="middle" fill="#4ade80">DRIVER /</text>
        <text x="449" y="126" text-anchor="middle" fill="#4ade80">OUTPUT</text>
      </g>
    `;
  }

  function renderIcPinList(ic) {
    if (!pinListContainer) return;
    pinListContainer.innerHTML = "";

    ic.pins.forEach((pin) => {
      const div = document.createElement("div");
      div.className = `pin-row-item ${pin.role}`;
      div.innerHTML = `
        <div>
          <span class="pin-num-badge">Pin ${pin.num}</span>
          <span class="pin-name-code">${pin.name}</span>
        </div>
        <span class="pin-desc-txt">${pin.desc}</span>
      `;
      pinListContainer.appendChild(div);
    });
  }

  function applyIcData(ic, isExact) {
    if (resultBox) resultBox.classList.remove("error-state");
    if (accuracyBadge) {
      if (isExact) {
        accuracyBadge.textContent = "DATASHEET & PINOUT SINKRON";
        accuracyBadge.className = "accuracy-badge";
      } else {
        accuracyBadge.textContent = "IDENTIFIKASI SERI STANDAR";
        accuracyBadge.className = "accuracy-badge warn";
      }
    }

    if (resultTitle) {
      resultTitle.style.color = "#facc15";
      resultTitle.textContent = `${ic.name} • ${ic.title}`;
    }
    if (resultDesc) {
      resultDesc.textContent = `Kemasan ${ic.pkg} • Kaki Positif (+): ${ic.posSummary} | Kaki Negatif (-): ${ic.negSummary}`;
    }

    if (specPkg) specPkg.textContent = ic.pkg;
    if (specPos) specPos.textContent = ic.posSummary;
    if (specNeg) specNeg.textContent = ic.negSummary;
    if (specVcc) specVcc.textContent = ic.vccRange;

    if (circuitIcName) circuitIcName.textContent = ic.name;
    if (circuitIcSubtitle) circuitIcSubtitle.textContent = ic.circuitSubtitle;
    if (circuitIcTag) circuitIcTag.textContent = ic.categoryLabel;
    if (pinlistIcName) pinlistIcName.textContent = ic.name;

    renderIcPackageSvg(ic);
    renderIcCircuitSvg(ic);
    renderIcPinList(ic);

    codeChips.forEach((chip) => {
      chip.classList.toggle("selected", chip.dataset.code === ic.name);
    });
  }

  function resolveIc(query) {
    const keys = Object.keys(icCatalog).filter(
      (k) =>
        activeCategoryFilter === "ALL" ||
        icCatalog[k].category === activeCategoryFilter,
    );

    // 1. Kecocokan tepat pada nama seri atau alias
    for (const k of keys) {
      const item = icCatalog[k];
      if (k === query || (item.aliases && item.aliases.includes(query))) {
        return { matched: item, candidates: [k], isExact: true };
      }
    }

    // 2. Pencarian awalan (prefix) terlebih dahulu agar "4558" tidak tertimpa "LM358"
    const prefixMatches = keys.filter(
      (k) =>
        k.startsWith(query) ||
        (icCatalog[k].aliases &&
          icCatalog[k].aliases.some((a) => a.startsWith(query))),
    );
    if (prefixMatches.length > 0) {
      return {
        matched: icCatalog[prefixMatches[0]],
        candidates: prefixMatches,
        isExact: true,
      };
    }

    // 3. Pencarian substring pada nama seri / alias
    const subMatches = keys.filter(
      (k) =>
        k.includes(query) ||
        (icCatalog[k].aliases &&
          icCatalog[k].aliases.some((a) => a.includes(query))),
    );
    if (subMatches.length > 0) {
      return {
        matched: icCatalog[subMatches[0]],
        candidates: subMatches,
        isExact: true,
      };
    }

    // 4. Deteksi pola seri industri umum agar pengguna tetap mendapatkan pinout standar
    if (activeCategoryFilter === "ALL" || activeCategoryFilter === "REG") {
      const pos78Match = query.match(/^(?:LM|L|MC|KA)?78(\d{2})[A-Z]*$/);
      if (pos78Match) {
        const volt = `+${parseInt(pos78Match[1], 10)}V`;
        return {
          matched: createRegulatorIc(query, volt, []),
          candidates: [],
          isExact: false,
        };
      }

      const neg79Match = query.match(/^(?:LM|L|MC|KA)?79(\d{2})[A-Z]*$/);
      if (neg79Match) {
        const volt = `-${parseInt(neg79Match[1], 10)}V`;
        return {
          matched: createNegRegulatorIc(query, volt, []),
          candidates: [],
          isExact: false,
        };
      }
    }

    if (activeCategoryFilter === "ALL" || activeCategoryFilter === "AUDIO") {
      if (/^(NJM|JRC|RC|BA|M)?4558[A-Z0-9]*$/.test(query)) {
        return {
          matched: { ...icCatalog["4558"], name: query },
          candidates: ["4558"],
          isExact: false,
        };
      }
      if (/^TDA\d{4}[A-Z0-9]*$/.test(query)) {
        return {
          matched: { ...icCatalog.TDA2030, name: query },
          candidates: ["TDA2030", "TDA7294"],
          isExact: false,
        };
      }
    }

    if (activeCategoryFilter === "ALL" || activeCategoryFilter === "TIMER") {
      if (/^(TL07|TL08|LM358|NE5532|LM324|LM393)[A-Z0-9]*$/.test(query)) {
        const base =
          query.startsWith("LM324") ||
          query.startsWith("TL074") ||
          query.startsWith("TL084")
            ? icCatalog.LM324
            : icCatalog.LM358;
        return {
          matched: { ...base, name: query },
          candidates: ["4558", "LM358", "NE5532", "LM324"],
          isExact: false,
        };
      }
    }

    return null;
  }

  function renderSuggestions(candidates, activeName) {
    if (!suggestionsEl) return;
    suggestionsEl.innerHTML = "";
    const unique = [...new Set(candidates)].slice(0, 8);
    if (unique.length <= 1) {
      suggestionsEl.classList.remove("visible");
      return;
    }

    const lbl = document.createElement("span");
    lbl.className = "quick-label";
    lbl.textContent = `Seri cocok (${unique.length}):`;
    suggestionsEl.appendChild(lbl);

    unique.forEach((code) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "suggestion-chip";
      btn.textContent = code;
      if (code === activeName) {
        btn.style.background = "#38bdf8";
        btn.style.color = "#090b10";
      }
      btn.addEventListener("click", () => {
        searchInput.value = code;
        evaluateIcSearch(code, true);
      });
      suggestionsEl.appendChild(btn);
    });

    suggestionsEl.classList.add("visible");
  }

  function evaluateIcSearch(rawVal, completeInput) {
    const q = String(rawVal || "")
      .trim()
      .toUpperCase()
      .replace(/[\s-]+/g, "");

    if (!q) {
      if (suggestionsEl) suggestionsEl.classList.remove("visible");
      if (feedbackEl) {
        feedbackEl.textContent =
          "Ketik seri IC (contoh: 4558, IR2990, TL494, NE555, LM324, TDA2030, LM7805).";
        feedbackEl.className = "search-feedback info";
      }
      return;
    }

    const found = resolveIc(q);
    if (!found) {
      if (suggestionsEl) suggestionsEl.classList.remove("visible");
      if (resultBox) resultBox.classList.add("error-state");
      if (accuracyBadge) {
        accuracyBadge.textContent = "IC BELUM TERDATA";
        accuracyBadge.className = "accuracy-badge error";
      }
      if (resultTitle) {
        resultTitle.style.color = "#f87171";
        resultTitle.textContent = `${q} • TIDAK DITEMUKAN`;
      }
      if (resultDesc) {
        resultDesc.textContent = `Seri IC "${q}" belum tersedia pada kategori yang dipilih. Coba pilih kategori "Semua" atau klik seri populer.`;
      }
      if (feedbackEl) {
        feedbackEl.textContent = `Seri "${q}" tidak ditemukan pada database IC.`;
        feedbackEl.className = "search-feedback error";
      }
      return;
    }

    const { matched, candidates, isExact } = found;
    applyIcData(matched, isExact);
    renderSuggestions(candidates, matched.name);

    if (completeInput && isExact) {
      searchInput.value = matched.name;
    }

    if (feedbackEl) {
      feedbackEl.textContent = `Sinkron: ${matched.name} (${matched.pkg}) • Positif (+): ${matched.posSummary} • Negatif (-): ${matched.negSummary}.`;
      feedbackEl.className = "search-feedback info";
    }
  }

  searchInput.addEventListener("input", () => {
    searchInput.value = searchInput.value.toUpperCase();
    evaluateIcSearch(searchInput.value, false);
  });

  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      evaluateIcSearch(searchInput.value, true);
    }
  });

  if (searchBtn) {
    searchBtn.addEventListener("click", () => {
      evaluateIcSearch(searchInput.value, true);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      activeCategoryFilter = "ALL";
      filterChips.forEach((c) =>
        c.classList.toggle("active", c.dataset.filter === "ALL"),
      );
      codeChips.forEach((c) => {
        c.style.display = "inline-flex";
      });
      updateCatalogCounter();
      searchInput.value = "IR2990";
      evaluateIcSearch("IR2990", true);
    });
  }

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      activeCategoryFilter = chip.dataset.filter;
      filterChips.forEach((c) => c.classList.toggle("active", c === chip));
      updateCatalogCounter();

      codeChips.forEach((c) => {
        const show =
          activeCategoryFilter === "ALL" ||
          c.dataset.cat === activeCategoryFilter;
        c.style.display = show ? "inline-flex" : "none";
      });

      if (searchInput.value.trim()) {
        evaluateIcSearch(searchInput.value, false);
      }
    });
  });

  codeChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const chosen = chip.dataset.code;
      searchInput.value = chosen;
      evaluateIcSearch(chosen, true);
    });
  });

  updateCatalogCounter();
  evaluateIcSearch("IR2990", true);
}

function initApp() {
  initKebabMenu();
  initCopyrightYear();
  initHomePage();
  initMeasurementPage();
  initSmdPage();
  initTransistorPage();
  initIcPage();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
