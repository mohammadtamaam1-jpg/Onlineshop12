// MAME TIKTOK COINS - payment and order flow
const TELEGRAM_USERNAME = "MameTips1";
const prices = { 50: 200, 100: 400, 200: 800, 500: 2000, 1000: 4000 };
const paymentAccounts = {
  "Telebirr": { number: "0952029602", name: "Mohammed Husein Tamem", label: "Telebirr" },
  "CBE": { number: "1000744184138", name: "Mohammed Husein Tamem", label: "CBE Bank" },
  "CBE Birr": { number: "1000744184138", name: "Mohammed Husein Tamem", label: "CBE Birr (confirm this account accepts CBE Birr transfers)" },
  "Bank biraa": { number: "", name: "", label: "Bank biraa - nu qunnamaa" }
};

function selectPackage(coins) {
  document.getElementById("package").value = String(coins);
  updateTotal();
  document.getElementById("order").scrollIntoView({ behavior: "smooth" });
}
function updateTotal() {
  const coins = document.getElementById("package").value;
  document.getElementById("total").textContent = prices[coins].toLocaleString("en-US") + " Birr";
}
function searchPackages() {
  const query = document.getElementById("searchBox").value.toLowerCase().trim();
  let found = 0;
  document.querySelectorAll(".package-card").forEach(card => {
    const match = card.dataset.coins.includes(query);
    card.style.display = match ? "" : "none";
    if (match) found++;
  });
  document.getElementById("noResults").hidden = found > 0;
}
function updatePaymentDetails() {
  const method = document.getElementById("payment").value;
  const account = paymentAccounts[method];
  document.getElementById("paymentMethodName").textContent = account.label;
  document.getElementById("accountNumber").textContent = account.number || "Telegram irratti nu gaafadhu";
  document.getElementById("accountName").textContent = account.name || "MAME TIKTOK COINS";
  document.getElementById("copyAccount").disabled = !account.number;
}
async function copyAccountNumber() {
  const number = document.getElementById("accountNumber").textContent;
  try {
    await navigator.clipboard.writeText(number);
    alert("Account number copy ta'eera.");
  } catch (error) {
    window.prompt("Account number kana copy godhi:", number);
  }
}
function buildOrder() {
  const name = document.getElementById("customerName").value.trim();
  const username = document.getElementById("username").value.trim();
  const coins = document.getElementById("package").value;
  const payment = document.getElementById("payment").value;
  const reference = document.getElementById("reference").value.trim();
  const account = paymentAccounts[payment];
  if (!name || !username) {
    alert("Maqaa fi TikTok Username guuti.");
    return null;
  }
  return "🪙 MAME TIKTOK COINS\n\n" +
    "🛒 AJAAJA MAAMILAA HAARAA\n\n" +
    "Maqaa: " + name + "\n" +
    "TikTok Username: " + username + "\n" +
    "Coins: " + Number(coins).toLocaleString("en-US") + "\n" +
    "Gatii: " + prices[coins].toLocaleString("en-US") + " Birr\n" +
    "Kaffaltii: " + payment + "\n" +
    "Account itti kaffale: " + (account.number || "Hin ibsamne") + "\n" +
    "Payment Reference: " + (reference || "Hin galchine - kaffaltii mirkaneessi") + "\n" +
    "Haala ajajaa: Pending - owner should verify payment\n\n" +
    "Maaloo ajaja koo ilaalaa.";
}

document.getElementById("payment").addEventListener("change", updatePaymentDetails);
document.getElementById("copyAccount").addEventListener("click", copyAccountNumber);
document.getElementById("orderForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const message = buildOrder();
  if (!message) return;
  // Opens Telegram's share chooser with the complete order prefilled.
  const shareUrl = "https://t.me/share/url?url=" + encodeURIComponent("https://t.me/" + TELEGRAM_USERNAME) + "&text=" + encodeURIComponent(message);
  window.location.href = shareUrl;
});
document.getElementById("waButton").addEventListener("click", function() {
  const message = buildOrder();
  if (!message) return;
  window.location.href = "https://wa.me/251952029602?text=" + encodeURIComponent(message);
});
updateTotal();
updatePaymentDetails();
