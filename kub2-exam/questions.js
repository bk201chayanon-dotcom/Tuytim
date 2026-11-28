/* KUB II Mock Exam — question bank
 * Lec 1: Metabolic disturbance & renal tubular acidosis (24 ข้อ)
 * Lec 2: Approach to glomerular diseases (16 ข้อ)
 * ok = correct option, no = 4 distractors, at = letter where the correct option is placed.
 * Text fields support **bold**. Everything else is escaped.
 */
window.KUB_LECS = {
  1: { code: 'Lec 1', name: 'Metabolic disturbance & Renal tubular acidosis', short: 'Metabolic & RTA' },
  2: { code: 'Lec 2', name: 'Approach to glomerular diseases', short: 'Glomerular diseases' }
};

window.KUB_TOPICS = {
  abg:   { lec: 1, th: 'สรีรวิทยากรด-ด่าง & การชดเชย (ABG)',
           tip: 'ทวน 4 steps และสูตรชดเชย: Winter\'s (PCO₂ = 1.5×HCO₃⁻ + 8 ± 2) · resp. acidosis ↑HCO₃⁻ 1 (acute) / 3.5–5 (chronic) ต่อ PCO₂ 10 · resp. alkalosis ↓2 / ↓4–5 · met. alkalosis PCO₂ ↑0.7 ต่อ HCO₃⁻ 1 · และจำว่า NH₄⁺ คือตัวหลักของ net acid excretion' },
  ag:    { lec: 1, th: 'Anion gap, albumin & ΔAG/ΔHCO₃⁻',
           tip: 'ฝึกคำนวณ AG = Na⁺ − (Cl⁻ + HCO₃⁻) ให้เร็ว แก้ albumin (+2.5 ต่อ albumin ที่ลด 1 g/dL) แล้วคิด ΔAG/ΔHCO₃⁻: < 1 = HAGMA + NAGMA · 1–2 = HAGMA เดี่ยว · > 2 = HAGMA + met. alkalosis' },
  uag:   { lec: 1, th: 'Normal AG acidosis: UAG / UOG',
           tip: 'UAG = U-Na⁺ + U-K⁺ − U-Cl⁻ · ลบ = ขับ NH₄⁺ ดี (GI loss) · บวก = ไตขับ NH₄⁺ ไม่ได้ (dRTA, type 4) · ข้อจำกัด: hippurate (toluene), ketone, HCO₃⁻ ในปัสสาวะ → ใช้ UOG (NH₄⁺ ≈ UOG/2)' },
  rta:   { lec: 1, th: 'Renal tubular acidosis (type 1, 2, 4)',
           tip: 'ท่องตาราง Investigation of RTA (slide 41): K⁺ · urine pH · U–B PCO₂ · FEHCO₃⁻ ของ classic / voltage / back-leak dRTA, pRTA และ type 4 + สาเหตุหลัก (Sjögren, myeloma, amphotericin B, DM + ACEI/NSAID, obstruction)' },
  hagma: { lec: 1, th: 'High AG acidosis & สารพิษ',
           tip: 'จับ clue เฉพาะ: OG > 25 → toxic alcohol · Ca-oxalate → ethylene glycol · ตามัว → methanol · tinnitus + resp. alkalosis → salicylate · paracetamol + ขาดสารอาหาร → pyroglutamic · short bowel → D-lactic · AKA → ตรวจ β-OHB' },
  alk:   { lec: 1, th: 'Metabolic alkalosis & mineralocorticoid excess',
           tip: 'เดิน algorithm: urine Cl⁻ (< 20 = Cl-responsive) → urine K⁺ → BP → renin → aldosterone · Bartter = hypercalciuria vs Gitelman = hypocalciuria + hypoMg · PA (aldo ↑) / GRA (อายุน้อย + ครอบครัว + CVA) / AME (aldo ↓, licorice)' },
  gfb:   { lec: 2, th: 'โครงสร้าง GFB, ยีน & ตำแหน่ง deposit',
           tip: 'ทวน GFB 3 ชั้น + ยีน (NPHS1 congenital NS, NPHS2 SRNS, ACTN4/TRPC6/CD2AP/INF2 FSGS, WT1, LMX1B, LAMB2, COL4A3-5 Alport) และ subendothelial → nephritic / subepithelial → nephrotic / crescent จาก parietal epithelial cell' },
  sign:  { lec: 2, th: 'อาการแสดง: บวม, proteinuria, hematuria, lipiduria',
           tip: 'ทวน underfill vs overfill · dipstick ไวต่อ albumin ไม่เห็น light chain (PCR >> ACR) · glomerular hematuria = acanthocyte ≥ 5%, dysmorphic > 50%, RBC cast · oval fat body / Maltese cross' },
  synd:  { lec: 2, th: 'Glomerular syndromes & การส่งตรวจเร่งด่วน',
           tip: 'ท่องนิยาม syndrome + time frame (AGN ~2 wk · RPGN 2 wk–3 mo · CGN > 3 mo) · asymptomatic proteinuria: repeat UA 2–3 ครั้ง แยก transient (functional, orthostatic) vs persistent (overflow, tubular, glomerular) · RPGN/pulmonary–renal → ANCA + anti-GBM ด่วน' },
  ns:    { lec: 2, th: 'โรคใน nephrotic syndrome (MCD / FSGS / MN / amyloid)',
           tip: 'จำตาราง onset · severity · hematuria · steroid response และ associations: MCD–NSAIDs/Hodgkin · FSGS–HIV/heroin/pamidronate/obesity · MN–SLE/HBV/solid cancer/anti-PLA2R · amyloid–myeloma/chronic inflammation · complication: RVT ใน MN' },
  dkd:   { lec: 2, th: 'Diabetic kidney disease & SGLT2i',
           tip: 'จำ atypical features ที่ต้อง biopsy (eGFR ลดเร็ว, NS ฉับพลัน, active sediment, ไม่มี retinopathy / T1DM < 5 ปี) และกลไก SGLT2i: restore TGF → afferent constriction → ↓ glomerular pressure → eGFR dip ช่วงแรก' }
};

