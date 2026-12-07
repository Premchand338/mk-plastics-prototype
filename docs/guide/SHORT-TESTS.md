# 5 chhote test case (7/12/2026)

Sirf **ek baar Zero reset**, phir TC1 → TC5 ek ke baad ek. Har step: kya karo → kya dikhna chahiye. App v14.8.
Login: Owner 9800000001 / 1111 · Vinod 9800000020 / 3320 · Salman 9800000022 / 3322.
Sab step app mein button ke naam se chala ke check kiye: **15/15 sahi**.

## TC1 · Moulding: waste grade + Target pura

1. **Zero reset** → **Haan, zero karo** → login **9800000001** / **1111**.
   → Home khulta hai.
2. Menu **Inward** → **Inward** → **GPPS 206 Semi (kg)** · Bill no. **B-1** · Kitna aaya **300** → **Save**.
   → 300 kg stock mein.
3. Menu **Tasks** → **Moulding task** → **GPPS 206 Semi** · Size **3MM** · Target **50** → **Task do**.
   → Task #1 M1 par.
4. **Logout** → **← Doosra number** → **9800000020** / **3320** → **Shift Shuru** → **Entry Daalo** → liya **52** · achha **50** · Waste ka grade **1st** → **Save**.
   → Waste 2 kg. "Mere task" mein **Target pura** (Rok do nahi).
5. **Logout** → owner login → **Approval** → **Approve**. Phir menu **Waste**.
   → Moulded 50 kg. Waste: **Semi · 1st · 2.000 kg**.

## TC2 · Karigar: spec, dhaga, grade, cut

1. Menu **Stock** → tab **Dhaga** → **Dhaga aaya** → **1×2** · **10** kg → **Stock mein jodo**.
   → 1×2: 10.000 kg.
2. Menu **Karigar** → **Karigar ko bhejo** → **Tausif bhai** · **3MM Round · Semi (SR)** · **50** kg → **Bhejo + challan banao** → challan band (X).
   → Bhejne se pehle box: **6,000 moti / frame**, andaazan **600 frame**.
3. **Wapas lo** → Grade **1st** · Frame **150** · Kul wazan **53.2** · Dhaga **1×2** · Cut **0.5**.
   → 750 bunch · dhaga **3.724 kg** · dhaga stock **6.276 kg** · baaki **0.0 kg**.
4. **Threaded maal aaya** → **Move to Pearl coating**.
   → Lot 750 bunch coating mein. Waste: Semi 1st = 2.000 + cut 0.500 = **2.500 kg**.

## TC3 · Order slip → coating task

1. Menu **Orders** → **Naya order** → **Laxmi Lace Works** · Item **3. 3MM Semi · 60B** · **Double** · **Rani Gulabi** · packet **10** → **Slip save karo**.
   → Slip **#224**. Popup: **Coating task do (10 packet · 100 frame)**.
2. **Coating task do** → Machine **P1** → **Task do**.
   → Task: 10 packet → **100 frame** target.

## TC4 · Roz ki entry + final approval

1. **Logout** → **← Doosra number** → **9800000022** / **3322** → **Shift Shuru** → **Entry Daalo** → Frames use hue **105** · Packet **10** · Maal ka grade **1st** → **Save karo**.
   → Hisaab: reject **25 bunch**. "Mere task": **Target pura**.
2. **Logout** → owner login → menu **Coating** → tab **Final approval** → Grade **1st** dikhe → **Approve**.
   → Stock: Rani Gulabi **500 bunch**. Waste: Coating reject 25 bunch.

## TC5 · Dispatch + bill + waste ka use

1. Menu **Orders** → Slip #224 kholo → **Dispatch karo** → Gaadi **MH04 AB 1234** · **Abhi bill banao** → **Dispatch + bill banao**.
   → Invoice **MK/26-27/0001 · ₹6,136** · WhatsApp · PDF download. Stock 500 → 0.
2. Invoice band (X) → menu **Waste** → **Semi · 1st** par **Use karo** → **Scrap becho** · **2.5** kg · Kharidaar **Raju** · Rate **20** → **Save karo**.
   → Rakam **₹50**. Semi 1st abhi **0**, Use karo button hat jaata hai.
