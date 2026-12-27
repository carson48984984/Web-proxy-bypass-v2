// Replace this with your deployed Cloudflare Worker URL
const PROXY_ENDPOINT = "web-proxy-bypass.s231169.workers.dev/";

const form = document.getElementById("proxy-form");
const urlInput = document.getElementById("url-input");
const iframe = document.getElementById("proxy-frame");
const statusBar = document.getElementById("status-bar");
const reloadBtn = document.getElementById("reload-btn");
const newTabBtn = document.getElementById("newtab-btn");

let currentProxiedUrl = "";

function normalizeUrl(input) {
  let trimmed = input.trim();
  if (!/^https?:\/\//i.test(trimmed)) {
    trimmed = "https://" + trimmed;
  }
  return trimmed;
}

function loadUrl(rawUrl) {
  const target = normalizeUrl(rawUrl);
  urlInput.value = target;
  currentProxiedUrl = `${PROXY_ENDPOINT}/?url=${encodeURIComponent(target)}`;

  statusBar.classList.remove("hidden");
  iframe.src = currentProxiedUrl;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (urlInput.value) {
    loadUrl(urlInput.value);
  }
});

iframe.addEventListener("load", () => {
  statusBar.classList.add("hidden");
});

reloadBtn.addEventListener("click", () => {
  if (currentProxiedUrl) {
    statusBar.classList.remove("hidden");
    iframe.src = currentProxiedUrl;
  }
});

newTabBtn.addEventListener("click", () => {
  if (currentProxiedUrl) {
    window.open(currentProxiedUrl, "_blank");
  }
});