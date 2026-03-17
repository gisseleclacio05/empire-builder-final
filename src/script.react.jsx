import React, { useState, useEffect, useMemo } from 'react';

const TODAY = new Date("2026-03-17");

const CONFIG = {
  moveout: { title: "🏠 Phase 1: Move Out", start: "2026-03-18", end: "2026-05-27", color: "#6366f1", target: 200000, income: 32500 },
  slayer: { title: "⚔️ Phase 2: Debt Slayer", start: "2026-06-03", end: "2026-08-26", color: "#f43f5e", target: 300000, income: 32500 },
  harbour: { title: "🌿 Phase 3: Harbour Move", start: "2026-09-02", end: "2026-12-30", color: "#10b981", target: 200000, income: 32500 },
  efund: { title: "🛡️ Phase 4: EF Challenge", start: "2027-01-06", end: "2027-08-11", color: "#06b6d4", target: 700000, income: 35000 },
  wealth: { title: "💎 Phase 5: 2033 Wealth", start: "2028-04-05", end: "2033-12-28", color: "#f59e0b", target: 0, income: 35000 }
};

const P1_RAW = [
  { d: "Mar 18, 2026", i: ["Car OR (Last 3)", "Meds & Therapy", "Ambag"], c: [20500, 3000, 1500] },
  { d: "Mar 25, 2026", i: ["Tirze", "Insurance", "Meds & Therapy", "Ambag", "Collectibles"], c: [5000, 10000, 3000, 1500, 6000] },
  { d: "Apr 01, 2026", i: ["Bank Loan", "St Peter", "Meds & Therapy", "Car PMS", "Ambag"], c: [9050, 1800, 3000, 10000, 1500] },
  { d: "Apr 08, 2026", i: ["Meds & Therapy", "Ambag", "Tirze"], c: [3000, 1500, 5000] },
  { d: "Apr 15, 2026", i: ["Meds & Therapy", "Ambag", "Kuryente", "Car OR (Last 2)"], c: [3000, 1500, 4000, 20500] },
  { d: "Apr 22, 2026", i: ["Insurance", "Meds & Therapy", "Ambag"], c: [10000, 3000, 1500] },
  { d: "Apr 29, 2026", i: ["Insurance", "Meds & Therapy", "Ambag", "Collectibles"], c: [10000, 3000, 1500, 6350] },
  { d: "May 06, 2026", i: ["Bank Loan", "St Peter", "Meds & Therapy", "Car PMS", "Ambag"], c: [9050, 1800, 3000, 10000, 1500] },
  { d: "May 13, 2026", i: ["Meds & Therapy", "Ambag", "Tirze"], c: [3000, 1500, 5000] },
  { d: "May 20, 2026", i: ["Meds & Therapy", "Kuryente", "Car OR (Final)", "Ambag"], c: [3000, 4000, 20500, 1500] },
  { d: "May 27, 2026", i: ["Insurance", "Meds & Therapy", "Ambag", "Collectibles"], c: [10000, 3000, 1500, 4350] }
];

