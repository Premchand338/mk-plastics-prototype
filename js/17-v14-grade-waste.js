'use strict';
/* ===== v14.8 · Zahid bhai ka review 7 Dec (docs/ACTION-PLAN-2026-12-07.md) =====
   R5 staff task card: "Rok do" only while the target is not reached; after that "Target pura".
   R3 quality grade 1st / 2nd / 3rd / Another (a new name the owner types; remembered) on the coating entry
      (operator, required), editable at Coating → Final approval (owner), and on the karigar return.
      SR / TR (maal ki line) stays as it was.
   R6 moulding waste grade: the operator picks it on the moulding entry (required when there is waste).
   New (7 Dec): grade-wise waste can be used three ways: scrap becho (sell), reuse, regrind.
      Waste page: one table by raw-material type × grade (moulding waste + karigar cut − used), "Use karo" per row.
   Stock rules unchanged: stock moves only on the owner's approval / the owner's waste-use entry. */

const QG_BASE = ["1st", "2nd", "3rd"];
const qgList14 = () => [...QG_BASE, ...((S.cfg14 && S.cfg14.grades) || [])];
const _initV14h = initV14;
initV14 = function () {
  _initV14h();
  S.cfg14.grades = S.cfg14.grades || []; // "Another" names the owner typed
  S.mwaste14 = S.mwaste14 || []; // graded moulding waste: {type, grade, kg, entry, ts}
  S.wasteUses = S.wasteUses || []; // {type, grade, kg, use: sell|reuse|regrind, rm, buyer, rate, amount, note, ts, by}
};
function rememberGrade14(g) {
  if (g && !QG_BASE.includes(g) && !S.cfg14.grades.includes(g)) S.cfg14.grades.push(g);
}
/* one grade picker: 1st / 2nd / 3rd / saved names / Another (+ name box) */
function gradeField14(name, label, val, hint, id) {
  const list = qgList14(),
    other = !!val && !list.includes(val);
  return `<div class="fld qg14" data-qg="${name}"${id ? ` id="${id}"` : ""}><span class="lb">${label}</span><div class="radios">${list
    .map((g) => `<label><input type="radio" name="${name}" value="${esc(g)}" ${g === val ? "checked" : ""}>${esc(g)}</label>`)
    .join("")}<label><input type="radio" name="${name}" value="__other" ${other ? "checked" : ""}>${L("Another", "Another")}</label></div><input name="${name}_other" aria-label="${L("Naye grade ka naam", "New grade name")}" placeholder="${L("Naye grade ka naam", "New grade name")}" value="${other ? esc(val) : ""}" ${other ? "" : "hidden"}>${hint ? `<span class="hint">${hint}</span>` : ""}</div>`;
}
function gradeVal14(f, name) {
  const c = f.querySelector(`[name="${name}"]:checked`);
  if (!c) return "";
  if (c.value !== "__other") return c.value;
  const o = f.querySelector(`[name="${name}_other"]`);
  return o ? o.value.trim() : "";
}
document.addEventListener(
  "change",
  (e) => {
    const t = e.target,
      w = t && t.type === "radio" && t.closest(".qg14");
    if (!w) return;
    const o = w.querySelector(`[name="${w.dataset.qg}_other"]`);
    if (!o) return;
    o.hidden = t.value !== "__other";
    if (!o.hidden) o.focus();
  },
  true,
);
const gradeErr14 = () => L("Grade chuno (1st / 2nd / 3rd / Another). Another par naam likho.", "Choose the grade (1st / 2nd / 3rd / Another). For Another, type the name.");

/* ---------- R5 staff: no "Rok do" once the target is reached ---------- */
const coatUsed14 = (t) => sum(S.entries.filter((e) => e.kind === "coat" && e.task === t.id && e.status !== "returned"), (e) => e.fin || 0);
const targetDone14 = (t) => (t.kind === "coat" ? coatUsed14(t) : taskDone(t)) >= t.target - 1e-9;
const _tc9V148 = taskCard9;
taskCard9 = function (t, mode) {
  const h = _tc9V148(t, mode);
  if (mode !== "staff" || t.status !== "open" || !(t.target > 0) || !targetDone14(t)) return h;
  return h.replace(
    /<button type="button" class="btn sm[^"]*" data-a="task(Stop|Start)"[^>]*>[\s\S]*?<\/button>/,
    `<span class="pill ok">${ic("check", 12)} ${L("Target pura · owner band karega", "Target reached · owner will close it")}</span>`,
  );
};

