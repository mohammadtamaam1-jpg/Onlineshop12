
// Username Telegram
const TELEGRAM_USERNAME = "MameTips1";

const prices = {
  50: 200,
  100: 400,
  200: 800,
  500: 2000,
  1000: 4000
};

function selectPackage(coins) {
  document.getElementById("package").value = String(coins);
  updateTotal();

  document.getElementById("order").scrollIntoView({
    behavior: "smooth"
  });
}

function updateTotal() {
  const coins = document.getElementById("package").value;

  document.getElementById("total").textContent =
    prices[coins].toLocaleString("en-US") + " Birr";
}

function searchPackages() {
  const query = document.getElementById("searchBox")
    .value.toLowerCase().trim();

  let found = 0;

  document.querySelectorAll(".package-card").forEach(card => {
    const match = card.dataset.coins.includes(query);
    card.style.display = match ? "" : "none";
    if (match) found++;
  });

  document.getElementById("noResults").hidden = found > 0;
}

function buildOrder() {
  const name = document.getElementById("customerName").value.trim();
  const username = document.getElementById("username").value.trim();
  const coins = document.getElementById("package").value;
  const payment = document.getElementById("payment").value;
  const reference = document.getElementById("reference").value.trim();

  if (!name || !username) {
    alert("Maqaa fi TikTok Username guuti.");
    return null;
  }

  return "💎 MAME TIKTOK COINS\n\n" +
    "🛒 AJAAJA MAAMILAA HAARAA\n\n" +
    "Maqaa: " + name + "\n" +
    "TikTok Username: " + username + "\n" +
    "Coins: " + coins + "\n" +
    "Gatii: " + prices[coins] + " Birr\n" +
    "Kaffaltii: " + payment + "\n" +
    "Reference: " + (reference || "Hin galchine") + "\n" +
    "Haala ajajaa: Pending\n\n" +
    "Maaloo ajaja koo mirkaneessaa.";
}

// Telegram: ergaa copy godhee chat kee banuu
document.getElementById("orderForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const message = buildOrder();
  if (!message) return;

  const go = function() { window.location.href = "https://t.me/" + TELEGRAM_USERNAME; };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(message).then(function() {
      alert("Ajajni kee copy ta'eera. Telegram irratti 'Paste' godhiitii ergi.");
      go();
    }).catch(function() {
      prompt("Ergaa kana copy godhiitii Telegram irratti ergi:", message);
      go();
    });
  } else {
    prompt("Ergaa kana copy godhiitii Telegram irratti ergi:", message);
    go();
  }
});

// WhatsApp: ergaan ofumaan galla
document.getElementById("waButton").addEventListener("click", function() {
  const message = buildOrder();
  if (!message) return;
  window.location.href = "https://wa.me/251952029602?text=" + encodeURIComponent(message);
});

updateTotal();
