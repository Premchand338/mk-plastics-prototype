# Action plan · 7 Dec 2026 · Zahid bhai ka review (Moulding, Pearl, Karigar)

Source: WhatsApp review (15:07–17:36), screenshot `docs/review/2026-12-07-zahid-whatsapp.png`. App version jis par review hua: v14.7.
Pending data ki poori list: `docs/PENDING-ZAHID.md`.

## 1. Review ke 8 point

| # | Zahid bhai ne kya kaha | Humne kya samjha | App mein abhi | Kya badlega |
|---|---|---|---|---|
| R1 | "Gucche ke hisab se ek alag calculation ka time aana chahiye" | Karigar se wapas lete waqt **guchha ka alag hisaab** dikhe | Frame + khule guchha milke seedha moti / bunch ban jaate hain | Return form mein alag line: **kul guchha = frame × 2 + khule guchha**, guchha × ladi × moti = moti. Karigar page par guchha bhi. ("time" ka matlab poochna hai, neeche S1) |
| R2 | "Dhaaga karigar ko bhejne ka bhi ek option chahiye" | Maal ke saath **dhaga bhi karigar ko diya jaata hai**, uska hisaab | Dhaga sirf wapas lete waqt stock se minus hota hai | Bhejte waqt **"Dhaga diya: type + kg"** → dhaga stock se minus, karigar ke naam par. Wapas lete waqt: diya − laga (kul wazan × g/kg) = **karigar ke paas bacha dhaga**. Challan par bhi dhaga |
| R3 | "Task ke final mein hi grade ka option missing hai… grade mein types ka option missing" → "First second third another" | Coating ki entry / final approval mein **quality grade** chahiye: 1st / 2nd / 3rd / Another | Coating mein grade = SR / TR (maal ki line). Quality grade sirf karigar return mein (1st / 2nd / 3rd) | Coating entry + Final approval mein **Grade: 1st / 2nd / 3rd / Another**. Karigar return mein bhi "Another". Stock / report grade ke hisaab se |
| R4 | "Ek buffer ka option chahiye… extra frames badha kar dene padte hain… jo bache hue extra frames hain unko wastage calculation mein maan ke chal ke use kar sake" | Coating task mein **buffer frames**: target ke upar kuch extra frame, taaki tootne par bhi order pura ho. Jo buffer bach jaaye, woh **wastage nahi**, alag gina jaaye aur aage use ho | Target = packet × allowance. Bache frame ka koi hisaab nahi | Task form mein **"Buffer frame"** (owner daale). Task card: target + buffer. Entry ke baad: **bache buffer frame** alag (lot mein wapas / agle task mein use), reject hisaab mein nahi |
| R5 | "Rok do ka option tabhi aana chahiye jab target frames complete na hue ho… target achieve kar liye to rok do nahi aana chahiye" | Staff ke task par **"Rok do"** button target pura hone par nahi dikhna chahiye | "Rok do" hamesha dikhta hai jab kaam chal raha ho | Frames use hue ≥ target → "Rok do" chhupao, **"Target pura"** dikhao (owner "Pura karo" kare) |
| R6 | "Molding ka waste bhi grade ke hisaab se hona chahiye" | Moulding ki entry mein waste ka **grade** (1st / 2nd / 3rd / Another) | Moulding waste sirf raw material type (Semi, Super…) ke hisaab se | Moulding entry mein **waste grade**. Waste page par moulding waste bhi grade-wise (jaise karigar cut) |
| R7 | "Major update in the karigar tab where all the transaction data will be placed" | Karigar tab mein **har len-den ek jagah** (ledger) | Karigar page par job list + khata (payment) alag | Har karigar ka **ledger**: tareekh-wise bheja (kg, challan), dhaga diya, wapas (frame, guchha, bunch, grade, cut, dhaga), payment / kharchi, **balance** (maal, dhaga, paisa). Filter: karigar, tareekh |
| R8 | "Expenses ko aur clearly dikhana hai raw material se" | Kharcha page par **raw material ki kharid** bhi saaf dikhe | Kharcha page sirf manual kharcha. Raw material inward ka rate alag "Inward rate" mein, kharcha mein nahi judta | Kharcha page: **Raw material kharid** (inward × rate) alag section, mahine ka total, material-wise, unit-wise. Rate baaki wale inward ka alert. Kul kharcha = raw material + baaki |

Aur: Zahid bhai ne ek message forward kiya "Very First Raw Materials For Plastic Beads…" — poora text screenshot mein nahi. **Woh poora bhejna hai** (raw material list / naam ho sakte hain).

