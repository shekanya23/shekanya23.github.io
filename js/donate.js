function trackEvent(path, title) {
  if (window.goatcounter && window.goatcounter.count) {
    window.goatcounter.count({
      path: path,
      title: title,
      event: true,
    });
  }
}

function getNetSlug(el) {
  const net = el.closest(".crypto-box")?.querySelector(".net-name")?.textContent.trim() || "wallet";
  return {
    name: net,
    slug: net.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "wallet",
  };
}

function copyAddr(el) {
  const addr = el.getAttribute("data-addr");
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(addr);
  } else {
    const tmp = document.createElement("textarea");
    tmp.value = addr;
    document.body.appendChild(tmp);
    tmp.select();
    document.execCommand("copy");
    document.body.removeChild(tmp);
  }

  const net = getNetSlug(el);
  trackEvent("copy-" + net.slug, "Copy wallet: " + net.name);

  el.textContent = "Copied!";
  el.style.color = "#3fb950";
  clearTimeout(el._timer);
  el._timer = setTimeout(() => {
    el.textContent = addr;
    el.style.color = "#79c0ff";
  }, 1200);
}

function toggleQR(btn) {
  const wrap = btn.closest(".crypto-box").querySelector(".qr-wrap");
  const img = wrap.querySelector(".qr");
  if (!img.getAttribute("src")) {
    img.src = img.dataset.src;
  }
  const isOpen = wrap.classList.toggle("open");
  btn.classList.toggle("active", isOpen);

  if (isOpen) {
    const net = getNetSlug(btn);
    trackEvent("qr-" + net.slug, "Show QR: " + net.name);
  }
}

document.querySelectorAll(".btn").forEach((el) => {
  el.addEventListener("click", () => {
    const label = el.textContent.trim();
    const slug = label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    trackEvent("click-" + (slug || "btn"), label);
  });
});