/* ---------- R3 coating entry: quality grade (operator) ---------- */
const _emV148 = entryModal;
entryModal = function (id) {
  _emV148(id);
  const f = document.querySelector("form[data-f=entry]");
  if (!f) return;
  const e = id ? S.entries.find((x) => x.id === id) : null;
  if (f.dataset.live === "coatEntry9") {
    const at = document.getElementById("tpg") || f.packets.closest(".fld");
    at.insertAdjacentHTML("afterend", gradeField14("cgrade", L("Maal ka grade (zaroori)", "Quality grade (required)"), e && e.qgrade, L("Coat + pack hue maal ka grade. Owner final approval par badal sakta hai.", "Grade of the coated + packed goods. The owner can change it at final approval."), "cgr14"));
  } else if (f.reject) {
    // R6 moulding entry: waste grade by the operator
    f.reject.closest(".fld").insertAdjacentHTML("afterend", gradeField14("wgrade", L("Waste ka grade (waste ho toh zaroori)", "Waste grade (required if there is waste)"), e && e.wgrade, L("Operator: waste kis grade ka hai", "Operator: which grade the waste is"), "wgr14"));
  }
  if (typeof tapRefresh === "function") tapRefresh();
};
const _feV148 = FORMS.entry;
FORMS.entry = function (f) {
  const u = user(),
    coat = f.dataset.live === "coatEntry9",
    err = document.getElementById("ferr"),
    id = f.dataset.id;
  let g = "";
  if (coat) {
    g = gradeVal14(f, "cgrade");
    if (!g) {
      if (err) err.textContent = gradeErr14();
      document.getElementById("cgr14")?.scrollIntoView({ block: "center" });
      return;
    }
  } else if (u && u.unit === "M" && f.reject) {
    const rj = +f.reject.value || 0;
    g = gradeVal14(f, "wgrade");
    if (rj > 0 && !g) {
      if (err) err.textContent = gradeErr14();
      document.getElementById("wgr14")?.scrollIntoView({ block: "center" });
      return;
    }
  }
  const nE = S.entries.length,
    nO = S.outbox.length;
  _feV148(f);
  const e = id ? S.entries.find((x) => x.id === id) : S.entries.length > nE ? S.entries[S.entries.length - 1] : S.outbox.length > nO ? S.outbox[S.outbox.length - 1] : null;
  if (!e || !g) return;
  if (coat && e.kind === "coat") e.qgrade = g;
  else if (!coat && e.kind !== "coat") e.wgrade = g;
  rememberGrade14(g);
  save();
};

/* ---------- R3 final approval: owner sees / changes the grade; no approval without one ---------- */
const _avcV148 = AV.coating;
AV.coating = function (u) {
  const h = _avcV148(u);
  if ((S.ui.coatTab || "thr") !== "final") return h;
  const tpl = document.createElement("template");
  tpl.innerHTML = h;
  tpl.content.querySelectorAll("[data-a=approve]").forEach((b) => {
    const e = S.entries.find((x) => x.id === b.dataset.id);
    if (!e || e.kind !== "coat") return;
    const list = qgList14(),
      opts = (e.qgrade && !list.includes(e.qgrade) ? [e.qgrade] : []).concat(list);
    b.insertAdjacentHTML(
      "beforebegin",
      `<label class="qgsel14">${L("Grade", "Grade")} <select data-qge="${e.id}" aria-label="${L("Grade", "Grade")}">${e.qgrade ? "" : `<option value="">${L("— chuno —", "— choose —")}</option>`}${opts.map((g) => `<option ${g === e.qgrade ? "selected" : ""}>${esc(g)}</option>`).join("")}</select></label>`,
    );
  });
  return tpl.innerHTML;
};
document.addEventListener("change", (ev) => {
  const s = ev.target;
  if (!s || !s.dataset || !s.dataset.qge) return;
  const e = S.entries.find((x) => x.id === s.dataset.qge);
  if (!e || !s.value) return;
  const old = e.qgrade;
  e.qgrade = s.value;
  logA(`Coating entry grade: ${old || "–"} → ${s.value}`, `Coating entry grade: ${old || "–"} → ${s.value}`);
  save();
});
const _apV148 = ACT.approve;
ACT.approve = function (el) {
  const e = S.entries.find((x) => x.id === el.dataset.id);
  if (e && e.kind === "coat" && !e.qgrade) {
    toast(L("Pehle grade chuno (1st / 2nd / 3rd / Another).", "Choose the grade first (1st / 2nd / 3rd / Another)."));
    return;
  }
  const was = e && e.status;
  _apV148(el);
  // R6: graded moulding waste
  if (e && e.kind !== "coat" && was !== "approved" && e.status === "approved" && e.reject > 0) {
    const r = rmOf(e.rm);
    S.mwaste14.push({ id: nid(), type: r ? r.type : "?", grade: e.wgrade || "", kg: e.reject, entry: e.id, ts: Date.now() });
    save();
  }
};

