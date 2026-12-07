# Releases

Har section ke baad ek shareable single-file build. Owner ka link hamesha **latest** version dikhata hai: https://claude.ai/artifact/3b81iMAGmvTXbEhwSSz414 File seedha Chrome mein khulti hai; server nahi chahiye.
Banane ka tarika: `npm test` pass → `node tools/release.js v14.N slug` → us folder mein `RELEASE-NOTES.md`, `OWNER-TEST.md`, `screenshots/` → is table mein row.

| Version | Date | Section | Folder · link | Status |
|---|---|---|---|---|
| v14.8 | 7 Dec 2026 | Review 7 Dec: Rok do, grade 1st/2nd/3rd/Another, moulding waste grade, waste ka use | [v14.8-grade-waste](v14.8-grade-waste/) | Bana · link par nahi (v14.7 hai) |
| v14.7 | 26 Nov 2026 | 5 · Line routing (test se pakka) + owner ke task box (Q6 ke liye) + no-spec return bug fix | [v14.7-routing-task-boxes](v14.7-routing-task-boxes/) · [link](https://claude.ai/artifact/3b81iMAGmvTXbEhwSSz414) | Link par (28 Nov) · owner test baaki |
| v14.6 | 26 Nov 2026 | 7 · Roz ki entry (work date, frames + packet, reject bunch → waste, owner tab) | [v14.6-daily-entry](v14.6-daily-entry/) | v14.7 mein shaamil |
| v14.5 | 26 Nov 2026 | 6 · Packet se frame (exact P2 + allowance 2.8, target) | [v14.5-packets-frames](v14.5-packets-frames/) | v14.6 mein shaamil |
| v14.4 | 26 Nov 2026 | 3 + 4 · Karigar return slip (grade, dhaga, cut) + Dhaga stock | [v14.4-karigar-return-dhaga](v14.4-karigar-return-dhaga/) | v14.5 mein shaamil |
| v14.3 | 26 Nov 2026 | 2 · Karigar ko pirai (2.1–2.4): spec master, challan, frame / guchha | [v14.3-pirai](v14.3-pirai/) | v14.4 mein shaamil |
| v14.2 | 26 Nov 2026 | Q11 · Pehle dispatch, phir bill (abhi / baad mein, PDF, WhatsApp) | [v14.2-dispatch-bill](v14.2-dispatch-bill/) | v14.3 mein shaamil |
| v14.1 | 25 Nov 2026 | 1 · Order slip (1.1–1.8) | [v14.1-order-slip](v14.1-order-slip/) | v14.2 mein shaamil |

Folder ke andar:

```
vX.Y-slug/
  mk-prototype-vX.Y.html   share karne waali file
  RELEASE-NOTES.md         kya badla, checklist id ke saath, test result, khule sawaal
  OWNER-TEST.md            owner ke test steps (Hinglish)
  screenshots/             phone (light) + desktop (dark)
```