window.KUB_QUESTIONS = [
/* ───────────────────────── LEC 1 · Metabolic disturbance & RTA ───────────────────────── */
{
  id: 'L1-01', lec: 1, topic: 'abg', y: 2, at: 'D',
  stem: `A healthy 25-year-old volunteer ingests ammonium chloride (NH₄Cl) daily for 5 days to induce a chronic metabolic acidosis.`,
  labs: [],
  q: `Compared with baseline, which renal adaptation accounts for MOST of the rise in his net acid excretion?`,
  ok: { t: `Increased proximal ammoniagenesis with urinary NH₄⁺ excretion`,
        n: `ถูก — acidosis (และ hypokalemia) กระตุ้น glutaminase: glutamine → NH₄⁺ + HCO₃⁻ ใหม่ จากนั้น NH₄⁺ ถูก recycle ผ่าน TAL/medullary interstitium แล้วถูกดักเป็น NH₄⁺ ใน collecting duct — เป็นระบบเดียวที่ขยายกำลังได้หลายเท่า` },
  no: [
    { t: `Excretion of free H⁺ ions, lowering urine pH to about 3.5`,
      n: `ผิด — urine pH ต่ำสุดที่ไตทำได้ ≈ 4.5 และที่ pH 4.5 มี H⁺ อิสระเพียง ~0.03 mmol/L จึงขับกรดวันละ 50–100 mEq ไม่ได้ ต้องพึ่ง urinary buffer` },
    { t: `Increased titratable acid excretion as H₂PO₄⁻ buffered by filtered phosphate`,
      n: `เพิ่มได้น้อย — titratable acid ถูกจำกัดด้วยปริมาณ phosphate ที่กรอง/ขับต่อวัน (slide 15)` },
    { t: `Increased HCO₃⁻ secretion by type B intercalated cells via pendrin`,
      n: `ทิศตรงข้าม — type B IC ขับ HCO₃⁻ เพื่อกำจัด alkali load` },
    { t: `Reduced reabsorption of filtered HCO₃⁻ in the proximal tubule`,
      n: `ถ้าดูดกลับ HCO₃⁻ ลดลง = เสียด่าง → NAE ลดลง (NAE = TA + NH₄⁺ − HCO₃⁻) และเป็นกลไกของ proximal RTA` }
  ],
  why: `ไตคุมกรด-ด่างด้วย 2 งาน: **reclaim filtered HCO₃⁻ (~4,300 mEq/day)** และ **ขับ non-volatile acid 50–100 mEq/day** ในรูป titratable acid (HPO₄²⁻ + H⁺ → H₂PO₄⁻) และ NH₄⁺ โดย **NAE = TA + NH₄⁺ − urinary HCO₃⁻** ภาวะปกติ NH₄⁺ ≈ 2/3 และ TA ≈ 1/3 ของ NAE แต่เมื่อให้ NH₄Cl (slide 16) NAE เพิ่มเป็น ~270 mEq/day ซึ่งเกือบทั้งหมดมาจาก **NH₄⁺ (~240)** เพราะ ammoniagenesis ปรับเพิ่มได้มาก ขณะที่ TA ถูกจำกัดด้วย phosphate`,
  key: [
    `NAE = TA + NH₄⁺ − HCO₃⁻ · ปกติ NH₄⁺ : TA ≈ 2 : 1`,
    `Chronic acid load → **NH₄⁺** คือตัวปรับหลัก (glutamine → NH₄⁺ + new HCO₃⁻)`,
    `Ammoniagenesis ↑ ใน acidosis & hypokalemia · ↓ ใน hyperkalemia (อธิบาย type 4 RTA)`,
    `Urine pH ต่ำสุด ≈ 4.5 — H⁺ อิสระมีบทบาทน้อยมาก`
  ],
  ref: `Slides 12–16 · Renal regulation, Proximal acidification, Acid load & NAE`
},
{
  id: 'L1-02', lec: 1, topic: 'abg', y: 3, at: 'B', calc: true,
  stem: `A 67-year-old man with severe pneumonia and septic shock is drowsy and breathing shallowly.`,
  labs: [`ABG: pH 7.10, PCO₂ 40 mmHg, HCO₃⁻ 12 mmol/L`, `Na⁺ 138, Cl⁻ 100 mmol/L; albumin 4.0 g/dL`],
  q: `Which is the most accurate acid–base diagnosis?`,
  ok: { t: `High anion gap metabolic acidosis with concomitant respiratory acidosis`,
        n: `ถูก — PCO₂ 40 สูงกว่าค่าที่คาด (24–28) → มี respiratory acidosis ร่วม (ซึม หายใจตื้น/respiratory fatigue)` },
  no: [
    { t: `High anion gap metabolic acidosis with appropriate respiratory compensation`,
      n: `ถ้าชดเชยเหมาะสม PCO₂ ต้องอยู่ 24–28 mmHg แต่วัดได้ 40` },
    { t: `High anion gap metabolic acidosis with concomitant respiratory alkalosis`,
      n: `respiratory alkalosis ร่วม = PCO₂ ต่ำกว่าที่คาด (< 24) ตรงข้ามกับเคสนี้` },
    { t: `Normal anion gap metabolic acidosis with concomitant respiratory acidosis`,
      n: `AG = 138 − (100 + 12) = 26 สูง (ปกติ 12 ± 2) จึงไม่ใช่ normal AG` },
    { t: `Primary respiratory acidosis with metabolic compensation`,
      n: `primary resp. acidosis ต้องมี PCO₂ > 40 และ HCO₃⁻ เพิ่มขึ้น แต่เคสนี้ HCO₃⁻ ต่ำมาก → primary เป็น metabolic` }
  ],
  why: `Step 1: pH 7.10 + HCO₃⁻ ต่ำ → **primary metabolic acidosis** · Step 2 Winter's: expected PCO₂ = 1.5 × 12 + 8 ± 2 = **26 ± 2 (24–28)** → PCO₂ จริง 40 สูงกว่า = **respiratory acidosis ร่วม** · Step 3: AG = 138 − (100 + 12) = **26** → high AG (น่าจะ lactic acidosis จาก shock) · ข้อสังเกต: PCO₂ "ปกติ" 40 ในคนที่ HCO₃⁻ 12 ถือว่าผิดปกติ เพราะควรหายใจเร็วชดเชย`,
  key: [
    `Winter's formula: expected PCO₂ = **1.5 × HCO₃⁻ + 8 ± 2**`,
    `PCO₂ สูงกว่าที่คาด → resp. acidosis ร่วม · ต่ำกว่า → resp. alkalosis ร่วม`,
    `ทำ 4 steps เสมอ: primary process → compensation → AG (แก้ albumin) → ΔAG/ΔHCO₃⁻`
  ],
  ref: `Slides 23–25 · Calculations, Stepwise approach`
},
{
  id: 'L1-03', lec: 1, topic: 'abg', y: 2, at: 'A', calc: true,
  stem: `A 24-year-old man is brought to the emergency department after an intravenous heroin overdose. His respiratory rate is 6/min. He has no prior lung disease.`,
  labs: [`ABG: pH 7.21, PCO₂ 70 mmHg, HCO₃⁻ 27 mmol/L`],
  q: `Which interpretation is correct?`,
  ok: { t: `Acute respiratory acidosis with appropriate compensation`,
        n: `ถูก — acute: HCO₃⁻ ↑ 1 ต่อ PCO₂ ↑ 10 → 24 + 3 = 27 ตรงกับค่าจริง` },
  no: [
    { t: `Chronic respiratory acidosis with appropriate compensation`,
      n: `chronic: HCO₃⁻ ↑ 3.5–5 ต่อ PCO₂ 10 → ควรเป็น ~34–39 mmol/L และต้องใช้เวลาให้ไตปรับหลายวัน` },
    { t: `Acute respiratory acidosis with concomitant metabolic acidosis`,
      n: `ถ้ามี metabolic acidosis ร่วม HCO₃⁻ จะต่ำกว่า 27` },
    { t: `Acute respiratory acidosis with concomitant metabolic alkalosis`,
      n: `ถ้ามี metabolic alkalosis ร่วม HCO₃⁻ จะสูงกว่า 27 ชัดเจน` },
    { t: `Primary metabolic alkalosis with respiratory compensation`,
      n: `pH 7.21 = acidemia จึงไม่ใช่ primary alkalosis และ PCO₂ 70 เกิน limit การชดเชยของ met. alkalosis (~55)` }
  ],
  why: `pH ↓ + PCO₂ ↑ → **primary respiratory acidosis** · ΔPCO₂ = 70 − 40 = 30 mmHg · **Acute**: HCO₃⁻ ↑ 1 ต่อ 10 → 24 + 3 = **27** ✓ (มีแค่ cellular buffering ไตยังไม่ทันปรับ) · Chronic จะได้ 34–39 · บริบท opioid overdose = hypoventilation เฉียบพลัน`,
  key: [
    `Resp. acidosis: acute ↑HCO₃⁻ **1** · chronic ↑**3.5–5** ต่อ PCO₂ ↑10`,
    `Resp. alkalosis: acute ↓HCO₃⁻ **2** · chronic ↓**4–5** ต่อ PCO₂ ↓10`,
    `Met. alkalosis: PCO₂ ↑ ~0.6–0.7 ต่อ HCO₃⁻ ↑1 (limit PCO₂ ~55)`,
    `เลือกสูตร acute/chronic จาก "เวลา" ของภาวะปัจจุบัน ไม่ใช่แค่ว่าเป็นโรคปอดมานาน`
  ],
  ref: `Slide 24 · Calculations (Table 16.1) · เอกสารคำสอน ตารางที่ 1`
},
{
  id: 'L1-04', lec: 1, topic: 'abg', y: 2, at: 'E',
  stem: `A 29-year-old woman at 30 weeks' gestation is asymptomatic. BP 110/70 mmHg. Routine chemistry is shown.`,
  labs: [`Na⁺ 137, K⁺ 3.9, Cl⁻ 109, total CO₂ 18 mmol/L; creatinine 0.5 mg/dL`],
  q: `What is the most appropriate next step in interpreting the low total CO₂?`,
  ok: { t: `Obtain an ABG to see whether the low HCO₃⁻ is compensation for chronic respiratory alkalosis`,
        n: `ถูก — algorithm ของ low serum HCO₃⁻ เริ่มที่ ABG เพื่อตัด chronic respiratory alkalosis ก่อนเสมอ` },
  no: [
    { t: `Calculate the urine anion gap to distinguish diarrhea from renal tubular acidosis`,
      n: `ข้ามขั้น — UAG ใช้หลังยืนยันแล้วว่าเป็น normal AG metabolic acidosis` },
    { t: `Start oral sodium bicarbonate to keep total CO₂ above 22 mmol/L during pregnancy`,
      n: `ถ้า HCO₃⁻ ต่ำเพราะชดเชย resp. alkalosis การให้ด่างจะทำให้ alkalemia แย่ลง` },
    { t: `Perform a bicarbonate loading test to measure the fractional excretion of HCO₃⁻`,
      n: `เป็นการตรวจยืนยัน proximal RTA ซึ่งยังไม่มีข้อบ่งชี้ เพราะยังไม่รู้ด้วยซ้ำว่าเป็น metabolic acidosis` },
    { t: `Measure serum lactate and β-hydroxybutyrate to look for unmeasured anions`,
      n: `AG = 137 − (109 + 18) = 10 ปกติ และผู้ป่วยไม่มีอาการ จึงไม่มีเหตุให้หา unmeasured anion` }
  ],
  why: `Low serum HCO₃⁻ (total CO₂) แปลได้ 2 แบบ: **primary metabolic acidosis** หรือ **การชดเชย chronic respiratory alkalosis** (ไตลด HCO₃⁻ 4–5 ต่อ PCO₂ ↓10) — slide 32 จึงเริ่ม algorithm ด้วย "check ABG to exclude chronic respiratory alkalosis" ก่อนคำนวณ AG/UAG · หญิงตั้งครรภ์มี progesterone กระตุ้นการหายใจ → chronic respiratory alkalosis (PCO₂ ~30) เป็นภาวะปกติของการตั้งครรภ์`,
  key: [
    `Low HCO₃⁻ ≠ metabolic acidosis เสมอไป — ดู pH/PCO₂ จาก ABG ก่อน`,
    `ABG + electrolyte ต้องเจาะ **พร้อมกัน**`,
    `สาเหตุ chronic resp. alkalosis: pregnancy, cirrhosis, high altitude, early sepsis, salicylate`
  ],
  ref: `Slide 32 · Assessment of low serum HCO₃⁻`
},
{
  id: 'L1-05', lec: 1, topic: 'ag', y: 3, at: 'C', calc: true,
  stem: `A 52-year-old man with decompensated alcoholic cirrhosis presents with fever and hypotension.`,
  labs: [`Na⁺ 134, Cl⁻ 103, HCO₃⁻ 19 mmol/L; albumin 2.0 g/dL`, `ABG: pH 7.32, PCO₂ 38 mmHg`],
  q: `Which statement best interprets these data?`,
  ok: { t: `High anion gap metabolic acidosis masked by hypoalbuminemia (corrected AG ≈ 17)`,
        n: `ถูก — corrected AG = 12 + 2.5 × (4 − 2) = 17 → high AG` },
  no: [
    { t: `Normal anion gap metabolic acidosis; the next step is the urine anion gap`,
      n: `measured AG = 12 ดูปกติ แต่ยังไม่ได้แก้ albumin` },
    { t: `Corrected AG ≈ 12.5 using 0.25 × (4 − albumin), so the acidosis is hyperchloremic`,
      n: `ใช้ตัวคูณผิดหน่วย — 0.25 ใช้กับ albumin หน่วย g/L (40 − alb) ถ้า albumin เป็น g/dL ต้องใช้ 2.5` },
    { t: `Metabolic acidosis with concomitant respiratory acidosis`,
      n: `Winter's = 1.5 × 19 + 8 ± 2 = 34.5–38.5 → PCO₂ 38 อยู่ในช่วง = ชดเชยเหมาะสม` },
    { t: `Primary respiratory alkalosis with renal compensation`,
      n: `pH 7.32 = acidemia → primary process เป็น acidosis` }
  ],
  why: `Measured AG = 134 − (103 + 19) = **12** (ดูปกติ) · albumin เป็น unmeasured anion หลัก — albumin ลด 1 g/dL ทำให้ AG ลด ~2.5 · **Corrected AG = 12 + 2.5 × (4 − 2.0) = 17** → high AG metabolic acidosis (sepsis + ตับเสีย → lactate ↑ ทั้งจากการสร้างเพิ่มและกำจัดลด) · Winter's = 36.5 ± 2 → PCO₂ 38 เหมาะสม`,
  key: [
    `Corrected AG = measured AG + **2.5 × (4 − albumin g/dL)** หรือ + 0.25 × (40 − albumin g/L)`,
    `Hypoalbuminemia (cirrhosis, nephrotic, sepsis) "ซ่อน" high AG acidosis ได้`,
    `AG = Na⁺ − (Cl⁻ + HCO₃⁻) · ปกติ 12 ± 2`
  ],
  ref: `Slide 26 · Anion gap · เอกสารคำสอน หัวข้อ 3`
},
{
  id: 'L1-06', lec: 1, topic: 'ag', y: 3, at: 'D', calc: true,
  stem: `A 23-year-old woman with type 1 diabetes has had persistent vomiting for 3 days. Serum ketones are strongly positive and glucose is 480 mg/dL.`,
  labs: [`Na⁺ 140, Cl⁻ 90, HCO₃⁻ 14 mmol/L`, `ABG: pH 7.31, PCO₂ 29 mmHg`, `(Reference values: AG 12, HCO₃⁻ 24)`],
  q: `Which best describes her acid–base status?`,
  ok: { t: `High anion gap metabolic acidosis plus metabolic alkalosis`,
        n: `ถูก — ΔAG/ΔHCO₃⁻ = 24/10 = 2.4 (> 2) → HCO₃⁻ ลดน้อยกว่าที่ควร เพราะอาเจียนเติมด่าง` },
  no: [
    { t: `Pure high anion gap metabolic acidosis`,
      n: `ratio 2.4 ไม่ได้อยู่ในช่วง 1–2` },
    { t: `High anion gap plus normal anion gap metabolic acidosis`,
      n: `ต้องได้ ratio < 1` },
    { t: `High anion gap metabolic acidosis plus respiratory acidosis`,
      n: `Winter's = 1.5 × 14 + 8 = 29 ± 2 → PCO₂ 29 พอดี ไม่มี resp. disorder ร่วม` },
    { t: `High anion gap metabolic acidosis plus respiratory alkalosis`,
      n: `PCO₂ อยู่ในช่วงที่คาดเช่นกัน` }
  ],
  why: `AG = 140 − (90 + 14) = **36** → ΔAG = 36 − 12 = 24 · ΔHCO₃⁻ = 24 − 14 = 10 → **ΔAG/ΔHCO₃⁻ = 2.4 (> 2)** แปลว่า HCO₃⁻ ลดลง "น้อยกว่า" กรดที่เพิ่ม → มี **metabolic alkalosis** ซ้อน (อาเจียนเสีย HCl, Cl⁻ ต่ำ 90 สนับสนุน) · Winter's 29 ± 2 = PCO₂ จริง → ไม่มี resp. disorder`,
  key: [
    `ΔAG/ΔHCO₃⁻ **< 1**: HAGMA + NAGMA (หรือ chronic resp. alkalosis เดิม)`,
    `**1–2**: HAGMA เดี่ยว`,
    `**> 2**: HAGMA + metabolic alkalosis (หรือ chronic resp. acidosis เดิม)`,
    `Clue: DKA + vomiting / NG suction → ratio สูง`
  ],
  ref: `Slides 30–31 · ΔAG/ΔHCO₃⁻`
},
{
  id: 'L1-07', lec: 1, topic: 'ag', y: 3, at: 'B', calc: true,
  stem: `A 45-year-old man has had profuse watery diarrhea for 2 days and is now hypotensive; serum lactate is 5 mmol/L.`,
  labs: [`Na⁺ 135, Cl⁻ 110, HCO₃⁻ 8 mmol/L; albumin 4.0 g/dL`, `ABG: pH 7.22, PCO₂ 20 mmHg`],
  q: `Which best describes his acid–base status?`,
  ok: { t: `Mixed high anion gap and normal anion gap metabolic acidosis`,
        n: `ถูก — ΔAG/ΔHCO₃⁻ = 5/16 ≈ 0.3 (< 1) = lactic acidosis + diarrhea` },
  no: [
    { t: `Pure high anion gap metabolic acidosis from lactate`,
      n: `ratio 0.3 < 1 → ไม่ใช่ HAGMA เดี่ยว` },
    { t: `High anion gap metabolic acidosis with metabolic alkalosis`,
      n: `จะได้ ratio > 2` },
    { t: `Normal anion gap metabolic acidosis with respiratory acidosis`,
      n: `AG = 17 สูง และ PCO₂ 20 = ค่าที่คาดพอดี (1.5 × 8 + 8 = 20)` },
    { t: `Normal anion gap metabolic acidosis with respiratory alkalosis`,
      n: `PCO₂ ตรงตาม Winter's จึงไม่มี resp. alkalosis ร่วม และ AG สูง` }
  ],
  why: `AG = 135 − (110 + 8) = **17** → ΔAG = 5 · ΔHCO₃⁻ = 24 − 8 = 16 → **ratio ≈ 0.31 (< 1)** HCO₃⁻ ลดมากกว่าที่ anion เพิ่ม → มี **HCO₃⁻ loss แบบ hyperchloremic (diarrhea)** ร่วมกับ **lactic acidosis (shock)** · Winter's = 20 ± 2 → appropriate`,
  key: [
    `Diarrhea = NAGMA (เสีย HCO₃⁻ ทาง GI, Cl⁻ สูงแทน)`,
    `Diarrhea + shock → NAGMA + HAGMA → ratio < 1`,
    `Ratio เชื่อถือไม่ได้เมื่อ ΔHCO₃⁻ ใกล้ศูนย์ หรือ baseline AG/HCO₃⁻ ผิดปกติ`
  ],
  ref: `Slides 30–31 · ΔAG/ΔHCO₃⁻`
},
{
  id: 'L1-08', lec: 1, topic: 'uag', y: 3, at: 'E', calc: true,
  stem: `A 26-year-old fashion model complains of fatigue and muscle weakness. She denies vomiting or diarrhea and says she takes no medications. BP 100/60 mmHg. Urine glucose is negative; serum phosphate and uric acid are normal.`,
  labs: [`Serum: Na⁺ 136, K⁺ 2.8, Cl⁻ 115, HCO₃⁻ 14 mmol/L; pH 7.31, PCO₂ 29`, `Urine: pH 5.8, Na⁺ 35, K⁺ 25, Cl⁻ 95 mmol/L`],
  q: `What is the most likely diagnosis?`,
  ok: { t: `Surreptitious laxative abuse`,
        n: `ถูก — normal AG + hypoK + UAG ลบ (−35) = ไตขับ NH₄⁺ ได้ดี → เสีย HCO₃⁻ ทาง GI` },
  no: [
    { t: `Classic distal (type 1) RTA`,
      n: `dRTA ขับ NH₄⁺ ไม่ได้ → UAG ต้องเป็นบวก` },
    { t: `Proximal (type 2) RTA`,
      n: `pRTA ก็อาจมี UAG ลบได้ — แต่ไม่มีลักษณะ Fanconi (glucose/phosphate/uric ปกติ) หรือยา CA inhibitor และบริบทชี้ GI loss · จำ: UAG แยก diarrhea กับ pRTA โดยลำพังไม่ได้` },
    { t: `Type 4 RTA`,
      n: `type 4 ต้องมี hyperkalemia` },
    { t: `Gitelman syndrome`,
      n: `Gitelman = hypokalemic metabolic ALKALOSIS ไม่ใช่ acidosis` }
  ],
  why: `AG = 136 − (115 + 14) = **7** → normal AG (hyperchloremic) acidosis + hypokalemia · **UAG = (35 + 25) − 95 = −35** → ลบ แปลว่ามี NH₄⁺ (cation ที่ไม่ได้วัด) ถูกขับคู่ Cl⁻ มาก = ไตตอบสนองต่อกรดดี → สาเหตุนอกไต (GI HCO₃⁻ loss) · ปฏิเสธท้องเสีย + อาชีพที่กังวลน้ำหนัก → laxative abuse · urine pH 5.8 ไม่ได้ชี้ dRTA เพราะ diarrhea/hypokalemia ทำให้ NH₃ มาก buffer H⁺ ได้ urine pH จึงไม่ต่ำมาก`,
  key: [
    `UAG = (U-Na⁺ + U-K⁺) − U-Cl⁻ = surrogate ของ urine NH₄⁺`,
    `UAG **ลบ** (−20 ถึง −50) → NH₄⁺ ขับดี → GI loss · UAG **บวก** → renal (dRTA, type 4)`,
    `ข้อจำกัด: ketonuria, bicarbonaturia, hippurate (toluene)`
  ],
  ref: `Slides 28, 32 · Urine anion gap, Assessment of low HCO₃⁻`
},
{
  id: 'L1-09', lec: 1, topic: 'uag', y: 2, at: 'A', calc: true,
  stem: `A 19-year-old man who works in a paint shop admits to recreational glue sniffing. He presents with profound weakness.`,
  labs: [`Serum: Na⁺ 135, K⁺ 2.4, Cl⁻ 112, HCO₃⁻ 13 mmol/L; pH 7.28`, `Urine: Na⁺ 60, K⁺ 40, Cl⁻ 40 mmol/L; urine osmolal gap 230 mOsm/kg`],
  q: `Which best explains his POSITIVE urine anion gap?`,
  ok: { t: `NH₄⁺ is being excreted with hippurate, an unmeasured anion, rather than with chloride`,
        n: `ถูก — UOG 230 บอกว่าขับ NH₄⁺ สูงมาก (≈ 115 mmol/L) แต่จับคู่กับ hippurate แทน Cl⁻ จึงไม่สะท้อนใน UAG` },
  no: [
    { t: `A distal H⁺-secretory defect in α-intercalated cells with markedly reduced NH₄⁺ excretion`,
      n: `UOG 230 (> 100) = ขับ NH₄⁺ salts มาก ขัดกับ dRTA ที่ NH₄⁺ ต่ำ` },
    { t: `Massive bicarbonaturia from a proximal reabsorptive defect`,
      n: `ไม่มีหลักฐาน Fanconi และ bicarbonaturia ไม่อธิบาย UOG ที่สูงมาก` },
    { t: `Hyperkalemia suppressing proximal ammoniagenesis`,
      n: `ผู้ป่วย K⁺ 2.4 — hypokalemia กลับกระตุ้น ammoniagenesis` },
    { t: `Laboratory error, because the urine osmolal gap cannot exceed 100 mOsm/kg`,
      n: `UOG > 100 เกิดได้จริงเมื่อขับ NH₄⁺ salts เพิ่ม` }
  ],
  why: `UAG = (60 + 40) − 40 = **+60** ดูเหมือนไตขับ NH₄⁺ ไม่ได้ แต่ **UOG 230 → NH₄⁺ ≈ UOG/2 ≈ 115** สูงมาก · **Toluene → hippuric acid → H⁺ + hippurate⁻**: hippurate ถูกขับทางไตเร็ว (serum AG จึงอาจปกติ) และ NH₄⁺ ถูกขับคู่กับ hippurate แทน Cl⁻ → UAG บวกหลอก · hypoK เกิดจาก Na⁺-hippurate ไปถึง CD มาก (↑ flow) + volume depletion → ↑ aldosterone`,
  key: [
    `Toluene (glue sniffing): NAGMA + hypoK ที่ "เลียนแบบ" dRTA (อาจเป็น normal, high หรือ mixed AG)`,
    `UAG บวกหลอกเมื่อมี unmeasured anion ในปัสสาวะ (hippurate, ketoanion, HCO₃⁻)`,
    `UOG = measured − calculated urine osm · **NH₄⁺ ≈ UOG/2** · UOG > 100 = ขับ NH₄⁺ ดี`
  ],
  ref: `Slides 29, 41–42 · Urine osmolal gap, Toluene`
},
{
  id: 'L1-10', lec: 1, topic: 'rta', y: 3, at: 'C',
  stem: `A 40-year-old woman with 2 years of dry eyes and dry mouth presents with progressive flaccid weakness. Renal ultrasound shows bilateral medullary nephrocalcinosis.`,
  labs: [`Serum: Na⁺ 138, K⁺ 2.5, Cl⁻ 116, HCO₃⁻ 14 mmol/L; pH 7.29, PCO₂ 29`, `Urine: pH 6.8, UAG +18 mmol/L, glucose negative`],
  q: `What is the most likely diagnosis?`,
  ok: { t: `Classic (hypokalemic) distal type 1 RTA`,
        n: `ถูก — NAGMA + hypoK + urine pH > 5.5 ขณะ acidosis + UAG บวก + nephrocalcinosis ใน Sjögren` },
  no: [
    { t: `Proximal (type 2) RTA as part of Fanconi syndrome`,
      n: `ไม่มี glycosuria/phosphaturia และ pRTA ที่ HCO₃⁻ ต่ำขนาดนี้ควรทำ urine pH < 5.5 ได้ (ต่ำกว่า threshold)` },
    { t: `Type 4 RTA`,
      n: `type 4 → hyperkalemia และ urine pH < 5.5` },
    { t: `Gitelman syndrome`,
      n: `metabolic alkalosis + hypoMg + hypocalciuria` },
    { t: `Bartter syndrome`,
      n: `metabolic alkalosis — แม้มี hypercalciuria/nephrocalcinosis ได้ แต่ไม่ใช่ acidosis` }
  ],
  why: `AG = 138 − 130 = 8 → **normal AG acidosis + hypokalemia + urine pH 6.8** (> 5.5 ทั้งที่ systemic acidosis) + **UAG บวก** (NH₄⁺ ต่ำ) + **nephrocalcinosis** = **classic dRTA** · **Sjögren syndrome** เป็นสาเหตุ acquired ที่สำคัญ (ภูมิคุ้มกันทำลาย/ขาด H⁺-ATPase ใน α-intercalated cell) · hypoK เกิดจาก K⁺ ถูกขับแทน H⁺ + volume depletion → aldosterone`,
  key: [
    `Classic dRTA = NAGMA + **hypoK** + urine pH **> 5.5** + UAG บวก + nephrocalcinosis / CaP stone`,
    `สาเหตุ: **Sjögren**, autoimmune, amphotericin B, toluene, ifosfamide, lithium, obstruction, hypercalciuria`,
    `Inherited: AE1 (AD, ovalocytosis) · H⁺-ATPase B1 (AR, deafness) · H⁺/K⁺-ATPase (NE Thai, endemic)`
  ],
  ref: `Slides 36, 39, 41 · Distal (type 1) RTA`
},
{
  id: 'L1-11', lec: 1, topic: 'rta', y: 2, at: 'E',
  stem: `A 30-year-old man with untreated classic distal RTA has recurrent kidney stones.`,
  labs: [],
  q: `Which set of urinary findings best explains his stone risk?`,
  ok: { t: `Alkaline urine pH, hypocitraturia and hypercalciuria, favoring calcium phosphate stones`,
        n: `ถูก — 3 กลไกของ dRTA รวมกันเป็น CaP stone + nephrocalcinosis` },
  no: [
    { t: `Persistently acidic urine (pH < 5.0), favoring uric acid stones`,
      n: `uric acid stone สัมพันธ์กับ urine pH ต่ำ ตรงข้ามกับ dRTA` },
    { t: `Hypercitraturia with enteric hyperoxaluria, favoring calcium oxalate monohydrate stones in the papillae`,
      n: `acidosis ทำให้ citrate "ต่ำ" ไม่ใช่สูง` },
    { t: `Urease-producing infection, favoring struvite stones`,
      n: `เป็นนิ่วจากการติดเชื้อ ไม่ใช่กลไกหลักของ dRTA` },
    { t: `Proximal amino acid wasting, favoring cystine stones`,
      n: `cystinuria เป็นโรคพันธุกรรมของ proximal tubule ไม่เกี่ยวกับ dRTA` }
  ],
  why: `dRTA เพิ่มความเสี่ยงนิ่วผ่าน 3 กลไก: (1) **urine pH สูง** ทำให้ calcium phosphate ตกตะกอนง่าย (2) chronic acidosis → proximal tubule ดูดกลับ citrate มาก → **hypocitraturia** (citrate = ตัวยับยั้งนิ่ว) (3) H⁺ ถูก buffer ในกระดูก (CaCO₃, CaHPO₄) → ปล่อย Ca²⁺ → **hypercalciuria** + bone loss → ผลรวม = **CaP stone & medullary nephrocalcinosis**`,
  key: [
    `dRTA = **CaP stone** + nephrocalcinosis (alkaline urine + low citrate + high Ca)`,
    `Chronic acid load → bone buffering → ↑urine Ca, ↓citrate (slide 8)`,
    `DDx nephrocalcinosis: hyperPTH, dRTA, Bartter, vit D toxicity, oxalosis, papillary necrosis, medullary sponge kidney`
  ],
  ref: `Slides 8, 39 · Intracellular buffers, Nephrocalcinosis`
},
{
  id: 'L1-12', lec: 1, topic: 'rta', y: 3, at: 'B',
  stem: `A 68-year-old man presents with back pain and anemia. Serum protein electrophoresis shows an M-spike.`,
  labs: [`Serum: Na⁺ 139, K⁺ 3.2, Cl⁻ 113, HCO₃⁻ 16 mmol/L; glucose 95 mg/dL`, `Phosphate 1.8 mg/dL (low); uric acid 1.9 mg/dL (low)`, `Urine: glucose 2+, generalized aminoaciduria, pH 5.2`],
  q: `Which statement best explains his acid–base disorder and his urine pH?`,
  ok: { t: `Proximal RTA from light-chain Fanconi syndrome; below the lowered HCO₃⁻ threshold, distal acidification is intact`,
        n: `ถูก — threshold ลดลง: เมื่อ plasma HCO₃⁻ ต่ำกว่า threshold ใหม่ HCO₃⁻ ไม่รั่วแล้ว distal ปกติจึงทำ urine pH < 5.5 ได้` },
  no: [
    { t: `Classic distal RTA; a urine pH of 5.2 effectively rules out a proximal bicarbonate-reabsorption defect`,
      n: `urine pH < 5.5 "ไม่ได้ตัด" pRTA — ขึ้นกับ plasma HCO₃⁻ เทียบกับ threshold` },
    { t: `Type 4 RTA; light-chain deposition in the adrenals causes hypoaldosteronism and impaired NH₄⁺ excretion`,
      n: `type 4 = hyperkalemia แต่ผู้ป่วย K⁺ 3.2` },
    { t: `Osmotic diuresis from diabetic glycosuria causes urinary bicarbonate loss and a hyperchloremic acidosis`,
      n: `blood glucose 95 ปกติ → glycosuria เป็น renal glycosuria จาก proximal defect` },
    { t: `High anion gap acidosis from anionic paraproteins that titrate plasma bicarbonate and acidify the urine`,
      n: `AG = 139 − 129 = 10 ปกติ (IgG paraprotein เป็น cation ทำให้ AG "ต่ำ" ได้ด้วยซ้ำ)` }
  ],
  why: `NAGMA + hypoK + **renal glycosuria** (glucose เลือดปกติ) + **hypophosphatemia + hypouricemia + aminoaciduria** = **Fanconi syndrome → proximal (type 2) RTA** · multiple myeloma (light chain) เป็นสาเหตุ acquired ที่สำคัญในผู้ใหญ่ · pRTA: threshold การดูดกลับ HCO₃⁻ ลดลง (เช่น 24 → 18) — **bicarbonaturic phase**: plasma HCO₃⁻ > threshold → HCO₃⁻ รั่ว urine pH สูง · **steady state**: plasma HCO₃⁻ ต่ำกว่า threshold ใหม่ → ดูดกลับหมด → distal nephron ทำ urine pH < 5.5 ได้`,
  key: [
    `pRTA: urine pH < 5.5 ได้ที่ steady state → **ไม่ตัด pRTA**`,
    `Fanconi = glucose + amino acid + phosphate + uric acid (+ citrate) wasting`,
    `สาเหตุ pRTA: **MM**, ifosfamide, lead/heavy metal, CA inhibitor (acetazolamide, topiramate), NBCe1 (ocular), CA II (type 1 + 2, osteopetrosis, cerebral calcification)`
  ],
  ref: `Slides 33–35 · Proximal (type 2) RTA`
},
{
  id: 'L1-13', lec: 1, topic: 'rta', y: 2, at: 'D',
  stem: `A 35-year-old woman taking acetazolamide for idiopathic intracranial hypertension has a normal anion gap metabolic acidosis (HCO₃⁻ 17 mmol/L) with hypokalemia.`,
  labs: [],
  q: `Which result would best confirm a proximal (type 2) acidification defect?`,
  ok: { t: `FEHCO₃⁻ > 15% when plasma HCO₃⁻ is raised toward normal by bicarbonate loading`,
        n: `ถูก — หัวใจของ pRTA คือ HCO₃⁻ wasting ซึ่งเห็นชัดเมื่อ plasma HCO₃⁻ ถูกยกขึ้นเกิน threshold` },
  no: [
    { t: `Urine pH < 5.5 after an oral ammonium chloride acid load`,
      n: `พบได้ทั้งคนปกติและ pRTA (distal ทำงานปกติ) จึงไม่ยืนยัน · NH₄Cl loading ใช้ตรวจ incomplete dRTA` },
    { t: `Urine–blood PCO₂ gradient < 30 mmHg when the urine is made alkaline by bicarbonate loading`,
      n: `บ่ง distal H⁺ secretory defect (classic / voltage dRTA)` },
    { t: `A strongly negative urine anion gap at steady state`,
      n: `พบได้ทั้ง diarrhea และ pRTA จึงไม่จำเพาะ` },
    { t: `Urine osmolal gap > 100 mOsm/kg`,
      n: `บอกว่า NH₄⁺ excretion ดี แต่ไม่ได้ยืนยัน HCO₃⁻ wasting` }
  ],
  why: `**FEHCO₃⁻ = (U-HCO₃⁻ × P-Cr) / (P-HCO₃⁻ × U-Cr) × 100** · ทำ **bicarbonate loading** ให้ plasma HCO₃⁻ เข้าใกล้ปกติ (สูงกว่า threshold) → **FEHCO₃⁻ > 15%** สนับสนุน pRTA · ถ้าตรวจขณะ plasma HCO₃⁻ ยังต่ำกว่า threshold จะไม่เห็น wasting · acetazolamide = carbonic anhydrase inhibitor → ลด proximal HCO₃⁻ reabsorption`,
  key: [
    `Confirm pRTA: **FEHCO₃⁻ > 15%** ระหว่าง HCO₃⁻ loading`,
    `Confirm secretory dRTA: **U–B PCO₂ < 30** · NH₄Cl loading → incomplete dRTA`,
    `ให้ HCO₃⁻ ใน pRTA → K⁺ loss มากขึ้น ต้องติดตาม K⁺`
  ],
  ref: `Slides 35, 41 · Proximal RTA, Investigation of RTA`
},
{
  id: 'L1-14', lec: 1, topic: 'rta', y: 3, at: 'A',
  stem: `A 66-year-old man with 15 years of type 2 diabetes and CKD (eGFR 38 mL/min/1.73 m²) takes enalapril and frequently uses ibuprofen for knee pain.`,
  labs: [`Na⁺ 137, K⁺ 6.2, Cl⁻ 112, HCO₃⁻ 17 mmol/L; urine pH 5.1`, `Plasma renin and aldosterone: both low`],
  q: `Which mechanism best explains his acidosis despite a urine pH of 5.1?`,
  ok: { t: `Hyperkalemia and aldosterone deficiency reduce ammoniagenesis and NH₄⁺ excretion`,
        n: `ถูก — H⁺ pump ยังทำงาน (urine pH ต่ำได้) แต่ "ปริมาณ" NH₄⁺ ที่ขับไม่พอ` },
  no: [
    { t: `Failure of the H⁺-ATPase in α-intercalated cells, preventing acidification of the urine below pH 5.5`,
      n: `ถ้า H⁺ pump เสีย urine pH จะ > 5.5 แต่เคสนี้ 5.1` },
    { t: `Proximal bicarbonate wasting with FEHCO₃⁻ > 15%`,
      n: `pRTA มัก hypokalemia ไม่ใช่ hyperkalemia` },
    { t: `Back-leak of secreted H⁺ across a damaged collecting duct`,
      n: `back-leak (amphotericin B) → hypokalemia และ urine pH > 5.5` },
    { t: `Gastrointestinal bicarbonate loss due to NSAID gastropathy`,
      n: `ไม่มีท้องเสีย และ GI loss ให้ hypokalemia ไม่ใช่ hyperK` }
  ],
  why: `**Hyperkalemic NAGMA** (AG = 137 − 129 = 8) ใน DM + CKD + NSAID + ACEI = **type 4 RTA (hyporeninemic hypoaldosteronism)** · กลไก: (1) aldosterone ต่ำ → H⁺/K⁺ secretion ใน CD ลด (2) **hyperkalemia ยับยั้ง ammoniagenesis** ที่ proximal tubule และแย่งตำแหน่ง NH₄⁺ ที่ NKCC2 ใน TAL → NH₄⁺ excretion ต่ำ · H⁺ pump ยังทำงาน → **urine pH < 5.5 ได้** จึงห้ามตัด type 4 จาก urine pH ต่ำ`,
  key: [
    `Type 4 RTA = **hyperK + NAGMA + urine pH < 5.5** (มักมี CKD เล็กน้อย-ปานกลาง)`,
    `Low renin–low aldo: **DM, NSAIDs**, CNI (CsA, TAC), β-blocker`,
    `High renin–low aldo: adrenal destruction, **ACEI/ARB, heparin**, ketoconazole`,
    `Aldosterone resistance: MR defect, drugs, chronic TI disease`
  ],
  ref: `Slides 40–41 · Type 4 RTA`
},
{
  id: 'L1-15', lec: 1, topic: 'rta', y: 2, at: 'C',
  stem: `A 45-year-old man receives amphotericin B for cryptococcal meningitis. After 10 days he develops polyuria and weakness.`,
  labs: [`Serum: K⁺ 2.7 mmol/L; normal anion gap metabolic acidosis (HCO₃⁻ 16)`, `Urine pH 6.6; during bicarbonate loading, urine–blood PCO₂ gradient = 40 mmHg`],
  q: `Which mechanism best explains his acidification defect?`,
  ok: { t: `Back-leak of secreted H⁺ due to increased collecting-duct membrane permeability`,
        n: `ถูก — H⁺ ยังหลั่งได้ (U–B PCO₂ > 30) แต่รั่วกลับ จึงทำ urine pH ต่ำไม่ได้` },
  no: [
    { t: `Classic secretory distal RTA due to H⁺-ATPase failure`,
      n: `classic dRTA: U–B PCO₂ < 30 เพราะ H⁺ ไม่ถูกหลั่ง` },
    { t: `Voltage-dependent distal RTA due to impaired ENaC sodium reabsorption in the collecting duct`,
      n: `voltage dRTA → hyperkalemia และ U–B PCO₂ < 30` },
    { t: `Type 4 RTA from aldosterone deficiency`,
      n: `type 4 → hyperK + urine pH < 5.5` },
    { t: `Proximal RTA from carbonic anhydrase inhibition`,
      n: `amphotericin ไม่ได้ยับยั้ง CA และ pRTA ไม่อธิบาย polyuria/concentrating defect` }
  ],
  why: `**Amphotericin B สร้างรูใน membrane ของ collecting duct** → H⁺ ที่หลั่งได้ตามปกติ "รั่วกลับ" (back-leak) → urine pH ลดไม่ได้ · ขณะ bicarbonate loading H⁺ ยังหลั่งได้ → ทำปฏิกิริยากับ HCO₃⁻ ใน lumen เกิด CO₂ → **U–B PCO₂ > 30 (ปกติ)** ซึ่งแยกจาก classic dRTA (< 30) · ร่วมกับ K⁺ รั่วออก (**hypokalemia**) และ **concentrating defect (polyuria)**`,
  key: [
    `Amphotericin B triad: **hypokalemia + back-leak dRTA + concentrating defect**`,
    `U–B PCO₂ (HCO₃⁻ loading): **< 30** = H⁺ secretion defect (classic, voltage) · **> 30** = back-leak / type 4`,
    `ท่องตาราง Investigation of RTA (slide 41) ให้ขึ้นใจ`
  ],
  ref: `Slides 37, 41 · Back-leak dRTA, Investigation of RTA`
},
{
  id: 'L1-16', lec: 1, topic: 'rta', y: 2, at: 'E',
  stem: `A 72-year-old man has long-standing bladder outlet obstruction with bilateral hydronephrosis.`,
  labs: [`Na⁺ 138, K⁺ 6.0, Cl⁻ 113, HCO₃⁻ 16 mmol/L`, `Urine pH 6.5 despite systemic acidosis`, `Urine–blood PCO₂ gradient 10 mmHg after bicarbonate loading`],
  q: `What is the most likely diagnosis?`,
  ok: { t: `Voltage-dependent (hyperkalemic) distal RTA`,
        n: `ถูก — hyperK + urine pH > 5.5 + U–B PCO₂ < 30 ในบริบท urinary obstruction` },
  no: [
    { t: `Type 4 RTA from hyporeninemic hypoaldosteronism`,
      n: `type 4 ยัง acidify urine ได้ (pH < 5.5) และ U–B PCO₂ > 30` },
    { t: `Classic hypokalemic distal RTA`,
      n: `classic dRTA มี hypokalemia` },
    { t: `Back-leak distal RTA`,
      n: `back-leak: hypoK และ U–B PCO₂ > 30` },
    { t: `Proximal (type 2) RTA`,
      n: `pRTA: hypoK และ urine pH < 5.5 ที่ steady state` }
  ],
  why: `**Hyperkalemic NAGMA** (AG = 138 − 129 = 9) มี 2 กลุ่มที่ต้องแยก: **type 4 RTA** กับ **voltage-dependent dRTA** · ใน voltage dRTA (เช่น urinary obstruction, sickle cell, pseudohypoaldosteronism) การดูดกลับ Na⁺ ผ่าน ENaC ลด → **lumen-negative potential ลด** → หลั่งทั้ง H⁺ และ K⁺ ไม่ได้ → **urine pH > 5.5 + U–B PCO₂ < 30 + hyperK** · ส่วน type 4: urine pH < 5.5`,
  key: [
    `HyperK + NAGMA: urine pH **> 5.5 → voltage dRTA** · urine pH **< 5.5 → type 4**`,
    `Obstructive uropathy = สาเหตุสำคัญของ hyperkalemic dRTA`,
    `Lumen-negative charge (จาก ENaC) ช่วยการหลั่ง H⁺/K⁺ และกัน H⁺ back-leak`
  ],
  ref: `Slides 36, 41 · Distal RTA, Investigation of RTA`
},
{
  id: 'L1-17', lec: 1, topic: 'hagma', y: 3, at: 'B', calc: true,
  stem: `A 38-year-old man is found confused next to a container of automobile antifreeze. His serum creatinine is rising.`,
  labs: [`Na⁺ 140, Cl⁻ 100, HCO₃⁻ 8 mmol/L; glucose 90 mg/dL; BUN 14 mg/dL`, `Measured plasma osmolality 330 mOsm/kg`, `Urine microscopy: envelope-shaped crystals`],
  q: `Which choice is correct?`,
  ok: { t: `Osmolal gap ≈ 40 mOsm/kg; ethylene glycol poisoning with calcium oxalate crystalluria`,
        n: `ถูก — calc Posm = 290, OG = 40 (> 25) + antifreeze + Ca-oxalate crystal + AKI` },
  no: [
    { t: `Osmolal gap ≈ 10 mOsm/kg; salicylate poisoning`,
      n: `คำนวณ OG ผิด และ salicylate ไม่ทำให้ OG สูงหรือมี oxalate crystal` },
    { t: `Osmolal gap ≈ 40 mOsm/kg; methanol poisoning with formate-induced optic nerve and retinal toxicity`,
      n: `methanol → formate → พิษต่อตา/ประสาท ไม่มี oxalate crystal · ประวัติ antifreeze + crystal ชี้ ethylene glycol` },
    { t: `Osmolal gap ≈ 40 mOsm/kg; isopropanol poisoning causing high anion gap acidosis`,
      n: `isopropanol → acetone: ketosis + OG สูง แต่โดยทั่วไป "ไม่มี" high AG acidosis` },
    { t: `Osmolal gap ≈ 10 mOsm/kg; pyroglutamic acidosis`,
      n: `pyroglutamic: OG ปกติ แต่ที่นี่ OG = 40 และไม่มีประวัติ paracetamol` }
  ],
  why: `AG = 140 − (100 + 8) = **32** (high) · **Calc Posm = 2 × 140 + 90/18 + 14/2.8 = 280 + 5 + 5 = 290** → **OG = 330 − 290 = 40** (> 25 → สงสัย toxic alcohol) · **Ethylene glycol (antifreeze)** → glycolate (acidosis) + oxalate → **calcium oxalate crystals** ตกในท่อไต → AKI`,
  key: [
    `Calc Posm = **2Na⁺ + glucose/18 + BUN/2.8** · OG ปกติ < 10 · **> 25 → toxic alcohol**`,
    `Ethylene glycol = antifreeze + Ca-oxalate crystal + AKI · Methanol = retinal/visual toxicity`,
    `Isopropanol = ketonuria + OG สูง แต่ acid–base ปกติ · OG ปกติไม่ตัด toxic alcohol ระยะท้าย (ถูก metabolize แล้ว)`
  ],
  ref: `Slides 47–48 · Plasma osmolal gap, Toxic alcohol`
},
{
  id: 'L1-18', lec: 1, topic: 'hagma', y: 3, at: 'D', calc: true,
  stem: `A 35-year-old woman presents with tinnitus, nausea and rapid deep breathing 6 hours after deliberately ingesting a large number of aspirin tablets.`,
  labs: [`ABG: pH 7.45, PCO₂ 22 mmHg, HCO₃⁻ 15 mmol/L`, `Na⁺ 140, Cl⁻ 102 mmol/L`],
  q: `Which is the correct acid–base diagnosis?`,
  ok: { t: `High anion gap metabolic acidosis plus primary respiratory alkalosis`,
        n: `ถูก — AG 23 + PCO₂ 22 ต่ำกว่าที่คาด (28.5–32.5) = mixed disorder แม้ pH ปกติ` },
  no: [
    { t: `Primary respiratory alkalosis with appropriate metabolic compensation`,
      n: `AG = 23 สูง แปลว่ามี HAGMA แน่นอน การชดเชย resp. alkalosis ไม่ทำให้ AG สูง` },
    { t: `High anion gap metabolic acidosis with appropriate respiratory compensation`,
      n: `expected PCO₂ = 28.5–32.5 แต่จริง 22 ต่ำกว่า` },
    { t: `Normal anion gap metabolic acidosis with respiratory alkalosis`,
      n: `AG 23 = high` },
    { t: `Metabolic alkalosis with respiratory acidosis`,
      n: `HCO₃⁻ ต่ำและ PCO₂ ต่ำ ตรงข้ามทั้งคู่` }
  ],
  why: `AG = 140 − (102 + 15) = **23** → HAGMA · Winter's = 1.5 × 15 + 8 = **30.5 ± 2** → PCO₂ 22 ต่ำกว่าที่คาดมาก → **primary respiratory alkalosis ร่วม** · pH 7.45 ดู "ปกติ" แต่เป็น mixed disorder · **Salicylate**: (1) กระตุ้น respiratory center โดยตรง → resp. alkalosis (2) uncouple oxidative phosphorylation → lactic + salicylic + ketoacids สะสม → HAGMA`,
  key: [
    `Salicylate = **resp. alkalosis + HAGMA** (+ tinnitus)`,
    `pH ปกติไม่ตัด mixed disorder — คำนวณ Winter's เสมอ`,
    `HAGMA causes: lactic, keto, intoxication (salicylate, EG, methanol, pyroglutamic), uremia`
  ],
  ref: `Slides 43, 49 · HAGMA, Salicylate`
},
{
  id: 'L1-19', lec: 1, topic: 'hagma', y: 2, at: 'A',
  stem: `A 78-year-old malnourished woman has been hospitalized for 3 weeks with an infected hip prosthesis, treated with flucloxacillin and paracetamol 1 g every 6 hours. She becomes drowsy and tachypneic. She has no history of bowel surgery or toxic ingestion.`,
  labs: [`Na⁺ 138, Cl⁻ 104, HCO₃⁻ 12 mmol/L (AG 22)`, `Lactate 1.2 mmol/L; serum β-hydroxybutyrate negative; glucose 100 mg/dL`, `Creatinine 1.3 mg/dL; plasma osmolal gap 6 mOsm/kg`],
  q: `What is the most likely cause of her acidosis?`,
  ok: { t: `Pyroglutamic (5-oxoproline) acidosis`,
        n: `ถูก — HAGMA ที่ lactate, ketone, uremia, toxic alcohol อธิบายไม่ได้ + paracetamol + ขาดสารอาหาร/sepsis` },
  no: [
    { t: `D-lactic acidosis`,
      n: `ต้องมี short bowel/small bowel resection ที่ carbohydrate ถึง colon แล้ว bacteria สร้าง D-lactate (lab ทั่วไปวัดแค่ L-lactate) — เคสนี้ไม่มีประวัติลำไส้` },
    { t: `Methanol poisoning`,
      n: `OG ปกติ (6) และไม่มีประวัติดื่ม` },
    { t: `Starvation ketoacidosis`,
      n: `β-OHB ลบ และ starvation ketosis มักไม่รุนแรง (HCO₃⁻ ไม่ค่อยต่ำกว่า 18)` },
    { t: `Type A lactic acidosis from tissue hypoperfusion`,
      n: `lactate ปกติ 1.2` }
  ],
  why: `HAGMA ที่อธิบายด้วย lactate, ketone, uremia (Cr 1.3 ไม่พอทำ AG 22) และ toxic alcohol (OG ปกติ) ไม่ได้ → **ทบทวนยา** · paracetamol ใช้ glutathione → glutathione ต่ำ (ร่วมกับ **malnutrition, sepsis, CKD**) → γ-glutamyl cycle เสีย → สะสม **5-oxoproline (pyroglutamic acid)** → **wide AG, normal OG** · ยืนยันด้วย urine organic acids · รักษา: หยุดยา แก้ปัจจัยร่วม ± N-acetylcysteine`,
  key: [
    `Pyroglutamic acidosis: **paracetamol + malnutrition/sepsis/CKD** → HAGMA, OG ปกติ`,
    `D-lactic: short bowel + neuro symptoms (confusion, ataxia, slurred speech) — routine lactate ไม่เห็น`,
    `Lactic type A = hypoxia/hypoperfusion · type B = B1 deficiency, metformin, liver disease, malignancy, NRTI`
  ],
  ref: `Slides 43–45, 50 · HAGMA, Lactic & D-lactic, Pyroglutamic acidosis`
},
{
  id: 'L1-20', lec: 1, topic: 'hagma', y: 3, at: 'C',
  stem: `A 48-year-old man with chronic heavy alcohol use presents with 2 days of vomiting and abdominal pain after a binge; he has not eaten for 3 days.`,
  labs: [`Glucose 110 mg/dL; Na⁺ 136, Cl⁻ 96, HCO₃⁻ 14 mmol/L`, `Lactate 2.0 mmol/L; plasma osmolal gap 8 mOsm/kg`, `Urine ketones (nitroprusside): trace`],
  q: `Which test is most useful to confirm the cause of his acidosis?`,
  ok: { t: `Serum β-hydroxybutyrate`,
        n: `ถูก — ใน AKA ketone ส่วนใหญ่อยู่ในรูป β-OHB ซึ่ง nitroprusside ตรวจไม่เห็น` },
  no: [
    { t: `Repeat urine nitroprusside ketone test in 6 hours`,
      n: `nitroprusside ตรวจเฉพาะ acetoacetate (± acetone) ไม่เห็น β-OHB ซึ่งเป็นตัวหลักใน AKA` },
    { t: `Serum salicylate level`,
      n: `ไม่มีประวัติ/อาการ salicylate (tinnitus, resp. alkalosis)` },
    { t: `Urine anion gap`,
      n: `UAG ใช้ใน normal AG acidosis แต่ AG = 26` },
    { t: `D-lactate assay`,
      n: `ไม่มี short bowel` }
  ],
  why: `AG = 136 − (96 + 14) = **26** → HAGMA ที่ lactate และ OG อธิบายไม่ได้ · **Alcoholic ketoacidosis**: alcohol + starvation → insulin ต่ำ/glucagon สูง → ketogenesis · การ metabolize ethanol ทำให้ **NADH/NAD⁺ สูง** → ketone ถูก shift เป็น **β-OHB >> acetoacetate** → urine nitroprusside "trace/ลบ" หลอก → ตรวจ **serum β-OHB** ตรงกว่า`,
  key: [
    `Urine nitroprusside วัดได้เฉพาะ **acetoacetate** — ไม่เห็น β-OHB`,
    `AKA: β-OHB >> AcAc (NADH/NAD⁺ สูง) · glucose ปกติ/ต่ำ`,
    `DKA (consensus 2024): DM หรือ glucose ≥ 200 + β-OHB ≥ 3 (หรือ urine ketone ≥ 2+) + pH < 7.3 และ/หรือ HCO₃⁻ < 18 — glucose > 250 ไม่จำเป็น (euglycemic DKA)`
  ],
  ref: `Slide 46 · Ketoacidosis`
},
{
  id: 'L1-21', lec: 1, topic: 'alk', y: 3, at: 'E',
  stem: `A 22-year-old female ballet dancer with a low BMI has fatigue and palpitations. She denies vomiting and drug use. BP 95/60 mmHg.`,
  labs: [`Serum: Na⁺ 136, K⁺ 2.6, Cl⁻ 88, HCO₃⁻ 34 mmol/L`, `Urine: Na⁺ 45, K⁺ 40, Cl⁻ < 10 mmol/L, pH 7.5`],
  q: `What is the most likely diagnosis?`,
  ok: { t: `Surreptitious vomiting`,
        n: `ถูก — hypoK met. alkalosis + BP ต่ำ + urine Cl⁻ < 20 = chloride-responsive · urine Na⁺ สูงหลอกเพราะ bicarbonaturia` },
  no: [
    { t: `Current loop diuretic abuse`,
      n: `ขณะยาออกฤทธิ์ urine Cl⁻ จะสูง (> 20)` },
    { t: `Gitelman syndrome`,
      n: `Gitelman = chloride-unresponsive: urine Cl⁻ สูง` },
    { t: `Primary aldosteronism`,
      n: `ต้องมี hypertension และ urine Cl⁻ สูง` },
    { t: `Bartter syndrome`,
      n: `urine Cl⁻ สูงจาก salt wasting ที่ TAL` }
  ],
  why: `Hypokalemic metabolic alkalosis + BP ต่ำ + **urine Cl⁻ < 20** → **chloride-responsive alkalosis** · ข้อสังเกต: urine Na⁺ 45 "หลอก" ว่าไม่ขาด volume เพราะช่วง bicarbonaturia (urine pH 7.5) HCO₃⁻ ดึง Na⁺ ออกไปด้วย → ต้องใช้ **urine Cl⁻** · Vomiting: เสีย HCl = **generation** · volume + Cl⁻ depletion + secondary aldosterone = **maintenance** · hypoK เกิดทาง **ไต** เป็นหลัก (Na⁺-HCO₃⁻ เป็น non-reabsorbable anion ไปถึง CD + aldosterone → K⁺ secretion)`,
  key: [
    `Urine Cl⁻ **< 20** → Cl-responsive: vomiting, NG suction, remote diuretic, post-hypercapnia, villous adenoma, congenital chloridorrhea`,
    `Urine Cl⁻ **> 20** + BP ต่ำ/ปกติ → active diuretic, Bartter, Gitelman · + BP สูง → ดู renin/aldosterone`,
    `Generation vs Maintenance (volume ↓, Cl⁻ ↓, K⁺ ↓, GFR ↓)`,
    `อาเจียน → hypokalemia จาก **renal K⁺ loss**`
  ],
  ref: `Slides 52–54 · Metabolic alkalosis, Surreptitious vomiting`
},
{
  id: 'L1-22', lec: 1, topic: 'alk', y: 3, at: 'B',
  stem: `A 24-year-old woman has recurrent muscle cramps and carpopedal spasm. BP 100/65 mmHg. A urine diuretic screen is negative.`,
  labs: [`Serum: K⁺ 2.9, HCO₃⁻ 30 mmol/L, Mg²⁺ 1.0 mg/dL (low)`, `Urine: Cl⁻ 70 mmol/L; calcium/creatinine 0.03 mg/mg`],
  q: `Which defect is most likely?`,
  ok: { t: `Loss of function of the thiazide-sensitive NCC in the distal convoluted tubule`,
        n: `ถูก — Gitelman (SLC12A3): hypoK alkalosis + hypoMg ชัด + hypocalciuria` },
  no: [
    { t: `Loss of function of the furosemide-sensitive NKCC2 cotransporter in the thick ascending limb`,
      n: `Bartter: hypercalciuria (Ca/Cr > 0.07 mg/mg), hypoMg เล็กน้อย, มักเริ่มในวัยเด็ก` },
    { t: `Gain of function of ENaC in the collecting duct`,
      n: `ทำให้ hypertension ไม่ใช่ BP ต่ำ` },
    { t: `Deficiency of 11β-hydroxysteroid dehydrogenase type 2`,
      n: `AME → hypertension` },
    { t: `Gastric HCl loss from surreptitious vomiting`,
      n: `urine Cl⁻ จะต่ำ (< 20)` }
  ],
  why: `Hypokalemic met. alkalosis + BP ปกติ/ต่ำ + **urine Cl⁻ สูง** (salt wasting) + **hypomagnesemia ชัด** + **hypocalciuria** (Ca/Cr < 0.07 mg/mg หรือ < 0.2 mmol/mmol) = **Gitelman syndrome** (biallelic SLC12A3 → NCC ใน DCT) เลียนแบบการกิน thiazide · **Bartter** (TAL: NKCC2, ROMK, ClC-Kb, barttin) เลียนแบบ loop diuretic → hypercalciuria`,
  key: [
    `**Gitelman** = thiazide-like: hypoK alkalosis + **hypoMg (severe)** + **HYPOcalciuria** · วัยรุ่น–ผู้ใหญ่`,
    `**Bartter** = loop-like: hypoK alkalosis + **HYPERcalciuria** ± nephrocalcinosis · barttin → SNHL`,
    `ต้องแยก diuretic/vomiting ก่อน · รักษา: salt, Mg²⁺, K⁺ replacement`
  ],
  ref: `Slides 55–56 · Bartter's & Gitelman's syndrome`
},
{
  id: 'L1-23', lec: 1, topic: 'alk', y: 2, at: 'D',
  stem: `A 50-year-old man has new-onset hypertension (170/100 mmHg). He drinks several cups of a licorice-containing herbal tea every day.`,
  labs: [`K⁺ 2.8, HCO₃⁻ 32 mmol/L; urine K⁺ 50 mmol/day`, `Plasma renin activity: low; plasma aldosterone: low`],
  q: `Which mechanism best explains his findings?`,
  ok: { t: `Inhibition of 11β-HSD2, allowing cortisol to activate the mineralocorticoid receptor`,
        n: `ถูก — apparent mineralocorticoid excess: renin ↓ + aldosterone ↓ แต่ MR ถูกกระตุ้นโดย cortisol` },
  no: [
    { t: `Autonomous aldosterone secretion from an adrenal adenoma`,
      n: `primary aldosteronism: aldosterone "สูง" renin ต่ำ` },
    { t: `ACTH-dependent aldosterone overproduction driven by a chimeric CYP11B1/CYP11B2 fusion gene`,
      n: `GRA: aldosterone "สูง"` },
    { t: `Renin-secreting tumor or renal artery stenosis`,
      n: `renin "สูง"` },
    { t: `Loss of function of the NCC in the distal convoluted tubule`,
      n: `Gitelman: BP ปกติ/ต่ำ, renin & aldosterone สูง` }
  ],
  why: `HT + hypoK met. alkalosis + renal K⁺ loss + **renin ต่ำ + aldosterone ต่ำ** = mineralocorticoid effect ที่ "ไม่ได้มาจาก aldosterone" · ปกติ **11β-HSD2** ใน principal cell เปลี่ยน cortisol → cortisone (ไม่จับ MR) · **licorice (glycyrrhetinic acid)** ยับยั้งเอนไซม์ → cortisol ซึ่งมีมากกว่า aldosterone หลายร้อยเท่าจับ MR → ENaC ↑, K⁺/H⁺ secretion ↑ = **AME** · urine cortisol/cortisone ratio สูง · รักษา: หยุดชะเอม + amiloride/triamterene/spironolactone`,
  key: [
    `HT + hypoK alkalosis → แยกด้วย **renin / aldosterone**`,
    `Renin ↓ Aldo ↑ → primary aldosteronism (adenoma, bilateral hyperplasia), GRA`,
    `Renin ↓ Aldo ↓ → **AME** (licorice, HSD11B2 defect)`,
    `Renin ↑ Aldo ↑ → renovascular HT, JGA (renin) tumor, malignant HT`
  ],
  ref: `Slides 53, 57–59 · Approach to met. alkalosis, AME`
},
{
  id: 'L1-24', lec: 1, topic: 'alk', y: 2, at: 'A',
  stem: `A 19-year-old man has resistant hypertension and hypokalemia. His father had hypertension from age 20 and died of a hemorrhagic stroke at 42. Plasma aldosterone is high with suppressed renin; adrenal CT is normal.`,
  labs: [],
  q: `What is the most likely diagnosis and the appropriate targeted therapy?`,
  ok: { t: `Glucocorticoid-remediable aldosteronism; low-dose glucocorticoid`,
        n: `ถูก — อายุน้อย + ครอบครัว HT + early CVA + aldo ↑ renin ↓ + CT ปกติ` },
  no: [
    { t: `Aldosterone-producing adenoma; unilateral adrenalectomy`,
      n: `CT ปกติ อายุน้อย และประวัติครอบครัวชัด ชี้ familial form` },
    { t: `Apparent mineralocorticoid excess; stop licorice and give amiloride`,
      n: `AME aldosterone "ต่ำ"` },
    { t: `Bartter syndrome; NSAIDs plus potassium and magnesium supplements`,
      n: `Bartter ไม่มี hypertension` },
    { t: `Renovascular hypertension from renal artery stenosis; ACE inhibitor`,
      n: `renin "สูง"` }
  ],
  why: `**GRA (FH-I)**: chimeric **CYP11B1/CYP11B2** gene → aldosterone synthase อยู่ใต้การควบคุมของ **ACTH** → aldosterone สูงต่อเนื่อง · ลักษณะ: **resistant HT ในเด็ก/ผู้ใหญ่ตอนต้น, ประวัติครอบครัว HT, early CVA**, aldosterone ถูกกดได้ด้วย dexamethasone · ยืนยันด้วย **genetic testing** (ไม่ใช้ dexamethasone response อย่างเดียว) · รักษา: **low-dose glucocorticoid** กด ACTH ± MR antagonist`,
  key: [
    `GRA = **young + family Hx HT + CVA + suppressible with dexamethasone**`,
    `รักษา glucocorticoid ขนาดต่ำ ± spironolactone`,
    `คัดกรอง primary aldosteronism (2016): resistant HT, HT + hypoK, HT + adrenal incidentaloma, HT + OSA · (2025: พิจารณาคัดกรองผู้ป่วย HT ด้วย aldosterone + renin/ARR)`
  ],
  ref: `Slides 57–58 · Primary aldosteronism, GRA`
},

/* ───────────────────────── LEC 2 · Approach to glomerular diseases ───────────────────────── */
{
  id: 'L2-01', lec: 2, topic: 'gfb', y: 2, at: 'C',
  stem: `A 2-week-old boy, born at 35 weeks with a large placenta to consanguineous parents, develops massive generalized edema.`,
  labs: [`Urine protein 4+; serum albumin 0.9 g/dL; urine sediment bland`],
  q: `A pathogenic variant in which gene is most likely?`,
  ok: { t: `NPHS1, encoding nephrin of the slit diaphragm`,
        n: `ถูก — congenital nephrotic syndrome (Finnish type, AR, รกใหญ่) = nephrin` },
  no: [
    { t: `NPHS2, encoding podocin`,
      n: `podocin → steroid-resistant nephrotic syndrome ในเด็กโต มากกว่า congenital NS` },
    { t: `COL4A5, encoding the α5 chain of type IV collagen`,
      n: `Alport: hematuria เป็นหลัก ไม่ใช่ congenital NS` },
    { t: `WT1, a podocyte transcription factor`,
      n: `Denys–Drash: NS + ambiguous genitalia + Wilms tumor` },
    { t: `LMX1B, a LIM-homeobox transcription factor`,
      n: `nail–patella syndrome: เล็บ/กระดูกสะบ้าผิดปกติ` }
  ],
  why: `**Congenital nephrotic syndrome** (ภายใน 3 เดือนแรก, รกใหญ่, Finnish type, AR) เกิดจาก **NPHS1 → nephrin** ซึ่งเป็น Ig-like protein ที่สร้าง **slit diaphragm** ระหว่าง podocyte foot processes · ไม่มี nephrin = ตะแกรงกรองเสียตั้งแต่เกิด → proteinuria รุนแรง`,
  key: [
    `**NPHS1/nephrin** → congenital NS · **NPHS2/podocin** → steroid-resistant NS`,
    `ACTN4 (α-actinin-4), TRPC6, CD2AP → genetic FSGS · INF2 → FSGS + Charcot–Marie–Tooth`,
    `WT1 → Denys–Drash · LMX1B → nail–patella · LAMB2 → Pierson`,
    `GFB 3 ชั้น: fenestrated endothelium + glycocalyx / GBM (collagen IV α3α4α5 + laminin-521) / podocyte + slit diaphragm`
  ],
  ref: `Slides 6–8 · Glomerular filtration barriers, genetic podocytopathy`
},
{
  id: 'L2-02', lec: 2, topic: 'gfb', y: 3, at: 'E',
  stem: `A 20-year-old man has had persistent microscopic hematuria since childhood and now has proteinuria of 1.2 g/day. He wears hearing aids, and slit-lamp examination shows anterior lenticonus. His maternal uncle started dialysis at age 30; his mother has isolated microscopic hematuria.`,
  labs: [],
  q: `Which is the most likely underlying defect?`,
  ok: { t: `X-linked COL4A5 variant affecting the α5 chain of type IV collagen in the GBM`,
        n: `ถูก — glomerular hematuria + SNHL + lenticonus + ชายป่วยรุนแรงทางฝั่งแม่ = X-linked Alport` },
  no: [
    { t: `Heterozygous NPHS2 variant affecting podocin`,
      n: `podocin → SRNS ไม่มี SNHL/lenticonus` },
    { t: `Heterozygous PKD1 variant causing autosomal dominant polycystic kidney disease and hematuria`,
      n: `ADPKD: ถุงน้ำในไต ไม่มีอาการหู/ตา` },
    { t: `LAMB2 variant causing Pierson syndrome`,
      n: `Pierson: congenital NS + microcoria` },
    { t: `Mesangial IgA deposition (IgA nephropathy)`,
      n: `IgAN ไม่มี SNHL/lenticonus และไม่ถ่ายทอดแบบ X-linked` }
  ],
  why: `Glomerular hematuria → proteinuria + **sensorineural hearing loss + anterior lenticonus** + ชายในครอบครัวฝั่งแม่ ESKD + แม่เป็นพาหะ (hematuria อย่างเดียว) = **X-linked Alport syndrome (COL4A5)** · GBM ผู้ใหญ่ใช้ collagen IV **α3-α4-α5** (COL4A3/4/5) ส่วนทารกใช้ α1-α1-α2`,
  key: [
    `Alport = โรคไตพันธุกรรมพบบ่อยที่สุด (มากกว่า ADPKD)`,
    `**X-linked (COL4A5)** รุนแรงสุดในชาย · AR = homozygous COL4A3/4 · AD = heterozygous COL4A3/4`,
    `Hematuria → CKD + **SNHL + lenticonus / fleck retinopathy** — ไม่มีอาการหู/ตาก็ไม่ตัดโรค`,
    `"Thin basement membrane" ไม่ได้แปลว่าพยากรณ์ดีเสมอ — ดู proteinuria, ครอบครัว, ผลพันธุกรรม`
  ],
  ref: `Slides 7–9 · Collagen IV, Alport's syndrome`
},
{
  id: 'L2-03', lec: 2, topic: 'sign', y: 2, at: 'A',
  stem: `A 45-year-old man with nephrotic syndrome (serum albumin 2.4 g/dL) has marked leg edema, yet his BP is 150/90 mmHg and his plasma renin activity is suppressed.`,
  labs: [],
  q: `Which mechanism best explains his edema?`,
  ok: { t: `Primary renal sodium retention, including proteolytic activation of ENaC by filtered plasmin(ogen)`,
        n: `ถูก — overfill: ไตเก็บ Na⁺ เองโดยตรง → volume ขยาย BP สูง renin ถูกกด` },
  no: [
    { t: `Low plasma oncotic pressure causing intravascular hypovolemia with secondary activation of the renin–angiotensin–aldosterone system`,
      n: `นี่คือ underfill — แต่ renin ถูกกดและ BP สูง ไม่เข้ากับ hypovolemia` },
    { t: `Enhanced collecting-duct responsiveness to atrial natriuretic peptide`,
      n: `ใน NS ตอบสนองต่อ ANP "ลดลง" (ANP resistance)` },
    { t: `Reduced capillary hydrostatic pressure (Pc) in the legs`,
      n: `Pc ลดจะลดการกรองออกนอกหลอดเลือด ไม่ใช่เพิ่มบวม` },
    { t: `Decreased Na⁺/K⁺-ATPase activity in the collecting duct`,
      n: `ใน NS Na⁺/K⁺-ATPase "เพิ่ม"` }
  ],
  why: `Edema ใน NS มี 2 hypothesis: **Underfill** (albumin ↓ → πc ↓ → น้ำออกนอกหลอดเลือด → effective volume ↓ → RAAS) และ **Overfill** (ไตเก็บ Na⁺ โดยตรง: protease ในน้ำกรองเช่น **plasmin กระตุ้น ENaC**, **ANP resistance**, **Na⁺/K⁺-ATPase ↑**) · ผู้ป่วยที่ BP สูง + renin ต่ำ + albumin ไม่ต่ำมาก → **overfill เด่น** · กลไกทั้งสองเกิดร่วมกันได้ ต้องประเมิน volume ก่อนให้ diuretic/albumin`,
  key: [
    `Starling: **Jv = Kf[(Pc − Pi) − σ(πc − πi)]**`,
    `NS edema = underfill (hypoalbuminemia) + overfill (primary Na retention: ENaC, ANP resistance)`,
    `Nephritic edema = salt & water retention (GFR ↓) + HT · albumin ไม่ต่ำมาก`,
    `NS บวมรอบตา/เนื้อเยื่อหลวม · nephritic บวมส่วนล่าง + HT`
  ],
  ref: `Slides 15–17 · Edema`
},
{
  id: 'L2-04', lec: 2, topic: 'sign', y: 3, at: 'D',
  stem: `A 69-year-old woman has fatigue, anemia (Hb 8.5 g/dL) and hypercalcemia (Ca 11.8 mg/dL); her creatinine has risen from 1.0 to 2.4 mg/dL.`,
  labs: [`Urine dipstick protein: trace`, `Urine protein–creatinine ratio 3.2 g/g`, `Urine albumin–creatinine ratio 0.15 g/g`],
  q: `Which is the best explanation and next step?`,
  ok: { t: `Overflow light-chain proteinuria missed by the albumin-sensitive dipstick; send immunofixation and serum free light chains`,
        n: `ถูก — PCR >> ACR = โปรตีนส่วนใหญ่ไม่ใช่ albumin + anemia/hyperCa/AKI → myeloma` },
  no: [
    { t: `Glomerular proteinuria from minimal change disease; start prednisolone after excluding infection`,
      n: `glomerular proteinuria มี albumin เด่น → ACR ต้องใกล้ PCR และ dipstick ต้องบวกชัด` },
    { t: `Tubular proteinuria from acute interstitial nephritis; stop drugs and check urine eosinophils`,
      n: `tubular proteinuria มักไม่ถึง 3 g/g และบริบท anemia + hyperCa + AKI ชี้ myeloma` },
    { t: `Spurious PCR from low urine creatinine excretion; repeat the dipstick and reassure the patient`,
      n: `PCR >> ACR เป็นสัญญาณจริงของ non-albumin protein` },
    { t: `Orthostatic proteinuria; compare a first-morning sample with a daytime sample before further tests`,
      n: `orthostatic เป็นภาวะไม่ร้ายแรงในวัยรุ่น ไม่มี AKI/anemia` }
  ],
  why: `**Dipstick ไวต่อ albumin เป็นหลัก ไม่ไวต่อ light chains** · PCR 3.2 แต่ ACR 0.15 → โปรตีนส่วนใหญ่ไม่ใช่ albumin = **overflow proteinuria** (LMW light chains เกินความสามารถ proximal tubule ดูดกลับ) · anemia + hypercalcemia + AKI → **multiple myeloma** → ส่ง serum/urine electrophoresis + **immunofixation** + **κ:λ free light chain ratio**`,
  key: [
    `ปกติโปรตีนในปัสสาวะ **< 150 mg/day** · nephrotic range **> 3.5 g/day**`,
    `Dipstick 1+ ≈ 30 · 2+ ≈ 100 · 3+ ≈ 300 · 4+ ≈ 1,000 mg/dL (ความเข้มข้น ไม่ใช่ต่อวัน)`,
    `Persistent proteinuria: **overflow** (light chain) / **tubular** (ATN, AIN) / **glomerular**`,
    `PCR >> ACR → นึกถึง non-albumin protein (light chain)`
  ],
  ref: `Slides 20, 33 · Proteinuria, Asymptomatic proteinuria · เอกสารคำสอน ตารางที่ 3`
},
{
  id: 'L2-05', lec: 2, topic: 'sign', y: 3, at: 'B',
  stem: `A 23-year-old man notices painless tea-colored urine 2 days after the onset of an upper respiratory tract infection. BP 128/80 mmHg.`,
  labs: [],
  q: `Which urinary finding most strongly supports a glomerular source of bleeding?`,
  ok: { t: `Acanthocytes making up ≥ 5% of urinary RBCs, together with RBC casts`,
        n: `ถูก — acanthocyte ≥ 5% ของ RBC ที่นับ + RBC cast = glomerular hematuria` },
  no: [
    { t: `Passage of blood clots with the urine`,
      n: `ลิ่มเลือด → เลือดออกจากทางเดินปัสสาวะ (urologic)` },
    { t: `Uniform, isomorphic RBCs on bright-field microscopy`,
      n: `isomorphic RBC ชี้ non-glomerular` },
    { t: `Strongly positive dipstick heme with no intact RBCs seen on urine microscopy`,
      n: `เป็น hemoglobinuria/myoglobinuria ไม่ใช่ hematuria` },
    { t: `Colicky flank pain radiating to the groin`,
      n: `เข้ากับนิ่วในท่อไต` }
  ],
  why: `เกณฑ์ **glomerular hematuria**: **acanthocytes ≥ 5%** (ของ RBC ที่นับทั้งหมด ไม่ใช่ % ต่อ HPF), **dysmorphic RBC > 50%** (> 80% ด้วย phase-contrast) และ **RBC casts** (ช่วยระบุตำแหน่งได้มากที่สุด) · เคสนี้ synpharyngitic gross hematuria → นึกถึง **IgA nephropathy**`,
  key: [
    `Glomerular: acanthocyte **≥ 5%** · dysmorphic **> 50%** (> 80% phase-contrast) · **RBC cast**`,
    `Hematuria = **> 2 RBC/HPF**`,
    `Non-glomerular: clot, colic, isomorphic RBC → cystitis, stone, malignancy`,
    `Dipstick heme บวกแต่ไม่มี RBC → Hb/myoglobin · ไม่พบ cast ครั้งเดียวไม่ตัดโรค`
  ],
  ref: `Slides 23, 34 · Hematuria`
},
{
  id: 'L2-06', lec: 2, topic: 'synd', y: 2, at: 'C',
  stem: `A 16-year-old tall, thin boy has 2+ protein on a school screening urine collected in the afternoon. He is asymptomatic; BP 112/70 mmHg; no hematuria; creatinine normal.`,
  labs: [`First-morning urine PCR: 0.05 g/g`, `Afternoon urine PCR: 0.6 g/g`],
  q: `What is the most likely diagnosis?`,
  ok: { t: `Orthostatic proteinuria, possibly from left renal vein compression (nutcracker)`,
        n: `ถูก — proteinuria หายในท่านอน (first-morning) เกิดเมื่อยืน ในวัยรุ่นสูงผอม` },
  no: [
    { t: `Early primary FSGS, which requires a kidney biopsy and steroids`,
      n: `FSGS proteinuria คงที่ ไม่หายเมื่อนอน` },
    { t: `Overflow proteinuria from immunoglobulin light chains exceeding tubular reabsorption`,
      n: `พบในผู้สูงอายุ/myeloma` },
    { t: `Tubular proteinuria from acute tubular necrosis`,
      n: `ไม่มี AKI` },
    { t: `X-linked Alport syndrome with early collagen IV nephropathy`,
      n: `Alport เริ่มด้วย hematuria แต่เคสนี้ไม่มี hematuria` }
  ],
  why: `Proteinuria ที่**หายไปในปัสสาวะแรกตื่นนอน** แต่เกิดเมื่อยืน = **orthostatic (postural) proteinuria** พบในวัยรุ่นรูปร่างสูงผอม บางรายสัมพันธ์กับ **nutcracker phenomenon** (left renal vein ถูกบีบระหว่าง aorta กับ SMA) แต่ไม่ใช่ทุกราย · เป็น transient/benign → ไม่ต้อง biopsy · Algorithm: proteinuria → **repeat UA 2–3 ครั้ง** → transient vs persistent`,
  key: [
    `Transient: **functional** (↑ sympathetic: fever, HF, stress, heavy exercise) & **orthostatic**`,
    `Orthostatic: first-morning ลบ / ช่วงยืนบวก`,
    `Persistent: overflow (light chain), tubular (ATN, AIN), glomerular (albumin เด่น)`,
    `Asymptomatic proteinuria = **150 mg – 3 g/day**`
  ],
  ref: `Slide 33 · Asymptomatic proteinuria`
},
{
  id: 'L2-07', lec: 2, topic: 'synd', y: 3, at: 'E',
  stem: `A 62-year-old man has 4 weeks of malaise, cough with hemoptysis and decreasing urine output. SpO₂ is 90% on room air; chest radiograph shows bilateral alveolar infiltrates.`,
  labs: [`Creatinine 1.0 → 4.6 mg/dL over 4 weeks`, `Urine: protein 2+, many dysmorphic RBCs, RBC casts`],
  q: `Which is the most appropriate initial investigation?`,
  ok: { t: `Urgent MPO/PR3-ANCA and anti-GBM antibody, with early kidney biopsy`,
        n: `ถูก — RPGN + pulmonary hemorrhage = pulmonary–renal syndrome → AAV หรือ anti-GBM` },
  no: [
    { t: `Serum anti-PLA2R antibody and lipid profile`,
      n: `ใช้กับ nephrotic syndrome (MN) ไม่ใช่ RPGN` },
    { t: `Repeat urinalysis in 3 months to confirm chronic glomerulonephritis`,
      n: `RPGN เป็นภาวะเร่งด่วน รอไม่ได้ — ไตเสียถาวร` },
    { t: `Serum protein electrophoresis only`,
      n: `ไม่ตอบคำถาม pulmonary–renal syndrome` },
    { t: `HbA1c and fundoscopy for diabetic retinopathy`,
      n: `ไม่เกี่ยวกับภาพทางคลินิกนี้` }
  ],
  why: `Glomerular hematuria + RBC casts + creatinine ↑ ภายใน **2 สัปดาห์–3 เดือน** = **RPGN** · ร่วมกับ hemoptysis/hypoxemia = **pulmonary–renal syndrome** → **ANCA-associated vasculitis** หรือ **anti-GBM disease** → ส่ง ANCA (แยก MPO/PR3) + anti-GBM ด่วน และพิจารณา biopsy เร็ว (มักพบ **crescent** จาก parietal epithelial cell) · complement ปกติไม่ตัด GN (AAV, IgAN มัก C3 ปกติ)`,
  key: [
    `Time frame: **acute nephritis ~2 wk · RPGN 2 wk–3 mo · chronic GN > 3 mo**`,
    `Acute nephritic: edema + HT + glomerular hematuria + proteinuria + oliguria/AKI`,
    `Red flags: Cr ↑, oliguria, pulmonary hemorrhage, severe HT, systemic disease (purpura, arthritis, neuropathy)`,
    `Nephritic work-up: C3/C4, ANA/anti-dsDNA, **ANCA (MPO/PR3), anti-GBM**`
  ],
  ref: `Slides 25–26 · Glomerular syndromes · เอกสารคำสอน ตารางที่ 4, 10`
},
{
  id: 'L2-08', lec: 2, topic: 'ns', y: 3, at: 'D',
  stem: `A 24-year-old man with newly diagnosed Hodgkin lymphoma develops abrupt-onset anasarca over 1 week.`,
  labs: [`Urine protein 12 g/day; serum albumin 1.4 g/dL; cholesterol 410 mg/dL`, `BP 118/72 mmHg; urine sediment bland; creatinine normal`],
  q: `Which kidney biopsy finding is most expected?`,
  ok: { t: `Normal glomeruli on light microscopy, no immune deposits on IF, and diffuse foot process effacement on EM`,
        n: `ถูก — minimal change disease` },
  no: [
    { t: `GBM thickening with silver-stain "spikes" on light microscopy and subepithelial electron-dense deposits on EM`,
      n: `MN: onset ค่อยเป็นค่อยไป สัมพันธ์กับ solid tumor มากกว่า lymphoma` },
    { t: `Segmental sclerosis in some glomeruli with segmental foot process effacement`,
      n: `เป็นภาพของ adaptive FSGS` },
    { t: `Mesangial IgA deposits with mesangial hypercellularity`,
      n: `IgAN → hematuria เด่น` },
    { t: `Congo red–positive deposits with apple-green birefringence`,
      n: `amyloidosis: อายุมาก + systemic signs` }
  ],
  why: `**Abrupt-onset**, heavy proteinuria (> 10 g), **albumin < 2 g/dL**, **bland sediment** (hematuria < 20%), ไม่มี HT + **Hodgkin lymphoma** = **minimal change disease** · Biopsy: LM ปกติ · IF ไม่มี deposit · **EM = diffuse foot process effacement** · Pathogenesis: T-cell dysregulation → **Th2 cytokine (IL-13) ↑, Treg ↓**, soluble mediators (ANGPTL4, CD80, c-mip) · associations: NSAIDs, Hodgkin, allergy · ตอบสนอง steroid ดีที่สุด`,
  key: [
    `MCD: abrupt + heavy + bland sediment + **NSAIDs / Hodgkin / allergy**`,
    `EM foot process effacement พบได้หลายโรค — ไม่ยืนยัน MCD ลำพัง`,
    `Steroid response: **MCD > FSGS (tip) > FSGS > MN** · Hematuria in NS: **FSGS > MN > MCD**`,
    `Podocytopathy = MCD & FSGS`
  ],
  ref: `Slides 36–40 · Nephrotic syndrome, Minimal change disease`
},
{
  id: 'L2-09', lec: 2, topic: 'ns', y: 3, at: 'A',
  stem: `A 38-year-old man with a BMI of 43 kg/m² and obstructive sleep apnea is found to have proteinuria of 4.5 g/day at a check-up. Kidney biopsy shows FSGS with glomerulomegaly; EM shows segmental foot process effacement.`,
  labs: [`Serum albumin 3.9 g/dL; no edema; creatinine 1.1 mg/dL`],
  q: `Which classification and management are most appropriate?`,
  ok: { t: `Secondary (adaptive) FSGS; weight reduction and RAAS blockade without immunosuppression`,
        n: `ถูก — nephrotic-range proteinuria แต่ albumin ปกติ + segmental effacement + obesity` },
  no: [
    { t: `Primary FSGS; start high-dose glucocorticoids for at least 16 weeks`,
      n: `primary FSGS: full NS + hypoalbuminemia + diffuse effacement` },
    { t: `Genetic FSGS; start a calcineurin inhibitor such as cyclosporine`,
      n: `ไม่มีประวัติครอบครัว/syndromic และ genetic FSGS ก็ไม่ใช้ยากดภูมิ` },
    { t: `Minimal change disease; start glucocorticoids and expect rapid complete remission within weeks`,
      n: `biopsy เห็น sclerosis ชัด` },
    { t: `FSGS of undetermined cause; start rituximab to induce remission`,
      n: `undetermined cause ไม่ให้ยากดภูมิ และเคสนี้มีสาเหตุชัด (obesity)` }
  ],
  why: `Proteinuria nephrotic range แต่ **albumin ปกติ/ไม่บวม** + **segmental** foot process effacement + glomerulomegaly + obesity = **adaptive (secondary) FSGS** จาก glomerular hypertension/hyperfiltration ในจำนวน nephron ปกติ · รักษา: แก้สาเหตุ (ลดน้ำหนัก) + supportive (ACEI/ARB) — **ไม่ให้ steroid** (ไม่ได้ประโยชน์ เสี่ยงผลข้างเคียง)`,
  key: [
    `FSGS = lesion ไม่ใช่ diagnosis → จำแนก **primary / secondary / genetic / undetermined** (KDIGO 2021)`,
    `Primary: NS + **diffuse** effacement, onset เร็ว → immunosuppression`,
    `Secondary: virus (HIV, CMV, B19) · drug (heroin, pamidronate, IFN, lithium, mTORi, CNI) · adaptive (obesity, reflux, ↓nephron mass, sickle cell)`,
    `Genetic: ACTN4, TRPC6, CD2AP, INF2, NPHS2 → genetic counseling, no steroid`
  ],
  ref: `Slides 41–42 · FSGS, Types of FSGS`
},
{
  id: 'L2-10', lec: 2, topic: 'ns', y: 3, at: 'C',
  stem: `A 66-year-old man with a 40-pack-year smoking history has progressive leg edema over 4 months. Kidney biopsy shows diffuse GBM thickening with silver-stain "spikes", granular capillary-wall IgG, subepithelial electron-dense deposits, and negative PLA2R tissue staining.`,
  labs: [`Urine protein 8 g/day; serum albumin 2.2 g/dL; few RBCs`, `Serum anti-PLA2R: negative; ANA: negative; HBsAg: negative`],
  q: `What is the most appropriate next step?`,
  ok: { t: `Search for secondary causes, particularly a solid malignancy such as lung cancer`,
        n: `ถูก — MN ที่ PLA2R ลบทั้ง serum และ tissue ในชายสูงอายุสูบบุหรี่ → หา secondary MN` },
  no: [
    { t: `Diagnose primary PLA2R-associated MN despite negative serology and start rituximab`,
      n: `PLA2R ลบทั้งในเลือดและในชิ้นเนื้อ` },
    { t: `Reclassify as minimal change disease and start prednisolone`,
      n: `MCD ไม่มี subepithelial deposit หรือ GBM หนา` },
    { t: `Repeat anti-PLA2R in 6 months without further evaluation`,
      n: `พลาดการหาสาเหตุที่รักษาได้` },
    { t: `Combine an ACE inhibitor with an ARB to maximally reduce proteinuria`,
      n: `ไม่แนะนำ ACEI + ARB (เสี่ยง hyperK/AKI โดยไม่คุ้ม)` }
  ],
  why: `**MN**: subepithelial immune deposits → podocyte injury → proteinuria (LM: GBM หนา + **spikes**; EM: deposit ด้านนอก GBM) onset ค่อยเป็นค่อยไป · **PLA2R-associated ≈ 55% ของ MN ทั้งหมด** (~80% ของ primary), **THSD7A 1–3%**, **secondary ≈ 30%** · เมื่อ PLA2R ลบ + ชายสูงอายุสูบบุหรี่ → ต้องหา **secondary cause** โดยเฉพาะ **solid malignancy** (lung, breast, colon, kidney)`,
  key: [
    `Secondary MN: **SLE (class V)**, HBV/HCV/syphilis, drugs (**NSAIDs, gold, penicillamine**, lithium, mercury), **malignancy**`,
    `Anti-PLA2R ลบ ไม่ตัด MN และไม่ตัด secondary cause`,
    `KDIGO 2021: NS + anti-PLA2R บวก + ไตปกติ อาจวินิจฉัย MN ได้โดยไม่ต้อง biopsy`,
    `Antigens: PLA2R, THSD7A, NELL-1, EXT1/2 (lupus), Sema3B`
  ],
  ref: `Slides 42–44 · Membranous nephropathy, Antibodies in MN`
},
{
  id: 'L2-11', lec: 2, topic: 'ns', y: 2, at: 'B',
  stem: `A 52-year-old woman with membranous nephropathy (serum albumin 1.8 g/dL, proteinuria 11 g/day) suddenly develops bilateral flank pain and gross hematuria, followed by anuria. Her creatinine rises from 0.9 to 3.8 mg/dL within 3 days.`,
  labs: [],
  q: `What is the most likely cause of her acute kidney injury?`,
  ok: { t: `Bilateral renal vein thrombosis`,
        n: `ถูก — MN + albumin ต่ำมาก = hypercoagulable สูงสุด · flank pain + gross hematuria → anuria` },
  no: [
    { t: `Superimposed crescentic anti-GBM disease`,
      n: `เป็นไปได้น้อย และไม่อธิบาย flank pain เฉียบพลัน` },
    { t: `Acute urinary retention from a neurogenic bladder`,
      n: `ไม่มีประวัติ และไม่ทำให้ gross hematuria` },
    { t: `Pigment nephropathy from rhabdomyolysis`,
      n: `ไม่มีประวัติกล้ามเนื้อบาดเจ็บ` },
    { t: `Relapse of minimal change disease`,
      n: `ผู้ป่วยเป็น MN` }
  ],
  why: `NS เป็น **hypercoagulable state** (เสีย anticoagulant protein ทางปัสสาวะ, ตับสร้าง procoagulant เพิ่ม) — **MN เสี่ยงสูงสุด** โดยเฉพาะ albumin ต่ำมาก · **Bilateral RVT** แสดงด้วย **flank pain + gross hematuria ตามด้วย anuria/AKI** (slide AKI in NS) · การให้ anticoagulant ป้องกันต้องชั่งความเสี่ยงเลือดออกรายบุคคล`,
  key: [
    `AKI in NS: hypoperfusion (anasarca แต่ intravascular volume ต่ำ), intrarenal hemodynamic change, tubular injury, drugs, **bilateral RVT**`,
    `Thrombosis risk สูงสุดใน **MN + albumin ต่ำ**`,
    `Complications of NS: volume ↓/↑, AKI, infection, VTE, hyperlipidemia`
  ],
  ref: `Slide 24 · AKI in nephrotic syndrome · เอกสารคำสอน หัวข้อ 4`
},
{
  id: 'L2-12', lec: 2, topic: 'dkd', y: 3, at: 'E',
  stem: `A 54-year-old man has had type 2 diabetes for 3 years (HbA1c 7.2%). Over 3 weeks he develops nephrotic syndrome. Fundoscopy shows no diabetic retinopathy.`,
  labs: [`Urine: dysmorphic RBCs and RBC casts`, `eGFR 90 → 55 mL/min/1.73 m² over 2 months`],
  q: `What is the most appropriate next step?`,
  ok: { t: `Perform a kidney biopsy, because several features suggest non-diabetic kidney disease`,
        n: `ถูก — DM สั้น ไม่มี DR, NS ฉับพลัน, active sediment, eGFR ลดเร็ว = atypical` },
  no: [
    { t: `Attribute the findings to diabetic nephropathy and intensify glycemic and blood pressure control`,
      n: `มีหลาย atypical features ที่ไม่เข้ากับ DKD` },
    { t: `Add an ARB to his ACE inhibitor for dual RAAS blockade`,
      n: `ไม่แนะนำ dual blockade` },
    { t: `Start an SGLT2 inhibitor and recheck ACR in 1 year`,
      n: `ดีสำหรับ DKD แต่ไม่ตอบคำถามว่ามีโรคอื่นที่รักษาได้หรือไม่` },
    { t: `Monitor with weekly urine dipstick only`,
      n: `ไม่พอสำหรับภาวะที่ไตเสื่อมเร็ว` }
  ],
  why: `ลักษณะที่ควรสงสัย **non-diabetic kidney disease**: DM ระยะสั้น/ไม่มี retinopathy · **nephrotic syndrome ฉับพลัน** · **active sediment (RBC, cast)** · **eGFR ลดเร็ว** (> 5 mL/min/yr; ที่นี่ 35 ใน 2 เดือน) · DKD ทั่วไปค่อยเป็นค่อยไปและ sediment ไม่ active → **biopsy** เพื่อหาโรคที่รักษาได้`,
  key: [
    `Atypical DKD → biopsy: rapid eGFR ↓, sudden NS/albuminuria, **active sediment**, no DR or T1DM < 5 yr, refractory HT, eGFR ↓ > 30% หลังเริ่ม RAASi, systemic disease`,
    `DKD ไม่จำเป็นต้องดำเนินจาก micro → macroalbuminuria → eGFR ↓ เสมอ — ติดตามทั้ง ACR และ eGFR`,
    `Diabetic nephropathy pathology: GBM หนา, mesangial expansion, nodular sclerosis`
  ],
  ref: `Slides 31, 45–46 · Nephrotic syndrome groups, Diabetic nephropathy`
},
{
  id: 'L2-13', lec: 2, topic: 'dkd', y: 3, at: 'D',
  stem: `A 60-year-old woman with type 2 diabetes, CKD (eGFR 52 mL/min/1.73 m²) and albuminuria (ACR 600 mg/g) on losartan is started on dapagliflozin. Two weeks later her eGFR is 47 mL/min/1.73 m²; she is euvolemic, BP is stable and K⁺ is 4.6 mmol/L.`,
  labs: [],
  q: `Which mechanism best explains this early change in eGFR?`,
  ok: { t: `Restored tubuloglomerular feedback causing afferent arteriolar constriction`,
        n: `ถูก — ↓ intraglomerular pressure → eGFR dip เล็กน้อยที่คาดได้ (hemodynamic) และปกป้องไตระยะยาว` },
  no: [
    { t: `Efferent arteriolar dilation caused by angiotensin II blockade`,
      n: `เป็นกลไกของ ACEI/ARB ไม่ใช่ SGLT2i` },
    { t: `Acute tubular necrosis caused by heavy glycosuria and tubular glucose toxicity`,
      n: `ไม่ใช่กลไกของ eGFR dip นี้` },
    { t: `Prerenal AKI from osmotic diuresis that requires stopping the drug`,
      n: `euvolemic และลดเพียง ~10% ซึ่งคาดได้ ไม่ต้องหยุดยา` },
    { t: `Direct podocyte injury by SGLT2 inhibitors causing loss of filtration surface`,
      n: `ไม่มีกลไกนี้` }
  ],
  why: `ใน DM: SGLT2 ที่ proximal tubule ดูดกลับ glucose + Na⁺ มาก → Na⁺ ถึง **macula densa** น้อย → TGF "ปิด" → afferent dilate → hyperfiltration · **SGLT2i** ลดการดูดกลับ → Na⁺ ถึง macula densa ↑ → **restore TGF → afferent constriction** → glomerular pressure ↓ → proteinuria ↓ และ **eGFR dip ช่วงแรก** (reversible) ซึ่งไม่ใช่เหตุให้หยุดยา`,
  key: [
    `SGLT2i: **restore TGF → ↓ intraglomerular pressure → ↓ proteinuria**`,
    `eGFR dip เล็กน้อยช่วงแรก = คาดได้ · ลดมาก/มีอาการ → หา AKI`,
    `KDIGO 2022: T2DM + CKD **eGFR ≥ 20** แนะนำ SGLT2i`,
    `ระวัง volume depletion, euglycemic DKA (sick-day rules) · ห้าม ACEI + ARB`
  ],
  ref: `Slide 47 · SGLT2i and kidney`
},
{
  id: 'L2-14', lec: 2, topic: 'ns', y: 2, at: 'A',
  stem: `A 64-year-old man has 6 months of weight loss, fatigue, leg edema and light-headedness on standing. Examination shows macroglossia, periorbital purpura and bilateral carpal tunnel syndrome. Echocardiography shows thick ventricular walls with a granular "sparkling" myocardium.`,
  labs: [`Urine protein 7 g/day; serum albumin 2.1 g/dL`],
  q: `Which approach most appropriately establishes the diagnosis?`,
  ok: { t: `Immunofixation with free light chains, plus a fat pad aspirate (± marrow) stained with Congo red, then amyloid typing`,
        n: `ถูก — หา monoclonal protein + พิสูจน์ amyloid ในเนื้อเยื่อ (apple-green birefringence) + typing` },
  no: [
    { t: `Serum protein electrophoresis alone, since finding an M-spike is enough to confirm AL amyloidosis and start chemotherapy`,
      n: `electrophoresis อาจพลาด clone เล็ก และ monoclonal gammopathy ไม่ยืนยันว่า amyloid เป็นชนิด AL` },
    { t: `Serum anti-PLA2R antibody, since a positive result avoids the need for tissue`,
      n: `ใช้กับ MN` },
    { t: `Kidney biopsy examined only with PAS and silver stains for "spikes and holes"`,
      n: `spikes/holes เป็นของ MN — amyloid ต้องย้อม Congo red` },
    { t: `Echocardiography alone, since a sparkling myocardium makes tissue diagnosis unnecessary`,
      n: `echo ชี้นำแต่ไม่ยืนยันชนิด amyloid` }
  ],
  why: `NS + orthostatic hypotension + carpal tunnel + **macroglossia + periorbital purpura** + infiltrative cardiomyopathy = **AL amyloidosis** (light chain misfolding → fibrils + SAP + GAG) · Work-up: หา monoclonal protein (**serum/urine immunofixation + free light chains**) + tissue: **fat pad aspirate (60–90%) ± bone marrow** (รวม ~85%) ย้อม **Congo red → apple-green birefringence** ใต้ polarized light → **typing** (mass spectrometry) · ถ้าลบแต่สงสัยสูง → biopsy อวัยวะ (ไต/ตับ ~90%)`,
  key: [
    `AL = light chain (plasma cell) · AA = chronic inflammation (RA, bronchiectasis, Crohn, FMF)`,
    `Signs: macroglossia, periorbital purpura, shoulder-pad sign, carpal tunnel, orthostatic hypotension`,
    `**Congo red + apple-green birefringence**`,
    `NS groups: podocytopathy (MCD/FSGS) · immune complex (MN) · deposition without inflammation (amyloid) · DKD`
  ],
  ref: `Slides 31, 48–51 · Amyloidosis, Lab testing for nephrotic proteinuria`
},
{
  id: 'L2-15', lec: 2, topic: 'gfb', y: 2, at: 'C',
  stem: `A 26-year-old woman with SLE has hematuria with RBC casts, proteinuria of 2 g/day, BP 160/100 mmHg, and a creatinine rise from 0.8 to 1.9 mg/dL over 3 weeks. Kidney biopsy shows large subendothelial immune deposits, endocapillary hypercellularity and a few cellular crescents.`,
  labs: [],
  q: `Which statement best links the pathology to her nephritic presentation?`,
  ok: { t: `Subendothelial deposits face the capillary lumen, so they activate complement and recruit circulating leukocytes`,
        n: `ถูก — deposit ฝั่งเลือด → inflammation ใน capillary (endocapillary proliferation) → nephritic` },
  no: [
    { t: `Subendothelial deposits lie beneath the podocytes, outside the GBM, and mainly cause foot process effacement with a bland sediment`,
      n: `นั่นคือ subepithelial (เช่น MN) → proteinuria เด่น` },
    { t: `Crescents arise from proliferating mesangial cells inside the capillary tuft`,
      n: `crescent มาจาก parietal epithelial cells (+ macrophage) ใน Bowman's space = extracapillary` },
    { t: `Normal C3 and C4 levels would exclude an immune-complex glomerulonephritis`,
      n: `complement ปกติไม่ตัด GN` },
    { t: `Subepithelial deposits are more inflammatory because they are in contact with blood`,
      n: `กลับกัน — subepithelial ถูก GBM กั้นจากเลือด` }
  ],
  why: `ตำแหน่ง deposit เชื่อม pathology กับ syndrome: **subendothelial** อยู่ฝั่งเลือด → complement/leukocyte เข้าถึง → **endocapillary proliferation → nephritic** (hematuria, RBC cast, HT, AKI) เช่น LN class III/IV, MPGN · **subepithelial** อยู่ใต้ podocyte ถูก GBM กั้น → podocyte injury → **proteinuria เด่น (nephrotic)** เช่น MN · **crescent** (extracapillary proliferation) จาก **parietal epithelial cells** เมื่อ capillary wall แตก → RPGN`,
  key: [
    `**Subendothelial → nephritic · Subepithelial → nephrotic**`,
    `Endocapillary = ใน capillary · Extracapillary (crescent) = parietal epithelial cell`,
    `Cell–disease: mesangial (IgAN, DN) · endothelial (AAV, LN, HUS, DN) · podocyte (FSGS, DN) · PEC (crescentic GN, FSGS)`,
    `Nephritic/nephrotic overlap: lupus nephritis, MPGN`
  ],
  ref: `Slides 11, 24, 28 · Key cell responses, AKI in GN, Differential diseases`
},
{
  id: 'L2-16', lec: 2, topic: 'sign', y: 2, at: 'B',
  stem: `A 30-year-old woman with nephrotic syndrome has serum cholesterol 420 mg/dL and triglycerides 380 mg/dL. Her urine sediment contains round cells filled with refractile droplets that show a "Maltese cross" under polarized light.`,
  labs: [],
  q: `Which statement is correct?`,
  ok: { t: `They are oval fat bodies; her hyperlipidemia reflects reduced lipoprotein lipase activity and PCSK9-mediated LDL-receptor loss`,
        n: `ถูก — lipiduria + กลไก hyperlipidemia ใน NS` },
  no: [
    { t: `They are calcium oxalate crystals, suggesting concurrent ethylene glycol ingestion`,
      n: `Ca-oxalate เป็น crystal รูปซองจดหมาย/dumbbell ไม่ใช่เซลล์ที่มีไขมัน` },
    { t: `They are oval fat bodies; her hypercholesterolemia results mainly from increased hepatic LDL-receptor expression and lipoprotein lipase activity`,
      n: `ครึ่งถูกครึ่งผิด — oval fat bodies ถูก แต่ LDL receptor "ลดลง" (PCSK9 ↑) และ lipoprotein lipase "ลดลง" ไม่ใช่เพิ่ม` },
    { t: `They are RBC casts; the Maltese cross pattern is specific for glomerular bleeding`,
      n: `Maltese cross = cholesterol ester ใต้ polarized light` },
    { t: `They are oval fat bodies; their presence effectively excludes minimal change disease`,
      n: `lipiduria เป็นลักษณะของ NS ทุกสาเหตุ รวม MCD` }
  ],
  why: `**Lipiduria** ใน NS: lipoprotein ผ่าน GFB ที่เสีย → tubular epithelial cell กลืนไขมัน → **oval fat bodies** · cholesterol ester ใต้ polarized light เห็นเป็น **"Maltese cross"** · **Hyperlipidemia**: การกำจัดลด (**lipoprotein lipase ↓, LDL receptor ↓**) + การสร้างเปลี่ยน (**PCSK9 ↑** ทำลาย LDL receptor, HMG-CoA reductase, ANGPTL4) → cholesterol & TG สูง, HDL function ผิดปกติ`,
  key: [
    `NS criteria: edema, proteinuria **> 3.5 g/d**, albumin **< 3 (หรือ 2.5) g/dL**, hypercholesterolemia, lipiduria`,
    `Oval fat body + **Maltese cross** (polarized) = lipiduria`,
    `**PCSK9 ↑ → LDL-R ↓** · **LPL ↓ → TG ↑**`,
    `Foamy urine: มีเพียง **20–30%** ที่มี proteinuria จริง → ต้องยืนยันด้วยการตรวจ`
  ],
  ref: `Slides 19, 21–22 · Foamy urine, Hyperlipidemia, Lipiduria`
}
];
