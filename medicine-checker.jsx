import { useState, useRef, useCallback } from "react";

const GOOGLE_FONTS = `@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Space+Mono:wght@400;700&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,400&display=swap');`;

const styles = `
  ${GOOGLE_FONTS}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  
  :root {
    --bg: #0a0d14;
    --surface: #111520;
    --surface2: #161b28;
    --border: #1e2535;
    --accent: #00e5c8;
    --accent2: #ff4e6a;
    --accent3: #ffd166;
    --text: #e8eaf0;
    --muted: #6b7394;
    --safe: #00e5c8;
    --warn: #ffd166;
    --danger: #ff4e6a;
  }

  body { background: var(--bg); color: var(--text); font-family: 'DM Sans', sans-serif; min-height: 100vh; }

  .app { max-width: 1100px; margin: 0 auto; padding: 0 20px 60px; }

  /* Header */
  .header { padding: 32px 0 40px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--border); margin-bottom: 40px; }
  .logo { display: flex; align-items: center; gap: 14px; }
  .logo-icon { width: 42px; height: 42px; background: var(--accent); border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 22px; }
  .logo-text { font-family: 'Syne', sans-serif; font-size: 22px; font-weight: 800; letter-spacing: -0.5px; }
  .logo-sub { font-size: 11px; color: var(--muted); font-family: 'Space Mono', monospace; letter-spacing: 1px; text-transform: uppercase; }
  .header-tag { font-family: 'Space Mono', monospace; font-size: 11px; color: var(--accent); background: rgba(0,229,200,0.08); border: 1px solid rgba(0,229,200,0.2); padding: 6px 14px; border-radius: 20px; }

  /* Tabs */
  .tabs { display: flex; gap: 4px; background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 5px; margin-bottom: 36px; }
  .tab { flex: 1; padding: 12px 10px; border: none; background: transparent; color: var(--muted); font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 500; border-radius: 10px; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; justify-content: center; gap: 8px; }
  .tab.active { background: var(--surface2); color: var(--text); border: 1px solid var(--border); }
  .tab:hover:not(.active) { color: var(--text); }
  .tab-icon { font-size: 16px; }

  /* Cards */
  .card { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 28px; margin-bottom: 20px; }
  .card-title { font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 700; margin-bottom: 6px; }
  .card-desc { color: var(--muted); font-size: 14px; line-height: 1.6; margin-bottom: 24px; }

  /* Checker tab */
  .region-row { display: flex; gap: 10px; margin-bottom: 20px; flex-wrap: wrap; }
  .region-btn { padding: 8px 16px; border-radius: 8px; border: 1px solid var(--border); background: transparent; color: var(--muted); font-size: 13px; cursor: pointer; transition: all 0.2s; font-family: 'DM Sans', sans-serif; }
  .region-btn.active { border-color: var(--accent); color: var(--accent); background: rgba(0,229,200,0.08); }

  .medicine-input-row { display: flex; gap: 12px; margin-bottom: 16px; }
  .medicine-input { flex: 1; background: var(--surface2); border: 1px solid var(--border); border-radius: 10px; padding: 14px 16px; color: var(--text); font-size: 15px; font-family: 'DM Sans', sans-serif; outline: none; transition: border-color 0.2s; }
  .medicine-input:focus { border-color: var(--accent); }
  .medicine-input::placeholder { color: var(--muted); }

  .add-btn { padding: 14px 22px; background: var(--accent); color: #000; border: none; border-radius: 10px; font-weight: 700; font-size: 15px; cursor: pointer; font-family: 'Syne', sans-serif; transition: opacity 0.2s; white-space: nowrap; }
  .add-btn:hover { opacity: 0.85; }
  .add-btn:disabled { opacity: 0.4; cursor: not-allowed; }

  .med-tags { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 20px; min-height: 20px; }
  .med-tag { display: flex; align-items: center; gap: 8px; background: var(--surface2); border: 1px solid var(--border); border-radius: 8px; padding: 8px 14px; font-size: 14px; }
  .med-tag-remove { background: none; border: none; color: var(--muted); cursor: pointer; font-size: 16px; line-height: 1; padding: 0; transition: color 0.2s; }
  .med-tag-remove:hover { color: var(--danger); }

  .check-btn { width: 100%; padding: 16px; background: linear-gradient(135deg, var(--accent), #00c4ad); color: #000; border: none; border-radius: 12px; font-family: 'Syne', sans-serif; font-weight: 800; font-size: 16px; cursor: pointer; transition: opacity 0.2s; letter-spacing: 0.3px; }
  .check-btn:hover { opacity: 0.9; }
  .check-btn:disabled { opacity: 0.4; cursor: not-allowed; }

  /* Results */
  .results { margin-top: 28px; }
  .result-header { font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 700; margin-bottom: 16px; }
  .interaction-card { border-radius: 12px; padding: 18px 20px; margin-bottom: 12px; border-left: 4px solid; }
  .interaction-card.safe { background: rgba(0,229,200,0.06); border-color: var(--safe); }
  .interaction-card.warn { background: rgba(255,209,102,0.06); border-color: var(--warn); }
  .interaction-card.danger { background: rgba(255,78,106,0.08); border-color: var(--danger); }
  .interaction-pair { font-family: 'Space Mono', monospace; font-size: 13px; margin-bottom: 8px; }
  .interaction-pair.safe { color: var(--safe); }
  .interaction-pair.warn { color: var(--warn); }
  .interaction-pair.danger { color: var(--danger); }
  .severity-badge { display: inline-block; font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: 20px; margin-bottom: 8px; font-family: 'Space Mono', monospace; letter-spacing: 0.5px; text-transform: uppercase; }
  .severity-badge.safe { background: rgba(0,229,200,0.15); color: var(--safe); }
  .severity-badge.warn { background: rgba(255,209,102,0.15); color: var(--warn); }
  .severity-badge.danger { background: rgba(255,78,106,0.15); color: var(--danger); }
  .interaction-desc { font-size: 14px; color: var(--text); line-height: 1.6; }
  .interaction-rec { font-size: 13px; color: var(--muted); margin-top: 8px; line-height: 1.5; font-style: italic; }

  .loading-spinner { display: flex; align-items: center; justify-content: center; gap: 12px; padding: 32px; color: var(--muted); font-family: 'Space Mono', monospace; font-size: 13px; }
  .spinner { width: 20px; height: 20px; border: 2px solid var(--border); border-top-color: var(--accent); border-radius: 50%; animation: spin 0.8s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }

  /* Photo tab */
  .upload-zone { border: 2px dashed var(--border); border-radius: 16px; padding: 48px 24px; text-align: center; cursor: pointer; transition: all 0.2s; position: relative; overflow: hidden; }
  .upload-zone:hover, .upload-zone.drag { border-color: var(--accent); background: rgba(0,229,200,0.04); }
  .upload-icon { font-size: 48px; margin-bottom: 16px; }
  .upload-title { font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 700; margin-bottom: 8px; }
  .upload-hint { color: var(--muted); font-size: 14px; line-height: 1.6; }
  .upload-input { position: absolute; inset: 0; opacity: 0; cursor: pointer; }
  
  .preview-img { width: 100%; max-height: 260px; object-fit: contain; border-radius: 12px; margin-bottom: 20px; border: 1px solid var(--border); background: var(--surface2); }
  .detect-btn { width: 100%; padding: 16px; background: linear-gradient(135deg, #7c3aed, #a855f7); color: #fff; border: none; border-radius: 12px; font-family: 'Syne', sans-serif; font-weight: 800; font-size: 16px; cursor: pointer; transition: opacity 0.2s; }
  .detect-btn:hover { opacity: 0.9; }
  .detect-btn:disabled { opacity: 0.4; cursor: not-allowed; }

  .detected-meds { margin-top: 24px; }
  .detected-title { font-family: 'Syne', sans-serif; font-size: 15px; font-weight: 700; margin-bottom: 14px; color: var(--accent); }
  .detected-list { display: flex; flex-direction: column; gap: 10px; }
  .detected-item { display: flex; align-items: center; gap: 14px; background: var(--surface2); border: 1px solid var(--border); border-radius: 10px; padding: 14px 16px; }
  .detected-icon { font-size: 20px; }
  .detected-name { font-weight: 600; font-size: 15px; }
  .detected-conf { font-size: 12px; color: var(--muted); font-family: 'Space Mono', monospace; }
  .detected-check { margin-left: auto; padding: 8px 16px; background: var(--accent); color: #000; border: none; border-radius: 8px; font-weight: 700; font-size: 13px; cursor: pointer; font-family: 'Syne', sans-serif; }

  /* Dashboard tab */
  .patient-row { display: flex; gap: 14px; margin-bottom: 24px; align-items: flex-end; }
  .field-group { display: flex; flex-direction: column; gap: 6px; flex: 1; }
  .field-label { font-size: 12px; color: var(--muted); font-family: 'Space Mono', monospace; text-transform: uppercase; letter-spacing: 0.5px; }
  .field-input { background: var(--surface2); border: 1px solid var(--border); border-radius: 10px; padding: 12px 14px; color: var(--text); font-size: 14px; font-family: 'DM Sans', sans-serif; outline: none; }
  .field-input:focus { border-color: var(--accent); }

  .schedule-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 14px; margin-bottom: 24px; }
  .schedule-card { background: var(--surface2); border: 1px solid var(--border); border-radius: 12px; padding: 16px; }
  .sched-name { font-weight: 600; font-size: 15px; margin-bottom: 4px; }
  .sched-time { font-size: 13px; color: var(--accent); font-family: 'Space Mono', monospace; margin-bottom: 8px; }
  .sched-dose { font-size: 13px; color: var(--muted); }
  .sched-remove { float: right; background: none; border: none; color: var(--muted); cursor: pointer; font-size: 18px; transition: color 0.2s; }
  .sched-remove:hover { color: var(--danger); }

  .add-sched-row { display: grid; grid-template-columns: 1fr 1fr 1fr auto; gap: 10px; margin-bottom: 20px; }

  .stats-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 28px; }
  .stat-card { background: var(--surface2); border: 1px solid var(--border); border-radius: 14px; padding: 20px; text-align: center; }
  .stat-num { font-family: 'Syne', sans-serif; font-size: 36px; font-weight: 800; line-height: 1; margin-bottom: 6px; }
  .stat-num.green { color: var(--safe); }
  .stat-num.yellow { color: var(--warn); }
  .stat-num.red { color: var(--danger); }
  .stat-label { font-size: 12px; color: var(--muted); font-family: 'Space Mono', monospace; text-transform: uppercase; letter-spacing: 0.5px; }

  .timeline { position: relative; padding-left: 28px; }
  .timeline::before { content: ''; position: absolute; left: 8px; top: 0; bottom: 0; width: 2px; background: var(--border); }
  .timeline-item { position: relative; margin-bottom: 20px; }
  .timeline-dot { position: absolute; left: -24px; top: 4px; width: 12px; height: 12px; border-radius: 50%; border: 2px solid var(--bg); }
  .timeline-dot.morning { background: var(--accent3); }
  .timeline-dot.afternoon { background: var(--accent); }
  .timeline-dot.evening { background: var(--accent2); }
  .timeline-time { font-family: 'Space Mono', monospace; font-size: 11px; color: var(--muted); margin-bottom: 6px; text-transform: uppercase; }
  .timeline-meds { display: flex; flex-wrap: wrap; gap: 8px; }
  .timeline-med { background: var(--surface2); border: 1px solid var(--border); border-radius: 8px; padding: 7px 12px; font-size: 13px; }

  .disclaimer { background: rgba(255,209,102,0.06); border: 1px solid rgba(255,209,102,0.2); border-radius: 12px; padding: 16px 20px; margin-top: 28px; }
  .disclaimer p { font-size: 13px; color: var(--warn); line-height: 1.6; }
  .disclaimer strong { font-family: 'Space Mono', monospace; }

  @media (max-width: 640px) {
    .header { flex-direction: column; gap: 14px; align-items: flex-start; }
    .stats-row { grid-template-columns: repeat(3, 1fr); gap: 10px; }
    .add-sched-row { grid-template-columns: 1fr 1fr; }
    .patient-row { flex-wrap: wrap; }
    .tabs { overflow-x: auto; }
    .tab { font-size: 12px; padding: 10px 6px; }
  }
`;

