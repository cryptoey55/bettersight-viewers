/* BetterSight website assistant: chat box. Add to Webflow: Site settings > Custom code > Footer code. */
(function () {
  if (window.__bsChat) return; window.__bsChat = 1;
  var cfg = window.BS_CHAT || {};
  var RELAY = cfg.relay || "";
  var AVATAR = cfg.avatar || "https://s3.amazonaws.com/webflow-prod-assets/6b33a8ee4162abba57db94ed/6b33b5ffc9c65cdf3bb66f90_portrait-hero-even-p-500.jpg";
  var BOOK = "https://calendly.com/mr-rehman/vision-correction-consultation";
  var KEY = "bsChat.v1";
  var INTRO = "Hello. I'm Mr Rehman's website assistant, an AI. I can answer questions about lens replacement, cataract surgery, ICL, laser eye surgery, fees and what to expect, using the information on this site.\n\nI can't give personal medical advice. **If you have a problem after eye surgery, contact the hospital team who treated you straight away, or go to A&E.**";
  var CHIPS = ["How much does lens replacement cost?", "Which treatment might suit me?", "Does the operation hurt?", "What is drop-free surgery?"];

  var css = "" +
    ".bsc-launch{position:fixed;right:20px;bottom:20px;z-index:2147483000;display:flex;align-items:center;gap:10px;padding:6px 18px 6px 6px;border:0;border-radius:999px;background:#15263b;color:#fff;font:600 15px/1.2 inherit;font-family:inherit;box-shadow:0 6px 24px rgba(21,38,59,.28);cursor:pointer}" +
    ".bsc-launch:hover{background:#1e3450}.bsc-launch:focus-visible,.bsc-x:focus-visible,.bsc-send:focus-visible,.bsc-chip:focus-visible{outline:3px solid #2b8fcc;outline-offset:2px}" +
    ".bsc-av{width:40px;height:40px;border-radius:50%;object-fit:cover;object-position:50% 18%;background:#e9e4da;flex:0 0 auto}" +
    ".bsc-panel{position:fixed;right:20px;bottom:20px;z-index:2147483001;width:380px;max-width:calc(100vw - 24px);height:600px;max-height:calc(100vh - 40px);display:flex;flex-direction:column;background:#faf8f4;border-radius:16px;box-shadow:0 12px 48px rgba(21,38,59,.28);overflow:hidden;font-family:inherit;color:#1d2733}" +
    ".bsc-panel[hidden],.bsc-launch[hidden]{display:none}" +
    ".bsc-head{display:flex;align-items:center;gap:12px;padding:14px 14px 14px 16px;background:#15263b;color:#fff}" +
    ".bsc-head .bsc-av{width:44px;height:44px;border:2px solid rgba(255,255,255,.7)}" +
    ".bsc-t{flex:1;min-width:0}.bsc-t b{display:block;font-size:16px;font-weight:600}.bsc-t span{display:block;font-size:12.5px;opacity:.8;margin-top:2px}" +
    ".bsc-x{border:0;background:transparent;color:#fff;font-size:26px;line-height:1;width:36px;height:36px;border-radius:8px;cursor:pointer}.bsc-x:hover{background:rgba(255,255,255,.12)}" +
    ".bsc-log{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:12px}" +
    ".bsc-m{max-width:88%;padding:10px 13px;border-radius:14px;font-size:15px;line-height:1.5;word-wrap:break-word}" +
    ".bsc-m p{margin:0 0 8px}.bsc-m p:last-child,.bsc-m ul:last-child{margin-bottom:0}.bsc-m ul{margin:0 0 8px;padding-left:18px}.bsc-m li{margin:2px 0}" +
    ".bsc-m a{color:#1b6fa8;font-weight:600;text-decoration:underline;text-underline-offset:2px}" +
    ".bsc-a{align-self:flex-start;background:#fff;border:1px solid #e6e0d5;border-bottom-left-radius:4px}" +
    ".bsc-u{align-self:flex-end;background:#15263b;color:#fff;border-bottom-right-radius:4px}.bsc-u a{color:#fff}" +
    ".bsc-chips{display:flex;flex-wrap:wrap;gap:8px}" +
    ".bsc-chip{border:1px solid #c9d6e2;background:#fff;color:#15263b;border-radius:999px;padding:7px 12px;font:500 13.5px/1.2 inherit;font-family:inherit;cursor:pointer}.bsc-chip:hover{background:#eef4f9}" +
    ".bsc-dots{display:inline-flex;gap:4px}.bsc-dots i{width:7px;height:7px;border-radius:50%;background:#9aa6b2;animation:bscb 1.2s infinite}.bsc-dots i:nth-child(2){animation-delay:.2s}.bsc-dots i:nth-child(3){animation-delay:.4s}" +
    "@keyframes bscb{0%,80%,100%{opacity:.3}40%{opacity:1}}@media (prefers-reduced-motion:reduce){.bsc-dots i{animation:none}}" +
    ".bsc-form{display:flex;gap:8px;align-items:flex-end;padding:10px 12px;border-top:1px solid #e6e0d5;background:#fff}" +
    ".bsc-in{flex:1;resize:none;border:1px solid #d5cfc4;border-radius:12px;padding:10px 12px;font:15px/1.4 inherit;font-family:inherit;max-height:120px;min-height:44px;color:#1d2733;background:#fff}.bsc-in:focus{outline:none;border-color:#2b8fcc;box-shadow:0 0 0 3px rgba(43,143,204,.18)}" +
    ".bsc-send{border:0;background:#15263b;color:#fff;border-radius:12px;height:44px;padding:0 16px;font:600 15px inherit;font-family:inherit;cursor:pointer}.bsc-send:disabled{opacity:.5;cursor:default}" +
    ".bsc-foot{padding:6px 14px 10px;font-size:11.5px;line-height:1.4;color:#5d6875;background:#fff}.bsc-foot a{color:#5d6875}" +
    "@media (max-width:520px){.bsc-panel{right:0;bottom:0;width:100vw;max-width:100vw;height:100%;max-height:100%;border-radius:0}.bsc-launch{right:14px;bottom:14px}.bsc-lbl{display:none}.bsc-launch{padding:6px}}";

  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function okUrl(u) { return /^\/(?!\/)/.test(u) || u.indexOf(BOOK) === 0; }
  function inline(s) {
    s = esc(s);
    s = s.replace(/\[([^\]]{1,120})\]\(([^)\s]{1,300})\)/g, function (m, t, u) {
      var raw = u.replace(/&amp;/g, "&");
      if (!okUrl(raw)) return t;
      var ext = raw.indexOf("http") === 0;
      return '<a href="' + esc(raw) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + t + "</a>";
    });
    return s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  }
  function md(text) {
    var out = "", list = false;
    String(text).split(/\n/).forEach(function (line) {
      var t = line.trim();
      if (/^[-*•]\s+/.test(t)) { if (!list) { out += "<ul>"; list = true; } out += "<li>" + inline(t.replace(/^[-*•]\s+/, "")) + "</li>"; return; }
      if (list) { out += "</ul>"; list = false; }
      if (t) out += "<p>" + inline(t) + "</p>";
    });
    if (list) out += "</ul>";
    return out;
  }

  var launch = el("button", "bsc-launch");
  launch.type = "button";
  launch.setAttribute("aria-haspopup", "dialog");
  launch.innerHTML = '<img class="bsc-av" alt="" src="' + esc(AVATAR) + '"><span class="bsc-lbl">Ask a question</span>';
  launch.setAttribute("aria-label", "Ask Mr Rehman's assistant a question");

  var panel = el("div", "bsc-panel"); panel.hidden = true;
  panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "Mr Rehman's assistant");
  panel.innerHTML =
    '<div class="bsc-head"><img class="bsc-av" alt="Mr Shafiq Rehman" src="' + esc(AVATAR) + '"><div class="bsc-t"><b>Ask Mr Rehman\u2019s assistant</b><span>AI assistant \u00b7 not medical advice</span></div><button type="button" class="bsc-x" aria-label="Close chat">\u00d7</button></div>' +
    '<div class="bsc-log" aria-live="polite"></div>' +
    '<form class="bsc-form"><label for="bsc-in" style="position:absolute;left:-9999px">Your question</label><textarea id="bsc-in" class="bsc-in" rows="1" maxlength="1200" placeholder="Type your question\u2026"></textarea><button class="bsc-send" type="submit">Send</button></form>' +
    '<div class="bsc-foot">Please don\u2019t share personal or medical details. Answers come from this website and may not cover your situation. Chats aren\u2019t saved. <a href="/privacy">Privacy notice</a></div>';

  document.body.appendChild(launch); document.body.appendChild(panel);
  var log = panel.querySelector(".bsc-log"), form = panel.querySelector("form"), input = panel.querySelector("textarea"), send = panel.querySelector(".bsc-send");

  var msgs = [];
  try { msgs = JSON.parse(sessionStorage.getItem(KEY) || "[]") || []; } catch (e) { msgs = []; }
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(msgs.slice(-20))); } catch (e) {} }

  function bubble(role, text) {
    var b = el("div", "bsc-m " + (role === "user" ? "bsc-u" : "bsc-a"));
    b.innerHTML = role === "user" ? "<p>" + esc(text).replace(/\n/g, "<br>") + "</p>" : md(text);
    log.appendChild(b); log.scrollTop = log.scrollHeight; return b;
  }
  function render() {
    log.innerHTML = "";
    bubble("assistant", INTRO);
    if (!msgs.length) {
      var chips = el("div", "bsc-chips");
      CHIPS.forEach(function (q) { var c = el("button", "bsc-chip"); c.type = "button"; c.textContent = q; c.onclick = function () { ask(q); }; chips.appendChild(c); });
      log.appendChild(chips);
    }
    msgs.forEach(function (m) { bubble(m.role, m.content); });
  }

  var busy = false;
  function ask(q) {
    q = (q || "").trim(); if (!q || busy) return;
    var chips = log.querySelector(".bsc-chips"); if (chips) chips.remove();
    msgs.push({ role: "user", content: q.slice(0, 1200) }); save();
    bubble("user", q); input.value = ""; size();
    busy = true; send.disabled = true;
    var wait = bubble("assistant", ""); wait.innerHTML = '<span class="bsc-dots" aria-label="Typing"><i></i><i></i><i></i></span>';
    var fail = "Sorry, I can't answer right now. You can [book a free 15-minute call](" + BOOK + ") with Mr Rehman, or [request a call back](/#book).";
    var done = function (text) {
      wait.innerHTML = md(text); msgs.push({ role: "assistant", content: text }); save();
      busy = false; send.disabled = false; log.scrollTop = log.scrollHeight; input.focus();
    };
    if (!RELAY) { setTimeout(function () { done("Thanks for your question. The assistant is still being set up and will be answering questions very soon.\n\nIn the meantime, you can [book a free 15-minute call](" + BOOK + ") with Mr Rehman, or [request a call back](/#book)."); }, 600); return; }
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 30000);
    fetch(RELAY, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: msgs.slice(-16) }), signal: ctl ? ctl.signal : undefined })
      .then(function (r) { return r.json(); })
      .then(function (d) { clearTimeout(timer); done((d && d.reply) || fail); })
      .catch(function () { clearTimeout(timer); done(fail); });
  }

  function size() { input.style.height = "auto"; input.style.height = Math.min(input.scrollHeight, 120) + "px"; }
  input.addEventListener("input", size);
  input.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(input.value); } });
  form.addEventListener("submit", function (e) { e.preventDefault(); ask(input.value); });

  function open() { render(); panel.hidden = false; launch.hidden = true; input.focus(); }
  function close() { panel.hidden = true; launch.hidden = false; launch.focus(); }
  launch.addEventListener("click", open);
  panel.querySelector(".bsc-x").addEventListener("click", close);
  panel.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  function badge() { var b = document.querySelector(".w-webflow-badge"); var off = b && getComputedStyle(b).display !== "none" && getComputedStyle(b).visibility !== "hidden" ? "64px" : ""; launch.style.bottom = off; }
  setTimeout(badge, 800); setTimeout(badge, 2500);
  window.BSChatOpen = open;
})();