## 2. Kaam ka kram (har version ke baad test + release + checklist update)

| Version | Kya | Point | Andaaza | Kis par tika |
|---|---|---|---|---|
| ✅ **v14.8** (7 Dec) | Jaldi wale fix: "Rok do" sirf target se pehle · quality grade 1st / 2nd / 3rd / Another (coating + karigar) · moulding waste grade-wise | R5, R3, R6 | 1 din | S3, S4 ke jawab |
| **v14.9** | Coating task buffer frames + bache frame ka hisaab | R4 | 1 din | S5, S6 |
| **v14.10** | Karigar: dhaga bhejna · guchha ka alag hisaab · karigar ledger (saara len-den) | R2, R1, R7 | 2 din | S1, S2, S7; pending B2 (dhaga type) |
| **v14.11** | Kharcha: raw material kharid saaf | R8 | 1 din | S8 |
| Saath-saath | Pending data aate hi bharna (A1–A5, B1–B5, C1–C8) | — | jaise aaye | `docs/PENDING-ZAHID.md` |

Har version: naya layer file (`js/17-v14-…` se aage), test file, `npm test` (smoke numbers same rahenge: 58 · 10.4 · ₹3,068 · 290 → 40, jab tak kisi point se jaan-boojh kar na badle), release folder, link update (Premchand bole tab), checklist PDF update.

## 3. Build se pehle sawaal (Zahid bhai se)

| # | Point | Sawaal |
|---|---|---|
| S1 | R1 | "Guchhe ke hisaab se alag calculation ka **time**": time matlab samay (karigar ne kitne din mein kiya), ya alag **item / line** (guchha ka alag hisaab)? Karigar ki mazdoori guchha ke hisaab se hoti hai? |
| S2 | R2 | Dhaga karigar ko kg mein dete ho ya roll / gaanth mein? Har challan ke saath dete ho ya alag se? Bacha dhaga karigar wapas karta hai ya agli baar adjust? |
| S3 | R3 | Coating mein grade 1st / 2nd / 3rd / Another chahiye; SR / TR (Shalimar / Treemurti) bhi rahega na? "Another" ka matlab: koi bhi naya grade naam likh sakein? |
| S4 | R6 | Moulding waste ka grade: kaun decide karta hai (operator ya owner approval par)? Grade ke hisaab se waste ka kya hota hai (regrind / bechna)? |
| S5 | R4 | Buffer frame har task mein owner khud daalega, ya har item ka fix (jaise 3 frame)? |
| S6 | R4 | Bache buffer frame wapas usi lot mein jaayein, ya agle order / task mein seedha use ho? |
| S7 | R7 | Karigar ledger mein paisa bhi chahiye (mazdoori, advance / kharchi)? Mahine ka hisaab print / WhatsApp karna hai? |
| S8 | R8 | Kharcha mein raw material kharid ka rate bill se (inward par) hi bharenge, ya mahine ke end mein? GST alag dikhana hai? |

## 4. Jawab (7 Dec, Premchand se)

| Sawaal | Jawab |
|---|---|
| S1 (R1) | Guchha ke hisaab ka **alag tab**: ready → in progress → waste tak, har stage par guchha |
| S2 (R2) | Dhaga kg / roll: abhi jawab nahi (default: kg) |
| S3 (R3) | 1st / 2nd / 3rd / **Another (naya naam likh sakein)**. SR / TR: jawab nahi → rahega |
| S4 (R6) | Moulding waste ka grade **operator dalega** |
| Naya | Grade-wise waste ka use: **scrap becho, reuse, regrind** |
| S5 (R4) | Buffer frame **har task mein owner khud dega** |
| S6 (R4) | Bache buffer frame **usi lot mein wapas** |
| S7 (R7) | Karigar ke hisaab mein **paisa bhi** (mazdoori, advance); **mahine ka hisaab print / WhatsApp** |
| S8 (R8) | Raw material rate **bill aate hi** (inward par). GST alag: jawab nahi |
| Plan R2–R8 | Sab **haan** |

## 5. Status

- ✅ v14.8 bana (7 Dec): R5, R3, R6 + waste ka use (scrap / reuse / regrind). `releases/v14.8-grade-waste/`.
- Agla: v14.9 buffer frame (R4).

## 6. Abhi tak bana (yaad ke liye)

Sections 1–7 bane (v14.1–v14.7), Section 8 (contractor) ruka. Link par v14.7. Guide PDF + test checklist PDF `docs/guide/` mein.