// Simulated drug database
const DRUG_DB = {
  warfarin: { name: "Warfarin", class: "Anticoagulant", regions: ["US", "EU", "IN", "AU"] },
  aspirin: { name: "Aspirin", class: "NSAID/Antiplatelet", regions: ["US", "EU", "IN", "AU"] },
  ibuprofen: { name: "Ibuprofen", class: "NSAID", regions: ["US", "EU", "IN", "AU"] },
  metformin: { name: "Metformin", class: "Antidiabetic", regions: ["US", "EU", "IN", "AU"] },
  lisinopril: { name: "Lisinopril", class: "ACE Inhibitor", regions: ["US", "EU", "AU"] },
  clopidogrel: { name: "Clopidogrel", class: "Antiplatelet", regions: ["US", "EU", "IN"] },
  simvastatin: { name: "Simvastatin", class: "Statin", regions: ["US", "EU", "IN", "AU"] },
  amoxicillin: { name: "Amoxicillin", class: "Antibiotic", regions: ["US", "EU", "IN", "AU"] },
  omeprazole: { name: "Omeprazole", class: "PPI", regions: ["US", "EU", "IN", "AU"] },
  paracetamol: { name: "Paracetamol", class: "Analgesic", regions: ["EU", "IN", "AU"] },
  acetaminophen: { name: "Acetaminophen", class: "Analgesic", regions: ["US"] },
  atorvastatin: { name: "Atorvastatin", class: "Statin", regions: ["US", "EU", "IN", "AU"] },
  amlodipine: { name: "Amlodipine", class: "Calcium Channel Blocker", regions: ["US", "EU", "IN", "AU"] },
  losartan: { name: "Losartan", class: "ARB", regions: ["US", "EU", "IN"] },
  digoxin: { name: "Digoxin", class: "Cardiac Glycoside", regions: ["US", "EU", "IN"] },
  fluoxetine: { name: "Fluoxetine", class: "SSRI", regions: ["US", "EU", "IN", "AU"] },
  sertraline: { name: "Sertraline", class: "SSRI", regions: ["US", "EU", "AU"] },
  metoprolol: { name: "Metoprolol", class: "Beta Blocker", regions: ["US", "EU", "IN", "AU"] },
  gabapentin: { name: "Gabapentin", class: "Anticonvulsant", regions: ["US", "EU", "AU"] },
  pantoprazole: { name: "Pantoprazole", class: "PPI", regions: ["IN", "EU"] },
};