/* ---------- R3 karigar return: Another as well ---------- */
const _krmV148 = karRecvModal;
karRecvModal = function (id) {
  _krmV148(id);
  const old = document.getElementById("rqg");
  if (!old) return;
  old.outerHTML = gradeField14("qgrade", L("Grade (zaroori)", "Grade (required)"), "", L("Slip par grade na likha ho toh karigar se poochho. Bina grade save nahi hoga.", "If the slip has no grade, ask the karigar. It will not save without a grade."), "rqg");
  if (typeof tapRefresh === "function") tapRefresh();
};
function otherToValue14(f, name) {
  // the file-13 return code reads the checked radio's value; for Another put the typed name there
  const c = f.querySelector(`[name="${name}"]:checked`);
  if (c && (c.value === "__other" || c.dataset.other)) {
    c.dataset.other = "1";
    c.value = (f.querySelector(`[name="${name}_other"]`) || {}).value?.trim() || "__other";
  }
}
const _lkrV148 = LIVE.karRecv;
LIVE.karRecv = (f) => {
  otherToValue14(f, "qgrade");
  _lkrV148(f);
};
const _fkrV148 = FORMS.karRecv;
FORMS.karRecv = (f) => {
  otherToValue14(f, "qgrade");
  const c = f.querySelector("[name=qgrade]:checked");
  if (c && c.value === "__other") {
    document.getElementById("rerr").textContent = gradeErr14();
    return;
  }
  _fkrV148(f);
  if (c) rememberGrade14(c.value);
};

