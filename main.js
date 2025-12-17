console.log("✅ main.js loaded");

function toCents(value) {
  const cleaned = String(value).trim().replace(/[^0-9.-]/g, "");
  if (cleaned === "" || Number.isNaN(Number(cleaned))) return null;
  return Math.round(Number(cleaned) * 100);
}

function formatDollarsFromCents(cents) {
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(cents);
  return `${sign}$${(abs / 100).toFixed(2)}`;
}

function makeChange(cents) {
  let remaining = cents;

  const dollars = Math.floor(remaining / 100);
  remaining = remaining % 100;

  const quarters = Math.floor(remaining / 25);
  remaining = remaining % 25;

  const dimes = Math.floor(remaining / 10);
  remaining = remaining % 10;

  const nickels = Math.floor(remaining / 5);
  remaining = remaining % 5;

  const pennies = remaining;

  return { dollars, quarters, dimes, nickels, pennies };
}

function calculateChange(totalAmount, amountTendered) {
  const totalCents = toCents(totalAmount);
  const tenderedCents = toCents(amountTendered);

  if (totalCents === null || tenderedCents === null) {
    return { error: "Please enter valid dollar amount." };
  }

  const changeCents = tenderedCents - totalCents;

  if (changeCents < 0) {
    return { error: "Amount tendered is less than total amount." };
  }

  return {
    changeCents,
    change: makeChange(changeCents),
  };
}

function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function clearImages() {
  ["dollarsImgs", "quartersImgs", "dimesImgs", "nickelsImgs", "penniesImgs"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = "";
  });
}

function renderStackedImages(containerId, imgSrc, count, maxVisible = 3) {
  const el = document.getElementById(containerId);
  if (!el) return;

  el.innerHTML = "";
  if (!count || count <= 0) return;

  const visible = Math.min(count, maxVisible);

  for (let i = 0; i < visible; i++) {
    const img = document.createElement("img");
    img.src = imgSrc;
    img.alt = "";
    img.className = "stacked_img";
    el.appendChild(img);
  }

  if (count > maxVisible) {
    const multiplier = document.createElement("span");
    multiplier.className = "stacked_multiplier";
    multiplier.textContent = `× ${count}`;
    el.appendChild(multiplier);
  }
}

function handleCalculateClick() {
  console.log("calculate button clicked");

  const totalEl = document.getElementById("totalAmount");
  const tenderedEl = document.getElementById("amountTendered");

  const total = totalEl ? totalEl.value : "";
  const tendered = tenderedEl ? tenderedEl.value : "";

  const result = calculateChange(total, tendered);

  const resultPanel = document.querySelector(".result");

  if (result.error) {
    setText("errorMsg", result.error);
    setText("changeOwed", "$0.00");
    setText("dollars", "0");
    setText("quarters", "0");
    setText("dimes", "0");
    setText("nickels", "0");
    setText("pennies", "0");
    clearImages();

    resultPanel && resultPanel.classList.remove("show");
    return;
  }

  setText("errorMsg", "");
  setText("changeOwed", formatDollarsFromCents(result.changeCents));
  setText("dollars", String(result.change.dollars));
  setText("quarters", String(result.change.quarters));
  setText("dimes", String(result.change.dimes));
  setText("nickels", String(result.change.nickels));
  setText("pennies", String(result.change.pennies));

  renderStackedImages("dollarsImgs", "./assets/dollar.png", result.change.dollars);
  renderStackedImages("quartersImgs", "./assets/quarter.png", result.change.quarters);
  renderStackedImages("dimesImgs", "./assets/dime.png", result.change.dimes);
  renderStackedImages("nickelsImgs", "./assets/nickel.png", result.change.nickels);
  renderStackedImages("penniesImgs", "./assets/penny.png", result.change.pennies);

  resultPanel && resultPanel.classList.add("show");
}

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("calculateBtn");
  if (btn) btn.addEventListener("click", handleCalculateClick);

  document.querySelector(".result")?.classList.remove("show");
});


