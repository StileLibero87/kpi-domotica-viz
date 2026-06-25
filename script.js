const dscc = require('@google/dscc');

const style = document.createElement("link");
style.rel = "stylesheet";
style.href = "style.css";
document.head.appendChild(style);

function drawViz(data) {
  const table = data.tables.DEFAULT;
  const headers = table.headers;
  const row = table.rows[0];

  const getValue = (fieldName) => {
    const idx = headers.findIndex(h => h.name === fieldName);
    return idx >= 0 ? row[idx] : null;
  };

  const iconUrl = getValue("icon");
  const value = getValue("value");
  const delta24 = Number(getValue("delta24"));
  const delta7 = Number(getValue("delta7"));

  document.body.innerHTML = "";

  const wrapper = document.createElement("div");
  wrapper.className = "wrapper";

  const img = document.createElement("img");
  img.className = "icon";
  img.src = iconUrl || "";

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
  document.body.appendChild(wrapper);
}

dscc.subscribeToData(drawViz, { transform: dscc.tableTransform });
