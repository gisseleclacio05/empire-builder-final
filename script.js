function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
import React, { useState, useEffect, useMemo } from 'react';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
var TODAY = new Date("2026-03-17");
var CONFIG = {
  moveout: {
    title: "🏠 Phase 1: Move Out",
    start: "2026-03-18",
    end: "2026-05-27",
    color: "#6366f1",
    target: 200000,
    income: 32500
  },
  slayer: {
    title: "⚔️ Phase 2: Debt Slayer",
    start: "2026-06-03",
    end: "2026-08-26",
    color: "#f43f5e",
    target: 300000,
    income: 32500
  },
  harbour: {
    title: "🌿 Phase 3: Harbour Move",
    start: "2026-09-02",
    end: "2026-12-30",
    color: "#10b981",
    target: 200000,
    income: 32500
  },
  efund: {
    title: "🛡️ Phase 4: EF Challenge",
    start: "2027-01-06",
    end: "2027-08-11",
    color: "#06b6d4",
    target: 700000,
    income: 35000
  },
  wealth: {
    title: "💎 Phase 5: 2033 Wealth",
    start: "2028-04-05",
    end: "2033-12-28",
    color: "#f59e0b",
    target: 0,
    income: 35000
  }
};
var P1_RAW = [{
  d: "Mar 18, 2026",
  i: ["Car OR (Last 3)", "Meds & Therapy", "Ambag"],
  c: [20500, 3000, 1500]
}, {
  d: "Mar 25, 2026",
  i: ["Tirze", "Insurance", "Meds & Therapy", "Ambag", "Collectibles"],
  c: [5000, 10000, 3000, 1500, 6000]
}, {
  d: "Apr 01, 2026",
  i: ["Bank Loan", "St Peter", "Meds & Therapy", "Car PMS", "Ambag"],
  c: [9050, 1800, 3000, 10000, 1500]
}, {
  d: "Apr 08, 2026",
  i: ["Meds & Therapy", "Ambag", "Tirze"],
  c: [3000, 1500, 5000]
}, {
  d: "Apr 15, 2026",
  i: ["Meds & Therapy", "Ambag", "Kuryente", "Car OR (Last 2)"],
  c: [3000, 1500, 4000, 20500]
}, {
  d: "Apr 22, 2026",
  i: ["Insurance", "Meds & Therapy", "Ambag"],
  c: [10000, 3000, 1500]
}, {
  d: "Apr 29, 2026",
  i: ["Insurance", "Meds & Therapy", "Ambag", "Collectibles"],
  c: [10000, 3000, 1500, 6350]
}, {
  d: "May 06, 2026",
  i: ["Bank Loan", "St Peter", "Meds & Therapy", "Car PMS", "Ambag"],
  c: [9050, 1800, 3000, 10000, 1500]
}, {
  d: "May 13, 2026",
  i: ["Meds & Therapy", "Ambag", "Tirze"],
  c: [3000, 1500, 5000]
}, {
  d: "May 20, 2026",
  i: ["Meds & Therapy", "Kuryente", "Car OR (Final)", "Ambag"],
  c: [3000, 4000, 20500, 1500]
}, {
  d: "May 27, 2026",
  i: ["Insurance", "Meds & Therapy", "Ambag", "Collectibles"],
  c: [10000, 3000, 1500, 4350]
}];
export default function App() {
  var _useState = useState(function () {
      return JSON.parse(localStorage.getItem('emp_v33_chk') || '{}');
    }),
    _useState2 = _slicedToArray(_useState, 2),
    checked = _useState2[0],
    setChecked = _useState2[1];
  var _useState3 = useState(function () {
      return JSON.parse(localStorage.getItem('emp_v33_goals') || '{}');
    }),
    _useState4 = _slicedToArray(_useState3, 2),
    goals = _useState4[0],
    setGoals = _useState4[1];
  var _useState5 = useState('moveout'),
    _useState6 = _slicedToArray(_useState5, 2),
    openPhase = _useState6[0],
    setOpenPhase = _useState6[1];
  useEffect(function () {
    localStorage.setItem('emp_v33_chk', JSON.stringify(checked));
  }, [checked]);
  useEffect(function () {
    localStorage.setItem('emp_v33_goals', JSON.stringify(goals));
  }, [goals]);
  var _useMemo = useMemo(function () {
      var output = {};
      var runningWallet = 0;
      var runningWealth = 0;
      Object.keys(CONFIG).forEach(function (pid) {
        var p = CONFIG[pid];
        var eD = new Date(p.end);
        var weeks = [];
        var cur = new Date(p.start),
          i = 0;
        var _loop = function _loop() {
          var itms = [];
          var csts = [];
          var wealthIdx = [],
            walletIdx = [],
            collectibleIdx = [];
          var cyc = i % 4;
          var gKey = "goal-".concat(pid, "-").concat(i);
          if (pid !== 'moveout') {
            itms.push("Food & Gas", "Meds & Therapy");
            csts.push(5000, 3000);
          }
          if (cur >= new Date("2026-03-18") && cur <= new Date("2026-05-27")) {
            itms.push("Tablet Amort");
            csts.push(1000);
          }
          if (pid === 'moveout') {
            if (P1_RAW[i]) P1_RAW[i].i.forEach(function (nm, idx) {
              itms.push(nm);
              csts.push(P1_RAW[i].c[idx]);
              if (nm === "Collectibles") collectibleIdx.push(itms.length - 1);
            });
          } else if (pid === 'wealth') {
            if (cyc === 0) {
              itms.push("MP2 Investment", "Water/Wifi");
              csts.push(20000, 3000);
              wealthIdx.push(itms.length - 2);
            } else if (cyc === 1) {
              itms.push("Tirze", "Insurance", "UB Savings");
              csts.push(5000, 10000, 10000);
              walletIdx.push(itms.length - 1);
            } else if (cyc === 2) {
              itms.push("REITs", "Kuryente");
              csts.push(20000, 4000);
              wealthIdx.push(itms.length - 2);
            } else if (cyc === 3) {
              itms.push("Rent");
              csts.push(22000);
            }
          } else {
            var isP4 = pid === 'efund';
            // Week 1: Loans & St Peter
            if (cyc === 0) {
              if (cur < new Date("2027-02-01")) {
                itms.push("Bank Loan");
                csts.push(9050);
              }
              itms.push("St Peter");
              csts.push(1800);
            }
            // Week 2: Health & Rent
            else if (cyc === 1) {
              itms.push("Tirze");
              csts.push(5000);
              if (!isP4) {
                itms.push("Rent");
                csts.push(10000);
              }
            }
            // Week 3: Insurance & Utilities (Kuryente/Wifi ONLY ONCE A MONTH)
            else if (cyc === 2) {
              itms.push("Insurance", "Kuryente", "Water/Wifi");
              csts.push(10000, 4000, 3000);
            }
            // Week 4: Rent/Buffer
            else if (cyc === 3) {
              if (isP4) {
                itms.push("Rent");
                csts.push(22000);
              }
            }
            var fundName = pid === 'slayer' ? "Debt Slayer" : pid === 'harbour' ? "Harbour Fund" : pid === 'efund' ? "Emergency Fund" : "";
            if (fundName) {
              var defaultAmt = p.income - csts.reduce(function (a, b) {
                return a + b;
              }, 0);
              itms.push(fundName);
              csts.push(goals[gKey] !== undefined ? goals[gKey] : Math.max(0, defaultAmt));
              wealthIdx.push(itms.length - 1);
            }
          }
          weeks.push({
            date: cur.toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            }),
            items: itms,
            costs: csts,
            wealthIdx: wealthIdx,
            walletIdx: walletIdx,
            collectibleIdx: collectibleIdx,
            gKey: gKey,
            income: p.income
          });
          cur.setDate(cur.getDate() + 7);
          i++;
        };
        while (cur <= eD) {
          _loop();
        }
        var totalGoal = p.target || 0,
          totalPaid = 0;
        weeks.forEach(function (w, wIdx) {
          var wkPfx = "".concat(pid, "-").concat(wIdx);
          var weeklyExpenseTotal = 0;
          var weeklyCollectibleBonus = 0;
          w.items.forEach(function (it, ii) {
            if (checked["".concat(wkPfx, "-").concat(ii)]) {
              if (w.collectibleIdx.includes(ii)) {
                weeklyCollectibleBonus += w.costs[ii];
                runningWealth += w.costs[ii];
              } else weeklyExpenseTotal += w.costs[ii];
            }
          });
          var adjInc = w.income + weeklyCollectibleBonus;
          if (weeklyExpenseTotal > adjInc) runningWallet -= weeklyExpenseTotal - adjInc;
          w.items.forEach(function (it_0, ii_0) {
            if (checked["".concat(wkPfx, "-").concat(ii_0)]) {
              if (w.wealthIdx.includes(ii_0)) {
                totalPaid += w.costs[ii_0];
                runningWealth += w.costs[ii_0];
              } else if (w.walletIdx.includes(ii_0)) {
                runningWallet += w.costs[ii_0];
                runningWealth += w.costs[ii_0];
              }
            }
          });
          if (pid === 'moveout') {
            var allChecked = w.items.every(function (_, ii_1) {
              return checked["".concat(wkPfx, "-").concat(ii_1)];
            });
            if (allChecked) {
              var surplus = Math.max(0, w.income + weeklyCollectibleBonus - w.costs.reduce(function (a_0, b_0) {
                return w.collectibleIdx.includes(w.items.indexOf(w.items[w.costs.indexOf(b_0)])) ? a_0 : a_0 + b_0;
              }, 0));
              totalPaid += surplus;
              runningWealth += surplus;
            }
          }
        });
        var daysLeft = Math.ceil((eD - TODAY) / (1000 * 60 * 60 * 24));
        output[pid] = _objectSpread(_objectSpread({}, p), {}, {
          weeks: weeks,
          totalGoal: totalGoal,
          totalPaid: totalPaid,
          daysLeft: daysLeft,
          percent: Math.round(totalPaid / totalGoal * 100) || 0
        });
      });
      return {
        phaseData: output,
        walletTotal: runningWallet,
        totalWealth: runningWealth
      };
    }, [checked, goals]),
    phaseData = _useMemo.phaseData,
    walletTotal = _useMemo.walletTotal,
    totalWealth = _useMemo.totalWealth;
  return /*#__PURE__*/_jsxs("div", {
    style: {
      background: '#020617',
      minHeight: '100vh',
      color: '#f8fafc',
      fontFamily: 'sans-serif',
      paddingBottom: '30px'
    },
    children: [/*#__PURE__*/_jsxs("header", {
      style: {
        textAlign: 'center',
        padding: '20px',
        background: '#0f172a',
        borderBottom: '3px solid #f59e0b',
        position: 'sticky',
        top: 0,
        zIndex: 100
      },
      children: [/*#__PURE__*/_jsx("h1", {
        style: {
          margin: 0,
          fontSize: '1.2rem',
          fontWeight: 900
        },
        children: "EMPIRE COMMAND"
      }), /*#__PURE__*/_jsxs("div", {
        style: {
          display: 'flex',
          gap: '10px',
          marginTop: '15px',
          justifyContent: 'center'
        },
        children: [/*#__PURE__*/_jsxs("div", {
          style: {
            border: '1px solid #10b981',
            padding: '8px 15px',
            borderRadius: '12px',
            background: 'rgba(16,185,129,0.05)',
            flex: 1,
            maxWidth: '160px'
          },
          children: [/*#__PURE__*/_jsx("p", {
            style: {
              margin: 0,
              fontSize: '0.6rem',
              color: '#10b981'
            },
            children: "TOTAL WEALTH"
          }), /*#__PURE__*/_jsxs("p", {
            style: {
              margin: 0,
              fontSize: '1.1rem',
              fontWeight: 900
            },
            children: ["\u20B1", totalWealth.toLocaleString()]
          })]
        }), /*#__PURE__*/_jsxs("div", {
          style: {
            border: '1px solid #38bdf8',
            padding: '8px 15px',
            borderRadius: '12px',
            background: 'rgba(56,189,248,0.05)',
            flex: 1,
            maxWidth: '160px'
          },
          children: [/*#__PURE__*/_jsx("p", {
            style: {
              margin: 0,
              fontSize: '0.6rem',
              color: '#38bdf8'
            },
            children: "UB SAVINGS"
          }), /*#__PURE__*/_jsxs("p", {
            style: {
              margin: 0,
              fontSize: '1.1rem',
              fontWeight: 900,
              color: walletTotal < 0 ? '#f43f5e' : '#38bdf8'
            },
            children: ["\u20B1", walletTotal.toLocaleString()]
          })]
        })]
      })]
    }), /*#__PURE__*/_jsx("div", {
      style: {
        padding: '15px'
      },
      children: Object.keys(phaseData).map(function (id) {
        var p_0 = phaseData[id];
        var isActive = openPhase === id;
        return /*#__PURE__*/_jsxs("div", {
          style: {
            marginBottom: '15px',
            borderRadius: '16px',
            border: '1px solid #334155',
            overflow: 'hidden'
          },
          children: [/*#__PURE__*/_jsxs("div", {
            onClick: function onClick() {
              return setOpenPhase(isActive ? null : id);
            },
            style: {
              background: p_0.color,
              padding: '15px',
              cursor: 'pointer'
            },
            children: [/*#__PURE__*/_jsxs("div", {
              style: {
                display: 'flex',
                justifyContent: 'space-between'
              },
              children: [/*#__PURE__*/_jsx("h2", {
                style: {
                  margin: 0,
                  fontSize: '1.1rem',
                  fontWeight: 900
                },
                children: p_0.title
              }), /*#__PURE__*/_jsxs("div", {
                style: {
                  textAlign: 'right'
                },
                children: [/*#__PURE__*/_jsxs("div", {
                  style: {
                    fontSize: '0.55rem',
                    fontWeight: 900
                  },
                  children: ["\u20B1", p_0.income.toLocaleString(), " /wk"]
                }), /*#__PURE__*/_jsx("div", {
                  style: {
                    fontSize: '0.55rem',
                    fontWeight: 900
                  },
                  children: p_0.daysLeft > 0 ? "".concat(p_0.daysLeft, "d LEFT") : "DONE"
                })]
              })]
            }), p_0.target > 0 && /*#__PURE__*/_jsxs("div", {
              style: {
                background: 'rgba(0,0,0,0.2)',
                padding: '10px',
                borderRadius: '10px',
                marginTop: '10px'
              },
              children: [/*#__PURE__*/_jsxs("div", {
                style: {
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.6rem',
                  fontWeight: 800
                },
                children: [/*#__PURE__*/_jsxs("span", {
                  children: ["PROGRESS: \u20B1", p_0.totalPaid.toLocaleString()]
                }), /*#__PURE__*/_jsxs("span", {
                  children: ["TARGET: \u20B1", p_0.totalGoal.toLocaleString()]
                })]
              }), /*#__PURE__*/_jsx("div", {
                style: {
                  height: '6px',
                  background: 'rgba(255,255,255,0.2)',
                  borderRadius: '10px',
                  marginTop: '5px',
                  overflow: 'hidden'
                },
                children: /*#__PURE__*/_jsx("div", {
                  style: {
                    width: "".concat(Math.min(p_0.percent, 100), "%"),
                    height: '100%',
                    background: '#10b981'
                  }
                })
              })]
            })]
          }), isActive && /*#__PURE__*/_jsx("div", {
            style: {
              background: '#0f172a',
              maxHeight: '450px',
              overflowY: 'auto'
            },
            children: p_0.weeks.map(function (w_0, wIdx_0) {
              var isNow = TODAY >= new Date(w_0.date) && TODAY < new Date(new Date(w_0.date).getTime() + 7 * 86400000);
              var checkedExp = 0,
                checkedBonus = 0;
              w_0.items.forEach(function (it_1, ii_2) {
                if (checked["".concat(id, "-").concat(wIdx_0, "-").concat(ii_2)]) {
                  if (it_1 === "Collectibles") checkedBonus += w_0.costs[ii_2];else checkedExp += w_0.costs[ii_2];
                }
              });
              var adjInc_0 = w_0.income + checkedBonus;
              var isOver = checkedExp > adjInc_0;
              return /*#__PURE__*/_jsxs("div", {
                style: {
                  padding: '12px',
                  borderBottom: '1px solid #1e293b',
                  background: isNow ? 'rgba(245,158,11,0.05)' : 'transparent'
                },
                children: [/*#__PURE__*/_jsx("div", {
                  style: {
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '8px'
                  },
                  children: /*#__PURE__*/_jsxs("div", {
                    children: [/*#__PURE__*/_jsx("b", {
                      style: {
                        fontSize: '0.75rem'
                      },
                      children: w_0.date
                    }), /*#__PURE__*/_jsx("div", {
                      style: {
                        fontSize: '0.6rem',
                        color: isOver ? '#f43f5e' : '#10b981',
                        fontWeight: 800
                      },
                      children: isOver ? "\u26A0 OVERFLOW: \u20B1".concat((checkedExp - adjInc_0).toLocaleString()) : "\u2713 BUFFER: \u20B1".concat((adjInc_0 - checkedExp).toLocaleString())
                    })]
                  })
                }), w_0.items.map(function (it_2, iIdx) {
                  var kid = "".concat(id, "-").concat(wIdx_0, "-").concat(iIdx);
                  var isGoalInput = w_0.wealthIdx.includes(iIdx) && (id === 'slayer' || id === 'harbour' || id === 'efund');
                  var isG = w_0.wealthIdx.includes(iIdx);
                  var isV = w_0.walletIdx.includes(iIdx);
                  var isCol = it_2 === "Collectibles";
                  return /*#__PURE__*/_jsxs("div", {
                    style: {
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      margin: '8px 0'
                    },
                    children: [/*#__PURE__*/_jsxs("div", {
                      style: {
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px'
                      },
                      onClick: function onClick() {
                        return setChecked(function (v) {
                          return _objectSpread(_objectSpread({}, v), {}, _defineProperty({}, kid, !v[kid]));
                        });
                      },
                      children: [/*#__PURE__*/_jsx("input", {
                        type: "checkbox",
                        checked: !!checked[kid],
                        readOnly: true,
                        style: {
                          width: '18px',
                          height: '18px'
                        }
                      }), /*#__PURE__*/_jsxs("span", {
                        style: {
                          fontSize: '0.8rem',
                          color: checked[kid] ? '#475569' : isCol ? '#f59e0b' : isG ? '#10b981' : isV ? '#38bdf8' : '#cbd5e1'
                        },
                        children: [it_2, " ", isCol ? "💰" : isG ? "📈" : isV ? "💳" : ""]
                      })]
                    }), isGoalInput ? /*#__PURE__*/_jsx("div", {
                      style: {
                        background: '#020617',
                        padding: '2px 8px',
                        borderRadius: '6px',
                        border: '1px solid #10b981'
                      },
                      children: /*#__PURE__*/_jsx("input", {
                        type: "number",
                        value: w_0.costs[iIdx],
                        onChange: function onChange(e) {
                          return setGoals(function (prev) {
                            return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, w_0.gKey, parseInt(e.target.value) || 0));
                          });
                        },
                        style: {
                          background: 'transparent',
                          border: 'none',
                          color: '#10b981',
                          fontSize: '0.75rem',
                          width: '65px',
                          fontWeight: 'bold',
                          outline: 'none'
                        }
                      })
                    }) : /*#__PURE__*/_jsxs("span", {
                      style: {
                        fontSize: '0.7rem',
                        color: isCol ? '#f59e0b' : '#64748b'
                      },
                      children: ["\u20B1", w_0.costs[iIdx].toLocaleString()]
                    })]
                  }, kid);
                })]
              }, wIdx_0);
            })
          })]
        }, id);
      })
    })]
  });
}