const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
let selectedNominal = { name: "86 Diamond", price: 20000 };
const formatRupiah = (value) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value);
function updateSummary() {
  $("#summaryName").textContent = selectedNominal.name;
  $("#summaryPrice").textContent = formatRupiah(selectedNominal.price);
}
$$(".game-card").forEach((card) => card.addEventListener("click", () => {
  $$(".game-card").forEach((item) => item.classList.remove("selected"));
  card.classList.add("selected");
  $("#selectedGame").value = card.dataset.game;
  const isMobileLegends = card.dataset.game === "Mobile Legends";
  $$(".nominal").forEach((item, index) => {
    const label = isMobileLegends ? ["86 Diamond", "172 Diamond", "257 Diamond", "344 Diamond"][index] : ["Paket 1", "Paket 2", "Paket 3", "Paket 4"][index];
    item.dataset.name = label;
    item.querySelector("small").textContent = card.dataset.desc;
    item.querySelector("b").textContent = isMobileLegends ? ["86", "172", "257", "344"][index] : ["50", "100", "250", "500"][index];
  });
  $$(".nominal").forEach(item => item.classList.remove("active"));
  $$(".nominal")[0].classList.add("active");
  selectedNominal = {name: $$(".nominal")[0].dataset.name, price: Number($$(".nominal")[0].dataset.price)};
  updateSummary();
}));
$$(".nominal").forEach((button) => button.addEventListener("click", () => {
  $$(".nominal").forEach((item) => item.classList.remove("active"));
  button.classList.add("active");
  selectedNominal = { name: button.dataset.name, price: Number(button.dataset.price) };
  updateSummary();
}));
$("#gameSearch").addEventListener("input", (event) => {
  const query = event.target.value.toLowerCase();
  $$(".game-card").forEach(card => card.hidden = !card.dataset.game.toLowerCase().includes(query));
});
const notice = $("#notice");
function showNotice(message) { $("#noticeText").textContent = message; notice.showModal(); }
$("#loginBtn").addEventListener("click", () => showNotice("Login pelanggan akan tersedia setelah backend dan database akun dipasang."));
$("#closeNotice").addEventListener("click", () => notice.close());
$("#orderForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const playerId = $("#playerId").value.trim();
  if (!playerId) return;
  const game = $("#selectedGame").value;
  showNotice(`Pesanan demo: ${game} / ${selectedNominal.name} / ${formatRupiah(selectedNominal.price)}. Belum ada pembayaran atau pengiriman item. Integrasikan backend dan penyedia top up sebelum menerima transaksi nyata.`);
});
$("#year").textContent = new Date().getFullYear();
updateSummary();