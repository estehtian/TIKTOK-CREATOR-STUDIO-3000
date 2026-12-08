(() => {
  const KEY = "tiktok-creator-studio-3000:v1";
  const $ = (id) => document.getElementById(id);
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; } };
  let items = read();
  const save = () => localStorage.setItem(KEY, JSON.stringify(items));
  const toast = (message) => { const el = $("toast"); el.textContent = message; el.classList.add("show"); setTimeout(() => el.classList.remove("show"), 2200); };
  const safe = (value) => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const date = (value) => new Date(value).toLocaleDateString("id-ID", {day:"2-digit",month:"short",year:"numeric"});
  function render() {
    $("metric-drafts").textContent = items.length;
    $("metric-review").textContent = items.filter(x => x.status === "Review").length;
    $("metric-scheduled").textContent = items.filter(x => x.status === "Scheduled").length;
    $("metric-published").textContent = items.filter(x => x.status === "Published").length;
    $("content-count").textContent = items.length + " item";
    $("content-table").innerHTML = items.length ? items.map(x => `<tr><td><strong>${safe(x.title)}</strong><br><small class="muted">${safe(x.caption || "")}</small></td><td>${safe(x.category)}</td><td><span class="status">${safe(x.status)}</span></td><td>${date(x.createdAt)}</td><td><button class="delete-btn" data-delete="${x.id}" aria-label="Hapus draft">Hapus</button></td></tr>`).join("") : '<tr><td colspan="5" class="empty-state">Belum ada draft. Klik “Draft baru” untuk memulai.</td></tr>';
    $("recent-list").innerHTML = items.length ? items.slice(-4).reverse().map(x => `<p>✦ <strong>${safe(x.title)}</strong> <span class="muted">· ${safe(x.status)}</span></p>`).join("") : "Belum ada konten. Mulai dengan membuat draft pertama.";
    renderCalendar();
  }
  function renderCalendar() {
    const days = ["Senin","Selasa","Rabu","Kamis","Jumat","Sabtu","Minggu"];
    $("calendar-grid").innerHTML = days.map((d,i) => `<div class="day-card"><strong>${d.toUpperCase()}</strong><p>${items.filter((x) => x.status === "Scheduled" && new Date(x.createdAt).getDay() === (i+1)%7).map(x => safe(x.title)).join("<br>") || "Belum ada jadwal"}</p></div>`).join("");
  }
  function showView(name) {
    document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === name));
    document.querySelectorAll(".nav-link").forEach(a => a.classList.toggle("active", a.dataset.view === name));
    const labels = {overview:"Ringkasan",planner:"Studio Konten",calendar:"Kalender",assistant:"AI Assistant",analytics:"Analitik",integrations:"Integrasi"};
    $("page-title").textContent = labels[name] || "Creator Studio";
    location.hash = name;
  }
  document.addEventListener("click", e => {
    const nav = e.target.closest("[data-view], [data-go]");
    if (nav) { e.preventDefault(); showView(nav.dataset.view || nav.dataset.go); }
    const del = e.target.closest("[data-delete]");
    if (del) { items = items.filter(x => x.id !== del.dataset.delete); save(); render(); toast("Draft dihapus."); }
  });
  $("new-content").addEventListener("click", () => { $("content-form").hidden = false; $("draft-title").focus(); });
  $("cancel-form").addEventListener("click", () => { $("content-form").hidden = true; $("draft-form").reset(); });
  $("draft-form").addEventListener("submit", e => {
    e.preventDefault();
    const title = $("draft-title").value.trim();
    if (!title) return;
    items.push({id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()), title, category:$("draft-category").value, caption:$("draft-caption").value.trim(), status:$("draft-status").value, createdAt:new Date().toISOString()});
    save(); render(); $("draft-form").reset(); $("content-form").hidden = true; toast("Draft tersimpan di browser ini.");
  });
  $("generate-prompt").addEventListener("click", () => {
    const topic = $("ai-topic").value.trim() || "[isi topik]";
    const style = $("ai-style").value;
    const audience = $("ai-audience").value.trim() || "[target penonton]";
    $("prompt-output").textContent = `Buat konsep video pendek TikTok bertema "${topic}" untuk ${audience}. Gaya: ${style}. Susun: 1) 3 pilihan hook kuat untuk 2 detik pertama, 2) naskah video 30–45 detik dengan bahasa Indonesia natural, 3) arahan visual per adegan, 4) caption singkat dengan ajakan interaksi yang wajar, 5) 5–8 hashtag relevan. Hindari klaim palsu, spam, dan janji hasil/pendapatan. Berikan ide orisinal dan mudah diproduksi.`;
  });
  $("copy-prompt").addEventListener("click", async () => { const text = $("prompt-output").textContent; try { await navigator.clipboard.writeText(text); toast("Prompt disalin."); } catch { toast("Clipboard tidak tersedia di browser ini."); } });
  $("today-label").textContent = new Date().toLocaleDateString("id-ID", {weekday:"long",day:"numeric",month:"long",year:"numeric"});
  render();
  const initial = location.hash.slice(1); if (initial && $(initial)?.classList.contains("view")) showView(initial);
})();