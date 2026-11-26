// Instant quote sample. Prices are whole cents; nothing leaves the browser.
const BASE = { wash: 6500, inout: 14500, full: 26500 };
const SIZE = { car: 1, suv: 1.2, large: 1.4 };

// price in cents, rounded to the nearest $5; a monthly plan takes 15% off
function price(pkg, size, plan) {
  if (!(pkg in BASE) || !(size in SIZE)) throw new Error("unknown package or size");
  const raw = BASE[pkg] * SIZE[size] * (plan === "monthly" ? 0.85 : 1);
  return Math.round(raw / 500) * 500;
}

if (typeof module !== "undefined") module.exports = { price };

if (typeof document !== "undefined") {
  const form = document.getElementById("quote");
  const val = (name) => form.elements[name].value;
  const dollars = (c) => "$" + c / 100;

  const update = () => {
    const monthly = val("plan") === "monthly";
    for (const p of Object.keys(BASE)) {
      document.getElementById("p-" + p).textContent = dollars(price(p, val("size"), val("plan")));
      document.getElementById("u-" + p).textContent = monthly ? "each month" : "one time";
    }
    const chosen = form.querySelector('input[name="pkg"]:checked');
    document.getElementById("sum").textContent =
      chosen.dataset.name + " · " + dollars(price(chosen.value, val("size"), val("plan"))) + (monthly ? " each month" : "");
  };
  form.addEventListener("change", update);

  // earliest day is tomorrow
  const t = new Date(Date.now() + 864e5);
  form.elements.day.min = [t.getFullYear(), String(t.getMonth() + 1).padStart(2, "0"), String(t.getDate()).padStart(2, "0")].join("-");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // sample: nothing is sent anywhere
    const done = document.getElementById("done");
    const day = new Date(val("day") + "T12:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
    document.getElementById("done-line").textContent = document.getElementById("sum").textContent + " · " + day;
    done.hidden = false;
    done.focus();
  });
  update();
}