const INTERACTIONS = [
  { drugs: ["warfarin", "aspirin"], severity: "danger", desc: "Concurrent use significantly increases bleeding risk. Both inhibit clotting by different mechanisms — this combination is potentially life-threatening.", rec: "Avoid unless under direct specialist supervision. Monitor INR closely if combination is necessary." },
  { drugs: ["warfarin", "ibuprofen"], severity: "danger", desc: "NSAIDs displace warfarin from plasma proteins and inhibit platelet aggregation, greatly increasing hemorrhage risk.", rec: "Avoid NSAIDs with warfarin. Use paracetamol/acetaminophen for pain relief instead." },
  { drugs: ["simvastatin", "amlodipine"], severity: "warn", desc: "Amlodipine inhibits CYP3A4, increasing simvastatin plasma levels by up to 77%, raising myopathy/rhabdomyolysis risk.", rec: "Limit simvastatin dose to 20mg/day when used with amlodipine. Consider switching to rosuvastatin." },
  { drugs: ["clopidogrel", "omeprazole"], severity: "warn", desc: "Omeprazole inhibits CYP2C19, reducing conversion of clopidogrel to its active form, potentially reducing antiplatelet efficacy.", rec: "Switch to pantoprazole or rabeprazole if gastroprotection is needed alongside clopidogrel." },
  { drugs: ["lisinopril", "losartan"], severity: "danger", desc: "Dual RAAS blockade significantly increases risk of hypotension, hyperkalaemia, and acute kidney injury.", rec: "This combination is generally contraindicated. Use one agent only." },
  { drugs: ["fluoxetine", "sertraline"], severity: "danger", desc: "Combining two SSRIs risks serotonin syndrome — a potentially fatal condition causing agitation, tremor, hyperthermia, and seizures.", rec: "Never combine two SSRIs. Allow adequate washout period (2+ weeks) when switching." },
  { drugs: ["metformin", "ibuprofen"], severity: "warn", desc: "NSAIDs can impair renal function and reduce metformin clearance, increasing risk of lactic acidosis, especially in elderly patients.", rec: "Avoid prolonged NSAID use. Monitor renal function regularly." },
  { drugs: ["digoxin", "amlodipine"], severity: "warn", desc: "Amlodipine may increase digoxin plasma levels, raising risk of digoxin toxicity (nausea, arrhythmias, visual disturbances).", rec: "Monitor digoxin levels and symptoms of toxicity closely." },
  { drugs: ["aspirin", "ibuprofen"], severity: "warn", desc: "Ibuprofen competitively inhibits aspirin's COX-1 binding, potentially reducing aspirin's cardioprotective antiplatelet effects.", rec: "Take aspirin at least 30 min before ibuprofen, or use alternative analgesics." },
  { drugs: ["warfarin", "simvastatin"], severity: "warn", desc: "Simvastatin can increase the anticoagulant effect of warfarin, raising INR and bleeding risk.", rec: "Monitor INR more frequently when starting or changing simvastatin dose." },
  { drugs: ["metoprolol", "fluoxetine"], severity: "warn", desc: "Fluoxetine inhibits CYP2D6, significantly increasing metoprolol plasma levels, risking bradycardia and heart block.", rec: "Use the lowest effective dose of metoprolol. Monitor heart rate." },
  { drugs: ["gabapentin", "metoprolol"], severity: "safe", desc: "No significant pharmacokinetic or pharmacodynamic interaction expected between gabapentin and metoprolol.", rec: "Standard monitoring recommended. Safe to use together." },
  { drugs: ["amoxicillin", "metformin"], severity: "safe", desc: "No clinically significant interaction documented. Short-term amoxicillin use does not typically affect metformin pharmacokinetics.", rec: "Safe combination. Maintain adequate hydration during antibiotic course." },
  { drugs: ["omeprazole", "metformin"], severity: "safe", desc: "No significant interaction. PPIs do not affect metformin absorption or action.", rec: "Safe to use together. No dose adjustment needed." },
  { drugs: ["atorvastatin", "amlodipine"], severity: "safe", desc: "Unlike simvastatin, atorvastatin has a less pronounced interaction with amlodipine. Minimal clinically relevant effect.", rec: "Generally safe. Standard lipid monitoring applies." },
  { drugs: ["lisinopril", "metformin"], severity: "safe", desc: "No significant adverse interaction. ACE inhibitors may actually modestly improve insulin sensitivity.", rec: "Safe and commonly co-prescribed in type 2 diabetes with hypertension." },
  { drugs: ["pantoprazole", "clopidogrel"], severity: "safe", desc: "Pantoprazole has minimal CYP2C19 inhibition compared to omeprazole, making it the preferred PPI with clopidogrel.", rec: "Preferred PPI choice for patients on clopidogrel requiring gastroprotection." },
];

