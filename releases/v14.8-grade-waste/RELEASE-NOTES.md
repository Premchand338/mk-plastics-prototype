# v14.8 · Review 7 Dec: Rok do, grade (1st / 2nd / 3rd / Another), moulding waste grade, waste ka use

**Date:** 7 Dec 2026 · **File:** `mk-prototype-v14.8.html` (v14.1–v14.7 bhi andar)
**Source:** Zahid bhai ka review (WhatsApp, `docs/review/2026-12-07-zahid-whatsapp.png`) · plan `docs/ACTION-PLAN-2026-12-07.md`

## Kya badla

| # | Review point | App mein |
|---|---|---|
| R5 | "Rok do" sirf tab jab target pura na hua ho | Staff ke "Mere task" mein: target pura (coating: frames use hue ≥ target; moulding: kg ≥ target) → "Rok do" / "Shuru karo" ki jagah **"Target pura · owner band karega"** |
| R3 | Grade: First / Second / Third / Another | **Coating entry** mein "Maal ka grade (zaroori)": 1st / 2nd / 3rd / **Another** (naya naam likho, app yaad rakhta hai, agli baar chip ban jaata hai). **Coating → Final approval** par owner grade dekh / badal sakta hai; bina grade approve nahi. **Karigar return** mein bhi Another. SR / TR (maal ki line) pehle jaisa |
| R6 | Moulding ka waste grade ke hisaab se | Moulding entry mein **"Waste ka grade"** (operator, waste ho toh zaroori). Approval par grade ke saath waste judta hai |
| Naya | Grade-wise waste ka use: scrap becho, reuse, regrind | Waste page par **"Grade ke hisaab se waste"**: type × grade · moulding + cut − use = abhi. **Use karo**: Scrap becho (kharidaar, rate → rakam) · Reuse (seedha raw material) · Regrind (pees ke raw material). Purana / bina grade waste "Bina grade · purana" row mein. Purana regrind button aur "Pirai ka cut" table isi mein mil gaye |

## Test result

- `npm test` (9 files, desktop + 390px phone) pass. Smoke ke numbers same: 58 · 10.4 · ₹3,068 · 290 → 40. Smoke mein ab moulding waste grade aur coating grade "1st" chunta hai (wajah: review R3, R6).
- Naya `tests/grade-waste.js` (27 checks): grade zaroori, Another + naam yaad, Rok do → Target pura (moulding + coating), final approval par grade badalna, bina grade approve nahi, karigar Another, scrap 1.5 kg × ₹20 = ₹30, regrind → raw material, zyada kg nahi.
- Review crawl: 768 checks, 0 problem. Test checklist (55 step) aur guide test case (32 step) dobara chalaye: sab pass.

## Baaki (agle version)

v14.9 buffer frame · v14.10 karigar (dhaga bhejna, guchha tab, ledger + paisa + mahine ka hisaab) · v14.11 kharcha (raw material).
