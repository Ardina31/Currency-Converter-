const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const swapBtn = document.querySelector(".swap-btn");

const API_URL = "https://api.exchangerate-api.com/v4/latest/";

for (let select of dropdowns) {
  for (let currCode in countryList) {
    let option = document.createElement("option");
    option.value = currCode;
    option.innerText = currCode;

    if (select.name === "from" && currCode === "USD") option.selected = true;
    if (select.name === "to" && currCode === "INR") option.selected = true;

    select.append(option);
  }

  select.addEventListener("change", (event) => updateFlag(event.target));
}

const updateExchangeRate = async () => {
  let amountInput = document.querySelector(".amount input");
  let amountValue = amountInput.value;

  if (amountValue === "" || amountValue <= 0) {
    amountInput.value = "1";
    amountValue = 1;
  }

  msg.innerText = "Fetching latest exchange rate... ⏳";

  try {
    let response = await fetch(`${API_URL}${fromCurr.value}`);
    let data = await response.json();
    let rate = data.rates[toCurr.value];

    let finalAmount = (amountValue * rate).toFixed(2);

    msg.innerText = `${amountValue} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
  } catch {
    msg.innerText = "❌ Error: Could not fetch exchange rate.";
  }
};

const updateFlag = (element) => {
  let countryCode = countryList[element.value];
  element.parentElement.querySelector("img").src =
    `https://flagsapi.com/${countryCode}/flat/64.png`;
};

// Swap Button Feature
swapBtn.addEventListener("click", () => {
  let temp = fromCurr.value;
  fromCurr.value = toCurr.value;
  toCurr.value = temp;

  updateFlag(fromCurr);
  updateFlag(toCurr);
  updateExchangeRate();
});

// Button click handler
btn.addEventListener("click", (event) => {
  event.preventDefault();
  updateExchangeRate();
});

// Load initial
window.addEventListener("load", updateExchangeRate);
