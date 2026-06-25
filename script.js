c// Importa dinamicamente il CSS
const style = document.createElement("link");
style.rel = "stylesheet";
style.href = "style.css";
document.head.appendChild(style);

const dscc = require('@google/dscc');

function drawViz(data) {
  const row = data.tables.DEFAULT[0];

  const iconUrl = row.icon;
  const value = row.value;
  const delta24 = row.delta24;
  const delta7 = row.delta7;

  const wrapper = document.createElement("div");
  wrapper.className = "wrapper";

  const img = document.createElement("img");
  img.className = "icon";
  img.src = iconUrl;

  const textBlock = document.createElement("div");
  textBlock.className = "text-block";

  const valueEl = document.createElement("div");
  valueEl.className = "value";
  valueEl.textContent = `${value} °C`;

  const d24 = document.createElement("div");
  d24.className = "delta " + (delta24 > 0 ? "up" : delta24 < 0 ? "down" : "equal");
  d24.textContent = `${delta24 > 0 ? "▲" : delta24 < 0 ? "▼" : "→"} ${Math.abs(delta24)} °C (24h)`;

  const d7 = document.createElement("div");
  d7.className = "delta " + (delta7 > 0 ? "up" : delta7 < 0 ? "down" : "equal");
  d7.textContent = `${delta7 > 0 ? "▲" : delta7 < 0 ? "▼" : "→"} ${Math.abs(delta7)} °C (7d)`;

  textBlock.appendChild(valueEl);
  textBlock.appendChild(d24);
  textBlock.appendChild(d7);

  wrapper.appendChild(img);
  wrapper.appendChild(textBlock);

  document.body.innerHTML = "";
  document.body.appendChild(wrapper);
}

dscc.subscribeToData(drawViz, { transform: dscc.tableTransform });
