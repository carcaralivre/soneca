import { DEFAULTS, parseMinutes } from "./rules.js";

const input = document.getElementById("minutes");
const radios = document.querySelectorAll('input[name="click"]');

async function load() {
  const { minutes, click } = await browser.storage.local.get(DEFAULTS);
  input.value = minutes;
  for (const radio of radios) radio.checked = radio.value === click;
}
load();
browser.storage.onChanged.addListener(load);

input.addEventListener("change", () => {
  const minutes = parseMinutes(input.value);
  input.value = minutes;
  browser.storage.local.set({ minutes });
});

for (const radio of radios) {
  radio.addEventListener("change", () => browser.storage.local.set({ click: radio.value }));
}
