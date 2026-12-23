const nav = document.querySelector("nav"), btn = document.querySelector(".menu-btn");
btn.addEventListener("click", () => btn.setAttribute("aria-expanded", nav.classList.toggle("open")));

document.querySelectorAll(".arrow").forEach(a => a.addEventListener("click", () => {
  const track = a.parentElement.querySelector(".track");
  track.scrollBy({ left: a.dataset.dir * track.clientWidth, behavior: "smooth" });
}));

document.querySelectorAll("[data-cfg]").forEach(el => {
  const key = el.dataset.cfg, value = STORE[key];
  if (!value) { if (el.tagName === "A") el.textContent = ""; return; }
  if (key === "phone") { el.href = "tel:" + value; el.textContent = "📞 " + value; }
  else if (key === "email") { el.href = "mailto:" + value; el.textContent = "✉️ " + value; }
  else if (key === "area") el.textContent = "📍 " + value;
  else { el.href = value; el.target = "_blank"; el.rel = "noopener"; }
});

if (STORE.whatsapp) document.querySelectorAll(".wa").forEach(a => {
  a.href = "https://wa.me/" + STORE.whatsapp; a.target = "_blank"; a.rel = "noopener";
});
else document.querySelectorAll(".wa").forEach(a => a.textContent = "דברו איתנו");

const map = document.getElementById("map");
if (map) map.src = "https://maps.google.com/maps?output=embed&q=" + encodeURIComponent(STORE.mapQuery);

const cat = new URLSearchParams(location.search).get("cat");
const order = document.querySelector("textarea[name=order]");
if (cat && order) order.value = "אשמח להזמין ממחלקת " + cat + ": ";

document.querySelectorAll("form.send").forEach(form => form.addEventListener("submit", async e => {
  e.preventDefault();
  const msg = form.querySelector(".msg");
  if (!STORE.formEndpoint) { msg.textContent = "הטופס עדיין לא מחובר, ולכן הפרטים לא נשלחו."; return; }
  const data = new FormData(form);
  data.append("_subject", form.dataset.subject);
  msg.textContent = "שולח...";
  try {
    const res = await fetch(STORE.formEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error(res.status);
    form.reset(); msg.textContent = "תודה! הפרטים נשלחו.";
  } catch { msg.textContent = "השליחה נכשלה, נסו שוב."; }
}));
