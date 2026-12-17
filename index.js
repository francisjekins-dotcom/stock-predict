import {dates} from "./utils/dates.js";

const tickersArr = [];
const generateReportBtn = document.querySelector(".generate-report-btn");
generateReportBtn.addEventListener("click", fetchStockData);

document.getElementById("ticker-input-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const tickerInput = document.getElementById("ticker-input");
  if (tickerInput.value.length > 2) {
    generateReportBtn.disabled = false;
    const newTickerStr = tickerInput.value;
    tickersArr.push(newTickerStr.toUpperCase());
    tickerInput.value = "";
    renderTicker();
  } else {
    const label = document.getElementsByTagName("label")[0];
    label.style.color = "red";
    label.textContent =
      "You must add at least one ticker. A ticker is a 3 letter or more code for a stock. E.g TSLA for Tesla.";
  }
});

function renderTicker() {
  const tickersDiv = document.querySelector(".ticker-choice-display");
  tickersDiv.innerHTML = "";
  tickersArr.forEach((ticker) => {
    const newTickersSpan = document.createElement("span");
    newTickersSpan.textContent = ticker;
    newTickersSpan.classList.add("ticker");
    tickersDiv.appendChild(newTickersSpan);
  });
}

const loadingArea = document.querySelector(".loading-panel");
const apiMessage = document.querySelector(".api-message");

async function fetchStockData() {
  document.querySelector(".action-panel").style.display = "none";
  loadingArea.style.display = "flex";
  try {
    const stockData = await Promise.all(
      tickersArr.map(async (ticker) => {
        const url = `https://api.polygon.io/v2/aggs/ticker/${ticker}/range/1/day/${
          dates.startDate
        }/${dates.endDate}?apiKey=${process.env.POLYGON_API_KEY}`;
        const response = await fetch(url);
        const data = await response.text();
        const status = await response.status;
        if (status === 200) {
          apiMessage.innerHTML = `Creating report...`;
          return data;
        } else {
          loadingArea.innerText = `There was an error fetching stock data.`;
        }
      }),
    );
    fetchReport(stockData.join(""));
  } catch (error) {
    loadingArea.innerText = `There was an error fetching stock data.`;
    console.log("error: ", error);
  }
}

async function fetchReport(data) {
    // AI goes here
}

function renderReport(output) {
    loadingArea.style.display = "none"
    const outputArea = document.querySelector(".output-panel")
    const report = document.createElement("p")
    outputArea.appendChild(report)
    report.textContent = output
    outputArea.style.display = "flex"
}