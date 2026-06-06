const WHATSAPP_CHANNEL_URL = "https://whatsapp.com/channel/0029VbAP6taIHphBHc6dTj17";
const DESTINATION_URL = "https://github.com/ambarkaoffc/ambacrash";

const joinBtn = document.querySelector("#joinBtn");
const urlBtn = document.querySelector("#urlBtn");
const helperText = document.querySelector("#helperText");

let hasClickedJoin = localStorage.getItem("hasJoinedWhatsapp") === "true";

function unlockDestination() {
  hasClickedJoin = true;
  localStorage.setItem("hasJoinedWhatsapp", "true");
  urlBtn.disabled = false;
  urlBtn.classList.remove("is-locked");
  helperText.textContent = "Akses URL sudah terbuka. Silakan lanjut ke halaman tujuan.";
  helperText.classList.add("is-ready");
}

if (hasClickedJoin) {
  unlockDestination();
}

joinBtn.addEventListener("click", () => {
  unlockDestination();
  window.open(WHATSAPP_CHANNEL_URL, "_blank", "noopener,noreferrer");
});

urlBtn.addEventListener("click", () => {
  if (!hasClickedJoin) {
    helperText.textContent = "Join channel WhatsApp dulu untuk membuka URL.";
    return;
  }

  window.open(DESTINATION_URL, "_blank", "noopener,noreferrer");
});
