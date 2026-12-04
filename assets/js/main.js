let lang = "fr";
const nodes = [...document.querySelectorAll("[data-en]")];
nodes.forEach(n => n.dataset.fr = n.textContent);
document.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; document.documentElement.lang = lang; nodes.forEach(n => n.textContent = n.dataset[lang]); document.querySelectorAll("[data-lang]").forEach(x => x.setAttribute("aria-pressed", x === b)); document.querySelector("#status").textContent = ""; }));
document.querySelector("form").addEventListener("submit", e => { e.preventDefault(); document.querySelector("#status").textContent = lang === "fr" ? "Demande simulée. Aucun rendez-vous réservé." : "Request simulated. No appointment booked."; });