/* ---------- New: grade-wise waste and its use ---------- */
function wasteRows14() {
  const rows = {};
  const add = (type, grade, inKg, outKg) => {
    const k = type + "|" + (grade || "");
    rows[k] = rows[k] || { type, grade: grade || "", mould: 0, cut: 0, used: 0 };
    if (inKg && inKg.m) rows[k].mould += inKg.m;
    if (inKg && inKg.c) rows[k].cut += inKg.c;
    if (outKg) rows[k].used += outKg;
  };
  (S.mwaste14 || []).forEach((x) => add(x.type, x.grade, { m: x.kg }));
  (S.cuts || []).forEach((x) => add(x.type, x.grade, { c: x.kg }));
  (S.wasteUses || []).forEach((x) => add(x.type, x.grade, null, x.kg));
  // old / ungraded waste: stock by type minus what the graded rows still hold
  keysAt("WASTE:M").forEach((t) => {
    const graded = Object.values(rows)
      .filter((r) => r.type === t && r.grade)
      .reduce((a, r) => a + r.mould + r.cut - r.used, 0);
    const k = t + "|";
    const inUng = rows[k] ? rows[k].mould + rows[k].cut - rows[k].used : 0;
    const rest = Math.round((qty("WASTE:M", t, "kg") - graded - inUng) * 1000) / 1000;
    if (rest > 0.0005) {
      rows[k] = rows[k] || { type: t, grade: "", mould: 0, cut: 0, used: 0 };
      rows[k].mould += rest;
      rows[k].old = (rows[k].old || 0) + rest;
    }
  });
  return Object.values(rows)
    .map((r) => Object.assign(r, { bal: Math.round((r.mould + r.cut - r.used) * 1000) / 1000 }))
    .filter((r) => r.mould || r.cut || r.used)
    .sort((a, b) => a.type.localeCompare(b.type) || (a.grade || "~").localeCompare(b.grade || "~"));
}
const wbal14 = (type, grade) => (wasteRows14().find((r) => r.type === type && r.grade === (grade || "")) || { bal: 0 }).bal;
const USE14 = () => ({ sell: L("Scrap becho", "Sell as scrap"), reuse: L("Reuse", "Reuse"), regrind: L("Regrind", "Regrind") });
const _avwV148 = AV.waste;
AV.waste = function (u) {
  const tpl = document.createElement("template");
  tpl.innerHTML = _avwV148(u);
  // the old per-type regrind button and the old cut table are replaced by the grade table below
  tpl.content.querySelectorAll("[data-a=regrind]").forEach((b) => b.remove());
  [...tpl.content.querySelectorAll("section")].forEach((s) => {
    const h = s.querySelector("h3");
    if (h && /Pirai ka cut|Pirai cut/.test(h.textContent)) s.remove();
  });
  const rows = wasteRows14(),
    admin = (user() || {}).role === "admin",
    uses = (S.wasteUses || []).slice().sort((a, b) => b.ts - a.ts).slice(0, 12),
    U = USE14();
  const sec = `<section class="card"><div class="card-h"><div><h3>${L("Grade ke hisaab se waste", "Waste by grade")}</h3><p>${L("Moulding ka waste (operator ka grade) + karigar ka cut (return ka grade). Har grade ko scrap becho, reuse ya regrind karo.", "Moulding waste (operator's grade) + karigar cut (return grade). Sell, reuse or regrind each grade.")}</p></div></div>
   ${
     rows.length
       ? `<div class="tw"><table><thead><tr><th>Type</th><th>Grade</th><th class="r">Moulding</th><th class="r">Cut</th><th class="r">${L("Use hua", "Used")}</th><th class="r">${L("Abhi", "Now")}</th><th></th></tr></thead><tbody>${rows
           .map(
             (r) =>
               `<tr><td><b>${esc(r.type)}</b></td><td>${r.grade ? `<span class="pill gold14">${esc(r.grade)}</span>` : `<span class="psub">${L("Bina grade", "No grade")}${r.old ? " · " + L("purana", "old") : ""}</span>`}</td><td class="r">${r.mould ? kg3(r.mould) : "–"}</td><td class="r">${r.cut ? kg3(r.cut) : "–"}</td><td class="r">${r.used ? kg3(r.used) : "–"}</td><td class="r"><b>${kg3(r.bal)}</b></td><td>${admin && r.bal > 0.0005 ? `<button type="button" class="btn sm" data-a="wasteUse14" data-t="${esc(r.type)}" data-g="${esc(r.grade)}">${L("Use karo", "Use")}</button>` : ""}</td></tr>`,
           )
           .join("")}</tbody></table></div>`
       : `<div class="empty">${L("Abhi koi waste nahi.", "No waste yet.")}</div>`
   }
   ${
     uses.length
       ? `<div class="eyebrow" style="margin-top:6px">${L("Waste ka use", "Waste used")}</div><div class="list">${uses
           .map(
             (x) =>
               `<div class="item"><span class="ico-c ${x.use === "sell" ? "ok" : "info"}">${ic(x.use === "sell" ? "wallet" : "refresh", 16)}</span><div class="grow"><div class="t1">${kg3(x.kg)} ${esc(x.type)}${x.grade ? " · " + esc(x.grade) : ""} → ${U[x.use]}${x.use === "sell" ? ` · ${esc(x.buyer || "")} · ${rs(x.amount)}` : x.rm ? " · " + esc((rmOf(x.rm) || {}).n || "") : ""}</div><div class="t2">${esc(x.by)} · ${fwhen(x.ts)}${x.note ? " · " + esc(x.note) : ""}</div></div></div>`,
           )
           .join("")}</div>`
       : ""
   }</section>`;
  const first = tpl.content.querySelector("section");
  if (first) first.insertAdjacentHTML("afterend", sec);
  else tpl.content.appendChild(document.createRange().createContextualFragment(sec));
  return tpl.innerHTML;
};
ACT.wasteUse14 = (el) => {
  if ((user() || {}).role !== "admin") return;
  const t = el.dataset.t,
    g = el.dataset.g || "",
    bal = wbal14(t, g),
    rms = S.rms.filter((r) => r.type === t && !rmHidden(r)),
    U = USE14();
  openModal(
    L("Waste ka use", "Use the waste"),
    `${esc(t)} · ${g ? esc(g) : L("bina grade", "no grade")} · ${L("abhi", "now")} ${kg3(bal)}`,
    `<div class="fld"><span class="lb">${L("Kya karna hai?", "What to do?")}</span><div class="radios">${Object.entries(U)
      .map(([k, l], i) => `<label><input type="radio" name="use" value="${k}" ${i ? "" : "checked"}>${l}</label>`)
      .join("")}</div></div>
     <div class="fld"><label for="wuk">${L("Kitna (kg)", "How much (kg)")}</label><input id="wuk" name="kg" class="big-in" type="number" inputmode="decimal" min="0" step="0.001" value="${bal}" required></div>
     <div class="row2 wu-sell"><div class="fld"><label for="wub">${L("Kharidaar", "Buyer")}</label><input id="wub" name="buyer" placeholder="${L("Jaise: scrap wala", "e.g. scrap dealer")}"></div><div class="fld"><label for="wur">${L("Rate ₹ / kg", "Rate ₹ / kg")}</label><input id="wur" name="rate" type="number" inputmode="decimal" min="0" step="0.01"></div></div>
     <div class="fld wu-rm"><label for="wurm">${L("Kis raw material mein jode?", "Into which raw material?")}</label><select id="wurm" name="rm">${rms.map((r) => `<option value="${r.id}">${esc(r.n)} · ${LINE[r.line]} line</option>`).join("") || `<option value="">${L("Is type ka raw material nahi", "No raw material of this type")}</option>`}</select><span class="hint">${L("Reuse: seedha raw material mein. Regrind: pees ke raw material mein.", "Reuse: straight into raw material. Regrind: ground, then into raw material.")}</span></div>
     <div class="fld"><label for="wun">Note</label><input id="wun" name="note"></div><div class="sumbox" id="wusum"></div><p class="err" id="wuerr" role="alert"></p>`,
    `${cancelBtn()}<button class="btn pri" type="submit">${ic("check", 16)} ${L("Save karo", "Save")}</button>`,
    { form: "wasteUse14", live: "wasteUse14", id: t + "|" + g },
  );
};
LIVE.wasteUse14 = (f) => {
  const use = f.querySelector("[name=use]:checked").value,
    k = +f.kg.value || 0,
    [t, g] = f.dataset.id.split("|"),
    bal = wbal14(t, g);
  f.querySelector(".wu-sell").style.display = use === "sell" ? "" : "none";
  f.querySelector(".wu-rm").style.display = use === "sell" ? "none" : "";
  document.getElementById("wusum").innerHTML =
    use === "sell" ? `<div class="tot"><span>${L("Rakam", "Amount")}</span><b>${rs(k * (+f.rate.value || 0))}</b></div>` : `<div><span>${L("Raw material mein judega", "Goes into raw material")}</span><b>${kg3(k)}</b></div>`;
  document.getElementById("wuerr").textContent = k > bal + 1e-6 ? L(`Is grade mein sirf ${kg3(bal)} hai.`, `Only ${kg3(bal)} in this grade.`) : "";
};
FORMS.wasteUse14 = (f) => {
  const use = f.querySelector("[name=use]:checked").value,
    k = Math.round((+f.kg.value || 0) * 1000) / 1000,
    [t, g] = f.dataset.id.split("|"),
    bal = wbal14(t, g),
    err = document.getElementById("wuerr");
  if (!(k > 0) || k > bal + 1e-6) {
    LIVE.wasteUse14(f);
    if (!(k > 0)) err.textContent = L("Kitna kg daalo.", "Enter the kg.");
    return;
  }
  const x = { id: nid(), type: t, grade: g, kg: k, use, note: f.note.value.trim(), ts: Date.now(), by: user().n };
  if (use === "sell") {
    x.buyer = f.buyer.value.trim();
    x.rate = +f.rate.value || 0;
    x.amount = Math.round(k * x.rate);
  } else {
    if (!f.rm.value) {
      err.textContent = L("Is type ka raw material list mein nahi. Pehle raw material jodo.", "No raw material of this type. Add one first.");
      return;
    }
    x.rm = f.rm.value;
    move("RAW:M", x.rm, "kg", k);
    if (use === "regrind") S.regrinds.push({ id: nid(), type: t, rm: x.rm, kg: k, ts: x.ts, by: x.by });
  }
  move("WASTE:M", t, "kg", -k);
  S.wasteUses.push(x);
  const U = USE14();
  logA(`Waste: ${kg3(k)} ${t}${g ? " · " + g : ""} → ${U[use]}${x.amount ? " · " + rs(x.amount) : ""}`, `Waste: ${kg3(k)} ${t}${g ? " · " + g : ""} → ${U[use]}${x.amount ? " · " + rs(x.amount) : ""}`);
  closeModal();
  render();
  toast(L("Waste ka use save ho gaya.", "Waste use saved."));
};

/* ---------- Hindi words used above ---------- */
Object.entries({ another: "अनदर", grade: "ग्रेड", scrap: "स्क्रैप", becho: "बेचो", reuse: "री-यूज़", regrind: "रीग्राइंड", kharidaar: "ख़रीदार", pees: "पीस" }).forEach(([k, v]) => {
  if (!DV9[k]) DV9[k] = v;
});