export default function App() {
  const [checked, setChecked] = useState(() => JSON.parse(localStorage.getItem('emp_v33_chk') || '{}'));
  const [goals, setGoals] = useState(() => JSON.parse(localStorage.getItem('emp_v33_goals') || '{}'));
  const [openPhase, setOpenPhase] = useState('moveout');

  useEffect(() => { localStorage.setItem('emp_v33_chk', JSON.stringify(checked)); }, [checked]);
  useEffect(() => { localStorage.setItem('emp_v33_goals', JSON.stringify(goals)); }, [goals]);

  const { phaseData, walletTotal, totalWealth } = useMemo(() => {
    const output = {};
    let runningWallet = 0;
    let runningWealth = 0;

    Object.keys(CONFIG).forEach(pid => {
      const p = CONFIG[pid];
      const eD = new Date(p.end);
      const weeks = [];
      let cur = new Date(p.start), i = 0;

      while (cur <= eD) {
        let itms = [];
        let csts = [];
        let wealthIdx = [], walletIdx = [], collectibleIdx = [];
        const cyc = i % 4; 
        const gKey = `goal-${pid}-${i}`;

        if (pid !== 'moveout') { itms.push("Food & Gas", "Meds & Therapy"); csts.push(5000, 3000); }
        if (cur >= new Date("2026-03-18") && cur <= new Date("2026-05-27")) { itms.push("Tablet Amort"); csts.push(1000); }

        if (pid === 'moveout') {
          if (P1_RAW[i]) P1_RAW[i].i.forEach((nm, idx) => { 
            itms.push(nm); csts.push(P1_RAW[i].c[idx]); 
            if (nm === "Collectibles") collectibleIdx.push(itms.length - 1);
          });
        } else if (pid === 'wealth') {
          if (cyc === 0) { itms.push("MP2 Investment", "Water/Wifi"); csts.push(20000, 3000); wealthIdx.push(itms.length-2); }
          else if (cyc === 1) { itms.push("Tirze", "Insurance", "UB Savings"); csts.push(5000, 10000, 10000); walletIdx.push(itms.length-1); }
          else if (cyc === 2) { itms.push("REITs", "Kuryente"); csts.push(20000, 4000); wealthIdx.push(itms.length-2); }
          else if (cyc === 3) { itms.push("Rent"); csts.push(22000); }
        } else {
          const isP4 = pid === 'efund';
          // Week 1: Loans & St Peter
          if (cyc === 0) { 
            if (cur < new Date("2027-02-01")) { itms.push("Bank Loan"); csts.push(9050); } 
            itms.push("St Peter"); csts.push(1800); 
          }
          // Week 2: Health & Rent
          else if (cyc === 1) { 
            itms.push("Tirze"); csts.push(5000); 
            if (!isP4) { itms.push("Rent"); csts.push(10000); } 
          }
          // Week 3: Insurance & Utilities (Kuryente/Wifi ONLY ONCE A MONTH)
          else if (cyc === 2) { 
            itms.push("Insurance", "Kuryente", "Water/Wifi"); csts.push(10000, 4000, 3000); 
          }
          // Week 4: Rent/Buffer
          else if (cyc === 3) { 
            if (isP4) { itms.push("Rent"); csts.push(22000); }
          }

          let fundName = pid === 'slayer' ? "Debt Slayer" : pid === 'harbour' ? "Harbour Fund" : pid === 'efund' ? "Emergency Fund" : "";
          if (fundName) {
            const defaultAmt = p.income - csts.reduce((a,b)=>a+b, 0);
            itms.push(fundName); 
            csts.push(goals[gKey] !== undefined ? goals[gKey] : Math.max(0, defaultAmt)); 
            wealthIdx.push(itms.length-1);
          }
        }

        weeks.push({ date: cur.toLocaleDateString('en-US', {month:'short', day:'numeric', year:'numeric'}), items: itms, costs: csts, wealthIdx, walletIdx, collectibleIdx, gKey, income: p.income });
        cur.setDate(cur.getDate() + 7); i++;
      }

      let totalGoal = p.target || 0, totalPaid = 0;
      weeks.forEach((w, wIdx) => {
        const wkPfx = `${pid}-${wIdx}`;
        let weeklyExpenseTotal = 0;
        let weeklyCollectibleBonus = 0;

        w.items.forEach((it, ii) => {
          if (checked[`${wkPfx}-${ii}`]) {
            if (w.collectibleIdx.includes(ii)) { weeklyCollectibleBonus += w.costs[ii]; runningWealth += w.costs[ii]; }
            else weeklyExpenseTotal += w.costs[ii];
          }
        });

        const adjInc = w.income + weeklyCollectibleBonus;
        if (weeklyExpenseTotal > adjInc) runningWallet -= (weeklyExpenseTotal - adjInc);

        w.items.forEach((it, ii) => {
          if (checked[`${wkPfx}-${ii}`]) {
            if (w.wealthIdx.includes(ii)) { totalPaid += w.costs[ii]; runningWealth += w.costs[ii]; }
            else if (w.walletIdx.includes(ii)) { runningWallet += w.costs[ii]; runningWealth += w.costs[ii]; }
          }
        });

        if (pid === 'moveout') {
           const allChecked = w.items.every((_, ii) => checked[`${wkPfx}-${ii}`]);
           if (allChecked) { 
             const surplus = Math.max(0, (w.income + weeklyCollectibleBonus) - w.costs.reduce((a,b) => w.collectibleIdx.includes(w.items.indexOf(w.items[w.costs.indexOf(b)])) ? a : a + b, 0));
             totalPaid += surplus; runningWealth += surplus; 
           }
        }
      });
      const daysLeft = Math.ceil((eD - TODAY) / (1000 * 60 * 60 * 24));
      output[pid] = { ...p, weeks, totalGoal, totalPaid, daysLeft, percent: Math.round((totalPaid/totalGoal)*100) || 0 };
    });
    return { phaseData: output, walletTotal: runningWallet, totalWealth: runningWealth };
  }, [checked, goals]);

  return (
    <div style={{ background: '#020617', minHeight: '100vh', color: '#f8fafc', fontFamily: 'sans-serif', paddingBottom: '30px' }}>
      <header style={{ textAlign: 'center', padding: '20px', background: '#0f172a', borderBottom: '3px solid #f59e0b', position: 'sticky', top: 0, zIndex: 100 }}>
        <h1 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 900 }}>EMPIRE COMMAND</h1>
        <div style={{ display: 'flex', gap: '10px', marginTop: '15px', justifyContent: 'center' }}>
          <div style={{ border: '1px solid #10b981', padding: '8px 15px', borderRadius: '12px', background: 'rgba(16,185,129,0.05)', flex: 1, maxWidth: '160px' }}>
            <p style={{ margin: 0, fontSize: '0.6rem', color: '#10b981' }}>TOTAL WEALTH</p>
            <p style={{ margin: 0, fontSize: '1.1rem', fontWeight: 900 }}>₱{totalWealth.toLocaleString()}</p>
          </div>
          <div style={{ border: '1px solid #38bdf8', padding: '8px 15px', borderRadius: '12px', background: 'rgba(56,189,248,0.05)', flex: 1, maxWidth: '160px' }}>
            <p style={{ margin: 0, fontSize: '0.6rem', color: '#38bdf8' }}>UB SAVINGS</p>
            <p style={{ margin: 0, fontSize: '1.1rem', fontWeight: 900, color: walletTotal < 0 ? '#f43f5e' : '#38bdf8' }}>₱{walletTotal.toLocaleString()}</p>
          </div>
        </div>
      </header>

      <div style={{ padding: '15px' }}>
        {Object.keys(phaseData).map(id => {
          const p = phaseData[id];
          const isActive = openPhase === id;
          return (
            <div key={id} style={{ marginBottom: '15px', borderRadius: '16px', border: '1px solid #334155', overflow: 'hidden' }}>
              <div onClick={() => setOpenPhase(isActive ? null : id)} style={{ background: p.color, padding: '15px', cursor: 'pointer' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 900 }}>{p.title}</h2>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.55rem', fontWeight: 900 }}>₱{p.income.toLocaleString()} /wk</div>
                    <div style={{ fontSize: '0.55rem', fontWeight: 900 }}>{p.daysLeft > 0 ? `${p.daysLeft}d LEFT` : "DONE"}</div>
                  </div>
                </div>
                {p.target > 0 && (
                  <div style={{ background: 'rgba(0,0,0,0.2)', padding: '10px', borderRadius: '10px', marginTop: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.6rem', fontWeight: 800 }}>
                      <span>PROGRESS: ₱{p.totalPaid.toLocaleString()}</span>
                      <span>TARGET: ₱{p.totalGoal.toLocaleString()}</span>
                    </div>
                    <div style={{ height: '6px', background: 'rgba(255,255,255,0.2)', borderRadius: '10px', marginTop: '5px', overflow: 'hidden' }}>
                      <div style={{ width: `${Math.min(p.percent, 100)}%`, height: '100%', background: '#10b981' }} />
                    </div>
                  </div>
                )}
              </div>

              {isActive && (
                <div style={{ background: '#0f172a', maxHeight: '450px', overflowY: 'auto' }}>
                  {p.weeks.map((w, wIdx) => {
                    const isNow = TODAY >= new Date(w.date) && TODAY < new Date(new Date(w.date).getTime() + 7 * 86400000);
                    let checkedExp = 0, checkedBonus = 0;
                    w.items.forEach((it, ii) => { 
                        if (checked[`${id}-${wIdx}-${ii}`]) {
                            if (it === "Collectibles") checkedBonus += w.costs[ii];
                            else checkedExp += w.costs[ii];
                        }
                    });
                    const adjInc = w.income + checkedBonus;
                    const isOver = checkedExp > adjInc;
                    return (
                      <div key={wIdx} style={{ padding: '12px', borderBottom: '1px solid #1e293b', background: isNow ? 'rgba(245,158,11,0.05)' : 'transparent' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                          <div>
                            <b style={{ fontSize: '0.75rem' }}>{w.date}</b>
                            <div style={{ fontSize: '0.6rem', color: isOver ? '#f43f5e' : '#10b981', fontWeight: 800 }}>
                               {isOver ? `⚠ OVERFLOW: ₱${(checkedExp - adjInc).toLocaleString()}` : `✓ BUFFER: ₱${(adjInc - checkedExp).toLocaleString()}`}
                            </div>
                          </div>
                        </div>
                        {w.items.map((it, iIdx) => {
                          const kid = `${id}-${wIdx}-${iIdx}`;
                          const isGoalInput = w.wealthIdx.includes(iIdx) && (id === 'slayer' || id === 'harbour' || id === 'efund');
                          const isG = w.wealthIdx.includes(iIdx); const isV = w.walletIdx.includes(iIdx);
                          const isCol = it === "Collectibles";
                          return (
                            <div key={kid} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '8px 0' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }} onClick={() => setChecked(v => ({...v, [kid]: !v[kid]}))}>
                                <input type="checkbox" checked={!!checked[kid]} readOnly style={{width:'18px', height:'18px'}} />
                                <span style={{ fontSize: '0.8rem', color: checked[kid] ? '#475569' : (isCol ? '#f59e0b' : isG ? '#10b981' : isV ? '#38bdf8' : '#cbd5e1') }}>
                                    {it} {isCol ? "💰" : isG ? "📈" : isV ? "💳" : ""}
                                </span>
                              </div>
                              {isGoalInput ? (
                                <div style={{ background: '#020617', padding: '2px 8px', borderRadius: '6px', border: '1px solid #10b981' }}>
                                  <input type="number" value={w.costs[iIdx]} onChange={(e) => setGoals(prev => ({...prev, [w.gKey]: parseInt(e.target.value) || 0}))} style={{ background: 'transparent', border: 'none', color: '#10b981', fontSize: '0.75rem', width: '65px', fontWeight: 'bold', outline: 'none' }} />
                                </div>
                              ) : <span style={{ fontSize: '0.7rem', color: isCol ? '#f59e0b' : '#64748b' }}>₱{w.costs[iIdx].toLocaleString()}</span>}
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}