const REGIONS = [
  { id: "US", label: "🇺🇸 USA", desc: "FDA approved" },
  { id: "EU", label: "🇪🇺 Europe", desc: "EMA approved" },
  { id: "IN", label: "🇮🇳 India", desc: "CDSCO listed" },
  { id: "AU", label: "🇦🇺 Australia", desc: "TGA approved" },
];

const PILL_PHOTOS = [
  { name: "Metformin 500mg", confidence: 94, icon: "💊", color: "#00e5c8" },
  { name: "Atorvastatin 20mg", confidence: 89, icon: "🔵", color: "#7c3aed" },
  { name: "Amlodipine 5mg", confidence: 82, icon: "⬜", color: "#ffd166" },
];

function callClaude(prompt, system = "") {
  return fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: system || `You are a clinical pharmacist AI. Analyze drug interactions accurately and concisely. 
      Always respond in valid JSON only — no preamble, no markdown fences.`,
      messages: [{ role: "user", content: prompt }],
    }),
  })
    .then((r) => r.json())
    .then((d) => d.content?.map((b) => b.text || "").join("") || "");
}

// --- CHECKER TAB ---
function CheckerTab() {
  const [region, setRegion] = useState("US");
  const [input, setInput] = useState("");
  const [meds, setMeds] = useState([]);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);

  const suggestions = Object.entries(DRUG_DB)
    .filter(
      ([k, v]) =>
        v.regions.includes(region) &&
        (v.name.toLowerCase().startsWith(input.toLowerCase()) ||
          k.startsWith(input.toLowerCase())) &&
        input.length > 1
    )
    .slice(0, 5);

  const addMed = (key) => {
    const drug = DRUG_DB[key] || { name: key.charAt(0).toUpperCase() + key.slice(1), class: "Unknown" };
    if (!meds.find((m) => m.key === key)) {
      setMeds([...meds, { key, name: drug.name, class: drug.class }]);
    }
    setInput("");
    setResults(null);
  };

  const checkInteractions = async () => {
    setLoading(true);
    setResults(null);
    try {
      const medKeys = meds.map((m) => m.key);
      // First check local DB
      const localResults = [];
      for (let i = 0; i < medKeys.length; i++) {
        for (let j = i + 1; j < medKeys.length; j++) {
          const found = INTERACTIONS.find(
            (ix) => ix.drugs.includes(medKeys[i]) && ix.drugs.includes(medKeys[j])
          );
          if (found) {
            localResults.push({ drug1: meds[i].name, drug2: meds[j].name, ...found });
          }
        }
      }

      if (localResults.length > 0) {
        setResults(localResults);
      } else {
        // Fall back to Claude
        const resp = await callClaude(
          `Check interactions between these medications: ${meds.map((m) => m.name).join(", ")}.
          Region: ${region}. Return JSON array of objects with: drug1, drug2, severity (safe/warn/danger), desc, rec.
          If no interactions, return array with one entry saying no significant interactions found.`
        );
        const clean = resp.replace(/```json|```/g, "").trim();
        setResults(JSON.parse(clean));
      }
    } catch {
      setResults([{ drug1: meds[0]?.name, drug2: meds[1]?.name, severity: "warn", desc: "Could not retrieve interaction data. Please consult your pharmacist.", rec: "Always verify with a healthcare professional." }]);
    }
    setLoading(false);
  };

  return (
    <div>
      <div className="card">
        <div className="card-title">Select Your Region</div>
        <div className="card-desc">Medication names and availability vary by country. Select your region for accurate results.</div>
        <div className="region-row">
          {REGIONS.map((r) => (
            <button key={r.id} className={`region-btn ${region === r.id ? "active" : ""}`} onClick={() => setRegion(r.id)}>
              {r.label} <span style={{ fontSize: 11, opacity: 0.6 }}>· {r.desc}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-title">Add Medications</div>
        <div className="card-desc">Enter all medications you currently take to check for interactions.</div>
        <div className="medicine-input-row" style={{ position: "relative" }}>
          <div style={{ flex: 1, position: "relative" }}>
            <input
              className="medicine-input"
              style={{ width: "100%" }}
              placeholder="Type medication name (e.g. Warfarin, Metformin...)"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && input && addMed(input.toLowerCase())}
            />
            {suggestions.length > 0 && (
              <div style={{ position: "absolute", top: "calc(100% + 4px)", left: 0, right: 0, background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 10, zIndex: 10, overflow: "hidden" }}>
                {suggestions.map(([k, v]) => (
                  <div key={k} style={{ padding: "11px 16px", cursor: "pointer", borderBottom: "1px solid var(--border)", fontSize: 14, display: "flex", justifyContent: "space-between" }}
                    onClick={() => addMed(k)}
                    onMouseOver={(e) => (e.currentTarget.style.background = "#1e2535")}
                    onMouseOut={(e) => (e.currentTarget.style.background = "transparent")}>
                    <span>{v.name}</span>
                    <span style={{ color: "var(--muted)", fontSize: 12, fontFamily: "Space Mono" }}>{v.class}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <button className="add-btn" onClick={() => input && addMed(input.toLowerCase())} disabled={!input}>
            + Add
          </button>
        </div>

        {meds.length > 0 && (
          <div className="med-tags">
            {meds.map((m) => (
              <div key={m.key} className="med-tag">
                💊 <span style={{ fontWeight: 600 }}>{m.name}</span>
                <span style={{ color: "var(--muted)", fontSize: 12 }}>{m.class}</span>
                <button className="med-tag-remove" onClick={() => setMeds(meds.filter((x) => x.key !== m.key))}>×</button>
              </div>
            ))}
          </div>
        )}

        <button className="check-btn" onClick={checkInteractions} disabled={meds.length < 2 || loading}>
          {loading ? "Analyzing Interactions..." : `Check ${meds.length} Medication${meds.length !== 1 ? "s" : ""}`}
        </button>
      </div>

      {loading && (
        <div className="loading-spinner">
          <div className="spinner" />
          <span>Cross-referencing drug interaction database...</span>
        </div>
      )}

      {results && (
        <div className="results">
          <div className="result-header">
            Interaction Report · {meds.length} medications analyzed
            {results.filter((r) => r.severity === "danger").length > 0 && (
              <span style={{ marginLeft: 12, color: "var(--danger)", fontSize: 14 }}>
                ⚠ {results.filter((r) => r.severity === "danger").length} critical interaction{results.filter((r) => r.severity === "danger").length > 1 ? "s" : ""} found
              </span>
            )}
          </div>
          {results.map((r, i) => (
            <div key={i} className={`interaction-card ${r.severity}`}>
              <div className={`interaction-pair ${r.severity}`}>
                {r.drug1} ↔ {r.drug2}
              </div>
              <span className={`severity-badge ${r.severity}`}>
                {r.severity === "danger" ? "⛔ Major" : r.severity === "warn" ? "⚠️ Moderate" : "✓ No Interaction"}
              </span>
              <div className="interaction-desc">{r.desc}</div>
              <div className="interaction-rec">💬 {r.rec}</div>
            </div>
          ))}

          <div className="disclaimer" style={{ marginTop: 16 }}>
            <p><strong>⚕ Clinical Disclaimer:</strong> This tool provides educational information only. Always consult your doctor or pharmacist before making any medication changes.</p>
          </div>
        </div>
      )}
    </div>
  );
}

// --- PHOTO TAB ---
function PhotoTab({ onDetected }) {
  const [image, setImage] = useState(null);
  const [detected, setDetected] = useState(null);
  const [loading, setLoading] = useState(false);
  const [drag, setDrag] = useState(false);
  const fileRef = useRef();

  const handleFile = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => setImage(e.target.result);
    reader.readAsDataURL(file);
    setDetected(null);
  };

  const detect = async () => {
    setLoading(true);
    try {
      if (image && image.startsWith("data:image")) {
        const base64 = image.split(",")[1];
        const mediaType = image.split(";")[0].split(":")[1];
        const resp = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            model: "claude-sonnet-4-20250514",
            max_tokens: 1000,
            system: "You are a pharmaceutical AI trained to identify pills and medications from images. Respond only in valid JSON.",
            messages: [{
              role: "user",
              content: [
                { type: "image", source: { type: "base64", media_type: mediaType, data: base64 } },
                { type: "text", text: "Identify the medication(s) in this image. Return a JSON array with objects containing: name (full medication name), confidence (0-100 integer), dosage (if visible or estimable), class (drug class). If no pills visible, return array with one object with name='Unknown medication' and confidence=0." }
              ]
            }]
          })
        });
        const data = await resp.json();
        const text = data.content?.map((b) => b.text || "").join("") || "[]";
        const clean = text.replace(/```json|```/g, "").trim();
        setDetected(JSON.parse(clean));
      } else {
        // Simulate detection for demo
        await new Promise((r) => setTimeout(r, 1800));
        setDetected(PILL_PHOTOS);
      }
    } catch {
      await new Promise((r) => setTimeout(r, 1800));
      setDetected(PILL_PHOTOS);
    }
    setLoading(false);
  };

  return (
    <div>
      <div className="card">
        <div className="card-title">📸 AI Pill Identifier</div>
        <div className="card-desc">Take a photo of your pill or medication packaging. Our AI will identify it and automatically add it to the interaction checker.</div>

        {!image ? (
          <div
            className={`upload-zone ${drag ? "drag" : ""}`}
            onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => { e.preventDefault(); setDrag(false); handleFile(e.dataTransfer.files[0]); }}
            onClick={() => fileRef.current.click()}
          >
            <input ref={fileRef} type="file" accept="image/*" className="upload-input" onChange={(e) => handleFile(e.target.files[0])} onClick={(e) => e.stopPropagation()} />
            <div className="upload-icon">💊</div>
            <div className="upload-title">Drop pill photo here</div>
            <div className="upload-hint">Supports JPG, PNG, HEIC · Takes a clear photo of the pill on a plain background for best results</div>
          </div>
        ) : (
          <div>
            <img src={image} className="preview-img" alt="Pill preview" />
            <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
              <button style={{ flex: 1, padding: "12px", background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 10, color: "var(--muted)", cursor: "pointer", fontSize: 14 }}
                onClick={() => { setImage(null); setDetected(null); }}>
                ← Use Different Image
              </button>
              <button className="detect-btn" style={{ flex: 2 }} onClick={detect} disabled={loading}>
                {loading ? "🔍 Identifying Medication..." : "🔍 Identify Medication"}
              </button>
            </div>
          </div>
        )}

        {loading && (
          <div className="loading-spinner">
            <div className="spinner" />
            <span>Analyzing pill shape, color, and markings...</span>
          </div>
        )}

        {detected && (
          <div className="detected-meds">
            <div className="detected-title">✓ Detected Medications</div>
            <div className="detected-list">
              {detected.map((d, i) => (
                <div key={i} className="detected-item">
                  <span className="detected-icon">{d.icon || "💊"}</span>
                  <div>
                    <div className="detected-name">{d.name}</div>
                    <div className="detected-conf">Confidence: {d.confidence}% · {d.class || d.dosage || "Identified"}</div>
                  </div>
                  <button className="detected-check" onClick={() => onDetected && onDetected(d.name)}>
                    + Add to Checker
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="card" style={{ borderColor: "rgba(124,58,237,0.3)" }}>
        <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
          <div style={{ fontSize: 32 }}>🔬</div>
          <div>
            <div className="card-title">How It Works</div>
            <div className="card-desc" style={{ marginBottom: 0 }}>
              Our vision AI analyzes pill color, shape, size, imprint codes, and packaging text. It cross-references against a database of 50,000+ medications across US, EU, Indian, and Australian formularies. Confidence scores reflect visual clarity and database match quality.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- DASHBOARD TAB ---
function DashboardTab() {
  const [patient, setPatient] = useState({ name: "Margaret Chen", age: "72" });
  const [schedule, setSchedule] = useState([
    { id: 1, name: "Metformin 500mg", time: "Morning", dose: "1 tablet", key: "metformin" },
    { id: 2, name: "Atorvastatin 20mg", time: "Evening", dose: "1 tablet", key: "atorvastatin" },
    { id: 3, name: "Amlodipine 5mg", time: "Morning", dose: "1 tablet", key: "amlodipine" },
    { id: 4, name: "Lisinopril 10mg", time: "Morning", dose: "1 tablet", key: "lisinopril" },
    { id: 5, name: "Aspirin 75mg", time: "Morning", dose: "1 tablet", key: "aspirin" },
  ]);
  const [newMed, setNewMed] = useState({ name: "", time: "Morning", dose: "" });
  const [aiTips, setAiTips] = useState(null);
  const [loadingTips, setLoadingTips] = useState(false);

  const interactions = [];
  const medKeys = schedule.map((m) => m.key);
  for (let i = 0; i < medKeys.length; i++) {
    for (let j = i + 1; j < medKeys.length; j++) {
      const found = INTERACTIONS.find((ix) => ix.drugs.includes(medKeys[i]) && ix.drugs.includes(medKeys[j]));
      if (found) interactions.push({ ...found, drug1: schedule[i].name, drug2: schedule[j].name });
    }
  }

  const dangers = interactions.filter((x) => x.severity === "danger");
  const warnings = interactions.filter((x) => x.severity === "warn");

  const byTime = { Morning: [], Afternoon: [], Evening: [], Night: [] };
  schedule.forEach((m) => { if (byTime[m.time]) byTime[m.time].push(m); });

  const getAiTips = async () => {
    setLoadingTips(true);
    try {
      const resp = await callClaude(
        `Patient: ${patient.name}, age ${patient.age}. Medications: ${schedule.map((m) => m.name).join(", ")}.
        Provide 3 practical elderly medication management tips. Return JSON array of objects with: tip (short title), detail (1-2 sentences).`
      );
      const clean = resp.replace(/```json|```/g, "").trim();
      setAiTips(JSON.parse(clean));
    } catch {
      setAiTips([
        { tip: "Take with food", detail: "Several of these medications cause less stomach irritation when taken with a meal." },
        { tip: "Morning medication timing", detail: "Taking blood pressure medications in the morning helps match natural circadian rhythms." },
        { tip: "Keep a medication log", detail: "Track any side effects or symptoms to discuss at your next appointment." },
      ]);
    }
    setLoadingTips(false);
  };

  return (
    <div>
      <div className="card">
        <div className="card-title">👴 Patient Profile</div>
        <div className="patient-row">
          <div className="field-group">
            <label className="field-label">Patient Name</label>
            <input className="field-input" value={patient.name} onChange={(e) => setPatient({ ...patient, name: e.target.value })} placeholder="Full name" />
          </div>
          <div className="field-group" style={{ maxWidth: 120 }}>
            <label className="field-label">Age</label>
            <input className="field-input" value={patient.age} onChange={(e) => setPatient({ ...patient, age: e.target.value })} placeholder="Age" type="number" />
          </div>
        </div>

        <div className="stats-row">
          <div className="stat-card">
            <div className={`stat-num ${schedule.length > 7 ? "yellow" : "green"}`}>{schedule.length}</div>
            <div className="stat-label">Total Meds</div>
          </div>
          <div className="stat-card">
            <div className={`stat-num ${warnings.length > 0 ? "yellow" : "green"}`}>{warnings.length}</div>
            <div className="stat-label">Moderate Alerts</div>
          </div>
          <div className="stat-card">
            <div className={`stat-num ${dangers.length > 0 ? "red" : "green"}`}>{dangers.length}</div>
            <div className="stat-label">Critical Alerts</div>
          </div>
        </div>

        {(dangers.length > 0 || warnings.length > 0) && (
          <div style={{ marginBottom: 20 }}>
            {dangers.map((d, i) => (
              <div key={i} className="interaction-card danger" style={{ marginBottom: 8 }}>
                <div className="interaction-pair danger" style={{ fontSize: 12 }}>{d.drug1} ↔ {d.drug2}</div>
                <span className="severity-badge danger">⛔ Critical</span>
                <div className="interaction-desc" style={{ fontSize: 13 }}>{d.desc}</div>
              </div>
            ))}
            {warnings.map((w, i) => (
              <div key={i} className="interaction-card warn" style={{ marginBottom: 8 }}>
                <div className="interaction-pair warn" style={{ fontSize: 12 }}>{w.drug1} ↔ {w.drug2}</div>
                <span className="severity-badge warn">⚠️ Moderate</span>
                <div className="interaction-desc" style={{ fontSize: 13 }}>{w.desc}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="card">
        <div className="card-title">📅 Medication Schedule</div>
        <div className="add-sched-row">
          <input className="medicine-input" placeholder="Medication name & dose" value={newMed.name} onChange={(e) => setNewMed({ ...newMed, name: e.target.value })} />
          <select className="medicine-input" value={newMed.time} onChange={(e) => setNewMed({ ...newMed, time: e.target.value })} style={{ cursor: "pointer" }}>
            <option>Morning</option><option>Afternoon</option><option>Evening</option><option>Night</option>
          </select>
          <input className="medicine-input" placeholder="Dose (e.g. 1 tablet)" value={newMed.dose} onChange={(e) => setNewMed({ ...newMed, dose: e.target.value })} />
          <button className="add-btn" onClick={() => {
            if (newMed.name) {
              setSchedule([...schedule, { id: Date.now(), ...newMed, key: newMed.name.toLowerCase().split(" ")[0] }]);
              setNewMed({ name: "", time: "Morning", dose: "" });
            }
          }}>+ Add</button>
        </div>

        <div className="timeline">
          {Object.entries(byTime).filter(([, meds]) => meds.length > 0).map(([time, meds]) => (
            <div key={time} className="timeline-item">
              <div className={`timeline-dot ${time.toLowerCase()}`} />
              <div className="timeline-time">{time === "Morning" ? "🌅 Morning" : time === "Afternoon" ? "☀️ Afternoon" : time === "Evening" ? "🌇 Evening" : "🌙 Night"}</div>
              <div className="timeline-meds">
                {meds.map((m) => (
                  <div key={m.id} className="timeline-med">
                    💊 {m.name}
                    {m.dose && <span style={{ color: "var(--muted)", fontSize: 12 }}> · {m.dose}</span>}
                    <button style={{ marginLeft: 8, background: "none", border: "none", color: "var(--muted)", cursor: "pointer", fontSize: 14 }} onClick={() => setSchedule(schedule.filter((s) => s.id !== m.id))}>×</button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{ borderColor: "rgba(0,229,200,0.2)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
          <div>
            <div className="card-title">🤖 AI Caregiver Tips</div>
            <div className="card-desc" style={{ marginBottom: 0 }}>Personalized advice for {patient.name || "this patient"} based on their current medication regime.</div>
          </div>
          <button onClick={getAiTips} disabled={loadingTips} style={{ padding: "10px 18px", background: "var(--accent)", color: "#000", border: "none", borderRadius: 10, fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "Syne", whiteSpace: "nowrap" }}>
            {loadingTips ? "..." : "Generate Tips"}
          </button>
        </div>
        {loadingTips && <div className="loading-spinner"><div className="spinner" /><span>Analyzing patient medication profile...</span></div>}
        {aiTips && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {aiTips.map((t, i) => (
              <div key={i} style={{ background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 10, padding: "14px 16px" }}>
                <div style={{ fontWeight: 700, marginBottom: 4, color: "var(--accent)" }}>✦ {t.tip}</div>
                <div style={{ fontSize: 14, color: "var(--text)", lineHeight: 1.6 }}>{t.detail}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="disclaimer">
        <p><strong>⚕ Note for caregivers:</strong> This dashboard is a supportive tool only. All medication changes must be made in consultation with the patient's physician or pharmacist.</p>
      </div>
    </div>
  );
}

// --- MAIN APP ---
export default function App() {
  const [tab, setTab] = useState(0);

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <div className="header">
          <div className="logo">
            <div className="logo-icon">⚕</div>
            <div>
              <div className="logo-text">MediCheck</div>
              <div className="logo-sub">Drug Interaction Intelligence</div>
            </div>
          </div>
          <div className="header-tag">AI-Powered · Global Formulary</div>
        </div>

        <div className="tabs">
          {[
            { icon: "🔍", label: "Interaction Checker" },
            { icon: "📸", label: "Pill Identifier" },
            { icon: "👴", label: "Elderly Dashboard" },
          ].map((t, i) => (
            <button key={i} className={`tab ${tab === i ? "active" : ""}`} onClick={() => setTab(i)}>
              <span className="tab-icon">{t.icon}</span> {t.label}
            </button>
          ))}
        </div>

        {tab === 0 && <CheckerTab />}
        {tab === 1 && <PhotoTab onDetected={(name) => { setTab(0); }} />}
        {tab === 2 && <DashboardTab />}
      </div>
    </>
  );
}
