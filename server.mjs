// <define:EMBEDDED_MIGRATIONS>
var define_EMBEDDED_MIGRATIONS_default = { "0000_lowly_turbo.sql": "CREATE TABLE `rooms` (\n	`code` text PRIMARY KEY NOT NULL,\n	`version` integer NOT NULL,\n	`data` text NOT NULL,\n	`expires` integer NOT NULL\n);\n" };

// server/local.mjs
import { DatabaseSync } from "node:sqlite";
import { createServer } from "node:http";
import { readFileSync, readdirSync } from "node:fs";

// dist/server/index.js
function me(u, f, p, r, s = [], C = Date.now()) {
  let F = 0;
  const w = { open: false, close() {
  } }, G = p === "cpu", M = () => {
  }, K = () => {
  }, q = () => {
  }, y = () => {
  }, N = () => {
  }, z = () => {
  }, E = () => {
  }, T = () => {
  }, X = (e) => {
    A = e;
  }, h = (e) => ye.unshift("Round " + J + " \xB7 " + e), te = { r: ["Residential", "#216498"], e: ["City Event", "#478ba3"], x: ["Tax Office", "#af4435"], t: ["Transportation", "#52687c"], c: ["Commercial", "#aa5423"], m: ["Market Event", "#bb8132"], z: ["Special Location", "#a28552"], v: ["Technology", "#bc3984"], u: ["Utility", "#d5a534"], i: ["Industrial", "#da681c"], a: ["Tourism", "#057561"], h: ["Heritage", "#a03458"], f: ["Financial", "#986618"], p: ["Premium Real Estate", "#403487"], q: ["Moscow \xB7 Montreal", "#EC8DC5"], w: ["Istanbul \xB7 Antalya", "#FF9A90"], y: ["Wonsan \xB7 Pyongyang", "#B8DEE8"] }, H = [["START", "z", 0, "start"], ["Indiranagar", "r", 1400, "home"], ["City Event", "e", 0, "star"], ["Anna Nagar", "r", 1500, "home"], ["Tax Office", "x", 0, "tax"], ["CSMT", "t", 2e3, "train"], ["Connaught Pl.", "c", 1800, "bank"], ["Market Event", "m", 0, "market"], ["Comm. Street", "c", 1750, "shop"], ["T. Nagar", "c", 1900, "shop"], ["PRISON", "z", 0, "prison"], ["MOSCOW", "q", 3e3, "home"], ["MONTREAL", "q", 1500, "home"], ["TREASURE", "m", 0, "market"], ["ISTANBUL", "w", 3200, "palace"], ["AIRPORT", "t", 2e3, "plane"], ["ANTALYA", "w", 2200, "palace"], ["WONSAN", "y", 2200, "home"], ["ENERGY", "u", 1500, "bulb"], ["PYONGYANG", "y", 2300, "home"], ["VACATION", "z", 0, "beach"], ["Goa Beach", "a", 2600, "beach"], ["Market Event", "m", 0, "market"], ["Munnar", "a", 2400, "hills"], ["Udaipur", "a", 2500, "palace"], ["Delhi Airport", "t", 2400, "plane"], ["Jaipur", "h", 2700, "palace"], ["Agra", "h", 2600, "taj"], ["Water Works", "u", 1500, "water"], ["Varanasi", "h", 2550, "temple"], ["POLICE", "z", 0, "police"], ["BKC", "f", 4e3, "tower"], ["Dalal St.", "f", 3800, "bank"], ["City Event", "e", 0, "star"], ["GIFT City", "f", 3500, "tower"], ["Mumbai Air.", "t", 2400, "plane"], ["Market Event", "m", 0, "market"], ["Malabar Hill", "p", 4500, "home"], ["Luxury Tax", "x", 0, "tax"], ["Lutyens' Del.", "p", 4400, "palace"]];
  let S = 1, A = 0, D = false;
  const m = (e) => (d.currency === "USD" ? "$" : "\u20B9") + e.toLocaleString(d.currency === "USD" ? "en-US" : "en-IN");
  function bt(e) {
    const t = te[H[e][1]][1];
    if (e < 11 || e > 19) return t;
    const n = g[e];
    return { technology: "#9566E8", industrial: "#EB6262", transport: "#64748B", utility: "#F59E42", city_event: "#4495FF" }[n.district || n.type] || t;
  }
  const d = { winRule: "net", startingCash: 15e3, passStartBonus: 1500, turnTimer: 60, tradeSystem: true, propertyAuctions: true, auctionTimer: 15, evenBuilding: true, completeSetRequired: true, mortgages: true, doubleBaseRent: true, durationType: "timed", timedMinutes: 30, fixedRounds: 20, rentMultiplier: 1, buildingCostMultiplier: 1, collectRentWhileDetained: true, extraTurnOnDoubles: true, freeParkingJackpot: false, ...u?.rules };
  d.durationLabel = d.durationType === "timed" ? "Timed \xB7 " + d.timedMinutes + " min" : d.durationType === "fixed_rounds" ? d.fixedRounds + " rounds" : "Last standing";
  const ge = d.turnTimer === "unlimited" ? 1 / 0 : d.turnTimer, Ue = d.durationType === "timed" ? d.timedMinutes * 60 : 1 / 0, We = (e) => String(e || "Player").replace(/[^\p{L}\p{M}\p{N} ._'-]/gu, "").trim().slice(0, 20) || "Player";
  let Ge = () => {
    E(), location.replace("index.html#" + (["party", "strategy", "customizer"][d.gameMode?.mode] || "party"));
  };
  function yt() {
    D || (w.close(), Ge());
  }
  function xt() {
    D || T("Leave the game?", '<div class="exitPrompt"><div class="exitIcon" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="M25 10h25v44H25z"/><path d="M25 32H8m9-9-9 9 9 9"/><circle cx="43" cy="32" r="2" fill="currentColor" stroke="none"/></svg></div><strong class="exitHeadline">Return to the lobby?</strong><p class="exitCopy">Your current match will be saved before you leave the India board.</p><div class="exitActions">' + opt("Stay in game", "panel.close()", "main") + opt("Exit to lobby", "confirmLobbyExit()", "warn") + "</div></div>");
  }
  const g = [{ id: 0, name: "Start", shortName: "START", type: "start", subtitle: "Collect " + m(d.passStartBonus), level: 0 }, { id: 1, name: "Indiranagar", shortName: "Indiranagar", city: "Bengaluru", type: "property", district: "residential", price: 1400, baseRent: 140, upgradeCost: 700, mortgageValue: 700, ownerId: "p1", level: 1 }, { id: 2, name: "City Events", shortName: "City Event", type: "city_event", subtitle: "Draw Card", level: 0 }, { id: 3, name: "Anna Nagar", shortName: "Anna Nagar", city: "Chennai", type: "property", district: "residential", price: 1500, baseRent: 150, upgradeCost: 750, mortgageValue: 750, ownerId: "p2", level: 0 }, { id: 4, name: "Income Tax", shortName: "Tax Office", type: "tax", subtitle: "Pay " + m(1e3), level: 0 }, { id: 5, name: "CSMT Mumbai", shortName: "CSMT", city: "Mumbai", type: "transport", district: "transport", price: 2e3, baseRent: 250, upgradeCost: 0, mortgageValue: 1e3, ownerId: "p1", level: 0 }, { id: 6, name: "Connaught Place", shortName: "Connaught Pl.", city: "Delhi", type: "property", district: "commercial", price: 1800, baseRent: 180, upgradeCost: 900, mortgageValue: 900, ownerId: "p1", level: 2 }, { id: 7, name: "Market Events", shortName: "Market Event", type: "market_event", subtitle: "Draw Card", level: 0 }, { id: 8, name: "Commercial Street", shortName: "Comm. Street", city: "Bengaluru", type: "property", district: "commercial", price: 1750, baseRent: 175, upgradeCost: 875, mortgageValue: 875, ownerId: null, level: 0 }, { id: 9, name: "T. Nagar", shortName: "T. Nagar", city: "Chennai", type: "property", district: "commercial", price: 1900, baseRent: 190, upgradeCost: 950, mortgageValue: 950, ownerId: "p3", level: 0 }, { id: 10, name: "Prison", shortName: "PRISON", type: "prison", subtitle: "Visiting / Jail", level: 0 }, { id: 11, name: "Moscow", shortName: "MOSCOW", city: "Moscow", type: "property", district: "moscow_montreal", price: 3e3, baseRent: 300, upgradeCost: 1500, mortgageValue: 1500, ownerId: "p2", level: 2 }, { id: 12, name: "Montreal", shortName: "MONTREAL", city: "Montreal", type: "property", district: "moscow_montreal", price: 1500, baseRent: 150, upgradeCost: 750, mortgageValue: 750, ownerId: null, level: 0 }, { id: 13, name: "Treasure", shortName: "TREASURE", type: "market_event", subtitle: "Draw Card", level: 0 }, { id: 14, name: "Istanbul", shortName: "ISTANBUL", city: "Istanbul", type: "property", district: "istanbul_antalya", price: 3200, baseRent: 320, upgradeCost: 1600, mortgageValue: 1600, ownerId: null, level: 0 }, { id: 15, name: "Airport", shortName: "AIRPORT", city: "Airport", type: "transport", district: "transport", price: 2e3, baseRent: 250, upgradeCost: 0, mortgageValue: 1e3, ownerId: "p4", level: 0 }, { id: 16, name: "Antalya", shortName: "ANTALYA", city: "Antalya", type: "property", district: "istanbul_antalya", price: 2200, baseRent: 220, upgradeCost: 1100, mortgageValue: 1100, ownerId: "p3", level: 1 }, { id: 17, name: "Wonsan", shortName: "WONSAN", city: "Wonsan", type: "property", district: "wonsan_pyongyang", price: 2200, baseRent: 220, upgradeCost: 1100, mortgageValue: 1100, ownerId: null, level: 0 }, { id: 18, name: "Energy", shortName: "ENERGY", type: "utility", subtitle: "Utility", price: 1500, baseRent: 150, mortgageValue: 750, ownerId: null, level: 0 }, { id: 19, name: "Pyongyang", shortName: "PYONGYANG", city: "Pyongyang", type: "property", district: "wonsan_pyongyang", price: 2300, baseRent: 230, upgradeCost: 1150, mortgageValue: 1150, ownerId: "p4", level: 0 }, { id: 20, name: "Vacation", shortName: "VACATION", type: "bank", subtitle: "Free Rest", level: 0 }, { id: 21, name: "Goa", shortName: "Goa Beach", city: "Goa", type: "property", district: "tourism", price: 2600, baseRent: 260, upgradeCost: 1300, mortgageValue: 1300, ownerId: "p1", level: 1 }, { id: 22, name: "Market Events", shortName: "Market Event", type: "market_event", subtitle: "Draw Card", level: 0 }, { id: 23, name: "Munnar", shortName: "Munnar", city: "Kerala", type: "property", district: "tourism", price: 2400, baseRent: 240, upgradeCost: 1200, mortgageValue: 1200, ownerId: null, level: 0 }, { id: 24, name: "Udaipur", shortName: "Udaipur", city: "Rajasthan", type: "property", district: "tourism", price: 2500, baseRent: 250, upgradeCost: 1250, mortgageValue: 1250, ownerId: "p3", level: 0 }, { id: 25, name: "Delhi Airport", shortName: "Delhi Airport", city: "DEL", type: "transport", district: "transport", price: 2400, baseRent: 300, upgradeCost: 0, mortgageValue: 1200, ownerId: null, level: 0 }, { id: 26, name: "Jaipur", shortName: "Jaipur", city: "Rajasthan", type: "property", district: "heritage", price: 2700, baseRent: 270, upgradeCost: 1350, mortgageValue: 1350, ownerId: "p4", level: 1 }, { id: 27, name: "Agra", shortName: "Agra", city: "UP", type: "property", district: "heritage", price: 2600, baseRent: 260, upgradeCost: 1300, mortgageValue: 1300, ownerId: null, level: 0 }, { id: 28, name: "Water Works", shortName: "Water Works", type: "utility", price: 1500, baseRent: 150, mortgageValue: 750, ownerId: null, level: 0 }, { id: 29, name: "Varanasi", shortName: "Varanasi", city: "UP", type: "property", district: "heritage", price: 2550, baseRent: 255, upgradeCost: 1275, mortgageValue: 1275, ownerId: "p2", level: 0 }, { id: 30, name: "Go to Prison", shortName: "POLICE", type: "police", subtitle: "Arrest", level: 0 }, { id: 31, name: "Bandra Kurla Complex", shortName: "BKC", city: "Mumbai", type: "property", district: "financial", price: 4e3, baseRent: 400, upgradeCost: 2e3, mortgageValue: 2e3, ownerId: "p1", level: 3 }, { id: 32, name: "Dalal Street", shortName: "Dalal St.", city: "Mumbai", type: "property", district: "financial", price: 3800, baseRent: 380, upgradeCost: 1900, mortgageValue: 1900, ownerId: "p1", level: 2 }, { id: 33, name: "City Events", shortName: "City Event", type: "city_event", subtitle: "Draw Card", level: 0 }, { id: 34, name: "GIFT City", shortName: "GIFT City", city: "Gandhinagar", type: "property", district: "financial", price: 3500, baseRent: 350, upgradeCost: 1750, mortgageValue: 1750, ownerId: null, level: 0 }, { id: 35, name: "Mumbai Airport", shortName: "Mumbai Air.", city: "BOM", type: "transport", district: "transport", price: 2400, baseRent: 300, upgradeCost: 0, mortgageValue: 1200, ownerId: "p1", level: 0 }, { id: 36, name: "Market Events", shortName: "Market Event", type: "market_event", subtitle: "Draw Card", level: 0 }, { id: 37, name: "Malabar Hill", shortName: "Malabar Hill", city: "Mumbai", type: "property", district: "premium", price: 4500, baseRent: 450, upgradeCost: 2250, mortgageValue: 2250, ownerId: null, level: 0 }, { id: 38, name: "Income Tax", shortName: "Luxury Tax", type: "tax", subtitle: "Pay " + m(1e3), level: 0 }, { id: 39, name: "Lutyens' Delhi", shortName: "Lutyens' Del.", city: "Delhi", type: "property", district: "premium", price: 4400, baseRent: 440, upgradeCost: 2200, mortgageValue: 2200, ownerId: "p2", level: 1 }], x = (u?.players || []).map((e, t) => {
    const n = We(e.name), a = /^#[0-9a-f]{6}$/i.test(e.color) ? e.color : "#4495ff", o = ["auto", "car", "lorry", "scooter", "taxi", "local_train", "metro", "ev_car", "cricket", "chai", "plane", "elephant", "houseboat", "lighthouse"];
    return { id: "p" + t, seatId: e.id, avatarId: e.avatarId, bot: !!e.bot, name: n, initials: n.slice(0, 2).toUpperCase(), color: a, cash: d.startingCash, position: 0, detainedTurns: 0, freePrisonPasses: 0, eliminated: false, token: { tokenId: o.includes(e.vehicle) ? e.vehicle : "auto", finish: ["gold", "silver", "matte_black", "pearl"].includes(e.finish) ? e.finish : "classic", accentColor: a } };
  }), U = [];
  for (const e of g) e.ownerId = null, e.level = 0, e.mortgaged = false, e.upgradeCost = Math.round((e.upgradeCost ?? 0) * d.buildingCostMultiplier);
  g[0].subtitle = "Collect " + m(d.passStartBonus);
  const Me = [{ id: "m1", deck: "market", title: "Tech Investment Boom", description: "Global venture funding surges across Bengaluru and Hyderabad tech corridors.", effectLabel: "Receive " + m(2e3), cashDelta: 2e3 }, { id: "m2", deck: "market", title: "Infrastructure Dividend", description: "New expressway and metro links boost commercial real estate yields.", effectLabel: "Receive " + m(1500), cashDelta: 1500 }, { id: "m3", deck: "market", title: "Property Maintenance", description: "Monsoon repairs are due across your managed properties.", effectLabel: "Pay " + m(800), cashDelta: -800 }, { id: "m4", deck: "market", title: "Festival Season Demand", description: "Record retail footfall increases returns across shopping districts.", effectLabel: "Receive " + m(1200), cashDelta: 1200 }], Le = [{ id: "c1", deck: "city", title: "Cricket Tournament Win", description: "Your city franchise lifts the championship trophy!", effectLabel: "Receive " + m(1800), cashDelta: 1800 }, { id: "c2", deck: "city", title: "Tax Refund Approved", description: "The Income Tax department processes an early refund.", effectLabel: "Receive " + m(1e3), cashDelta: 1e3 }, { id: "c3", deck: "city", title: "Traffic Fine", description: "Automated camera challan issued on the expressway.", effectLabel: "Pay " + m(500), cashDelta: -500 }, { id: "c4", deck: "city", title: "Advance to Start", description: "Direct flight cleared to Start platform. Collect your bonus!", effectLabel: "Move to Start (+" + m(d.passStartBonus) + ")", cashDelta: 1500, moveTo: 0 }];
  let ie = [1, 1], vt = null, R = 0, i = "roll", le = ge, se = Ue, J = 1, be = false, L = null, Q = null, ye = ["Local match ready"], wt = "", kt, Et = 1, Ct = 0, St = 0, P = false, Z = false, ne = 0;
  const b = () => x[R], $ = (e) => x.find((t) => t.id === e), de = (e) => g.filter((t) => t.ownerId === e.id), Qe = (e) => e.cash + (e.bank?.savings || 0) - (e.bank?.debt || 0) + de(e).reduce((t, n) => t + n.price + n.level * n.upgradeCost - (n.mortgaged ? n.mortgageValue : 0), 0), Te = d.durationType === "last_standing", Pe = !Te && d.winRule === "cash", Mt = Te ? "Last player standing" : Pe ? "Highest cash" : "Highest net worth";
  function Ze() {
    const e = x.map((n) => ({ id: n.id, name: n.name, out: !!n.eliminated, score: Pe ? n.cash : Qe(n) }));
    e.sort((n, a) => Number(n.out) - Number(a.out) || a.score - n.score);
    const t = e[0]?.score;
    return e.map((n, a) => ({ ...n, winner: !n.out && n.score === t, rank: n.out ? null : 1 + e.filter((o) => !o.out && o.score > n.score).length }));
  }
  const Lt = (e) => Number.isFinite(e) ? String(Math.floor(Math.max(0, e) / 60)).padStart(2, "0") + ":" + String(Math.max(0, e) % 60).padStart(2, "0") : "\u221E", ae = (e) => e.type === "property" ? g.filter((t) => t.type === "property" && H[t.id][1] === H[e.id][1]) : [], Ye = (e) => ["Land", "1 house", "2 houses", "3 houses", "4 houses", "Hotel"][e], Ke = 32, Xe = 12;
  function Ie() {
    let e = Ke, t = Xe;
    for (const n of g) n.level === 5 ? t-- : e -= n.level || 0;
    return { houses: e, hotels: t };
  }
  function Je(e) {
    const t = Ie();
    return e.level === 4 && t.hotels <= 0 ? "No hotels left in the bank" : e.level < 4 && t.houses <= 0 ? "No houses left in the bank" : "";
  }
  function Ne(e) {
    return e.level ? d.evenBuilding && ae(e).some((t) => t.ownerId === e.ownerId && t.level > e.level) ? "Sell from the most developed street first" : e.level === 5 && Ie().houses < 4 ? "The bank needs four houses to replace a hotel" : "" : "No buildings to sell";
  }
  function $e(e, t, n) {
    const a = t ? [1, 3, 5, 8, 11, 15][t] : n && d.doubleBaseRent ? 2 : 1;
    return Math.round((e.baseRent || 0) * a * d.rentMultiplier);
  }
  function ce(e) {
    if (e.mortgaged || !d.collectRentWhileDetained && $(e.ownerId)?.detainedTurns) return 0;
    if (e.type === "transport") {
      const n = e.ownerId ? g.filter((a) => a.type === "transport" && a.ownerId === e.ownerId).length : 1;
      return Math.round(250 * 2 ** (n - 1) * d.rentMultiplier);
    }
    if (e.type === "utility") {
      const n = e.ownerId && g.filter((a) => a.type === "utility").every((a) => a.ownerId === e.ownerId);
      return Math.round((ie[0] + ie[1]) * (n ? 100 : 40) * d.rentMultiplier);
    }
    const t = e.type === "property" && e.ownerId && ae(e).every((n) => n.ownerId === e.ownerId);
    return $e(e, e.level, t);
  }
  function xe(e, t = false) {
    if (b().eliminated) return "Player eliminated";
    if (!e.upgradeCost || e.type !== "property") return "No building here";
    if (e.ownerId !== b().id) return "Only the owner can build";
    if (e.level >= 5) return "Hotel \xB7 Maximum level";
    if (P || D || !["roll", "end", "jail"].includes(i)) return "Finish the current action first";
    const n = ae(e), a = n.filter((l) => l.ownerId !== b().id);
    if (d.completeSetRequired && a.length) return "Complete the set \xB7 Get " + a.map((l) => l.shortName).join(" and ");
    if (n.some((l) => l.ownerId === b().id && l.mortgaged)) return "Repay mortgages in this set first";
    const o = n.filter((l) => l.ownerId === b().id && l.level < e.level);
    if (d.evenBuilding && o.length) return "Build evenly \xB7 Upgrade " + o.map((l) => l.shortName).join(" or ") + " first";
    const c = Je(e);
    return c || (!t && b().cash < e.upgradeCost ? "Need " + m(e.upgradeCost - b().cash) + " more" : "");
  }
  function _e(e) {
    if (!e || xe(e, true)) return null;
    const t = b(), n = oe(t), a = e.upgradeCost - t.cash;
    if (a <= 0) return null;
    const o = Math.min(a, n.savings), c = a - o;
    return c && (n.debt || c > Oe) ? null : { withdraw: o, borrow: c };
  }
  function et(e, t, n) {
    const a = _e(g[e]);
    return !a || t !== a.withdraw || n !== a.borrow || b().bot || t && !Ce("withdraw", t) || n && !Ce("borrow", n) ? false : (ve(e, 1), true);
  }
  function ve(e, t) {
    let n = g[e], a = b();
    if (!(a.bot && !G || n.ownerId !== a.id || D || P || ["auction", "over"].includes(i))) {
      if (t === 1) {
        if (xe(n)) return;
        a.cash -= n.upgradeCost, n.level++, X(e);
      } else if (t === -1) {
        if (Ne(n)) return;
        n.level--, a.cash += Math.round(n.upgradeCost / 2);
      } else {
        if (!d.mortgages) return;
        let o = n.mortgaged ? -Math.round(n.mortgageValue * 1.1) : n.mortgageValue;
        if (!o || ae(n).some((c) => c.ownerId === a.id && c.level) || a.cash + o < 0) return;
        a.cash += o, n.mortgaged = !n.mortgaged;
      }
      h(a.name + " \xB7 " + n.name + " \xB7 " + (t ? Ye(n.level) : n.mortgaged ? "Mortgaged" : "Repaid")), M(), w.open && details(e);
    }
  }
  function Tt(e) {
    return te[H[e.id][1]][1];
  }
  function _() {
    i = "over", P = false, w.close(), M(), K();
  }
  function ue(e = false) {
    if (!(D || P || i === "over" || !e && !["end", "jail"].includes(i))) {
      if (w.close(), x.filter((t) => !t.eliminated).length <= 1) return _();
      if (!e && Z && !b().detainedTurns && !b().eliminated) {
        Z = false, i = "roll", le = ge, M();
        return;
      }
      if (Z = false, ut(b()), x.filter((t) => !t.eliminated).length <= 1) return _();
      do
        if (R++, R >= x.length) {
          if (d.durationType === "fixed_rounds" && J >= d.fixedRounds) return R = x.findIndex((t) => !t.eliminated), _();
          R = 0, J++;
        }
      while (x[R].eliminated);
      F = R, i = b().detainedTurns ? "jail" : "roll", le = ge, X(b().position), M();
    }
  }
  function tt() {
    i !== "buy" || P || (i = "end", M());
  }
  function pe(e, t, n = null, a = false) {
    const o = oe(e);
    if (e.cash < t && o.savings) {
      const l = Math.min(o.savings, t - e.cash);
      o.savings -= l, e.cash += l, h(e.name + " \xB7 auto-withdraw " + m(l));
    }
    if (e.cash < t) {
      const l = de(e);
      for (; e.cash < t; ) {
        const v = l.filter((B) => B.level > 0).sort((B, j) => j.level - B.level || B.upgradeCost - j.upgradeCost);
        if (!v.length) break;
        const W = v.find((B) => !Ne(B));
        if (!W) {
          for (const B of ae(v[0]).filter((j) => j.ownerId === e.id && j.level)) {
            const j = B.level * Math.round(B.upgradeCost / 2);
            B.level = 0, e.cash += j, h(e.name + " sold all buildings on " + B.name + " \xB7 +" + m(j));
          }
          continue;
        }
        const V = Math.round(W.upgradeCost / 2);
        e.cash += V, W.level--, h(e.name + " sold one level on " + W.name + " \xB7 +" + m(V));
      }
      for (const v of de(e)) {
        if (e.cash >= t) break;
        e.cash < t && d.mortgages && !v.mortgaged && v.mortgageValue && (e.cash += v.mortgageValue, v.mortgaged = true, h(e.name + " mortgaged " + v.name));
      }
    }
    const c = Math.min(e.cash, t);
    if (e.cash -= c, n && (n.cash += c), a && d.freeParkingJackpot && (ne += c), c < t) {
      e.eliminated = true, Z = false;
      for (const l of de(e)) l.ownerId = null, l.level = 0, l.mortgaged = false;
      for (const l of U) re(l) && [l.fromPlayerId, l.toPlayerId].includes(e.id) && (l.status = "Void");
      h(e.name + " is bankrupt");
    }
    return c;
  }
  function nt(e) {
    if (i !== "jail" || P) return;
    let t = b();
    e && t.cash < ee.total || (e ? (t.cash -= ee.total, oe(t).taxes += ee.tax, t.detainedTurns = 0, i = "roll", h(t.name + " paid " + m(ee.total) + " including lawyer and tax"), M()) : (t.detainedTurns--, ue(true)));
  }
  function at() {
    let e = b(), t = g[e.position];
    if (i = "end", h(e.name + " landed on " + t.name), t.price) t.ownerId ? t.ownerId !== e.id && ce(t) && (i = "rent") : i = "buy";
    else if (t.type.endsWith("_event")) {
      let n = t.type === "city_event" ? Le : Me;
      Q = n[Math.floor(Math.random() * n.length)], i = "event", q();
    } else if (t.type === "tax") {
      let n = pe(e, 1e3, null, true);
      oe(e).taxes += n, h(e.name + " paid tax \xB7 " + m(n));
    } else t.type === "bank" && d.freeParkingJackpot ? (e.cash += ne, h(e.name + " claimed jackpot \xB7 " + m(ne)), ne = 0) : t.type === "police" && (Z = false, e.position = 10, e.detainedTurns = 2, h(e.name + " went straight to Prison \xB7 2 turns or " + m(ee.total) + " including lawyer and tax"));
    X(e.position), M(), x.filter((n) => !n.eliminated).length <= 1 && _();
  }
  function rt() {
    let e = b(), t = g[e.position];
    i !== "buy" || P || t.ownerId || e.cash < t.price || (e.cash -= t.price, t.ownerId = e.id, i = "end", h(e.name + " bought " + t.name), M());
  }
  function Ae(e = false) {
    if (i !== "rent" || P) return;
    let t = b(), n = g[t.position];
    if (!e && !t.bot && t.cash < ce(n)) return T("Rent due", row("Amount owed", m(ce(n))) + row("Cash", m(t.cash)) + '<p class="copy">Sell improvements or mortgage a deed in your portfolio. Auto-settle raises funds for you. If you still cannot cover rent, you are out of the match.</p>' + opt("Portfolio", "portfolio(remote?remote.index:who)") + opt("Auto-settle", "panel.close();pay(true)", "main"));
    let a = pe(t, ce(n), $(n.ownerId));
    h(t.name + " paid " + $(n.ownerId).name + " " + m(a)), i = "end", M(), x.filter((o) => !o.eliminated).length <= 1 && _();
  }
  function Fe() {
    if (i !== "event" || P) return;
    let e = b(), t = Q.moveTo === 0 ? d.passStartBonus + je(e) : Q.cashDelta;
    t < 0 ? pe(e, -t, null, true) : e.cash += t, Q.moveTo != null && (e.position = Q.moveTo), h(e.name + " \xB7 " + Q.title + " \xB7 " + m(t)), Q = null, w.close(), i = "end", X(e.position), M(), x.filter((n) => !n.eliminated).length <= 1 && _();
  }
  function Re() {
    i !== "buy" || P || !d.propertyAuctions || (L = { amount: 0, high: -1, id: b().position, time: d.auctionTimer, passed: [] }, i = "auction", M(), y());
  }
  function ot(e, t) {
    return !Be(e) || !Number.isSafeInteger(t) || t <= L.amount || x[e].cash < t ? false : (Object.assign(L, { amount: t, high: e, time: d.auctionTimer }), h(x[e].name + " bid " + m(t) + " on " + g[L.id].name), ze(), true);
  }
  function fe(e) {
    const t = x[e];
    return !!(L && t && !t.eliminated && e !== L.high && !L.passed?.includes(e) && t.cash > L.amount);
  }
  function Be(e) {
    return !P && i === "auction" && fe(e) && (!x[e].bot || G);
  }
  function it(e) {
    return Be(e) ? ((L.passed ??= []).push(e), ze(), true) : false;
  }
  function ze() {
    if (!x.some((e, t) => fe(t))) return De();
    E(), y(), z();
  }
  function De() {
    if (!L || P) return;
    let e = L, t = x[e.high], n = g[e.id];
    t && !t.eliminated && t.cash >= e.amount && !n.ownerId ? (n.ownerId = t.id, t.cash -= e.amount, h(t.name + " won " + n.name + " \xB7 " + m(e.amount))) : h("No sale"), L = null, i = "end", w.close(), M();
  }
  const re = (e) => ["incoming", "sent"].includes(e.status), lt = (e) => !e.mortgaged && !ae(e).some((t) => t.ownerId === e.ownerId && t.level);
  function we(e) {
    return [[e.fromPlayerId, e.offerPropertyIds, e.offerCash], [e.toPlayerId, e.requestPropertyIds, e.requestCash]].every(([t, n, a]) => !$(t)?.eliminated && Number.isSafeInteger(a) && a >= 0 && a <= $(t).cash && n.every((o) => g[o].ownerId === t && lt(g[o])));
  }
  function ke() {
    return (!b().bot || G) && d.tradeSystem && !b().eliminated && !P && !D && ["roll", "end", "jail"].includes(i);
  }
  function st(e, t) {
    let n = U[e];
    if (!(!n || !re(n) || b().id !== (t === 2 ? n.fromPlayerId : n.toPlayerId))) {
      if (!ke()) return T("Trade unavailable", "Resume play and finish the current action first.");
      if (!t) {
        if (!we(n)) return N();
        let a = $(n.fromPlayerId), o = $(n.toPlayerId), c = n.offerPrisonPasses || 0, l = n.requestPrisonPasses || 0;
        if (c > (a.freePrisonPasses || 0) || l > (o.freePrisonPasses || 0)) return N();
        a.cash += n.requestCash - n.offerCash, o.cash += n.offerCash - n.requestCash, a.freePrisonPasses = (a.freePrisonPasses || 0) - c + l, o.freePrisonPasses = (o.freePrisonPasses || 0) + c - l, n.offerPropertyIds.forEach((v) => g[v].ownerId = o.id), n.requestPropertyIds.forEach((v) => g[v].ownerId = a.id);
      }
      n.status = ["Accepted", "Declined", "Cancelled"][t], h(b().name + " \xB7 Trade " + n.status), M(), N(2);
    }
  }
  const Y = d.gameMode || {}, Ee = Y.mode === 2 ? Y.base : Y.mode, dt = {};
  if (Y.mode === 2) for (const e of g.filter((t) => t.price)) {
    const t = Y.edits?.[e.id];
    if (!t) continue;
    const n = String(t.name || "").replace(/[^\p{L}\p{M}\p{N} ._'’-]/gu, "").trim().slice(0, 24);
    if (n && (e.name = n, H[e.id][0] = e.shortName = n.length > 12 ? n.slice(0, 11) + "\u2026" : n), /^https:\/\//i.test(t.url)) try {
      const a = new URL(t.url);
      !a.username && !a.password && (dt[e.id] = a.href.replaceAll("&", "&amp;").replaceAll('"', "&quot;"));
    } catch {
    }
  }
  Ee === 0 && [["Chai IPO", "Your tea stall goes public. The biscuits are still private.", 900], ["Wedding season", "Your cousin invited 800 people. You were put in charge of paneer.", -600], ["Viral pigeon", "A pigeon crashes your property tour. It now has more followers than you.", 750], ["Family discount", "Your uncle knows a guy. Unfortunately, he is the tax inspector.", -350], ["Auto legend", "You found a driver who used the meter. The city awards you a medal.", 500], ["Group trip", "Everyone cancelled. You already booked the bus.", -450]].forEach(([t, n, a], o) => (o % 2 ? Le : Me).push({ title: t, description: n, cashDelta: a, effectLabel: (a < 0 ? "Pay " : "Collect ") + m(Math.abs(a)) }));
  function Ve() {
    if (!globalThis.crypto?.getRandomValues) return Math.floor(Math.random() * 6) + 1;
    const e = new Uint8Array(1);
    do
      crypto.getRandomValues(e);
    while (e[0] >= 252);
    return 1 + e[0] % 6;
  }
  function je(e) {
    return Ee === 1 ? ([100, 200, 400].includes(Y.rate) ? Y.rate : 200) * new Set(g.filter((t) => t.ownerId === e.id && !t.mortgaged).map((t) => t.district || t.type)).size : 0;
  }
  function ct(e, t) {
    return Ee !== 0 || e !== t && e + t !== 7 ? 0 : (Y.mult === 2 ? 2 : 1) * (e === t ? 1e3 : 250 * (1 + (e - 1) % 3));
  }
  const ee = { bail: 500, lawyer: 150, tax: 15, total: 665 }, Oe = Math.min(3e3, Math.floor(d.startingCash / 5));
  function oe(e) {
    return e.bank ??= { savings: 0, debt: 0, due: 0, interestPaid: 0, interestEarned: 0, taxes: 0 }, e.bank;
  }
  function Ce(e, t) {
    const n = b(), a = oe(n);
    if (D || P || n.eliminated || !["roll", "buy", "rent", "end", "jail"].includes(i) || !Number.isSafeInteger(t) || t <= 0) return false;
    switch (e) {
      case "deposit":
        if (a.debt || t > n.cash) return false;
        n.cash -= t, a.savings += t;
        break;
      case "withdraw":
        if (t > a.savings) return false;
        n.cash += t, a.savings -= t;
        break;
      case "borrow":
        if (a.savings || a.debt || t > Oe) return false;
        n.cash += t, a.debt = t, a.due = 5;
        break;
      case "repay":
        if (t > n.cash || t > a.debt) return false;
        n.cash -= t, a.debt -= t, a.debt || (a.due = 0);
        break;
      default:
        return false;
    }
    return h(n.name + " \xB7 " + e + " " + m(t)), true;
  }
  function ut(e) {
    const t = oe(e);
    if (!e.eliminated) {
      if (t.savings) {
        const n = Math.floor(t.savings * 0.02), a = Math.round(n * 0.1);
        t.savings += n - a, t.interestEarned += n, t.taxes += a, n && h(e.name + " \xB7 savings +" + m(n) + " \xB7 tax \u2212" + m(a));
      }
      if (t.debt) {
        const n = Math.ceil(t.debt * 0.05);
        if (t.debt += n, t.interestPaid += n, t.due--, h(e.name + " \xB7 loan interest " + m(n)), t.due <= 0) {
          const a = t.debt;
          t.debt = 0;
          const o = pe(e, a, null, false);
          h(e.name + " \xB7 loan settlement " + m(o));
        }
      }
    }
  }
  f && (f.players.forEach((e, t) => Object.assign(x[t], e)), f.tiles.forEach((e, t) => Object.assign(g[t], e)), U.push(...f.offers), { who: R, phase: i, round: J, started: be, auction: L, card: Q, doubles: Z, jackpot: ne, paused: P, logs: ye, selected: A } = f, ie = f.dice, le = f.left ?? 1 / 0, se = f.remaining ?? 1 / 0);
  const pt = R, ft = J;
  if (G) {
    const e = b(), t = g[e.position];
    if (p = "next", L) {
      const n = L.amount ? L.amount + 100 : Math.ceil(g[L.id].price / 2), a = x.findIndex((o, c) => o.bot && fe(c) && o.cash - n >= 650 && n <= g[L.id].price * 0.9);
      if (r = a >= 0 ? a : x.findIndex((o, c) => o.bot && fe(c)), r < 0) return f;
      p = a >= 0 ? "bid" : "passBid", s = [n];
    } else if (e.bot) {
      if (i === "roll" || i === "jail") {
        const n = U.findIndex((a) => a.toPlayerId === e.id && re(a));
        if (n >= 0) {
          const a = U[n], o = (c) => c.reduce((l, v) => l + g[v].price, 0);
          p = "resolve", s = [n, we(a) && o(a.offerPropertyIds) + a.offerCash >= o(a.requestPropertyIds) + a.requestCash ? 0 : 1];
        } else i === "jail" ? (p = "release", s = [e.cash >= ee.total + 500]) : p = "roll";
      } else if (i === "buy") p = e.cash >= t.price + 600 ? "buy" : d.propertyAuctions ? "auction" : "skip";
      else if (i === "rent") p = "pay", s = [true];
      else if (i === "event") p = "card";
      else if (i === "end") {
        const n = de(e).find((a) => !xe(a) && e.cash > a.upgradeCost + 1800);
        n && ve(n.id, 1);
      }
    } else return f;
  }
  const k = (e) => {
    if (!e) throw Error("Action unavailable. Check the current turn.");
  };
  if (p !== "start") {
    k(i !== "over"), p !== "timeout" && p !== "pause" && k(!P && (R === r || p === "bid" || p === "passBid"));
    const e = b(), t = g[e.position], [n, a] = s;
    switch (p) {
      case "bank":
        k(Ce(n, a));
        break;
      case "roll": {
        k(i === "roll"), be = true;
        const o = Ve(), c = Ve();
        ie = e.lastRoll = [o, c], Z = d.extraTurnOnDoubles && o === c;
        const l = ct(o, c);
        if (e.cash += l, h(e.name + " rolled " + o + " + " + c + (l ? " \xB7 +" + m(l) : "")), e.position + o + c >= 40) {
          const v = d.passStartBonus + je(e);
          e.cash += v, h(e.name + " passed Start \xB7 +" + m(v));
        }
        e.position = (e.position + o + c) % 40, at();
        break;
      }
      case "buy":
        k(i === "buy" && !t.ownerId && e.cash >= t.price), rt();
        break;
      case "skip":
        k(i === "buy" && !d.propertyAuctions), tt();
        break;
      case "auction":
        k(i === "buy" && d.propertyAuctions), Re();
        break;
      case "bid":
        k(ot(r, n));
        break;
      case "passBid":
        k(it(r));
        break;
      case "card":
        k(i === "event"), Fe();
        break;
      case "pay":
        k(i === "rent" && (e.cash >= ce(t) || n === true)), Ae(true);
        break;
      case "release":
        k(i === "jail" && typeof n == "boolean" && (!n || e.cash >= ee.total)), nt(n);
        break;
      case "next":
        k(i === "end"), ue();
        break;
      case "fundBuild":
        k(Number.isInteger(n) && et(n, a, s[2]));
        break;
      case "manage": {
        k(Number.isInteger(n) && g[n]?.ownerId === e.id && [-1, 0, 1].includes(a) && ["roll", "buy", "rent", "end", "jail"].includes(i));
        const o = e.cash;
        ve(n, a), k(e.cash !== o);
        break;
      }
      case "offer": {
        k(ke() && Number.isInteger(n) && x[n] && n !== R && U.length < 250);
        const o = s[2], c = { fromPlayerId: e.id, toPlayerId: x[n].id, status: "sent" };
        for (const l of ["offer", "request"]) {
          const v = o[l + "PropertyIds"];
          k(Array.isArray(v) && v.length <= 28 && new Set(v).size === v.length && v.every((j) => Number.isInteger(j) && g[j]?.price));
          const W = o[l + "Cash"] ?? 0, V = o[l + "PrisonPasses"] ?? 0, B = l === "offer" ? x[r] : x[n];
          k(Number.isSafeInteger(W) && W >= 0 && Number.isSafeInteger(V) && V >= 0 && V <= (B?.freePrisonPasses || 0)), c[l + "PropertyIds"] = v, c[l + "Cash"] = W, c[l + "PrisonPasses"] = V;
        }
        if (k(we(c) && (c.offerCash || c.requestCash || c.offerPropertyIds.length || c.requestPropertyIds.length)), a >= 0) {
          const l = U[a];
          k(l && re(l) && l.toPlayerId === e.id && l.fromPlayerId === c.toPlayerId), l.status = "Countered";
        }
        U.unshift(c), h(e.name + " sent an offer");
        break;
      }
      case "resolve": {
        const o = U[n], c = o && x.find((V) => V.id === o.fromPlayerId), l = o && x.find((V) => V.id === o.toPlayerId), v = o?.offerPrisonPasses || 0, W = o?.requestPrisonPasses || 0;
        k(ke() && Number.isInteger(n) && o && re(o) && [0, 1, 2].includes(a)), a === 0 && k(v <= (c?.freePrisonPasses || 0) && W <= (l?.freePrisonPasses || 0)), st(n, a), k(!re(o));
        break;
      }
      case "pause":
        k(r === 0), P = !P;
        break;
      case "timeout":
        L ? De() : (i === "event" && Fe(), i === "rent" && Ae(true), i === "jail" && e.detainedTurns--, i === "buy" && d.propertyAuctions && se > 0 ? (le = 1, Re()) : i !== "over" && se > 0 && ue(true)), se <= 0 && _();
        break;
      default:
        k(false);
    }
  }
  return i !== "over" && b().eliminated && ue(true), (R !== pt || ft !== J) && (A = b().position), { id: u.id, standings: i === "over" ? Ze() : void 0, players: x, tiles: g.map((e) => ({ ownerId: e.ownerId || null, level: e.level, mortgaged: e.mortgaged })), offers: U, logs: ye.slice(0, 100), who: R, phase: i, left: le, remaining: se, round: J, started: be, auction: L, card: Q, doubles: Z, jackpot: ne, paused: P, selected: A, dice: ie, stamp: C, action: p };
}
var Se = { "/screen-test.html": `<!doctype html><html lang="en"><meta charset="utf-8"><link rel="icon" href="/icon.svg" type="image/svg+xml"><title>India Edition \xB7 Screen test</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>*{box-sizing:border-box}body{margin:0;text-align:center;background:#091b1c;color:#ffdf99;font:16px system-ui}nav{padding:10px}button{padding:9px 14px;border-radius:10px;background:#20393b;border:1px solid #6c897c;color:inherit;font:inherit}button[aria-pressed=true]{background:#ffdf99;color:#14252c}iframe{border:0;display:block;margin:auto;transform-origin:top left}main{margin:auto;overflow:hidden}output{display:block;padding:6px}</style>
<nav><button>320 \xD7 568</button> <button>390 \xD7 844</button> <button>844 \xD7 390</button> <button>768 \xD7 1024</button> <button>1366 \xD7 768</button> <button>1440 \xD7 900</button></nav>
<label>Test scene <select style="font:inherit;padding:5px" id="scene">
<option value="/">Game lobby</option>
<option value="shared">3 vehicles \xB7 complete set</option>
<option value="crowd">12 vehicles \xB7 complete set</option>
<option value="cash">Final standings \xB7 cash</option>
<option value="net">Final standings \xB7 net worth</option>
</select></label>
<main><iframe title="Game" src="/"></iframe></main><output></output>
<script>
const frame=document.querySelector('iframe'),wrap=document.querySelector('main'),buttons=[...document.querySelectorAll('button')]
const scene=document.getElementById('scene')
function openScene(){frame.src=scene.value==='/'?'/':'/board.html?'+scene.value}
scene.onchange=openScene
if(location.hash==='#shared'){scene.value='shared';openScene()}
let selected=buttons[1]
function resize(){
 const [w,h]=selected.textContent.split(' \xD7 ').map(Number)
 const scale=Math.min(1,innerWidth/w,Math.max(200,innerHeight-wrap.offsetTop-45)/h)
 frame.width=w;frame.height=h;frame.style.transform='scale('+scale+')'
 wrap.style.width=w*scale+'px';wrap.style.height=h*scale+'px'
 buttons.forEach(b=>b.setAttribute('aria-pressed',b===selected))
}
buttons.forEach(b=>b.onclick=()=>{selected=b;resize()})
window.onresize=resize;resize()
setInterval(()=>{
 const doc=frame.contentDocument
 if(!doc)return
 const root=doc.documentElement
 const wide=Math.max(0,root.scrollWidth-root.clientWidth)
 const clipped=['#tools','.status','.action','.online[open]','.modeBody','.identity'].filter(q=>[...doc.querySelectorAll(q)].some(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+2))
 const riders=[...doc.querySelectorAll('.token:not([hidden]) .miniRide')]
 const boxes=riders.map(n=>n.getBoundingClientRect())
 const overlap=boxes.some((a,i)=>!a.width||!a.height||boxes.slice(i+1).some(b=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>.5&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>.5))
 document.querySelector('output').textContent='Viewport '+root.clientWidth+' \xD7 '+root.clientHeight+' \xB7 Horizontal overflow '+wide+' px \xB7 '+(clipped.length?'Check '+clipped.join(', '):'Controls fit')+(riders.length?' \xB7 '+riders.length+' vehicles \xB7 '+(overlap?'Overlap detected':'Separate slots'):'')
},600)
</script></html>
`, "/lobby.js": '(()=>{var Mv=Object.create;var Xp=Object.defineProperty;var Tv=Object.getOwnPropertyDescriptor;var bv=Object.getOwnPropertyNames;var Av=Object.getPrototypeOf,Fv=Object.prototype.hasOwnProperty;var Dv=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,a)=>(typeof require<"u"?require:t)[a]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error(\'Dynamic require of "\'+e+\'" is not supported\')});var Qt=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var Ev=(e,t,a,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of bv(t))!Fv.call(e,r)&&r!==a&&Xp(e,r,{get:()=>t[r],enumerable:!(o=Tv(t,r))||o.enumerable});return e};var H=(e,t,a)=>(a=e!=null?Mv(Av(e)):{},Ev(t||!e||!e.__esModule?Xp(a,"default",{value:e,enumerable:!0}):a,e));var sm=Qt(j=>{"use strict";var An=Symbol.for("react.element"),Bv=Symbol.for("react.portal"),Nv=Symbol.for("react.fragment"),Ov=Symbol.for("react.strict_mode"),Vv=Symbol.for("react.profiler"),Uv=Symbol.for("react.provider"),Hv=Symbol.for("react.context"),_v=Symbol.for("react.forward_ref"),zv=Symbol.for("react.suspense"),qv=Symbol.for("react.memo"),Rv=Symbol.for("react.lazy"),Qp=Symbol.iterator;function jv(e){return e===null||typeof e!="object"?null:(e=Qp&&e[Qp]||e["@@iterator"],typeof e=="function"?e:null)}var Jp={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},em=Object.assign,tm={};function nr(e,t,a){this.props=e,this.context=t,this.refs=tm,this.updater=a||Jp}nr.prototype.isReactComponent={};nr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};nr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function am(){}am.prototype=nr.prototype;function md(e,t,a){this.props=e,this.context=t,this.refs=tm,this.updater=a||Jp}var hd=md.prototype=new am;hd.constructor=md;em(hd,nr.prototype);hd.isPureReactComponent=!0;var Zp=Array.isArray,om=Object.prototype.hasOwnProperty,gd={current:null},rm={key:!0,ref:!0,__self:!0,__source:!0};function nm(e,t,a){var o,r={},n=null,i=null;if(t!=null)for(o in t.ref!==void 0&&(i=t.ref),t.key!==void 0&&(n=""+t.key),t)om.call(t,o)&&!rm.hasOwnProperty(o)&&(r[o]=t[o]);var s=arguments.length-2;if(s===1)r.children=a;else if(1<s){for(var l=Array(s),d=0;d<s;d++)l[d]=arguments[d+2];r.children=l}if(e&&e.defaultProps)for(o in s=e.defaultProps,s)r[o]===void 0&&(r[o]=s[o]);return{$$typeof:An,type:e,key:n,ref:i,props:r,_owner:gd.current}}function Wv(e,t){return{$$typeof:An,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function xd(e){return typeof e=="object"&&e!==null&&e.$$typeof===An}function Gv(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(a){return t[a]})}var Yp=/\\/+/g;function pd(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Gv(""+e.key):t.toString(36)}function gs(e,t,a,o,r){var n=typeof e;(n==="undefined"||n==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(n){case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case An:case Bv:i=!0}}if(i)return i=e,r=r(i),e=o===""?"."+pd(i,0):o,Zp(r)?(a="",e!=null&&(a=e.replace(Yp,"$&/")+"/"),gs(r,t,a,"",function(d){return d})):r!=null&&(xd(r)&&(r=Wv(r,a+(!r.key||i&&i.key===r.key?"":(""+r.key).replace(Yp,"$&/")+"/")+e)),t.push(r)),1;if(i=0,o=o===""?".":o+":",Zp(e))for(var s=0;s<e.length;s++){n=e[s];var l=o+pd(n,s);i+=gs(n,t,a,l,r)}else if(l=jv(e),typeof l=="function")for(e=l.call(e),s=0;!(n=e.next()).done;)n=n.value,l=o+pd(n,s++),i+=gs(n,t,a,l,r);else if(n==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return i}function hs(e,t,a){if(e==null)return e;var o=[],r=0;return gs(e,o,"","",function(n){return t.call(a,n,r++)}),o}function $v(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a)},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var je={current:null},xs={transition:null},Kv={ReactCurrentDispatcher:je,ReactCurrentBatchConfig:xs,ReactCurrentOwner:gd};function im(){throw Error("act(...) is not supported in production builds of React.")}j.Children={map:hs,forEach:function(e,t,a){hs(e,function(){t.apply(this,arguments)},a)},count:function(e){var t=0;return hs(e,function(){t++}),t},toArray:function(e){return hs(e,function(t){return t})||[]},only:function(e){if(!xd(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};j.Component=nr;j.Fragment=Nv;j.Profiler=Vv;j.PureComponent=md;j.StrictMode=Ov;j.Suspense=zv;j.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Kv;j.act=im;j.cloneElement=function(e,t,a){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var o=em({},e.props),r=e.key,n=e.ref,i=e._owner;if(t!=null){if(t.ref!==void 0&&(n=t.ref,i=gd.current),t.key!==void 0&&(r=""+t.key),e.type&&e.type.defaultProps)var s=e.type.defaultProps;for(l in t)om.call(t,l)&&!rm.hasOwnProperty(l)&&(o[l]=t[l]===void 0&&s!==void 0?s[l]:t[l])}var l=arguments.length-2;if(l===1)o.children=a;else if(1<l){s=Array(l);for(var d=0;d<l;d++)s[d]=arguments[d+2];o.children=s}return{$$typeof:An,type:e.type,key:r,ref:n,props:o,_owner:i}};j.createContext=function(e){return e={$$typeof:Hv,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Uv,_context:e},e.Consumer=e};j.createElement=nm;j.createFactory=function(e){var t=nm.bind(null,e);return t.type=e,t};j.createRef=function(){return{current:null}};j.forwardRef=function(e){return{$$typeof:_v,render:e}};j.isValidElement=xd;j.lazy=function(e){return{$$typeof:Rv,_payload:{_status:-1,_result:e},_init:$v}};j.memo=function(e,t){return{$$typeof:qv,type:e,compare:t===void 0?null:t}};j.startTransition=function(e){var t=xs.transition;xs.transition={};try{e()}finally{xs.transition=t}};j.unstable_act=im;j.useCallback=function(e,t){return je.current.useCallback(e,t)};j.useContext=function(e){return je.current.useContext(e)};j.useDebugValue=function(){};j.useDeferredValue=function(e){return je.current.useDeferredValue(e)};j.useEffect=function(e,t){return je.current.useEffect(e,t)};j.useId=function(){return je.current.useId()};j.useImperativeHandle=function(e,t,a){return je.current.useImperativeHandle(e,t,a)};j.useInsertionEffect=function(e,t){return je.current.useInsertionEffect(e,t)};j.useLayoutEffect=function(e,t){return je.current.useLayoutEffect(e,t)};j.useMemo=function(e,t){return je.current.useMemo(e,t)};j.useReducer=function(e,t,a){return je.current.useReducer(e,t,a)};j.useRef=function(e){return je.current.useRef(e)};j.useState=function(e){return je.current.useState(e)};j.useSyncExternalStore=function(e,t,a){return je.current.useSyncExternalStore(e,t,a)};j.useTransition=function(){return je.current.useTransition()};j.version="18.3.1"});var R=Qt((AS,lm)=>{"use strict";lm.exports=sm()});var ym=Qt(Q=>{"use strict";function Cd(e,t){var a=e.length;e.push(t);e:for(;0<a;){var o=a-1>>>1,r=e[o];if(0<ys(r,t))e[o]=t,e[a]=r,a=o;else break e}}function Pt(e){return e.length===0?null:e[0]}function Ls(e){if(e.length===0)return null;var t=e[0],a=e.pop();if(a!==t){e[0]=a;e:for(var o=0,r=e.length,n=r>>>1;o<n;){var i=2*(o+1)-1,s=e[i],l=i+1,d=e[l];if(0>ys(s,a))l<r&&0>ys(d,s)?(e[o]=d,e[l]=a,o=l):(e[o]=s,e[i]=a,o=i);else if(l<r&&0>ys(d,a))e[o]=d,e[l]=a,o=l;else break e}}return t}function ys(e,t){var a=e.sortIndex-t.sortIndex;return a!==0?a:e.id-t.id}typeof performance=="object"&&typeof performance.now=="function"?(um=performance,Q.unstable_now=function(){return um.now()}):(yd=Date,dm=yd.now(),Q.unstable_now=function(){return yd.now()-dm});var um,yd,dm,Ot=[],ka=[],Xv=1,yt=null,Ne=3,Cs=!1,Io=!1,Dn=!1,pm=typeof setTimeout=="function"?setTimeout:null,mm=typeof clearTimeout=="function"?clearTimeout:null,fm=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Id(e){for(var t=Pt(ka);t!==null;){if(t.callback===null)Ls(ka);else if(t.startTime<=e)Ls(ka),t.sortIndex=t.expirationTime,Cd(Ot,t);else break;t=Pt(ka)}}function Sd(e){if(Dn=!1,Id(e),!Io)if(Pt(Ot)!==null)Io=!0,kd(wd);else{var t=Pt(ka);t!==null&&Pd(Sd,t.startTime-e)}}function wd(e,t){Io=!1,Dn&&(Dn=!1,mm(En),En=-1),Cs=!0;var a=Ne;try{for(Id(t),yt=Pt(Ot);yt!==null&&(!(yt.expirationTime>t)||e&&!xm());){var o=yt.callback;if(typeof o=="function"){yt.callback=null,Ne=yt.priorityLevel;var r=o(yt.expirationTime<=t);t=Q.unstable_now(),typeof r=="function"?yt.callback=r:yt===Pt(Ot)&&Ls(Ot),Id(t)}else Ls(Ot);yt=Pt(Ot)}if(yt!==null)var n=!0;else{var i=Pt(ka);i!==null&&Pd(Sd,i.startTime-t),n=!1}return n}finally{yt=null,Ne=a,Cs=!1}}var Is=!1,vs=null,En=-1,hm=5,gm=-1;function xm(){return!(Q.unstable_now()-gm<hm)}function vd(){if(vs!==null){var e=Q.unstable_now();gm=e;var t=!0;try{t=vs(!0,e)}finally{t?Fn():(Is=!1,vs=null)}}else Is=!1}var Fn;typeof fm=="function"?Fn=function(){fm(vd)}:typeof MessageChannel<"u"?(Ld=new MessageChannel,cm=Ld.port2,Ld.port1.onmessage=vd,Fn=function(){cm.postMessage(null)}):Fn=function(){pm(vd,0)};var Ld,cm;function kd(e){vs=e,Is||(Is=!0,Fn())}function Pd(e,t){En=pm(function(){e(Q.unstable_now())},t)}Q.unstable_IdlePriority=5;Q.unstable_ImmediatePriority=1;Q.unstable_LowPriority=4;Q.unstable_NormalPriority=3;Q.unstable_Profiling=null;Q.unstable_UserBlockingPriority=2;Q.unstable_cancelCallback=function(e){e.callback=null};Q.unstable_continueExecution=function(){Io||Cs||(Io=!0,kd(wd))};Q.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):hm=0<e?Math.floor(1e3/e):5};Q.unstable_getCurrentPriorityLevel=function(){return Ne};Q.unstable_getFirstCallbackNode=function(){return Pt(Ot)};Q.unstable_next=function(e){switch(Ne){case 1:case 2:case 3:var t=3;break;default:t=Ne}var a=Ne;Ne=t;try{return e()}finally{Ne=a}};Q.unstable_pauseExecution=function(){};Q.unstable_requestPaint=function(){};Q.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var a=Ne;Ne=e;try{return t()}finally{Ne=a}};Q.unstable_scheduleCallback=function(e,t,a){var o=Q.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?o+a:o):a=o,e){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=a+r,e={id:Xv++,callback:t,priorityLevel:e,startTime:a,expirationTime:r,sortIndex:-1},a>o?(e.sortIndex=a,Cd(ka,e),Pt(Ot)===null&&e===Pt(ka)&&(Dn?(mm(En),En=-1):Dn=!0,Pd(Sd,a-o))):(e.sortIndex=r,Cd(Ot,e),Io||Cs||(Io=!0,kd(wd))),e};Q.unstable_shouldYield=xm;Q.unstable_wrapCallback=function(e){var t=Ne;return function(){var a=Ne;Ne=t;try{return e.apply(this,arguments)}finally{Ne=a}}}});var Lm=Qt((DS,vm)=>{"use strict";vm.exports=ym()});var wx=Qt(pt=>{"use strict";var Qv=R(),ft=Lm();function T(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,a=1;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Mh=new Set,ti={};function No(e,t){Pr(e,t),Pr(e+"Capture",t)}function Pr(e,t){for(ti[e]=t,e=0;e<t.length;e++)Mh.add(t[e])}var aa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Xd=Object.prototype.hasOwnProperty,Zv=/^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$/,Cm={},Im={};function Yv(e){return Xd.call(Im,e)?!0:Xd.call(Cm,e)?!1:Zv.test(e)?Im[e]=!0:(Cm[e]=!0,!1)}function Jv(e,t,a,o){if(a!==null&&a.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return o?!1:a!==null?!a.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function eL(e,t,a,o){if(t===null||typeof t>"u"||Jv(e,t,a,o))return!0;if(o)return!1;if(a!==null)switch(a.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function $e(e,t,a,o,r,n,i){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=o,this.attributeNamespace=r,this.mustUseProperty=a,this.propertyName=e,this.type=t,this.sanitizeURL=n,this.removeEmptyString=i}var be={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){be[e]=new $e(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];be[t]=new $e(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){be[e]=new $e(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){be[e]=new $e(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){be[e]=new $e(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){be[e]=new $e(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){be[e]=new $e(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){be[e]=new $e(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){be[e]=new $e(e,5,!1,e.toLowerCase(),null,!1,!1)});var qf=/[\\-:]([a-z])/g;function Rf(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(qf,Rf);be[t]=new $e(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(qf,Rf);be[t]=new $e(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(qf,Rf);be[t]=new $e(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){be[e]=new $e(e,1,!1,e.toLowerCase(),null,!1,!1)});be.xlinkHref=new $e("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){be[e]=new $e(e,1,!1,e.toLowerCase(),null,!0,!0)});function jf(e,t,a,o){var r=be.hasOwnProperty(t)?be[t]:null;(r!==null?r.type!==0:o||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(eL(t,a,r,o)&&(a=null),o||r===null?Yv(t)&&(a===null?e.removeAttribute(t):e.setAttribute(t,""+a)):r.mustUseProperty?e[r.propertyName]=a===null?r.type===3?!1:"":a:(t=r.attributeName,o=r.attributeNamespace,a===null?e.removeAttribute(t):(r=r.type,a=r===3||r===4&&a===!0?"":""+a,o?e.setAttributeNS(o,t,a):e.setAttribute(t,a))))}var ia=Qv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ss=Symbol.for("react.element"),lr=Symbol.for("react.portal"),ur=Symbol.for("react.fragment"),Wf=Symbol.for("react.strict_mode"),Qd=Symbol.for("react.profiler"),Th=Symbol.for("react.provider"),bh=Symbol.for("react.context"),Gf=Symbol.for("react.forward_ref"),Zd=Symbol.for("react.suspense"),Yd=Symbol.for("react.suspense_list"),$f=Symbol.for("react.memo"),Ma=Symbol.for("react.lazy");Symbol.for("react.scope");Symbol.for("react.debug_trace_mode");var Ah=Symbol.for("react.offscreen");Symbol.for("react.legacy_hidden");Symbol.for("react.cache");Symbol.for("react.tracing_marker");var Sm=Symbol.iterator;function Bn(e){return e===null||typeof e!="object"?null:(e=Sm&&e[Sm]||e["@@iterator"],typeof e=="function"?e:null)}var ie=Object.assign,Md;function qn(e){if(Md===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\\n( *(at )?)/);Md=t&&t[1]||""}return`\n`+Md+e}var Td=!1;function bd(e,t){if(!e||Td)return"";Td=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(d){var o=d}Reflect.construct(e,[],t)}else{try{t.call()}catch(d){o=d}e.call(t.prototype)}else{try{throw Error()}catch(d){o=d}e()}}catch(d){if(d&&o&&typeof d.stack=="string"){for(var r=d.stack.split(`\n`),n=o.stack.split(`\n`),i=r.length-1,s=n.length-1;1<=i&&0<=s&&r[i]!==n[s];)s--;for(;1<=i&&0<=s;i--,s--)if(r[i]!==n[s]){if(i!==1||s!==1)do if(i--,s--,0>s||r[i]!==n[s]){var l=`\n`+r[i].replace(" at new "," at ");return e.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",e.displayName)),l}while(1<=i&&0<=s);break}}}finally{Td=!1,Error.prepareStackTrace=a}return(e=e?e.displayName||e.name:"")?qn(e):""}function tL(e){switch(e.tag){case 5:return qn(e.type);case 16:return qn("Lazy");case 13:return qn("Suspense");case 19:return qn("SuspenseList");case 0:case 2:case 15:return e=bd(e.type,!1),e;case 11:return e=bd(e.type.render,!1),e;case 1:return e=bd(e.type,!0),e;default:return""}}function Jd(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case ur:return"Fragment";case lr:return"Portal";case Qd:return"Profiler";case Wf:return"StrictMode";case Zd:return"Suspense";case Yd:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case bh:return(e.displayName||"Context")+".Consumer";case Th:return(e._context.displayName||"Context")+".Provider";case Gf:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case $f:return t=e.displayName||null,t!==null?t:Jd(e.type)||"Memo";case Ma:t=e._payload,e=e._init;try{return Jd(e(t))}catch{}}return null}function aL(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Jd(t);case 8:return t===Wf?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function za(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Fh(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function oL(e){var t=Fh(e)?"checked":"value",a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),o=""+e[t];if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var r=a.get,n=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return r.call(this)},set:function(i){o=""+i,n.call(this,i)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return o},setValue:function(i){o=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ws(e){e._valueTracker||(e._valueTracker=oL(e))}function Dh(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),o="";return e&&(o=Fh(e)?e.checked?"true":"false":e.value),e=o,e!==a?(t.setValue(e),!0):!1}function Ys(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ef(e,t){var a=t.checked;return ie({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??e._wrapperState.initialChecked})}function wm(e,t){var a=t.defaultValue==null?"":t.defaultValue,o=t.checked!=null?t.checked:t.defaultChecked;a=za(t.value!=null?t.value:a),e._wrapperState={initialChecked:o,initialValue:a,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Eh(e,t){t=t.checked,t!=null&&jf(e,"checked",t,!1)}function tf(e,t){Eh(e,t);var a=za(t.value),o=t.type;if(a!=null)o==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+a):e.value!==""+a&&(e.value=""+a);else if(o==="submit"||o==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?af(e,t.type,a):t.hasOwnProperty("defaultValue")&&af(e,t.type,za(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function km(e,t,a){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var o=t.type;if(!(o!=="submit"&&o!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,a||t===e.value||(e.value=t),e.defaultValue=t}a=e.name,a!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,a!==""&&(e.name=a)}function af(e,t,a){(t!=="number"||Ys(e.ownerDocument)!==e)&&(a==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+a&&(e.defaultValue=""+a))}var Rn=Array.isArray;function Lr(e,t,a,o){if(e=e.options,t){t={};for(var r=0;r<a.length;r++)t["$"+a[r]]=!0;for(a=0;a<e.length;a++)r=t.hasOwnProperty("$"+e[a].value),e[a].selected!==r&&(e[a].selected=r),r&&o&&(e[a].defaultSelected=!0)}else{for(a=""+za(a),t=null,r=0;r<e.length;r++){if(e[r].value===a){e[r].selected=!0,o&&(e[r].defaultSelected=!0);return}t!==null||e[r].disabled||(t=e[r])}t!==null&&(t.selected=!0)}}function of(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(T(91));return ie({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Pm(e,t){var a=t.value;if(a==null){if(a=t.children,t=t.defaultValue,a!=null){if(t!=null)throw Error(T(92));if(Rn(a)){if(1<a.length)throw Error(T(93));a=a[0]}t=a}t==null&&(t=""),a=t}e._wrapperState={initialValue:za(a)}}function Bh(e,t){var a=za(t.value),o=za(t.defaultValue);a!=null&&(a=""+a,a!==e.value&&(e.value=a),t.defaultValue==null&&e.defaultValue!==a&&(e.defaultValue=a)),o!=null&&(e.defaultValue=""+o)}function Mm(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Nh(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function rf(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Nh(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var ks,Oh=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,a,o,r){MSApp.execUnsafeLocalFunction(function(){return e(t,a,o,r)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(ks=ks||document.createElement("div"),ks.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=ks.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function ai(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Gn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},rL=["Webkit","ms","Moz","O"];Object.keys(Gn).forEach(function(e){rL.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Gn[t]=Gn[e]})});function Vh(e,t,a){return t==null||typeof t=="boolean"||t===""?"":a||typeof t!="number"||t===0||Gn.hasOwnProperty(e)&&Gn[e]?(""+t).trim():t+"px"}function Uh(e,t){e=e.style;for(var a in t)if(t.hasOwnProperty(a)){var o=a.indexOf("--")===0,r=Vh(a,t[a],o);a==="float"&&(a="cssFloat"),o?e.setProperty(a,r):e[a]=r}}var nL=ie({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function nf(e,t){if(t){if(nL[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(T(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(T(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(T(61))}if(t.style!=null&&typeof t.style!="object")throw Error(T(62))}}function sf(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var lf=null;function Kf(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var uf=null,Cr=null,Ir=null;function Tm(e){if(e=Li(e)){if(typeof uf!="function")throw Error(T(280));var t=e.stateNode;t&&(t=Pl(t),uf(e.stateNode,e.type,t))}}function Hh(e){Cr?Ir?Ir.push(e):Ir=[e]:Cr=e}function _h(){if(Cr){var e=Cr,t=Ir;if(Ir=Cr=null,Tm(e),t)for(e=0;e<t.length;e++)Tm(t[e])}}function zh(e,t){return e(t)}function qh(){}var Ad=!1;function Rh(e,t,a){if(Ad)return e(t,a);Ad=!0;try{return zh(e,t,a)}finally{Ad=!1,(Cr!==null||Ir!==null)&&(qh(),_h())}}function oi(e,t){var a=e.stateNode;if(a===null)return null;var o=Pl(a);if(o===null)return null;a=o[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(T(231,t,typeof a));return a}var df=!1;if(aa)try{ir={},Object.defineProperty(ir,"passive",{get:function(){df=!0}}),window.addEventListener("test",ir,ir),window.removeEventListener("test",ir,ir)}catch{df=!1}var ir;function iL(e,t,a,o,r,n,i,s,l){var d=Array.prototype.slice.call(arguments,3);try{t.apply(a,d)}catch(f){this.onError(f)}}var $n=!1,Js=null,el=!1,ff=null,sL={onError:function(e){$n=!0,Js=e}};function lL(e,t,a,o,r,n,i,s,l){$n=!1,Js=null,iL.apply(sL,arguments)}function uL(e,t,a,o,r,n,i,s,l){if(lL.apply(this,arguments),$n){if($n){var d=Js;$n=!1,Js=null}else throw Error(T(198));el||(el=!0,ff=d)}}function Oo(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function jh(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function bm(e){if(Oo(e)!==e)throw Error(T(188))}function dL(e){var t=e.alternate;if(!t){if(t=Oo(e),t===null)throw Error(T(188));return t!==e?null:e}for(var a=e,o=t;;){var r=a.return;if(r===null)break;var n=r.alternate;if(n===null){if(o=r.return,o!==null){a=o;continue}break}if(r.child===n.child){for(n=r.child;n;){if(n===a)return bm(r),e;if(n===o)return bm(r),t;n=n.sibling}throw Error(T(188))}if(a.return!==o.return)a=r,o=n;else{for(var i=!1,s=r.child;s;){if(s===a){i=!0,a=r,o=n;break}if(s===o){i=!0,o=r,a=n;break}s=s.sibling}if(!i){for(s=n.child;s;){if(s===a){i=!0,a=n,o=r;break}if(s===o){i=!0,o=n,a=r;break}s=s.sibling}if(!i)throw Error(T(189))}}if(a.alternate!==o)throw Error(T(190))}if(a.tag!==3)throw Error(T(188));return a.stateNode.current===a?e:t}function Wh(e){return e=dL(e),e!==null?Gh(e):null}function Gh(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Gh(e);if(t!==null)return t;e=e.sibling}return null}var $h=ft.unstable_scheduleCallback,Am=ft.unstable_cancelCallback,fL=ft.unstable_shouldYield,cL=ft.unstable_requestPaint,de=ft.unstable_now,pL=ft.unstable_getCurrentPriorityLevel,Xf=ft.unstable_ImmediatePriority,Kh=ft.unstable_UserBlockingPriority,tl=ft.unstable_NormalPriority,mL=ft.unstable_LowPriority,Xh=ft.unstable_IdlePriority,Il=null,_t=null;function hL(e){if(_t&&typeof _t.onCommitFiberRoot=="function")try{_t.onCommitFiberRoot(Il,e,void 0,(e.current.flags&128)===128)}catch{}}var Ft=Math.clz32?Math.clz32:yL,gL=Math.log,xL=Math.LN2;function yL(e){return e>>>=0,e===0?32:31-(gL(e)/xL|0)|0}var Ps=64,Ms=4194304;function jn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function al(e,t){var a=e.pendingLanes;if(a===0)return 0;var o=0,r=e.suspendedLanes,n=e.pingedLanes,i=a&268435455;if(i!==0){var s=i&~r;s!==0?o=jn(s):(n&=i,n!==0&&(o=jn(n)))}else i=a&~r,i!==0?o=jn(i):n!==0&&(o=jn(n));if(o===0)return 0;if(t!==0&&t!==o&&(t&r)===0&&(r=o&-o,n=t&-t,r>=n||r===16&&(n&4194240)!==0))return t;if((o&4)!==0&&(o|=a&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=o;0<t;)a=31-Ft(t),r=1<<a,o|=e[a],t&=~r;return o}function vL(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function LL(e,t){for(var a=e.suspendedLanes,o=e.pingedLanes,r=e.expirationTimes,n=e.pendingLanes;0<n;){var i=31-Ft(n),s=1<<i,l=r[i];l===-1?((s&a)===0||(s&o)!==0)&&(r[i]=vL(s,t)):l<=t&&(e.expiredLanes|=s),n&=~s}}function cf(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Qh(){var e=Ps;return Ps<<=1,(Ps&4194240)===0&&(Ps=64),e}function Fd(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function yi(e,t,a){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Ft(t),e[t]=a}function CL(e,t){var a=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var o=e.eventTimes;for(e=e.expirationTimes;0<a;){var r=31-Ft(a),n=1<<r;t[r]=0,o[r]=-1,e[r]=-1,a&=~n}}function Qf(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var o=31-Ft(a),r=1<<o;r&t|e[o]&t&&(e[o]|=t),a&=~r}}var K=0;function Zh(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Yh,Zf,Jh,eg,tg,pf=!1,Ts=[],Ea=null,Ba=null,Na=null,ri=new Map,ni=new Map,ba=[],IL="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Fm(e,t){switch(e){case"focusin":case"focusout":Ea=null;break;case"dragenter":case"dragleave":Ba=null;break;case"mouseover":case"mouseout":Na=null;break;case"pointerover":case"pointerout":ri.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":ni.delete(t.pointerId)}}function Nn(e,t,a,o,r,n){return e===null||e.nativeEvent!==n?(e={blockedOn:t,domEventName:a,eventSystemFlags:o,nativeEvent:n,targetContainers:[r]},t!==null&&(t=Li(t),t!==null&&Zf(t)),e):(e.eventSystemFlags|=o,t=e.targetContainers,r!==null&&t.indexOf(r)===-1&&t.push(r),e)}function SL(e,t,a,o,r){switch(t){case"focusin":return Ea=Nn(Ea,e,t,a,o,r),!0;case"dragenter":return Ba=Nn(Ba,e,t,a,o,r),!0;case"mouseover":return Na=Nn(Na,e,t,a,o,r),!0;case"pointerover":var n=r.pointerId;return ri.set(n,Nn(ri.get(n)||null,e,t,a,o,r)),!0;case"gotpointercapture":return n=r.pointerId,ni.set(n,Nn(ni.get(n)||null,e,t,a,o,r)),!0}return!1}function ag(e){var t=ko(e.target);if(t!==null){var a=Oo(t);if(a!==null){if(t=a.tag,t===13){if(t=jh(a),t!==null){e.blockedOn=t,tg(e.priority,function(){Jh(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function qs(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=mf(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(a===null){a=e.nativeEvent;var o=new a.constructor(a.type,a);lf=o,a.target.dispatchEvent(o),lf=null}else return t=Li(a),t!==null&&Zf(t),e.blockedOn=a,!1;t.shift()}return!0}function Dm(e,t,a){qs(e)&&a.delete(t)}function wL(){pf=!1,Ea!==null&&qs(Ea)&&(Ea=null),Ba!==null&&qs(Ba)&&(Ba=null),Na!==null&&qs(Na)&&(Na=null),ri.forEach(Dm),ni.forEach(Dm)}function On(e,t){e.blockedOn===t&&(e.blockedOn=null,pf||(pf=!0,ft.unstable_scheduleCallback(ft.unstable_NormalPriority,wL)))}function ii(e){function t(r){return On(r,e)}if(0<Ts.length){On(Ts[0],e);for(var a=1;a<Ts.length;a++){var o=Ts[a];o.blockedOn===e&&(o.blockedOn=null)}}for(Ea!==null&&On(Ea,e),Ba!==null&&On(Ba,e),Na!==null&&On(Na,e),ri.forEach(t),ni.forEach(t),a=0;a<ba.length;a++)o=ba[a],o.blockedOn===e&&(o.blockedOn=null);for(;0<ba.length&&(a=ba[0],a.blockedOn===null);)ag(a),a.blockedOn===null&&ba.shift()}var Sr=ia.ReactCurrentBatchConfig,ol=!0;function kL(e,t,a,o){var r=K,n=Sr.transition;Sr.transition=null;try{K=1,Yf(e,t,a,o)}finally{K=r,Sr.transition=n}}function PL(e,t,a,o){var r=K,n=Sr.transition;Sr.transition=null;try{K=4,Yf(e,t,a,o)}finally{K=r,Sr.transition=n}}function Yf(e,t,a,o){if(ol){var r=mf(e,t,a,o);if(r===null)Ud(e,t,o,rl,a),Fm(e,o);else if(SL(r,e,t,a,o))o.stopPropagation();else if(Fm(e,o),t&4&&-1<IL.indexOf(e)){for(;r!==null;){var n=Li(r);if(n!==null&&Yh(n),n=mf(e,t,a,o),n===null&&Ud(e,t,o,rl,a),n===r)break;r=n}r!==null&&o.stopPropagation()}else Ud(e,t,o,null,a)}}var rl=null;function mf(e,t,a,o){if(rl=null,e=Kf(o),e=ko(e),e!==null)if(t=Oo(e),t===null)e=null;else if(a=t.tag,a===13){if(e=jh(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return rl=e,null}function og(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(pL()){case Xf:return 1;case Kh:return 4;case tl:case mL:return 16;case Xh:return 536870912;default:return 16}default:return 16}}var Fa=null,Jf=null,Rs=null;function rg(){if(Rs)return Rs;var e,t=Jf,a=t.length,o,r="value"in Fa?Fa.value:Fa.textContent,n=r.length;for(e=0;e<a&&t[e]===r[e];e++);var i=a-e;for(o=1;o<=i&&t[a-o]===r[n-o];o++);return Rs=r.slice(e,1<o?1-o:void 0)}function js(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function bs(){return!0}function Em(){return!1}function ct(e){function t(a,o,r,n,i){this._reactName=a,this._targetInst=r,this.type=o,this.nativeEvent=n,this.target=i,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(a=e[s],this[s]=a?a(n):n[s]);return this.isDefaultPrevented=(n.defaultPrevented!=null?n.defaultPrevented:n.returnValue===!1)?bs:Em,this.isPropagationStopped=Em,this}return ie(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=bs)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=bs)},persist:function(){},isPersistent:bs}),t}var Er={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ec=ct(Er),vi=ie({},Er,{view:0,detail:0}),ML=ct(vi),Dd,Ed,Vn,Sl=ie({},vi,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Vn&&(Vn&&e.type==="mousemove"?(Dd=e.screenX-Vn.screenX,Ed=e.screenY-Vn.screenY):Ed=Dd=0,Vn=e),Dd)},movementY:function(e){return"movementY"in e?e.movementY:Ed}}),Bm=ct(Sl),TL=ie({},Sl,{dataTransfer:0}),bL=ct(TL),AL=ie({},vi,{relatedTarget:0}),Bd=ct(AL),FL=ie({},Er,{animationName:0,elapsedTime:0,pseudoElement:0}),DL=ct(FL),EL=ie({},Er,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),BL=ct(EL),NL=ie({},Er,{data:0}),Nm=ct(NL),OL={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},VL={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},UL={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function HL(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=UL[e])?!!t[e]:!1}function tc(){return HL}var _L=ie({},vi,{key:function(e){if(e.key){var t=OL[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=js(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?VL[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tc,charCode:function(e){return e.type==="keypress"?js(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?js(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),zL=ct(_L),qL=ie({},Sl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Om=ct(qL),RL=ie({},vi,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tc}),jL=ct(RL),WL=ie({},Er,{propertyName:0,elapsedTime:0,pseudoElement:0}),GL=ct(WL),$L=ie({},Sl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),KL=ct($L),XL=[9,13,27,32],ac=aa&&"CompositionEvent"in window,Kn=null;aa&&"documentMode"in document&&(Kn=document.documentMode);var QL=aa&&"TextEvent"in window&&!Kn,ng=aa&&(!ac||Kn&&8<Kn&&11>=Kn),Vm=" ",Um=!1;function ig(e,t){switch(e){case"keyup":return XL.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function sg(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var dr=!1;function ZL(e,t){switch(e){case"compositionend":return sg(t);case"keypress":return t.which!==32?null:(Um=!0,Vm);case"textInput":return e=t.data,e===Vm&&Um?null:e;default:return null}}function YL(e,t){if(dr)return e==="compositionend"||!ac&&ig(e,t)?(e=rg(),Rs=Jf=Fa=null,dr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ng&&t.locale!=="ko"?null:t.data;default:return null}}var JL={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Hm(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!JL[e.type]:t==="textarea"}function lg(e,t,a,o){Hh(o),t=nl(t,"onChange"),0<t.length&&(a=new ec("onChange","change",null,a,o),e.push({event:a,listeners:t}))}var Xn=null,si=null;function eC(e){vg(e,0)}function wl(e){var t=pr(e);if(Dh(t))return e}function tC(e,t){if(e==="change")return t}var ug=!1;aa&&(aa?(Fs="oninput"in document,Fs||(Nd=document.createElement("div"),Nd.setAttribute("oninput","return;"),Fs=typeof Nd.oninput=="function"),As=Fs):As=!1,ug=As&&(!document.documentMode||9<document.documentMode));var As,Fs,Nd;function _m(){Xn&&(Xn.detachEvent("onpropertychange",dg),si=Xn=null)}function dg(e){if(e.propertyName==="value"&&wl(si)){var t=[];lg(t,si,e,Kf(e)),Rh(eC,t)}}function aC(e,t,a){e==="focusin"?(_m(),Xn=t,si=a,Xn.attachEvent("onpropertychange",dg)):e==="focusout"&&_m()}function oC(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return wl(si)}function rC(e,t){if(e==="click")return wl(t)}function nC(e,t){if(e==="input"||e==="change")return wl(t)}function iC(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Et=typeof Object.is=="function"?Object.is:iC;function li(e,t){if(Et(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),o=Object.keys(t);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var r=a[o];if(!Xd.call(t,r)||!Et(e[r],t[r]))return!1}return!0}function zm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function qm(e,t){var a=zm(e);e=0;for(var o;a;){if(a.nodeType===3){if(o=e+a.textContent.length,e<=t&&o>=t)return{node:a,offset:t-e};e=o}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=zm(a)}}function fg(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?fg(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function cg(){for(var e=window,t=Ys();t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=Ys(e.document)}return t}function oc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function sC(e){var t=cg(),a=e.focusedElem,o=e.selectionRange;if(t!==a&&a&&a.ownerDocument&&fg(a.ownerDocument.documentElement,a)){if(o!==null&&oc(a)){if(t=o.start,e=o.end,e===void 0&&(e=t),"selectionStart"in a)a.selectionStart=t,a.selectionEnd=Math.min(e,a.value.length);else if(e=(t=a.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var r=a.textContent.length,n=Math.min(o.start,r);o=o.end===void 0?n:Math.min(o.end,r),!e.extend&&n>o&&(r=o,o=n,n=r),r=qm(a,n);var i=qm(a,o);r&&i&&(e.rangeCount!==1||e.anchorNode!==r.node||e.anchorOffset!==r.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(t=t.createRange(),t.setStart(r.node,r.offset),e.removeAllRanges(),n>o?(e.addRange(t),e.extend(i.node,i.offset)):(t.setEnd(i.node,i.offset),e.addRange(t)))}}for(t=[],e=a;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<t.length;a++)e=t[a],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var lC=aa&&"documentMode"in document&&11>=document.documentMode,fr=null,hf=null,Qn=null,gf=!1;function Rm(e,t,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;gf||fr==null||fr!==Ys(o)||(o=fr,"selectionStart"in o&&oc(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),Qn&&li(Qn,o)||(Qn=o,o=nl(hf,"onSelect"),0<o.length&&(t=new ec("onSelect","select",null,t,a),e.push({event:t,listeners:o}),t.target=fr)))}function Ds(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var cr={animationend:Ds("Animation","AnimationEnd"),animationiteration:Ds("Animation","AnimationIteration"),animationstart:Ds("Animation","AnimationStart"),transitionend:Ds("Transition","TransitionEnd")},Od={},pg={};aa&&(pg=document.createElement("div").style,"AnimationEvent"in window||(delete cr.animationend.animation,delete cr.animationiteration.animation,delete cr.animationstart.animation),"TransitionEvent"in window||delete cr.transitionend.transition);function kl(e){if(Od[e])return Od[e];if(!cr[e])return e;var t=cr[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in pg)return Od[e]=t[a];return e}var mg=kl("animationend"),hg=kl("animationiteration"),gg=kl("animationstart"),xg=kl("transitionend"),yg=new Map,jm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ra(e,t){yg.set(e,t),No(t,[e])}for(Es=0;Es<jm.length;Es++)Bs=jm[Es],Wm=Bs.toLowerCase(),Gm=Bs[0].toUpperCase()+Bs.slice(1),Ra(Wm,"on"+Gm);var Bs,Wm,Gm,Es;Ra(mg,"onAnimationEnd");Ra(hg,"onAnimationIteration");Ra(gg,"onAnimationStart");Ra("dblclick","onDoubleClick");Ra("focusin","onFocus");Ra("focusout","onBlur");Ra(xg,"onTransitionEnd");Pr("onMouseEnter",["mouseout","mouseover"]);Pr("onMouseLeave",["mouseout","mouseover"]);Pr("onPointerEnter",["pointerout","pointerover"]);Pr("onPointerLeave",["pointerout","pointerover"]);No("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));No("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));No("onBeforeInput",["compositionend","keypress","textInput","paste"]);No("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));No("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));No("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Wn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),uC=new Set("cancel close invalid load scroll toggle".split(" ").concat(Wn));function $m(e,t,a){var o=e.type||"unknown-event";e.currentTarget=a,uL(o,t,void 0,e),e.currentTarget=null}function vg(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var o=e[a],r=o.event;o=o.listeners;e:{var n=void 0;if(t)for(var i=o.length-1;0<=i;i--){var s=o[i],l=s.instance,d=s.currentTarget;if(s=s.listener,l!==n&&r.isPropagationStopped())break e;$m(r,s,d),n=l}else for(i=0;i<o.length;i++){if(s=o[i],l=s.instance,d=s.currentTarget,s=s.listener,l!==n&&r.isPropagationStopped())break e;$m(r,s,d),n=l}}}if(el)throw e=ff,el=!1,ff=null,e}function J(e,t){var a=t[Cf];a===void 0&&(a=t[Cf]=new Set);var o=e+"__bubble";a.has(o)||(Lg(t,e,2,!1),a.add(o))}function Vd(e,t,a){var o=0;t&&(o|=4),Lg(a,e,o,t)}var Ns="_reactListening"+Math.random().toString(36).slice(2);function ui(e){if(!e[Ns]){e[Ns]=!0,Mh.forEach(function(a){a!=="selectionchange"&&(uC.has(a)||Vd(a,!1,e),Vd(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Ns]||(t[Ns]=!0,Vd("selectionchange",!1,t))}}function Lg(e,t,a,o){switch(og(t)){case 1:var r=kL;break;case 4:r=PL;break;default:r=Yf}a=r.bind(null,t,a,e),r=void 0,!df||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(r=!0),o?r!==void 0?e.addEventListener(t,a,{capture:!0,passive:r}):e.addEventListener(t,a,!0):r!==void 0?e.addEventListener(t,a,{passive:r}):e.addEventListener(t,a,!1)}function Ud(e,t,a,o,r){var n=o;if((t&1)===0&&(t&2)===0&&o!==null)e:for(;;){if(o===null)return;var i=o.tag;if(i===3||i===4){var s=o.stateNode.containerInfo;if(s===r||s.nodeType===8&&s.parentNode===r)break;if(i===4)for(i=o.return;i!==null;){var l=i.tag;if((l===3||l===4)&&(l=i.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;i=i.return}for(;s!==null;){if(i=ko(s),i===null)return;if(l=i.tag,l===5||l===6){o=n=i;continue e}s=s.parentNode}}o=o.return}Rh(function(){var d=n,f=Kf(a),c=[];e:{var p=yg.get(e);if(p!==void 0){var y=ec,L=e;switch(e){case"keypress":if(js(a)===0)break e;case"keydown":case"keyup":y=zL;break;case"focusin":L="focus",y=Bd;break;case"focusout":L="blur",y=Bd;break;case"beforeblur":case"afterblur":y=Bd;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":y=Bm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":y=bL;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":y=jL;break;case mg:case hg:case gg:y=DL;break;case xg:y=GL;break;case"scroll":y=ML;break;case"wheel":y=KL;break;case"copy":case"cut":case"paste":y=BL;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":y=Om}var v=(t&4)!==0,P=!v&&e==="scroll",m=v?p!==null?p+"Capture":null:p;v=[];for(var h=d,g;h!==null;){g=h;var C=g.stateNode;if(g.tag===5&&C!==null&&(g=C,m!==null&&(C=oi(h,m),C!=null&&v.push(di(h,C,g)))),P)break;h=h.return}0<v.length&&(p=new y(p,L,null,a,f),c.push({event:p,listeners:v}))}}if((t&7)===0){e:{if(p=e==="mouseover"||e==="pointerover",y=e==="mouseout"||e==="pointerout",p&&a!==lf&&(L=a.relatedTarget||a.fromElement)&&(ko(L)||L[oa]))break e;if((y||p)&&(p=f.window===f?f:(p=f.ownerDocument)?p.defaultView||p.parentWindow:window,y?(L=a.relatedTarget||a.toElement,y=d,L=L?ko(L):null,L!==null&&(P=Oo(L),L!==P||L.tag!==5&&L.tag!==6)&&(L=null)):(y=null,L=d),y!==L)){if(v=Bm,C="onMouseLeave",m="onMouseEnter",h="mouse",(e==="pointerout"||e==="pointerover")&&(v=Om,C="onPointerLeave",m="onPointerEnter",h="pointer"),P=y==null?p:pr(y),g=L==null?p:pr(L),p=new v(C,h+"leave",y,a,f),p.target=P,p.relatedTarget=g,C=null,ko(f)===d&&(v=new v(m,h+"enter",L,a,f),v.target=g,v.relatedTarget=P,C=v),P=C,y&&L)t:{for(v=y,m=L,h=0,g=v;g;g=sr(g))h++;for(g=0,C=m;C;C=sr(C))g++;for(;0<h-g;)v=sr(v),h--;for(;0<g-h;)m=sr(m),g--;for(;h--;){if(v===m||m!==null&&v===m.alternate)break t;v=sr(v),m=sr(m)}v=null}else v=null;y!==null&&Km(c,p,y,v,!1),L!==null&&P!==null&&Km(c,P,L,v,!0)}}e:{if(p=d?pr(d):window,y=p.nodeName&&p.nodeName.toLowerCase(),y==="select"||y==="input"&&p.type==="file")var I=tC;else if(Hm(p))if(ug)I=nC;else{I=oC;var S=aC}else(y=p.nodeName)&&y.toLowerCase()==="input"&&(p.type==="checkbox"||p.type==="radio")&&(I=rC);if(I&&(I=I(e,d))){lg(c,I,a,f);break e}S&&S(e,p,d),e==="focusout"&&(S=p._wrapperState)&&S.controlled&&p.type==="number"&&af(p,"number",p.value)}switch(S=d?pr(d):window,e){case"focusin":(Hm(S)||S.contentEditable==="true")&&(fr=S,hf=d,Qn=null);break;case"focusout":Qn=hf=fr=null;break;case"mousedown":gf=!0;break;case"contextmenu":case"mouseup":case"dragend":gf=!1,Rm(c,a,f);break;case"selectionchange":if(lC)break;case"keydown":case"keyup":Rm(c,a,f)}var k;if(ac)e:{switch(e){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else dr?ig(e,a)&&(M="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(M="onCompositionStart");M&&(ng&&a.locale!=="ko"&&(dr||M!=="onCompositionStart"?M==="onCompositionEnd"&&dr&&(k=rg()):(Fa=f,Jf="value"in Fa?Fa.value:Fa.textContent,dr=!0)),S=nl(d,M),0<S.length&&(M=new Nm(M,e,null,a,f),c.push({event:M,listeners:S}),k?M.data=k:(k=sg(a),k!==null&&(M.data=k)))),(k=QL?ZL(e,a):YL(e,a))&&(d=nl(d,"onBeforeInput"),0<d.length&&(f=new Nm("onBeforeInput","beforeinput",null,a,f),c.push({event:f,listeners:d}),f.data=k))}vg(c,t)})}function di(e,t,a){return{instance:e,listener:t,currentTarget:a}}function nl(e,t){for(var a=t+"Capture",o=[];e!==null;){var r=e,n=r.stateNode;r.tag===5&&n!==null&&(r=n,n=oi(e,a),n!=null&&o.unshift(di(e,n,r)),n=oi(e,t),n!=null&&o.push(di(e,n,r))),e=e.return}return o}function sr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Km(e,t,a,o,r){for(var n=t._reactName,i=[];a!==null&&a!==o;){var s=a,l=s.alternate,d=s.stateNode;if(l!==null&&l===o)break;s.tag===5&&d!==null&&(s=d,r?(l=oi(a,n),l!=null&&i.unshift(di(a,l,s))):r||(l=oi(a,n),l!=null&&i.push(di(a,l,s)))),a=a.return}i.length!==0&&e.push({event:t,listeners:i})}var dC=/\\r\\n?/g,fC=/\\u0000|\\uFFFD/g;function Xm(e){return(typeof e=="string"?e:""+e).replace(dC,`\n`).replace(fC,"")}function Os(e,t,a){if(t=Xm(t),Xm(e)!==t&&a)throw Error(T(425))}function il(){}var xf=null,yf=null;function vf(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Lf=typeof setTimeout=="function"?setTimeout:void 0,cC=typeof clearTimeout=="function"?clearTimeout:void 0,Qm=typeof Promise=="function"?Promise:void 0,pC=typeof queueMicrotask=="function"?queueMicrotask:typeof Qm<"u"?function(e){return Qm.resolve(null).then(e).catch(mC)}:Lf;function mC(e){setTimeout(function(){throw e})}function Hd(e,t){var a=t,o=0;do{var r=a.nextSibling;if(e.removeChild(a),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(o===0){e.removeChild(r),ii(t);return}o--}else a!=="$"&&a!=="$?"&&a!=="$!"||o++;a=r}while(a);ii(t)}function Oa(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Zm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"){if(t===0)return e;t--}else a==="/$"&&t++}e=e.previousSibling}return null}var Br=Math.random().toString(36).slice(2),Ht="__reactFiber$"+Br,fi="__reactProps$"+Br,oa="__reactContainer$"+Br,Cf="__reactEvents$"+Br,hC="__reactListeners$"+Br,gC="__reactHandles$"+Br;function ko(e){var t=e[Ht];if(t)return t;for(var a=e.parentNode;a;){if(t=a[oa]||a[Ht]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=Zm(e);e!==null;){if(a=e[Ht])return a;e=Zm(e)}return t}e=a,a=e.parentNode}return null}function Li(e){return e=e[Ht]||e[oa],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function pr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(T(33))}function Pl(e){return e[fi]||null}var If=[],mr=-1;function ja(e){return{current:e}}function ee(e){0>mr||(e.current=If[mr],If[mr]=null,mr--)}function Z(e,t){mr++,If[mr]=e.current,e.current=t}var qa={},He=ja(qa),et=ja(!1),Ao=qa;function Mr(e,t){var a=e.type.contextTypes;if(!a)return qa;var o=e.stateNode;if(o&&o.__reactInternalMemoizedUnmaskedChildContext===t)return o.__reactInternalMemoizedMaskedChildContext;var r={},n;for(n in a)r[n]=t[n];return o&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=r),r}function tt(e){return e=e.childContextTypes,e!=null}function sl(){ee(et),ee(He)}function Ym(e,t,a){if(He.current!==qa)throw Error(T(168));Z(He,t),Z(et,a)}function Cg(e,t,a){var o=e.stateNode;if(t=t.childContextTypes,typeof o.getChildContext!="function")return a;o=o.getChildContext();for(var r in o)if(!(r in t))throw Error(T(108,aL(e)||"Unknown",r));return ie({},a,o)}function ll(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||qa,Ao=He.current,Z(He,e),Z(et,et.current),!0}function Jm(e,t,a){var o=e.stateNode;if(!o)throw Error(T(169));a?(e=Cg(e,t,Ao),o.__reactInternalMemoizedMergedChildContext=e,ee(et),ee(He),Z(He,e)):ee(et),Z(et,a)}var Yt=null,Ml=!1,_d=!1;function Ig(e){Yt===null?Yt=[e]:Yt.push(e)}function xC(e){Ml=!0,Ig(e)}function Wa(){if(!_d&&Yt!==null){_d=!0;var e=0,t=K;try{var a=Yt;for(K=1;e<a.length;e++){var o=a[e];do o=o(!0);while(o!==null)}Yt=null,Ml=!1}catch(r){throw Yt!==null&&(Yt=Yt.slice(e+1)),$h(Xf,Wa),r}finally{K=t,_d=!1}}return null}var hr=[],gr=0,ul=null,dl=0,vt=[],Lt=0,Fo=null,Jt=1,ea="";function So(e,t){hr[gr++]=dl,hr[gr++]=ul,ul=e,dl=t}function Sg(e,t,a){vt[Lt++]=Jt,vt[Lt++]=ea,vt[Lt++]=Fo,Fo=e;var o=Jt;e=ea;var r=32-Ft(o)-1;o&=~(1<<r),a+=1;var n=32-Ft(t)+r;if(30<n){var i=r-r%5;n=(o&(1<<i)-1).toString(32),o>>=i,r-=i,Jt=1<<32-Ft(t)+r|a<<r|o,ea=n+e}else Jt=1<<n|a<<r|o,ea=e}function rc(e){e.return!==null&&(So(e,1),Sg(e,1,0))}function nc(e){for(;e===ul;)ul=hr[--gr],hr[gr]=null,dl=hr[--gr],hr[gr]=null;for(;e===Fo;)Fo=vt[--Lt],vt[Lt]=null,ea=vt[--Lt],vt[Lt]=null,Jt=vt[--Lt],vt[Lt]=null}var dt=null,ut=null,oe=!1,At=null;function wg(e,t){var a=Ct(5,null,null,0);a.elementType="DELETED",a.stateNode=t,a.return=e,t=e.deletions,t===null?(e.deletions=[a],e.flags|=16):t.push(a)}function eh(e,t){switch(e.tag){case 5:var a=e.type;return t=t.nodeType!==1||a.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,dt=e,ut=Oa(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,dt=e,ut=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(a=Fo!==null?{id:Jt,overflow:ea}:null,e.memoizedState={dehydrated:t,treeContext:a,retryLane:1073741824},a=Ct(18,null,null,0),a.stateNode=t,a.return=e,e.child=a,dt=e,ut=null,!0):!1;default:return!1}}function Sf(e){return(e.mode&1)!==0&&(e.flags&128)===0}function wf(e){if(oe){var t=ut;if(t){var a=t;if(!eh(e,t)){if(Sf(e))throw Error(T(418));t=Oa(a.nextSibling);var o=dt;t&&eh(e,t)?wg(o,a):(e.flags=e.flags&-4097|2,oe=!1,dt=e)}}else{if(Sf(e))throw Error(T(418));e.flags=e.flags&-4097|2,oe=!1,dt=e}}}function th(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;dt=e}function Vs(e){if(e!==dt)return!1;if(!oe)return th(e),oe=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!vf(e.type,e.memoizedProps)),t&&(t=ut)){if(Sf(e))throw kg(),Error(T(418));for(;t;)wg(e,t),t=Oa(t.nextSibling)}if(th(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(T(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"){if(t===0){ut=Oa(e.nextSibling);break e}t--}else a!=="$"&&a!=="$!"&&a!=="$?"||t++}e=e.nextSibling}ut=null}}else ut=dt?Oa(e.stateNode.nextSibling):null;return!0}function kg(){for(var e=ut;e;)e=Oa(e.nextSibling)}function Tr(){ut=dt=null,oe=!1}function ic(e){At===null?At=[e]:At.push(e)}var yC=ia.ReactCurrentBatchConfig;function Un(e,t,a){if(e=a.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(T(309));var o=a.stateNode}if(!o)throw Error(T(147,e));var r=o,n=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===n?t.ref:(t=function(i){var s=r.refs;i===null?delete s[n]:s[n]=i},t._stringRef=n,t)}if(typeof e!="string")throw Error(T(284));if(!a._owner)throw Error(T(290,e))}return e}function Us(e,t){throw e=Object.prototype.toString.call(t),Error(T(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function ah(e){var t=e._init;return t(e._payload)}function Pg(e){function t(m,h){if(e){var g=m.deletions;g===null?(m.deletions=[h],m.flags|=16):g.push(h)}}function a(m,h){if(!e)return null;for(;h!==null;)t(m,h),h=h.sibling;return null}function o(m,h){for(m=new Map;h!==null;)h.key!==null?m.set(h.key,h):m.set(h.index,h),h=h.sibling;return m}function r(m,h){return m=_a(m,h),m.index=0,m.sibling=null,m}function n(m,h,g){return m.index=g,e?(g=m.alternate,g!==null?(g=g.index,g<h?(m.flags|=2,h):g):(m.flags|=2,h)):(m.flags|=1048576,h)}function i(m){return e&&m.alternate===null&&(m.flags|=2),m}function s(m,h,g,C){return h===null||h.tag!==6?(h=$d(g,m.mode,C),h.return=m,h):(h=r(h,g),h.return=m,h)}function l(m,h,g,C){var I=g.type;return I===ur?f(m,h,g.props.children,C,g.key):h!==null&&(h.elementType===I||typeof I=="object"&&I!==null&&I.$$typeof===Ma&&ah(I)===h.type)?(C=r(h,g.props),C.ref=Un(m,h,g),C.return=m,C):(C=Zs(g.type,g.key,g.props,null,m.mode,C),C.ref=Un(m,h,g),C.return=m,C)}function d(m,h,g,C){return h===null||h.tag!==4||h.stateNode.containerInfo!==g.containerInfo||h.stateNode.implementation!==g.implementation?(h=Kd(g,m.mode,C),h.return=m,h):(h=r(h,g.children||[]),h.return=m,h)}function f(m,h,g,C,I){return h===null||h.tag!==7?(h=bo(g,m.mode,C,I),h.return=m,h):(h=r(h,g),h.return=m,h)}function c(m,h,g){if(typeof h=="string"&&h!==""||typeof h=="number")return h=$d(""+h,m.mode,g),h.return=m,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Ss:return g=Zs(h.type,h.key,h.props,null,m.mode,g),g.ref=Un(m,null,h),g.return=m,g;case lr:return h=Kd(h,m.mode,g),h.return=m,h;case Ma:var C=h._init;return c(m,C(h._payload),g)}if(Rn(h)||Bn(h))return h=bo(h,m.mode,g,null),h.return=m,h;Us(m,h)}return null}function p(m,h,g,C){var I=h!==null?h.key:null;if(typeof g=="string"&&g!==""||typeof g=="number")return I!==null?null:s(m,h,""+g,C);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Ss:return g.key===I?l(m,h,g,C):null;case lr:return g.key===I?d(m,h,g,C):null;case Ma:return I=g._init,p(m,h,I(g._payload),C)}if(Rn(g)||Bn(g))return I!==null?null:f(m,h,g,C,null);Us(m,g)}return null}function y(m,h,g,C,I){if(typeof C=="string"&&C!==""||typeof C=="number")return m=m.get(g)||null,s(h,m,""+C,I);if(typeof C=="object"&&C!==null){switch(C.$$typeof){case Ss:return m=m.get(C.key===null?g:C.key)||null,l(h,m,C,I);case lr:return m=m.get(C.key===null?g:C.key)||null,d(h,m,C,I);case Ma:var S=C._init;return y(m,h,g,S(C._payload),I)}if(Rn(C)||Bn(C))return m=m.get(g)||null,f(h,m,C,I,null);Us(h,C)}return null}function L(m,h,g,C){for(var I=null,S=null,k=h,M=h=0,V=null;k!==null&&M<g.length;M++){k.index>M?(V=k,k=null):V=k.sibling;var B=p(m,k,g[M],C);if(B===null){k===null&&(k=V);break}e&&k&&B.alternate===null&&t(m,k),h=n(B,h,M),S===null?I=B:S.sibling=B,S=B,k=V}if(M===g.length)return a(m,k),oe&&So(m,M),I;if(k===null){for(;M<g.length;M++)k=c(m,g[M],C),k!==null&&(h=n(k,h,M),S===null?I=k:S.sibling=k,S=k);return oe&&So(m,M),I}for(k=o(m,k);M<g.length;M++)V=y(k,m,M,g[M],C),V!==null&&(e&&V.alternate!==null&&k.delete(V.key===null?M:V.key),h=n(V,h,M),S===null?I=V:S.sibling=V,S=V);return e&&k.forEach(function(xe){return t(m,xe)}),oe&&So(m,M),I}function v(m,h,g,C){var I=Bn(g);if(typeof I!="function")throw Error(T(150));if(g=I.call(g),g==null)throw Error(T(151));for(var S=I=null,k=h,M=h=0,V=null,B=g.next();k!==null&&!B.done;M++,B=g.next()){k.index>M?(V=k,k=null):V=k.sibling;var xe=p(m,k,B.value,C);if(xe===null){k===null&&(k=V);break}e&&k&&xe.alternate===null&&t(m,k),h=n(xe,h,M),S===null?I=xe:S.sibling=xe,S=xe,k=V}if(B.done)return a(m,k),oe&&So(m,M),I;if(k===null){for(;!B.done;M++,B=g.next())B=c(m,B.value,C),B!==null&&(h=n(B,h,M),S===null?I=B:S.sibling=B,S=B);return oe&&So(m,M),I}for(k=o(m,k);!B.done;M++,B=g.next())B=y(k,m,M,B.value,C),B!==null&&(e&&B.alternate!==null&&k.delete(B.key===null?M:B.key),h=n(B,h,M),S===null?I=B:S.sibling=B,S=B);return e&&k.forEach(function(pe){return t(m,pe)}),oe&&So(m,M),I}function P(m,h,g,C){if(typeof g=="object"&&g!==null&&g.type===ur&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Ss:e:{for(var I=g.key,S=h;S!==null;){if(S.key===I){if(I=g.type,I===ur){if(S.tag===7){a(m,S.sibling),h=r(S,g.props.children),h.return=m,m=h;break e}}else if(S.elementType===I||typeof I=="object"&&I!==null&&I.$$typeof===Ma&&ah(I)===S.type){a(m,S.sibling),h=r(S,g.props),h.ref=Un(m,S,g),h.return=m,m=h;break e}a(m,S);break}else t(m,S);S=S.sibling}g.type===ur?(h=bo(g.props.children,m.mode,C,g.key),h.return=m,m=h):(C=Zs(g.type,g.key,g.props,null,m.mode,C),C.ref=Un(m,h,g),C.return=m,m=C)}return i(m);case lr:e:{for(S=g.key;h!==null;){if(h.key===S)if(h.tag===4&&h.stateNode.containerInfo===g.containerInfo&&h.stateNode.implementation===g.implementation){a(m,h.sibling),h=r(h,g.children||[]),h.return=m,m=h;break e}else{a(m,h);break}else t(m,h);h=h.sibling}h=Kd(g,m.mode,C),h.return=m,m=h}return i(m);case Ma:return S=g._init,P(m,h,S(g._payload),C)}if(Rn(g))return L(m,h,g,C);if(Bn(g))return v(m,h,g,C);Us(m,g)}return typeof g=="string"&&g!==""||typeof g=="number"?(g=""+g,h!==null&&h.tag===6?(a(m,h.sibling),h=r(h,g),h.return=m,m=h):(a(m,h),h=$d(g,m.mode,C),h.return=m,m=h),i(m)):a(m,h)}return P}var br=Pg(!0),Mg=Pg(!1),fl=ja(null),cl=null,xr=null,sc=null;function lc(){sc=xr=cl=null}function uc(e){var t=fl.current;ee(fl),e._currentValue=t}function kf(e,t,a){for(;e!==null;){var o=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,o!==null&&(o.childLanes|=t)):o!==null&&(o.childLanes&t)!==t&&(o.childLanes|=t),e===a)break;e=e.return}}function wr(e,t){cl=e,sc=xr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Je=!0),e.firstContext=null)}function St(e){var t=e._currentValue;if(sc!==e)if(e={context:e,memoizedValue:t,next:null},xr===null){if(cl===null)throw Error(T(308));xr=e,cl.dependencies={lanes:0,firstContext:e}}else xr=xr.next=e;return t}var Po=null;function dc(e){Po===null?Po=[e]:Po.push(e)}function Tg(e,t,a,o){var r=t.interleaved;return r===null?(a.next=a,dc(t)):(a.next=r.next,r.next=a),t.interleaved=a,ra(e,o)}function ra(e,t){e.lanes|=t;var a=e.alternate;for(a!==null&&(a.lanes|=t),a=e,e=e.return;e!==null;)e.childLanes|=t,a=e.alternate,a!==null&&(a.childLanes|=t),a=e,e=e.return;return a.tag===3?a.stateNode:null}var Ta=!1;function fc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function bg(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function ta(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Va(e,t,a){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(G&2)!==0){var r=o.pending;return r===null?t.next=t:(t.next=r.next,r.next=t),o.pending=t,ra(e,a)}return r=o.interleaved,r===null?(t.next=t,dc(o)):(t.next=r.next,r.next=t),o.interleaved=t,ra(e,a)}function Ws(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194240)!==0)){var o=t.lanes;o&=e.pendingLanes,a|=o,t.lanes=a,Qf(e,a)}}function oh(e,t){var a=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var r=null,n=null;if(a=a.firstBaseUpdate,a!==null){do{var i={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};n===null?r=n=i:n=n.next=i,a=a.next}while(a!==null);n===null?r=n=t:n=n.next=t}else r=n=t;a={baseState:o.baseState,firstBaseUpdate:r,lastBaseUpdate:n,shared:o.shared,effects:o.effects},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}function pl(e,t,a,o){var r=e.updateQueue;Ta=!1;var n=r.firstBaseUpdate,i=r.lastBaseUpdate,s=r.shared.pending;if(s!==null){r.shared.pending=null;var l=s,d=l.next;l.next=null,i===null?n=d:i.next=d,i=l;var f=e.alternate;f!==null&&(f=f.updateQueue,s=f.lastBaseUpdate,s!==i&&(s===null?f.firstBaseUpdate=d:s.next=d,f.lastBaseUpdate=l))}if(n!==null){var c=r.baseState;i=0,f=d=l=null,s=n;do{var p=s.lane,y=s.eventTime;if((o&p)===p){f!==null&&(f=f.next={eventTime:y,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var L=e,v=s;switch(p=t,y=a,v.tag){case 1:if(L=v.payload,typeof L=="function"){c=L.call(y,c,p);break e}c=L;break e;case 3:L.flags=L.flags&-65537|128;case 0:if(L=v.payload,p=typeof L=="function"?L.call(y,c,p):L,p==null)break e;c=ie({},c,p);break e;case 2:Ta=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,p=r.effects,p===null?r.effects=[s]:p.push(s))}else y={eventTime:y,lane:p,tag:s.tag,payload:s.payload,callback:s.callback,next:null},f===null?(d=f=y,l=c):f=f.next=y,i|=p;if(s=s.next,s===null){if(s=r.shared.pending,s===null)break;p=s,s=p.next,p.next=null,r.lastBaseUpdate=p,r.shared.pending=null}}while(!0);if(f===null&&(l=c),r.baseState=l,r.firstBaseUpdate=d,r.lastBaseUpdate=f,t=r.shared.interleaved,t!==null){r=t;do i|=r.lane,r=r.next;while(r!==t)}else n===null&&(r.shared.lanes=0);Eo|=i,e.lanes=i,e.memoizedState=c}}function rh(e,t,a){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var o=e[t],r=o.callback;if(r!==null){if(o.callback=null,o=a,typeof r!="function")throw Error(T(191,r));r.call(o)}}}var Ci={},zt=ja(Ci),ci=ja(Ci),pi=ja(Ci);function Mo(e){if(e===Ci)throw Error(T(174));return e}function cc(e,t){switch(Z(pi,t),Z(ci,e),Z(zt,Ci),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:rf(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=rf(t,e)}ee(zt),Z(zt,t)}function Ar(){ee(zt),ee(ci),ee(pi)}function Ag(e){Mo(pi.current);var t=Mo(zt.current),a=rf(t,e.type);t!==a&&(Z(ci,e),Z(zt,a))}function pc(e){ci.current===e&&(ee(zt),ee(ci))}var re=ja(0);function ml(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var zd=[];function mc(){for(var e=0;e<zd.length;e++)zd[e]._workInProgressVersionPrimary=null;zd.length=0}var Gs=ia.ReactCurrentDispatcher,qd=ia.ReactCurrentBatchConfig,Do=0,ne=null,ye=null,Ce=null,hl=!1,Zn=!1,mi=0,vC=0;function Oe(){throw Error(T(321))}function hc(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Et(e[a],t[a]))return!1;return!0}function gc(e,t,a,o,r,n){if(Do=n,ne=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Gs.current=e===null||e.memoizedState===null?SC:wC,e=a(o,r),Zn){n=0;do{if(Zn=!1,mi=0,25<=n)throw Error(T(301));n+=1,Ce=ye=null,t.updateQueue=null,Gs.current=kC,e=a(o,r)}while(Zn)}if(Gs.current=gl,t=ye!==null&&ye.next!==null,Do=0,Ce=ye=ne=null,hl=!1,t)throw Error(T(300));return e}function xc(){var e=mi!==0;return mi=0,e}function Ut(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ce===null?ne.memoizedState=Ce=e:Ce=Ce.next=e,Ce}function wt(){if(ye===null){var e=ne.alternate;e=e!==null?e.memoizedState:null}else e=ye.next;var t=Ce===null?ne.memoizedState:Ce.next;if(t!==null)Ce=t,ye=e;else{if(e===null)throw Error(T(310));ye=e,e={memoizedState:ye.memoizedState,baseState:ye.baseState,baseQueue:ye.baseQueue,queue:ye.queue,next:null},Ce===null?ne.memoizedState=Ce=e:Ce=Ce.next=e}return Ce}function hi(e,t){return typeof t=="function"?t(e):t}function Rd(e){var t=wt(),a=t.queue;if(a===null)throw Error(T(311));a.lastRenderedReducer=e;var o=ye,r=o.baseQueue,n=a.pending;if(n!==null){if(r!==null){var i=r.next;r.next=n.next,n.next=i}o.baseQueue=r=n,a.pending=null}if(r!==null){n=r.next,o=o.baseState;var s=i=null,l=null,d=n;do{var f=d.lane;if((Do&f)===f)l!==null&&(l=l.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),o=d.hasEagerState?d.eagerState:e(o,d.action);else{var c={lane:f,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};l===null?(s=l=c,i=o):l=l.next=c,ne.lanes|=f,Eo|=f}d=d.next}while(d!==null&&d!==n);l===null?i=o:l.next=s,Et(o,t.memoizedState)||(Je=!0),t.memoizedState=o,t.baseState=i,t.baseQueue=l,a.lastRenderedState=o}if(e=a.interleaved,e!==null){r=e;do n=r.lane,ne.lanes|=n,Eo|=n,r=r.next;while(r!==e)}else r===null&&(a.lanes=0);return[t.memoizedState,a.dispatch]}function jd(e){var t=wt(),a=t.queue;if(a===null)throw Error(T(311));a.lastRenderedReducer=e;var o=a.dispatch,r=a.pending,n=t.memoizedState;if(r!==null){a.pending=null;var i=r=r.next;do n=e(n,i.action),i=i.next;while(i!==r);Et(n,t.memoizedState)||(Je=!0),t.memoizedState=n,t.baseQueue===null&&(t.baseState=n),a.lastRenderedState=n}return[n,o]}function Fg(){}function Dg(e,t){var a=ne,o=wt(),r=t(),n=!Et(o.memoizedState,r);if(n&&(o.memoizedState=r,Je=!0),o=o.queue,yc(Ng.bind(null,a,o,e),[e]),o.getSnapshot!==t||n||Ce!==null&&Ce.memoizedState.tag&1){if(a.flags|=2048,gi(9,Bg.bind(null,a,o,r,t),void 0,null),Ie===null)throw Error(T(349));(Do&30)!==0||Eg(a,t,r)}return r}function Eg(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=ne.updateQueue,t===null?(t={lastEffect:null,stores:null},ne.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function Bg(e,t,a,o){t.value=a,t.getSnapshot=o,Og(t)&&Vg(e)}function Ng(e,t,a){return a(function(){Og(t)&&Vg(e)})}function Og(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Et(e,a)}catch{return!0}}function Vg(e){var t=ra(e,1);t!==null&&Dt(t,e,1,-1)}function nh(e){var t=Ut();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:hi,lastRenderedState:e},t.queue=e,e=e.dispatch=IC.bind(null,ne,e),[t.memoizedState,e]}function gi(e,t,a,o){return e={tag:e,create:t,destroy:a,deps:o,next:null},t=ne.updateQueue,t===null?(t={lastEffect:null,stores:null},ne.updateQueue=t,t.lastEffect=e.next=e):(a=t.lastEffect,a===null?t.lastEffect=e.next=e:(o=a.next,a.next=e,e.next=o,t.lastEffect=e)),e}function Ug(){return wt().memoizedState}function $s(e,t,a,o){var r=Ut();ne.flags|=e,r.memoizedState=gi(1|t,a,void 0,o===void 0?null:o)}function Tl(e,t,a,o){var r=wt();o=o===void 0?null:o;var n=void 0;if(ye!==null){var i=ye.memoizedState;if(n=i.destroy,o!==null&&hc(o,i.deps)){r.memoizedState=gi(t,a,n,o);return}}ne.flags|=e,r.memoizedState=gi(1|t,a,n,o)}function ih(e,t){return $s(8390656,8,e,t)}function yc(e,t){return Tl(2048,8,e,t)}function Hg(e,t){return Tl(4,2,e,t)}function _g(e,t){return Tl(4,4,e,t)}function zg(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function qg(e,t,a){return a=a!=null?a.concat([e]):null,Tl(4,4,zg.bind(null,t,e),a)}function vc(){}function Rg(e,t){var a=wt();t=t===void 0?null:t;var o=a.memoizedState;return o!==null&&t!==null&&hc(t,o[1])?o[0]:(a.memoizedState=[e,t],e)}function jg(e,t){var a=wt();t=t===void 0?null:t;var o=a.memoizedState;return o!==null&&t!==null&&hc(t,o[1])?o[0]:(e=e(),a.memoizedState=[e,t],e)}function Wg(e,t,a){return(Do&21)===0?(e.baseState&&(e.baseState=!1,Je=!0),e.memoizedState=a):(Et(a,t)||(a=Qh(),ne.lanes|=a,Eo|=a,e.baseState=!0),t)}function LC(e,t){var a=K;K=a!==0&&4>a?a:4,e(!0);var o=qd.transition;qd.transition={};try{e(!1),t()}finally{K=a,qd.transition=o}}function Gg(){return wt().memoizedState}function CC(e,t,a){var o=Ha(e);if(a={lane:o,action:a,hasEagerState:!1,eagerState:null,next:null},$g(e))Kg(t,a);else if(a=Tg(e,t,a,o),a!==null){var r=Ge();Dt(a,e,o,r),Xg(a,t,o)}}function IC(e,t,a){var o=Ha(e),r={lane:o,action:a,hasEagerState:!1,eagerState:null,next:null};if($g(e))Kg(t,r);else{var n=e.alternate;if(e.lanes===0&&(n===null||n.lanes===0)&&(n=t.lastRenderedReducer,n!==null))try{var i=t.lastRenderedState,s=n(i,a);if(r.hasEagerState=!0,r.eagerState=s,Et(s,i)){var l=t.interleaved;l===null?(r.next=r,dc(t)):(r.next=l.next,l.next=r),t.interleaved=r;return}}catch{}finally{}a=Tg(e,t,r,o),a!==null&&(r=Ge(),Dt(a,e,o,r),Xg(a,t,o))}}function $g(e){var t=e.alternate;return e===ne||t!==null&&t===ne}function Kg(e,t){Zn=hl=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function Xg(e,t,a){if((a&4194240)!==0){var o=t.lanes;o&=e.pendingLanes,a|=o,t.lanes=a,Qf(e,a)}}var gl={readContext:St,useCallback:Oe,useContext:Oe,useEffect:Oe,useImperativeHandle:Oe,useInsertionEffect:Oe,useLayoutEffect:Oe,useMemo:Oe,useReducer:Oe,useRef:Oe,useState:Oe,useDebugValue:Oe,useDeferredValue:Oe,useTransition:Oe,useMutableSource:Oe,useSyncExternalStore:Oe,useId:Oe,unstable_isNewReconciler:!1},SC={readContext:St,useCallback:function(e,t){return Ut().memoizedState=[e,t===void 0?null:t],e},useContext:St,useEffect:ih,useImperativeHandle:function(e,t,a){return a=a!=null?a.concat([e]):null,$s(4194308,4,zg.bind(null,t,e),a)},useLayoutEffect:function(e,t){return $s(4194308,4,e,t)},useInsertionEffect:function(e,t){return $s(4,2,e,t)},useMemo:function(e,t){var a=Ut();return t=t===void 0?null:t,e=e(),a.memoizedState=[e,t],e},useReducer:function(e,t,a){var o=Ut();return t=a!==void 0?a(t):t,o.memoizedState=o.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},o.queue=e,e=e.dispatch=CC.bind(null,ne,e),[o.memoizedState,e]},useRef:function(e){var t=Ut();return e={current:e},t.memoizedState=e},useState:nh,useDebugValue:vc,useDeferredValue:function(e){return Ut().memoizedState=e},useTransition:function(){var e=nh(!1),t=e[0];return e=LC.bind(null,e[1]),Ut().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,a){var o=ne,r=Ut();if(oe){if(a===void 0)throw Error(T(407));a=a()}else{if(a=t(),Ie===null)throw Error(T(349));(Do&30)!==0||Eg(o,t,a)}r.memoizedState=a;var n={value:a,getSnapshot:t};return r.queue=n,ih(Ng.bind(null,o,n,e),[e]),o.flags|=2048,gi(9,Bg.bind(null,o,n,a,t),void 0,null),a},useId:function(){var e=Ut(),t=Ie.identifierPrefix;if(oe){var a=ea,o=Jt;a=(o&~(1<<32-Ft(o)-1)).toString(32)+a,t=":"+t+"R"+a,a=mi++,0<a&&(t+="H"+a.toString(32)),t+=":"}else a=vC++,t=":"+t+"r"+a.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},wC={readContext:St,useCallback:Rg,useContext:St,useEffect:yc,useImperativeHandle:qg,useInsertionEffect:Hg,useLayoutEffect:_g,useMemo:jg,useReducer:Rd,useRef:Ug,useState:function(){return Rd(hi)},useDebugValue:vc,useDeferredValue:function(e){var t=wt();return Wg(t,ye.memoizedState,e)},useTransition:function(){var e=Rd(hi)[0],t=wt().memoizedState;return[e,t]},useMutableSource:Fg,useSyncExternalStore:Dg,useId:Gg,unstable_isNewReconciler:!1},kC={readContext:St,useCallback:Rg,useContext:St,useEffect:yc,useImperativeHandle:qg,useInsertionEffect:Hg,useLayoutEffect:_g,useMemo:jg,useReducer:jd,useRef:Ug,useState:function(){return jd(hi)},useDebugValue:vc,useDeferredValue:function(e){var t=wt();return ye===null?t.memoizedState=e:Wg(t,ye.memoizedState,e)},useTransition:function(){var e=jd(hi)[0],t=wt().memoizedState;return[e,t]},useMutableSource:Fg,useSyncExternalStore:Dg,useId:Gg,unstable_isNewReconciler:!1};function Tt(e,t){if(e&&e.defaultProps){t=ie({},t),e=e.defaultProps;for(var a in e)t[a]===void 0&&(t[a]=e[a]);return t}return t}function Pf(e,t,a,o){t=e.memoizedState,a=a(o,t),a=a==null?t:ie({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var bl={isMounted:function(e){return(e=e._reactInternals)?Oo(e)===e:!1},enqueueSetState:function(e,t,a){e=e._reactInternals;var o=Ge(),r=Ha(e),n=ta(o,r);n.payload=t,a!=null&&(n.callback=a),t=Va(e,n,r),t!==null&&(Dt(t,e,r,o),Ws(t,e,r))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var o=Ge(),r=Ha(e),n=ta(o,r);n.tag=1,n.payload=t,a!=null&&(n.callback=a),t=Va(e,n,r),t!==null&&(Dt(t,e,r,o),Ws(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Ge(),o=Ha(e),r=ta(a,o);r.tag=2,t!=null&&(r.callback=t),t=Va(e,r,o),t!==null&&(Dt(t,e,o,a),Ws(t,e,o))}};function sh(e,t,a,o,r,n,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,n,i):t.prototype&&t.prototype.isPureReactComponent?!li(a,o)||!li(r,n):!0}function Qg(e,t,a){var o=!1,r=qa,n=t.contextType;return typeof n=="object"&&n!==null?n=St(n):(r=tt(t)?Ao:He.current,o=t.contextTypes,n=(o=o!=null)?Mr(e,r):qa),t=new t(a,n),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=bl,e.stateNode=t,t._reactInternals=e,o&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=r,e.__reactInternalMemoizedMaskedChildContext=n),t}function lh(e,t,a,o){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,o),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,o),t.state!==e&&bl.enqueueReplaceState(t,t.state,null)}function Mf(e,t,a,o){var r=e.stateNode;r.props=a,r.state=e.memoizedState,r.refs={},fc(e);var n=t.contextType;typeof n=="object"&&n!==null?r.context=St(n):(n=tt(t)?Ao:He.current,r.context=Mr(e,n)),r.state=e.memoizedState,n=t.getDerivedStateFromProps,typeof n=="function"&&(Pf(e,t,n,a),r.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(t=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),t!==r.state&&bl.enqueueReplaceState(r,r.state,null),pl(e,a,r,o),r.state=e.memoizedState),typeof r.componentDidMount=="function"&&(e.flags|=4194308)}function Fr(e,t){try{var a="",o=t;do a+=tL(o),o=o.return;while(o);var r=a}catch(n){r=`\nError generating stack: `+n.message+`\n`+n.stack}return{value:e,source:t,stack:r,digest:null}}function Wd(e,t,a){return{value:e,source:null,stack:a??null,digest:t??null}}function Tf(e,t){try{console.error(t.value)}catch(a){setTimeout(function(){throw a})}}var PC=typeof WeakMap=="function"?WeakMap:Map;function Zg(e,t,a){a=ta(-1,a),a.tag=3,a.payload={element:null};var o=t.value;return a.callback=function(){yl||(yl=!0,Uf=o),Tf(e,t)},a}function Yg(e,t,a){a=ta(-1,a),a.tag=3;var o=e.type.getDerivedStateFromError;if(typeof o=="function"){var r=t.value;a.payload=function(){return o(r)},a.callback=function(){Tf(e,t)}}var n=e.stateNode;return n!==null&&typeof n.componentDidCatch=="function"&&(a.callback=function(){Tf(e,t),typeof o!="function"&&(Ua===null?Ua=new Set([this]):Ua.add(this));var i=t.stack;this.componentDidCatch(t.value,{componentStack:i!==null?i:""})}),a}function uh(e,t,a){var o=e.pingCache;if(o===null){o=e.pingCache=new PC;var r=new Set;o.set(t,r)}else r=o.get(t),r===void 0&&(r=new Set,o.set(t,r));r.has(a)||(r.add(a),e=_C.bind(null,e,t,a),t.then(e,e))}function dh(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function fh(e,t,a,o,r){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(t=ta(-1,1),t.tag=2,Va(a,t,1))),a.lanes|=1),e):(e.flags|=65536,e.lanes=r,e)}var MC=ia.ReactCurrentOwner,Je=!1;function We(e,t,a,o){t.child=e===null?Mg(t,null,a,o):br(t,e.child,a,o)}function ch(e,t,a,o,r){a=a.render;var n=t.ref;return wr(t,r),o=gc(e,t,a,o,n,r),a=xc(),e!==null&&!Je?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r,na(e,t,r)):(oe&&a&&rc(t),t.flags|=1,We(e,t,o,r),t.child)}function ph(e,t,a,o,r){if(e===null){var n=a.type;return typeof n=="function"&&!Mc(n)&&n.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(t.tag=15,t.type=n,Jg(e,t,n,o,r)):(e=Zs(a.type,null,o,t,t.mode,r),e.ref=t.ref,e.return=t,t.child=e)}if(n=e.child,(e.lanes&r)===0){var i=n.memoizedProps;if(a=a.compare,a=a!==null?a:li,a(i,o)&&e.ref===t.ref)return na(e,t,r)}return t.flags|=1,e=_a(n,o),e.ref=t.ref,e.return=t,t.child=e}function Jg(e,t,a,o,r){if(e!==null){var n=e.memoizedProps;if(li(n,o)&&e.ref===t.ref)if(Je=!1,t.pendingProps=o=n,(e.lanes&r)!==0)(e.flags&131072)!==0&&(Je=!0);else return t.lanes=e.lanes,na(e,t,r)}return bf(e,t,a,o,r)}function ex(e,t,a){var o=t.pendingProps,r=o.children,n=e!==null?e.memoizedState:null;if(o.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Z(vr,lt),lt|=a;else{if((a&1073741824)===0)return e=n!==null?n.baseLanes|a:a,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,Z(vr,lt),lt|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},o=n!==null?n.baseLanes:a,Z(vr,lt),lt|=o}else n!==null?(o=n.baseLanes|a,t.memoizedState=null):o=a,Z(vr,lt),lt|=o;return We(e,t,r,a),t.child}function tx(e,t){var a=t.ref;(e===null&&a!==null||e!==null&&e.ref!==a)&&(t.flags|=512,t.flags|=2097152)}function bf(e,t,a,o,r){var n=tt(a)?Ao:He.current;return n=Mr(t,n),wr(t,r),a=gc(e,t,a,o,n,r),o=xc(),e!==null&&!Je?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r,na(e,t,r)):(oe&&o&&rc(t),t.flags|=1,We(e,t,a,r),t.child)}function mh(e,t,a,o,r){if(tt(a)){var n=!0;ll(t)}else n=!1;if(wr(t,r),t.stateNode===null)Ks(e,t),Qg(t,a,o),Mf(t,a,o,r),o=!0;else if(e===null){var i=t.stateNode,s=t.memoizedProps;i.props=s;var l=i.context,d=a.contextType;typeof d=="object"&&d!==null?d=St(d):(d=tt(a)?Ao:He.current,d=Mr(t,d));var f=a.getDerivedStateFromProps,c=typeof f=="function"||typeof i.getSnapshotBeforeUpdate=="function";c||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==o||l!==d)&&lh(t,i,o,d),Ta=!1;var p=t.memoizedState;i.state=p,pl(t,o,i,r),l=t.memoizedState,s!==o||p!==l||et.current||Ta?(typeof f=="function"&&(Pf(t,a,f,o),l=t.memoizedState),(s=Ta||sh(t,a,s,o,p,l,d))?(c||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=o,t.memoizedState=l),i.props=o,i.state=l,i.context=d,o=s):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),o=!1)}else{i=t.stateNode,bg(e,t),s=t.memoizedProps,d=t.type===t.elementType?s:Tt(t.type,s),i.props=d,c=t.pendingProps,p=i.context,l=a.contextType,typeof l=="object"&&l!==null?l=St(l):(l=tt(a)?Ao:He.current,l=Mr(t,l));var y=a.getDerivedStateFromProps;(f=typeof y=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==c||p!==l)&&lh(t,i,o,l),Ta=!1,p=t.memoizedState,i.state=p,pl(t,o,i,r);var L=t.memoizedState;s!==c||p!==L||et.current||Ta?(typeof y=="function"&&(Pf(t,a,y,o),L=t.memoizedState),(d=Ta||sh(t,a,d,o,p,L,l)||!1)?(f||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(o,L,l),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(o,L,l)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),t.memoizedProps=o,t.memoizedState=L),i.props=o,i.state=L,i.context=l,o=d):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),o=!1)}return Af(e,t,a,o,n,r)}function Af(e,t,a,o,r,n){tx(e,t);var i=(t.flags&128)!==0;if(!o&&!i)return r&&Jm(t,a,!1),na(e,t,n);o=t.stateNode,MC.current=t;var s=i&&typeof a.getDerivedStateFromError!="function"?null:o.render();return t.flags|=1,e!==null&&i?(t.child=br(t,e.child,null,n),t.child=br(t,null,s,n)):We(e,t,s,n),t.memoizedState=o.state,r&&Jm(t,a,!0),t.child}function ax(e){var t=e.stateNode;t.pendingContext?Ym(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Ym(e,t.context,!1),cc(e,t.containerInfo)}function hh(e,t,a,o,r){return Tr(),ic(r),t.flags|=256,We(e,t,a,o),t.child}var Ff={dehydrated:null,treeContext:null,retryLane:0};function Df(e){return{baseLanes:e,cachePool:null,transitions:null}}function ox(e,t,a){var o=t.pendingProps,r=re.current,n=!1,i=(t.flags&128)!==0,s;if((s=i)||(s=e!==null&&e.memoizedState===null?!1:(r&2)!==0),s?(n=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(r|=1),Z(re,r&1),e===null)return wf(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(i=o.children,e=o.fallback,n?(o=t.mode,n=t.child,i={mode:"hidden",children:i},(o&1)===0&&n!==null?(n.childLanes=0,n.pendingProps=i):n=Dl(i,o,0,null),e=bo(e,o,a,null),n.return=t,e.return=t,n.sibling=e,t.child=n,t.child.memoizedState=Df(a),t.memoizedState=Ff,e):Lc(t,i));if(r=e.memoizedState,r!==null&&(s=r.dehydrated,s!==null))return TC(e,t,i,o,s,r,a);if(n){n=o.fallback,i=t.mode,r=e.child,s=r.sibling;var l={mode:"hidden",children:o.children};return(i&1)===0&&t.child!==r?(o=t.child,o.childLanes=0,o.pendingProps=l,t.deletions=null):(o=_a(r,l),o.subtreeFlags=r.subtreeFlags&14680064),s!==null?n=_a(s,n):(n=bo(n,i,a,null),n.flags|=2),n.return=t,o.return=t,o.sibling=n,t.child=o,o=n,n=t.child,i=e.child.memoizedState,i=i===null?Df(a):{baseLanes:i.baseLanes|a,cachePool:null,transitions:i.transitions},n.memoizedState=i,n.childLanes=e.childLanes&~a,t.memoizedState=Ff,o}return n=e.child,e=n.sibling,o=_a(n,{mode:"visible",children:o.children}),(t.mode&1)===0&&(o.lanes=a),o.return=t,o.sibling=null,e!==null&&(a=t.deletions,a===null?(t.deletions=[e],t.flags|=16):a.push(e)),t.child=o,t.memoizedState=null,o}function Lc(e,t){return t=Dl({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Hs(e,t,a,o){return o!==null&&ic(o),br(t,e.child,null,a),e=Lc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function TC(e,t,a,o,r,n,i){if(a)return t.flags&256?(t.flags&=-257,o=Wd(Error(T(422))),Hs(e,t,i,o)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(n=o.fallback,r=t.mode,o=Dl({mode:"visible",children:o.children},r,0,null),n=bo(n,r,i,null),n.flags|=2,o.return=t,n.return=t,o.sibling=n,t.child=o,(t.mode&1)!==0&&br(t,e.child,null,i),t.child.memoizedState=Df(i),t.memoizedState=Ff,n);if((t.mode&1)===0)return Hs(e,t,i,null);if(r.data==="$!"){if(o=r.nextSibling&&r.nextSibling.dataset,o)var s=o.dgst;return o=s,n=Error(T(419)),o=Wd(n,o,void 0),Hs(e,t,i,o)}if(s=(i&e.childLanes)!==0,Je||s){if(o=Ie,o!==null){switch(i&-i){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=(r&(o.suspendedLanes|i))!==0?0:r,r!==0&&r!==n.retryLane&&(n.retryLane=r,ra(e,r),Dt(o,e,r,-1))}return Pc(),o=Wd(Error(T(421))),Hs(e,t,i,o)}return r.data==="$?"?(t.flags|=128,t.child=e.child,t=zC.bind(null,e),r._reactRetry=t,null):(e=n.treeContext,ut=Oa(r.nextSibling),dt=t,oe=!0,At=null,e!==null&&(vt[Lt++]=Jt,vt[Lt++]=ea,vt[Lt++]=Fo,Jt=e.id,ea=e.overflow,Fo=t),t=Lc(t,o.children),t.flags|=4096,t)}function gh(e,t,a){e.lanes|=t;var o=e.alternate;o!==null&&(o.lanes|=t),kf(e.return,t,a)}function Gd(e,t,a,o,r){var n=e.memoizedState;n===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:r}:(n.isBackwards=t,n.rendering=null,n.renderingStartTime=0,n.last=o,n.tail=a,n.tailMode=r)}function rx(e,t,a){var o=t.pendingProps,r=o.revealOrder,n=o.tail;if(We(e,t,o.children,a),o=re.current,(o&2)!==0)o=o&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&gh(e,a,t);else if(e.tag===19)gh(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}o&=1}if(Z(re,o),(t.mode&1)===0)t.memoizedState=null;else switch(r){case"forwards":for(a=t.child,r=null;a!==null;)e=a.alternate,e!==null&&ml(e)===null&&(r=a),a=a.sibling;a=r,a===null?(r=t.child,t.child=null):(r=a.sibling,a.sibling=null),Gd(t,!1,r,a,n);break;case"backwards":for(a=null,r=t.child,t.child=null;r!==null;){if(e=r.alternate,e!==null&&ml(e)===null){t.child=r;break}e=r.sibling,r.sibling=a,a=r,r=e}Gd(t,!0,a,null,n);break;case"together":Gd(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Ks(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function na(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),Eo|=t.lanes,(a&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(T(153));if(t.child!==null){for(e=t.child,a=_a(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=_a(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function bC(e,t,a){switch(t.tag){case 3:ax(t),Tr();break;case 5:Ag(t);break;case 1:tt(t.type)&&ll(t);break;case 4:cc(t,t.stateNode.containerInfo);break;case 10:var o=t.type._context,r=t.memoizedProps.value;Z(fl,o._currentValue),o._currentValue=r;break;case 13:if(o=t.memoizedState,o!==null)return o.dehydrated!==null?(Z(re,re.current&1),t.flags|=128,null):(a&t.child.childLanes)!==0?ox(e,t,a):(Z(re,re.current&1),e=na(e,t,a),e!==null?e.sibling:null);Z(re,re.current&1);break;case 19:if(o=(a&t.childLanes)!==0,(e.flags&128)!==0){if(o)return rx(e,t,a);t.flags|=128}if(r=t.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Z(re,re.current),o)break;return null;case 22:case 23:return t.lanes=0,ex(e,t,a)}return na(e,t,a)}var nx,Ef,ix,sx;nx=function(e,t){for(var a=t.child;a!==null;){if(a.tag===5||a.tag===6)e.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===t)break;for(;a.sibling===null;){if(a.return===null||a.return===t)return;a=a.return}a.sibling.return=a.return,a=a.sibling}};Ef=function(){};ix=function(e,t,a,o){var r=e.memoizedProps;if(r!==o){e=t.stateNode,Mo(zt.current);var n=null;switch(a){case"input":r=ef(e,r),o=ef(e,o),n=[];break;case"select":r=ie({},r,{value:void 0}),o=ie({},o,{value:void 0}),n=[];break;case"textarea":r=of(e,r),o=of(e,o),n=[];break;default:typeof r.onClick!="function"&&typeof o.onClick=="function"&&(e.onclick=il)}nf(a,o);var i;a=null;for(d in r)if(!o.hasOwnProperty(d)&&r.hasOwnProperty(d)&&r[d]!=null)if(d==="style"){var s=r[d];for(i in s)s.hasOwnProperty(i)&&(a||(a={}),a[i]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(ti.hasOwnProperty(d)?n||(n=[]):(n=n||[]).push(d,null));for(d in o){var l=o[d];if(s=r?.[d],o.hasOwnProperty(d)&&l!==s&&(l!=null||s!=null))if(d==="style")if(s){for(i in s)!s.hasOwnProperty(i)||l&&l.hasOwnProperty(i)||(a||(a={}),a[i]="");for(i in l)l.hasOwnProperty(i)&&s[i]!==l[i]&&(a||(a={}),a[i]=l[i])}else a||(n||(n=[]),n.push(d,a)),a=l;else d==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,s=s?s.__html:void 0,l!=null&&s!==l&&(n=n||[]).push(d,l)):d==="children"?typeof l!="string"&&typeof l!="number"||(n=n||[]).push(d,""+l):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(ti.hasOwnProperty(d)?(l!=null&&d==="onScroll"&&J("scroll",e),n||s===l||(n=[])):(n=n||[]).push(d,l))}a&&(n=n||[]).push("style",a);var d=n;(t.updateQueue=d)&&(t.flags|=4)}};sx=function(e,t,a,o){a!==o&&(t.flags|=4)};function Hn(e,t){if(!oe)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null}}function Ve(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,o=0;if(t)for(var r=e.child;r!==null;)a|=r.lanes|r.childLanes,o|=r.subtreeFlags&14680064,o|=r.flags&14680064,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)a|=r.lanes|r.childLanes,o|=r.subtreeFlags,o|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=o,e.childLanes=a,t}function AC(e,t,a){var o=t.pendingProps;switch(nc(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ve(t),null;case 1:return tt(t.type)&&sl(),Ve(t),null;case 3:return o=t.stateNode,Ar(),ee(et),ee(He),mc(),o.pendingContext&&(o.context=o.pendingContext,o.pendingContext=null),(e===null||e.child===null)&&(Vs(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,At!==null&&(zf(At),At=null))),Ef(e,t),Ve(t),null;case 5:pc(t);var r=Mo(pi.current);if(a=t.type,e!==null&&t.stateNode!=null)ix(e,t,a,o,r),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!o){if(t.stateNode===null)throw Error(T(166));return Ve(t),null}if(e=Mo(zt.current),Vs(t)){o=t.stateNode,a=t.type;var n=t.memoizedProps;switch(o[Ht]=t,o[fi]=n,e=(t.mode&1)!==0,a){case"dialog":J("cancel",o),J("close",o);break;case"iframe":case"object":case"embed":J("load",o);break;case"video":case"audio":for(r=0;r<Wn.length;r++)J(Wn[r],o);break;case"source":J("error",o);break;case"img":case"image":case"link":J("error",o),J("load",o);break;case"details":J("toggle",o);break;case"input":wm(o,n),J("invalid",o);break;case"select":o._wrapperState={wasMultiple:!!n.multiple},J("invalid",o);break;case"textarea":Pm(o,n),J("invalid",o)}nf(a,n),r=null;for(var i in n)if(n.hasOwnProperty(i)){var s=n[i];i==="children"?typeof s=="string"?o.textContent!==s&&(n.suppressHydrationWarning!==!0&&Os(o.textContent,s,e),r=["children",s]):typeof s=="number"&&o.textContent!==""+s&&(n.suppressHydrationWarning!==!0&&Os(o.textContent,s,e),r=["children",""+s]):ti.hasOwnProperty(i)&&s!=null&&i==="onScroll"&&J("scroll",o)}switch(a){case"input":ws(o),km(o,n,!0);break;case"textarea":ws(o),Mm(o);break;case"select":case"option":break;default:typeof n.onClick=="function"&&(o.onclick=il)}o=r,t.updateQueue=o,o!==null&&(t.flags|=4)}else{i=r.nodeType===9?r:r.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Nh(a)),e==="http://www.w3.org/1999/xhtml"?a==="script"?(e=i.createElement("div"),e.innerHTML="<script><\\/script>",e=e.removeChild(e.firstChild)):typeof o.is=="string"?e=i.createElement(a,{is:o.is}):(e=i.createElement(a),a==="select"&&(i=e,o.multiple?i.multiple=!0:o.size&&(i.size=o.size))):e=i.createElementNS(e,a),e[Ht]=t,e[fi]=o,nx(e,t,!1,!1),t.stateNode=e;e:{switch(i=sf(a,o),a){case"dialog":J("cancel",e),J("close",e),r=o;break;case"iframe":case"object":case"embed":J("load",e),r=o;break;case"video":case"audio":for(r=0;r<Wn.length;r++)J(Wn[r],e);r=o;break;case"source":J("error",e),r=o;break;case"img":case"image":case"link":J("error",e),J("load",e),r=o;break;case"details":J("toggle",e),r=o;break;case"input":wm(e,o),r=ef(e,o),J("invalid",e);break;case"option":r=o;break;case"select":e._wrapperState={wasMultiple:!!o.multiple},r=ie({},o,{value:void 0}),J("invalid",e);break;case"textarea":Pm(e,o),r=of(e,o),J("invalid",e);break;default:r=o}nf(a,r),s=r;for(n in s)if(s.hasOwnProperty(n)){var l=s[n];n==="style"?Uh(e,l):n==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Oh(e,l)):n==="children"?typeof l=="string"?(a!=="textarea"||l!=="")&&ai(e,l):typeof l=="number"&&ai(e,""+l):n!=="suppressContentEditableWarning"&&n!=="suppressHydrationWarning"&&n!=="autoFocus"&&(ti.hasOwnProperty(n)?l!=null&&n==="onScroll"&&J("scroll",e):l!=null&&jf(e,n,l,i))}switch(a){case"input":ws(e),km(e,o,!1);break;case"textarea":ws(e),Mm(e);break;case"option":o.value!=null&&e.setAttribute("value",""+za(o.value));break;case"select":e.multiple=!!o.multiple,n=o.value,n!=null?Lr(e,!!o.multiple,n,!1):o.defaultValue!=null&&Lr(e,!!o.multiple,o.defaultValue,!0);break;default:typeof r.onClick=="function"&&(e.onclick=il)}switch(a){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}}o&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Ve(t),null;case 6:if(e&&t.stateNode!=null)sx(e,t,e.memoizedProps,o);else{if(typeof o!="string"&&t.stateNode===null)throw Error(T(166));if(a=Mo(pi.current),Mo(zt.current),Vs(t)){if(o=t.stateNode,a=t.memoizedProps,o[Ht]=t,(n=o.nodeValue!==a)&&(e=dt,e!==null))switch(e.tag){case 3:Os(o.nodeValue,a,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Os(o.nodeValue,a,(e.mode&1)!==0)}n&&(t.flags|=4)}else o=(a.nodeType===9?a:a.ownerDocument).createTextNode(o),o[Ht]=t,t.stateNode=o}return Ve(t),null;case 13:if(ee(re),o=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(oe&&ut!==null&&(t.mode&1)!==0&&(t.flags&128)===0)kg(),Tr(),t.flags|=98560,n=!1;else if(n=Vs(t),o!==null&&o.dehydrated!==null){if(e===null){if(!n)throw Error(T(318));if(n=t.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(T(317));n[Ht]=t}else Tr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ve(t),n=!1}else At!==null&&(zf(At),At=null),n=!0;if(!n)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=a,t):(o=o!==null,o!==(e!==null&&e.memoizedState!==null)&&o&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(re.current&1)!==0?ve===0&&(ve=3):Pc())),t.updateQueue!==null&&(t.flags|=4),Ve(t),null);case 4:return Ar(),Ef(e,t),e===null&&ui(t.stateNode.containerInfo),Ve(t),null;case 10:return uc(t.type._context),Ve(t),null;case 17:return tt(t.type)&&sl(),Ve(t),null;case 19:if(ee(re),n=t.memoizedState,n===null)return Ve(t),null;if(o=(t.flags&128)!==0,i=n.rendering,i===null)if(o)Hn(n,!1);else{if(ve!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=ml(e),i!==null){for(t.flags|=128,Hn(n,!1),o=i.updateQueue,o!==null&&(t.updateQueue=o,t.flags|=4),t.subtreeFlags=0,o=a,a=t.child;a!==null;)n=a,e=o,n.flags&=14680066,i=n.alternate,i===null?(n.childLanes=0,n.lanes=e,n.child=null,n.subtreeFlags=0,n.memoizedProps=null,n.memoizedState=null,n.updateQueue=null,n.dependencies=null,n.stateNode=null):(n.childLanes=i.childLanes,n.lanes=i.lanes,n.child=i.child,n.subtreeFlags=0,n.deletions=null,n.memoizedProps=i.memoizedProps,n.memoizedState=i.memoizedState,n.updateQueue=i.updateQueue,n.type=i.type,e=i.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),a=a.sibling;return Z(re,re.current&1|2),t.child}e=e.sibling}n.tail!==null&&de()>Dr&&(t.flags|=128,o=!0,Hn(n,!1),t.lanes=4194304)}else{if(!o)if(e=ml(i),e!==null){if(t.flags|=128,o=!0,a=e.updateQueue,a!==null&&(t.updateQueue=a,t.flags|=4),Hn(n,!0),n.tail===null&&n.tailMode==="hidden"&&!i.alternate&&!oe)return Ve(t),null}else 2*de()-n.renderingStartTime>Dr&&a!==1073741824&&(t.flags|=128,o=!0,Hn(n,!1),t.lanes=4194304);n.isBackwards?(i.sibling=t.child,t.child=i):(a=n.last,a!==null?a.sibling=i:t.child=i,n.last=i)}return n.tail!==null?(t=n.tail,n.rendering=t,n.tail=t.sibling,n.renderingStartTime=de(),t.sibling=null,a=re.current,Z(re,o?a&1|2:a&1),t):(Ve(t),null);case 22:case 23:return kc(),o=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==o&&(t.flags|=8192),o&&(t.mode&1)!==0?(lt&1073741824)!==0&&(Ve(t),t.subtreeFlags&6&&(t.flags|=8192)):Ve(t),null;case 24:return null;case 25:return null}throw Error(T(156,t.tag))}function FC(e,t){switch(nc(t),t.tag){case 1:return tt(t.type)&&sl(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ar(),ee(et),ee(He),mc(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return pc(t),null;case 13:if(ee(re),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(T(340));Tr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ee(re),null;case 4:return Ar(),null;case 10:return uc(t.type._context),null;case 22:case 23:return kc(),null;case 24:return null;default:return null}}var _s=!1,Ue=!1,DC=typeof WeakSet=="function"?WeakSet:Set,F=null;function yr(e,t){var a=e.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(o){se(e,t,o)}else a.current=null}function Bf(e,t,a){try{a()}catch(o){se(e,t,o)}}var xh=!1;function EC(e,t){if(xf=ol,e=cg(),oc(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var o=a.getSelection&&a.getSelection();if(o&&o.rangeCount!==0){a=o.anchorNode;var r=o.anchorOffset,n=o.focusNode;o=o.focusOffset;try{a.nodeType,n.nodeType}catch{a=null;break e}var i=0,s=-1,l=-1,d=0,f=0,c=e,p=null;t:for(;;){for(var y;c!==a||r!==0&&c.nodeType!==3||(s=i+r),c!==n||o!==0&&c.nodeType!==3||(l=i+o),c.nodeType===3&&(i+=c.nodeValue.length),(y=c.firstChild)!==null;)p=c,c=y;for(;;){if(c===e)break t;if(p===a&&++d===r&&(s=i),p===n&&++f===o&&(l=i),(y=c.nextSibling)!==null)break;c=p,p=c.parentNode}c=y}a=s===-1||l===-1?null:{start:s,end:l}}else a=null}a=a||{start:0,end:0}}else a=null;for(yf={focusedElem:e,selectionRange:a},ol=!1,F=t;F!==null;)if(t=F,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,F=e;else for(;F!==null;){t=F;try{var L=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(L!==null){var v=L.memoizedProps,P=L.memoizedState,m=t.stateNode,h=m.getSnapshotBeforeUpdate(t.elementType===t.type?v:Tt(t.type,v),P);m.__reactInternalSnapshotBeforeUpdate=h}break;case 3:var g=t.stateNode.containerInfo;g.nodeType===1?g.textContent="":g.nodeType===9&&g.documentElement&&g.removeChild(g.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(T(163))}}catch(C){se(t,t.return,C)}if(e=t.sibling,e!==null){e.return=t.return,F=e;break}F=t.return}return L=xh,xh=!1,L}function Yn(e,t,a){var o=t.updateQueue;if(o=o!==null?o.lastEffect:null,o!==null){var r=o=o.next;do{if((r.tag&e)===e){var n=r.destroy;r.destroy=void 0,n!==void 0&&Bf(t,a,n)}r=r.next}while(r!==o)}}function Al(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var a=t=t.next;do{if((a.tag&e)===e){var o=a.create;a.destroy=o()}a=a.next}while(a!==t)}}function Nf(e){var t=e.ref;if(t!==null){var a=e.stateNode;switch(e.tag){case 5:e=a;break;default:e=a}typeof t=="function"?t(e):t.current=e}}function lx(e){var t=e.alternate;t!==null&&(e.alternate=null,lx(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Ht],delete t[fi],delete t[Cf],delete t[hC],delete t[gC])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function ux(e){return e.tag===5||e.tag===3||e.tag===4}function yh(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||ux(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Of(e,t,a){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?a.nodeType===8?a.parentNode.insertBefore(e,t):a.insertBefore(e,t):(a.nodeType===8?(t=a.parentNode,t.insertBefore(e,a)):(t=a,t.appendChild(e)),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=il));else if(o!==4&&(e=e.child,e!==null))for(Of(e,t,a),e=e.sibling;e!==null;)Of(e,t,a),e=e.sibling}function Vf(e,t,a){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(o!==4&&(e=e.child,e!==null))for(Vf(e,t,a),e=e.sibling;e!==null;)Vf(e,t,a),e=e.sibling}var Me=null,bt=!1;function Pa(e,t,a){for(a=a.child;a!==null;)dx(e,t,a),a=a.sibling}function dx(e,t,a){if(_t&&typeof _t.onCommitFiberUnmount=="function")try{_t.onCommitFiberUnmount(Il,a)}catch{}switch(a.tag){case 5:Ue||yr(a,t);case 6:var o=Me,r=bt;Me=null,Pa(e,t,a),Me=o,bt=r,Me!==null&&(bt?(e=Me,a=a.stateNode,e.nodeType===8?e.parentNode.removeChild(a):e.removeChild(a)):Me.removeChild(a.stateNode));break;case 18:Me!==null&&(bt?(e=Me,a=a.stateNode,e.nodeType===8?Hd(e.parentNode,a):e.nodeType===1&&Hd(e,a),ii(e)):Hd(Me,a.stateNode));break;case 4:o=Me,r=bt,Me=a.stateNode.containerInfo,bt=!0,Pa(e,t,a),Me=o,bt=r;break;case 0:case 11:case 14:case 15:if(!Ue&&(o=a.updateQueue,o!==null&&(o=o.lastEffect,o!==null))){r=o=o.next;do{var n=r,i=n.destroy;n=n.tag,i!==void 0&&((n&2)!==0||(n&4)!==0)&&Bf(a,t,i),r=r.next}while(r!==o)}Pa(e,t,a);break;case 1:if(!Ue&&(yr(a,t),o=a.stateNode,typeof o.componentWillUnmount=="function"))try{o.props=a.memoizedProps,o.state=a.memoizedState,o.componentWillUnmount()}catch(s){se(a,t,s)}Pa(e,t,a);break;case 21:Pa(e,t,a);break;case 22:a.mode&1?(Ue=(o=Ue)||a.memoizedState!==null,Pa(e,t,a),Ue=o):Pa(e,t,a);break;default:Pa(e,t,a)}}function vh(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var a=e.stateNode;a===null&&(a=e.stateNode=new DC),t.forEach(function(o){var r=qC.bind(null,e,o);a.has(o)||(a.add(o),o.then(r,r))})}}function Mt(e,t){var a=t.deletions;if(a!==null)for(var o=0;o<a.length;o++){var r=a[o];try{var n=e,i=t,s=i;e:for(;s!==null;){switch(s.tag){case 5:Me=s.stateNode,bt=!1;break e;case 3:Me=s.stateNode.containerInfo,bt=!0;break e;case 4:Me=s.stateNode.containerInfo,bt=!0;break e}s=s.return}if(Me===null)throw Error(T(160));dx(n,i,r),Me=null,bt=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(d){se(r,t,d)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)fx(t,e),t=t.sibling}function fx(e,t){var a=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Mt(t,e),Vt(e),o&4){try{Yn(3,e,e.return),Al(3,e)}catch(v){se(e,e.return,v)}try{Yn(5,e,e.return)}catch(v){se(e,e.return,v)}}break;case 1:Mt(t,e),Vt(e),o&512&&a!==null&&yr(a,a.return);break;case 5:if(Mt(t,e),Vt(e),o&512&&a!==null&&yr(a,a.return),e.flags&32){var r=e.stateNode;try{ai(r,"")}catch(v){se(e,e.return,v)}}if(o&4&&(r=e.stateNode,r!=null)){var n=e.memoizedProps,i=a!==null?a.memoizedProps:n,s=e.type,l=e.updateQueue;if(e.updateQueue=null,l!==null)try{s==="input"&&n.type==="radio"&&n.name!=null&&Eh(r,n),sf(s,i);var d=sf(s,n);for(i=0;i<l.length;i+=2){var f=l[i],c=l[i+1];f==="style"?Uh(r,c):f==="dangerouslySetInnerHTML"?Oh(r,c):f==="children"?ai(r,c):jf(r,f,c,d)}switch(s){case"input":tf(r,n);break;case"textarea":Bh(r,n);break;case"select":var p=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!n.multiple;var y=n.value;y!=null?Lr(r,!!n.multiple,y,!1):p!==!!n.multiple&&(n.defaultValue!=null?Lr(r,!!n.multiple,n.defaultValue,!0):Lr(r,!!n.multiple,n.multiple?[]:"",!1))}r[fi]=n}catch(v){se(e,e.return,v)}}break;case 6:if(Mt(t,e),Vt(e),o&4){if(e.stateNode===null)throw Error(T(162));r=e.stateNode,n=e.memoizedProps;try{r.nodeValue=n}catch(v){se(e,e.return,v)}}break;case 3:if(Mt(t,e),Vt(e),o&4&&a!==null&&a.memoizedState.isDehydrated)try{ii(t.containerInfo)}catch(v){se(e,e.return,v)}break;case 4:Mt(t,e),Vt(e);break;case 13:Mt(t,e),Vt(e),r=e.child,r.flags&8192&&(n=r.memoizedState!==null,r.stateNode.isHidden=n,!n||r.alternate!==null&&r.alternate.memoizedState!==null||(Sc=de())),o&4&&vh(e);break;case 22:if(f=a!==null&&a.memoizedState!==null,e.mode&1?(Ue=(d=Ue)||f,Mt(t,e),Ue=d):Mt(t,e),Vt(e),o&8192){if(d=e.memoizedState!==null,(e.stateNode.isHidden=d)&&!f&&(e.mode&1)!==0)for(F=e,f=e.child;f!==null;){for(c=F=f;F!==null;){switch(p=F,y=p.child,p.tag){case 0:case 11:case 14:case 15:Yn(4,p,p.return);break;case 1:yr(p,p.return);var L=p.stateNode;if(typeof L.componentWillUnmount=="function"){o=p,a=p.return;try{t=o,L.props=t.memoizedProps,L.state=t.memoizedState,L.componentWillUnmount()}catch(v){se(o,a,v)}}break;case 5:yr(p,p.return);break;case 22:if(p.memoizedState!==null){Ch(c);continue}}y!==null?(y.return=p,F=y):Ch(c)}f=f.sibling}e:for(f=null,c=e;;){if(c.tag===5){if(f===null){f=c;try{r=c.stateNode,d?(n=r.style,typeof n.setProperty=="function"?n.setProperty("display","none","important"):n.display="none"):(s=c.stateNode,l=c.memoizedProps.style,i=l!=null&&l.hasOwnProperty("display")?l.display:null,s.style.display=Vh("display",i))}catch(v){se(e,e.return,v)}}}else if(c.tag===6){if(f===null)try{c.stateNode.nodeValue=d?"":c.memoizedProps}catch(v){se(e,e.return,v)}}else if((c.tag!==22&&c.tag!==23||c.memoizedState===null||c===e)&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===e)break e;for(;c.sibling===null;){if(c.return===null||c.return===e)break e;f===c&&(f=null),c=c.return}f===c&&(f=null),c.sibling.return=c.return,c=c.sibling}}break;case 19:Mt(t,e),Vt(e),o&4&&vh(e);break;case 21:break;default:Mt(t,e),Vt(e)}}function Vt(e){var t=e.flags;if(t&2){try{e:{for(var a=e.return;a!==null;){if(ux(a)){var o=a;break e}a=a.return}throw Error(T(160))}switch(o.tag){case 5:var r=o.stateNode;o.flags&32&&(ai(r,""),o.flags&=-33);var n=yh(e);Vf(e,n,r);break;case 3:case 4:var i=o.stateNode.containerInfo,s=yh(e);Of(e,s,i);break;default:throw Error(T(161))}}catch(l){se(e,e.return,l)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function BC(e,t,a){F=e,cx(e,t,a)}function cx(e,t,a){for(var o=(e.mode&1)!==0;F!==null;){var r=F,n=r.child;if(r.tag===22&&o){var i=r.memoizedState!==null||_s;if(!i){var s=r.alternate,l=s!==null&&s.memoizedState!==null||Ue;s=_s;var d=Ue;if(_s=i,(Ue=l)&&!d)for(F=r;F!==null;)i=F,l=i.child,i.tag===22&&i.memoizedState!==null?Ih(r):l!==null?(l.return=i,F=l):Ih(r);for(;n!==null;)F=n,cx(n,t,a),n=n.sibling;F=r,_s=s,Ue=d}Lh(e,t,a)}else(r.subtreeFlags&8772)!==0&&n!==null?(n.return=r,F=n):Lh(e,t,a)}}function Lh(e){for(;F!==null;){var t=F;if((t.flags&8772)!==0){var a=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Ue||Al(5,t);break;case 1:var o=t.stateNode;if(t.flags&4&&!Ue)if(a===null)o.componentDidMount();else{var r=t.elementType===t.type?a.memoizedProps:Tt(t.type,a.memoizedProps);o.componentDidUpdate(r,a.memoizedState,o.__reactInternalSnapshotBeforeUpdate)}var n=t.updateQueue;n!==null&&rh(t,n,o);break;case 3:var i=t.updateQueue;if(i!==null){if(a=null,t.child!==null)switch(t.child.tag){case 5:a=t.child.stateNode;break;case 1:a=t.child.stateNode}rh(t,i,a)}break;case 5:var s=t.stateNode;if(a===null&&t.flags&4){a=s;var l=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&a.focus();break;case"img":l.src&&(a.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var d=t.alternate;if(d!==null){var f=d.memoizedState;if(f!==null){var c=f.dehydrated;c!==null&&ii(c)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(T(163))}Ue||t.flags&512&&Nf(t)}catch(p){se(t,t.return,p)}}if(t===e){F=null;break}if(a=t.sibling,a!==null){a.return=t.return,F=a;break}F=t.return}}function Ch(e){for(;F!==null;){var t=F;if(t===e){F=null;break}var a=t.sibling;if(a!==null){a.return=t.return,F=a;break}F=t.return}}function Ih(e){for(;F!==null;){var t=F;try{switch(t.tag){case 0:case 11:case 15:var a=t.return;try{Al(4,t)}catch(l){se(t,a,l)}break;case 1:var o=t.stateNode;if(typeof o.componentDidMount=="function"){var r=t.return;try{o.componentDidMount()}catch(l){se(t,r,l)}}var n=t.return;try{Nf(t)}catch(l){se(t,n,l)}break;case 5:var i=t.return;try{Nf(t)}catch(l){se(t,i,l)}}}catch(l){se(t,t.return,l)}if(t===e){F=null;break}var s=t.sibling;if(s!==null){s.return=t.return,F=s;break}F=t.return}}var NC=Math.ceil,xl=ia.ReactCurrentDispatcher,Cc=ia.ReactCurrentOwner,It=ia.ReactCurrentBatchConfig,G=0,Ie=null,he=null,Te=0,lt=0,vr=ja(0),ve=0,xi=null,Eo=0,Fl=0,Ic=0,Jn=null,Ye=null,Sc=0,Dr=1/0,Zt=null,yl=!1,Uf=null,Ua=null,zs=!1,Da=null,vl=0,ei=0,Hf=null,Xs=-1,Qs=0;function Ge(){return(G&6)!==0?de():Xs!==-1?Xs:Xs=de()}function Ha(e){return(e.mode&1)===0?1:(G&2)!==0&&Te!==0?Te&-Te:yC.transition!==null?(Qs===0&&(Qs=Qh()),Qs):(e=K,e!==0||(e=window.event,e=e===void 0?16:og(e.type)),e)}function Dt(e,t,a,o){if(50<ei)throw ei=0,Hf=null,Error(T(185));yi(e,a,o),((G&2)===0||e!==Ie)&&(e===Ie&&((G&2)===0&&(Fl|=a),ve===4&&Aa(e,Te)),at(e,o),a===1&&G===0&&(t.mode&1)===0&&(Dr=de()+500,Ml&&Wa()))}function at(e,t){var a=e.callbackNode;LL(e,t);var o=al(e,e===Ie?Te:0);if(o===0)a!==null&&Am(a),e.callbackNode=null,e.callbackPriority=0;else if(t=o&-o,e.callbackPriority!==t){if(a!=null&&Am(a),t===1)e.tag===0?xC(Sh.bind(null,e)):Ig(Sh.bind(null,e)),pC(function(){(G&6)===0&&Wa()}),a=null;else{switch(Zh(o)){case 1:a=Xf;break;case 4:a=Kh;break;case 16:a=tl;break;case 536870912:a=Xh;break;default:a=tl}a=Lx(a,px.bind(null,e))}e.callbackPriority=t,e.callbackNode=a}}function px(e,t){if(Xs=-1,Qs=0,(G&6)!==0)throw Error(T(327));var a=e.callbackNode;if(kr()&&e.callbackNode!==a)return null;var o=al(e,e===Ie?Te:0);if(o===0)return null;if((o&30)!==0||(o&e.expiredLanes)!==0||t)t=Ll(e,o);else{t=o;var r=G;G|=2;var n=hx();(Ie!==e||Te!==t)&&(Zt=null,Dr=de()+500,To(e,t));do try{UC();break}catch(s){mx(e,s)}while(!0);lc(),xl.current=n,G=r,he!==null?t=0:(Ie=null,Te=0,t=ve)}if(t!==0){if(t===2&&(r=cf(e),r!==0&&(o=r,t=_f(e,r))),t===1)throw a=xi,To(e,0),Aa(e,o),at(e,de()),a;if(t===6)Aa(e,o);else{if(r=e.current.alternate,(o&30)===0&&!OC(r)&&(t=Ll(e,o),t===2&&(n=cf(e),n!==0&&(o=n,t=_f(e,n))),t===1))throw a=xi,To(e,0),Aa(e,o),at(e,de()),a;switch(e.finishedWork=r,e.finishedLanes=o,t){case 0:case 1:throw Error(T(345));case 2:wo(e,Ye,Zt);break;case 3:if(Aa(e,o),(o&130023424)===o&&(t=Sc+500-de(),10<t)){if(al(e,0)!==0)break;if(r=e.suspendedLanes,(r&o)!==o){Ge(),e.pingedLanes|=e.suspendedLanes&r;break}e.timeoutHandle=Lf(wo.bind(null,e,Ye,Zt),t);break}wo(e,Ye,Zt);break;case 4:if(Aa(e,o),(o&4194240)===o)break;for(t=e.eventTimes,r=-1;0<o;){var i=31-Ft(o);n=1<<i,i=t[i],i>r&&(r=i),o&=~n}if(o=r,o=de()-o,o=(120>o?120:480>o?480:1080>o?1080:1920>o?1920:3e3>o?3e3:4320>o?4320:1960*NC(o/1960))-o,10<o){e.timeoutHandle=Lf(wo.bind(null,e,Ye,Zt),o);break}wo(e,Ye,Zt);break;case 5:wo(e,Ye,Zt);break;default:throw Error(T(329))}}}return at(e,de()),e.callbackNode===a?px.bind(null,e):null}function _f(e,t){var a=Jn;return e.current.memoizedState.isDehydrated&&(To(e,t).flags|=256),e=Ll(e,t),e!==2&&(t=Ye,Ye=a,t!==null&&zf(t)),e}function zf(e){Ye===null?Ye=e:Ye.push.apply(Ye,e)}function OC(e){for(var t=e;;){if(t.flags&16384){var a=t.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var o=0;o<a.length;o++){var r=a[o],n=r.getSnapshot;r=r.value;try{if(!Et(n(),r))return!1}catch{return!1}}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Aa(e,t){for(t&=~Ic,t&=~Fl,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var a=31-Ft(t),o=1<<a;e[a]=-1,t&=~o}}function Sh(e){if((G&6)!==0)throw Error(T(327));kr();var t=al(e,0);if((t&1)===0)return at(e,de()),null;var a=Ll(e,t);if(e.tag!==0&&a===2){var o=cf(e);o!==0&&(t=o,a=_f(e,o))}if(a===1)throw a=xi,To(e,0),Aa(e,t),at(e,de()),a;if(a===6)throw Error(T(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,wo(e,Ye,Zt),at(e,de()),null}function wc(e,t){var a=G;G|=1;try{return e(t)}finally{G=a,G===0&&(Dr=de()+500,Ml&&Wa())}}function Bo(e){Da!==null&&Da.tag===0&&(G&6)===0&&kr();var t=G;G|=1;var a=It.transition,o=K;try{if(It.transition=null,K=1,e)return e()}finally{K=o,It.transition=a,G=t,(G&6)===0&&Wa()}}function kc(){lt=vr.current,ee(vr)}function To(e,t){e.finishedWork=null,e.finishedLanes=0;var a=e.timeoutHandle;if(a!==-1&&(e.timeoutHandle=-1,cC(a)),he!==null)for(a=he.return;a!==null;){var o=a;switch(nc(o),o.tag){case 1:o=o.type.childContextTypes,o!=null&&sl();break;case 3:Ar(),ee(et),ee(He),mc();break;case 5:pc(o);break;case 4:Ar();break;case 13:ee(re);break;case 19:ee(re);break;case 10:uc(o.type._context);break;case 22:case 23:kc()}a=a.return}if(Ie=e,he=e=_a(e.current,null),Te=lt=t,ve=0,xi=null,Ic=Fl=Eo=0,Ye=Jn=null,Po!==null){for(t=0;t<Po.length;t++)if(a=Po[t],o=a.interleaved,o!==null){a.interleaved=null;var r=o.next,n=a.pending;if(n!==null){var i=n.next;n.next=r,o.next=i}a.pending=o}Po=null}return e}function mx(e,t){do{var a=he;try{if(lc(),Gs.current=gl,hl){for(var o=ne.memoizedState;o!==null;){var r=o.queue;r!==null&&(r.pending=null),o=o.next}hl=!1}if(Do=0,Ce=ye=ne=null,Zn=!1,mi=0,Cc.current=null,a===null||a.return===null){ve=1,xi=t,he=null;break}e:{var n=e,i=a.return,s=a,l=t;if(t=Te,s.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var d=l,f=s,c=f.tag;if((f.mode&1)===0&&(c===0||c===11||c===15)){var p=f.alternate;p?(f.updateQueue=p.updateQueue,f.memoizedState=p.memoizedState,f.lanes=p.lanes):(f.updateQueue=null,f.memoizedState=null)}var y=dh(i);if(y!==null){y.flags&=-257,fh(y,i,s,n,t),y.mode&1&&uh(n,d,t),t=y,l=d;var L=t.updateQueue;if(L===null){var v=new Set;v.add(l),t.updateQueue=v}else L.add(l);break e}else{if((t&1)===0){uh(n,d,t),Pc();break e}l=Error(T(426))}}else if(oe&&s.mode&1){var P=dh(i);if(P!==null){(P.flags&65536)===0&&(P.flags|=256),fh(P,i,s,n,t),ic(Fr(l,s));break e}}n=l=Fr(l,s),ve!==4&&(ve=2),Jn===null?Jn=[n]:Jn.push(n),n=i;do{switch(n.tag){case 3:n.flags|=65536,t&=-t,n.lanes|=t;var m=Zg(n,l,t);oh(n,m);break e;case 1:s=l;var h=n.type,g=n.stateNode;if((n.flags&128)===0&&(typeof h.getDerivedStateFromError=="function"||g!==null&&typeof g.componentDidCatch=="function"&&(Ua===null||!Ua.has(g)))){n.flags|=65536,t&=-t,n.lanes|=t;var C=Yg(n,s,t);oh(n,C);break e}}n=n.return}while(n!==null)}xx(a)}catch(I){t=I,he===a&&a!==null&&(he=a=a.return);continue}break}while(!0)}function hx(){var e=xl.current;return xl.current=gl,e===null?gl:e}function Pc(){(ve===0||ve===3||ve===2)&&(ve=4),Ie===null||(Eo&268435455)===0&&(Fl&268435455)===0||Aa(Ie,Te)}function Ll(e,t){var a=G;G|=2;var o=hx();(Ie!==e||Te!==t)&&(Zt=null,To(e,t));do try{VC();break}catch(r){mx(e,r)}while(!0);if(lc(),G=a,xl.current=o,he!==null)throw Error(T(261));return Ie=null,Te=0,ve}function VC(){for(;he!==null;)gx(he)}function UC(){for(;he!==null&&!fL();)gx(he)}function gx(e){var t=vx(e.alternate,e,lt);e.memoizedProps=e.pendingProps,t===null?xx(e):he=t,Cc.current=null}function xx(e){var t=e;do{var a=t.alternate;if(e=t.return,(t.flags&32768)===0){if(a=AC(a,t,lt),a!==null){he=a;return}}else{if(a=FC(a,t),a!==null){a.flags&=32767,he=a;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ve=6,he=null;return}}if(t=t.sibling,t!==null){he=t;return}he=t=e}while(t!==null);ve===0&&(ve=5)}function wo(e,t,a){var o=K,r=It.transition;try{It.transition=null,K=1,HC(e,t,a,o)}finally{It.transition=r,K=o}return null}function HC(e,t,a,o){do kr();while(Da!==null);if((G&6)!==0)throw Error(T(327));a=e.finishedWork;var r=e.finishedLanes;if(a===null)return null;if(e.finishedWork=null,e.finishedLanes=0,a===e.current)throw Error(T(177));e.callbackNode=null,e.callbackPriority=0;var n=a.lanes|a.childLanes;if(CL(e,n),e===Ie&&(he=Ie=null,Te=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||zs||(zs=!0,Lx(tl,function(){return kr(),null})),n=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||n){n=It.transition,It.transition=null;var i=K;K=1;var s=G;G|=4,Cc.current=null,EC(e,a),fx(a,e),sC(yf),ol=!!xf,yf=xf=null,e.current=a,BC(a,e,r),cL(),G=s,K=i,It.transition=n}else e.current=a;if(zs&&(zs=!1,Da=e,vl=r),n=e.pendingLanes,n===0&&(Ua=null),hL(a.stateNode,o),at(e,de()),t!==null)for(o=e.onRecoverableError,a=0;a<t.length;a++)r=t[a],o(r.value,{componentStack:r.stack,digest:r.digest});if(yl)throw yl=!1,e=Uf,Uf=null,e;return(vl&1)!==0&&e.tag!==0&&kr(),n=e.pendingLanes,(n&1)!==0?e===Hf?ei++:(ei=0,Hf=e):ei=0,Wa(),null}function kr(){if(Da!==null){var e=Zh(vl),t=It.transition,a=K;try{if(It.transition=null,K=16>e?16:e,Da===null)var o=!1;else{if(e=Da,Da=null,vl=0,(G&6)!==0)throw Error(T(331));var r=G;for(G|=4,F=e.current;F!==null;){var n=F,i=n.child;if((F.flags&16)!==0){var s=n.deletions;if(s!==null){for(var l=0;l<s.length;l++){var d=s[l];for(F=d;F!==null;){var f=F;switch(f.tag){case 0:case 11:case 15:Yn(8,f,n)}var c=f.child;if(c!==null)c.return=f,F=c;else for(;F!==null;){f=F;var p=f.sibling,y=f.return;if(lx(f),f===d){F=null;break}if(p!==null){p.return=y,F=p;break}F=y}}}var L=n.alternate;if(L!==null){var v=L.child;if(v!==null){L.child=null;do{var P=v.sibling;v.sibling=null,v=P}while(v!==null)}}F=n}}if((n.subtreeFlags&2064)!==0&&i!==null)i.return=n,F=i;else e:for(;F!==null;){if(n=F,(n.flags&2048)!==0)switch(n.tag){case 0:case 11:case 15:Yn(9,n,n.return)}var m=n.sibling;if(m!==null){m.return=n.return,F=m;break e}F=n.return}}var h=e.current;for(F=h;F!==null;){i=F;var g=i.child;if((i.subtreeFlags&2064)!==0&&g!==null)g.return=i,F=g;else e:for(i=h;F!==null;){if(s=F,(s.flags&2048)!==0)try{switch(s.tag){case 0:case 11:case 15:Al(9,s)}}catch(I){se(s,s.return,I)}if(s===i){F=null;break e}var C=s.sibling;if(C!==null){C.return=s.return,F=C;break e}F=s.return}}if(G=r,Wa(),_t&&typeof _t.onPostCommitFiberRoot=="function")try{_t.onPostCommitFiberRoot(Il,e)}catch{}o=!0}return o}finally{K=a,It.transition=t}}return!1}function wh(e,t,a){t=Fr(a,t),t=Zg(e,t,1),e=Va(e,t,1),t=Ge(),e!==null&&(yi(e,1,t),at(e,t))}function se(e,t,a){if(e.tag===3)wh(e,e,a);else for(;t!==null;){if(t.tag===3){wh(t,e,a);break}else if(t.tag===1){var o=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Ua===null||!Ua.has(o))){e=Fr(a,e),e=Yg(t,e,1),t=Va(t,e,1),e=Ge(),t!==null&&(yi(t,1,e),at(t,e));break}}t=t.return}}function _C(e,t,a){var o=e.pingCache;o!==null&&o.delete(t),t=Ge(),e.pingedLanes|=e.suspendedLanes&a,Ie===e&&(Te&a)===a&&(ve===4||ve===3&&(Te&130023424)===Te&&500>de()-Sc?To(e,0):Ic|=a),at(e,t)}function yx(e,t){t===0&&((e.mode&1)===0?t=1:(t=Ms,Ms<<=1,(Ms&130023424)===0&&(Ms=4194304)));var a=Ge();e=ra(e,t),e!==null&&(yi(e,t,a),at(e,a))}function zC(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),yx(e,a)}function qC(e,t){var a=0;switch(e.tag){case 13:var o=e.stateNode,r=e.memoizedState;r!==null&&(a=r.retryLane);break;case 19:o=e.stateNode;break;default:throw Error(T(314))}o!==null&&o.delete(t),yx(e,a)}var vx;vx=function(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps||et.current)Je=!0;else{if((e.lanes&a)===0&&(t.flags&128)===0)return Je=!1,bC(e,t,a);Je=(e.flags&131072)!==0}else Je=!1,oe&&(t.flags&1048576)!==0&&Sg(t,dl,t.index);switch(t.lanes=0,t.tag){case 2:var o=t.type;Ks(e,t),e=t.pendingProps;var r=Mr(t,He.current);wr(t,a),r=gc(null,t,o,e,r,a);var n=xc();return t.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,tt(o)?(n=!0,ll(t)):n=!1,t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,fc(t),r.updater=bl,t.stateNode=r,r._reactInternals=t,Mf(t,o,e,a),t=Af(null,t,o,!0,n,a)):(t.tag=0,oe&&n&&rc(t),We(null,t,r,a),t=t.child),t;case 16:o=t.elementType;e:{switch(Ks(e,t),e=t.pendingProps,r=o._init,o=r(o._payload),t.type=o,r=t.tag=jC(o),e=Tt(o,e),r){case 0:t=bf(null,t,o,e,a);break e;case 1:t=mh(null,t,o,e,a);break e;case 11:t=ch(null,t,o,e,a);break e;case 14:t=ph(null,t,o,Tt(o.type,e),a);break e}throw Error(T(306,o,""))}return t;case 0:return o=t.type,r=t.pendingProps,r=t.elementType===o?r:Tt(o,r),bf(e,t,o,r,a);case 1:return o=t.type,r=t.pendingProps,r=t.elementType===o?r:Tt(o,r),mh(e,t,o,r,a);case 3:e:{if(ax(t),e===null)throw Error(T(387));o=t.pendingProps,n=t.memoizedState,r=n.element,bg(e,t),pl(t,o,null,a);var i=t.memoizedState;if(o=i.element,n.isDehydrated)if(n={element:o,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},t.updateQueue.baseState=n,t.memoizedState=n,t.flags&256){r=Fr(Error(T(423)),t),t=hh(e,t,o,a,r);break e}else if(o!==r){r=Fr(Error(T(424)),t),t=hh(e,t,o,a,r);break e}else for(ut=Oa(t.stateNode.containerInfo.firstChild),dt=t,oe=!0,At=null,a=Mg(t,null,o,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Tr(),o===r){t=na(e,t,a);break e}We(e,t,o,a)}t=t.child}return t;case 5:return Ag(t),e===null&&wf(t),o=t.type,r=t.pendingProps,n=e!==null?e.memoizedProps:null,i=r.children,vf(o,r)?i=null:n!==null&&vf(o,n)&&(t.flags|=32),tx(e,t),We(e,t,i,a),t.child;case 6:return e===null&&wf(t),null;case 13:return ox(e,t,a);case 4:return cc(t,t.stateNode.containerInfo),o=t.pendingProps,e===null?t.child=br(t,null,o,a):We(e,t,o,a),t.child;case 11:return o=t.type,r=t.pendingProps,r=t.elementType===o?r:Tt(o,r),ch(e,t,o,r,a);case 7:return We(e,t,t.pendingProps,a),t.child;case 8:return We(e,t,t.pendingProps.children,a),t.child;case 12:return We(e,t,t.pendingProps.children,a),t.child;case 10:e:{if(o=t.type._context,r=t.pendingProps,n=t.memoizedProps,i=r.value,Z(fl,o._currentValue),o._currentValue=i,n!==null)if(Et(n.value,i)){if(n.children===r.children&&!et.current){t=na(e,t,a);break e}}else for(n=t.child,n!==null&&(n.return=t);n!==null;){var s=n.dependencies;if(s!==null){i=n.child;for(var l=s.firstContext;l!==null;){if(l.context===o){if(n.tag===1){l=ta(-1,a&-a),l.tag=2;var d=n.updateQueue;if(d!==null){d=d.shared;var f=d.pending;f===null?l.next=l:(l.next=f.next,f.next=l),d.pending=l}}n.lanes|=a,l=n.alternate,l!==null&&(l.lanes|=a),kf(n.return,a,t),s.lanes|=a;break}l=l.next}}else if(n.tag===10)i=n.type===t.type?null:n.child;else if(n.tag===18){if(i=n.return,i===null)throw Error(T(341));i.lanes|=a,s=i.alternate,s!==null&&(s.lanes|=a),kf(i,a,t),i=n.sibling}else i=n.child;if(i!==null)i.return=n;else for(i=n;i!==null;){if(i===t){i=null;break}if(n=i.sibling,n!==null){n.return=i.return,i=n;break}i=i.return}n=i}We(e,t,r.children,a),t=t.child}return t;case 9:return r=t.type,o=t.pendingProps.children,wr(t,a),r=St(r),o=o(r),t.flags|=1,We(e,t,o,a),t.child;case 14:return o=t.type,r=Tt(o,t.pendingProps),r=Tt(o.type,r),ph(e,t,o,r,a);case 15:return Jg(e,t,t.type,t.pendingProps,a);case 17:return o=t.type,r=t.pendingProps,r=t.elementType===o?r:Tt(o,r),Ks(e,t),t.tag=1,tt(o)?(e=!0,ll(t)):e=!1,wr(t,a),Qg(t,o,r),Mf(t,o,r,a),Af(null,t,o,!0,e,a);case 19:return rx(e,t,a);case 22:return ex(e,t,a)}throw Error(T(156,t.tag))};function Lx(e,t){return $h(e,t)}function RC(e,t,a,o){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ct(e,t,a,o){return new RC(e,t,a,o)}function Mc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function jC(e){if(typeof e=="function")return Mc(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Gf)return 11;if(e===$f)return 14}return 2}function _a(e,t){var a=e.alternate;return a===null?(a=Ct(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&14680064,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a}function Zs(e,t,a,o,r,n){var i=2;if(o=e,typeof e=="function")Mc(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case ur:return bo(a.children,r,n,t);case Wf:i=8,r|=8;break;case Qd:return e=Ct(12,a,t,r|2),e.elementType=Qd,e.lanes=n,e;case Zd:return e=Ct(13,a,t,r),e.elementType=Zd,e.lanes=n,e;case Yd:return e=Ct(19,a,t,r),e.elementType=Yd,e.lanes=n,e;case Ah:return Dl(a,r,n,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Th:i=10;break e;case bh:i=9;break e;case Gf:i=11;break e;case $f:i=14;break e;case Ma:i=16,o=null;break e}throw Error(T(130,e==null?e:typeof e,""))}return t=Ct(i,a,t,r),t.elementType=e,t.type=o,t.lanes=n,t}function bo(e,t,a,o){return e=Ct(7,e,o,t),e.lanes=a,e}function Dl(e,t,a,o){return e=Ct(22,e,o,t),e.elementType=Ah,e.lanes=a,e.stateNode={isHidden:!1},e}function $d(e,t,a){return e=Ct(6,e,null,t),e.lanes=a,e}function Kd(e,t,a){return t=Ct(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function WC(e,t,a,o,r){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Fd(0),this.expirationTimes=Fd(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Fd(0),this.identifierPrefix=o,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Tc(e,t,a,o,r,n,i,s,l){return e=new WC(e,t,a,s,l),t===1?(t=1,n===!0&&(t|=8)):t=0,n=Ct(3,null,null,t),e.current=n,n.stateNode=e,n.memoizedState={element:o,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},fc(n),e}function GC(e,t,a){var o=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:lr,key:o==null?null:""+o,children:e,containerInfo:t,implementation:a}}function Cx(e){if(!e)return qa;e=e._reactInternals;e:{if(Oo(e)!==e||e.tag!==1)throw Error(T(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(tt(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(T(171))}if(e.tag===1){var a=e.type;if(tt(a))return Cg(e,a,t)}return t}function Ix(e,t,a,o,r,n,i,s,l){return e=Tc(a,o,!0,e,r,n,i,s,l),e.context=Cx(null),a=e.current,o=Ge(),r=Ha(a),n=ta(o,r),n.callback=t??null,Va(a,n,r),e.current.lanes=r,yi(e,r,o),at(e,o),e}function El(e,t,a,o){var r=t.current,n=Ge(),i=Ha(r);return a=Cx(a),t.context===null?t.context=a:t.pendingContext=a,t=ta(n,i),t.payload={element:e},o=o===void 0?null:o,o!==null&&(t.callback=o),e=Va(r,t,i),e!==null&&(Dt(e,r,i,n),Ws(e,r,i)),i}function Cl(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function kh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function bc(e,t){kh(e,t),(e=e.alternate)&&kh(e,t)}function $C(){return null}var Sx=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ac(e){this._internalRoot=e}Bl.prototype.render=Ac.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(T(409));El(e,t,null,null)};Bl.prototype.unmount=Ac.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Bo(function(){El(null,e,null,null)}),t[oa]=null}};function Bl(e){this._internalRoot=e}Bl.prototype.unstable_scheduleHydration=function(e){if(e){var t=eg();e={blockedOn:null,target:e,priority:t};for(var a=0;a<ba.length&&t!==0&&t<ba[a].priority;a++);ba.splice(a,0,e),a===0&&ag(e)}};function Fc(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Nl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Ph(){}function KC(e,t,a,o,r){if(r){if(typeof o=="function"){var n=o;o=function(){var d=Cl(i);n.call(d)}}var i=Ix(t,o,e,0,null,!1,!1,"",Ph);return e._reactRootContainer=i,e[oa]=i.current,ui(e.nodeType===8?e.parentNode:e),Bo(),i}for(;r=e.lastChild;)e.removeChild(r);if(typeof o=="function"){var s=o;o=function(){var d=Cl(l);s.call(d)}}var l=Tc(e,0,!1,null,null,!1,!1,"",Ph);return e._reactRootContainer=l,e[oa]=l.current,ui(e.nodeType===8?e.parentNode:e),Bo(function(){El(t,l,a,o)}),l}function Ol(e,t,a,o,r){var n=a._reactRootContainer;if(n){var i=n;if(typeof r=="function"){var s=r;r=function(){var l=Cl(i);s.call(l)}}El(t,i,e,r)}else i=KC(a,t,e,r,o);return Cl(i)}Yh=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var a=jn(t.pendingLanes);a!==0&&(Qf(t,a|1),at(t,de()),(G&6)===0&&(Dr=de()+500,Wa()))}break;case 13:Bo(function(){var o=ra(e,1);if(o!==null){var r=Ge();Dt(o,e,1,r)}}),bc(e,1)}};Zf=function(e){if(e.tag===13){var t=ra(e,134217728);if(t!==null){var a=Ge();Dt(t,e,134217728,a)}bc(e,134217728)}};Jh=function(e){if(e.tag===13){var t=Ha(e),a=ra(e,t);if(a!==null){var o=Ge();Dt(a,e,t,o)}bc(e,t)}};eg=function(){return K};tg=function(e,t){var a=K;try{return K=e,t()}finally{K=a}};uf=function(e,t,a){switch(t){case"input":if(tf(e,a),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+t)+\'][type="radio"]\'),t=0;t<a.length;t++){var o=a[t];if(o!==e&&o.form===e.form){var r=Pl(o);if(!r)throw Error(T(90));Dh(o),tf(o,r)}}}break;case"textarea":Bh(e,a);break;case"select":t=a.value,t!=null&&Lr(e,!!a.multiple,t,!1)}};zh=wc;qh=Bo;var XC={usingClientEntryPoint:!1,Events:[Li,pr,Pl,Hh,_h,wc]},_n={findFiberByHostInstance:ko,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},QC={bundleType:_n.bundleType,version:_n.version,rendererPackageName:_n.rendererPackageName,rendererConfig:_n.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ia.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Wh(e),e===null?null:e.stateNode},findFiberByHostInstance:_n.findFiberByHostInstance||$C,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(zn=__REACT_DEVTOOLS_GLOBAL_HOOK__,!zn.isDisabled&&zn.supportsFiber))try{Il=zn.inject(QC),_t=zn}catch{}var zn;pt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=XC;pt.createPortal=function(e,t){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Fc(t))throw Error(T(200));return GC(e,t,null,a)};pt.createRoot=function(e,t){if(!Fc(e))throw Error(T(299));var a=!1,o="",r=Sx;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=Tc(e,1,!1,null,null,a,!1,o,r),e[oa]=t.current,ui(e.nodeType===8?e.parentNode:e),new Ac(t)};pt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(T(188)):(e=Object.keys(e).join(","),Error(T(268,e)));return e=Wh(t),e=e===null?null:e.stateNode,e};pt.flushSync=function(e){return Bo(e)};pt.hydrate=function(e,t,a){if(!Nl(t))throw Error(T(200));return Ol(null,e,t,!0,a)};pt.hydrateRoot=function(e,t,a){if(!Fc(e))throw Error(T(405));var o=a!=null&&a.hydratedSources||null,r=!1,n="",i=Sx;if(a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(n=a.identifierPrefix),a.onRecoverableError!==void 0&&(i=a.onRecoverableError)),t=Ix(t,null,e,1,a??null,r,!1,n,i),e[oa]=t.current,ui(e),o)for(e=0;e<o.length;e++)a=o[e],r=a._getVersion,r=r(a._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[a,r]:t.mutableSourceEagerHydrationData.push(a,r);return new Bl(t)};pt.render=function(e,t,a){if(!Nl(t))throw Error(T(200));return Ol(null,e,t,!1,a)};pt.unmountComponentAtNode=function(e){if(!Nl(e))throw Error(T(40));return e._reactRootContainer?(Bo(function(){Ol(null,null,e,!1,function(){e._reactRootContainer=null,e[oa]=null})}),!0):!1};pt.unstable_batchedUpdates=wc;pt.unstable_renderSubtreeIntoContainer=function(e,t,a,o){if(!Nl(a))throw Error(T(200));if(e==null||e._reactInternals===void 0)throw Error(T(38));return Ol(e,t,a,!1,o)};pt.version="18.3.1-next-f1338f8080-20240426"});var Ii=Qt((BS,Px)=>{"use strict";function kx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(kx)}catch(e){console.error(e)}}kx(),Px.exports=wx()});var Tx=Qt(Dc=>{"use strict";var Mx=Ii();Dc.createRoot=Mx.createRoot,Dc.hydrateRoot=Mx.hydrateRoot;var NS});var Ux=Qt(Ul=>{"use strict";var e2=R(),t2=Symbol.for("react.element"),a2=Symbol.for("react.fragment"),o2=Object.prototype.hasOwnProperty,r2=e2.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,n2={key:!0,ref:!0,__self:!0,__source:!0};function Vx(e,t,a){var o,r={},n=null,i=null;a!==void 0&&(n=""+a),t.key!==void 0&&(n=""+t.key),t.ref!==void 0&&(i=t.ref);for(o in t)o2.call(t,o)&&!n2.hasOwnProperty(o)&&(r[o]=t[o]);if(e&&e.defaultProps)for(o in t=e.defaultProps,t)r[o]===void 0&&(r[o]=t[o]);return{$$typeof:t2,type:e,key:n,ref:i,props:r,_owner:r2.current}}Ul.Fragment=a2;Ul.jsx=Vx;Ul.jsxs=Vx});var Or=Qt((GS,Hx)=>{"use strict";Hx.exports=Ux()});var va=H(R()),pv=H(Tx());var q=H(R()),Fx=H(Ii());var Ga={auto:"Auto",car:"Car",lorry:"Lorry",scooter:"Scooter"};function Ax(e,t,a,o="#ffc433"){let r=/^#[0-9a-f]{6}$/i.test(t)?t:"#16b879";if(!Object.hasOwn(Ga,e)&&Object.hasOwn(bx,e))return\'<svg width="\'+a+\'" height="\'+a+\'" viewBox="2 2 32 32" fill="none">\'+bx[e].replaceAll("@mat.stroke","#182a31").replaceAll("@fillMain",r).replaceAll("@fillSub","#105a43")+"</svg>";let n="v"+e+r.slice(1)+a+o.slice(1),i=(p,y)=>\'<linearGradient id="\'+n+p+\'" x1="0" x2="0.12" y1="0" y2="1">\'+y.map(([L,v])=>\'<stop offset="\'+L+\'" stop-color="\'+v+\'"/>\').join("")+"</linearGradient>",s=(p,y)=>"#"+[1,3,5].map(L=>Math.round(parseInt(r.slice(L,L+2),16)*(1-p)+y*p).toString(16).padStart(2,"0")).join(""),l=i("body",[[0,s(.54,255)],[.13,s(.16,255)],[.4,r],[.56,s(.18,0)],[.6,r],[.8,r],[1,s(.39,0)]])+i("roof",[[0,"#fff3bc"],[.15,"#f9d577"],[.46,o],[.91,"#c37b19"],[1,"#694a22"]])+i("glass",[[0,"#1c3439"],[.52,"#55757b"],[.55,"#425f68"],[1,"#162e38"]])+i("rim",[[0,"#fff9df"],[.38,"#cdc2a8"],[.6,"#776855"],[1,"#c0a271"]])+i("rubber",[[0,"#46443e"],[.16,"#262623"],[1,"#121611"]]),d=p=>"url(#"+n+p+")",f=(p,y,L=10)=>`<g transform="translate(${p} ${y}) scale(${L/10})" stroke-width=".85"><circle r="10" fill="${d("rubber")}"/><circle r="7.6" fill="none" stroke="#080e11"/><circle r="5.8" fill="${d("rim")}"/><circle r="3.8" fill="#544e44"/><circle r="2.6" fill="${d("rim")}"/><path d="M-8-3Q-4-11 5-7" fill="none" stroke="#a19b89" opacity=".6"/></g>`,c={auto:`<path d="M10 53H80V62L28 64H12Z" fill="#23211c"/>\n <path d="M10 22Q12 11 25 11H57Q69 11 73 20L82 43 87 56 67 61 10 57Z" fill="${d("rubber")}"/>\n <path d="M18 23H36V39H18Z" fill="${d("glass")}" stroke="#ab9055"/>\n <path d="M36 23H58L60 55H37Z" fill="#171c1b"/>\n <path d="M40 25H55L56 37H40Z" fill="#37433e" stroke="none"/>\n <path d="M34 33L38 34 39 44H47V49H34Z" fill="#905d36"/>\n <path d="M54 49V42L58 40M51 40L59 41" stroke="#b6a481" fill="none" stroke-width="1.6"/>\n <path d="M10 23H17V36H39L40 54H56L56 22H64L74 23 84 42Q89 50 88 57L81 61 11 62Z" fill="${d("body")}"/>\n <path d="M61 23H72L80 42 62 43Z" fill="${d("glass")}" stroke="#51412c"/>\n <path d="M64 25H71L77 38 66 32Z" fill="#e5eee9" opacity=".28" stroke="none"/>\n <path d="M8 23Q6 8 23 7L56 6Q72 6 76 22L58 23 16 22Z" fill="${d("body")}"/>\n <path d="M9 23Q7 11 22 8H34Q24 10 23 22L19 41H10Z" fill="${d("body")}"/>\n <path d="M13 15Q15 10 24 10M28 10L57 9Q66 9 69 13" fill="none" stroke="#fff6c5" opacity=".8"/>\n <path d="M11 23L75 22M36 23V54M58 23L60 55M11 39H39M60 45L83 44" stroke="${d("roof")}" stroke-width="2.5" fill="none"/>\n <path d="M13 43H35M65 49H82" stroke="#fff" opacity=".45"/>\n <path d="M11 58L67 59M37 56H57" stroke="${d("rim")}" stroke-width="2.2"/>\n <path d="M80 42L84 32" stroke="#312e29"/><ellipse cx="84" cy="31" rx="2" ry="3" fill="#494a44"/>\n <rect x="9" y="47" width="3" height="7" fill="#b43423"/>\n <rect x="61" y="51" width="9" height="4" rx=".7" fill="#f6cb58"/>\n <path d="M11 59Q19 43 33 54L36 61M68 60Q77 44 90 58" fill="#252822"/>\n ${f(23,61,10)}${f(80,61,9.6)}\n <path d="M11 58Q20 44 34 57M68 59Q78 46 91 58" fill="none" stroke="${d("body")}" stroke-width="3.5"/>\n <path d="M13 55Q20 48 30 54M71 55Q77 50 86 55" fill="none" stroke="#e7ca89"/>\n <ellipse cx="86" cy="49" rx="2.8" ry="3.7" fill="#fff1bf" stroke="#947949"/>`,car:`<path d="M5 46L15 40 29 22Q45 14 63 22L76 39 92 44Q97 48 96 61L5 63Q0 53 5 46Z" fill="${d("body")}"/>\n <path d="M23 39L33 25H44V39ZM49 25H60L71 39H49Z" fill="${d("glass")}"/><path d="M27 37l8-10h7zm25-10h7l5 6Z" fill="#a1daed" stroke="none"/>\n <path d="M9 46L84 43M50 44V59M38 48H44M63 48H69" fill="none" stroke="white" opacity=".6"/>\n <path d="M7 56H94" stroke="#242d38"/><path d="M88 47h7v6H86Z" fill="#fff2a4"/><path d="M9 47h3" stroke="#db4b23" stroke-width="5"/>\n <path d="M31 24L23 40 10 44M49 41V55H65L70 40M82 57H95M4 57H13" fill="none" stroke="${d("rim")}" stroke-width="2"/>\n <path d="M13 48L21 46M72 46L80 47" stroke="#fff" opacity=".5"/><path d="M51 25L67 37H52Z" fill="white" opacity=".2"/>\n ${f(23,60,11)}${f(75,60,11)}`,lorry:`<rect x="4" y="18" width="52" height="38" rx="3" fill="${d("body")}"/><path d="M8 49V23H52V49ZM16 22V49M24 22V49M32 22V49M40 22V49M48 22V49" stroke="#392d2099" fill="none" stroke-width="1.2"/>\n <path d="M59 60V15H83L93 40V60Z" fill="${d("body")}"/><rect x="56" y="11" width="32" height="9" rx="3" fill="${d("roof")}"/>\n <path d="M63 25h18l6 14H63Z" fill="${d("glass")}"/><path d="M65 27H79L65 36Z" fill="#b2ddec" stroke="none"/>\n <path d="M5 54H96V61H5Z" fill="#28434b"/><path d="M59 46H93" stroke="#ffe2a3" stroke-width="4"/><path d="M67 14h10" stroke="#a04e26"/>\n <path d="M5 20H55M5 51H55M60 18H85M65 42H71M86 56H97" stroke="${d("rim")}" stroke-width="2"/>\n <path d="M9 26H51M9 47H51" stroke="${d("roof")}" stroke-width="2"/>\n <rect x="61" y="12" width="22" height="5" rx="1" fill="#22463e"/>\n <path d="M65 14H79" stroke="#f6d483"/><path d="M89 38L92 26" stroke="#443824"/><rect x="91" y="24" width="4" height="6" rx="2" fill="#27353a"/>\n <circle cx="90" cy="50" r="4" fill="#fff9b0"/>${f(16,62)}${f(37,62)}${f(78,62,11)}`,scooter:`${f(22,61,12)}${f(79,61,12)}\n <path d="M8 56Q6 38 22 35L41 37 49 53H61L66 27 60 18H72L82 50 73 56 63 62H42L35 56Z" fill="${d("body")}"/>\n <path d="M64 56Q72 39 90 51L93 56Z" fill="${d("body")}"/><path d="M16 39Q11 30 22 30H43Q48 32 45 39Z" fill="#2d3032"/>\n <path d="M53 20H71L61 9" fill="none"/><circle cx="61" cy="9" r="4" fill="#aedee7"/><circle cx="73" cy="21" r="7" fill="#fff5a9"/>\n <path d="M10 51Q17 39 34 43M41 55H61M70 52Q80 45 89 51" stroke="${d("rim")}" stroke-width="2" fill="none"/>\n <path d="M16 46H29M16 49H29M16 52H29" stroke="#182d32" opacity=".7"/><path d="M69 28L72 43" stroke="white" opacity=".6" stroke-width="2"/>\n <path d="M15 47H34" stroke="#ffe89b" stroke-width="3"/>`};return`<svg width="${a}" height="${Math.round(a*.84)}" viewBox="0 0 100 84" aria-hidden="true"><defs>${l}</defs><ellipse cx="50" cy="70" rx="43" ry="4" fill="#162927" opacity=".19"/><g stroke="#403b30" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round">${c[e]||c.auto}</g></svg>`}var bx={auto:`<g stroke="@mat.stroke" stroke-width="1.6" stroke-linejoin="round">\n          <path d="M7 22V14C7 10.5 10 8 14 8H24L29 15V22H7Z" fill="@fillMain" />\n          <path d="M13 8V15H28" fill="@fillSub" />\n          <rect x="9" y="16" width="6" height="4" rx="1" fill="#FAF7EF" />\n          <circle cx="12" cy="24" r="3" fill="#111B2D" />\n          <circle cx="25" cy="24" r="3" fill="#111B2D" />\n        </g>`,taxi:`<g stroke="@mat.stroke" stroke-width="1.6" stroke-linejoin="round">\n          <path d="M5 22L8 14H14L17 10H23L27 14H31V22H5Z" fill="@fillMain" />\n          <rect x="13" y="13" width="10" height="4" rx="1" fill="#FAF7EF" />\n          <circle cx="11" cy="23" r="3" fill="#111B2D" />\n          <circle cx="25" cy="23" r="3" fill="#111B2D" />\n        </g>`,scooter:`<g stroke="@mat.stroke" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">\n          <path d="M9 22H21L24 12H27" fill="none" />\n          <path d="M8 18C8 15 11 14 16 14H20V22H8V18Z" fill="@fillMain" />\n          <circle cx="10" cy="24" r="3" fill="#111B2D" />\n          <circle cx="26" cy="24" r="3" fill="#111B2D" />\n        </g>`,local_train:`<g stroke="@mat.stroke" stroke-width="1.6" stroke-linejoin="round">\n          <rect x="8" y="8" width="20" height="17" rx="4" fill="@fillMain" />\n          <rect x="11" y="11" width="14" height="6" rx="1.5" fill="#FAF7EF" />\n          <rect x="11" y="20" width="4" height="2" rx="0.5" fill="@fillSub" />\n          <rect x="21" y="20" width="4" height="2" rx="0.5" fill="@fillSub" />\n          <path d="M12 27L10 30M24 27L26 30" />\n        </g>`,metro:`<g stroke="@mat.stroke" stroke-width="1.6" stroke-linejoin="round">\n          <rect x="8" y="8" width="20" height="17" rx="4" fill="@fillMain" />\n          <rect x="11" y="11" width="14" height="6" rx="1.5" fill="#FAF7EF" />\n          <rect x="11" y="20" width="4" height="2" rx="0.5" fill="@fillSub" />\n          <rect x="21" y="20" width="4" height="2" rx="0.5" fill="@fillSub" />\n          <path d="M12 27L10 30M24 27L26 30" />\n        </g>`,ev_car:`<g stroke="@mat.stroke" stroke-width="1.6" stroke-linejoin="round">\n          <path d="M6 21C6 16 10 12 16 12H22L29 17V21H6Z" fill="@fillMain" />\n          <path d="M18 14L15 18H19L16 21" stroke="#F5C66A" stroke-width="1.8" stroke-linecap="round" />\n          <circle cx="11" cy="23" r="3" fill="#111B2D" />\n          <circle cx="25" cy="23" r="3" fill="#111B2D" />\n        </g>`,cricket:`<g stroke="@mat.stroke" stroke-width="1.6" stroke-linejoin="round">\n          <rect x="13" y="11" width="7" height="18" rx="2" transform="rotate(-18 13 11)" fill="@fillMain" />\n          <circle cx="24" cy="22" r="5" fill="#EF5350" />\n          <path d="M21 19.5C23 21 25 23 27 24.5" stroke="#FAF7EF" stroke-width="1" />\n        </g>`,chai:`<g stroke="@mat.stroke" stroke-width="1.6" stroke-linejoin="round">\n          <path d="M11 10H25L22.5 27H13.5L11 10Z" fill="#FAF7EF" />\n          <path d="M12 15H24L22.2 26H13.8L12 15Z" fill="@fillMain" />\n          <path d="M15 7C15 5 17 5 17 7M20 7C20 5 22 5 22 7" stroke="@mat.stroke" stroke-linecap="round" />\n        </g>`,plane:`<g stroke="@mat.stroke" stroke-width="1.6" stroke-linejoin="round">\n          <path d="M18 6L21 15L31 20V23L21 20L20 27L24 30V32L18 30L12 32V30L16 27L15 20L5 23V20L15 15L18 6Z" fill="@fillMain" />\n        </g>`,elephant:`<g stroke="@mat.stroke" stroke-width="1.6" stroke-linejoin="round">\n          <path d="M9 17C9 12 13 9 19 9C24 9 27 12 27 17V24H23V21H15V24H11V17H9Z" fill="@fillMain" />\n          <path d="M27 15C30 15 31 18 29 21" stroke="@mat.stroke" stroke-width="2.4" fill="none" stroke-linecap="round" />\n          <circle cx="22" cy="14" r="1.2" fill="#111B2D" />\n        </g>`,houseboat:`<g stroke="@mat.stroke" stroke-width="1.6" stroke-linejoin="round">\n          <path d="M5 22H31L27 27H9L5 22Z" fill="@fillSub" />\n          <path d="M10 22C10 14 14 11 18 11C22 11 26 14 26 22H10Z" fill="@fillMain" />\n          <rect x="15" y="16" width="6" height="4" rx="1" fill="#FAF7EF" />\n        </g>`,lighthouse:`<g stroke="@mat.stroke" stroke-width="1.6" stroke-linejoin="round">\n          <path d="M14 27L16 11H20L22 27H14Z" fill="@fillMain" />\n          <rect x="14.5" y="7" width="7" height="4" rx="1" fill="#F5C66A" />\n          <path d="M10 27H26" stroke-width="2.2" />\n        </g>`};function Ec(e){let t=[1,3,5].map(a=>parseInt(e.slice(a,a+2),16)/255).map(a=>a<=.04045?a/12.92:((a+.055)/1.055)**2.4);return t[0]*.2126+t[1]*.7152+t[2]*.0722>.18?"#071721":"#ffffff"}function Bc(e,t){let a=new Set;for(let o of t){let r=Array.from(o.name.toUpperCase().replace(/[^\\p{L}\\p{N}]/gu,"")),n=r[0]||"P",i=[...r.slice(1),..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map(s=>n+s).find(s=>!a.has(s))||n+(a.size+1);if(o===e)return i;a.add(i)}}var Nc=[["Emerald","#16b879"],["Marigold","#ffbc42"],["Crimson","#e94b45"],["Cobalt","#3b82f6"],["Violet","#8b5cf6"],["Teal","#0f766e"],["Orange","#f97316"],["Forest","#105a43"],["Pink","#ec4899"],["Lime","#86bb18"],["Ocean","#0284c7"],["Copper","#cb6b28"],["Cherry","#a31745"],["Ice","#79e9ed"],["Lilac","#c5a1fa"],["Navy","#344690"],["Rose","#ff99af"],["Lemon","#ffea43"],["Slate","#727b8c"],["Mint","#67efa6"],["Ivory","#fff5db"],["Plum","#883774"],["Cocoa","#795041"],["Coral","#fc886c"]];function Si(e){let t=new Set;return e.map((a,o)=>{let r=a.color?.toLowerCase();if(!r||t.has(r)){r=Nc.find(([,n])=>!t.has(n))?.[1];for(let n=o;!r;n++){let i="#"+(n*7919%16777216).toString(16).padStart(6,"0");t.has(i)||(r=i)}}return t.add(r),{...a,color:r,vehicle:a.vehicle||"auto"}})}function Oc({id:e,color:t,size:a}){return q.default.createElement("span",{"aria-hidden":"true",dangerouslySetInnerHTML:{__html:Ax(e,t,a)}})}function wi({p:e,onOpen:t,players:a}){return q.default.createElement("button",{type:"button",className:"rideBtn","aria-label":"Choose vehicle for "+e.name,title:Ga[e.vehicle]+" \\xB7 Choose vehicle and colour",onKeyDown:o=>o.stopPropagation(),onClick:o=>{o.stopPropagation(),t(e.id)}},q.default.createElement("b",{className:"idTag",style:{background:e.color,color:Ec(e.color)}},Bc(e,a)),q.default.createElement(Oc,{id:e.vehicle,color:e.color,size:37}),q.default.createElement("span",null,"\\u2304"))}function Vl({player:e,players:t,close:a,save:o}){let[r,n]=(0,q.useState)(e.vehicle),[i,s]=(0,q.useState)(e.color),l=(0,q.useRef)(null);(0,q.useEffect)(()=>{l.current?.showModal()},[]);let d=c=>t.find(p=>p.id!==e.id&&p.color===c),f=Nc.find(([,c])=>c===i)?.[0]||i;return(0,Fx.createPortal)(q.default.createElement("dialog",{ref:l,className:"modes garage","aria-label":"Choose your vehicle",onCancel:a},q.default.createElement("div",{className:"modeHead"},q.default.createElement("strong",null,"Choose your piece"),q.default.createElement("button",{"aria-label":"Close garage",onClick:a},"\\xD7")),q.default.createElement("div",{className:"modeBody"},q.default.createElement("div",{className:"showride",style:{background:"linear-gradient(125deg,"+i+"29,#fff9e8)"}},q.default.createElement(Oc,{id:r,color:i,size:108}),q.default.createElement("div",null,q.default.createElement("small",null,q.default.createElement("b",{className:"idTag",style:{background:i,color:Ec(i)}},Bc(e,t))," ",e.name),q.default.createElement("b",null,f," ",Ga[r]||"piece"))),q.default.createElement("div",{className:"fleet"},Object.entries(Ga).map(([c,p])=>q.default.createElement("button",{key:c,"aria-pressed":r===c,onClick:()=>n(c)},q.default.createElement(Oc,{id:c,color:i,size:44}),p))),q.default.createElement("div",{className:"paintTitle"},"Body colour ",q.default.createElement("small",null,"Lock = in use")),q.default.createElement("div",{className:"paints"},Nc.map(([c,p])=>{let y=d(p),L=c+(y?" \\xB7 Taken by "+y.name:"");return q.default.createElement("button",{key:p,title:L,"aria-label":L,"aria-pressed":i===p,disabled:!!y,onClick:()=>s(p)},q.default.createElement("i",{style:{background:p}},y?q.default.createElement("svg",{width:"17",height:"17",viewBox:"0 0 20 20",fill:"#203033"},q.default.createElement("rect",{x:"3",y:"8",width:"14",height:"11",rx:"3"}),q.default.createElement("path",{d:"M6 9V6a4 4 0 0 1 8 0v3",fill:"none",stroke:"#203033",strokeWidth:"2"})):p===i?"\\u2713":""))})),q.default.createElement("label",{className:"customPaint"},"Custom colour",q.default.createElement("input",{type:"color","aria-label":"Custom colour",value:i,onChange:c=>s(c.target.value.toLowerCase())})),d(i)&&q.default.createElement("p",{role:"alert"},"Already chosen by ",d(i).name,". Choose another colour.")),q.default.createElement("button",{className:"modeSave",disabled:!!d(i),onClick:()=>o(r,i)},"Use ",Ga[r]||"piece")),document.body)}var N=H(R()),qt=["Party","Strategy","Customizer"];function ki({i:e,symbol:t="\\u20B9"}){let a=r=>"url(#g"+e+r+")",o=(r,n,i,s)=>N.default.createElement("g",{transform:"translate("+r+" "+n+") rotate("+i+")"},N.default.createElement("rect",{x:"-42",y:"-33",width:"84",height:"86",rx:"18",fill:s?"#c38961":"#a33135"}),N.default.createElement("rect",{x:"-42",y:"-42",width:"84",height:"84",rx:"18",fill:a(s?"cream":"red"),stroke:s?"#fff":"#ffad88",strokeWidth:"3"}),(s?[-1,1,0,1,-1]:[-1,0,1]).map((l,d)=>N.default.createElement("circle",{key:d,cx:l*22,cy:s?[-22,-22,0,22,22][d]:l*22,r:"7.7",fill:s?d===2?"#ee5140":"#223b36":"#fff9dd"})));return N.default.createElement("svg",{viewBox:"0 0 300 190","aria-hidden":"true"},N.default.createElement("defs",null,Object.entries({cream:["#fff","#ffe5bc"],red:["#ff8070","#ed3728"],gold:["#fff0a0","#ffa424"],green:["#52e5b7","#04856f"],blue:["#9981ff","#5933b5"]}).map(([r,n])=>N.default.createElement("linearGradient",{key:r,id:"g"+e+r,x2:".4",y2:"1"},N.default.createElement("stop",{stopColor:n[0]}),N.default.createElement("stop",{offset:"1",stopColor:n[1]})))),N.default.createElement("circle",{cx:"150",cy:"93",r:"83",fill:"#fff",opacity:".22"}),N.default.createElement("ellipse",{cx:"150",cy:"166",rx:"101",ry:"11",fill:"#302026",opacity:".14"}),N.default.createElement("g",{style:{filter:"drop-shadow(0 6px 4px #30121d35)"}},e===0?N.default.createElement(N.default.Fragment,null,o(183,82,20,!1),o(113,107,-18,!0),["#e74338","#0e9576","#fff","#7a56c7"].map((r,n)=>N.default.createElement("g",{key:n,fill:r},N.default.createElement("rect",{x:30+n*19,y:92-n*22,width:"7",height:"15",transform:"rotate(-32 "+(30+n*19)+" "+(92-n*22)+")"}),N.default.createElement("rect",{x:223+13*n,y:141-n*24,width:"7",height:"14",transform:"rotate(32 "+(223+13*n)+" "+(141-n*24)+")"}))),N.default.createElement("path",{d:"M42 142q-22-20 3-22t-7-14M231 49q-14-27 8-22t13-15",stroke:"#fb5341",strokeWidth:"5",fill:"none"})):e===1?N.default.createElement("g",{strokeLinejoin:"round"},N.default.createElement("path",{fill:"#164b49",d:"M45 135l90-29 117 18v15l-90 38-117-26Z"}),N.default.createElement("path",{fill:"#fff1bc",d:"M45 135l90-34 117 23-90 38Z"}),N.default.createElement("path",{fill:"#157967",d:"M92 142V64l56-19v107Z"}),N.default.createElement("path",{fill:a("green"),d:"M148 152V45l47 17v76Z"}),N.default.createElement("path",{fill:"#a9ffe1",d:"M92 64l49-47 54 45-47-17Z"}),N.default.createElement("path",{d:"M141 17l7 28-56 19Z",fill:"#40cc9d"}),[0,1,2,3,4].map(r=>N.default.createElement("path",{key:r,d:"M102 "+(76+13*r)+"l34-11m22 1 26 9",stroke:"#ffefab",strokeWidth:"5"})),N.default.createElement("path",{d:"M51 133V96l30-11 28 11v49Z",fill:a("cream")}),N.default.createElement("path",{d:"M51 96l30-24 28 24H51",fill:"#ff7152"}),N.default.createElement("path",{d:"M63 102h9v27h-9zm17 0h9v27h-9z",fill:"#237868"}),[0,1,2,3].map(r=>N.default.createElement("g",{key:r,transform:"translate(208 "+(151-r*10)+")"},N.default.createElement("path",{d:"M-30 0v8a30 9 0 0 0 60 0V0",fill:"#cc751a"}),N.default.createElement("ellipse",{rx:"30",ry:"9",fill:a("gold"),stroke:"#fff7ad",strokeWidth:"2"}))),N.default.createElement("circle",{cx:"210",cy:"92",r:"30",fill:a("gold"),stroke:"#bd6c13",strokeWidth:"4"}),N.default.createElement("circle",{cx:"210",cy:"92",r:"24",fill:"none",stroke:"#fff4aa",strokeWidth:"3"}),N.default.createElement("text",{x:"210",y:"104",textAnchor:"middle",fontSize:"34",fontWeight:"900",fill:"#a45312"},t)):N.default.createElement(N.default.Fragment,null,N.default.createElement("rect",{x:"72",y:"82",width:"135",height:"78",rx:"8",fill:a("cream")}),N.default.createElement("path",{d:"M72 95l66-61 69 61",fill:"#fff9e7"}),N.default.createElement("path",{d:"M58 101l80-73 83 73",fill:"none",stroke:"#492885",strokeWidth:"23",strokeLinejoin:"round"}),N.default.createElement("path",{d:"M58 95l80-73 83 73",fill:"none",stroke:a("blue"),strokeWidth:"22",strokeLinejoin:"round"}),N.default.createElement("rect",{x:"89",y:"101",width:"34",height:"59",rx:"5",fill:"#6646bc"}),N.default.createElement("circle",{cx:"115",cy:"132",r:"3",fill:"#fff29c"}),N.default.createElement("rect",{x:"141",y:"103",width:"42",height:"35",rx:"4",fill:a("green"),stroke:"white",strokeWidth:"4"}),N.default.createElement("path",{d:"M162 104v32m-20-16h40",stroke:"white",strokeWidth:"4"}),N.default.createElement("g",{transform:"translate(213 93) rotate(31)"},N.default.createElement("rect",{x:"-9",y:"-85",width:"18",height:"103",rx:"9",fill:a("gold")}),N.default.createElement("path",{d:"M-13 9h26l5 32h-36Z",fill:"#2d4654"}),N.default.createElement("path",{d:"M-17 40C-37 67 1 61-16 82Q33 71 17 40",fill:a("red")}),N.default.createElement("path",{d:"M-14 17h28m-30 15h32",stroke:"#a5c3c6",strokeWidth:"3"})))),[[48,53],[251,108],[178,15],[43,155]].map(([r,n],i)=>N.default.createElement("path",{key:i,transform:"translate("+r+" "+n+") scale("+(i%2?.72:1)+")",d:"M0-13Q2-2 11 0Q2 2 0 13Q-2 2-11 0Q-2-2 0-13",fill:"#fff"})))}var O=H(R()),Dx=H(Ii());var Nr=[{id:1,name:"Indiranagar",price:1400},{id:3,name:"Anna Nagar",price:1500},{id:5,name:"CSMT Mumbai",price:2e3},{id:6,name:"Connaught Place",price:1800},{id:8,name:"Commercial Street",price:1750},{id:9,name:"T. Nagar",price:1900},{id:11,name:"Moscow",price:3e3},{id:12,name:"Montreal",price:1500},{id:14,name:"Istanbul",price:3200},{id:15,name:"Airport",price:2e3},{id:16,name:"Antalya",price:2200},{id:17,name:"Wonsan",price:2200},{id:18,name:"Energy",price:1500},{id:19,name:"Pyongyang",price:2300},{id:21,name:"Goa",price:2600},{id:23,name:"Munnar",price:2400},{id:24,name:"Udaipur",price:2500},{id:25,name:"Delhi Airport",price:2400},{id:26,name:"Jaipur",price:2700},{id:27,name:"Agra",price:2600},{id:28,name:"Water Works",price:1500},{id:29,name:"Varanasi",price:2550},{id:31,name:"Bandra Kurla Complex",price:4e3},{id:32,name:"Dalal Street",price:3800},{id:34,name:"GIFT City",price:3500},{id:35,name:"Mumbai Airport",price:2400},{id:37,name:"Malabar Hill",price:4500},{id:39,name:"Lutyens\' Delhi",price:4400}];var YC=["Party","Strategy","Customizer"],JC=["Roll 7 or doubles for a surprise payout. Watch out for wedding bills and runaway chai carts.","Collect different districts. Every time you pass Start, earn a bonus for each district you own with an active deed.","Rename any property and paste a direct image link for its icon. Pick your favourite rules below."];function Vc(e){try{return!e||/^https:\\/\\//i.test(e)&&!!new URL(e).hostname}catch{return!1}}function Pi({value:e,onChange:t,money:a}){let o=(0,O.useRef)(null),[r,n]=(0,O.useState)(e),[i,s]=(0,O.useState)(Nr[0].id),[l,d]=(0,O.useState)(""),f=Nr.find(v=>v.id===i),c=r.edits[i]||{},p=c.url||"";function y(v){n({...r,edits:{...r.edits,[i]:{...c,...v}}})}let L=Nr.find(v=>!Vc(r.edits[v.id]?.url));return O.default.createElement(O.default.Fragment,null,O.default.createElement("button",{type:"button",className:"modeBtn",onClick:()=>{n(e),o.current?.showModal()}},["Party rules","Bonuses","Edit board"][e.mode]," \\u203A"),(0,Dx.createPortal)(O.default.createElement("dialog",{className:"modes",ref:o,"aria-label":"Game mode"},O.default.createElement("div",{className:"modeHead"},O.default.createElement("strong",null,YC[r.mode]),O.default.createElement("button",{"aria-label":"Close modes",onClick:()=>o.current?.close()},"\\xD7")),O.default.createElement("div",{className:"modeBody"},r.mode!==2&&O.default.createElement("div",{className:"modeSplash m"+r.mode},O.default.createElement("span",null,r.mode?"\\u265F\\uFE0F":"\\u{1F389}"),O.default.createElement("strong",null,r.mode?"Own the map":"Let the chaos begin")),O.default.createElement("p",null,JC[r.mode]),r.mode===2?O.default.createElement(O.default.Fragment,null,O.default.createElement("label",null,"Play with",O.default.createElement("select",{value:r.base,onChange:v=>n({...r,base:+v.target.value})},O.default.createElement("option",{value:0},"Party rules"),O.default.createElement("option",{value:1},"Strategy rules"))),O.default.createElement("label",null,"Property \\xB7 ",Nr.length," available",O.default.createElement("select",{value:i,onChange:v=>s(+v.target.value)},Nr.map(v=>O.default.createElement("option",{key:v.id,value:v.id},v.name,r.edits[v.id]?.name||r.edits[v.id]?.url?"  \\u2713":"")))),O.default.createElement("div",{className:"modePreview"},O.default.createElement("div",null,p&&Vc(p)&&p!==l?O.default.createElement("img",{key:p,referrerPolicy:"no-referrer",alt:"",src:p,onError:()=>d(p)}):"\\u{1F3E1}",O.default.createElement("b",null,c.name||f.name),a(f.price)),O.default.createElement("label",null,"Custom name",O.default.createElement("input",{placeholder:f.name,value:c.name||"",maxLength:24,onChange:v=>y({name:v.target.value.replace(/[^\\p{L}\\p{M}\\p{N} ._\'\u2019-]/gu,"")})}))),O.default.createElement("label",null,"Icon image link",O.default.createElement("input",{type:"url",placeholder:"https://\\u2026/photo.jpg",maxLength:2048,value:p,onChange:v=>{d(""),y({url:v.target.value.trim()})}})),O.default.createElement("small",{role:"status"},Vc(p)?p&&l===p?"Image unavailable. The board will use the original icon.":"Use a direct HTTPS image link. Leave blank for the original icon.":"Use a full HTTPS image link."),O.default.createElement("button",{className:"undoMode",onClick:()=>y({name:"",url:""})},"Reset this property")):r.mode===0?O.default.createElement(O.default.Fragment,null,O.default.createElement("label",null,"Lucky roll payouts",O.default.createElement("select",{value:r.mult||1,onChange:v=>n({...r,mult:+v.target.value})},O.default.createElement("option",{value:1},"Party \\xB7 regular"),O.default.createElement("option",{value:2},"Wild party \\xB7 double"))),O.default.createElement("div",{className:"modeTip"},"Lucky seven pays ",a(250*(r.mult||1))," to ",a(750*(r.mult||1)),". Doubles pay ",a(1e3*(r.mult||1)),". Even the CPU can get lucky.")):O.default.createElement(O.default.Fragment,null,O.default.createElement("label",null,"District bonus per lap",O.default.createElement("select",{value:r.rate||200,onChange:v=>n({...r,rate:+v.target.value})},[100,200,400].map(v=>O.default.createElement("option",{key:v,value:v},a(v)," per district")))),O.default.createElement("div",{className:"modeTip"},"Own an airport and a residential plot to collect ",a(2*(r.rate||200))," extra per lap. Mortgaged deeds don\\u2019t count."))),O.default.createElement("button",{className:"modeSave",onClick:()=>{if(r.mode===2&&L){s(L.id);return}t(r),o.current?.close()}},r.mode===2&&L?"Fix link \\xB7 "+L.name:r.mode===2?"Save board":"Save settings")),document.body))}var Uc=e=>{try{return JSON.parse(sessionStorage.getItem(e)||"null")}catch{return null}},Ex=()=>Uc("mso.lobby"+location.hash),Bx=e=>{try{sessionStorage.setItem("mso.lobby"+location.hash,JSON.stringify(e))}catch{}},Nx=()=>{let e=Uc("mso.save");return e&&e.phase!=="over"&&e.id===Uc("mso.match")?.id};function Ox(e,t,a){let o=new Set,r=["#4495FF","#16B879","#E779A7","#F59E42","#ab8afa","#4cdacf","#fc7052","#92c75d","#ed5281","#d0b138","#49c2fa","#c9925a"],n=e.map((i,s)=>{let l=o.has(i.color)?r.find(d=>!o.has(d)):i.color;return l||(l="#"+(s*2654435761>>>8).toString(16).padStart(6,"0")),o.add(l),{...i,color:l}});sessionStorage.setItem("mso.match",JSON.stringify({id:Date.now(),players:n,rules:t,sound:a})),sessionStorage.removeItem("mso.save"),location.replace("board.html")}var u=H(R());var Ti=H(Or(),1),Rt=H(R(),1);var _x=H(R(),1),Vr=(0,_x.createContext)({});var zx=H(R(),1);function Ur(e){let t=(0,zx.useRef)(null);return t.current===null&&(t.current=e()),t.current}var _c=H(Or(),1),Gx=H(R(),1),Vo=H(R(),1);var qx=H(R(),1),$a=(0,qx.createContext)(null);var jx=H(Or(),1),Hl=H(R(),1),sa=H(R(),1);var Rx=H(R(),1),Hr=(0,Rx.createContext)({transformPagePoint:e=>e,isStatic:!1,reducedMotion:"never"});var Hc=class extends Hl.Component{getSnapshotBeforeUpdate(t){let a=this.props.childRef.current;if(a&&t.isPresent&&!this.props.isPresent){let o=this.props.sizeRef.current;o.height=a.offsetHeight||0,o.width=a.offsetWidth||0,o.top=a.offsetTop,o.left=a.offsetLeft}return null}componentDidUpdate(){}render(){return this.props.children}};function Wx({children:e,isPresent:t}){let a=(0,sa.useId)(),o=(0,sa.useRef)(null),r=(0,sa.useRef)({width:0,height:0,top:0,left:0}),{nonce:n}=(0,sa.useContext)(Hr);return(0,sa.useInsertionEffect)(()=>{let{width:i,height:s,top:l,left:d}=r.current;if(t||!o.current||!i||!s)return;o.current.dataset.motionPopId=a;let f=document.createElement("style");return n&&(f.nonce=n),document.head.appendChild(f),f.sheet&&f.sheet.insertRule(`\n          [data-motion-pop-id="${a}"] {\n            position: absolute !important;\n            width: ${i}px !important;\n            height: ${s}px !important;\n            top: ${l}px !important;\n            left: ${d}px !important;\n          }\n        `),()=>{document.head.removeChild(f)}},[t]),(0,jx.jsx)(Hc,{isPresent:t,childRef:o,sizeRef:r,children:Hl.cloneElement(e,{ref:o})})}var $x=({children:e,initial:t,isPresent:a,onExitComplete:o,custom:r,presenceAffectsLayout:n,mode:i})=>{let s=Ur(i2),l=(0,Vo.useId)(),d=(0,Vo.useCallback)(c=>{s.set(c,!0);for(let p of s.values())if(!p)return;o&&o()},[s,o]),f=(0,Vo.useMemo)(()=>({id:l,initial:t,isPresent:a,custom:r,onExitComplete:d,register:c=>(s.set(c,!1),()=>s.delete(c))}),n?[Math.random(),d]:[a,d]);return(0,Vo.useMemo)(()=>{s.forEach((c,p)=>s.set(p,!1))},[a]),Gx.useEffect(()=>{!a&&!s.size&&o&&o()},[a]),i==="popLayout"&&(e=(0,_c.jsx)(Wx,{isPresent:a,children:e})),(0,_c.jsx)($a.Provider,{value:f,children:e})};function i2(){return new Map}var Ka=H(R(),1);function _l(e=!0){let t=(0,Ka.useContext)($a);if(t===null)return[!0,null];let{isPresent:a,onExitComplete:o,register:r}=t,n=(0,Ka.useId)();(0,Ka.useEffect)(()=>{e&&r(n)},[e]);let i=(0,Ka.useCallback)(()=>e&&o&&o(n),[n,o,e]);return!a&&o?[!1,i]:[!0]}var zl=H(R(),1),Mi=e=>e.key||"";function zc(e){let t=[];return zl.Children.forEach(e,a=>{(0,zl.isValidElement)(a)&&t.push(a)}),t}var ql=H(R(),1);var _r=typeof window<"u";var Rl=_r?ql.useLayoutEffect:ql.useEffect;var la=({children:e,custom:t,initial:a=!0,onExitComplete:o,presenceAffectsLayout:r=!0,mode:n="sync",propagate:i=!1})=>{let[s,l]=_l(i),d=(0,Rt.useMemo)(()=>zc(e),[e]),f=i&&!s?[]:d.map(Mi),c=(0,Rt.useRef)(!0),p=(0,Rt.useRef)(d),y=Ur(()=>new Map),[L,v]=(0,Rt.useState)(d),[P,m]=(0,Rt.useState)(d);Rl(()=>{c.current=!1,p.current=d;for(let C=0;C<P.length;C++){let I=Mi(P[C]);f.includes(I)?y.delete(I):y.get(I)!==!0&&y.set(I,!1)}},[P,f.length,f.join("-")]);let h=[];if(d!==L){let C=[...d];for(let I=0;I<P.length;I++){let S=P[I],k=Mi(S);f.includes(k)||(C.splice(I,0,S),h.push(S))}n==="wait"&&h.length&&(C=h),m(zc(C)),v(d);return}let{forceRender:g}=(0,Rt.useContext)(Vr);return(0,Ti.jsx)(Ti.Fragment,{children:P.map(C=>{let I=Mi(C),S=i&&!s?!1:d===P||f.includes(I),k=()=>{if(y.has(I))y.set(I,!0);else return;let M=!0;y.forEach(V=>{V||(M=!1)}),M&&(g?.(),m(p.current),i&&l?.(),o&&o())};return(0,Ti.jsx)($x,{isPresent:S,initial:!c.current||a?void 0:!1,custom:S?void 0:t,presenceAffectsLayout:r,mode:n,onExitComplete:S?void 0:k,children:C},I)})})};var X=e=>e;var ua=X,Bt=X;function Uo(e){let t;return()=>(t===void 0&&(t=e()),t)}var mt=(e,t,a)=>{let o=t-e;return o===0?1:(a-e)/o};var fe=e=>e*1e3,Ae=e=>e/1e3;var zr={skipAnimations:!1,useManualTiming:!1};function Kx(e){let t=new Set,a=new Set,o=!1,r=!1,n=new WeakSet,i={delta:0,timestamp:0,isProcessing:!1};function s(d){n.has(d)&&(l.schedule(d),e()),d(i)}let l={schedule:(d,f=!1,c=!1)=>{let y=c&&o?t:a;return f&&n.add(d),y.has(d)||y.add(d),d},cancel:d=>{a.delete(d),n.delete(d)},process:d=>{if(i=d,o){r=!0;return}o=!0,[t,a]=[a,t],t.forEach(s),t.clear(),o=!1,r&&(r=!1,l.process(d))}};return l}var jl=["read","resolveKeyframes","update","preRender","render","postRender"],s2=40;function Wl(e,t){let a=!1,o=!0,r={delta:0,timestamp:0,isProcessing:!1},n=()=>a=!0,i=jl.reduce((m,h)=>(m[h]=Kx(n),m),{}),{read:s,resolveKeyframes:l,update:d,preRender:f,render:c,postRender:p}=i,y=()=>{let m=zr.useManualTiming?r.timestamp:performance.now();a=!1,r.delta=o?1e3/60:Math.max(Math.min(m-r.timestamp,s2),1),r.timestamp=m,r.isProcessing=!0,s.process(r),l.process(r),d.process(r),f.process(r),c.process(r),p.process(r),r.isProcessing=!1,a&&t&&(o=!1,e(y))},L=()=>{a=!0,o=!0,r.isProcessing||e(y)};return{schedule:jl.reduce((m,h)=>{let g=i[h];return m[h]=(C,I=!1,S=!1)=>(a||L(),g.schedule(C,I,S)),m},{}),cancel:m=>{for(let h=0;h<jl.length;h++)i[jl[h]].cancel(m)},state:r,steps:i}}var{schedule:z,cancel:ht,state:ce,steps:Gl}=Wl(typeof requestAnimationFrame<"u"?requestAnimationFrame:X,!0);var Xx=H(R(),1),$l=(0,Xx.createContext)({strict:!1});var Qx={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]},da={};for(let e in Qx)da[e]={isEnabled:t=>Qx[e].some(a=>!!t[a])};function Zx(e){for(let t in e)da[t]={...da[t],...e[t]}}var l2=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","ignoreStrict","viewport"]);function bi(e){return e.startsWith("while")||e.startsWith("drag")&&e!=="draggable"||e.startsWith("layout")||e.startsWith("onTap")||e.startsWith("onPan")||e.startsWith("onLayout")||l2.has(e)}var Yx=e=>!bi(e);function u2(e){e&&(Yx=t=>t.startsWith("on")?!bi(t):e(t))}try{u2(Dv("@emotion/is-prop-valid").default)}catch{}function Jx(e,t,a){let o={};for(let r in e)r==="values"&&typeof e.values=="object"||(Yx(r)||a===!0&&bi(r)||!t&&!bi(r)||e.draggable&&r.startsWith("onDrag"))&&(o[r]=e[r]);return o}function ey(e){if(typeof Proxy>"u")return e;let t=new Map,a=(...o)=>e(...o);return new Proxy(a,{get:(o,r)=>r==="create"?e:(t.has(r)||t.set(r,e(r)),t.get(r))})}var Jl=H(Or(),1);var jr=H(R(),1);var ty=H(R(),1),Xa=(0,ty.createContext)({});var Ql=H(R(),1);function fa(e){return typeof e=="string"||Array.isArray(e)}function Qa(e){return e!==null&&typeof e=="object"&&typeof e.start=="function"}var Kl=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],Ai=["initial",...Kl];function Ho(e){return Qa(e.animate)||Ai.some(t=>fa(e[t]))}function Xl(e){return!!(Ho(e)||e.variants)}function ay(e,t){if(Ho(e)){let{initial:a,animate:o}=e;return{initial:a===!1||fa(a)?a:void 0,animate:fa(o)?o:void 0}}return e.inherit!==!1?t:{}}function ry(e){let{initial:t,animate:a}=ay(e,(0,Ql.useContext)(Xa));return(0,Ql.useMemo)(()=>({initial:t,animate:a}),[oy(t),oy(a)])}function oy(e){return Array.isArray(e)?e.join(" "):e}var ny=Symbol.for("motionComponentSymbol");var iy=H(R(),1);function ca(e){return e&&typeof e=="object"&&Object.prototype.hasOwnProperty.call(e,"current")}function sy(e,t,a){return(0,iy.useCallback)(o=>{o&&e.onMount&&e.onMount(o),t&&(o?t.mount(o):t.unmount()),a&&(typeof a=="function"?a(o):ca(a)&&(a.current=o))},[t])}var ot=H(R(),1);var qr=e=>e.replace(/([a-z])([A-Z])/gu,"$1-$2").toLowerCase();var d2="framerAppearId",Zl="data-"+qr(d2);var{schedule:Rr,cancel:ck}=Wl(queueMicrotask,!1);var ly=H(R(),1),Yl=(0,ly.createContext)({});function uy(e,t,a,o,r){var n,i;let{visualElement:s}=(0,ot.useContext)(Xa),l=(0,ot.useContext)($l),d=(0,ot.useContext)($a),f=(0,ot.useContext)(Hr).reducedMotion,c=(0,ot.useRef)(null);o=o||l.renderer,!c.current&&o&&(c.current=o(e,{visualState:t,parent:s,props:a,presenceContext:d,blockInitialAnimation:d?d.initial===!1:!1,reducedMotionConfig:f}));let p=c.current,y=(0,ot.useContext)(Yl);p&&!p.projection&&r&&(p.type==="html"||p.type==="svg")&&f2(c.current,a,r,y);let L=(0,ot.useRef)(!1);(0,ot.useInsertionEffect)(()=>{p&&L.current&&p.update(a,d)});let v=a[Zl],P=(0,ot.useRef)(!!v&&!(!((n=window.MotionHandoffIsComplete)===null||n===void 0)&&n.call(window,v))&&((i=window.MotionHasOptimisedAnimation)===null||i===void 0?void 0:i.call(window,v)));return Rl(()=>{p&&(L.current=!0,window.MotionIsMounted=!0,p.updateFeatures(),Rr.render(p.render),P.current&&p.animationState&&p.animationState.animateChanges())}),(0,ot.useEffect)(()=>{p&&(!P.current&&p.animationState&&p.animationState.animateChanges(),P.current&&(queueMicrotask(()=>{var m;(m=window.MotionHandoffMarkAsComplete)===null||m===void 0||m.call(window,v)}),P.current=!1))}),p}function f2(e,t,a,o){let{layoutId:r,layout:n,drag:i,dragConstraints:s,layoutScroll:l,layoutRoot:d}=t;e.projection=new a(e.latestValues,t["data-framer-portal-id"]?void 0:dy(e.parent)),e.projection.setOptions({layoutId:r,layout:n,alwaysMeasureLayout:!!i||s&&ca(s),visualElement:e,animationType:typeof n=="string"?n:"both",initialPromotionConfig:o,layoutScroll:l,layoutRoot:d})}function dy(e){if(e)return e.options.allowProjection!==!1?e.projection:dy(e.parent)}function fy({preloadedFeatures:e,createVisualElement:t,useRender:a,useVisualState:o,Component:r}){var n,i;e&&Zx(e);function s(d,f){let c,p={...(0,jr.useContext)(Hr),...d,layoutId:c2(d)},{isStatic:y}=p,L=ry(d),v=o(d,y);if(!y&&_r){p2(p,e);let P=m2(p);c=P.MeasureLayout,L.visualElement=uy(r,v,p,t,P.ProjectionNode)}return(0,Jl.jsxs)(Xa.Provider,{value:L,children:[c&&L.visualElement?(0,Jl.jsx)(c,{visualElement:L.visualElement,...p}):null,a(r,d,sy(v,L.visualElement,f),v,y,L.visualElement)]})}s.displayName=`motion.${typeof r=="string"?r:`create(${(i=(n=r.displayName)!==null&&n!==void 0?n:r.name)!==null&&i!==void 0?i:""})`}`;let l=(0,jr.forwardRef)(s);return l[ny]=r,l}function c2({layoutId:e}){let t=(0,jr.useContext)(Vr).id;return t&&e!==void 0?t+"-"+e:e}function p2(e,t){let a=(0,jr.useContext)($l).strict}function m2(e){let{drag:t,layout:a}=da;if(!t&&!a)return{};let o={...t,...a};return{MeasureLayout:t?.isEnabled(e)||a?.isEnabled(e)?o.MeasureLayout:void 0,ProjectionNode:o.ProjectionNode}}var cy=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function Wr(e){return typeof e!="string"||e.includes("-")?!1:!!(cy.indexOf(e)>-1||/[A-Z]/u.test(e))}var qc=H(R(),1);function py(e){let t=[{},{}];return e?.values.forEach((a,o)=>{t[0][o]=a.get(),t[1][o]=a.getVelocity()}),t}function Gr(e,t,a,o){if(typeof t=="function"){let[r,n]=py(o);t=t(a!==void 0?a:e.custom,r,n)}if(typeof t=="string"&&(t=e.variants&&e.variants[t]),typeof t=="function"){let[r,n]=py(o);t=t(a!==void 0?a:e.custom,r,n)}return t}var Fi=e=>Array.isArray(e);var my=e=>!!(e&&typeof e=="object"&&e.mix&&e.toValue),hy=e=>Fi(e)?e[e.length-1]||0:e;var Y=e=>!!(e&&e.getVelocity);function $r(e){let t=Y(e)?e.get():e;return my(t)?t.toValue():t}function h2({scrapeMotionValuesFromProps:e,createRenderState:t,onUpdate:a},o,r,n){let i={latestValues:g2(o,r,n,e),renderState:t()};return a&&(i.onMount=s=>a({props:o,current:s,...i}),i.onUpdate=s=>a(s)),i}var eu=e=>(t,a)=>{let o=(0,qc.useContext)(Xa),r=(0,qc.useContext)($a),n=()=>h2(e,t,o,r);return a?n():Ur(n)};function g2(e,t,a,o){let r={},n=o(e,{});for(let p in n)r[p]=$r(n[p]);let{initial:i,animate:s}=e,l=Ho(e),d=Xl(e);t&&d&&!l&&e.inherit!==!1&&(i===void 0&&(i=t.initial),s===void 0&&(s=t.animate));let f=a?a.initial===!1:!1;f=f||i===!1;let c=f?s:i;if(c&&typeof c!="boolean"&&!Qa(c)){let p=Array.isArray(c)?c:[c];for(let y=0;y<p.length;y++){let L=Gr(e,p[y]);if(L){let{transitionEnd:v,transition:P,...m}=L;for(let h in m){let g=m[h];if(Array.isArray(g)){let C=f?g.length-1:0;g=g[C]}g!==null&&(r[h]=g)}for(let h in v)r[h]=v[h]}}}return r}var jt=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],rt=new Set(jt);var gy=e=>t=>typeof t=="string"&&t.startsWith(e),tu=gy("--"),x2=gy("var(--"),Kr=e=>x2(e)?y2.test(e.split("/*")[0].trim()):!1,y2=/var\\(--(?:[\\w-]+\\s*|[\\w-]+\\s*,(?:\\s*[^)(\\s]|\\s*\\((?:[^)(]|\\([^)(]*\\))*\\))+\\s*)\\)$/iu;var au=(e,t)=>t&&typeof e=="number"?t.transform(e):e;var Fe=(e,t,a)=>a>t?t:a<e?e:a;var Wt={test:e=>typeof e=="number",parse:parseFloat,transform:e=>e},pa={...Wt,transform:e=>Fe(0,1,e)},Di={...Wt,default:1};var Ei=e=>({test:t=>typeof t=="string"&&t.endsWith(e)&&t.split(" ").length===1,parse:parseFloat,transform:t=>`${t}${e}`}),Gt=Ei("deg"),Ke=Ei("%"),E=Ei("px"),xy=Ei("vh"),yy=Ei("vw"),Rc={...Ke,parse:e=>Ke.parse(e)/100,transform:e=>Ke.transform(e*100)};var vy={borderWidth:E,borderTopWidth:E,borderRightWidth:E,borderBottomWidth:E,borderLeftWidth:E,borderRadius:E,radius:E,borderTopLeftRadius:E,borderTopRightRadius:E,borderBottomRightRadius:E,borderBottomLeftRadius:E,width:E,maxWidth:E,height:E,maxHeight:E,top:E,right:E,bottom:E,left:E,padding:E,paddingTop:E,paddingRight:E,paddingBottom:E,paddingLeft:E,margin:E,marginTop:E,marginRight:E,marginBottom:E,marginLeft:E,backgroundPositionX:E,backgroundPositionY:E};var Ly={rotate:Gt,rotateX:Gt,rotateY:Gt,rotateZ:Gt,scale:Di,scaleX:Di,scaleY:Di,scaleZ:Di,skew:Gt,skewX:Gt,skewY:Gt,distance:E,translateX:E,translateY:E,translateZ:E,x:E,y:E,z:E,perspective:E,transformPerspective:E,opacity:pa,originX:Rc,originY:Rc,originZ:E};var jc={...Wt,transform:Math.round};var Xr={...vy,...Ly,zIndex:jc,size:E,fillOpacity:pa,strokeOpacity:pa,numOctaves:jc};var v2={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},L2=jt.length;function Cy(e,t,a){let o="",r=!0;for(let n=0;n<L2;n++){let i=jt[n],s=e[i];if(s===void 0)continue;let l=!0;if(typeof s=="number"?l=s===(i.startsWith("scale")?1:0):l=parseFloat(s)===0,!l||a){let d=au(s,Xr[i]);if(!l){r=!1;let f=v2[i]||i;o+=`${f}(${d}) `}a&&(t[i]=d)}}return o=o.trim(),a?o=a(t,r?"":o):r&&(o="none"),o}function Qr(e,t,a){let{style:o,vars:r,transformOrigin:n}=e,i=!1,s=!1;for(let l in t){let d=t[l];if(rt.has(l)){i=!0;continue}else if(tu(l)){r[l]=d;continue}else{let f=au(d,Xr[l]);l.startsWith("origin")?(s=!0,n[l]=f):o[l]=f}}if(t.transform||(i||a?o.transform=Cy(t,e.transform,a):o.transform&&(o.transform="none")),s){let{originX:l="50%",originY:d="50%",originZ:f=0}=n;o.transformOrigin=`${l} ${d} ${f}`}}var C2={offset:"stroke-dashoffset",array:"stroke-dasharray"},I2={offset:"strokeDashoffset",array:"strokeDasharray"};function Iy(e,t,a=1,o=0,r=!0){e.pathLength=1;let n=r?C2:I2;e[n.offset]=E.transform(-o);let i=E.transform(t),s=E.transform(a);e[n.array]=`${i} ${s}`}function Sy(e,t,a){return typeof e=="string"?e:E.transform(t+a*e)}function wy(e,t,a){let o=Sy(t,e.x,e.width),r=Sy(a,e.y,e.height);return`${o} ${r}`}function Zr(e,{attrX:t,attrY:a,attrScale:o,originX:r,originY:n,pathLength:i,pathSpacing:s=1,pathOffset:l=0,...d},f,c){if(Qr(e,d,c),f){e.style.viewBox&&(e.attrs.viewBox=e.style.viewBox);return}e.attrs=e.style,e.style={};let{attrs:p,style:y,dimensions:L}=e;p.transform&&(L&&(y.transform=p.transform),delete p.transform),L&&(r!==void 0||n!==void 0||y.transform)&&(y.transformOrigin=wy(L,r!==void 0?r:.5,n!==void 0?n:.5)),t!==void 0&&(p.x=t),a!==void 0&&(p.y=a),o!==void 0&&(p.scale=o),i!==void 0&&Iy(p,i,s,l,!1)}var Yr=()=>({style:{},transform:{},transformOrigin:{},vars:{}});var ou=()=>({...Yr(),attrs:{}});var Jr=e=>typeof e=="string"&&e.toLowerCase()==="svg";function ru(e,{style:t,vars:a},o,r){Object.assign(e.style,t,r&&r.getProjectionStyles(o));for(let n in a)e.style.setProperty(n,a[n])}var nu=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]);function iu(e,t,a,o){ru(e,t,void 0,o);for(let r in t.attrs)e.setAttribute(nu.has(r)?r:qr(r),t.attrs[r])}var en={};function ky(e){Object.assign(en,e)}function su(e,{layout:t,layoutId:a}){return rt.has(e)||e.startsWith("origin")||(t||a!==void 0)&&(!!en[e]||e==="opacity")}function tn(e,t,a){var o;let{style:r}=e,n={};for(let i in r)(Y(r[i])||t.style&&Y(t.style[i])||su(i,e)||((o=a?.getValue(i))===null||o===void 0?void 0:o.liveStyle)!==void 0)&&(n[i]=r[i]);return n}function lu(e,t,a){let o=tn(e,t,a);for(let r in e)if(Y(e[r])||Y(t[r])){let n=jt.indexOf(r)!==-1?"attr"+r.charAt(0).toUpperCase()+r.substring(1):r;o[n]=e[r]}return o}function S2(e,t){try{t.dimensions=typeof e.getBBox=="function"?e.getBBox():e.getBoundingClientRect()}catch{t.dimensions={x:0,y:0,width:0,height:0}}}var Py=["x","y","width","height","cx","cy","r"],My={useVisualState:eu({scrapeMotionValuesFromProps:lu,createRenderState:ou,onUpdate:({props:e,prevProps:t,current:a,renderState:o,latestValues:r})=>{if(!a)return;let n=!!e.drag;if(!n){for(let s in r)if(rt.has(s)){n=!0;break}}if(!n)return;let i=!t;if(t)for(let s=0;s<Py.length;s++){let l=Py[s];e[l]!==t[l]&&(i=!0)}i&&z.read(()=>{S2(a,o),z.render(()=>{Zr(o,r,Jr(a.tagName),e.transformTemplate),iu(a,o)})})}})};var Ty={useVisualState:eu({scrapeMotionValuesFromProps:tn,createRenderState:Yr})};var an=H(R(),1);var by=H(R(),1);function Wc(e,t,a){for(let o in t)!Y(t[o])&&!su(o,a)&&(e[o]=t[o])}function w2({transformTemplate:e},t){return(0,by.useMemo)(()=>{let a=Yr();return Qr(a,t,e),Object.assign({},a.vars,a.style)},[t])}function k2(e,t){let a=e.style||{},o={};return Wc(o,a,e),Object.assign(o,w2(e,t)),o}function Ay(e,t){let a={},o=k2(e,t);return e.drag&&e.dragListener!==!1&&(a.draggable=!1,o.userSelect=o.WebkitUserSelect=o.WebkitTouchCallout="none",o.touchAction=e.drag===!0?"none":`pan-${e.drag==="x"?"y":"x"}`),e.tabIndex===void 0&&(e.onTap||e.onTapStart||e.whileTap)&&(a.tabIndex=0),a.style=o,a}var Fy=H(R(),1);function Dy(e,t,a,o){let r=(0,Fy.useMemo)(()=>{let n=ou();return Zr(n,t,Jr(o),e.transformTemplate),{...n.attrs,style:{...n.style}}},[t]);if(e.style){let n={};Wc(n,e.style,e),r.style={...n,...r.style}}return r}function Ey(e=!1){return(a,o,r,{latestValues:n},i)=>{let l=(Wr(a)?Dy:Ay)(o,n,i,a),d=Jx(o,typeof a=="string",e),f=a!==an.Fragment?{...d,...l,ref:r}:{},{children:c}=o,p=(0,an.useMemo)(()=>Y(c)?c.get():c,[c]);return(0,an.createElement)(a,{...f,children:p})}}function By(e,t){return function(o,{forwardMotionProps:r}={forwardMotionProps:!1}){let i={...Wr(o)?My:Ty,preloadedFeatures:e,useRender:Ey(r),createVisualElement:t,Component:o};return fy(i)}}function Gc(e,t){if(!Array.isArray(t))return!1;let a=t.length;if(a!==e.length)return!1;for(let o=0;o<a;o++)if(t[o]!==e[o])return!1;return!0}function Za(e,t,a){let o=e.getProps();return Gr(o,t,a!==void 0?a:o.custom,e)}var $c=Uo(()=>window.ScrollTimeline!==void 0);var Bi=class{constructor(t){this.stop=()=>this.runAll("stop"),this.animations=t.filter(Boolean)}get finished(){return Promise.all(this.animations.map(t=>"finished"in t?t.finished:t))}getAll(t){return this.animations[0][t]}setAll(t,a){for(let o=0;o<this.animations.length;o++)this.animations[o][t]=a}attachTimeline(t,a){let o=this.animations.map(r=>{if($c()&&r.attachTimeline)return r.attachTimeline(t);if(typeof a=="function")return a(r)});return()=>{o.forEach((r,n)=>{r&&r(),this.animations[n].stop()})}}get time(){return this.getAll("time")}set time(t){this.setAll("time",t)}get speed(){return this.getAll("speed")}set speed(t){this.setAll("speed",t)}get startTime(){return this.getAll("startTime")}get duration(){let t=0;for(let a=0;a<this.animations.length;a++)t=Math.max(t,this.animations[a].duration);return t}runAll(t){this.animations.forEach(a=>a[t]())}flatten(){this.runAll("flatten")}play(){this.runAll("play")}pause(){this.runAll("pause")}cancel(){this.runAll("cancel")}complete(){this.runAll("complete")}};var Ni=class extends Bi{then(t,a){return Promise.all(this.animations).then(t).catch(a)}};function Ya(e,t){return e?e[t]||e.default||e:void 0}function on(e){let t=0,a=50,o=e.next(t);for(;!o.done&&t<2e4;)t+=a,o=e.next(t);return t>=2e4?1/0:t}function Ja(e){return typeof e=="function"}function Oi(e,t){e.timeline=t,e.onfinish=null}var rn=e=>Array.isArray(e)&&typeof e[0]=="number";var Xc={linearEasing:void 0};function Ny(e,t){let a=Uo(e);return()=>{var o;return(o=Xc[t])!==null&&o!==void 0?o:a()}}var eo=Ny(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing");var Vi=(e,t,a=10)=>{let o="",r=Math.max(Math.round(t/a),2);for(let n=0;n<r;n++)o+=e(mt(0,r-1,n))+", ";return`linear(${o.substring(0,o.length-2)})`};function du(e){return!!(typeof e=="function"&&eo()||!e||typeof e=="string"&&(e in uu||eo())||rn(e)||Array.isArray(e)&&e.every(du))}var nn=([e,t,a,o])=>`cubic-bezier(${e}, ${t}, ${a}, ${o})`,uu={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:nn([0,.65,.55,1]),circOut:nn([.55,0,1,.45]),backIn:nn([.31,.01,.66,-.59]),backOut:nn([.33,1.53,.69,.99])};function sn(e,t){if(e)return typeof e=="function"&&eo()?Vi(e,t):rn(e)?nn(e):Array.isArray(e)?e.map(a=>sn(a,t)||uu.easeOut):uu[e]}var gt={x:!1,y:!1};function ln(){return gt.x||gt.y}function Qc(e,t,a){var o;if(e instanceof Element)return[e];if(typeof e=="string"){let r=document;t&&(r=t.current);let n=(o=a?.[e])!==null&&o!==void 0?o:r.querySelectorAll(e);return n?Array.from(n):[]}return Array.from(e)}function fu(e,t){let a=Qc(e),o=new AbortController,r={passive:!0,...t,signal:o.signal};return[a,r,()=>o.abort()]}function Oy(e){return t=>{t.pointerType==="touch"||ln()||e(t)}}function Zc(e,t,a={}){let[o,r,n]=fu(e,a),i=Oy(s=>{let{target:l}=s,d=t(s);if(typeof d!="function"||!l)return;let f=Oy(c=>{d(c),l.removeEventListener("pointerleave",f)});l.addEventListener("pointerleave",f,r)});return o.forEach(s=>{s.addEventListener("pointerenter",i,r)}),n}var cu=(e,t)=>t?e===t?!0:cu(e,t.parentElement):!1;var _o=e=>e.pointerType==="mouse"?typeof e.button!="number"||e.button<=0:e.isPrimary!==!1;var P2=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function Vy(e){return P2.has(e.tagName)||e.tabIndex!==-1}var zo=new WeakSet;function Uy(e){return t=>{t.key==="Enter"&&e(t)}}function Yc(e,t){e.dispatchEvent(new PointerEvent("pointer"+t,{isPrimary:!0,bubbles:!0}))}var Hy=(e,t)=>{let a=e.currentTarget;if(!a)return;let o=Uy(()=>{if(zo.has(a))return;Yc(a,"down");let r=Uy(()=>{Yc(a,"up")}),n=()=>Yc(a,"cancel");a.addEventListener("keyup",r,t),a.addEventListener("blur",n,t)});a.addEventListener("keydown",o,t),a.addEventListener("blur",()=>a.removeEventListener("keydown",o),t)};function _y(e){return _o(e)&&!ln()}function Jc(e,t,a={}){let[o,r,n]=fu(e,a),i=s=>{let l=s.currentTarget;if(!_y(s)||zo.has(l))return;zo.add(l);let d=t(s),f=(y,L)=>{window.removeEventListener("pointerup",c),window.removeEventListener("pointercancel",p),!(!_y(y)||!zo.has(l))&&(zo.delete(l),typeof d=="function"&&d(y,{success:L}))},c=y=>{f(y,a.useGlobalTarget||cu(l,y.target))},p=y=>{f(y,!1)};window.addEventListener("pointerup",c,r),window.addEventListener("pointercancel",p,r)};return o.forEach(s=>{!Vy(s)&&s.getAttribute("tabindex")===null&&(s.tabIndex=0),(a.useGlobalTarget?window:s).addEventListener("pointerdown",i,r),s.addEventListener("focus",d=>Hy(d,r),r)}),n}function ep(e){return e==="x"||e==="y"?gt[e]?null:(gt[e]=!0,()=>{gt[e]=!1}):gt.x||gt.y?null:(gt.x=gt.y=!0,()=>{gt.x=gt.y=!1})}var pu=new Set(["width","height","top","left","right","bottom",...jt]);var mu;function T2(){mu=void 0}var _e={now:()=>(mu===void 0&&_e.set(ce.isProcessing||zr.useManualTiming?ce.timestamp:performance.now()),mu),set:e=>{mu=e,queueMicrotask(T2)}};function un(e,t){e.indexOf(t)===-1&&e.push(t)}function dn(e,t){let a=e.indexOf(t);a>-1&&e.splice(a,1)}var to=class{constructor(){this.subscriptions=[]}add(t){return un(this.subscriptions,t),()=>dn(this.subscriptions,t)}notify(t,a,o){let r=this.subscriptions.length;if(r)if(r===1)this.subscriptions[0](t,a,o);else for(let n=0;n<r;n++){let i=this.subscriptions[n];i&&i(t,a,o)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}};function hu(e,t){return t?e*(1e3/t):0}var qy=30,b2=e=>!isNaN(parseFloat(e)),Ry={current:void 0},tp=class{constructor(t,a={}){this.version="11.18.2",this.canTrackVelocity=null,this.events={},this.updateAndNotify=(o,r=!0)=>{let n=_e.now();this.updatedAt!==n&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(o),this.current!==this.prev&&this.events.change&&this.events.change.notify(this.current),r&&this.events.renderRequest&&this.events.renderRequest.notify(this.current)},this.hasAnimated=!1,this.setCurrent(t),this.owner=a.owner}setCurrent(t){this.current=t,this.updatedAt=_e.now(),this.canTrackVelocity===null&&t!==void 0&&(this.canTrackVelocity=b2(this.current))}setPrevFrameValue(t=this.current){this.prevFrameValue=t,this.prevUpdatedAt=this.updatedAt}onChange(t){return this.on("change",t)}on(t,a){this.events[t]||(this.events[t]=new to);let o=this.events[t].add(a);return t==="change"?()=>{o(),z.read(()=>{this.events.change.getSize()||this.stop()})}:o}clearListeners(){for(let t in this.events)this.events[t].clear()}attach(t,a){this.passiveEffect=t,this.stopPassiveEffect=a}set(t,a=!0){!a||!this.passiveEffect?this.updateAndNotify(t,a):this.passiveEffect(t,this.updateAndNotify)}setWithVelocity(t,a,o){this.set(a),this.prev=void 0,this.prevFrameValue=t,this.prevUpdatedAt=this.updatedAt-o}jump(t,a=!0){this.updateAndNotify(t),this.prev=t,this.prevUpdatedAt=this.prevFrameValue=void 0,a&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}get(){return Ry.current&&Ry.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){let t=_e.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||t-this.updatedAt>qy)return 0;let a=Math.min(this.updatedAt-this.prevUpdatedAt,qy);return hu(parseFloat(this.current)-parseFloat(this.prevFrameValue),a)}start(t){return this.stop(),new Promise(a=>{this.hasAnimated=!0,this.animation=t(a),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}};function ma(e,t){return new tp(e,t)}function A2(e,t,a){e.hasValue(t)?e.getValue(t).set(a):e.addValue(t,ma(a))}function jy(e,t){let a=Za(e,t),{transitionEnd:o={},transition:r={},...n}=a||{};n={...n,...o};for(let i in n){let s=hy(n[i]);A2(e,i,s)}}function Wy(e){return!!(Y(e)&&e.add)}function Ui(e,t){let a=e.getValue("willChange");if(Wy(a))return a.add(t)}function gu(e){return e.props[Zl]}var xu={current:!1};var Gy=(e,t,a)=>(((1-3*a+3*t)*e+(3*a-6*t))*e+3*t)*e,F2=1e-7,D2=12;function E2(e,t,a,o,r){let n,i,s=0;do i=t+(a-t)/2,n=Gy(i,o,r)-e,n>0?a=i:t=i;while(Math.abs(n)>F2&&++s<D2);return i}function ao(e,t,a,o){if(e===t&&a===o)return X;let r=n=>E2(n,0,1,e,a);return n=>n===0||n===1?n:Gy(r(n),t,o)}var yu=e=>t=>t<=.5?e(2*t)/2:(2-e(2*(1-t)))/2;var vu=e=>t=>1-e(1-t);var ap=ao(.33,1.53,.69,.99),Hi=vu(ap),Lu=yu(Hi);var Cu=e=>(e*=2)<1?.5*Hi(e):.5*(2-Math.pow(2,-10*(e-1)));var Iu=e=>1-Math.sin(Math.acos(e)),Su=vu(Iu),wu=yu(Iu);var ku=e=>/^0[^.\\s]+$/u.test(e);function $y(e){return typeof e=="number"?e===0:e!==null?e==="none"||e==="0"||ku(e):!0}var oo=e=>Math.round(e*1e5)/1e5;var fn=/-?(?:\\d+(?:\\.\\d+)?|\\.\\d+)/gu;function Ky(e){return e==null}var Xy=/^(?:#[\\da-f]{3,8}|(?:rgb|hsl)a?\\((?:-?[\\d.]+%?[,\\s]+){2}-?[\\d.]+%?\\s*(?:[,/]\\s*)?(?:\\b\\d+(?:\\.\\d+)?|\\.\\d+)?%?\\))$/iu;var cn=(e,t)=>a=>!!(typeof a=="string"&&Xy.test(a)&&a.startsWith(e)||t&&!Ky(a)&&Object.prototype.hasOwnProperty.call(a,t)),Pu=(e,t,a)=>o=>{if(typeof o!="string")return o;let[r,n,i,s]=o.match(fn);return{[e]:parseFloat(r),[t]:parseFloat(n),[a]:parseFloat(i),alpha:s!==void 0?parseFloat(s):1}};var B2=e=>Fe(0,255,e),op={...Wt,transform:e=>Math.round(B2(e))},$t={test:cn("rgb","red"),parse:Pu("red","green","blue"),transform:({red:e,green:t,blue:a,alpha:o=1})=>"rgba("+op.transform(e)+", "+op.transform(t)+", "+op.transform(a)+", "+oo(pa.transform(o))+")"};function N2(e){let t="",a="",o="",r="";return e.length>5?(t=e.substring(1,3),a=e.substring(3,5),o=e.substring(5,7),r=e.substring(7,9)):(t=e.substring(1,2),a=e.substring(2,3),o=e.substring(3,4),r=e.substring(4,5),t+=t,a+=a,o+=o,r+=r),{red:parseInt(t,16),green:parseInt(a,16),blue:parseInt(o,16),alpha:r?parseInt(r,16)/255:1}}var _i={test:cn("#"),parse:N2,transform:$t.transform};var ro={test:cn("hsl","hue"),parse:Pu("hue","saturation","lightness"),transform:({hue:e,saturation:t,lightness:a,alpha:o=1})=>"hsla("+Math.round(e)+", "+Ke.transform(oo(t))+", "+Ke.transform(oo(a))+", "+oo(pa.transform(o))+")"};var ge={test:e=>$t.test(e)||_i.test(e)||ro.test(e),parse:e=>$t.test(e)?$t.parse(e):ro.test(e)?ro.parse(e):_i.parse(e),transform:e=>typeof e=="string"?e:e.hasOwnProperty("red")?$t.transform(e):ro.transform(e)};var Qy=/(?:#[\\da-f]{3,8}|(?:rgb|hsl)a?\\((?:-?[\\d.]+%?[,\\s]+){2}-?[\\d.]+%?\\s*(?:[,/]\\s*)?(?:\\b\\d+(?:\\.\\d+)?|\\.\\d+)?%?\\))/giu;function O2(e){var t,a;return isNaN(e)&&typeof e=="string"&&(((t=e.match(fn))===null||t===void 0?void 0:t.length)||0)+(((a=e.match(Qy))===null||a===void 0?void 0:a.length)||0)>0}var Yy="number",Jy="color",V2="var",U2="var(",Zy="${}",H2=/var\\s*\\(\\s*--(?:[\\w-]+\\s*|[\\w-]+\\s*,(?:\\s*[^)(\\s]|\\s*\\((?:[^)(]|\\([^)(]*\\))*\\))+\\s*)\\)|#[\\da-f]{3,8}|(?:rgb|hsl)a?\\((?:-?[\\d.]+%?[,\\s]+){2}-?[\\d.]+%?\\s*(?:[,/]\\s*)?(?:\\b\\d+(?:\\.\\d+)?|\\.\\d+)?%?\\)|-?(?:\\d+(?:\\.\\d+)?|\\.\\d+)/giu;function qo(e){let t=e.toString(),a=[],o={color:[],number:[],var:[]},r=[],n=0,s=t.replace(H2,l=>(ge.test(l)?(o.color.push(n),r.push(Jy),a.push(ge.parse(l))):l.startsWith(U2)?(o.var.push(n),r.push(V2),a.push(l)):(o.number.push(n),r.push(Yy),a.push(parseFloat(l))),++n,Zy)).split(Zy);return{values:a,split:s,indexes:o,types:r}}function e0(e){return qo(e).values}function t0(e){let{split:t,types:a}=qo(e),o=t.length;return r=>{let n="";for(let i=0;i<o;i++)if(n+=t[i],r[i]!==void 0){let s=a[i];s===Yy?n+=oo(r[i]):s===Jy?n+=ge.transform(r[i]):n+=r[i]}return n}}var _2=e=>typeof e=="number"?0:e;function z2(e){let t=e0(e);return t0(e)(t.map(_2))}var Xe={test:O2,parse:e0,createTransformer:t0,getAnimatableNone:z2};var q2=new Set(["brightness","contrast","saturate","opacity"]);function R2(e){let[t,a]=e.slice(0,-1).split("(");if(t==="drop-shadow")return e;let[o]=a.match(fn)||[];if(!o)return e;let r=a.replace(o,""),n=q2.has(t)?1:0;return o!==a&&(n*=100),t+"("+n+r+")"}var j2=/\\b([a-z-]*)\\(.*?\\)/gu,zi={...Xe,getAnimatableNone:e=>{let t=e.match(j2);return t?t.map(R2).join(" "):e}};var W2={...Xr,color:ge,backgroundColor:ge,outlineColor:ge,fill:ge,stroke:ge,borderColor:ge,borderTopColor:ge,borderRightColor:ge,borderBottomColor:ge,borderLeftColor:ge,filter:zi,WebkitFilter:zi},pn=e=>W2[e];function Mu(e,t){let a=pn(e);return a!==zi&&(a=Xe),a.getAnimatableNone?a.getAnimatableNone(t):void 0}var G2=new Set(["auto","none","0"]);function a0(e,t,a){let o=0,r;for(;o<e.length&&!r;){let n=e[o];typeof n=="string"&&!G2.has(n)&&qo(n).values.length&&(r=e[o]),o++}if(r&&a)for(let n of t)e[n]=Mu(a,r)}var rp=e=>e===Wt||e===E,o0=(e,t)=>parseFloat(e.split(", ")[t]),r0=(e,t)=>(a,{transform:o})=>{if(o==="none"||!o)return 0;let r=o.match(/^matrix3d\\((.+)\\)$/u);if(r)return o0(r[1],t);{let n=o.match(/^matrix\\((.+)\\)$/u);return n?o0(n[1],e):0}},$2=new Set(["x","y","z"]),K2=jt.filter(e=>!$2.has(e));function n0(e){let t=[];return K2.forEach(a=>{let o=e.getValue(a);o!==void 0&&(t.push([a,o.get()]),o.set(a.startsWith("scale")?1:0))}),t}var Ro={width:({x:e},{paddingLeft:t="0",paddingRight:a="0"})=>e.max-e.min-parseFloat(t)-parseFloat(a),height:({y:e},{paddingTop:t="0",paddingBottom:a="0"})=>e.max-e.min-parseFloat(t)-parseFloat(a),top:(e,{top:t})=>parseFloat(t),left:(e,{left:t})=>parseFloat(t),bottom:({y:e},{top:t})=>parseFloat(t)+(e.max-e.min),right:({x:e},{left:t})=>parseFloat(t)+(e.max-e.min),x:r0(4,13),y:r0(5,14)};Ro.translateX=Ro.x;Ro.translateY=Ro.y;var jo=new Set,np=!1,ip=!1;function i0(){if(ip){let e=Array.from(jo).filter(o=>o.needsMeasurement),t=new Set(e.map(o=>o.element)),a=new Map;t.forEach(o=>{let r=n0(o);r.length&&(a.set(o,r),o.render())}),e.forEach(o=>o.measureInitialState()),t.forEach(o=>{o.render();let r=a.get(o);r&&r.forEach(([n,i])=>{var s;(s=o.getValue(n))===null||s===void 0||s.set(i)})}),e.forEach(o=>o.measureEndState()),e.forEach(o=>{o.suspendedScrollY!==void 0&&window.scrollTo(0,o.suspendedScrollY)})}ip=!1,np=!1,jo.forEach(e=>e.complete()),jo.clear()}function s0(){jo.forEach(e=>{e.readKeyframes(),e.needsMeasurement&&(ip=!0)})}function l0(){s0(),i0()}var no=class{constructor(t,a,o,r,n,i=!1){this.isComplete=!1,this.isAsync=!1,this.needsMeasurement=!1,this.isScheduled=!1,this.unresolvedKeyframes=[...t],this.onComplete=a,this.name=o,this.motionValue=r,this.element=n,this.isAsync=i}scheduleResolve(){this.isScheduled=!0,this.isAsync?(jo.add(this),np||(np=!0,z.read(s0),z.resolveKeyframes(i0))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:t,name:a,element:o,motionValue:r}=this;for(let n=0;n<t.length;n++)if(t[n]===null)if(n===0){let i=r?.get(),s=t[t.length-1];if(i!==void 0)t[0]=i;else if(o&&a){let l=o.readValue(a,s);l!=null&&(t[0]=l)}t[0]===void 0&&(t[0]=s),r&&i===void 0&&r.set(t[0])}else t[n]=t[n-1]}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(){this.isComplete=!0,this.onComplete(this.unresolvedKeyframes,this.finalKeyframe),jo.delete(this)}cancel(){this.isComplete||(this.isScheduled=!1,jo.delete(this))}resume(){this.isComplete||this.scheduleResolve()}};var Tu=e=>/^-?(?:\\d+(?:\\.\\d+)?|\\.\\d+)$/u.test(e);var X2=/^var\\(--(?:([\\w-]+)|([\\w-]+), ?([a-zA-Z\\d ()%#.,-]+))\\)/u;function Q2(e){let t=X2.exec(e);if(!t)return[,];let[,a,o,r]=t;return[`--${a??o}`,r]}var Z2=4;function sp(e,t,a=1){Bt(a<=Z2,`Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`);let[o,r]=Q2(e);if(!o)return;let n=window.getComputedStyle(t).getPropertyValue(o);if(n){let i=n.trim();return Tu(i)?parseFloat(i):i}return Kr(r)?sp(r,t,a+1):r}var bu=e=>t=>t.test(e);var u0={test:e=>e==="auto",parse:e=>e};var lp=[Wt,E,Ke,Gt,yy,xy,u0],up=e=>lp.find(bu(e));var mn=class extends no{constructor(t,a,o,r,n){super(t,a,o,r,n,!0)}readKeyframes(){let{unresolvedKeyframes:t,element:a,name:o}=this;if(!a||!a.current)return;super.readKeyframes();for(let l=0;l<t.length;l++){let d=t[l];if(typeof d=="string"&&(d=d.trim(),Kr(d))){let f=sp(d,a.current);f!==void 0&&(t[l]=f),l===t.length-1&&(this.finalKeyframe=d)}}if(this.resolveNoneKeyframes(),!pu.has(o)||t.length!==2)return;let[r,n]=t,i=up(r),s=up(n);if(i!==s)if(rp(i)&&rp(s))for(let l=0;l<t.length;l++){let d=t[l];typeof d=="string"&&(t[l]=parseFloat(d))}else this.needsMeasurement=!0}resolveNoneKeyframes(){let{unresolvedKeyframes:t,name:a}=this,o=[];for(let r=0;r<t.length;r++)$y(t[r])&&o.push(r);o.length&&a0(t,o,a)}measureInitialState(){let{element:t,unresolvedKeyframes:a,name:o}=this;if(!t||!t.current)return;o==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=Ro[o](t.measureViewportBox(),window.getComputedStyle(t.current)),a[0]=this.measuredOrigin;let r=a[a.length-1];r!==void 0&&t.getValue(o,r).jump(r,!1)}measureEndState(){var t;let{element:a,name:o,unresolvedKeyframes:r}=this;if(!a||!a.current)return;let n=a.getValue(o);n&&n.jump(this.measuredOrigin,!1);let i=r.length-1,s=r[i];r[i]=Ro[o](a.measureViewportBox(),window.getComputedStyle(a.current)),s!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=s),!((t=this.removedTransforms)===null||t===void 0)&&t.length&&this.removedTransforms.forEach(([l,d])=>{a.getValue(l).set(d)}),this.resolveNoneKeyframes()}};var dp=(e,t)=>t==="zIndex"?!1:!!(typeof e=="number"||Array.isArray(e)||typeof e=="string"&&(Xe.test(e)||e==="0")&&!e.startsWith("url("));function Y2(e){let t=e[0];if(e.length===1)return!0;for(let a=0;a<e.length;a++)if(e[a]!==t)return!0}function d0(e,t,a,o){let r=e[0];if(r===null)return!1;if(t==="display"||t==="visibility")return!0;let n=e[e.length-1],i=dp(r,t),s=dp(n,t);return ua(i===s,`You are trying to animate ${t} from "${r}" to "${n}". ${r} is not an animatable value - to enable this animation set ${r} to a value animatable to ${n} via the \\`style\\` property.`),!i||!s?!1:Y2(e)||(a==="spring"||Ja(a))&&o}var J2=e=>e!==null;function io(e,{repeat:t,repeatType:a="loop"},o){let r=e.filter(J2),n=t&&a!=="loop"&&t%2===1?0:r.length-1;return!n||o===void 0?r[n]:o}var eI=40,hn=class{constructor({autoplay:t=!0,delay:a=0,type:o="keyframes",repeat:r=0,repeatDelay:n=0,repeatType:i="loop",...s}){this.isStopped=!1,this.hasAttemptedResolve=!1,this.createdAt=_e.now(),this.options={autoplay:t,delay:a,type:o,repeat:r,repeatDelay:n,repeatType:i,...s},this.updateFinishedPromise()}calcStartTime(){return this.resolvedAt?this.resolvedAt-this.createdAt>eI?this.resolvedAt:this.createdAt:this.createdAt}get resolved(){return!this._resolved&&!this.hasAttemptedResolve&&l0(),this._resolved}onKeyframesResolved(t,a){this.resolvedAt=_e.now(),this.hasAttemptedResolve=!0;let{name:o,type:r,velocity:n,delay:i,onComplete:s,onUpdate:l,isGenerator:d}=this.options;if(!d&&!d0(t,o,r,n))if(xu.current||!i){l&&l(io(t,this.options,a)),s&&s(),this.resolveFinishedPromise();return}else this.options.duration=0;let f=this.initPlayback(t,a);f!==!1&&(this._resolved={keyframes:t,finalKeyframe:a,...f},this.onPostResolved())}onPostResolved(){}then(t,a){return this.currentFinishedPromise.then(t,a)}flatten(){this.options.type="keyframes",this.options.ease="linear"}updateFinishedPromise(){this.currentFinishedPromise=new Promise(t=>{this.resolveFinishedPromise=t})}};var W=(e,t,a)=>e+(t-e)*a;function fp(e,t,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?e+(t-e)*6*a:a<1/2?t:a<2/3?e+(t-e)*(2/3-a)*6:e}function f0({hue:e,saturation:t,lightness:a,alpha:o}){e/=360,t/=100,a/=100;let r=0,n=0,i=0;if(!t)r=n=i=a;else{let s=a<.5?a*(1+t):a+t-a*t,l=2*a-s;r=fp(l,s,e+1/3),n=fp(l,s,e),i=fp(l,s,e-1/3)}return{red:Math.round(r*255),green:Math.round(n*255),blue:Math.round(i*255),alpha:o}}function gn(e,t){return a=>a>0?t:e}var cp=(e,t,a)=>{let o=e*e,r=a*(t*t-o)+o;return r<0?0:Math.sqrt(r)},tI=[_i,$t,ro],aI=e=>tI.find(t=>t.test(e));function c0(e){let t=aI(e);if(ua(!!t,`\'${e}\' is not an animatable color. Use the equivalent color code instead.`),!t)return!1;let a=t.parse(e);return t===ro&&(a=f0(a)),a}var pp=(e,t)=>{let a=c0(e),o=c0(t);if(!a||!o)return gn(e,t);let r={...a};return n=>(r.red=cp(a.red,o.red,n),r.green=cp(a.green,o.green,n),r.blue=cp(a.blue,o.blue,n),r.alpha=W(a.alpha,o.alpha,n),$t.transform(r))};var oI=(e,t)=>a=>t(e(a)),Kt=(...e)=>e.reduce(oI);var Au=new Set(["none","hidden"]);function p0(e,t){return Au.has(e)?a=>a<=0?e:t:a=>a>=1?t:e}function rI(e,t){return a=>W(e,t,a)}function Fu(e){return typeof e=="number"?rI:typeof e=="string"?Kr(e)?gn:ge.test(e)?pp:sI:Array.isArray(e)?m0:typeof e=="object"?ge.test(e)?pp:nI:gn}function m0(e,t){let a=[...e],o=a.length,r=e.map((n,i)=>Fu(n)(n,t[i]));return n=>{for(let i=0;i<o;i++)a[i]=r[i](n);return a}}function nI(e,t){let a={...e,...t},o={};for(let r in a)e[r]!==void 0&&t[r]!==void 0&&(o[r]=Fu(e[r])(e[r],t[r]));return r=>{for(let n in o)a[n]=o[n](r);return a}}function iI(e,t){var a;let o=[],r={color:0,var:0,number:0};for(let n=0;n<t.values.length;n++){let i=t.types[n],s=e.indexes[i][r[i]],l=(a=e.values[s])!==null&&a!==void 0?a:0;o[n]=l,r[i]++}return o}var sI=(e,t)=>{let a=Xe.createTransformer(t),o=qo(e),r=qo(t);return o.indexes.var.length===r.indexes.var.length&&o.indexes.color.length===r.indexes.color.length&&o.indexes.number.length>=r.indexes.number.length?Au.has(e)&&!r.values.length||Au.has(t)&&!o.values.length?p0(e,t):Kt(m0(iI(o,r),r.values),a):(ua(!0,`Complex values \'${e}\' and \'${t}\' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`),gn(e,t))};function Du(e,t,a){return typeof e=="number"&&typeof t=="number"&&typeof a=="number"?W(e,t,a):Fu(e)(e,t)}var lI=5;function Eu(e,t,a){let o=Math.max(t-lI,0);return hu(a-e(o),t-o)}var te={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};var mp=.001;function h0({duration:e=te.duration,bounce:t=te.bounce,velocity:a=te.velocity,mass:o=te.mass}){let r,n;ua(e<=fe(te.maxDuration),"Spring duration must be 10 seconds or less");let i=1-t;i=Fe(te.minDamping,te.maxDamping,i),e=Fe(te.minDuration,te.maxDuration,Ae(e)),i<1?(r=d=>{let f=d*i,c=f*e,p=f-a,y=Bu(d,i),L=Math.exp(-c);return mp-p/y*L},n=d=>{let c=d*i*e,p=c*a+a,y=Math.pow(i,2)*Math.pow(d,2)*e,L=Math.exp(-c),v=Bu(Math.pow(d,2),i);return(-r(d)+mp>0?-1:1)*((p-y)*L)/v}):(r=d=>{let f=Math.exp(-d*e),c=(d-a)*e+1;return-mp+f*c},n=d=>{let f=Math.exp(-d*e),c=(a-d)*(e*e);return f*c});let s=5/e,l=dI(r,n,s);if(e=fe(e),isNaN(l))return{stiffness:te.stiffness,damping:te.damping,duration:e};{let d=Math.pow(l,2)*o;return{stiffness:d,damping:i*2*Math.sqrt(o*d),duration:e}}}var uI=12;function dI(e,t,a){let o=a;for(let r=1;r<uI;r++)o=o-e(o)/t(o);return o}function Bu(e,t){return e*Math.sqrt(1-t*t)}var fI=["duration","bounce"],cI=["stiffness","damping","mass"];function g0(e,t){return t.some(a=>e[a]!==void 0)}function pI(e){let t={velocity:te.velocity,stiffness:te.stiffness,damping:te.damping,mass:te.mass,isResolvedFromDuration:!1,...e};if(!g0(e,cI)&&g0(e,fI))if(e.visualDuration){let a=e.visualDuration,o=2*Math.PI/(a*1.2),r=o*o,n=2*Fe(.05,1,1-(e.bounce||0))*Math.sqrt(r);t={...t,mass:te.mass,stiffness:r,damping:n}}else{let a=h0(e);t={...t,...a,mass:te.mass},t.isResolvedFromDuration=!0}return t}function Nu(e=te.visualDuration,t=te.bounce){let a=typeof e!="object"?{visualDuration:e,keyframes:[0,1],bounce:t}:e,{restSpeed:o,restDelta:r}=a,n=a.keyframes[0],i=a.keyframes[a.keyframes.length-1],s={done:!1,value:n},{stiffness:l,damping:d,mass:f,duration:c,velocity:p,isResolvedFromDuration:y}=pI({...a,velocity:-Ae(a.velocity||0)}),L=p||0,v=d/(2*Math.sqrt(l*f)),P=i-n,m=Ae(Math.sqrt(l/f)),h=Math.abs(P)<5;o||(o=h?te.restSpeed.granular:te.restSpeed.default),r||(r=h?te.restDelta.granular:te.restDelta.default);let g;if(v<1){let I=Bu(m,v);g=S=>{let k=Math.exp(-v*m*S);return i-k*((L+v*m*P)/I*Math.sin(I*S)+P*Math.cos(I*S))}}else if(v===1)g=I=>i-Math.exp(-m*I)*(P+(L+m*P)*I);else{let I=m*Math.sqrt(v*v-1);g=S=>{let k=Math.exp(-v*m*S),M=Math.min(I*S,300);return i-k*((L+v*m*P)*Math.sinh(M)+I*P*Math.cosh(M))/I}}let C={calculatedDuration:y&&c||null,next:I=>{let S=g(I);if(y)s.done=I>=c;else{let k=0;v<1&&(k=I===0?fe(L):Eu(g,I,S));let M=Math.abs(k)<=o,V=Math.abs(i-S)<=r;s.done=M&&V}return s.value=s.done?i:S,s},toString:()=>{let I=Math.min(on(C),2e4),S=Vi(k=>C.next(I*k).value,I,30);return I+"ms "+S}};return C}function hp({keyframes:e,velocity:t=0,power:a=.8,timeConstant:o=325,bounceDamping:r=10,bounceStiffness:n=500,modifyTarget:i,min:s,max:l,restDelta:d=.5,restSpeed:f}){let c=e[0],p={done:!1,value:c},y=M=>s!==void 0&&M<s||l!==void 0&&M>l,L=M=>s===void 0?l:l===void 0||Math.abs(s-M)<Math.abs(l-M)?s:l,v=a*t,P=c+v,m=i===void 0?P:i(P);m!==P&&(v=m-c);let h=M=>-v*Math.exp(-M/o),g=M=>m+h(M),C=M=>{let V=h(M),B=g(M);p.done=Math.abs(V)<=d,p.value=p.done?m:B},I,S,k=M=>{y(p.value)&&(I=M,S=Nu({keyframes:[p.value,L(p.value)],velocity:Eu(g,M,p.value),damping:r,stiffness:n,restDelta:d,restSpeed:f}))};return k(0),{calculatedDuration:null,next:M=>{let V=!1;return!S&&I===void 0&&(V=!0,C(M),k(M)),I!==void 0&&M>=I?S.next(M-I):(!V&&C(M),p)}}}var x0=ao(.42,0,1,1),y0=ao(0,0,.58,1),Ou=ao(.42,0,.58,1);var v0=e=>Array.isArray(e)&&typeof e[0]!="number";var L0={linear:X,easeIn:x0,easeInOut:Ou,easeOut:y0,circIn:Iu,circInOut:wu,circOut:Su,backIn:Hi,backInOut:Lu,backOut:ap,anticipate:Cu},gp=e=>{if(rn(e)){Bt(e.length===4,"Cubic bezier arrays must contain four numerical values.");let[t,a,o,r]=e;return ao(t,a,o,r)}else if(typeof e=="string")return Bt(L0[e]!==void 0,`Invalid easing type \'${e}\'`),L0[e];return e};function mI(e,t,a){let o=[],r=a||Du,n=e.length-1;for(let i=0;i<n;i++){let s=r(e[i],e[i+1]);if(t){let l=Array.isArray(t)?t[i]||X:t;s=Kt(l,s)}o.push(s)}return o}function C0(e,t,{clamp:a=!0,ease:o,mixer:r}={}){let n=e.length;if(Bt(n===t.length,"Both input and output ranges must be the same length"),n===1)return()=>t[0];if(n===2&&t[0]===t[1])return()=>t[1];let i=e[0]===e[1];e[0]>e[n-1]&&(e=[...e].reverse(),t=[...t].reverse());let s=mI(t,o,r),l=s.length,d=f=>{if(i&&f<e[0])return t[0];let c=0;if(l>1)for(;c<e.length-2&&!(f<e[c+1]);c++);let p=mt(e[c],e[c+1],f);return s[c](p)};return a?f=>d(Fe(e[0],e[n-1],f)):d}function I0(e,t){let a=e[e.length-1];for(let o=1;o<=t;o++){let r=mt(0,t,o);e.push(W(a,1,r))}}function S0(e){let t=[0];return I0(t,e.length-1),t}function w0(e,t){return e.map(a=>a*t)}function hI(e,t){return e.map(()=>t||Ou).splice(0,e.length-1)}function qi({duration:e=300,keyframes:t,times:a,ease:o="easeInOut"}){let r=v0(o)?o.map(gp):gp(o),n={done:!1,value:t[0]},i=w0(a&&a.length===t.length?a:S0(t),e),s=C0(i,t,{ease:Array.isArray(r)?r:hI(t,r)});return{calculatedDuration:e,next:l=>(n.value=s(l),n.done=l>=e,n)}}var k0=e=>{let t=({timestamp:a})=>e(a);return{start:()=>z.update(t,!0),stop:()=>ht(t),now:()=>ce.isProcessing?ce.timestamp:_e.now()}};var gI={decay:hp,inertia:hp,tween:qi,keyframes:qi,spring:Nu},xI=e=>e/100,Wo=class extends hn{constructor(t){super(t),this.holdTime=null,this.cancelTime=null,this.currentTime=0,this.playbackSpeed=1,this.pendingPlayState="running",this.startTime=null,this.state="idle",this.stop=()=>{if(this.resolver.cancel(),this.isStopped=!0,this.state==="idle")return;this.teardown();let{onStop:l}=this.options;l&&l()};let{name:a,motionValue:o,element:r,keyframes:n}=this.options,i=r?.KeyframeResolver||no,s=(l,d)=>this.onKeyframesResolved(l,d);this.resolver=new i(n,s,a,o,r),this.resolver.scheduleResolve()}flatten(){super.flatten(),this._resolved&&Object.assign(this._resolved,this.initPlayback(this._resolved.keyframes))}initPlayback(t){let{type:a="keyframes",repeat:o=0,repeatDelay:r=0,repeatType:n,velocity:i=0}=this.options,s=Ja(a)?a:gI[a]||qi,l,d;s!==qi&&typeof t[0]!="number"&&(l=Kt(xI,Du(t[0],t[1])),t=[0,100]);let f=s({...this.options,keyframes:t});n==="mirror"&&(d=s({...this.options,keyframes:[...t].reverse(),velocity:-i})),f.calculatedDuration===null&&(f.calculatedDuration=on(f));let{calculatedDuration:c}=f,p=c+r,y=p*(o+1)-r;return{generator:f,mirroredGenerator:d,mapPercentToKeyframes:l,calculatedDuration:c,resolvedDuration:p,totalDuration:y}}onPostResolved(){let{autoplay:t=!0}=this.options;this.play(),this.pendingPlayState==="paused"||!t?this.pause():this.state=this.pendingPlayState}tick(t,a=!1){let{resolved:o}=this;if(!o){let{keyframes:M}=this.options;return{done:!0,value:M[M.length-1]}}let{finalKeyframe:r,generator:n,mirroredGenerator:i,mapPercentToKeyframes:s,keyframes:l,calculatedDuration:d,totalDuration:f,resolvedDuration:c}=o;if(this.startTime===null)return n.next(0);let{delay:p,repeat:y,repeatType:L,repeatDelay:v,onUpdate:P}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,t):this.speed<0&&(this.startTime=Math.min(t-f/this.speed,this.startTime)),a?this.currentTime=t:this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=Math.round(t-this.startTime)*this.speed;let m=this.currentTime-p*(this.speed>=0?1:-1),h=this.speed>=0?m<0:m>f;this.currentTime=Math.max(m,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=f);let g=this.currentTime,C=n;if(y){let M=Math.min(this.currentTime,f)/c,V=Math.floor(M),B=M%1;!B&&M>=1&&(B=1),B===1&&V--,V=Math.min(V,y+1),!!(V%2)&&(L==="reverse"?(B=1-B,v&&(B-=v/c)):L==="mirror"&&(C=i)),g=Fe(0,1,B)*c}let I=h?{done:!1,value:l[0]}:C.next(g);s&&(I.value=s(I.value));let{done:S}=I;!h&&d!==null&&(S=this.speed>=0?this.currentTime>=f:this.currentTime<=0);let k=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&S);return k&&r!==void 0&&(I.value=io(l,this.options,r)),P&&P(I.value),k&&this.finish(),I}get duration(){let{resolved:t}=this;return t?Ae(t.calculatedDuration):0}get time(){return Ae(this.currentTime)}set time(t){t=fe(t),this.currentTime=t,this.holdTime!==null||this.speed===0?this.holdTime=t:this.driver&&(this.startTime=this.driver.now()-t/this.speed)}get speed(){return this.playbackSpeed}set speed(t){let a=this.playbackSpeed!==t;this.playbackSpeed=t,a&&(this.time=Ae(this.currentTime))}play(){if(this.resolver.isScheduled||this.resolver.resume(),!this._resolved){this.pendingPlayState="running";return}if(this.isStopped)return;let{driver:t=k0,onPlay:a,startTime:o}=this.options;this.driver||(this.driver=t(n=>this.tick(n))),a&&a();let r=this.driver.now();this.holdTime!==null?this.startTime=r-this.holdTime:this.startTime?this.state==="finished"&&(this.startTime=r):this.startTime=o??this.calcStartTime(),this.state==="finished"&&this.updateFinishedPromise(),this.cancelTime=this.startTime,this.holdTime=null,this.state="running",this.driver.start()}pause(){var t;if(!this._resolved){this.pendingPlayState="paused";return}this.state="paused",this.holdTime=(t=this.currentTime)!==null&&t!==void 0?t:0}complete(){this.state!=="running"&&this.play(),this.pendingPlayState=this.state="finished",this.holdTime=null}finish(){this.teardown(),this.state="finished";let{onComplete:t}=this.options;t&&t()}cancel(){this.cancelTime!==null&&this.tick(this.cancelTime),this.teardown(),this.updateFinishedPromise()}teardown(){this.state="idle",this.stopDriver(),this.resolveFinishedPromise(),this.updateFinishedPromise(),this.startTime=this.cancelTime=null,this.resolver.cancel()}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(t){return this.startTime=0,this.tick(t,!0)}};var P0=new Set(["opacity","clipPath","filter","transform"]);function M0(e,t,a,{delay:o=0,duration:r=300,repeat:n=0,repeatType:i="loop",ease:s="easeInOut",times:l}={}){let d={[t]:a};l&&(d.offset=l);let f=sn(s,r);return Array.isArray(f)&&(d.easing=f),e.animate(d,{delay:o,duration:r,easing:Array.isArray(f)?"linear":f,fill:"both",iterations:n+1,direction:i==="reverse"?"alternate":"normal"})}var T0=Uo(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));var Vu=10,yI=2e4;function vI(e){return Ja(e.type)||e.type==="spring"||!du(e.ease)}function LI(e,t){let a=new Wo({...t,keyframes:e,repeat:0,delay:0,isGenerator:!0}),o={done:!1,value:e[0]},r=[],n=0;for(;!o.done&&n<yI;)o=a.sample(n),r.push(o.value),n+=Vu;return{times:void 0,keyframes:r,duration:n-Vu,ease:"linear"}}var b0={anticipate:Cu,backInOut:Lu,circInOut:wu};function CI(e){return e in b0}var Ri=class extends hn{constructor(t){super(t);let{name:a,motionValue:o,element:r,keyframes:n}=this.options;this.resolver=new mn(n,(i,s)=>this.onKeyframesResolved(i,s),a,o,r),this.resolver.scheduleResolve()}initPlayback(t,a){let{duration:o=300,times:r,ease:n,type:i,motionValue:s,name:l,startTime:d}=this.options;if(!s.owner||!s.owner.current)return!1;if(typeof n=="string"&&eo()&&CI(n)&&(n=b0[n]),vI(this.options)){let{onComplete:c,onUpdate:p,motionValue:y,element:L,...v}=this.options,P=LI(t,v);t=P.keyframes,t.length===1&&(t[1]=t[0]),o=P.duration,r=P.times,n=P.ease,i="keyframes"}let f=M0(s.owner.current,l,t,{...this.options,duration:o,times:r,ease:n});return f.startTime=d??this.calcStartTime(),this.pendingTimeline?(Oi(f,this.pendingTimeline),this.pendingTimeline=void 0):f.onfinish=()=>{let{onComplete:c}=this.options;s.set(io(t,this.options,a)),c&&c(),this.cancel(),this.resolveFinishedPromise()},{animation:f,duration:o,times:r,type:i,ease:n,keyframes:t}}get duration(){let{resolved:t}=this;if(!t)return 0;let{duration:a}=t;return Ae(a)}get time(){let{resolved:t}=this;if(!t)return 0;let{animation:a}=t;return Ae(a.currentTime||0)}set time(t){let{resolved:a}=this;if(!a)return;let{animation:o}=a;o.currentTime=fe(t)}get speed(){let{resolved:t}=this;if(!t)return 1;let{animation:a}=t;return a.playbackRate}set speed(t){let{resolved:a}=this;if(!a)return;let{animation:o}=a;o.playbackRate=t}get state(){let{resolved:t}=this;if(!t)return"idle";let{animation:a}=t;return a.playState}get startTime(){let{resolved:t}=this;if(!t)return null;let{animation:a}=t;return a.startTime}attachTimeline(t){if(!this._resolved)this.pendingTimeline=t;else{let{resolved:a}=this;if(!a)return X;let{animation:o}=a;Oi(o,t)}return X}play(){if(this.isStopped)return;let{resolved:t}=this;if(!t)return;let{animation:a}=t;a.playState==="finished"&&this.updateFinishedPromise(),a.play()}pause(){let{resolved:t}=this;if(!t)return;let{animation:a}=t;a.pause()}stop(){if(this.resolver.cancel(),this.isStopped=!0,this.state==="idle")return;this.resolveFinishedPromise(),this.updateFinishedPromise();let{resolved:t}=this;if(!t)return;let{animation:a,keyframes:o,duration:r,type:n,ease:i,times:s}=t;if(a.playState==="idle"||a.playState==="finished")return;if(this.time){let{motionValue:d,onUpdate:f,onComplete:c,element:p,...y}=this.options,L=new Wo({...y,keyframes:o,duration:r,type:n,ease:i,times:s,isGenerator:!0}),v=fe(this.time);d.setWithVelocity(L.sample(v-Vu).value,L.sample(v).value,Vu)}let{onStop:l}=this.options;l&&l(),this.cancel()}complete(){let{resolved:t}=this;t&&t.animation.finish()}cancel(){let{resolved:t}=this;t&&t.animation.cancel()}static supports(t){let{motionValue:a,name:o,repeatDelay:r,repeatType:n,damping:i,type:s}=t;if(!a||!a.owner||!(a.owner.current instanceof HTMLElement))return!1;let{onUpdate:l,transformTemplate:d}=a.owner.getProps();return T0()&&o&&P0.has(o)&&!l&&!d&&!r&&n!=="mirror"&&i!==0&&s!=="inertia"}};var II={type:"spring",stiffness:500,damping:25,restSpeed:10},SI=e=>({type:"spring",stiffness:550,damping:e===0?2*Math.sqrt(550):30,restSpeed:10}),wI={type:"keyframes",duration:.8},kI={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},A0=(e,{keyframes:t})=>t.length>2?wI:rt.has(e)?e.startsWith("scale")?SI(t[1]):II:kI;function F0({when:e,delay:t,delayChildren:a,staggerChildren:o,staggerDirection:r,repeat:n,repeatType:i,repeatDelay:s,from:l,elapsed:d,...f}){return!!Object.keys(f).length}var xn=(e,t,a,o={},r,n)=>i=>{let s=Ya(o,e)||{},l=s.delay||o.delay||0,{elapsed:d=0}=o;d=d-fe(l);let f={keyframes:Array.isArray(a)?a:[null,a],ease:"easeOut",velocity:t.getVelocity(),...s,delay:-d,onUpdate:p=>{t.set(p),s.onUpdate&&s.onUpdate(p)},onComplete:()=>{i(),s.onComplete&&s.onComplete()},name:e,motionValue:t,element:n?void 0:r};F0(s)||(f={...f,...A0(e,f)}),f.duration&&(f.duration=fe(f.duration)),f.repeatDelay&&(f.repeatDelay=fe(f.repeatDelay)),f.from!==void 0&&(f.keyframes[0]=f.from);let c=!1;if((f.type===!1||f.duration===0&&!f.repeatDelay)&&(f.duration=0,f.delay===0&&(c=!0)),(xu.current||zr.skipAnimations)&&(c=!0,f.duration=0,f.delay=0),c&&!n&&t.get()!==void 0){let p=io(f.keyframes,s);if(p!==void 0)return z.update(()=>{f.onUpdate(p),f.onComplete()}),new Ni([])}return!n&&Ri.supports(f)?new Ri(f):new Wo(f)};function PI({protectedKeys:e,needsAnimating:t},a){let o=e.hasOwnProperty(a)&&t[a]!==!0;return t[a]=!1,o}function Uu(e,t,{delay:a=0,transitionOverride:o,type:r}={}){var n;let{transition:i=e.getDefaultTransition(),transitionEnd:s,...l}=t;o&&(i=o);let d=[],f=r&&e.animationState&&e.animationState.getState()[r];for(let c in l){let p=e.getValue(c,(n=e.latestValues[c])!==null&&n!==void 0?n:null),y=l[c];if(y===void 0||f&&PI(f,c))continue;let L={delay:a,...Ya(i||{},c)},v=!1;if(window.MotionHandoffAnimation){let m=gu(e);if(m){let h=window.MotionHandoffAnimation(m,c,z);h!==null&&(L.startTime=h,v=!0)}}Ui(e,c),p.start(xn(c,p,y,e.shouldReduceMotion&&pu.has(c)?{type:!1}:L,e,v));let P=p.animation;P&&d.push(P)}return s&&Promise.all(d).then(()=>{z.update(()=>{s&&jy(e,s)})}),d}function Hu(e,t,a={}){var o;let r=Za(e,t,a.type==="exit"?(o=e.presenceContext)===null||o===void 0?void 0:o.custom:void 0),{transition:n=e.getDefaultTransition()||{}}=r||{};a.transitionOverride&&(n=a.transitionOverride);let i=r?()=>Promise.all(Uu(e,r,a)):()=>Promise.resolve(),s=e.variantChildren&&e.variantChildren.size?(d=0)=>{let{delayChildren:f=0,staggerChildren:c,staggerDirection:p}=n;return MI(e,t,f+d,c,p,a)}:()=>Promise.resolve(),{when:l}=n;if(l){let[d,f]=l==="beforeChildren"?[i,s]:[s,i];return d().then(()=>f())}else return Promise.all([i(),s(a.delay)])}function MI(e,t,a=0,o=0,r=1,n){let i=[],s=(e.variantChildren.size-1)*o,l=r===1?(d=0)=>d*o:(d=0)=>s-d*o;return Array.from(e.variantChildren).sort(TI).forEach((d,f)=>{d.notify("AnimationStart",t),i.push(Hu(d,t,{...n,delay:a+l(f)}).then(()=>d.notify("AnimationComplete",t)))}),Promise.all(i)}function TI(e,t){return e.sortNodePosition(t)}function D0(e,t,a={}){e.notify("AnimationStart",t);let o;if(Array.isArray(t)){let r=t.map(n=>Hu(e,n,a));o=Promise.all(r)}else if(typeof t=="string")o=Hu(e,t,a);else{let r=typeof t=="function"?Za(e,t,a.custom):t;o=Promise.all(Uu(e,r,a))}return o.then(()=>{e.notify("AnimationComplete",t)})}var bI=Ai.length;function xp(e){if(!e)return;if(!e.isControllingVariants){let a=e.parent?xp(e.parent)||{}:{};return e.props.initial!==void 0&&(a.initial=e.props.initial),a}let t={};for(let a=0;a<bI;a++){let o=Ai[a],r=e.props[o];(fa(r)||r===!1)&&(t[o]=r)}return t}var AI=[...Kl].reverse(),FI=Kl.length;function DI(e){return t=>Promise.all(t.map(({animation:a,options:o})=>D0(e,a,o)))}function B0(e){let t=DI(e),a=E0(),o=!0,r=l=>(d,f)=>{var c;let p=Za(e,f,l==="exit"?(c=e.presenceContext)===null||c===void 0?void 0:c.custom:void 0);if(p){let{transition:y,transitionEnd:L,...v}=p;d={...d,...v,...L}}return d};function n(l){t=l(e)}function i(l){let{props:d}=e,f=xp(e.parent)||{},c=[],p=new Set,y={},L=1/0;for(let P=0;P<FI;P++){let m=AI[P],h=a[m],g=d[m]!==void 0?d[m]:f[m],C=fa(g),I=m===l?h.isActive:null;I===!1&&(L=P);let S=g===f[m]&&g!==d[m]&&C;if(S&&o&&e.manuallyAnimateOnMount&&(S=!1),h.protectedKeys={...y},!h.isActive&&I===null||!g&&!h.prevProp||Qa(g)||typeof g=="boolean")continue;let k=EI(h.prevProp,g),M=k||m===l&&h.isActive&&!S&&C||P>L&&C,V=!1,B=Array.isArray(g)?g:[g],xe=B.reduce(r(m),{});I===!1&&(xe={});let{prevResolvedValues:pe={}}=h,ze={...pe,...xe},it=le=>{M=!0,p.has(le)&&(V=!0,p.delete(le)),h.needsAnimating[le]=!0;let qe=e.getValue(le);qe&&(qe.liveStyle=!1)};for(let le in ze){let qe=xe[le],Ee=pe[le];if(y.hasOwnProperty(le))continue;let ke=!1;Fi(qe)&&Fi(Ee)?ke=!Gc(qe,Ee):ke=qe!==Ee,ke?qe!=null?it(le):p.add(le):qe!==void 0&&p.has(le)?it(le):h.protectedKeys[le]=!0}h.prevProp=g,h.prevResolvedValues=xe,h.isActive&&(y={...y,...xe}),o&&e.blockInitialAnimation&&(M=!1),M&&(!(S&&k)||V)&&c.push(...B.map(le=>({animation:le,options:{type:m}})))}if(p.size){let P={};p.forEach(m=>{let h=e.getBaseTarget(m),g=e.getValue(m);g&&(g.liveStyle=!0),P[m]=h??null}),c.push({animation:P})}let v=!!c.length;return o&&(d.initial===!1||d.initial===d.animate)&&!e.manuallyAnimateOnMount&&(v=!1),o=!1,v?t(c):Promise.resolve()}function s(l,d){var f;if(a[l].isActive===d)return Promise.resolve();(f=e.variantChildren)===null||f===void 0||f.forEach(p=>{var y;return(y=p.animationState)===null||y===void 0?void 0:y.setActive(l,d)}),a[l].isActive=d;let c=i(l);for(let p in a)a[p].protectedKeys={};return c}return{animateChanges:i,setActive:s,setAnimateFunction:n,getState:()=>a,reset:()=>{a=E0(),o=!0}}}function EI(e,t){return typeof t=="string"?t!==e:Array.isArray(t)?!Gc(t,e):!1}function Go(e=!1){return{isActive:e,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function E0(){return{animate:Go(!0),whileInView:Go(),whileHover:Go(),whileTap:Go(),whileDrag:Go(),whileFocus:Go(),exit:Go()}}var Se=class{constructor(t){this.isMounted=!1,this.node=t}update(){}};var _u=class extends Se{constructor(t){super(t),t.animationState||(t.animationState=B0(t))}updateAnimationControlsSubscription(){let{animate:t}=this.node.getProps();Qa(t)&&(this.unmountControls=t.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){let{animate:t}=this.node.getProps(),{animate:a}=this.node.prevProps||{};t!==a&&this.updateAnimationControlsSubscription()}unmount(){var t;this.node.animationState.reset(),(t=this.unmountControls)===null||t===void 0||t.call(this)}};var BI=0,zu=class extends Se{constructor(){super(...arguments),this.id=BI++}update(){if(!this.node.presenceContext)return;let{isPresent:t,onExitComplete:a}=this.node.presenceContext,{isPresent:o}=this.node.prevPresenceContext||{};if(!this.node.animationState||t===o)return;let r=this.node.animationState.setActive("exit",!t);a&&!t&&r.then(()=>a(this.id))}mount(){let{register:t}=this.node.presenceContext||{};t&&(this.unmount=t(this.id))}unmount(){}};var N0={animation:{Feature:_u},exit:{Feature:zu}};function ha(e,t,a,o={passive:!0}){return e.addEventListener(t,a,o),()=>e.removeEventListener(t,a)}function ga(e){return{point:{x:e.pageX,y:e.pageY}}}var O0=e=>t=>_o(t)&&e(t,ga(t));function so(e,t,a,o){return ha(e,t,O0(a),o)}var V0=(e,t)=>Math.abs(e-t);function U0(e,t){let a=V0(e.x,t.x),o=V0(e.y,t.y);return Math.sqrt(a**2+o**2)}var yn=class{constructor(t,a,{transformPagePoint:o,contextWindow:r,dragSnapToOrigin:n=!1}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;let c=vp(this.lastMoveEventInfo,this.history),p=this.startEvent!==null,y=U0(c.offset,{x:0,y:0})>=3;if(!p&&!y)return;let{point:L}=c,{timestamp:v}=ce;this.history.push({...L,timestamp:v});let{onStart:P,onMove:m}=this.handlers;p||(P&&P(this.lastMoveEvent,c),this.startEvent=this.lastMoveEvent),m&&m(this.lastMoveEvent,c)},this.handlePointerMove=(c,p)=>{this.lastMoveEvent=c,this.lastMoveEventInfo=yp(p,this.transformPagePoint),z.update(this.updatePoint,!0)},this.handlePointerUp=(c,p)=>{this.end();let{onEnd:y,onSessionEnd:L,resumeAnimation:v}=this.handlers;if(this.dragSnapToOrigin&&v&&v(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;let P=vp(c.type==="pointercancel"?this.lastMoveEventInfo:yp(p,this.transformPagePoint),this.history);this.startEvent&&y&&y(c,P),L&&L(c,P)},!_o(t))return;this.dragSnapToOrigin=n,this.handlers=a,this.transformPagePoint=o,this.contextWindow=r||window;let i=ga(t),s=yp(i,this.transformPagePoint),{point:l}=s,{timestamp:d}=ce;this.history=[{...l,timestamp:d}];let{onSessionStart:f}=a;f&&f(t,vp(s,this.history)),this.removeListeners=Kt(so(this.contextWindow,"pointermove",this.handlePointerMove),so(this.contextWindow,"pointerup",this.handlePointerUp),so(this.contextWindow,"pointercancel",this.handlePointerUp))}updateHandlers(t){this.handlers=t}end(){this.removeListeners&&this.removeListeners(),ht(this.updatePoint)}};function yp(e,t){return t?{point:t(e.point)}:e}function H0(e,t){return{x:e.x-t.x,y:e.y-t.y}}function vp({point:e},t){return{point:e,delta:H0(e,_0(t)),offset:H0(e,NI(t)),velocity:OI(t,.1)}}function NI(e){return e[0]}function _0(e){return e[e.length-1]}function OI(e,t){if(e.length<2)return{x:0,y:0};let a=e.length-1,o=null,r=_0(e);for(;a>=0&&(o=e[a],!(r.timestamp-o.timestamp>fe(t)));)a--;if(!o)return{x:0,y:0};let n=Ae(r.timestamp-o.timestamp);if(n===0)return{x:0,y:0};let i={x:(r.x-o.x)/n,y:(r.y-o.y)/n};return i.x===1/0&&(i.x=0),i.y===1/0&&(i.y=0),i}var j0=1e-4,VI=1-j0,UI=1+j0,W0=.01,HI=0-W0,_I=0+W0;function De(e){return e.max-e.min}function G0(e,t,a){return Math.abs(e-t)<=a}function z0(e,t,a,o=.5){e.origin=o,e.originPoint=W(t.min,t.max,e.origin),e.scale=De(a)/De(t),e.translate=W(a.min,a.max,e.origin)-e.originPoint,(e.scale>=VI&&e.scale<=UI||isNaN(e.scale))&&(e.scale=1),(e.translate>=HI&&e.translate<=_I||isNaN(e.translate))&&(e.translate=0)}function vn(e,t,a,o){z0(e.x,t.x,a.x,o?o.originX:void 0),z0(e.y,t.y,a.y,o?o.originY:void 0)}function q0(e,t,a){e.min=a.min+t.min,e.max=e.min+De(t)}function $0(e,t,a){q0(e.x,t.x,a.x),q0(e.y,t.y,a.y)}function R0(e,t,a){e.min=t.min-a.min,e.max=e.min+De(t)}function Ln(e,t,a){R0(e.x,t.x,a.x),R0(e.y,t.y,a.y)}function Y0(e,{min:t,max:a},o){return t!==void 0&&e<t?e=o?W(t,e,o.min):Math.max(e,t):a!==void 0&&e>a&&(e=o?W(a,e,o.max):Math.min(e,a)),e}function K0(e,t,a){return{min:t!==void 0?e.min+t:void 0,max:a!==void 0?e.max+a-(e.max-e.min):void 0}}function J0(e,{top:t,left:a,bottom:o,right:r}){return{x:K0(e.x,a,r),y:K0(e.y,t,o)}}function X0(e,t){let a=t.min-e.min,o=t.max-e.max;return t.max-t.min<e.max-e.min&&([a,o]=[o,a]),{min:a,max:o}}function e1(e,t){return{x:X0(e.x,t.x),y:X0(e.y,t.y)}}function t1(e,t){let a=.5,o=De(e),r=De(t);return r>o?a=mt(t.min,t.max-o,e.min):o>r&&(a=mt(e.min,e.max-r,t.min)),Fe(0,1,a)}function a1(e,t){let a={};return t.min!==void 0&&(a.min=t.min-e.min),t.max!==void 0&&(a.max=t.max-e.min),a}var qu=.35;function o1(e=qu){return e===!1?e=0:e===!0&&(e=qu),{x:Q0(e,"left","right"),y:Q0(e,"top","bottom")}}function Q0(e,t,a){return{min:Z0(e,t),max:Z0(e,a)}}function Z0(e,t){return typeof e=="number"?e:e[t]||0}var r1=()=>({translate:0,scale:1,origin:0,originPoint:0}),$o=()=>({x:r1(),y:r1()}),n1=()=>({min:0,max:0}),ae=()=>({x:n1(),y:n1()});function nt(e){return[e("x"),e("y")]}function Ru({top:e,left:t,right:a,bottom:o}){return{x:{min:t,max:a},y:{min:e,max:o}}}function i1({x:e,y:t}){return{top:t.min,right:e.max,bottom:t.max,left:e.min}}function s1(e,t){if(!t)return e;let a=t({x:e.left,y:e.top}),o=t({x:e.right,y:e.bottom});return{top:a.y,left:a.x,bottom:o.y,right:o.x}}function Lp(e){return e===void 0||e===1}function ju({scale:e,scaleX:t,scaleY:a}){return!Lp(e)||!Lp(t)||!Lp(a)}function xa(e){return ju(e)||Cp(e)||e.z||e.rotate||e.rotateX||e.rotateY||e.skewX||e.skewY}function Cp(e){return l1(e.x)||l1(e.y)}function l1(e){return e&&e!=="0%"}function ji(e,t,a){let o=e-a,r=t*o;return a+r}function u1(e,t,a,o,r){return r!==void 0&&(e=ji(e,r,o)),ji(e,a,o)+t}function Ip(e,t=0,a=1,o,r){e.min=u1(e.min,t,a,o,r),e.max=u1(e.max,t,a,o,r)}function Sp(e,{x:t,y:a}){Ip(e.x,t.translate,t.scale,t.originPoint),Ip(e.y,a.translate,a.scale,a.originPoint)}var d1=.999999999999,f1=1.0000000000001;function p1(e,t,a,o=!1){let r=a.length;if(!r)return;t.x=t.y=1;let n,i;for(let s=0;s<r;s++){n=a[s],i=n.projectionDelta;let{visualElement:l}=n.options;l&&l.props.style&&l.props.style.display==="contents"||(o&&n.options.layoutScroll&&n.scroll&&n!==n.root&&Ko(e,{x:-n.scroll.offset.x,y:-n.scroll.offset.y}),i&&(t.x*=i.x.scale,t.y*=i.y.scale,Sp(e,i)),o&&xa(n.latestValues)&&Ko(e,n.latestValues))}t.x<f1&&t.x>d1&&(t.x=1),t.y<f1&&t.y>d1&&(t.y=1)}function lo(e,t){e.min=e.min+t,e.max=e.max+t}function c1(e,t,a,o,r=.5){let n=W(e.min,e.max,r);Ip(e,t,a,n,o)}function Ko(e,t){c1(e.x,t.x,t.scaleX,t.scale,t.originX),c1(e.y,t.y,t.scaleY,t.scale,t.originY)}function wp(e,t){return Ru(s1(e.getBoundingClientRect(),t))}function m1(e,t,a){let o=wp(e,a),{scroll:r}=t;return r&&(lo(o.x,r.offset.x),lo(o.y,r.offset.y)),o}var Wu=({current:e})=>e?e.ownerDocument.defaultView:null;var zI=new WeakMap,$u=class{constructor(t){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=ae(),this.visualElement=t}start(t,{snapToCursor:a=!1}={}){let{presenceContext:o}=this.visualElement;if(o&&o.isPresent===!1)return;let r=f=>{let{dragSnapToOrigin:c}=this.getProps();c?this.pauseAnimation():this.stopAnimation(),a&&this.snapToCursor(ga(f).point)},n=(f,c)=>{let{drag:p,dragPropagation:y,onDragStart:L}=this.getProps();if(p&&!y&&(this.openDragLock&&this.openDragLock(),this.openDragLock=ep(p),!this.openDragLock))return;this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),nt(P=>{let m=this.getAxisMotionValue(P).get()||0;if(Ke.test(m)){let{projection:h}=this.visualElement;if(h&&h.layout){let g=h.layout.layoutBox[P];g&&(m=De(g)*(parseFloat(m)/100))}}this.originPoint[P]=m}),L&&z.postRender(()=>L(f,c)),Ui(this.visualElement,"transform");let{animationState:v}=this.visualElement;v&&v.setActive("whileDrag",!0)},i=(f,c)=>{let{dragPropagation:p,dragDirectionLock:y,onDirectionLock:L,onDrag:v}=this.getProps();if(!p&&!this.openDragLock)return;let{offset:P}=c;if(y&&this.currentDirection===null){this.currentDirection=qI(P),this.currentDirection!==null&&L&&L(this.currentDirection);return}this.updateAxis("x",c.point,P),this.updateAxis("y",c.point,P),this.visualElement.render(),v&&v(f,c)},s=(f,c)=>this.stop(f,c),l=()=>nt(f=>{var c;return this.getAnimationState(f)==="paused"&&((c=this.getAxisMotionValue(f).animation)===null||c===void 0?void 0:c.play())}),{dragSnapToOrigin:d}=this.getProps();this.panSession=new yn(t,{onSessionStart:r,onStart:n,onMove:i,onSessionEnd:s,resumeAnimation:l},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:d,contextWindow:Wu(this.visualElement)})}stop(t,a){let o=this.isDragging;if(this.cancel(),!o)return;let{velocity:r}=a;this.startAnimation(r);let{onDragEnd:n}=this.getProps();n&&z.postRender(()=>n(t,a))}cancel(){this.isDragging=!1;let{projection:t,animationState:a}=this.visualElement;t&&(t.isAnimationBlocked=!1),this.panSession&&this.panSession.end(),this.panSession=void 0;let{dragPropagation:o}=this.getProps();!o&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),a&&a.setActive("whileDrag",!1)}updateAxis(t,a,o){let{drag:r}=this.getProps();if(!o||!Gu(t,r,this.currentDirection))return;let n=this.getAxisMotionValue(t),i=this.originPoint[t]+o[t];this.constraints&&this.constraints[t]&&(i=Y0(i,this.constraints[t],this.elastic[t])),n.set(i)}resolveConstraints(){var t;let{dragConstraints:a,dragElastic:o}=this.getProps(),r=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):(t=this.visualElement.projection)===null||t===void 0?void 0:t.layout,n=this.constraints;a&&ca(a)?this.constraints||(this.constraints=this.resolveRefConstraints()):a&&r?this.constraints=J0(r.layoutBox,a):this.constraints=!1,this.elastic=o1(o),n!==this.constraints&&r&&this.constraints&&!this.hasMutatedConstraints&&nt(i=>{this.constraints!==!1&&this.getAxisMotionValue(i)&&(this.constraints[i]=a1(r.layoutBox[i],this.constraints[i]))})}resolveRefConstraints(){let{dragConstraints:t,onMeasureDragConstraints:a}=this.getProps();if(!t||!ca(t))return!1;let o=t.current;Bt(o!==null,"If `dragConstraints` is set as a React ref, that ref must be passed to another component\'s `ref` prop.");let{projection:r}=this.visualElement;if(!r||!r.layout)return!1;let n=m1(o,r.root,this.visualElement.getTransformPagePoint()),i=e1(r.layout.layoutBox,n);if(a){let s=a(i1(i));this.hasMutatedConstraints=!!s,s&&(i=Ru(s))}return i}startAnimation(t){let{drag:a,dragMomentum:o,dragElastic:r,dragTransition:n,dragSnapToOrigin:i,onDragTransitionEnd:s}=this.getProps(),l=this.constraints||{},d=nt(f=>{if(!Gu(f,a,this.currentDirection))return;let c=l&&l[f]||{};i&&(c={min:0,max:0});let p=r?200:1e6,y=r?40:1e7,L={type:"inertia",velocity:o?t[f]:0,bounceStiffness:p,bounceDamping:y,timeConstant:750,restDelta:1,restSpeed:10,...n,...c};return this.startAxisValueAnimation(f,L)});return Promise.all(d).then(s)}startAxisValueAnimation(t,a){let o=this.getAxisMotionValue(t);return Ui(this.visualElement,t),o.start(xn(t,o,0,a,this.visualElement,!1))}stopAnimation(){nt(t=>this.getAxisMotionValue(t).stop())}pauseAnimation(){nt(t=>{var a;return(a=this.getAxisMotionValue(t).animation)===null||a===void 0?void 0:a.pause()})}getAnimationState(t){var a;return(a=this.getAxisMotionValue(t).animation)===null||a===void 0?void 0:a.state}getAxisMotionValue(t){let a=`_drag${t.toUpperCase()}`,o=this.visualElement.getProps(),r=o[a];return r||this.visualElement.getValue(t,(o.initial?o.initial[t]:void 0)||0)}snapToCursor(t){nt(a=>{let{drag:o}=this.getProps();if(!Gu(a,o,this.currentDirection))return;let{projection:r}=this.visualElement,n=this.getAxisMotionValue(a);if(r&&r.layout){let{min:i,max:s}=r.layout.layoutBox[a];n.set(t[a]-W(i,s,.5))}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;let{drag:t,dragConstraints:a}=this.getProps(),{projection:o}=this.visualElement;if(!ca(a)||!o||!this.constraints)return;this.stopAnimation();let r={x:0,y:0};nt(i=>{let s=this.getAxisMotionValue(i);if(s&&this.constraints!==!1){let l=s.get();r[i]=t1({min:l,max:l},this.constraints[i])}});let{transformTemplate:n}=this.visualElement.getProps();this.visualElement.current.style.transform=n?n({},""):"none",o.root&&o.root.updateScroll(),o.updateLayout(),this.resolveConstraints(),nt(i=>{if(!Gu(i,t,null))return;let s=this.getAxisMotionValue(i),{min:l,max:d}=this.constraints[i];s.set(W(l,d,r[i]))})}addListeners(){if(!this.visualElement.current)return;zI.set(this.visualElement,this);let t=this.visualElement.current,a=so(t,"pointerdown",l=>{let{drag:d,dragListener:f=!0}=this.getProps();d&&f&&this.start(l)}),o=()=>{let{dragConstraints:l}=this.getProps();ca(l)&&l.current&&(this.constraints=this.resolveRefConstraints())},{projection:r}=this.visualElement,n=r.addEventListener("measure",o);r&&!r.layout&&(r.root&&r.root.updateScroll(),r.updateLayout()),z.read(o);let i=ha(window,"resize",()=>this.scalePositionWithinConstraints()),s=r.addEventListener("didUpdate",({delta:l,hasLayoutChanged:d})=>{this.isDragging&&d&&(nt(f=>{let c=this.getAxisMotionValue(f);c&&(this.originPoint[f]+=l[f].translate,c.set(c.get()+l[f].translate))}),this.visualElement.render())});return()=>{i(),a(),n(),s&&s()}}getProps(){let t=this.visualElement.getProps(),{drag:a=!1,dragDirectionLock:o=!1,dragPropagation:r=!1,dragConstraints:n=!1,dragElastic:i=qu,dragMomentum:s=!0}=t;return{...t,drag:a,dragDirectionLock:o,dragPropagation:r,dragConstraints:n,dragElastic:i,dragMomentum:s}}};function Gu(e,t,a){return(t===!0||t===e)&&(a===null||a===e)}function qI(e,t=10){let a=null;return Math.abs(e.y)>t?a="y":Math.abs(e.x)>t&&(a="x"),a}var Ku=class extends Se{constructor(t){super(t),this.removeGroupControls=X,this.removeListeners=X,this.controls=new $u(t)}mount(){let{dragControls:t}=this.node.getProps();t&&(this.removeGroupControls=t.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||X}unmount(){this.removeGroupControls(),this.removeListeners()}};var h1=e=>(t,a)=>{e&&z.postRender(()=>e(t,a))},Xu=class extends Se{constructor(){super(...arguments),this.removePointerDownListener=X}onPointerDown(t){this.session=new yn(t,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:Wu(this.node)})}createPanHandlers(){let{onPanSessionStart:t,onPanStart:a,onPan:o,onPanEnd:r}=this.node.getProps();return{onSessionStart:h1(t),onStart:h1(a),onMove:o,onEnd:(n,i)=>{delete this.session,r&&z.postRender(()=>r(n,i))}}}mount(){this.removePointerDownListener=so(this.node.current,"pointerdown",t=>this.onPointerDown(t))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}};var y1=H(Or(),1),Wi=H(R(),1);var Cn={hasAnimatedSinceResize:!0,hasEverUpdated:!1};function g1(e,t){return t.max===t.min?0:e/(t.max-t.min)*100}var In={correct:(e,t)=>{if(!t.target)return e;if(typeof e=="string")if(E.test(e))e=parseFloat(e);else return e;let a=g1(e,t.target.x),o=g1(e,t.target.y);return`${a}% ${o}%`}};var x1={correct:(e,{treeScale:t,projectionDelta:a})=>{let o=e,r=Xe.parse(e);if(r.length>5)return o;let n=Xe.createTransformer(e),i=typeof r[0]!="number"?1:0,s=a.x.scale*t.x,l=a.y.scale*t.y;r[0+i]/=s,r[1+i]/=l;let d=W(s,l,.5);return typeof r[2+i]=="number"&&(r[2+i]/=d),typeof r[3+i]=="number"&&(r[3+i]/=d),n(r)}};var kp=class extends Wi.Component{componentDidMount(){let{visualElement:t,layoutGroup:a,switchLayoutGroup:o,layoutId:r}=this.props,{projection:n}=t;ky(RI),n&&(a.group&&a.group.add(n),o&&o.register&&r&&o.register(n),n.root.didUpdate(),n.addEventListener("animationComplete",()=>{this.safeToRemove()}),n.setOptions({...n.options,onExitComplete:()=>this.safeToRemove()})),Cn.hasEverUpdated=!0}getSnapshotBeforeUpdate(t){let{layoutDependency:a,visualElement:o,drag:r,isPresent:n}=this.props,i=o.projection;return i&&(i.isPresent=n,r||t.layoutDependency!==a||a===void 0?i.willUpdate():this.safeToRemove(),t.isPresent!==n&&(n?i.promote():i.relegate()||z.postRender(()=>{let s=i.getStack();(!s||!s.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){let{projection:t}=this.props.visualElement;t&&(t.root.didUpdate(),Rr.postRender(()=>{!t.currentAnimation&&t.isLead()&&this.safeToRemove()}))}componentWillUnmount(){let{visualElement:t,layoutGroup:a,switchLayoutGroup:o}=this.props,{projection:r}=t;r&&(r.scheduleCheckAfterUnmount(),a&&a.group&&a.group.remove(r),o&&o.deregister&&o.deregister(r))}safeToRemove(){let{safeToRemove:t}=this.props;t&&t()}render(){return null}};function Qu(e){let[t,a]=_l(),o=(0,Wi.useContext)(Vr);return(0,y1.jsx)(kp,{...e,layoutGroup:o,switchLayoutGroup:(0,Wi.useContext)(Yl),isPresent:t,safeToRemove:a})}var RI={borderRadius:{...In,applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]},borderTopLeftRadius:In,borderTopRightRadius:In,borderBottomLeftRadius:In,borderBottomRightRadius:In,boxShadow:x1};function v1(e,t,a){let o=Y(e)?e:ma(e);return o.start(xn("",o,t,a)),o.animation}function L1(e){return e instanceof SVGElement&&e.tagName!=="svg"}var C1=(e,t)=>e.depth-t.depth;var Zu=class{constructor(){this.children=[],this.isDirty=!1}add(t){un(this.children,t),this.isDirty=!0}remove(t){dn(this.children,t),this.isDirty=!0}forEach(t){this.isDirty&&this.children.sort(C1),this.isDirty=!1,this.children.forEach(t)}};function I1(e,t){let a=_e.now(),o=({timestamp:r})=>{let n=r-a;n>=t&&(ht(o),e(n-t))};return z.read(o,!0),()=>ht(o)}var P1=["TopLeft","TopRight","BottomLeft","BottomRight"],jI=P1.length,S1=e=>typeof e=="string"?parseFloat(e):e,w1=e=>typeof e=="number"||E.test(e);function M1(e,t,a,o,r,n){r?(e.opacity=W(0,a.opacity!==void 0?a.opacity:1,WI(o)),e.opacityExit=W(t.opacity!==void 0?t.opacity:1,0,GI(o))):n&&(e.opacity=W(t.opacity!==void 0?t.opacity:1,a.opacity!==void 0?a.opacity:1,o));for(let i=0;i<jI;i++){let s=`border${P1[i]}Radius`,l=k1(t,s),d=k1(a,s);if(l===void 0&&d===void 0)continue;l||(l=0),d||(d=0),l===0||d===0||w1(l)===w1(d)?(e[s]=Math.max(W(S1(l),S1(d),o),0),(Ke.test(d)||Ke.test(l))&&(e[s]+="%")):e[s]=d}(t.rotate||a.rotate)&&(e.rotate=W(t.rotate||0,a.rotate||0,o))}function k1(e,t){return e[t]!==void 0?e[t]:e.borderRadius}var WI=T1(0,.5,Su),GI=T1(.5,.95,X);function T1(e,t,a){return o=>o<e?0:o>t?1:a(mt(e,t,o))}function b1(e,t){e.min=t.min,e.max=t.max}function xt(e,t){b1(e.x,t.x),b1(e.y,t.y)}function Pp(e,t){e.translate=t.translate,e.scale=t.scale,e.originPoint=t.originPoint,e.origin=t.origin}function A1(e,t,a,o,r){return e-=t,e=ji(e,1/a,o),r!==void 0&&(e=ji(e,1/r,o)),e}function $I(e,t=0,a=1,o=.5,r,n=e,i=e){if(Ke.test(t)&&(t=parseFloat(t),t=W(i.min,i.max,t/100)-i.min),typeof t!="number")return;let s=W(n.min,n.max,o);e===n&&(s-=t),e.min=A1(e.min,t,a,s,r),e.max=A1(e.max,t,a,s,r)}function F1(e,t,[a,o,r],n,i){$I(e,t[a],t[o],t[r],t.scale,n,i)}var KI=["x","scaleX","originX"],XI=["y","scaleY","originY"];function Mp(e,t,a,o){F1(e.x,t,KI,a?a.x:void 0,o?o.x:void 0),F1(e.y,t,XI,a?a.y:void 0,o?o.y:void 0)}function D1(e){return e.translate===0&&e.scale===1}function Tp(e){return D1(e.x)&&D1(e.y)}function E1(e,t){return e.min===t.min&&e.max===t.max}function N1(e,t){return E1(e.x,t.x)&&E1(e.y,t.y)}function B1(e,t){return Math.round(e.min)===Math.round(t.min)&&Math.round(e.max)===Math.round(t.max)}function bp(e,t){return B1(e.x,t.x)&&B1(e.y,t.y)}function Ap(e){return De(e.x)/De(e.y)}function Fp(e,t){return e.translate===t.translate&&e.scale===t.scale&&e.originPoint===t.originPoint}var Yu=class{constructor(){this.members=[]}add(t){un(this.members,t),t.scheduleRender()}remove(t){if(dn(this.members,t),t===this.prevLead&&(this.prevLead=void 0),t===this.lead){let a=this.members[this.members.length-1];a&&this.promote(a)}}relegate(t){let a=this.members.findIndex(r=>t===r);if(a===0)return!1;let o;for(let r=a;r>=0;r--){let n=this.members[r];if(n.isPresent!==!1){o=n;break}}return o?(this.promote(o),!0):!1}promote(t,a){let o=this.lead;if(t!==o&&(this.prevLead=o,this.lead=t,t.show(),o)){o.instance&&o.scheduleRender(),t.scheduleRender(),t.resumeFrom=o,a&&(t.resumeFrom.preserveOpacity=!0),o.snapshot&&(t.snapshot=o.snapshot,t.snapshot.latestValues=o.animationValues||o.latestValues),t.root&&t.root.isUpdating&&(t.isLayoutDirty=!0);let{crossfade:r}=t.options;r===!1&&o.hide()}}exitAnimationComplete(){this.members.forEach(t=>{let{options:a,resumingFrom:o}=t;a.onExitComplete&&a.onExitComplete(),o&&o.options.onExitComplete&&o.options.onExitComplete()})}scheduleRender(){this.members.forEach(t=>{t.instance&&t.scheduleRender(!1)})}removeLeadSnapshot(){this.lead&&this.lead.snapshot&&(this.lead.snapshot=void 0)}};function O1(e,t,a){let o="",r=e.x.translate/t.x,n=e.y.translate/t.y,i=a?.z||0;if((r||n||i)&&(o=`translate3d(${r}px, ${n}px, ${i}px) `),(t.x!==1||t.y!==1)&&(o+=`scale(${1/t.x}, ${1/t.y}) `),a){let{transformPerspective:d,rotate:f,rotateX:c,rotateY:p,skewX:y,skewY:L}=a;d&&(o=`perspective(${d}px) ${o}`),f&&(o+=`rotate(${f}deg) `),c&&(o+=`rotateX(${c}deg) `),p&&(o+=`rotateY(${p}deg) `),y&&(o+=`skewX(${y}deg) `),L&&(o+=`skewY(${L}deg) `)}let s=e.x.scale*t.x,l=e.y.scale*t.y;return(s!==1||l!==1)&&(o+=`scale(${s}, ${l})`),o||"none"}var Xo={type:"projectionFrame",totalNodes:0,resolvedTargetDeltas:0,recalculatedProjection:0},Gi=typeof window<"u"&&window.MotionDebug!==void 0,Dp=["","X","Y","Z"],QI={visibility:"hidden"},V1=1e3,ZI=0;function Ep(e,t,a,o){let{latestValues:r}=t;r[e]&&(a[e]=r[e],t.setStaticValue(e,0),o&&(o[e]=0))}function W1(e){if(e.hasCheckedOptimisedAppear=!0,e.root===e)return;let{visualElement:t}=e.options;if(!t)return;let a=gu(t);if(window.MotionHasOptimisedAnimation(a,"transform")){let{layout:r,layoutId:n}=e.options;window.MotionCancelOptimisedAnimation(a,"transform",z,!(r||n))}let{parent:o}=e;o&&!o.hasCheckedOptimisedAppear&&W1(o)}function Ju({attachResizeListener:e,defaultParent:t,measureScroll:a,checkIsScrollRoot:o,resetTransform:r}){return class{constructor(i={},s=t?.()){this.id=ZI++,this.animationId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,Gi&&(Xo.totalNodes=Xo.resolvedTargetDeltas=Xo.recalculatedProjection=0),this.nodes.forEach(eS),this.nodes.forEach(nS),this.nodes.forEach(iS),this.nodes.forEach(tS),Gi&&window.MotionDebug.record(Xo)},this.resolvedRelativeTargetAt=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=i,this.root=s?s.root||s:this,this.path=s?[...s.path,s]:[],this.parent=s,this.depth=s?s.depth+1:0;for(let l=0;l<this.path.length;l++)this.path[l].shouldResetTransform=!0;this.root===this&&(this.nodes=new Zu)}addEventListener(i,s){return this.eventHandlers.has(i)||this.eventHandlers.set(i,new to),this.eventHandlers.get(i).add(s)}notifyListeners(i,...s){let l=this.eventHandlers.get(i);l&&l.notify(...s)}hasListeners(i){return this.eventHandlers.has(i)}mount(i,s=this.root.hasTreeAnimated){if(this.instance)return;this.isSVG=L1(i),this.instance=i;let{layoutId:l,layout:d,visualElement:f}=this.options;if(f&&!f.current&&f.mount(i),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),s&&(d||l)&&(this.isLayoutDirty=!0),e){let c,p=()=>this.root.updateBlockedByResize=!1;e(i,()=>{this.root.updateBlockedByResize=!0,c&&c(),c=I1(p,250),Cn.hasAnimatedSinceResize&&(Cn.hasAnimatedSinceResize=!1,this.nodes.forEach(H1))})}l&&this.root.registerSharedNode(l,this),this.options.animate!==!1&&f&&(l||d)&&this.addEventListener("didUpdate",({delta:c,hasLayoutChanged:p,hasRelativeTargetChanged:y,layout:L})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}let v=this.options.transition||f.getDefaultTransition()||fS,{onLayoutAnimationStart:P,onLayoutAnimationComplete:m}=f.getProps(),h=!this.targetLayout||!bp(this.targetLayout,L)||y,g=!p&&y;if(this.options.layoutRoot||this.resumeFrom&&this.resumeFrom.instance||g||p&&(h||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0),this.setAnimationOrigin(c,g);let C={...Ya(v,"layout"),onPlay:P,onComplete:m};(f.shouldReduceMotion||this.options.layoutRoot)&&(C.delay=0,C.type=!1),this.startAnimation(C)}else p||H1(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=L})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);let i=this.getStack();i&&i.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,ht(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(sS),this.animationId++)}getTransformTemplate(){let{visualElement:i}=this.options;return i&&i.getProps().transformTemplate}willUpdate(i=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&W1(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let f=0;f<this.path.length;f++){let c=this.path[f];c.shouldResetTransform=!0,c.updateScroll("snapshot"),c.options.layoutRoot&&c.willUpdate(!1)}let{layoutId:s,layout:l}=this.options;if(s===void 0&&!l)return;let d=this.getTransformTemplate();this.prevTransformTemplateValue=d?d(this.latestValues,""):void 0,this.updateSnapshot(),i&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){this.unblockUpdate(),this.clearAllSnapshots(),this.nodes.forEach(U1);return}this.isUpdating||this.nodes.forEach(oS),this.isUpdating=!1,this.nodes.forEach(rS),this.nodes.forEach(YI),this.nodes.forEach(JI),this.clearAllSnapshots();let s=_e.now();ce.delta=Fe(0,1e3/60,s-ce.timestamp),ce.timestamp=s,ce.isProcessing=!0,Gl.update.process(ce),Gl.preRender.process(ce),Gl.render.process(ce),ce.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,Rr.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(aS),this.sharedNodes.forEach(lS)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,z.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){z.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure())}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let l=0;l<this.path.length;l++)this.path[l].updateScroll();let i=this.layout;this.layout=this.measure(!1),this.layoutCorrected=ae(),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);let{visualElement:s}=this.options;s&&s.notify("LayoutMeasure",this.layout.layoutBox,i?i.layoutBox:void 0)}updateScroll(i="measure"){let s=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===i&&(s=!1),s){let l=o(this.instance);this.scroll={animationId:this.root.animationId,phase:i,isRoot:l,offset:a(this.instance),wasRoot:this.scroll?this.scroll.isRoot:l}}}resetTransform(){if(!r)return;let i=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,s=this.projectionDelta&&!Tp(this.projectionDelta),l=this.getTransformTemplate(),d=l?l(this.latestValues,""):void 0,f=d!==this.prevTransformTemplateValue;i&&(s||xa(this.latestValues)||f)&&(r(this.instance,d),this.shouldResetTransform=!1,this.scheduleRender())}measure(i=!0){let s=this.measurePageBox(),l=this.removeElementScroll(s);return i&&(l=this.removeTransform(l)),cS(l),{animationId:this.root.animationId,measuredBox:s,layoutBox:l,latestValues:{},source:this.id}}measurePageBox(){var i;let{visualElement:s}=this.options;if(!s)return ae();let l=s.measureViewportBox();if(!(((i=this.scroll)===null||i===void 0?void 0:i.wasRoot)||this.path.some(pS))){let{scroll:f}=this.root;f&&(lo(l.x,f.offset.x),lo(l.y,f.offset.y))}return l}removeElementScroll(i){var s;let l=ae();if(xt(l,i),!((s=this.scroll)===null||s===void 0)&&s.wasRoot)return l;for(let d=0;d<this.path.length;d++){let f=this.path[d],{scroll:c,options:p}=f;f!==this.root&&c&&p.layoutScroll&&(c.wasRoot&&xt(l,i),lo(l.x,c.offset.x),lo(l.y,c.offset.y))}return l}applyTransform(i,s=!1){let l=ae();xt(l,i);for(let d=0;d<this.path.length;d++){let f=this.path[d];!s&&f.options.layoutScroll&&f.scroll&&f!==f.root&&Ko(l,{x:-f.scroll.offset.x,y:-f.scroll.offset.y}),xa(f.latestValues)&&Ko(l,f.latestValues)}return xa(this.latestValues)&&Ko(l,this.latestValues),l}removeTransform(i){let s=ae();xt(s,i);for(let l=0;l<this.path.length;l++){let d=this.path[l];if(!d.instance||!xa(d.latestValues))continue;ju(d.latestValues)&&d.updateSnapshot();let f=ae(),c=d.measurePageBox();xt(f,c),Mp(s,d.latestValues,d.snapshot?d.snapshot.layoutBox:void 0,f)}return xa(this.latestValues)&&Mp(s,this.latestValues),s}setTargetDelta(i){this.targetDelta=i,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(i){this.options={...this.options,...i,crossfade:i.crossfade!==void 0?i.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==ce.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(i=!1){var s;let l=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=l.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=l.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=l.isSharedProjectionDirty);let d=!!this.resumingFrom||this!==l;if(!(i||d&&this.isSharedProjectionDirty||this.isProjectionDirty||!((s=this.parent)===null||s===void 0)&&s.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;let{layout:c,layoutId:p}=this.options;if(!(!this.layout||!(c||p))){if(this.resolvedRelativeTargetAt=ce.timestamp,!this.targetDelta&&!this.relativeTarget){let y=this.getClosestProjectingParent();y&&y.layout&&this.animationProgress!==1?(this.relativeParent=y,this.forceRelativeParentToResolveTarget(),this.relativeTarget=ae(),this.relativeTargetOrigin=ae(),Ln(this.relativeTargetOrigin,this.layout.layoutBox,y.layout.layoutBox),xt(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}if(!(!this.relativeTarget&&!this.targetDelta)){if(this.target||(this.target=ae(),this.targetWithTransforms=ae()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),$0(this.target,this.relativeTarget,this.relativeParent.target)):this.targetDelta?(this.resumingFrom?this.target=this.applyTransform(this.layout.layoutBox):xt(this.target,this.layout.layoutBox),Sp(this.target,this.targetDelta)):xt(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget){this.attemptToResolveRelativeTarget=!1;let y=this.getClosestProjectingParent();y&&!!y.resumingFrom==!!this.resumingFrom&&!y.options.layoutScroll&&y.target&&this.animationProgress!==1?(this.relativeParent=y,this.forceRelativeParentToResolveTarget(),this.relativeTarget=ae(),this.relativeTargetOrigin=ae(),Ln(this.relativeTargetOrigin,this.target,y.target),xt(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}Gi&&Xo.resolvedTargetDeltas++}}}getClosestProjectingParent(){if(!(!this.parent||ju(this.parent.latestValues)||Cp(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}calcProjection(){var i;let s=this.getLead(),l=!!this.resumingFrom||this!==s,d=!0;if((this.isProjectionDirty||!((i=this.parent)===null||i===void 0)&&i.isProjectionDirty)&&(d=!1),l&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(d=!1),this.resolvedRelativeTargetAt===ce.timestamp&&(d=!1),d)return;let{layout:f,layoutId:c}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(f||c))return;xt(this.layoutCorrected,this.layout.layoutBox);let p=this.treeScale.x,y=this.treeScale.y;p1(this.layoutCorrected,this.treeScale,this.path,l),s.layout&&!s.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(s.target=s.layout.layoutBox,s.targetWithTransforms=ae());let{target:L}=s;if(!L){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(Pp(this.prevProjectionDelta.x,this.projectionDelta.x),Pp(this.prevProjectionDelta.y,this.projectionDelta.y)),vn(this.projectionDelta,this.layoutCorrected,L,this.latestValues),(this.treeScale.x!==p||this.treeScale.y!==y||!Fp(this.projectionDelta.x,this.prevProjectionDelta.x)||!Fp(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",L)),Gi&&Xo.recalculatedProjection++}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(i=!0){var s;if((s=this.options.visualElement)===null||s===void 0||s.scheduleRender(),i){let l=this.getStack();l&&l.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=$o(),this.projectionDelta=$o(),this.projectionDeltaWithTransform=$o()}setAnimationOrigin(i,s=!1){let l=this.snapshot,d=l?l.latestValues:{},f={...this.latestValues},c=$o();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!s;let p=ae(),y=l?l.source:void 0,L=this.layout?this.layout.source:void 0,v=y!==L,P=this.getStack(),m=!P||P.members.length<=1,h=!!(v&&!m&&this.options.crossfade===!0&&!this.path.some(dS));this.animationProgress=0;let g;this.mixTargetDelta=C=>{let I=C/1e3;_1(c.x,i.x,I),_1(c.y,i.y,I),this.setTargetDelta(c),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(Ln(p,this.layout.layoutBox,this.relativeParent.layout.layoutBox),uS(this.relativeTarget,this.relativeTargetOrigin,p,I),g&&N1(this.relativeTarget,g)&&(this.isProjectionDirty=!1),g||(g=ae()),xt(g,this.relativeTarget)),v&&(this.animationValues=f,M1(f,d,this.latestValues,I,h,m)),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=I},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(i){this.notifyListeners("animationStart"),this.currentAnimation&&this.currentAnimation.stop(),this.resumingFrom&&this.resumingFrom.currentAnimation&&this.resumingFrom.currentAnimation.stop(),this.pendingAnimation&&(ht(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=z.update(()=>{Cn.hasAnimatedSinceResize=!0,this.currentAnimation=v1(0,V1,{...i,onUpdate:s=>{this.mixTargetDelta(s),i.onUpdate&&i.onUpdate(s)},onComplete:()=>{i.onComplete&&i.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);let i=this.getStack();i&&i.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(V1),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){let i=this.getLead(),{targetWithTransforms:s,target:l,layout:d,latestValues:f}=i;if(!(!s||!l||!d)){if(this!==i&&this.layout&&d&&G1(this.options.animationType,this.layout.layoutBox,d.layoutBox)){l=this.target||ae();let c=De(this.layout.layoutBox.x);l.x.min=i.target.x.min,l.x.max=l.x.min+c;let p=De(this.layout.layoutBox.y);l.y.min=i.target.y.min,l.y.max=l.y.min+p}xt(s,l),Ko(s,f),vn(this.projectionDeltaWithTransform,this.layoutCorrected,s,f)}}registerSharedNode(i,s){this.sharedNodes.has(i)||this.sharedNodes.set(i,new Yu),this.sharedNodes.get(i).add(s);let d=s.options.initialPromotionConfig;s.promote({transition:d?d.transition:void 0,preserveFollowOpacity:d&&d.shouldPreserveFollowOpacity?d.shouldPreserveFollowOpacity(s):void 0})}isLead(){let i=this.getStack();return i?i.lead===this:!0}getLead(){var i;let{layoutId:s}=this.options;return s?((i=this.getStack())===null||i===void 0?void 0:i.lead)||this:this}getPrevLead(){var i;let{layoutId:s}=this.options;return s?(i=this.getStack())===null||i===void 0?void 0:i.prevLead:void 0}getStack(){let{layoutId:i}=this.options;if(i)return this.root.sharedNodes.get(i)}promote({needsReset:i,transition:s,preserveFollowOpacity:l}={}){let d=this.getStack();d&&d.promote(this,l),i&&(this.projectionDelta=void 0,this.needsReset=!0),s&&this.setOptions({transition:s})}relegate(){let i=this.getStack();return i?i.relegate(this):!1}resetSkewAndRotation(){let{visualElement:i}=this.options;if(!i)return;let s=!1,{latestValues:l}=i;if((l.z||l.rotate||l.rotateX||l.rotateY||l.rotateZ||l.skewX||l.skewY)&&(s=!0),!s)return;let d={};l.z&&Ep("z",i,d,this.animationValues);for(let f=0;f<Dp.length;f++)Ep(`rotate${Dp[f]}`,i,d,this.animationValues),Ep(`skew${Dp[f]}`,i,d,this.animationValues);i.render();for(let f in d)i.setStaticValue(f,d[f]),this.animationValues&&(this.animationValues[f]=d[f]);i.scheduleRender()}getProjectionStyles(i){var s,l;if(!this.instance||this.isSVG)return;if(!this.isVisible)return QI;let d={visibility:""},f=this.getTransformTemplate();if(this.needsReset)return this.needsReset=!1,d.opacity="",d.pointerEvents=$r(i?.pointerEvents)||"",d.transform=f?f(this.latestValues,""):"none",d;let c=this.getLead();if(!this.projectionDelta||!this.layout||!c.target){let v={};return this.options.layoutId&&(v.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,v.pointerEvents=$r(i?.pointerEvents)||""),this.hasProjected&&!xa(this.latestValues)&&(v.transform=f?f({},""):"none",this.hasProjected=!1),v}let p=c.animationValues||c.latestValues;this.applyTransformsToTarget(),d.transform=O1(this.projectionDeltaWithTransform,this.treeScale,p),f&&(d.transform=f(p,d.transform));let{x:y,y:L}=this.projectionDelta;d.transformOrigin=`${y.origin*100}% ${L.origin*100}% 0`,c.animationValues?d.opacity=c===this?(l=(s=p.opacity)!==null&&s!==void 0?s:this.latestValues.opacity)!==null&&l!==void 0?l:1:this.preserveOpacity?this.latestValues.opacity:p.opacityExit:d.opacity=c===this?p.opacity!==void 0?p.opacity:"":p.opacityExit!==void 0?p.opacityExit:0;for(let v in en){if(p[v]===void 0)continue;let{correct:P,applyTo:m}=en[v],h=d.transform==="none"?p[v]:P(p[v],c);if(m){let g=m.length;for(let C=0;C<g;C++)d[m[C]]=h}else d[v]=h}return this.options.layoutId&&(d.pointerEvents=c===this?$r(i?.pointerEvents)||"":"none"),d}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(i=>{var s;return(s=i.currentAnimation)===null||s===void 0?void 0:s.stop()}),this.root.nodes.forEach(U1),this.root.sharedNodes.clear()}}}function YI(e){e.updateLayout()}function JI(e){var t;let a=((t=e.resumeFrom)===null||t===void 0?void 0:t.snapshot)||e.snapshot;if(e.isLead()&&e.layout&&a&&e.hasListeners("didUpdate")){let{layoutBox:o,measuredBox:r}=e.layout,{animationType:n}=e.options,i=a.source!==e.layout.source;n==="size"?nt(c=>{let p=i?a.measuredBox[c]:a.layoutBox[c],y=De(p);p.min=o[c].min,p.max=p.min+y}):G1(n,a.layoutBox,o)&&nt(c=>{let p=i?a.measuredBox[c]:a.layoutBox[c],y=De(o[c]);p.max=p.min+y,e.relativeTarget&&!e.currentAnimation&&(e.isProjectionDirty=!0,e.relativeTarget[c].max=e.relativeTarget[c].min+y)});let s=$o();vn(s,o,a.layoutBox);let l=$o();i?vn(l,e.applyTransform(r,!0),a.measuredBox):vn(l,o,a.layoutBox);let d=!Tp(s),f=!1;if(!e.resumeFrom){let c=e.getClosestProjectingParent();if(c&&!c.resumeFrom){let{snapshot:p,layout:y}=c;if(p&&y){let L=ae();Ln(L,a.layoutBox,p.layoutBox);let v=ae();Ln(v,o,y.layoutBox),bp(L,v)||(f=!0),c.options.layoutRoot&&(e.relativeTarget=v,e.relativeTargetOrigin=L,e.relativeParent=c)}}}e.notifyListeners("didUpdate",{layout:o,snapshot:a,delta:l,layoutDelta:s,hasLayoutChanged:d,hasRelativeTargetChanged:f})}else if(e.isLead()){let{onExitComplete:o}=e.options;o&&o()}e.options.transition=void 0}function eS(e){Gi&&Xo.totalNodes++,e.parent&&(e.isProjecting()||(e.isProjectionDirty=e.parent.isProjectionDirty),e.isSharedProjectionDirty||(e.isSharedProjectionDirty=!!(e.isProjectionDirty||e.parent.isProjectionDirty||e.parent.isSharedProjectionDirty)),e.isTransformDirty||(e.isTransformDirty=e.parent.isTransformDirty))}function tS(e){e.isProjectionDirty=e.isSharedProjectionDirty=e.isTransformDirty=!1}function aS(e){e.clearSnapshot()}function U1(e){e.clearMeasurements()}function oS(e){e.isLayoutDirty=!1}function rS(e){let{visualElement:t}=e.options;t&&t.getProps().onBeforeLayoutMeasure&&t.notify("BeforeLayoutMeasure"),e.resetTransform()}function H1(e){e.finishAnimation(),e.targetDelta=e.relativeTarget=e.target=void 0,e.isProjectionDirty=!0}function nS(e){e.resolveTargetDelta()}function iS(e){e.calcProjection()}function sS(e){e.resetSkewAndRotation()}function lS(e){e.removeLeadSnapshot()}function _1(e,t,a){e.translate=W(t.translate,0,a),e.scale=W(t.scale,1,a),e.origin=t.origin,e.originPoint=t.originPoint}function z1(e,t,a,o){e.min=W(t.min,a.min,o),e.max=W(t.max,a.max,o)}function uS(e,t,a,o){z1(e.x,t.x,a.x,o),z1(e.y,t.y,a.y,o)}function dS(e){return e.animationValues&&e.animationValues.opacityExit!==void 0}var fS={duration:.45,ease:[.4,0,.1,1]},q1=e=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(e),R1=q1("applewebkit/")&&!q1("chrome/")?Math.round:X;function j1(e){e.min=R1(e.min),e.max=R1(e.max)}function cS(e){j1(e.x),j1(e.y)}function G1(e,t,a){return e==="position"||e==="preserve-aspect"&&!G0(Ap(t),Ap(a),.2)}function pS(e){var t;return e!==e.root&&((t=e.scroll)===null||t===void 0?void 0:t.wasRoot)}var $1=Ju({attachResizeListener:(e,t)=>ha(e,"resize",t),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body.scrollLeft,y:document.documentElement.scrollTop||document.body.scrollTop}),checkIsScrollRoot:()=>!0});var Bp={current:void 0},ed=Ju({measureScroll:e=>({x:e.scrollLeft,y:e.scrollTop}),defaultParent:()=>{if(!Bp.current){let e=new $1({});e.mount(window),e.setOptions({layoutScroll:!0}),Bp.current=e}return Bp.current},resetTransform:(e,t)=>{e.style.transform=t!==void 0?t:"none"},checkIsScrollRoot:e=>window.getComputedStyle(e).position==="fixed"});var K1={pan:{Feature:Xu},drag:{Feature:Ku,ProjectionNode:ed,MeasureLayout:Qu}};function X1(e,t,a){let{props:o}=e;e.animationState&&o.whileHover&&e.animationState.setActive("whileHover",a==="Start");let r="onHover"+a,n=o[r];n&&z.postRender(()=>n(t,ga(t)))}var td=class extends Se{mount(){let{current:t}=this.node;t&&(this.unmount=Zc(t,a=>(X1(this.node,a,"Start"),o=>X1(this.node,o,"End"))))}unmount(){}};var ad=class extends Se{constructor(){super(...arguments),this.isActive=!1}onFocus(){let t=!1;try{t=this.node.current.matches(":focus-visible")}catch{t=!0}!t||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=Kt(ha(this.node.current,"focus",()=>this.onFocus()),ha(this.node.current,"blur",()=>this.onBlur()))}unmount(){}};function Q1(e,t,a){let{props:o}=e;e.animationState&&o.whileTap&&e.animationState.setActive("whileTap",a==="Start");let r="onTap"+(a==="End"?"":a),n=o[r];n&&z.postRender(()=>n(t,ga(t)))}var od=class extends Se{mount(){let{current:t}=this.node;t&&(this.unmount=Jc(t,a=>(Q1(this.node,a,"Start"),(o,{success:r})=>Q1(this.node,o,r?"End":"Cancel")),{useGlobalTarget:this.node.props.globalTapTarget}))}unmount(){}};var Op=new WeakMap,Np=new WeakMap,mS=e=>{let t=Op.get(e.target);t&&t(e)},hS=e=>{e.forEach(mS)};function gS({root:e,...t}){let a=e||document;Np.has(a)||Np.set(a,{});let o=Np.get(a),r=JSON.stringify(t);return o[r]||(o[r]=new IntersectionObserver(hS,{root:e,...t})),o[r]}function Z1(e,t,a){let o=gS(t);return Op.set(e,a),o.observe(e),()=>{Op.delete(e),o.unobserve(e)}}var xS={some:0,all:1},rd=class extends Se{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.unmount();let{viewport:t={}}=this.node.getProps(),{root:a,margin:o,amount:r="some",once:n}=t,i={root:a?a.current:void 0,rootMargin:o,threshold:typeof r=="number"?r:xS[r]},s=l=>{let{isIntersecting:d}=l;if(this.isInView===d||(this.isInView=d,n&&!d&&this.hasEnteredView))return;d&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",d);let{onViewportEnter:f,onViewportLeave:c}=this.node.getProps(),p=d?f:c;p&&p(l)};return Z1(this.node.current,i,s)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;let{props:t,prevProps:a}=this.node;["amount","margin","root"].some(yS(t,a))&&this.startObserver()}unmount(){}};function yS({viewport:e={}},{viewport:t={}}={}){return a=>e[a]!==t[a]}var Y1={inView:{Feature:rd},tap:{Feature:od},focus:{Feature:ad},hover:{Feature:td}};var J1={layout:{ProjectionNode:ed,MeasureLayout:Qu}};var ov=H(R(),1);var Qo={current:null},Sn={current:!1};function nd(){if(Sn.current=!0,!!_r)if(window.matchMedia){let e=window.matchMedia("(prefers-reduced-motion)"),t=()=>Qo.current=e.matches;e.addListener(t),t()}else Qo.current=!1}var vS=[...lp,ge,Xe],ev=e=>vS.find(bu(e));var Vp=new WeakMap;function tv(e,t,a){for(let o in t){let r=t[o],n=a[o];if(Y(r))e.addValue(o,r);else if(Y(n))e.addValue(o,ma(r,{owner:e}));else if(n!==r)if(e.hasValue(o)){let i=e.getValue(o);i.liveStyle===!0?i.jump(r):i.hasAnimated||i.set(r)}else{let i=e.getStaticValue(o);e.addValue(o,ma(i!==void 0?i:r,{owner:e}))}}for(let o in a)t[o]===void 0&&e.removeValue(o);return t}var av=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"],id=class{scrapeMotionValuesFromProps(t,a,o){return{}}constructor({parent:t,props:a,presenceContext:o,reducedMotionConfig:r,blockInitialAnimation:n,visualState:i},s={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.values=new Map,this.KeyframeResolver=no,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{let y=_e.now();this.renderScheduledAt<y&&(this.renderScheduledAt=y,z.render(this.render,!1,!0))};let{latestValues:l,renderState:d,onUpdate:f}=i;this.onUpdate=f,this.latestValues=l,this.baseTarget={...l},this.initialValues=a.initial?{...l}:{},this.renderState=d,this.parent=t,this.props=a,this.presenceContext=o,this.depth=t?t.depth+1:0,this.reducedMotionConfig=r,this.options=s,this.blockInitialAnimation=!!n,this.isControllingVariants=Ho(a),this.isVariantNode=Xl(a),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(t&&t.current);let{willChange:c,...p}=this.scrapeMotionValuesFromProps(a,{},this);for(let y in p){let L=p[y];l[y]!==void 0&&Y(L)&&L.set(l[y],!1)}}mount(t){this.current=t,Vp.set(t,this),this.projection&&!this.projection.instance&&this.projection.mount(t),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((a,o)=>this.bindToMotionValue(o,a)),Sn.current||nd(),this.shouldReduceMotion=this.reducedMotionConfig==="never"?!1:this.reducedMotionConfig==="always"?!0:Qo.current,this.parent&&this.parent.children.add(this),this.update(this.props,this.presenceContext)}unmount(){Vp.delete(this.current),this.projection&&this.projection.unmount(),ht(this.notifyUpdate),ht(this.render),this.valueSubscriptions.forEach(t=>t()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent&&this.parent.children.delete(this);for(let t in this.events)this.events[t].clear();for(let t in this.features){let a=this.features[t];a&&(a.unmount(),a.isMounted=!1)}this.current=null}bindToMotionValue(t,a){this.valueSubscriptions.has(t)&&this.valueSubscriptions.get(t)();let o=rt.has(t),r=a.on("change",s=>{this.latestValues[t]=s,this.props.onUpdate&&z.preRender(this.notifyUpdate),o&&this.projection&&(this.projection.isTransformDirty=!0)}),n=a.on("renderRequest",this.scheduleRender),i;window.MotionCheckAppearSync&&(i=window.MotionCheckAppearSync(this,t,a)),this.valueSubscriptions.set(t,()=>{r(),n(),i&&i(),a.owner&&a.stop()})}sortNodePosition(t){return!this.current||!this.sortInstanceNodePosition||this.type!==t.type?0:this.sortInstanceNodePosition(this.current,t.current)}updateFeatures(){let t="animation";for(t in da){let a=da[t];if(!a)continue;let{isEnabled:o,Feature:r}=a;if(!this.features[t]&&r&&o(this.props)&&(this.features[t]=new r(this)),this.features[t]){let n=this.features[t];n.isMounted?n.update():(n.mount(),n.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):ae()}getStaticValue(t){return this.latestValues[t]}setStaticValue(t,a){this.latestValues[t]=a}update(t,a){(t.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=t,this.prevPresenceContext=this.presenceContext,this.presenceContext=a;for(let o=0;o<av.length;o++){let r=av[o];this.propEventSubscriptions[r]&&(this.propEventSubscriptions[r](),delete this.propEventSubscriptions[r]);let n="on"+r,i=t[n];i&&(this.propEventSubscriptions[r]=this.on(r,i))}this.prevMotionValues=tv(this,this.scrapeMotionValuesFromProps(t,this.prevProps,this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue(),this.onUpdate&&this.onUpdate(this)}getProps(){return this.props}getVariant(t){return this.props.variants?this.props.variants[t]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(t){let a=this.getClosestVariantNode();if(a)return a.variantChildren&&a.variantChildren.add(t),()=>a.variantChildren.delete(t)}addValue(t,a){let o=this.values.get(t);a!==o&&(o&&this.removeValue(t),this.bindToMotionValue(t,a),this.values.set(t,a),this.latestValues[t]=a.get())}removeValue(t){this.values.delete(t);let a=this.valueSubscriptions.get(t);a&&(a(),this.valueSubscriptions.delete(t)),delete this.latestValues[t],this.removeValueFromRenderState(t,this.renderState)}hasValue(t){return this.values.has(t)}getValue(t,a){if(this.props.values&&this.props.values[t])return this.props.values[t];let o=this.values.get(t);return o===void 0&&a!==void 0&&(o=ma(a===null?void 0:a,{owner:this}),this.addValue(t,o)),o}readValue(t,a){var o;let r=this.latestValues[t]!==void 0||!this.current?this.latestValues[t]:(o=this.getBaseTargetFromProps(this.props,t))!==null&&o!==void 0?o:this.readValueFromInstance(this.current,t,this.options);return r!=null&&(typeof r=="string"&&(Tu(r)||ku(r))?r=parseFloat(r):!ev(r)&&Xe.test(a)&&(r=Mu(t,a)),this.setBaseTarget(t,Y(r)?r.get():r)),Y(r)?r.get():r}setBaseTarget(t,a){this.baseTarget[t]=a}getBaseTarget(t){var a;let{initial:o}=this.props,r;if(typeof o=="string"||typeof o=="object"){let i=Gr(this.props,o,(a=this.presenceContext)===null||a===void 0?void 0:a.custom);i&&(r=i[t])}if(o&&r!==void 0)return r;let n=this.getBaseTargetFromProps(this.props,t);return n!==void 0&&!Y(n)?n:this.initialValues[t]!==void 0&&r===void 0?void 0:this.baseTarget[t]}on(t,a){return this.events[t]||(this.events[t]=new to),this.events[t].add(a)}notify(t,...a){this.events[t]&&this.events[t].notify(...a)}};var wn=class extends id{constructor(){super(...arguments),this.KeyframeResolver=mn}sortInstanceNodePosition(t,a){return t.compareDocumentPosition(a)&2?1:-1}getBaseTargetFromProps(t,a){return t.style?t.style[a]:void 0}removeValueFromRenderState(t,{vars:a,style:o}){delete a[t],delete o[t]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);let{children:t}=this.props;Y(t)&&(this.childSubscription=t.on("change",a=>{this.current&&(this.current.textContent=`${a}`)}))}};function LS(e){return window.getComputedStyle(e)}var sd=class extends wn{constructor(){super(...arguments),this.type="html",this.renderInstance=ru}readValueFromInstance(t,a){if(rt.has(a)){let o=pn(a);return o&&o.default||0}else{let o=LS(t),r=(tu(a)?o.getPropertyValue(a):o[a])||0;return typeof r=="string"?r.trim():r}}measureInstanceViewportBox(t,{transformPagePoint:a}){return wp(t,a)}build(t,a,o){Qr(t,a,o.transformTemplate)}scrapeMotionValuesFromProps(t,a,o){return tn(t,a,o)}};var ld=class extends wn{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=ae}getBaseTargetFromProps(t,a){return t[a]}readValueFromInstance(t,a){if(rt.has(a)){let o=pn(a);return o&&o.default||0}return a=nu.has(a)?a:qr(a),t.getAttribute(a)}scrapeMotionValuesFromProps(t,a,o){return lu(t,a,o)}build(t,a,o){Zr(t,a,this.isSVGTag,o.transformTemplate)}renderInstance(t,a,o,r){iu(t,a,o,r)}mount(t){this.isSVGTag=Jr(t.tagName),super.mount(t)}};var rv=(e,t)=>Wr(e)?new ld(t):new sd(t,{allowProjection:e!==ov.Fragment});var nv=By({...N0,...Y1,...K1,...J1},rv);var we=ey(nv);var iv=H(R(),1);function Up(){!Sn.current&&nd();let[e]=(0,iv.useState)(Qo.current);return e}var dd=H(R());var sv=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),ud=(...e)=>e.filter((t,a,o)=>!!t&&t.trim()!==""&&o.indexOf(t)===a).join(" ").trim();var $i=H(R());var lv={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};var uv=(0,$i.forwardRef)(({color:e="currentColor",size:t=24,strokeWidth:a=2,absoluteStrokeWidth:o,className:r="",children:n,iconNode:i,...s},l)=>(0,$i.createElement)("svg",{ref:l,...lv,width:t,height:t,stroke:e,strokeWidth:o?Number(a)*24/Number(t):a,className:ud("lucide",r),...s},[...i.map(([d,f])=>(0,$i.createElement)(d,f)),...Array.isArray(n)?n:[n]]));var D=(e,t)=>{let a=(0,dd.forwardRef)(({className:o,...r},n)=>(0,dd.createElement)(uv,{ref:n,iconNode:t,className:ud(`lucide-${sv(e)}`,o),...r}));return a.displayName=`${e}`,a};var Ki=D("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);var uo=D("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);var kn=D("Bot",[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]]);var Xi=D("Building2",[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]]);var Nt=D("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);var fo=D("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);var Qi=D("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);var co=D("CircleHelp",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);var Zi=D("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);var Yi=D("Coins",[["circle",{cx:"8",cy:"8",r:"6",key:"3yglwk"}],["path",{d:"M18.09 10.37A6 6 0 1 1 10.34 18",key:"t5s6rm"}],["path",{d:"M7 6h1v4",key:"1obek4"}],["path",{d:"m16.71 13.88.7.71-2.82 2.82",key:"1rbuyh"}]]);var Ji=D("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);var Pn=D("Crown",[["path",{d:"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",key:"1vdc57"}],["path",{d:"M5 21h14",key:"11awu3"}]]);var po=D("Dices",[["rect",{width:"12",height:"12",x:"2",y:"10",rx:"2",ry:"2",key:"6agr2n"}],["path",{d:"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6",key:"1o487t"}],["path",{d:"M6 18h.01",key:"uhywen"}],["path",{d:"M10 14h.01",key:"ssrbsk"}],["path",{d:"M15 6h.01",key:"cblpky"}],["path",{d:"M18 9h.01",key:"2061c0"}]]);var es=D("Infinity",[["path",{d:"M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2 2.67 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.33-6 4Z",key:"1z0uae"}]]);var mo=D("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);var Zo=D("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]);var ts=D("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);var as=D("Minimize2",[["polyline",{points:"4 14 10 14 10 20",key:"11kfnr"}],["polyline",{points:"20 10 14 10 14 4",key:"rlmsce"}],["line",{x1:"14",x2:"21",y1:"10",y2:"3",key:"o5lafz"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);var os=D("Pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]);var rs=D("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);var ns=D("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);var is=D("Settings2",[["path",{d:"M20 7h-9",key:"3s1dr2"}],["path",{d:"M14 17H5",key:"gfn3mx"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]]);var ss=D("Share2",[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]]);var ls=D("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);var Yo=D("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);var ho=D("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);var Jo=D("UserMinus",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11",key:"1shjgl"}]]);var us=D("UserPlus",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["line",{x1:"19",x2:"19",y1:"8",y2:"14",key:"1bvyxn"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11",key:"1shjgl"}]]);var ds=D("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);var er=D("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);var fs=D("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);var cs=D("VolumeX",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]]);var go=D("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);var Mn=[{id:0,label:"Emerald",bgStart:"#E8F5EF",bgEnd:"#C8EBD9",skin:"#E9B996",shirt:"#16B879",hair:"#202823",style:"short"},{id:1,label:"Marigold",bgStart:"#FFF4DE",bgEnd:"#FFE2A8",skin:"#D79D76",shirt:"#FFBC42",hair:"#2A211C",style:"parted"},{id:2,label:"Crimson",bgStart:"#FDECEB",bgEnd:"#FAD0CE",skin:"#F0C8A8",shirt:"#E94B45",hair:"#3B2820",style:"bob"},{id:3,label:"Cobalt",bgStart:"#EBF2FC",bgEnd:"#CEE0F9",skin:"#C98A63",shirt:"#3B82F6",hair:"#1E2421",style:"curly"},{id:4,label:"Royal",bgStart:"#F4EEFC",bgEnd:"#E2D3F8",skin:"#E3B08E",shirt:"#8B5CF6",hair:"#2B1F1B",style:"bun"},{id:5,label:"Teal",bgStart:"#E8F8F5",bgEnd:"#C5EDE5",skin:"#B97B56",shirt:"#0F766E",hair:"#1C221F",style:"cap"},{id:6,label:"Amber",bgStart:"#FFF0E6",bgEnd:"#FAD7BF",skin:"#ECC0A0",shirt:"#F97316",hair:"#33241D",style:"short"},{id:7,label:"Forest",bgStart:"#ECF2F0",bgEnd:"#D1E0DB",skin:"#D29670",shirt:"#105A43",hair:"#202823",style:"parted"},{id:8,label:"Rose",bgStart:"#FCEEF4",bgEnd:"#F8D4E4",skin:"#F2CBB0",shirt:"#EC4899",hair:"#2C1E1A",style:"bob"},{id:9,label:"Olive",bgStart:"#F1F5EC",bgEnd:"#DAE6CD",skin:"#C4845E",shirt:"#65A30D",hair:"#1E2421",style:"curly"},{id:10,label:"Sky",bgStart:"#EBF6FA",bgEnd:"#CBE7F2",skin:"#E5B492",shirt:"#0284C7",hair:"#26201D",style:"cap"},{id:11,label:"Saffron",bgStart:"#FEF3E2",bgEnd:"#FBE0B8",skin:"#CE926B",shirt:"#D97706",hair:"#221B18",style:"bun"}],CS=["Arjun","Aarav","Riya","Kabir","Ananya","Dev","Ishaan","Meera","Vikram","Rohan","Priya"],IS=["Neha","Siddharth","Tara","Karan","Diya","Nikhil","Sanya","Varun","Aditi","Kunal","Sneha","Vivaan","Pooja","Harsh","Kavya","Manav"],tr={currency:"INR",startingCash:15e3,passStartBonus:1500,turnTimer:60,tradeSystem:!0,propertyAuctions:!0,auctionTimer:15,evenBuilding:!0,completeSetRequired:!0,mortgages:!0,doubleBaseRent:!0,winRule:"net",durationType:"timed",timedMinutes:30,fixedRounds:20,rentMultiplier:1,buildingCostMultiplier:1,collectRentWhileDetained:!0,extraTurnOnDoubles:!0,freeParkingJackpot:!1},dv="monopoly_so_player_v2";function SS(e){let t=(0,u.useRef)(null);return(0,u.useCallback)(o=>{if(e)try{let r=window.AudioContext||window.webkitAudioContext;t.current||(t.current=new r);let n=t.current;n.state==="suspended"&&n.resume();let i=n.currentTime,s=n.createOscillator(),l=n.createGain();s.connect(l),l.connect(n.destination),o==="click"||o==="toggle"?(s.type="sine",s.frequency.setValueAtTime(o==="click"?520:620,i),s.frequency.exponentialRampToValueAtTime(340,i+.055),l.gain.setValueAtTime(.055,i),l.gain.exponentialRampToValueAtTime(.001,i+.06),s.start(i),s.stop(i+.065)):o==="ready"?(s.type="triangle",s.frequency.setValueAtTime(440,i),s.frequency.exponentialRampToValueAtTime(660,i+.09),l.gain.setValueAtTime(.075,i),l.gain.exponentialRampToValueAtTime(.001,i+.14),s.start(i),s.stop(i+.15)):o==="join"?(s.type="sine",s.frequency.setValueAtTime(587.33,i),s.frequency.exponentialRampToValueAtTime(880,i+.08),l.gain.setValueAtTime(.025,i),l.gain.exponentialRampToValueAtTime(.001,i+.1),s.start(i),s.stop(i+.11)):o==="tick"?(s.type="sine",s.frequency.setValueAtTime(740,i),l.gain.setValueAtTime(.07,i),l.gain.exponentialRampToValueAtTime(.001,i+.12),s.start(i),s.stop(i+.13)):o==="start"&&[523.25,659.25,783.99,1046.5].forEach((d,f)=>{let c=n.createOscillator(),p=n.createGain();c.type="triangle",c.frequency.setValueAtTime(d,i+f*.07),p.gain.setValueAtTime(.07,i+f*.07),p.gain.exponentialRampToValueAtTime(.001,i+f*.07+.35),c.connect(p),p.connect(n.destination),c.start(i+f*.07),c.stop(i+f*.07+.36)})}catch{}},[e])}var fd=({avatarId:e,size:t=40,className:a=""})=>{let o=Mn[e%Mn.length],r=`av-bg-${o.id}-${t}`,n=`av-hd-${o.id}-${t}`;return u.default.createElement("svg",{width:t,height:t,viewBox:"0 0 48 48",fill:"none",className:`shrink-0 ${a}`,"aria-hidden":"true"},u.default.createElement("defs",null,u.default.createElement("linearGradient",{id:r,x1:"0",y1:"0",x2:"48",y2:"48",gradientUnits:"userSpaceOnUse"},u.default.createElement("stop",{stopColor:o.bgStart}),u.default.createElement("stop",{offset:"1",stopColor:o.bgEnd})),u.default.createElement("radialGradient",{id:n,cx:"0.38",cy:"0.32",r:"0.72"},u.default.createElement("stop",{stopColor:"#FFFFFF",stopOpacity:"0.28"}),u.default.createElement("stop",{offset:"1",stopColor:"#000000",stopOpacity:"0.08"}))),u.default.createElement("rect",{width:"48",height:"48",rx:"16",fill:`url(#${r})`}),u.default.createElement("rect",{x:"0.75",y:"0.75",width:"46.5",height:"46.5",rx:"15.25",stroke:"#FFFFFF",strokeOpacity:"0.75",strokeWidth:"1.5"}),u.default.createElement("path",{d:"M10 44C10 36.2 16.2 31.5 24 31.5C31.8 31.5 38 36.2 38 44V46H10V44Z",fill:o.shirt}),u.default.createElement("path",{d:"M19 32.2C20.5 34.4 22.1 35.3 24 35.3C25.9 35.3 27.5 34.4 29 32.2",stroke:"#FFFFFF",strokeOpacity:"0.4",strokeWidth:"1.8",strokeLinecap:"round"}),u.default.createElement("rect",{x:"20.5",y:"27.5",width:"7",height:"6",rx:"3",fill:o.skin}),u.default.createElement("circle",{cx:"14.5",cy:"21",r:"2.7",fill:o.skin}),u.default.createElement("circle",{cx:"33.5",cy:"21",r:"2.7",fill:o.skin}),u.default.createElement("circle",{cx:"24",cy:"20.5",r:"9.6",fill:o.skin}),u.default.createElement("circle",{cx:"24",cy:"20.5",r:"9.6",fill:`url(#${n})`}),o.style==="short"&&u.default.createElement("path",{d:"M14.4 19.2C14.4 13.2 18.6 9.8 24 9.8C29.4 9.8 33.6 13.2 33.6 19.2C32 16.3 28.8 14.8 24 14.8C19.2 14.8 16 16.3 14.4 19.2Z",fill:o.hair}),o.style==="parted"&&u.default.createElement("path",{d:"M14.3 19.8C14.2 13.1 18.7 9.6 24.4 9.6C29.8 9.6 33.7 13.4 33.6 19.4C31.8 16.8 28.4 15.6 25.1 14.6C22.4 13.8 18.6 15.2 14.3 19.8Z",fill:o.hair}),o.style==="curly"&&u.default.createElement("g",{fill:o.hair},u.default.createElement("circle",{cx:"16.5",cy:"15.2",r:"3.6"}),u.default.createElement("circle",{cx:"20.5",cy:"12",r:"4.1"}),u.default.createElement("circle",{cx:"25.5",cy:"11.6",r:"4.2"}),u.default.createElement("circle",{cx:"30",cy:"13.8",r:"3.8"}),u.default.createElement("circle",{cx:"32.2",cy:"17.2",r:"2.8"})),o.style==="bob"&&u.default.createElement("path",{d:"M13.5 24C13.5 14 17.8 9.6 24 9.6C30.2 9.6 34.5 14 34.5 24C34.5 26 33.4 27 32.6 26.8C32.4 21 31.8 15.5 24 15.5C16.2 15.5 15.6 21 15.4 26.8C14.6 27 13.5 26 13.5 24Z",fill:o.hair}),o.style==="bun"&&u.default.createElement("g",{fill:o.hair},u.default.createElement("circle",{cx:"24",cy:"9.2",r:"4.3"}),u.default.createElement("path",{d:"M14.4 19.5C14.4 13.3 18.7 10.2 24 10.2C29.3 10.2 33.6 13.3 33.6 19.5C31.5 16.5 28 15 24 15C20 15 16.5 16.5 14.4 19.5Z"})),o.style==="cap"&&u.default.createElement("g",null,u.default.createElement("path",{d:"M14.2 18C14.2 12.6 18.5 9.6 24 9.6C29.5 9.6 33.8 12.6 33.8 18H14.2Z",fill:o.shirt}),u.default.createElement("path",{d:"M14 17.4H35.5C36.6 17.4 37.3 18.2 37 19C36.7 19.8 35.8 20.1 34.5 20H14.2V17.4Z",fill:"#202823",fillOpacity:"0.22"})),u.default.createElement("circle",{cx:"20.6",cy:"21",r:"1.4",fill:"#202823"}),u.default.createElement("circle",{cx:"27.4",cy:"21",r:"1.4",fill:"#202823"}),u.default.createElement("circle",{cx:"21.0",cy:"20.5",r:"0.45",fill:"#FFFFFF"}),u.default.createElement("circle",{cx:"27.8",cy:"20.5",r:"0.45",fill:"#FFFFFF"}),u.default.createElement("circle",{cx:"18.2",cy:"23.5",r:"1.6",fill:"#E94B45",fillOpacity:"0.16"}),u.default.createElement("circle",{cx:"29.8",cy:"23.5",r:"1.6",fill:"#E94B45",fillOpacity:"0.16"}),u.default.createElement("path",{d:"M21.2 24.7C22.1 25.8 23.1 26.2 24 26.2C24.9 26.2 25.9 25.8 26.8 24.7",stroke:"#5A3928",strokeWidth:"1.4",strokeLinecap:"round"}))},Hp=()=>u.default.createElement("svg",{width:"34",height:"34",viewBox:"0 0 40 40",fill:"none",className:"drop-shadow-md -rotate-12 shrink-0"},u.default.createElement("defs",null,u.default.createElement("linearGradient",{id:"diceFace",x1:"4",y1:"4",x2:"36",y2:"36",gradientUnits:"userSpaceOnUse"},u.default.createElement("stop",{stopColor:"#FFFFFF"}),u.default.createElement("stop",{offset:"1",stopColor:"#EBE6DA"}))),u.default.createElement("rect",{x:"4",y:"6",width:"31",height:"31",rx:"8",fill:"#CFC8B8"}),u.default.createElement("rect",{x:"4",y:"3",width:"31",height:"31",rx:"8",fill:"url(#diceFace)",stroke:"#FFFFFF",strokeWidth:"1.2"}),u.default.createElement("circle",{cx:"12.5",cy:"11.5",r:"2.7",fill:"#202823"}),u.default.createElement("circle",{cx:"26.5",cy:"11.5",r:"2.7",fill:"#E94B45"}),u.default.createElement("circle",{cx:"19.5",cy:"18.5",r:"2.7",fill:"#202823"}),u.default.createElement("circle",{cx:"12.5",cy:"25.5",r:"2.7",fill:"#E94B45"}),u.default.createElement("circle",{cx:"26.5",cy:"25.5",r:"2.7",fill:"#202823"})),wS=({currency:e,isHost:t,change:a})=>{let o=[{name:"Chandigarh",x:204,y:66,color:"#0284C7",lx:211,ly:66},{name:"Delhi",x:210,y:80,color:"#E94B45",lx:218,ly:82},{name:"Jaipur",x:186,y:98,color:"#F97316",lx:152,ly:98},{name:"Ahmedabad",x:168,y:124,color:"#FFBC42",lx:112,ly:125},{name:"Kolkata",x:258,y:118,color:"#16B879",lx:266,ly:120},{name:"Mumbai",x:174,y:148,color:"#3B82F6",lx:129,ly:149},{name:"Pune",x:190,y:156,color:"#0284C7",lx:152,ly:164},{name:"Hyderabad",x:214,y:152,color:"#8B5CF6",lx:222,ly:153},{name:"Goa",x:182,y:174,color:"#14B8A6",lx:155,ly:179},{name:"Bengaluru",x:205,y:184,color:"#105A43",lx:151,ly:197},{name:"Chennai",x:227,y:179,color:"#E94B45",lx:234,ly:182},{name:"Kochi",x:196,y:202,color:"#F97316",lx:204,ly:207}];return u.default.createElement("div",{className:"relative w-full rounded-2xl bg-[#F3EFE4] border border-[#E8E4DA] overflow-hidden p-3 sm:p-3.5"},u.default.createElement("div",{className:"pointer-events-none absolute inset-0",style:{background:"radial-gradient(circle at 50% 48%, rgba(255,255,255,0.85) 0%, rgba(232,228,218,0.25) 100%)"}}),u.default.createElement("div",{className:"relative flex items-center justify-center"},u.default.createElement("svg",{viewBox:"0 0 420 262",className:"w-full h-auto max-h-[192px] drop-shadow-[0_14px_22px_rgba(7,61,49,0.16)]","aria-label":"India Edition property board preview"},u.default.createElement("defs",null,u.default.createElement("linearGradient",{id:"boardSurface",x1:"60",y1:"20",x2:"360",y2:"230",gradientUnits:"userSpaceOnUse"},u.default.createElement("stop",{stopColor:"#FAF7EF"}),u.default.createElement("stop",{offset:"1",stopColor:"#ECE6D5"})),u.default.createElement("linearGradient",{id:"indiaMapGrad",x1:"170",y1:"60",x2:"255",y2:"205",gradientUnits:"userSpaceOnUse"},u.default.createElement("stop",{stopColor:"#16B879",stopOpacity:"0.24"}),u.default.createElement("stop",{offset:"1",stopColor:"#105A43",stopOpacity:"0.12"})),u.default.createElement("linearGradient",{id:"goldCoin",x1:"0",y1:"0",x2:"1",y2:"1"},u.default.createElement("stop",{stopColor:"#FFE17D"}),u.default.createElement("stop",{offset:"1",stopColor:"#E69B1E"}))),u.default.createElement("polygon",{points:"210,254 386,152 210,50 34,152",fill:"#073D31",fillOpacity:"0.13"}),u.default.createElement("polygon",{points:"34,138 210,240 210,250 34,148",fill:"#105A43"}),u.default.createElement("polygon",{points:"386,138 210,240 210,250 386,148",fill:"#0A4735"}),u.default.createElement("polygon",{points:"210,34 386,136 210,238 34,136",fill:"url(#boardSurface)",stroke:"#105A43",strokeWidth:"3.5",strokeLinejoin:"round"}),u.default.createElement("polygon",{points:"210,58 342,136 210,214 78,136",fill:"#FAF7EF",stroke:"#D9D2C2",strokeWidth:"1.4"}),[0,1,2,3,4].map(r=>{let n=56+r*28,i=123-r*16.5,s=["#E94B45","#FFBC42","#16B879","#3B82F6","#8B5CF6"][r];return u.default.createElement("g",{key:`tl-${r}`},u.default.createElement("polygon",{points:`${n},${i} ${n+22},${i-13} ${n+38},${i-3.5} ${n+16},${i+9.5}`,fill:"#FFFFFF",stroke:"#DCD5C5",strokeWidth:"1"}),u.default.createElement("polygon",{points:`${n+10},${i+5.8} ${n+32},${i-7.2} ${n+38},${i-3.5} ${n+16},${i+9.5}`,fill:s}))}),[0,1,2,3,4].map(r=>{let n=232+r*28,i=209-r*16.5,s=["#105A43","#16B879","#E94B45","#FFBC42","#0284C7"][r];return u.default.createElement("g",{key:`br-${r}`},u.default.createElement("polygon",{points:`${n},${i} ${n+22},${i-13} ${n+38},${i-3.5} ${n+16},${i+9.5}`,fill:"#FFFFFF",stroke:"#DCD5C5",strokeWidth:"1"}),u.default.createElement("polygon",{points:`${n},${i} ${n+22},${i-13} ${n+28},${i-9.4} ${n+6},${i+3.6}`,fill:s}))}),[0,1,2,3,4].map(r=>{let n=232+r*28,i=54+r*16.5,s=["#F97316","#FFBC42","#16B879","#E94B45","#3B82F6"][r];return u.default.createElement("g",{key:`tr-${r}`},u.default.createElement("polygon",{points:`${n},${i} ${n+22},${i+13} ${n+6},${i+22.5} ${n-16},${i+9.5}`,fill:"#FFFFFF",stroke:"#DCD5C5",strokeWidth:"1"}),u.default.createElement("polygon",{points:`${n-10},${i+5.8} ${n+12},${i+18.8} ${n+6},${i+22.5} ${n-16},${i+9.5}`,fill:s}))}),[0,1,2,3,4].map(r=>{let n=68+r*28,i=150+r*16.5,s=["#8B5CF6","#3B82F6","#14B8A6","#FFBC42","#E94B45"][r];return u.default.createElement("g",{key:`bl-${r}`},u.default.createElement("polygon",{points:`${n},${i} ${n+22},${i+13} ${n+6},${i+22.5} ${n-16},${i+9.5}`,fill:"#FFFFFF",stroke:"#DCD5C5",strokeWidth:"1"}),u.default.createElement("polygon",{points:`${n},${i} ${n+22},${i+13} ${n+16},${i+16.6} ${n-6},${i+3.6}`,fill:s}))}),u.default.createElement("g",{transform:"translate(0, -2)"},u.default.createElement("path",{d:"M198 56 L216 56 L225 74 L220 90 L242 104 L268 110 L262 126 L248 134 L240 156 L228 178 L212 206 L196 206 L186 176 L176 154 L164 134 L158 120 L174 106 L186 94 L192 72 Z",fill:"url(#indiaMapGrad)",stroke:"#105A43",strokeOpacity:"0.48",strokeWidth:"1.5",strokeLinejoin:"round"}),u.default.createElement("path",{d:"M204 66 L210 80 L186 98 L168 124 L174 148 L190 156 L214 152 L258 118 M174 148 L182 174 L196 202 L205 184 L227 179 L214 152 M210 80 L258 118",stroke:"#105A43",strokeOpacity:"0.28",strokeWidth:"1.1",strokeDasharray:"3 3",fill:"none"}),o.map(r=>u.default.createElement("circle",{key:r.name,cx:r.x,cy:r.y,r:"3.1",fill:"#FFFFFF",stroke:r.color,strokeWidth:"2"}))),u.default.createElement("g",{fontFamily:"Plus Jakarta Sans, sans-serif",fontWeight:"700",fontSize:"8",fill:"#202823",fillOpacity:"0.86"},o.map(r=>u.default.createElement("text",{key:`lbl-${r.name}`,x:r.lx,y:r.ly},r.name))),u.default.createElement("g",{transform:"translate(108, 86)"},u.default.createElement("polygon",{points:"0,8 9,3 18,8 9,13",fill:"#16B879"}),u.default.createElement("polygon",{points:"0,8 9,13 9,20 0,15",fill:"#109662"}),u.default.createElement("polygon",{points:"9,13 18,8 18,15 9,20",fill:"#0D7A50"}),u.default.createElement("polygon",{points:"-1,8 9,1 19,8 9,12",fill:"#22D48E"})),u.default.createElement("g",{transform:"translate(284, 150)"},u.default.createElement("polygon",{points:"0,10 12,3 24,10 12,17",fill:"#E94B45"}),u.default.createElement("polygon",{points:"0,10 12,17 12,28 0,21",fill:"#C93A35"}),u.default.createElement("polygon",{points:"12,17 24,10 24,21 12,28",fill:"#A92E2A"}),u.default.createElement("polygon",{points:"-1,10 12,1 25,10 12,16",fill:"#F26963"})),u.default.createElement("g",{transform:"translate(292, 74)"},u.default.createElement("rect",{x:"0",y:"2",width:"18",height:"18",rx:"4",fill:"#CFC8B8"}),u.default.createElement("rect",{x:"0",y:"0",width:"18",height:"18",rx:"4",fill:"#FFFFFF",stroke:"#E8E4DA",strokeWidth:"1"}),u.default.createElement("circle",{cx:"5.5",cy:"5.5",r:"1.4",fill:"#202823"}),u.default.createElement("circle",{cx:"12.5",cy:"12.5",r:"1.4",fill:"#202823"}),u.default.createElement("circle",{cx:"9",cy:"9",r:"1.4",fill:"#E94B45"})),u.default.createElement("g",{transform:"translate(313, 86) rotate(14)"},u.default.createElement("rect",{x:"0",y:"2",width:"16",height:"16",rx:"4",fill:"#CFC8B8"}),u.default.createElement("rect",{x:"0",y:"0",width:"16",height:"16",rx:"4",fill:"#FFFFFF",stroke:"#E8E4DA",strokeWidth:"1"}),u.default.createElement("circle",{cx:"5",cy:"5",r:"1.3",fill:"#202823"}),u.default.createElement("circle",{cx:"11",cy:"5",r:"1.3",fill:"#202823"}),u.default.createElement("circle",{cx:"5",cy:"11",r:"1.3",fill:"#202823"}),u.default.createElement("circle",{cx:"11",cy:"11",r:"1.3",fill:"#202823"})),u.default.createElement("circle",{cx:"104",cy:"166",r:"6.5",fill:"url(#goldCoin)",stroke:"#FFFFFF",strokeWidth:"1.2"}))),u.default.createElement("div",{className:"mt-1.5 pt-2 border-t border-[#E8E4DA] flex items-center justify-between px-1"},u.default.createElement("div",{className:"flex items-center gap-2"},u.default.createElement("span",{className:"inline-flex h-2 w-2 rounded-full bg-[#16B879] ring-4 ring-[#16B879]/15"}),u.default.createElement("span",{className:"font-bold text-[13.5px] text-[#202823] tracking-tight"},"India Edition")),u.default.createElement("select",{"aria-label":"Game currency",className:"currency",disabled:!t,value:e,onChange:r=>a(r.target.value)},u.default.createElement("option",{value:"INR"},"\\u20B9 Indian Rupee"),u.default.createElement("option",{value:"USD"},"$ US Dollar"))))},kS=({symbol:e})=>u.default.createElement("div",{className:"pointer-events-none fixed inset-0 overflow-hidden z-0 hidden sm:block","aria-hidden":"true"},u.default.createElement("div",{className:"absolute top-[9%] left-[4%] animate-float-slow opacity-90"},u.default.createElement("svg",{width:"64",height:"64",viewBox:"0 0 64 64",fill:"none",className:"drop-shadow-[0_18px_22px_rgba(0,0,0,0.35)] -rotate-12"},u.default.createElement("rect",{x:"8",y:"13",width:"44",height:"44",rx:"11",fill:"#C9C2B3"}),u.default.createElement("rect",{x:"8",y:"8",width:"44",height:"44",rx:"11",fill:"#FFFFFF"}),u.default.createElement("circle",{cx:"20",cy:"20",r:"3.6",fill:"#202823"}),u.default.createElement("circle",{cx:"40",cy:"20",r:"3.6",fill:"#202823"}),u.default.createElement("circle",{cx:"30",cy:"30",r:"3.6",fill:"#E94B45"}),u.default.createElement("circle",{cx:"20",cy:"40",r:"3.6",fill:"#202823"}),u.default.createElement("circle",{cx:"40",cy:"40",r:"3.6",fill:"#202823"}))),u.default.createElement("div",{className:"absolute bottom-[12%] left-[5%] animate-float-med opacity-90"},u.default.createElement("svg",{width:"58",height:"58",viewBox:"0 0 58 58",fill:"none",className:"drop-shadow-[0_16px_20px_rgba(0,0,0,0.35)]"},u.default.createElement("polygon",{points:"8,28 29,14 50,28 29,40",fill:"#16B879"}),u.default.createElement("polygon",{points:"8,28 29,40 29,52 8,40",fill:"#109662"}),u.default.createElement("polygon",{points:"29,40 50,28 50,40 29,52",fill:"#0B744B"}),u.default.createElement("polygon",{points:"6,28 29,11 52,28 29,37",fill:"#27DC95"}))),u.default.createElement("div",{className:"absolute top-[11%] right-[4.5%] animate-float-med opacity-90"},u.default.createElement("svg",{width:"62",height:"62",viewBox:"0 0 62 62",fill:"none",className:"drop-shadow-[0_18px_22px_rgba(0,0,0,0.35)] rotate-6"},u.default.createElement("polygon",{points:"9,26 31,12 53,26 31,39",fill:"#E94B45"}),u.default.createElement("polygon",{points:"9,26 31,39 31,53 9,40",fill:"#C63631"}),u.default.createElement("polygon",{points:"31,39 53,26 53,40 31,53",fill:"#9E2824"}),u.default.createElement("polygon",{points:"7,26 31,9 55,26 31,36",fill:"#F66E68"}))),u.default.createElement("div",{className:"absolute top-[49%] right-[2.8%] animate-float-slow opacity-90"},u.default.createElement("svg",{width:"52",height:"52",viewBox:"0 0 52 52",fill:"none",className:"drop-shadow-[0_16px_18px_rgba(0,0,0,0.35)] -rotate-6"},u.default.createElement("defs",null,u.default.createElement("linearGradient",{id:"ambientCoin",x1:"6",y1:"6",x2:"46",y2:"46",gradientUnits:"userSpaceOnUse"},u.default.createElement("stop",{stopColor:"#FFE89C"}),u.default.createElement("stop",{offset:"0.55",stopColor:"#FFBC42"}),u.default.createElement("stop",{offset:"1",stopColor:"#C98314"}))),u.default.createElement("circle",{cx:"26",cy:"28",r:"19",fill:"#A66A0D"}),u.default.createElement("circle",{cx:"26",cy:"24",r:"19",fill:"url(#ambientCoin)"}),u.default.createElement("circle",{cx:"26",cy:"24",r:"13.5",stroke:"#FFF2C2",strokeOpacity:"0.8",strokeWidth:"1.6"}),u.default.createElement("text",{x:"26",y:"30",textAnchor:"middle",fill:"#8C5407",fontSize:"18",fontWeight:"800",fontFamily:"Plus Jakarta Sans, sans-serif"},e))),u.default.createElement("div",{className:"absolute bottom-[10%] right-[5.5%] animate-float-slow opacity-85"},u.default.createElement("svg",{width:"56",height:"56",viewBox:"0 0 56 56",fill:"none",className:"drop-shadow-[0_16px_20px_rgba(0,0,0,0.35)] rotate-12"},u.default.createElement("rect",{x:"8",y:"12",width:"38",height:"38",rx:"10",fill:"#BFC7C3"}),u.default.createElement("rect",{x:"8",y:"7",width:"38",height:"38",rx:"10",fill:"#F4F6F5"}),u.default.createElement("circle",{cx:"19",cy:"18",r:"3.1",fill:"#202823"}),u.default.createElement("circle",{cx:"35",cy:"34",r:"3.1",fill:"#202823"}))),u.default.createElement("div",{className:"absolute top-[52%] left-[2.8%] animate-float-med opacity-80"},u.default.createElement("svg",{width:"40",height:"40",viewBox:"0 0 40 40",fill:"none",className:"drop-shadow-[0_12px_16px_rgba(0,0,0,0.35)] rotate-12"},u.default.createElement("circle",{cx:"20",cy:"22",r:"14",fill:"#A66A0D"}),u.default.createElement("circle",{cx:"20",cy:"18",r:"14",fill:"#FFBC42"}),u.default.createElement("circle",{cx:"20",cy:"18",r:"10",stroke:"#FFF2C2",strokeOpacity:"0.7",strokeWidth:"1.2"})))),ps=({label:e,helper:t,checked:a,disabled:o,onChange:r})=>u.default.createElement("button",{type:"button",disabled:o,onClick:()=>!o&&r(!a),className:`w-full flex items-center justify-between gap-2 rounded-xl border border-[#E8E4DA] bg-white px-3 py-2 text-left transition-all min-h-[44px] ${o?"opacity-75 cursor-not-allowed bg-[#F8F6F0]":"hover:border-[#D5CFC2] cursor-pointer active:translate-y-[1px]"}`},u.default.createElement("div",{className:"min-w-0"},u.default.createElement("div",{className:"text-[12.5px] font-bold text-[#202823] flex items-center gap-1.5"},u.default.createElement("span",{className:"truncate"},e),o&&u.default.createElement(mo,{className:"w-3 h-3 text-[#9AA29D] shrink-0"})),t&&u.default.createElement("p",{className:"text-[11px] font-medium text-[#7C847F] leading-tight mt-0.5 truncate"},t)),u.default.createElement("span",{className:`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-200 ${a?"bg-[#16B879]":"bg-[#D8D3C8]"}`},u.default.createElement("span",{className:`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${a?"translate-x-[18px]":"translate-x-[3px]"}`}))),ya=({label:e,description:t,checked:a,disabled:o,onChange:r})=>u.default.createElement("div",{className:"flex items-start justify-between gap-4 py-2.5"},u.default.createElement("div",{className:"min-w-0"},u.default.createElement("div",{className:"text-[13.5px] font-bold text-white flex items-center gap-1.5"},e,o&&u.default.createElement(mo,{className:"w-3 h-3 text-slate-500"})),u.default.createElement("p",{className:"text-[12px] text-slate-400 leading-snug mt-0.5"},t)),u.default.createElement("button",{type:"button",disabled:o,onClick:()=>!o&&r(!a),"aria-label":e,className:`relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 ${a?"bg-[#FFBC42]":"bg-slate-700"} ${o?"opacity-60 cursor-not-allowed":"cursor-pointer"}`},u.default.createElement("span",{className:`inline-block h-4 w-4 transform rounded-full bg-[#0F172A] shadow-sm transition-transform duration-200 ${a?"translate-x-[24px]":"translate-x-[4px]"}`}))),Qe=({active:e,disabled:t,onClick:a,children:o})=>u.default.createElement("button",{type:"button",disabled:t,onClick:a,className:`px-3 py-1.5 rounded-xl text-[12.5px] font-bold border transition-all min-h-[36px] ${e?"bg-[#FFBC42] text-[#0F172A] border-[#FFBC42] shadow-[0_0_0_1px_rgba(255,188,66,0.4)]":"bg-slate-800/70 text-slate-200 border-slate-700 hover:border-slate-500"} ${t?"opacity-65 cursor-not-allowed":"cursor-pointer active:translate-y-[1px]"}`},o);function _p({mode:e,back:t}){let a=Up(),[o]=(0,u.useState)(Ex),[r,n]=(0,u.useState)(o?.gameMode||{mode:e,base:0,edits:{}}),[i]=(0,u.useState)(Nx),[s,l]=(0,u.useState)(null),[d,f]=(0,u.useState)(!1),[c,p]=(0,u.useState)(()=>{try{let x=localStorage.getItem(dv);if(x)return JSON.parse(x)}catch{}return{id:"player-me",name:"Host",avatarId:0}});(0,u.useEffect)(()=>{try{localStorage.setItem(dv,JSON.stringify(c))}catch{}},[c]);let[y,L]=(0,u.useState)(null),[v,P]=(0,u.useState)(()=>{if(o?.players?.some(ue=>ue.id===c.id))return Si(o.players.map(ue=>({...ue,isHost:ue.id===c.id})));let x=Date.now()-6e4,b={id:c.id,name:c.name,avatarId:c.avatarId,isReady:!0,isHost:!0,joinedAt:x},$=CS.map((ue,wa)=>({id:`p-${wa+1}`,name:ue,avatarId:(wa+1)%Mn.length,isReady:wa<7,isHost:!1,joinedAt:x+(wa+1)*1e3}));return Si([b,...$])}),[m,h]=(0,u.useState)(o?.rules||(e===0?{...tr,durationType:"fixed_rounds",fixedRounds:5}:e===1?{...tr,durationType:"fixed_rounds",fixedRounds:20}:tr)),g=m.currency||"INR",C=g==="USD"?"$":"\\u20B9",I=x=>C+x.toLocaleString(g==="USD"?"en-US":"en-IN"),[S,k]=(0,u.useState)(tr),[M,V]=(0,u.useState)(!1),[B,xe]=(0,u.useState)(!1),[pe,ze]=(0,u.useState)(!1),[it,xo]=(0,u.useState)(!1),[st,le]=(0,u.useState)(o?.sound??!0),[qe,Ee]=(0,u.useState)(!1),[ke,Be]=(0,u.useState)(!1),[yo,vo]=(0,u.useState)(!1),[ar,Xt]=(0,u.useState)("players"),[La,or]=(0,u.useState)(""),[Tn,bn]=(0,u.useState)(null),[A,me]=(0,u.useState)(!1),[Ca,Lo]=(0,u.useState)(c.name),rr=(0,u.useRef)(null),[Le,Ze]=(0,u.useState)("idle"),[kt,Gp]=(0,u.useState)(3),Pe=SS(st),Ia=(0,u.useCallback)(x=>{bn(x),setTimeout(()=>{bn(b=>b===x?null:b)},2600)},[]),Re=(0,u.useMemo)(()=>v.find(x=>x.id===c.id)||v[0],[v,c.id]),Co=(0,u.useMemo)(()=>v.filter(x=>x.id!==c.id),[v,c.id]),mv=(0,u.useMemo)(()=>{if(!La.trim()||v.length<=15)return Co;let x=La.toLowerCase();return Co.filter(b=>b.name.toLowerCase().includes(x))},[Co,La,v.length]),ms=(0,u.useMemo)(()=>v.filter(x=>x.isReady).length,[v]),U=Re?.isHost??!1,$p=U&&v.length>=2&&ms>=2&&Re.isReady;(0,u.useEffect)(()=>{A&&rr.current&&(rr.current.focus(),rr.current.select())},[A]),(0,u.useEffect)(()=>{Bx({players:v,rules:m,gameMode:r,sound:st})},[v,m,st,r]),(0,u.useEffect)(()=>{if(Le!=="loading")return;let x=setTimeout(()=>{try{Ox(v.filter(b=>b.isReady),{...m,gameMode:r},st)}catch{Ze("idle"),Ia("Allow browser storage to start a match.")}},1100);return()=>clearTimeout(x)},[Le,v,m,st,r]),(0,u.useEffect)(()=>{let x=()=>Ee(!!document.fullscreenElement),b=$=>{$.key==="Escape"&&(M&&$.preventDefault(),V(!1),Be(!1),vo(!1),l(null),Ze("idle"))};return document.addEventListener("fullscreenchange",x),window.addEventListener("keydown",b),()=>{document.removeEventListener("fullscreenchange",x),window.removeEventListener("keydown",b)}},[M]),(0,u.useEffect)(()=>{if(Le!=="countdown")return;if(Pe("tick"),kt<=1){let b=setTimeout(()=>{Ze("loading"),Pe("start")},900);return()=>clearTimeout(b)}let x=setTimeout(()=>Gp(b=>b-1),900);return()=>clearTimeout(x)},[Le,kt,Pe]);let Kp=()=>{let x=Ca.replace(/[^\\p{L}\\p{M}\\p{N} ._\'-]/gu,"").trim().slice(0,20);x.length>0?(p(b=>({...b,name:x})),P(b=>b.map($=>$.id===c.id?{...$,name:x}:$)),Pe("click")):Lo(Re.name),me(!1)},hv=x=>{Pe("click"),p(b=>({...b,avatarId:x})),P(b=>b.map($=>$.id===c.id?{...$,avatarId:x}:$)),vo(!1)},gv=()=>{Pe("ready"),P(x=>x.map(b=>b.id===c.id?{...b,isReady:!b.isReady}:b))},xv=()=>{!$p||Le!=="idle"||i&&!confirm("Replace your saved match with a new game?")||(Gp(3),Ze("countdown"))},yv=()=>{Pe("click"),f(!0)},vv=()=>{let x=Co.slice(0,2);for(;x.length<2;)x.push({name:["Arjun","Riya"][x.length],avatarId:x.length+1,id:"solo-"+x.length,isHost:!1,isReady:!0,joinedAt:Date.now()});P(Si([{...Re,isReady:!0,isHost:!0},...x.map(b=>({...b,bot:!0,isReady:!0,isHost:!1}))])),Ia("Solo setup \\xB7 2 computer players")},Lv=()=>{let x=IS.filter(ue=>!v.some(wa=>wa.name===ue)),b=x.length>0?x[Math.floor(Math.random()*x.length)]:`Guest${v.length+1}`,$={id:`p-sim-${Date.now()}`,name:b,avatarId:Math.floor(Math.random()*Mn.length),isReady:!0,isHost:!1,joinedAt:Date.now()};P(ue=>Si([...ue,$])),Pe("join"),Ia(`${b} joined the lobby`)},Cv=()=>{let x=Co[Co.length-1];x&&(P(b=>{let $=b.filter(ue=>ue.id!==x.id);return x.isHost&&$.length>0?$.map((ue,wa)=>({...ue,isHost:wa===0})):$}),Pe("click"),Ia(`${x.name} left the lobby`))},Sa=(x,b)=>{U&&(Pe("toggle"),h($=>({...$,[x]:b})))},Iv=()=>{Pe("click"),k(m),ze(![1e4,15e3,2e4,25e3].includes(m.startingCash)),xo(![1e3,1500,2e3,2500].includes(m.passStartBonus)),V(!0)},Sv=()=>{if(!U){V(!1);return}if(!Number.isSafeInteger(S.startingCash)||S.startingCash<1e3||S.startingCash>1e7||!Number.isSafeInteger(S.passStartBonus)||S.passStartBonus<200||S.passStartBonus>1e7)return Ia("Use whole amounts. Minimum cash "+I(1e3)+" and bonus "+I(200)+". Maximum "+I(1e7)+".");h(S),V(!1),Pe("ready"),Ia("Match rules updated")},wv=()=>{U&&(Pe("click"),k({...tr,currency:g}),ze(!1),xo(!1))},kv=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Ia("Full screen unavailable in this browser")}},Pv=u.default.createElement("label",{className:"matchLength"},u.default.createElement("span",null,"Match length"),u.default.createElement("select",{"aria-label":"Match length",disabled:!U,value:m.durationType==="fixed_rounds"?"r"+m.fixedRounds:m.durationType==="timed"?"t"+m.timedMinutes:"last",onChange:x=>{let b=x.target.value;h($=>b==="last"?{...$,durationType:"last_standing"}:b[0]==="r"?{...$,durationType:"fixed_rounds",fixedRounds:Number(b.slice(1))}:{...$,durationType:"timed",timedMinutes:Number(b.slice(1))})}},u.default.createElement("optgroup",{label:"Fixed rounds"},[5,10,20,30,50].map(x=>u.default.createElement("option",{key:x,value:"r"+x},x," rounds"))),u.default.createElement("optgroup",{label:"Time limit"},[15,30,45,60].map(x=>u.default.createElement("option",{key:x,value:"t"+x},x," min"))),u.default.createElement("option",{value:"last"},"Last standing")));return d?u.default.createElement("div",{className:"min-h-screen grid place-items-center bg-[#073D31]"},u.default.createElement("div",{className:"rounded-3xl p-7 bg-[#FAF7EF] text-center"},u.default.createElement("h1",{className:"font-extrabold text-3xl"},"Monopoly",u.default.createElement("span",{className:"text-[#16B879]"},".so")),u.default.createElement("button",{className:"mt-5 rounded-xl px-6 py-3 bg-[#FFBC42] font-bold",onClick:()=>f(!1)},"Rejoin lobby"))):u.default.createElement("div",{className:"theme"+e+" room relative min-h-screen w-full overflow-x-hidden flex items-center justify-center p-2.5 sm:p-5 lg:p-6 bg-[#073D31] text-[#202823] font-[\'Plus_Jakarta_Sans\',sans-serif] select-none"},u.default.createElement("style",null,`\n\n        .felt-bg {\n          background-color: #073D31;\n          background-image:\n            radial-gradient(circle at 50% 42%, rgba(16, 90, 67, 0.72) 0%, rgba(7, 61, 49, 0.96) 68%),\n            repeating-radial-gradient(circle at 0 0, rgba(255,255,255,0.015) 0, rgba(255,255,255,0.015) 1px, transparent 1px, transparent 4px);\n        }\n\n        @keyframes floatSlow {\n          0%, 100% { transform: translateY(0px) rotate(0deg); }\n          50% { transform: translateY(-10px) rotate(3deg); }\n        }\n        @keyframes floatMed {\n          0%, 100% { transform: translateY(0px) rotate(0deg); }\n          50% { transform: translateY(-14px) rotate(-3deg); }\n        }\n        .animate-float-slow { animation: floatSlow 7.5s ease-in-out infinite; }\n        .animate-float-med { animation: floatMed 6s ease-in-out infinite; }\n        @media (prefers-reduced-motion: reduce) {\n          .animate-float-slow, .animate-float-med { animation: none; }\n        }\n\n        .custom-scroll::-webkit-scrollbar { width: 6px; }\n        .custom-scroll::-webkit-scrollbar-track { background: transparent; }\n        .custom-scroll::-webkit-scrollbar-thumb { background: #DDD7CA; border-radius: 9999px; }\n        .custom-scroll::-webkit-scrollbar-thumb:hover { background: #C7C0B1; }\n\n        .dark-scroll::-webkit-scrollbar { width: 6px; }\n        .dark-scroll::-webkit-scrollbar-track { background: transparent; }\n        .dark-scroll::-webkit-scrollbar-thumb { background: #334155; border-radius: 9999px; }\n      `),u.default.createElement("div",{className:"felt-bg fixed inset-0 z-0"}),u.default.createElement(kS,{symbol:C}),u.default.createElement(we.main,{initial:a?!1:{opacity:0,y:16,scale:.985},animate:{opacity:1,y:0,scale:1},transition:{duration:.35,ease:[.22,1,.36,1]},className:"relative z-10 w-full max-w-[1100px] rounded-[24px] sm:rounded-[28px] bg-[#FAF7EF] shadow-[0_32px_80px_rgba(3,24,19,0.52),inset_0_1px_0_rgba(255,255,255,0.9)] border border-white/60 p-4 sm:p-7 lg:p-8 flex flex-col gap-5"},u.default.createElement("header",{className:"relative flex flex-col items-center justify-center pt-0.5 pb-0.5"},u.default.createElement("div",{className:"absolute right-0 top-0 flex items-center gap-1.5"},u.default.createElement("button",{type:"button",onClick:()=>le(x=>!x),title:st?"Mute sound":"Unmute sound","aria-label":"Toggle sound",className:"h-9 w-9 rounded-xl bg-white border border-[#E8E4DA] flex items-center justify-center text-[#5A635E] hover:text-[#202823] hover:border-[#D3CCC0] transition-all active:translate-y-[1px] shadow-sm cursor-pointer"},st?u.default.createElement(fs,{className:"w-4 h-4"}):u.default.createElement(cs,{className:"w-4 h-4"})),u.default.createElement("button",{type:"button",onClick:()=>{Pe("click"),Be(!0)},title:"How to play","aria-label":"How to play",className:"h-9 w-9 rounded-xl bg-white border border-[#E8E4DA] flex items-center justify-center text-[#5A635E] hover:text-[#202823] hover:border-[#D3CCC0] transition-all active:translate-y-[1px] shadow-sm cursor-pointer"},u.default.createElement(co,{className:"w-4 h-4"})),u.default.createElement("button",{type:"button",onClick:kv,title:"Toggle fullscreen","aria-label":"Toggle fullscreen",className:"hidden sm:flex h-9 w-9 rounded-xl bg-white border border-[#E8E4DA] items-center justify-center text-[#5A635E] hover:text-[#202823] hover:border-[#D3CCC0] transition-all active:translate-y-[1px] shadow-sm cursor-pointer"},qe?u.default.createElement(as,{className:"w-4 h-4"}):u.default.createElement(ts,{className:"w-4 h-4"}))),u.default.createElement("div",{className:"flex items-center gap-2.5 pr-20 sm:pr-0 max-[380px]:scale-90"},u.default.createElement(Hp,null),u.default.createElement("h1",{className:"text-[23px] sm:text-[34px] font-extrabold tracking-[-0.03em] text-[#202823] leading-none"},"Monopoly",u.default.createElement("span",{className:"text-[#16B879]"},".so"))),u.default.createElement("div",{className:"hidden"},u.default.createElement("span",{className:"relative flex h-2.5 w-2.5"},u.default.createElement("span",{className:"animate-ping absolute inline-flex h-full w-full rounded-full bg-[#16B879] opacity-60"}),u.default.createElement("span",{className:"relative inline-flex rounded-full h-2.5 w-2.5 bg-[#16B879]"})),u.default.createElement("span",null,qt[e]," lobby \\xB7 ",ms," ready"))),u.default.createElement("div",{className:"roomBar friendBar"},u.default.createElement("strong",null,qt[e]," lobby"),u.default.createElement("button",{className:"onlineBtn joinFriends",onClick:t},"Online rooms")),u.default.createElement("div",{className:"mobileTabs flex lg:hidden rounded-xl bg-[#EFEBE0] p-1 gap-1"},u.default.createElement("button",{type:"button",onClick:()=>{Pe("click"),Xt("players")},className:`flex-1 min-h-[44px] rounded-lg text-[13px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${ar==="players"?"bg-white text-[#202823] shadow-sm":"text-[#7C847F]"}`},u.default.createElement(er,{className:"w-4 h-4"}),"Players (",v.length,")"),u.default.createElement("button",{type:"button",onClick:()=>{Pe("click"),Xt("settings")},className:`flex-1 min-h-[44px] rounded-lg text-[13px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${ar==="settings"?"bg-white text-[#202823] shadow-sm":"text-[#7C847F]"}`},u.default.createElement(Yo,{className:"w-4 h-4"}),"Quick Settings")),u.default.createElement("div",{className:"grid grid-cols-1 lg:grid-cols-[52fr_48fr] gap-6 items-start"},u.default.createElement("section",{className:`flex flex-col gap-3 min-w-0 ${ar!=="players"?"hidden lg:flex":"flex"}`},u.default.createElement("div",{className:"flex items-center justify-between px-0.5"},u.default.createElement("h2",{className:"text-[16px] font-extrabold text-[#202823] tracking-tight"},"Players"),u.default.createElement("div",{className:"flex items-center gap-1.5 text-[12.5px] font-bold text-[#105A43] bg-[#E8F5EF] px-2.5 py-1 rounded-full"},u.default.createElement("span",{className:"h-2 w-2 rounded-full bg-[#16B879]"}),u.default.createElement("span",null,v.length," in lobby"))),u.default.createElement("div",{className:`relative rounded-2xl bg-white p-3 flex items-center gap-3 shadow-[0_6px_18px_rgba(32,40,35,0.06)] transition-all ${Re.isHost?"border-2 border-[#FFBC42]/80 bg-[#FFFDF7]":"border-2 border-[#16B879]/60"}`},u.default.createElement("div",{className:"relative"},u.default.createElement("button",{type:"button",onClick:()=>{Pe("click"),vo(x=>!x)},title:"Change avatar",className:"group relative rounded-[16px] focus:outline-none focus:ring-2 focus:ring-[#16B879] cursor-pointer block"},u.default.createElement(fd,{avatarId:Re.avatarId,size:46}),u.default.createElement("span",{className:"absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-[#202823] text-white flex items-center justify-center border-2 border-white shadow-sm group-hover:scale-110 transition-transform"},u.default.createElement(ho,{className:"w-2.5 h-2.5"}))),u.default.createElement(la,null,yo&&u.default.createElement(we.div,{initial:{opacity:0,scale:.92,y:6},animate:{opacity:1,scale:1,y:0},exit:{opacity:0,scale:.94,y:4},transition:{duration:.16},className:"absolute left-0 top-[56px] z-30 w-[236px] rounded-2xl bg-white border border-[#E8E4DA] shadow-[0_18px_40px_rgba(7,61,49,0.22)] p-3"},u.default.createElement("div",{className:"flex items-center justify-between mb-2"},u.default.createElement("span",{className:"text-[12px] font-extrabold text-[#202823]"},"Choose Avatar"),u.default.createElement("button",{type:"button",onClick:()=>vo(!1),className:"text-[#7C847F] hover:text-[#202823] cursor-pointer"},u.default.createElement(go,{className:"w-3.5 h-3.5"}))),u.default.createElement("div",{className:"grid grid-cols-4 gap-2"},Mn.map(x=>u.default.createElement("button",{key:x.id,type:"button",onClick:()=>hv(x.id),title:x.label,className:`rounded-xl p-0.5 transition-all cursor-pointer ${Re.avatarId===x.id?"ring-2 ring-[#16B879] scale-105":"hover:scale-105"}`},u.default.createElement(fd,{avatarId:x.id,size:42}))))))),u.default.createElement("div",{className:"flex-1 min-w-0"},u.default.createElement("div",{className:"flex items-center gap-1.5 flex-wrap"},A?u.default.createElement("input",{ref:rr,type:"text",value:Ca,maxLength:20,onChange:x=>Lo(x.target.value),onBlur:Kp,onKeyDown:x=>{x.key==="Enter"&&Kp(),x.key==="Escape"&&(Lo(Re.name),me(!1))},"aria-label":"Edit display name",className:"w-full sm:w-40 rounded-lg border border-[#16B879] bg-white px-2 py-0.5 text-[14.5px] font-bold text-[#202823] focus:outline-none focus:ring-2 focus:ring-[#16B879]/25"}):u.default.createElement("button",{type:"button",onClick:()=>{Lo(Re.name),me(!0)},title:"Click to edit your name",className:"group flex items-center gap-1.5 text-left cursor-pointer min-w-0"},u.default.createElement("span",{className:"font-extrabold text-[15px] text-[#202823] truncate max-w-[125px] sm:max-w-[160px]"},Re.name),u.default.createElement(os,{className:"w-3.5 h-3.5 text-[#7C847F] group-hover:text-[#16B879] transition-colors shrink-0"})),u.default.createElement("span",{className:"px-1.5 py-0.5 rounded-md bg-[#E8F5EF] text-[#105A43] text-[10px] font-extrabold tracking-wide"},"YOU"),Re.isHost&&u.default.createElement("span",{className:"inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-[#FFF3D6] text-[#B47800] text-[10px] font-extrabold tracking-wide"},u.default.createElement(Pn,{className:"w-2.5 h-2.5 fill-[#FFBC42] text-[#D99100]"}),"HOST")),u.default.createElement("p",{className:"text-[11.5px] font-medium text-[#7C847F] mt-0.5"},"Tap your vehicle to change its colour")),u.default.createElement(wi,{players:v,p:Re,onOpen:L}),u.default.createElement("div",{className:"shrink-0"},Re.isReady?u.default.createElement("span",{className:"inline-flex items-center gap-1 text-[12px] font-bold text-[#105A43] bg-[#E8F5EF] px-2.5 py-1 rounded-full"},u.default.createElement(Nt,{className:"w-3.5 h-3.5 stroke-[2.5]"}),"Ready"):u.default.createElement("span",{className:"text-[12px] font-semibold text-[#7C847F] px-2 py-1"},"Waiting"))),v.length>15&&u.default.createElement("div",{className:"relative"},u.default.createElement(ns,{className:"absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7C847F]"}),u.default.createElement("input",{type:"text",value:La,onChange:x=>or(x.target.value),placeholder:"Search players...",className:"w-full rounded-xl border border-[#E8E4DA] bg-white pl-9 pr-3 py-2 text-[13px] font-medium text-[#202823] placeholder:text-[#98A09B] focus:outline-none focus:ring-2 focus:ring-[#16B879]/25 focus:border-[#16B879]"})),u.default.createElement("div",{className:"custom-scroll overflow-y-auto max-h-[310px] lg:max-h-[345px] pr-1 flex flex-col gap-1.5"},u.default.createElement(la,{initial:!1},mv.map(x=>u.default.createElement(we.div,{key:x.id,role:"button",tabIndex:0,"aria-label":"Edit "+x.name,onClick:()=>l({...x}),onKeyDown:b=>{(b.key==="Enter"||b.key===" ")&&(b.preventDefault(),l({...x}))},style:{cursor:"pointer"},layout:!a,initial:a?!1:{opacity:0,x:-12,scale:.98},animate:{opacity:1,x:0,scale:1},exit:{opacity:0,x:12,scale:.97},transition:{duration:.2},className:"rounded-xl bg-white border border-[#E8E4DA] px-3 py-2 flex items-center gap-3 hover:border-[#D6CFC0] transition-colors"},u.default.createElement(fd,{avatarId:x.avatarId,size:34}),u.default.createElement("div",{className:"flex-1 min-w-0 flex items-center gap-1.5"},u.default.createElement("span",{className:"text-[14px] font-bold text-[#202823] truncate"},x.name,x.bot?" \\xB7 CPU":""),x.isHost&&u.default.createElement(Pn,{className:"w-3.5 h-3.5 fill-[#FFBC42] text-[#D99100] shrink-0","aria-label":"Host"})),u.default.createElement(wi,{players:v,p:x,onOpen:L}),x.isReady?u.default.createElement("span",{className:"inline-flex items-center gap-1 text-[11.5px] font-bold text-[#105A43] bg-[#E8F5EF] px-2 py-0.5 rounded-full shrink-0"},u.default.createElement(Nt,{className:"w-3 h-3 stroke-[2.5]"}),"Ready"):u.default.createElement("span",{className:"text-[11.5px] font-semibold text-[#98A09B] px-2 py-0.5 shrink-0"},"Waiting")))))),u.default.createElement("section",{className:`flex flex-col gap-3 min-w-0 ${ar!=="settings"?"hidden lg:flex":"flex"}`},u.default.createElement("div",{className:"mapBanner"},u.default.createElement(wS,{currency:g,isHost:U,change:x=>Sa("currency",x)})),u.default.createElement("div",{className:"flex items-center justify-between px-0.5 pt-0.5"},u.default.createElement("div",{className:"flex items-center gap-2"},u.default.createElement("h2",{className:"text-[16px] font-extrabold text-[#202823] tracking-tight"},"Quick Settings"),!U&&u.default.createElement("span",{className:"inline-flex items-center gap-1 text-[11px] font-semibold text-[#7C847F] bg-[#EFEBE0] px-2 py-0.5 rounded-full"},u.default.createElement(mo,{className:"w-3 h-3"}),"Read-only")),u.default.createElement("button",{type:"button",onClick:Iv,className:"inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#202823] bg-white border border-[#E8E4DA] hover:border-[#16B879] px-3 py-1.5 rounded-xl shadow-sm transition-all active:translate-y-[1px] cursor-pointer min-h-[36px]"},u.default.createElement(Yo,{className:"w-3.5 h-3.5 text-[#16B879]"}),"Match Rules")),u.default.createElement("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2"},u.default.createElement("div",{className:"winChoice sm:col-span-2 quickMatch"},Pv,u.default.createElement(Pi,{money:I,value:r,onChange:n})),u.default.createElement("div",{className:"winChoice sm:col-span-2"},u.default.createElement("label",null,"Win condition",m.durationType==="last_standing"?u.default.createElement("strong",null,"Last player standing"):u.default.createElement("select",{"aria-label":"Win condition",value:m.winRule||"net",disabled:!U,onChange:x=>Sa("winRule",x.target.value)},u.default.createElement("option",{value:"net"},"Highest net worth"),u.default.createElement("option",{value:"cash"},"Highest cash"))),u.default.createElement("small",null,m.durationType==="last_standing"?"Choose rounds or a timer to score by cash or net worth.":m.winRule==="cash"?"Only cash in hand counts. Withdraw savings before the finish.":"Cash, savings and property equity count, minus loan debt.")),u.default.createElement("div",{className:"relative rounded-xl border border-[#E8E4DA] bg-white px-3 py-1.5 flex items-center justify-between min-h-[44px]"},u.default.createElement("span",{className:"text-[12px] font-semibold text-[#7C847F]"},"Starting Cash"),u.default.createElement("select",{value:m.startingCash,disabled:!U,onChange:x=>Sa("startingCash",Number(x.target.value)),"aria-label":"Starting Cash",className:"appearance-none bg-transparent pr-5 text-[13px] font-extrabold text-[#202823] focus:outline-none cursor-pointer disabled:cursor-not-allowed"},[1e4,15e3,2e4,25e3].map(x=>u.default.createElement("option",{key:x,value:x},I(x))),![1e4,15e3,2e4,25e3].includes(m.startingCash)&&u.default.createElement("option",{value:m.startingCash},I(m.startingCash))),u.default.createElement(fo,{className:"pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#7C847F]"})),u.default.createElement("div",{className:"relative rounded-xl border border-[#E8E4DA] bg-white px-3 py-1.5 flex items-center justify-between min-h-[44px]"},u.default.createElement("span",{className:"text-[12px] font-semibold text-[#7C847F]"},"Pass Start Bonus"),u.default.createElement("select",{value:m.passStartBonus,disabled:!U,onChange:x=>Sa("passStartBonus",Number(x.target.value)),"aria-label":"Pass Start Bonus",className:"appearance-none bg-transparent pr-5 text-[13px] font-extrabold text-[#202823] focus:outline-none cursor-pointer disabled:cursor-not-allowed"},[1e3,1500,2e3,2500].map(x=>u.default.createElement("option",{key:x,value:x},I(x))),![1e3,1500,2e3,2500].includes(m.passStartBonus)&&u.default.createElement("option",{value:m.passStartBonus},I(m.passStartBonus))),u.default.createElement(fo,{className:"pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#7C847F]"})),u.default.createElement("div",{className:"relative rounded-xl border border-[#E8E4DA] bg-white px-3 py-1.5 flex items-center justify-between min-h-[44px]"},u.default.createElement("span",{className:"text-[12px] font-semibold text-[#7C847F]"},"Turn Timer"),u.default.createElement("select",{value:m.turnTimer,disabled:!U,onChange:x=>Sa("turnTimer",x.target.value==="unlimited"?"unlimited":Number(x.target.value)),"aria-label":"Turn Timer",className:"appearance-none bg-transparent pr-5 text-[13px] font-extrabold text-[#202823] focus:outline-none cursor-pointer disabled:cursor-not-allowed"},u.default.createElement("option",{value:15},"15 seconds"),u.default.createElement("option",{value:30},"30 seconds"),u.default.createElement("option",{value:45},"45 seconds"),u.default.createElement("option",{value:60},"60 seconds"),u.default.createElement("option",{value:"unlimited"},"Unlimited")),u.default.createElement(fo,{className:"pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#7C847F]"}))),u.default.createElement(ps,{label:"Trade System",helper:"Allow players to exchange money and properties.",checked:m.tradeSystem,disabled:!U,onChange:x=>Sa("tradeSystem",x)}),u.default.createElement("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2"},u.default.createElement(ps,{label:"Property Auctions",checked:m.propertyAuctions,disabled:!U,onChange:x=>Sa("propertyAuctions",x)}),u.default.createElement(ps,{label:"Even Building",checked:m.evenBuilding,disabled:!U,onChange:x=>Sa("evenBuilding",x)})))),u.default.createElement("footer",{className:"pt-4 border-t border-[#E8E4DA] flex flex-col gap-3"},u.default.createElement("div",{className:"flex flex-wrap items-center justify-between gap-2 text-[13px]"},u.default.createElement("span",{className:"font-bold text-[#5A635E]"},v.length<=1?"Waiting for one more player...":u.default.createElement(u.default.Fragment,null,u.default.createElement("span",{className:"text-[#202823]"},ms," players ready")," \\u2022 ",u.default.createElement("span",{className:"text-[#105A43]"},v.length," in lobby"))),u.default.createElement("button",{className:"modeBtn",onClick:t},"\\u2039 Modes"),U&&u.default.createElement("button",{onClick:vv,className:"px-3 py-1.5 bg-[#E8F5EF] text-[#105A43] font-bold rounded-lg"},"Play vs CPU"),u.default.createElement("div",{className:"localGuests flex items-center gap-1.5 text-[11px] font-semibold"},u.default.createElement("button",{type:"button",onClick:Lv,title:"Add a local player",className:"px-2 py-1 rounded-lg bg-[#E8F5EF] hover:bg-[#D5EDE2] text-[#105A43] inline-flex items-center gap-1 transition-colors cursor-pointer"},u.default.createElement(us,{className:"w-3 h-3"}),"Add local"),u.default.createElement("button",{type:"button",onClick:Cv,title:"Remove the last guest",disabled:!Co.length,className:"px-2 py-1 rounded-lg bg-[#FDECEB] hover:bg-[#F9D9D7] text-[#C63631] inline-flex items-center gap-1 transition-colors cursor-pointer"},u.default.createElement(Jo,{className:"w-3 h-3"}),"Remove"))),u.default.createElement("div",{className:"flex flex-wrap sm:flex-nowrap items-center gap-2.5 sm:gap-3"},u.default.createElement("button",{type:"button",onClick:gv,className:`min-h-[48px] px-5 rounded-2xl font-extrabold text-[14.5px] flex items-center justify-center gap-2 transition-all active:translate-y-[2px] cursor-pointer ${U?"flex-1 min-w-[140px]":"flex-1 min-w-[160px]"} ${Re.isReady?"bg-[#105A43] text-white shadow-[0_4px_0_#073D31,0_8px_18px_rgba(7,61,49,0.2)] active:shadow-[0_2px_0_#073D31]":"bg-[#16B879] text-white shadow-[0_4px_0_#0E8F5D,0_8px_18px_rgba(22,184,121,0.28)] hover:bg-[#18C582] active:shadow-[0_2px_0_#0E8F5D]"}`},u.default.createElement(Nt,{className:"w-4.5 h-4.5 stroke-[3]"}),Re.isReady?"Ready":"I\'m Ready"),U?u.default.createElement("button",{type:"button",disabled:!$p,onClick:xv,className:"flex-[1.35] min-w-[170px] min-h-[48px] rounded-2xl px-6 bg-[#FFBC42] hover:bg-[#FFC457] text-[#202823] font-extrabold text-[15px] flex items-center justify-center gap-2 shadow-[0_4px_0_#D99416,0_8px_20px_rgba(255,188,66,0.32)] active:translate-y-[2px] active:shadow-[0_2px_0_#D99416] transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"},u.default.createElement(po,{className:"w-5 h-5 stroke-[2.4]"}),"Start Game"):u.default.createElement("div",{className:"flex-1 min-w-[170px] text-center text-[13px] font-semibold text-[#7C847F]"},"Waiting for the host to start..."),u.default.createElement("button",{type:"button",onClick:yv,className:"min-h-[48px] px-4 sm:px-5 rounded-2xl bg-white border border-[#E8E4DA] text-[#5A635E] hover:text-[#E94B45] hover:border-[#E94B45]/40 hover:bg-[#FDECEB] font-bold text-[14px] flex items-center justify-center gap-2 shadow-[0_3px_0_#E8E4DA] active:translate-y-[2px] active:shadow-[0_1px_0_#E8E4DA] transition-all cursor-pointer"},u.default.createElement(Zo,{className:"w-4 h-4"}),u.default.createElement("span",{className:"hidden sm:inline"},"Leave"))))),u.default.createElement(la,null,M&&u.default.createElement(we.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},onClick:()=>V(!1),className:"fixed inset-0 z-50 bg-[#041C16]/75 backdrop-blur-[3px] flex items-end sm:items-center justify-center sm:p-4"},u.default.createElement(we.div,{initial:a?!1:{opacity:0,y:28,scale:.97},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:28,scale:.97},transition:{duration:.22},onClick:x=>x.stopPropagation(),className:"w-full sm:max-w-[620px] max-h-[85vh] sm:max-h-[80vh] rounded-t-[24px] sm:rounded-[24px] bg-[#0F172A] text-white border border-slate-700/80 shadow-[0_30px_90px_rgba(0,0,0,0.65)] flex flex-col overflow-hidden"},u.default.createElement("div",{className:"px-5 py-4 border-b border-slate-800 flex items-start justify-between gap-4 shrink-0 bg-[#0F172A]"},u.default.createElement("div",{className:"flex items-start gap-3"},u.default.createElement("div",{className:"h-9 w-9 rounded-xl bg-[#FFBC42]/15 text-[#FFBC42] flex items-center justify-center shrink-0 mt-0.5"},u.default.createElement(Yo,{className:"w-4.5 h-4.5"})),u.default.createElement("div",null,u.default.createElement("div",{className:"flex items-center gap-2"},u.default.createElement("h3",{className:"text-[18px] font-extrabold text-white leading-tight"},"Match Rules"),!U&&u.default.createElement("span",{className:"inline-flex items-center gap-1 text-[10.5px] font-bold text-slate-300 bg-slate-800 px-2 py-0.5 rounded-full"},u.default.createElement(mo,{className:"w-2.5 h-2.5"}),"Read-only")),u.default.createElement("p",{className:"text-[12.5px] text-slate-400 mt-0.5"},"Customise how this match is played."))),u.default.createElement("button",{type:"button",onClick:()=>V(!1),"aria-label":"Close Match Rules",className:"h-8 w-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center cursor-pointer"},u.default.createElement(go,{className:"w-4 h-4"}))),u.default.createElement("div",{className:"dark-scroll overflow-y-auto px-5 py-4 space-y-6 flex-1"},u.default.createElement("section",{className:"space-y-4"},u.default.createElement("div",{className:"flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#FFBC42]"},u.default.createElement(Yi,{className:"w-3.5 h-3.5"}),"Section A \\u2014 Game Basics"),u.default.createElement("div",{className:"rounded-xl bg-slate-800/50 border border-slate-700/70 px-3.5 py-2.5 flex items-center justify-between"},u.default.createElement("div",null,u.default.createElement("div",{className:"text-[13px] font-bold text-white"},"Max Players"),u.default.createElement("p",{className:"text-[11.5px] text-slate-400"},"Guests share this device in the preview.")),u.default.createElement("span",{className:"inline-flex items-center gap-1.5 text-[13.5px] font-extrabold text-[#16B879]"},u.default.createElement(es,{className:"w-4 h-4"}),"Unlimited")),u.default.createElement("div",null,u.default.createElement("div",{className:"text-[13px] font-bold text-white mb-2"},"Starting Cash"),u.default.createElement("div",{className:"flex flex-wrap gap-2"},[1e4,15e3,2e4,25e3].map(x=>u.default.createElement(Qe,{key:x,active:!pe&&S.startingCash===x,disabled:!U,onClick:()=>{ze(!1),k(b=>({...b,startingCash:x}))}},I(x))),u.default.createElement(Qe,{active:pe,disabled:!U,onClick:()=>ze(!0)},"Custom Amount")),pe&&u.default.createElement("input",{type:"number",min:1e3,step:500,disabled:!U,value:S.startingCash||"",onChange:x=>k(b=>({...b,startingCash:Number(x.target.value)})),className:"mt-2 w-40 rounded-xl bg-slate-800 border border-slate-600 px-3 py-1.5 text-[13px] font-bold text-white focus:outline-none focus:border-[#FFBC42]"})),u.default.createElement("div",null,u.default.createElement("div",{className:"text-[13px] font-bold text-white mb-2"},"Pass Start Bonus"),u.default.createElement("div",{className:"flex flex-wrap gap-2"},[1e3,1500,2e3,2500].map(x=>u.default.createElement(Qe,{key:x,active:!it&&S.passStartBonus===x,disabled:!U,onClick:()=>{xo(!1),k(b=>({...b,passStartBonus:x}))}},I(x))),u.default.createElement(Qe,{active:it,disabled:!U,onClick:()=>xo(!0)},"Custom Amount")),it&&u.default.createElement("input",{type:"number",min:200,step:100,disabled:!U,value:S.passStartBonus||"",onChange:x=>k(b=>({...b,passStartBonus:Number(x.target.value)})),className:"mt-2 w-40 rounded-xl bg-slate-800 border border-slate-600 px-3 py-1.5 text-[13px] font-bold text-white focus:outline-none focus:border-[#FFBC42]"})),u.default.createElement("div",null,u.default.createElement("div",{className:"text-[13px] font-bold text-white mb-2"},"Turn Timer"),u.default.createElement("div",{className:"flex flex-wrap gap-2"},[15,30,45,60,"unlimited"].map(x=>u.default.createElement(Qe,{key:String(x),active:S.turnTimer===x,disabled:!U,onClick:()=>k(b=>({...b,turnTimer:x}))},x==="unlimited"?"Unlimited":`${x}s`))))),u.default.createElement("section",{className:"pt-4 border-t border-slate-800"},u.default.createElement("div",{className:"flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#FFBC42] mb-2"},u.default.createElement(Xi,{className:"w-3.5 h-3.5"}),"Section B \\u2014 Property Rules"),u.default.createElement("div",{className:"divide-y divide-slate-800/80"},u.default.createElement(ya,{label:"Trade System",description:"Allow players to exchange properties and money through mutually accepted offers.",checked:S.tradeSystem,disabled:!U,onChange:x=>k(b=>({...b,tradeSystem:x}))}),u.default.createElement(ya,{label:"Property Auctions",description:"Declined properties go up for live bidding among eligible players.",checked:S.propertyAuctions,disabled:!U,onChange:x=>k(b=>({...b,propertyAuctions:x}))}),S.propertyAuctions&&u.default.createElement("div",{className:"py-3"},u.default.createElement("div",{className:"text-[12.5px] font-bold text-slate-200 mb-2"},"Auction Timer"),u.default.createElement("div",{className:"flex flex-wrap gap-2"},[10,15,30,45].map(x=>u.default.createElement(Qe,{key:x,active:S.auctionTimer===x,disabled:!U,onClick:()=>k(b=>({...b,auctionTimer:x}))},x,"s")))),u.default.createElement(ya,{label:"Even Building",description:"Buildings must be distributed evenly within the same colour group.",checked:S.evenBuilding,disabled:!U,onChange:x=>k(b=>({...b,evenBuilding:x}))}),u.default.createElement(ya,{label:"Complete Set Required",description:"Own every property in a colour group before building houses.",checked:S.completeSetRequired,disabled:!U,onChange:x=>k(b=>({...b,completeSetRequired:x}))}),u.default.createElement(ya,{label:"Mortgages",description:"Allow players to mortgage properties to raise cash.",checked:S.mortgages,disabled:!U,onChange:x=>k(b=>({...b,mortgages:x}))}),u.default.createElement(ya,{label:"Double Base Rent",description:"Unimproved properties earn double rent with a complete colour group.",checked:S.doubleBaseRent,disabled:!U,onChange:x=>k(b=>({...b,doubleBaseRent:x}))}))),u.default.createElement("section",{className:"pt-4 border-t border-slate-800 space-y-3"},u.default.createElement("div",{className:"flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#FFBC42]"},u.default.createElement(Zi,{className:"w-3.5 h-3.5"}),"Match Duration"),u.default.createElement("div",{className:"flex flex-wrap gap-2"},u.default.createElement(Qe,{active:S.durationType==="last_standing",disabled:!U,onClick:()=>k(x=>({...x,durationType:"last_standing"}))},"Last Standing"),u.default.createElement(Qe,{active:S.durationType==="timed",disabled:!U,onClick:()=>k(x=>({...x,durationType:"timed"}))},"Timed Match"),u.default.createElement(Qe,{active:S.durationType==="fixed_rounds",disabled:!U,onClick:()=>k(x=>({...x,durationType:"fixed_rounds"}))},"Fixed Rounds")),S.durationType==="timed"&&u.default.createElement("div",{className:"flex flex-wrap gap-2 pt-1"},[15,30,45,60].map(x=>u.default.createElement(Qe,{key:x,active:S.timedMinutes===x,disabled:!U,onClick:()=>k(b=>({...b,timedMinutes:x}))},x," min"))),S.durationType==="fixed_rounds"&&u.default.createElement("p",{className:"text-sm text-slate-300"},"One round gives every active player a turn. Set Turn Timer to Unlimited for untimed turns."),S.durationType==="fixed_rounds"&&u.default.createElement("div",{className:"flex flex-wrap gap-2 pt-1"},[5,10,20,30,50].map(x=>u.default.createElement(Qe,{key:x,active:S.fixedRounds===x,disabled:!U,onClick:()=>k(b=>({...b,fixedRounds:x}))},x," rounds"))),S.durationType!=="last_standing"&&u.default.createElement(u.default.Fragment,null,u.default.createElement("h3",{className:"text-sm font-bold text-white"},"Win condition"),u.default.createElement("div",{className:"flex flex-wrap gap-2"},u.default.createElement(Qe,{active:S.winRule!=="cash",disabled:!U,onClick:()=>k(x=>({...x,winRule:"net"}))},"Highest net worth"),u.default.createElement(Qe,{active:S.winRule==="cash",disabled:!U,onClick:()=>k(x=>({...x,winRule:"cash"}))},"Highest cash")),u.default.createElement("p",{className:"text-sm text-slate-300"},S.winRule==="cash"?"Only the final cash balance counts, including borrowed cash. Savings must be withdrawn.":"Net worth includes cash, savings, properties and upgrades, less mortgages and loan debt."," Equal leaders share the win."))),u.default.createElement("section",{className:"pt-4 border-t border-slate-800"},u.default.createElement("button",{type:"button",onClick:()=>xe(x=>!x),className:"w-full flex items-center justify-between text-[12.5px] font-bold text-slate-300 hover:text-white cursor-pointer py-1"},u.default.createElement("span",null,"Section D \\u2014 Advanced Rules"),B?u.default.createElement(Qi,{className:"w-4 h-4"}):u.default.createElement(fo,{className:"w-4 h-4"})),u.default.createElement(la,{initial:!1},B&&u.default.createElement(we.div,{initial:{height:0,opacity:0},animate:{height:"auto",opacity:1},exit:{height:0,opacity:0},className:"overflow-hidden"},u.default.createElement("div",{className:"pt-3 space-y-4"},u.default.createElement("div",null,u.default.createElement("div",{className:"text-[12.5px] font-bold text-slate-200 mb-2"},"Every player starts with cash and zero properties.")),u.default.createElement("div",null,u.default.createElement("div",{className:"text-[12.5px] font-bold text-slate-200 mb-2"},"Rent Multiplier"),u.default.createElement("div",{className:"flex flex-wrap gap-2"},[.5,1,1.5,2].map(x=>u.default.createElement(Qe,{key:x,active:S.rentMultiplier===x,disabled:!U,onClick:()=>k(b=>({...b,rentMultiplier:x}))},x,"x")))),u.default.createElement("div",null,u.default.createElement("div",{className:"text-[12.5px] font-bold text-slate-200 mb-2"},"Building Cost Multiplier"),u.default.createElement("div",{className:"flex flex-wrap gap-2"},[.5,1,1.5,2].map(x=>u.default.createElement(Qe,{key:x,active:S.buildingCostMultiplier===x,disabled:!U,onClick:()=>k(b=>({...b,buildingCostMultiplier:x}))},x,"x")))),u.default.createElement("div",{className:"divide-y divide-slate-800/80"},u.default.createElement(ya,{label:"Collect Rent While Detained",description:"Allow players to receive rent while detained.",checked:S.collectRentWhileDetained,disabled:!U,onChange:x=>k(b=>({...b,collectRentWhileDetained:x}))}),u.default.createElement(ya,{label:"Extra Turn on Doubles",description:"Rolling matching dice grants another turn.",checked:S.extraTurnOnDoubles,disabled:!U,onChange:x=>k(b=>({...b,extraTurnOnDoubles:x}))}),u.default.createElement(ya,{label:"Free Parking Jackpot",description:"Collected fines and taxes go into a shared bonus jackpot.",checked:S.freeParkingJackpot,disabled:!U,onChange:x=>k(b=>({...b,freeParkingJackpot:x}))}))))))),u.default.createElement("div",{className:"px-5 py-3.5 border-t border-slate-800 bg-[#0F172A] flex items-center justify-between gap-3 shrink-0"},u.default.createElement("button",{type:"button",disabled:!U,onClick:wv,className:"inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 text-[13px] font-bold disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"},u.default.createElement(rs,{className:"w-3.5 h-3.5"}),"Reset Defaults"),u.default.createElement("button",{type:"button",onClick:Sv,className:"px-5 py-2 rounded-xl bg-[#FFBC42] hover:bg-[#FFC65B] text-[#0F172A] font-extrabold text-[13.5px] shadow-[0_3px_0_#C98512] active:translate-y-[1px] cursor-pointer"},U?"Save Rules":"Close"))))),y&&v.some(x=>x.id===y)&&u.default.createElement(Vl,{player:v.find(x=>x.id===y),players:v,close:()=>L(null),save:(x,b)=>{v.some($=>$.id!==y&&$.color===b)||(P($=>$.map(ue=>ue.id===y?{...ue,vehicle:x,color:b}:ue)),L(null))}}),u.default.createElement(la,null,Tn&&u.default.createElement(we.div,{initial:{opacity:0,y:16},animate:{opacity:1,y:0},exit:{opacity:0,y:10},className:"messageToast fixed z-[70] rounded-full bg-[#202823] text-white text-[12.5px] font-semibold px-4 py-2 shadow-xl flex items-center gap-2"},u.default.createElement(ls,{className:"w-3.5 h-3.5 text-[#16B879]"}),Tn)),s&&u.default.createElement("div",{className:"fixed inset-0 z-50 bg-[#04231C]/70 flex items-center justify-center p-4",onClick:()=>l(null)},u.default.createElement("form",{onClick:x=>x.stopPropagation(),onSubmit:x=>{x.preventDefault();let b=s.name.replace(/[^\\p{L}\\p{M}\\p{N} ._\'-]/gu,"").trim();if(!b)return Ia("Enter a name");P($=>$.map(ue=>ue.id===s.id?{...s,name:b}:ue)),l(null)},className:"w-full max-w-[380px] rounded-3xl bg-[#FAF7EF] p-6 space-y-4"},u.default.createElement("div",{className:"flex justify-between"},u.default.createElement("h2",{className:"text-lg font-extrabold"},"Edit player"),u.default.createElement("button",{"aria-label":"Close",type:"button",onClick:()=>l(null)},u.default.createElement(go,{size:19}))),u.default.createElement("input",{required:!0,"aria-label":"Player name",className:"rounded-xl w-full border p-3",maxLength:20,value:s.name,onChange:x=>l({...s,name:x.target.value})}),u.default.createElement("div",{className:"grid grid-cols-6 gap-1"},Mn.map(x=>u.default.createElement("button",{type:"button","aria-label":x.label,key:x.id,className:s.avatarId===x.id?"rounded-xl ring-2 ring-[#16B879]":"",onClick:()=>l({...s,avatarId:x.id})},u.default.createElement(fd,{avatarId:x.id,size:36})))),u.default.createElement(ps,{label:"Ready",checked:s.isReady,onChange:x=>l({...s,isReady:x})}),u.default.createElement(ps,{label:"Computer player",checked:!!s.bot,onChange:x=>l({...s,bot:x})}),u.default.createElement("button",{className:"w-full bg-[#FFBC42] rounded-xl font-bold p-3",type:"submit"},"Save player"))),u.default.createElement(la,null,ke&&u.default.createElement(we.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},onClick:()=>Be(!1),className:"fixed inset-0 z-50 bg-[#04231C]/70 backdrop-blur-[2px] flex items-center justify-center p-4"},u.default.createElement(we.div,{initial:{opacity:0,scale:.94,y:12},animate:{opacity:1,scale:1,y:0},exit:{opacity:0,scale:.95,y:10},onClick:x=>x.stopPropagation(),className:"w-full max-w-[440px] rounded-[24px] bg-[#FAF7EF] p-6 shadow-2xl border border-white"},u.default.createElement("div",{className:"flex items-center justify-between mb-4"},u.default.createElement("h3",{className:"text-[19px] font-extrabold text-[#202823]"},"How to Play"),u.default.createElement("button",{type:"button",onClick:()=>Be(!1),className:"h-8 w-8 rounded-full bg-white border border-[#E8E4DA] flex items-center justify-center text-[#5A635E] hover:text-[#202823] cursor-pointer"},u.default.createElement(go,{className:"w-4 h-4"}))),u.default.createElement("div",{className:"space-y-3 text-[13.5px] text-[#4B544F] leading-relaxed"},u.default.createElement("div",{className:"rounded-xl bg-white border border-[#E8E4DA] p-3"},u.default.createElement("p",{className:"font-bold text-[#202823] mb-0.5"},"1. Set up the table"),u.default.createElement("p",null,"Tap any guest to edit their name, readiness or computer control. Play vs CPU sets up a short solo game. Local players pass the device after each turn.")),u.default.createElement("div",{className:"rounded-xl bg-white border border-[#E8E4DA] p-3"},u.default.createElement("p",{className:"font-bold text-[#202823] mb-0.5"},"2. Trade Across India"),u.default.createElement("p",null,"Roll, buy or auction properties, then tap each deed to check rent and build. For timed or fixed-round games, the host chooses highest cash or highest net worth. Equal top scores share the win.")),u.default.createElement("div",{className:"rounded-xl bg-white border border-[#E8E4DA] p-3"},u.default.createElement("p",{className:"font-bold text-[#202823] mb-0.5"},"3. Ready Up & Roll"),u.default.createElement("p",null,"Click ",u.default.createElement("strong",null,"I\'m Ready")," to signal the host. With at least 2 players ready, the host can click ",u.default.createElement("strong",null,"Start Game"),". Only ready players enter."))),u.default.createElement("button",{type:"button",onClick:()=>Be(!1),className:"mt-5 w-full h-11 rounded-xl bg-[#16B879] text-white font-extrabold text-[14px] shadow-[0_3px_0_#0E8F5D] active:translate-y-[1px] cursor-pointer"},"Got it")))),u.default.createElement(la,null,Le!=="idle"&&u.default.createElement(we.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},className:"fixed inset-0 z-50 bg-[#052B22]/88 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center"},Le==="countdown"?u.default.createElement("div",{className:"flex flex-col items-center gap-6"},u.default.createElement(we.div,{key:kt,initial:{scale:.4,opacity:0,rotate:-10},animate:{scale:1,opacity:1,rotate:0},exit:{scale:1.5,opacity:0},transition:{type:"spring",stiffness:320,damping:18},className:"w-32 h-32 rounded-[32px] bg-[#FFBC42] text-[#202823] flex items-center justify-center text-[68px] font-extrabold shadow-[0_12px_0_#C98512,0_28px_60px_rgba(0,0,0,0.45)]"},kt),u.default.createElement("div",{className:"flex items-center gap-4"},u.default.createElement(we.div,{animate:{rotate:[0,360],y:[0,-10,0]},transition:{repeat:1/0,duration:.9,ease:"easeInOut"},className:"h-12 w-12 rounded-2xl bg-white text-[#202823] flex items-center justify-center shadow-lg"},u.default.createElement(po,{className:"w-7 h-7"})),u.default.createElement(we.div,{animate:{rotate:[360,0],y:[-6,4,-6]},transition:{repeat:1/0,duration:.85,ease:"easeInOut"},className:"h-12 w-12 rounded-2xl bg-white text-[#E94B45] flex items-center justify-center shadow-lg"},u.default.createElement(po,{className:"w-7 h-7"}))),u.default.createElement("p",{className:"text-white font-bold text-[17px]"},"Locking rules & rolling dice...")):u.default.createElement(we.div,{initial:{opacity:0,y:14,scale:.96},animate:{opacity:1,y:0,scale:1},className:"w-full max-w-[410px] rounded-[28px] bg-[#FAF7EF] p-7 shadow-2xl border border-white flex flex-col items-center gap-4"},u.default.createElement("div",{className:"w-16 h-16 rounded-2xl bg-[#E8F5EF] flex items-center justify-center text-[#16B879]"},u.default.createElement(we.div,{animate:{rotate:[0,180,360]},transition:{repeat:1/0,duration:1.1,ease:"easeInOut"}},u.default.createElement(po,{className:"w-8 h-8"}))),u.default.createElement("div",null,u.default.createElement("h3",{className:"text-[22px] font-extrabold text-[#202823]"},"Match Starting \\u2014 Entering India Board..."),u.default.createElement("p",{className:"text-[13.5px] font-medium text-[#7C847F] mt-1"},ms," players \\u2022 ",I(m.startingCash)," cash \\u2022"," ",m.durationType==="timed"?`${m.timedMinutes} min`:m.durationType==="fixed_rounds"?`${m.fixedRounds} rounds`:"Last Standing")),u.default.createElement("div",{className:"w-full h-2 rounded-full bg-[#E8E4DA] overflow-hidden"},u.default.createElement(we.div,{initial:{width:"0%"},animate:{width:"100%"},transition:{duration:1.1,ease:"easeInOut"},className:"h-full bg-[#16B879] rounded-full"})),u.default.createElement("button",{type:"button",onClick:()=>Ze("idle"),className:"mt-2 px-5 py-2.5 rounded-xl bg-white border border-[#E8E4DA] text-[#202823] font-bold text-[13.5px] hover:border-[#CFC8B8] transition-all cursor-pointer"},"Return to Lobby")))))}var w=H(R()),fv=H(Ii());var _=H(R());var PS=[["tradeSystem","Property trades"],["propertyAuctions","Property auctions"],["evenBuilding","Build evenly"],["completeSetRequired","Require a full colour set"],["mortgages","Mortgages"],["doubleBaseRent","Double rent on full sets"],["collectRentWhileDetained","Collect rent in prison"],["extraTurnOnDoubles","Roll again on doubles"],["freeParkingJackpot","Vacation jackpot"]];function zp({rules:e,change:t,disabled:a}){return _.default.createElement("div",{className:"modeCards"},qt.map((o,r)=>_.default.createElement("button",{type:"button",key:r,disabled:a,"aria-pressed":e.gameMode.mode===r,"aria-label":o,onClick:()=>t({...e,gameMode:{...e.gameMode,mode:r},durationType:r===2?"timed":"fixed_rounds",fixedRounds:r===0?5:20})},_.default.createElement(ki,{i:r,symbol:e.currency==="USD"?"$":"\\u20B9"}),_.default.createElement("span",null,_.default.createElement("b",null,o),_.default.createElement("small",null,["Lucky rolls and bonuses","Build a property empire","Design your own board"][r])),e.gameMode.mode===r&&_.default.createElement(Nt,{size:18}))))}function qp({rules:e,change:t,locked:a,modePicker:o=!1}){let r=(l,d)=>t({...e,[l]:d}),n=(l,d,f,c="")=>_.default.createElement("label",null,d,_.default.createElement("select",{"aria-label":d,value:e[l],onChange:p=>r(l,p.target.value==="unlimited"?"unlimited":Number(p.target.value))},f.map(p=>_.default.createElement("option",{key:p,value:p},p==="unlimited"?"Unlimited":p+c)))),i=e.durationType==="timed"?"t"+e.timedMinutes:e.durationType==="fixed_rounds"?"r"+e.fixedRounds:"last",s=l=>(e.currency==="USD"?"$":"\\u20B9")+l.toLocaleString(e.currency==="USD"?"en-US":"en-IN");return _.default.createElement("section",{className:"quickPanel"},_.default.createElement("div",{className:"roomHeading"},_.default.createElement(is,{size:20}),_.default.createElement("h2",null,"Quick Settings"),!a&&_.default.createElement(Pi,{value:e.gameMode,onChange:l=>r("gameMode",l),money:s})),o&&!a&&_.default.createElement(zp,{rules:e,change:t}),_.default.createElement("fieldset",{disabled:a},_.default.createElement("div",{className:"settingGrid"},_.default.createElement("label",null,"Match length",_.default.createElement("select",{"aria-label":"Match length",value:i,onChange:l=>{let d=l.target.value,f=Number(d.slice(1));t({...e,...d==="last"?{durationType:"last_standing"}:d[0]==="r"?{durationType:"fixed_rounds",fixedRounds:f}:{durationType:"timed",timedMinutes:f}})}},_.default.createElement("optgroup",{label:"Rounds"},[5,10,20,30,50].map(l=>_.default.createElement("option",{value:"r"+l,key:l},l," rounds"))),_.default.createElement("optgroup",{label:"Time limit"},[15,30,45,60].map(l=>_.default.createElement("option",{value:"t"+l,key:l},l," minutes"))),_.default.createElement("option",{value:"last"},"Last standing"))),_.default.createElement("label",null,"Win condition",i==="last"?_.default.createElement("strong",null,"Last player standing"):_.default.createElement("select",{"aria-label":"Win condition",value:e.winRule,onChange:l=>r("winRule",l.target.value)},_.default.createElement("option",{value:"net"},"Highest net worth"),_.default.createElement("option",{value:"cash"},"Highest cash"))),_.default.createElement("label",null,"Game currency",_.default.createElement("select",{"aria-label":"Game currency",value:e.currency,onChange:l=>r("currency",l.target.value)},_.default.createElement("option",{value:"INR"},"\\u20B9 Indian rupee"),_.default.createElement("option",{value:"USD"},"$ US dollar"))),n("turnTimer","Turn timer",[15,30,45,60,"unlimited"]," seconds"),["startingCash","passStartBonus"].map((l,d)=>_.default.createElement("label",{key:l},d?"Pass Start bonus":"Starting cash",_.default.createElement("input",{type:"number",required:!0,min:d?200:1e3,max:1e7,step:"1",value:e[l],onChange:f=>r(l,f.target.value===""?"":Number(f.target.value))})))),_.default.createElement("details",null,_.default.createElement("summary",null,"Property & game rules"),_.default.createElement("div",{className:"settingGrid"},n("rentMultiplier","Rent",[.5,1,1.5,2],"\\xD7"),n("buildingCostMultiplier","Building cost",[.5,1,1.5,2],"\\xD7"),e.propertyAuctions&&n("auctionTimer","Auction timer",[10,15,30,45]," seconds")),PS.map(([l,d])=>_.default.createElement("label",{key:l,className:"ruleSwitch"},d,_.default.createElement("input",{type:"checkbox",checked:e[l],onChange:f=>r(l,f.target.checked)}))))))}var jp="monopoly_so_player_v2";function Rp(){try{return JSON.parse(localStorage.getItem(jp)||"{}").name||""}catch{return""}}var cd="mso.online";function Wp(){let[e,t]=(0,w.useState)({...tr,gameMode:{mode:-1,base:0,edits:{}}}),[a,o]=(0,w.useState)(!1),[r,n]=(0,w.useState)(!1),[i,s]=(0,w.useState)(""),[l,d]=(0,w.useState)(null),[f,c]=(0,w.useState)(!1),[p,y]=(0,w.useState)(Rp),[L,v]=(0,w.useState)(""),[P,m]=(0,w.useState)(!1),[h,g]=(0,w.useState)(""),C=(0,w.useRef)(!1),I=(0,w.useRef)(!1);(0,w.useEffect)(()=>{function A(){let me=location.hash.match(/^#join=([a-f0-9]{8})$/i);me&&!V.current&&(o(!1),v(me[1].toUpperCase()),n(!0),history.replaceState(null,"",location.pathname))}return A(),window.addEventListener("hashchange",A),()=>window.removeEventListener("hashchange",A)},[]);async function S(A=!1){let me=location.origin+location.pathname+"#join="+l.code;try{if(!A&&navigator.share){await navigator.share({title:"Monopoly.so",text:"Join room "+l.code,url:me});return}await navigator.clipboard.writeText(A?l.code:me),g(A?"Room code copied":"Invite link copied")}catch(Ca){Ca.name!=="AbortError"&&g(A?l.code:me)}}let k=(0,w.useRef)(null),M=()=>JSON.parse(sessionStorage.getItem(cd)||"null"),V=(0,w.useRef)(null),B=(0,w.useRef)(0);function xe(A){V.current=A,d(A),A.token&&sessionStorage.setItem(cd,JSON.stringify({code:A.code,token:A.token}))}async function pe(A,me={}){if(I.current)return;if(A==="poll"){if(C.current)return;C.current=!0}else I.current=!0;let Ca=++B.current,Lo=new AbortController,rr=setTimeout(()=>Lo.abort(),15e3);A!=="poll"&&(s(""),c(!0));try{let Le=await fetch("/api/room",{method:"POST",signal:Lo.signal,headers:{"Content-Type":"application/json"},body:JSON.stringify({op:A,input:me,...A==="join"?{code:L.trim().toUpperCase()}:A==="create"?{}:M(),version:V.current?.version})});if(!Le.headers.get("content-type")?.includes("application/json"))throw["localhost","127.0.0.1",""].includes(location.hostname)?new Error("This preview cannot host rooms. Run Start-Windows.cmd and open http://127.0.0.1:8787/ on the host PC."):new Error("The room server is unavailable. Wait a minute for it to wake up, then try again.");let Ze=await Le.json();if(Ca!==B.current)return;if((Le.status===403||Le.status===404)&&["poll","resume"].includes(A)&&(sessionStorage.removeItem(cd),sessionStorage.removeItem("mso.remote"),V.current=null,d(null),it(null),m(!1),g("")),Le.status===409&&setTimeout(()=>pe("poll"),50),!Le.ok)throw Error(Ze.error||"Room unavailable");if(A==="create"||A==="join"){try{let kt=JSON.parse(localStorage.getItem(jp)||"{}");localStorage.setItem(jp,JSON.stringify({id:"player-me",avatarId:0,...kt,name:Ze.config.players[Ze.index].name}))}catch{}o(!1),n(!1)}if(A==="rules"&&it(null),A==="leave"){Xt(),sessionStorage.removeItem(cd),V.current=null,d(null),g("");return}if(A==="poll"&&s(kt=>kt==="Reconnecting\\u2026"?"":kt),!Ze.config)return;xe(Ze),Ze.state&&(sessionStorage.setItem("mso.remote",JSON.stringify(Ze)),location.assign("board.html?online"))}catch(Le){if(Ca!==B.current)return;let kt=["localhost","127.0.0.1",""].includes(location.hostname)?"Room server unavailable. Run Start-Windows.cmd, keep it open and retry at http://127.0.0.1:8787/":"Cannot reach the room server. Check your connection and try again.";s(A==="poll"&&Le.name!=="Error"?"Reconnecting\\u2026":Le.name==="Error"?Le.message:kt)}finally{clearTimeout(rr),A==="poll"?C.current=!1:I.current=!1,Ca===B.current&&c(!1)}}(0,w.useEffect)(()=>{if(!r&&!l)return;k.current&&!k.current.open&&k.current.showModal();let A=()=>{V.current&&!f&&!document.hidden&&pe("poll")},me=setInterval(A,1500);return document.addEventListener("visibilitychange",A),window.addEventListener("online",A),()=>{clearInterval(me),document.removeEventListener("visibilitychange",A),window.removeEventListener("online",A)}},[r,f,!!l]);let[ze,it]=(0,w.useState)(null),[xo,st]=(0,w.useState)(""),[le,qe]=(0,w.useState)(!1),Ee=l?.index===0,ke=l?.config.players||[],Be=ke[l?.index],yo=l?.config.rules,vo=ke.filter(A=>A.ready).length,ar=vo===ke.length&&ke.length>=2&&!ze;function Xt(){n(!1),o(!1),it(null),st(""),m(!1),s(""),g(""),v(""),qe(!1)}let La=w.default.createElement("div",{className:"clubLogo"},w.default.createElement(Hp,null),w.default.createElement("b",null,"Monopoly",w.default.createElement("span",null,".so"))),or=i&&w.default.createElement("div",{role:"alert",className:"roomError"},i),Tn=w.default.createElement("label",null,"Your name",w.default.createElement("input",{required:!0,maxLength:20,value:p,placeholder:"Enter your name",onChange:A=>y(A.target.value)}));function bn(A){if(A.preventDefault(),!(!p.trim()||f)){if(a)return pe("create",{name:p.trim(),rules:e});if(L.length===8)return pe(M()?.code===L?"resume":"join",{name:p.trim()})}}return l?w.default.createElement("main",{className:"club"},w.default.createElement("div",{className:"clubWrap"},w.default.createElement("header",null,La,w.default.createElement("button",{className:"backBtn",disabled:f,onClick:()=>pe("leave")},w.default.createElement(Zo,{size:16}),"Leave room")),w.default.createElement("div",{className:"roomPaper"},w.default.createElement("div",{className:"inviteBand"},w.default.createElement("div",null,w.default.createElement("small",null,"ROOM CODE"),w.default.createElement("strong",{"data-room-code":!0},l.code)),w.default.createElement("button",{"aria-label":"Copy code",onClick:()=>S(!0)},w.default.createElement(Ji,{size:18})),w.default.createElement("button",{className:"shareRoom",onClick:()=>S()},w.default.createElement(ss,{size:16}),"Share invite")),h&&w.default.createElement("div",{className:"roomFeedback",role:"status"},h),or,w.default.createElement("div",{className:"waitingGrid"},w.default.createElement("section",{className:"roomRoster"},w.default.createElement("div",{className:"roomHeading"},w.default.createElement(er,{size:20}),w.default.createElement("h2",null,"Players \\xB7 ",ke.length,"/12"),Ee&&w.default.createElement("button",{className:"addBot",disabled:f||ke.length>=12,onClick:()=>pe("addBot")},w.default.createElement(kn,{size:18}),"Add bot")),ke.map((A,me)=>w.default.createElement("div",{className:"roomPerson",key:A.id},me===l.index?w.default.createElement(wi,{p:A,players:ke,onOpen:()=>m(!0)}):w.default.createElement("span",{className:"personIcon",style:{borderColor:A.color}},A.bot?w.default.createElement(kn,null):w.default.createElement(ds,null)),w.default.createElement("div",null,w.default.createElement("b",null,A.name,Be===A?" (you)":""),w.default.createElement("small",null,me===0?"Host":A.bot?"Computer":"Guest"," \\xB7 ",Ga[A.vehicle])),w.default.createElement("span",{className:A.ready?"isReady":""},A.ready?"Ready":"Waiting"),Ee&&me>0&&w.default.createElement("button",{type:"button","aria-label":"Remove "+A.name,title:"Remove "+A.name,disabled:f,onClick:()=>st(A.id)},w.default.createElement(Jo,{size:17})),Ee&&xo===A.id&&w.default.createElement("div",{className:"kickChoice"},"Remove ",A.name,"?",w.default.createElement("button",{disabled:f,onClick:()=>{pe("remove",{id:A.id}),st("")}},"Remove"),w.default.createElement("button",{onClick:()=>st("")},"Cancel")))),ke.length===1&&w.default.createElement("p",{className:"waitingNote"},Ee?"Share your room code or add a bot to play.":"Waiting for more players\\u2026"),w.default.createElement("p",{className:"roomNote"},"Select your vehicle to change its colour or style.")),w.default.createElement("form",{className:"roomSettings",onSubmit:A=>{A.preventDefault(),Ee&&ze&&pe("rules",ze)}},w.default.createElement("div",{className:"currentMode"},qt[yo.gameMode.mode]," mode",Ee&&!ze&&w.default.createElement("button",{type:"button",onClick:()=>it(yo)},"Edit settings")),w.default.createElement(qp,{rules:Ee&&ze||yo,change:it,locked:!Ee||!ze,modePicker:!!ze}),Ee&&ze&&w.default.createElement(w.default.Fragment,null,w.default.createElement("p",{className:"roomNote"},"Guests will need to ready up again after changes."),w.default.createElement("div",{className:"saveRoom"},w.default.createElement("button",{type:"button",disabled:f,onClick:()=>it(null)},"Cancel"),w.default.createElement("button",{disabled:f,className:"clubPrimary"},"Save settings"))))),w.default.createElement("footer",{className:"clubFooter"},w.default.createElement("strong",null,vo," of ",ke.length," ready"),w.default.createElement("button",{className:"readyButton","aria-pressed":Be.ready,title:Be.ready?"Cancel ready":"Ready up",disabled:f,onClick:()=>pe("ready",{ready:!Be.ready,game:l.config.id,currency:yo.currency,winRule:yo.winRule,color:Be.color,vehicle:Be.vehicle})},Be.ready&&w.default.createElement(Nt,{size:17}),Be.ready?"Ready":"Ready up"),Ee&&w.default.createElement("button",{className:"clubPrimary",disabled:f||!ar,onClick:()=>pe("start")},"Start game ",w.default.createElement(uo,{size:18}))))),P&&w.default.createElement(Vl,{player:Be,players:ke,close:()=>m(!1),save:(A,me)=>{m(!1),pe("profile",{name:Be.name,vehicle:A,color:me})}})):a?w.default.createElement("main",{className:"club"},w.default.createElement("div",{className:"clubWrap setupWrap"},w.default.createElement("header",null,La,w.default.createElement("button",{className:"backBtn",disabled:f,onClick:Xt},w.default.createElement(Ki,{size:17}),"Back")),w.default.createElement("form",{className:"roomPaper setupPaper",onSubmit:bn},w.default.createElement("div",{className:"setupTitle"},w.default.createElement("div",null,w.default.createElement("small",null,"CREATE ROOM"),w.default.createElement("h1",null,"Choose a mode")),Tn),w.default.createElement(zp,{rules:e,change:A=>{t(A),qe(!0)}}),le&&w.default.createElement(qp,{rules:e,change:t}),or,w.default.createElement("footer",{className:"clubFooter"},w.default.createElement("span",null,le?"You can edit these settings in the room.":"Select a mode to show Quick Settings."),w.default.createElement("button",{className:"clubPrimary",disabled:!le||f||!p.trim()},f?"Creating\\u2026":"Create & get code",w.default.createElement(uo,{size:18})))))):w.default.createElement("main",{className:"club entryClub"},w.default.createElement("div",{className:"entryWrap"},La,w.default.createElement("div",{className:"clubEdition"},"INDIA EDITION"),w.default.createElement("h1",null,"Play with friends"),w.default.createElement("div",{className:"entryCards"},w.default.createElement("button",{"aria-label":"Create room",onClick:()=>{Xt(),y(Rp()||"Host"),qe(e.gameMode.mode>=0),o(!0)}},w.default.createElement(ki,{i:0}),w.default.createElement("b",null,"Create room ",w.default.createElement(uo,null)),w.default.createElement("span",null,"Choose a mode and invite your friends.")),w.default.createElement("button",{"aria-label":"Join friends",onClick:()=>{Xt(),y(Rp()),n(!0)}},w.default.createElement(ki,{i:1}),w.default.createElement("b",null,"Join friends ",w.default.createElement(uo,null)),w.default.createElement("span",null,"Enter a room code to join the table."))),!r&&or),r&&(0,fv.createPortal)(w.default.createElement("dialog",{ref:k,className:"modes online",onCancel:A=>{f?A.preventDefault():Xt()}},w.default.createElement("div",{className:"modeHead"},w.default.createElement("strong",null,"Join friends"),w.default.createElement("button",{disabled:f,onClick:Xt,"aria-label":"Close"},"\\xD7")),w.default.createElement("form",{className:"modeBody roomForm",onSubmit:bn},Tn,w.default.createElement("label",null,"Room code",w.default.createElement("input",{required:!0,autoCapitalize:"characters",spellCheck:!1,placeholder:"8 characters",value:L,onChange:A=>v(A.target.value.toUpperCase().split("#JOIN=").pop().replace(/[^0-9A-F]/g,"").slice(0,8))})),w.default.createElement("p",null,"Enter the eight-character code or paste an invite link."),or,w.default.createElement("button",{className:"modeSave",disabled:f||!p.trim()||L.length!==8},f?"Joining\\u2026":"Join room"))),document.body))}var cv=()=>qt.findIndex(e=>location.hash==="#"+e.toLowerCase());function MS(){let[e,t]=(0,va.useState)(cv);return(0,va.useEffect)(()=>{let a=()=>{t(cv()),document.documentElement.scrollTop=0};return window.addEventListener("hashchange",a),()=>window.removeEventListener("hashchange",a)},[]),(0,va.useEffect)(()=>{document.title="Monopoly.so \\u2014 "+(e<0?"India Edition":qt[e]+" lobby")},[e]),e<0?va.default.createElement(Wp,null):va.default.createElement(_p,{key:e,mode:e,back:()=>{history.replaceState(null,"",location.pathname),t(-1)}})}(0,pv.createRoot)(document.getElementById("root")).render(va.default.createElement(MS,null));})();\n/*! Bundled license information:\n\nreact/cjs/react.production.min.js:\n  (**\n   * @license React\n   * react.production.min.js\n   *\n   * Copyright (c) Facebook, Inc. and its affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n\nscheduler/cjs/scheduler.production.min.js:\n  (**\n   * @license React\n   * scheduler.production.min.js\n   *\n   * Copyright (c) Facebook, Inc. and its affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n\nreact-dom/cjs/react-dom.production.min.js:\n  (**\n   * @license React\n   * react-dom.production.min.js\n   *\n   * Copyright (c) Facebook, Inc. and its affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n\nreact/cjs/react-jsx-runtime.production.min.js:\n  (**\n   * @license React\n   * react-jsx-runtime.production.min.js\n   *\n   * Copyright (c) Facebook, Inc. and its affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n\nlucide-react/dist/esm/shared/src/utils.js:\nlucide-react/dist/esm/defaultAttributes.js:\nlucide-react/dist/esm/Icon.js:\nlucide-react/dist/esm/createLucideIcon.js:\nlucide-react/dist/esm/icons/arrow-left.js:\nlucide-react/dist/esm/icons/arrow-right.js:\nlucide-react/dist/esm/icons/bot.js:\nlucide-react/dist/esm/icons/building-2.js:\nlucide-react/dist/esm/icons/check.js:\nlucide-react/dist/esm/icons/chevron-down.js:\nlucide-react/dist/esm/icons/chevron-up.js:\nlucide-react/dist/esm/icons/circle-help.js:\nlucide-react/dist/esm/icons/clock.js:\nlucide-react/dist/esm/icons/coins.js:\nlucide-react/dist/esm/icons/copy.js:\nlucide-react/dist/esm/icons/crown.js:\nlucide-react/dist/esm/icons/dices.js:\nlucide-react/dist/esm/icons/infinity.js:\nlucide-react/dist/esm/icons/lock.js:\nlucide-react/dist/esm/icons/log-out.js:\nlucide-react/dist/esm/icons/maximize-2.js:\nlucide-react/dist/esm/icons/minimize-2.js:\nlucide-react/dist/esm/icons/pencil.js:\nlucide-react/dist/esm/icons/rotate-ccw.js:\nlucide-react/dist/esm/icons/search.js:\nlucide-react/dist/esm/icons/settings-2.js:\nlucide-react/dist/esm/icons/share-2.js:\nlucide-react/dist/esm/icons/shield-check.js:\nlucide-react/dist/esm/icons/sliders-horizontal.js:\nlucide-react/dist/esm/icons/sparkles.js:\nlucide-react/dist/esm/icons/user-minus.js:\nlucide-react/dist/esm/icons/user-plus.js:\nlucide-react/dist/esm/icons/user.js:\nlucide-react/dist/esm/icons/users.js:\nlucide-react/dist/esm/icons/volume-2.js:\nlucide-react/dist/esm/icons/volume-x.js:\nlucide-react/dist/esm/icons/x.js:\nlucide-react/dist/esm/lucide-react.js:\n  (**\n   * @license lucide-react v0.468.0 - ISC\n   *\n   * This source code is licensed under the ISC license.\n   * See the LICENSE file in the root directory of this source tree.\n   *)\n*/\n', "/lobby.css": `@font-face{font-family:"Plus Jakarta Sans";font-style:normal;font-weight:200 800;src:url(jakarta.woff2) format("woff2");font-display:swap}*, ::before, ::after{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness:proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgb(59 130 246 / 0.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness:proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgb(59 130 246 / 0.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }/*
! tailwindcss v3.4.17 | MIT License | https://tailwindcss.com
*//*
1. Prevent padding and border from affecting element width. (https://github.com/mozdevs/cssremedy/issues/4)
2. Allow adding a border to an element by just adding a border-width. (https://github.com/tailwindcss/tailwindcss/pull/116)
*/

*,
::before,
::after {
  box-sizing: border-box; /* 1 */
  border-width: 0; /* 2 */
  border-style: solid; /* 2 */
  border-color: #e5e7eb; /* 2 */
}

::before,
::after {
  --tw-content: '';
}

/*
1. Use a consistent sensible line-height in all browsers.
2. Prevent adjustments of font size after orientation changes in iOS.
3. Use a more readable tab size.
4. Use the user's configured \`sans\` font-family by default.
5. Use the user's configured \`sans\` font-feature-settings by default.
6. Use the user's configured \`sans\` font-variation-settings by default.
7. Disable tap highlights on iOS
*/

html,
:host {
  line-height: 1.5; /* 1 */
  -webkit-text-size-adjust: 100%; /* 2 */
  -moz-tab-size: 4; /* 3 */
  tab-size: 4; /* 3 */
  font-family: ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"; /* 4 */
  font-feature-settings: normal; /* 5 */
  font-variation-settings: normal; /* 6 */
  -webkit-tap-highlight-color: transparent; /* 7 */
}

/*
1. Remove the margin in all browsers.
2. Inherit line-height from \`html\` so users can set them as a class directly on the \`html\` element.
*/

body {
  margin: 0; /* 1 */
  line-height: inherit; /* 2 */
}

/*
1. Add the correct height in Firefox.
2. Correct the inheritance of border color in Firefox. (https://bugzilla.mozilla.org/show_bug.cgi?id=190655)
3. Ensure horizontal rules are visible by default.
*/

hr {
  height: 0; /* 1 */
  color: inherit; /* 2 */
  border-top-width: 1px; /* 3 */
}

/*
Add the correct text decoration in Chrome, Edge, and Safari.
*/

abbr:where([title]) {
  text-decoration: underline dotted;
}

/*
Remove the default font size and weight for headings.
*/

h1,
h2,
h3,
h4,
h5,
h6 {
  font-size: inherit;
  font-weight: inherit;
}

/*
Reset links to optimize for opt-in styling instead of opt-out.
*/

a {
  color: inherit;
  text-decoration: inherit;
}

/*
Add the correct font weight in Edge and Safari.
*/

b,
strong {
  font-weight: bolder;
}

/*
1. Use the user's configured \`mono\` font-family by default.
2. Use the user's configured \`mono\` font-feature-settings by default.
3. Use the user's configured \`mono\` font-variation-settings by default.
4. Correct the odd \`em\` font sizing in all browsers.
*/

code,
kbd,
samp,
pre {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace; /* 1 */
  font-feature-settings: normal; /* 2 */
  font-variation-settings: normal; /* 3 */
  font-size: 1em; /* 4 */
}

/*
Add the correct font size in all browsers.
*/

small {
  font-size: 80%;
}

/*
Prevent \`sub\` and \`sup\` elements from affecting the line height in all browsers.
*/

sub,
sup {
  font-size: 75%;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}

sub {
  bottom: -0.25em;
}

sup {
  top: -0.5em;
}

/*
1. Remove text indentation from table contents in Chrome and Safari. (https://bugs.chromium.org/p/chromium/issues/detail?id=999088, https://bugs.webkit.org/show_bug.cgi?id=201297)
2. Correct table border color inheritance in all Chrome and Safari. (https://bugs.chromium.org/p/chromium/issues/detail?id=935729, https://bugs.webkit.org/show_bug.cgi?id=195016)
3. Remove gaps between table borders by default.
*/

table {
  text-indent: 0; /* 1 */
  border-color: inherit; /* 2 */
  border-collapse: collapse; /* 3 */
}

/*
1. Change the font styles in all browsers.
2. Remove the margin in Firefox and Safari.
3. Remove default padding in all browsers.
*/

button,
input,
optgroup,
select,
textarea {
  font-family: inherit; /* 1 */
  font-feature-settings: inherit; /* 1 */
  font-variation-settings: inherit; /* 1 */
  font-size: 100%; /* 1 */
  font-weight: inherit; /* 1 */
  line-height: inherit; /* 1 */
  letter-spacing: inherit; /* 1 */
  color: inherit; /* 1 */
  margin: 0; /* 2 */
  padding: 0; /* 3 */
}

/*
Remove the inheritance of text transform in Edge and Firefox.
*/

button,
select {
  text-transform: none;
}

/*
1. Correct the inability to style clickable types in iOS and Safari.
2. Remove default button styles.
*/

button,
input:where([type='button']),
input:where([type='reset']),
input:where([type='submit']) {
  -webkit-appearance: button; /* 1 */
  background-color: transparent; /* 2 */
  background-image: none; /* 2 */
}

/*
Use the modern Firefox focus style for all focusable elements.
*/

:-moz-focusring {
  outline: auto;
}

/*
Remove the additional \`:invalid\` styles in Firefox. (https://github.com/mozilla/gecko-dev/blob/2f9eacd9d3d995c937b4251a5557d95d494c9be1/layout/style/res/forms.css#L728-L737)
*/

:-moz-ui-invalid {
  box-shadow: none;
}

/*
Add the correct vertical alignment in Chrome and Firefox.
*/

progress {
  vertical-align: baseline;
}

/*
Correct the cursor style of increment and decrement buttons in Safari.
*/

::-webkit-inner-spin-button,
::-webkit-outer-spin-button {
  height: auto;
}

/*
1. Correct the odd appearance in Chrome and Safari.
2. Correct the outline style in Safari.
*/

[type='search'] {
  -webkit-appearance: textfield; /* 1 */
  outline-offset: -2px; /* 2 */
}

/*
Remove the inner padding in Chrome and Safari on macOS.
*/

::-webkit-search-decoration {
  -webkit-appearance: none;
}

/*
1. Correct the inability to style clickable types in iOS and Safari.
2. Change font properties to \`inherit\` in Safari.
*/

::-webkit-file-upload-button {
  -webkit-appearance: button; /* 1 */
  font: inherit; /* 2 */
}

/*
Add the correct display in Chrome and Safari.
*/

summary {
  display: list-item;
}

/*
Removes the default spacing and border for appropriate elements.
*/

blockquote,
dl,
dd,
h1,
h2,
h3,
h4,
h5,
h6,
hr,
figure,
p,
pre {
  margin: 0;
}

fieldset {
  margin: 0;
  padding: 0;
}

legend {
  padding: 0;
}

ol,
ul,
menu {
  list-style: none;
  margin: 0;
  padding: 0;
}

/*
Reset default styling for dialogs.
*/
dialog {
  padding: 0;
}

/*
Prevent resizing textareas horizontally by default.
*/

textarea {
  resize: vertical;
}

/*
1. Reset the default placeholder opacity in Firefox. (https://github.com/tailwindlabs/tailwindcss/issues/3300)
2. Set the default placeholder color to the user's configured gray 400 color.
*/

input::placeholder,
textarea::placeholder {
  opacity: 1; /* 1 */
  color: #9ca3af; /* 2 */
}

/*
Set the default cursor for buttons.
*/

button,
[role="button"] {
  cursor: pointer;
}

/*
Make sure disabled buttons don't get the pointer cursor.
*/
:disabled {
  cursor: default;
}

/*
1. Make replaced elements \`display: block\` by default. (https://github.com/mozdevs/cssremedy/issues/14)
2. Add \`vertical-align: middle\` to align replaced elements more sensibly by default. (https://github.com/jensimmons/cssremedy/issues/14#issuecomment-634934210)
   This can trigger a poorly considered lint error in some tools but is included by design.
*/

img,
svg,
video,
canvas,
audio,
iframe,
embed,
object {
  display: block; /* 1 */
  vertical-align: middle; /* 2 */
}

/*
Constrain images and videos to the parent width and preserve their intrinsic aspect ratio. (https://github.com/mozdevs/cssremedy/issues/14)
*/

img,
video {
  max-width: 100%;
  height: auto;
}

/* Make elements with the HTML hidden attribute stay hidden by default */
[hidden]:where(:not([hidden="until-found"])) {
  display: none;
}.pointer-events-none{pointer-events:none}.\\!visible{visibility:visible !important}.visible{visibility:visible}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.inset-0{inset:0px}.-bottom-1{bottom:-0.25rem}.-right-1{right:-0.25rem}.bottom-\\[10\\%\\]{bottom:10%}.bottom-\\[12\\%\\]{bottom:12%}.left-0{left:0px}.left-3{left:0.75rem}.left-\\[2\\.8\\%\\]{left:2.8%}.left-\\[4\\%\\]{left:4%}.left-\\[5\\%\\]{left:5%}.right-0{right:0px}.right-2\\.5{right:0.625rem}.right-\\[2\\.8\\%\\]{right:2.8%}.right-\\[4\\.5\\%\\]{right:4.5%}.right-\\[5\\.5\\%\\]{right:5.5%}.top-0{top:0px}.top-1\\/2{top:50%}.top-\\[11\\%\\]{top:11%}.top-\\[49\\%\\]{top:49%}.top-\\[52\\%\\]{top:52%}.top-\\[56px\\]{top:56px}.top-\\[9\\%\\]{top:9%}.z-0{z-index:0}.z-10{z-index:10}.z-30{z-index:30}.z-50{z-index:50}.z-\\[70\\]{z-index:70}.mb-0\\.5{margin-bottom:0.125rem}.mb-2{margin-bottom:0.5rem}.mb-4{margin-bottom:1rem}.mt-0\\.5{margin-top:0.125rem}.mt-1{margin-top:0.25rem}.mt-1\\.5{margin-top:0.375rem}.mt-2{margin-top:0.5rem}.mt-5{margin-top:1.25rem}.block{display:block}.inline-block{display:inline-block}.flex{display:flex}.inline-flex{display:inline-flex}.table{display:table}.grid{display:grid}.hidden{display:none}.h-11{height:2.75rem}.h-12{height:3rem}.h-16{height:4rem}.h-2{height:0.5rem}.h-2\\.5{height:0.625rem}.h-3{height:0.75rem}.h-3\\.5{height:0.875rem}.h-32{height:8rem}.h-4{height:1rem}.h-4\\.5{height:1.125rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-7{height:1.75rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-auto{height:auto}.h-full{height:100%}.max-h-\\[192px\\]{max-height:192px}.max-h-\\[310px\\]{max-height:310px}.max-h-\\[85vh\\]{max-height:85vh}.min-h-\\[36px\\]{min-height:36px}.min-h-\\[44px\\]{min-height:44px}.min-h-\\[48px\\]{min-height:48px}.min-h-screen{min-height:100vh}.w-11{width:2.75rem}.w-12{width:3rem}.w-16{width:4rem}.w-2{width:0.5rem}.w-2\\.5{width:0.625rem}.w-3{width:0.75rem}.w-3\\.5{width:0.875rem}.w-32{width:8rem}.w-4{width:1rem}.w-4\\.5{width:1.125rem}.w-40{width:10rem}.w-5{width:1.25rem}.w-7{width:1.75rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-\\[236px\\]{width:236px}.w-full{width:100%}.min-w-0{min-width:0px}.min-w-\\[140px\\]{min-width:140px}.min-w-\\[160px\\]{min-width:160px}.min-w-\\[170px\\]{min-width:170px}.max-w-\\[1100px\\]{max-width:1100px}.max-w-\\[125px\\]{max-width:125px}.max-w-\\[380px\\]{max-width:380px}.max-w-\\[410px\\]{max-width:410px}.max-w-\\[440px\\]{max-width:440px}.flex-1{flex:1 1 0%}.flex-\\[1\\.35\\]{flex:1.35}.shrink-0{flex-shrink:0}.-translate-y-1\\/2{--tw-translate-y:-50%;transform:translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-\\[18px\\]{--tw-translate-x:18px;transform:translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-\\[24px\\]{--tw-translate-x:24px;transform:translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-\\[3px\\]{--tw-translate-x:3px;transform:translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-\\[4px\\]{--tw-translate-x:4px;transform:translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.-rotate-12{--tw-rotate:-12deg;transform:translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.-rotate-6{--tw-rotate:-6deg;transform:translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-12{--tw-rotate:12deg;transform:translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-6{--tw-rotate:6deg;transform:translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-105{--tw-scale-x:1.05;--tw-scale-y:1.05;transform:translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.transform{transform:translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%, 100%{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0, 0, 0.2, 1) infinite}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.select-none{user-select:none}.appearance-none{appearance:none}.grid-cols-1{grid-template-columns:repeat(1, minmax(0, 1fr))}.grid-cols-4{grid-template-columns:repeat(4, minmax(0, 1fr))}.grid-cols-6{grid-template-columns:repeat(6, minmax(0, 1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.place-items-center{place-items:center}.items-start{align-items:flex-start}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-0\\.5{gap:0.125rem}.gap-1{gap:0.25rem}.gap-1\\.5{gap:0.375rem}.gap-2{gap:0.5rem}.gap-2\\.5{gap:0.625rem}.gap-3{gap:0.75rem}.gap-4{gap:1rem}.gap-5{gap:1.25rem}.gap-6{gap:1.5rem}.space-y-3 > :not([hidden]) ~ :not([hidden]){--tw-space-y-reverse:0;margin-top:calc(0.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(0.75rem * var(--tw-space-y-reverse))}.space-y-4 > :not([hidden]) ~ :not([hidden]){--tw-space-y-reverse:0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-6 > :not([hidden]) ~ :not([hidden]){--tw-space-y-reverse:0;margin-top:calc(1.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.5rem * var(--tw-space-y-reverse))}.divide-y > :not([hidden]) ~ :not([hidden]){--tw-divide-y-reverse:0;border-top-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)));border-bottom-width:calc(1px * var(--tw-divide-y-reverse))}.divide-slate-800\\/80 > :not([hidden]) ~ :not([hidden]){border-color:rgb(30 41 59 / 0.8)}.overflow-hidden{overflow:hidden}.overflow-y-auto{overflow-y:auto}.overflow-x-hidden{overflow-x:hidden}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rounded-2xl{border-radius:1rem}.rounded-3xl{border-radius:1.5rem}.rounded-\\[16px\\]{border-radius:16px}.rounded-\\[24px\\]{border-radius:24px}.rounded-\\[28px\\]{border-radius:28px}.rounded-\\[32px\\]{border-radius:32px}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:0.5rem}.rounded-md{border-radius:0.375rem}.rounded-xl{border-radius:0.75rem}.rounded-t-\\[24px\\]{border-top-left-radius:24px;border-top-right-radius:24px}.border{border-width:1px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-t{border-top-width:1px}.border-\\[\\#16B879\\]{--tw-border-opacity:1;border-color:rgb(22 184 121 / var(--tw-border-opacity, 1))}.border-\\[\\#16B879\\]\\/60{border-color:rgb(22 184 121 / 0.6)}.border-\\[\\#E8E4DA\\]{--tw-border-opacity:1;border-color:rgb(232 228 218 / var(--tw-border-opacity, 1))}.border-\\[\\#FFBC42\\]{--tw-border-opacity:1;border-color:rgb(255 188 66 / var(--tw-border-opacity, 1))}.border-\\[\\#FFBC42\\]\\/80{border-color:rgb(255 188 66 / 0.8)}.border-slate-600{--tw-border-opacity:1;border-color:rgb(71 85 105 / var(--tw-border-opacity, 1))}.border-slate-700{--tw-border-opacity:1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.border-slate-700\\/70{border-color:rgb(51 65 85 / 0.7)}.border-slate-700\\/80{border-color:rgb(51 65 85 / 0.8)}.border-slate-800{--tw-border-opacity:1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.border-white{--tw-border-opacity:1;border-color:rgb(255 255 255 / var(--tw-border-opacity, 1))}.border-white\\/60{border-color:rgb(255 255 255 / 0.6)}.bg-\\[\\#041C16\\]\\/75{background-color:rgb(4 28 22 / 0.75)}.bg-\\[\\#04231C\\]\\/70{background-color:rgb(4 35 28 / 0.7)}.bg-\\[\\#052B22\\]\\/88{background-color:rgb(5 43 34 / .88)}.bg-\\[\\#073D31\\]{--tw-bg-opacity:1;background-color:rgb(7 61 49 / var(--tw-bg-opacity, 1))}.bg-\\[\\#0F172A\\]{--tw-bg-opacity:1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.bg-\\[\\#105A43\\]{--tw-bg-opacity:1;background-color:rgb(16 90 67 / var(--tw-bg-opacity, 1))}.bg-\\[\\#16B879\\]{--tw-bg-opacity:1;background-color:rgb(22 184 121 / var(--tw-bg-opacity, 1))}.bg-\\[\\#202823\\]{--tw-bg-opacity:1;background-color:rgb(32 40 35 / var(--tw-bg-opacity, 1))}.bg-\\[\\#D8D3C8\\]{--tw-bg-opacity:1;background-color:rgb(216 211 200 / var(--tw-bg-opacity, 1))}.bg-\\[\\#E8E4DA\\]{--tw-bg-opacity:1;background-color:rgb(232 228 218 / var(--tw-bg-opacity, 1))}.bg-\\[\\#E8F5EF\\]{--tw-bg-opacity:1;background-color:rgb(232 245 239 / var(--tw-bg-opacity, 1))}.bg-\\[\\#EFEBE0\\]{--tw-bg-opacity:1;background-color:rgb(239 235 224 / var(--tw-bg-opacity, 1))}.bg-\\[\\#F3EFE4\\]{--tw-bg-opacity:1;background-color:rgb(243 239 228 / var(--tw-bg-opacity, 1))}.bg-\\[\\#F8F6F0\\]{--tw-bg-opacity:1;background-color:rgb(248 246 240 / var(--tw-bg-opacity, 1))}.bg-\\[\\#FAF7EF\\]{--tw-bg-opacity:1;background-color:rgb(250 247 239 / var(--tw-bg-opacity, 1))}.bg-\\[\\#FDECEB\\]{--tw-bg-opacity:1;background-color:rgb(253 236 235 / var(--tw-bg-opacity, 1))}.bg-\\[\\#FFBC42\\]{--tw-bg-opacity:1;background-color:rgb(255 188 66 / var(--tw-bg-opacity, 1))}.bg-\\[\\#FFBC42\\]\\/15{background-color:rgb(255 188 66 / 0.15)}.bg-\\[\\#FFF3D6\\]{--tw-bg-opacity:1;background-color:rgb(255 243 214 / var(--tw-bg-opacity, 1))}.bg-\\[\\#FFFDF7\\]{--tw-bg-opacity:1;background-color:rgb(255 253 247 / var(--tw-bg-opacity, 1))}.bg-slate-700{--tw-bg-opacity:1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.bg-slate-800{--tw-bg-opacity:1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.bg-slate-800\\/50{background-color:rgb(30 41 59 / 0.5)}.bg-slate-800\\/70{background-color:rgb(30 41 59 / 0.7)}.bg-transparent{background-color:transparent}.bg-white{--tw-bg-opacity:1;background-color:rgb(255 255 255 / var(--tw-bg-opacity, 1))}.fill-\\[\\#FFBC42\\]{fill:#FFBC42}.stroke-\\[2\\.4\\]{stroke-width:2.4}.stroke-\\[2\\.5\\]{stroke-width:2.5}.stroke-\\[3\\]{stroke-width:3}.p-0\\.5{padding:0.125rem}.p-1{padding:0.25rem}.p-2\\.5{padding:0.625rem}.p-3{padding:0.75rem}.p-4{padding:1rem}.p-6{padding:1.5rem}.p-7{padding:1.75rem}.px-0\\.5{padding-left:0.125rem;padding-right:0.125rem}.px-1{padding-left:0.25rem;padding-right:0.25rem}.px-1\\.5{padding-left:0.375rem;padding-right:0.375rem}.px-2{padding-left:0.5rem;padding-right:0.5rem}.px-2\\.5{padding-left:0.625rem;padding-right:0.625rem}.px-3{padding-left:0.75rem;padding-right:0.75rem}.px-3\\.5{padding-left:0.875rem;padding-right:0.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-5{padding-left:1.25rem;padding-right:1.25rem}.px-6{padding-left:1.5rem;padding-right:1.5rem}.py-0\\.5{padding-top:0.125rem;padding-bottom:0.125rem}.py-1{padding-top:0.25rem;padding-bottom:0.25rem}.py-1\\.5{padding-top:0.375rem;padding-bottom:0.375rem}.py-2{padding-top:0.5rem;padding-bottom:0.5rem}.py-2\\.5{padding-top:0.625rem;padding-bottom:0.625rem}.py-3{padding-top:0.75rem;padding-bottom:0.75rem}.py-3\\.5{padding-top:0.875rem;padding-bottom:0.875rem}.py-4{padding-top:1rem;padding-bottom:1rem}.pb-0\\.5{padding-bottom:0.125rem}.pl-9{padding-left:2.25rem}.pr-1{padding-right:0.25rem}.pr-20{padding-right:5rem}.pr-3{padding-right:0.75rem}.pr-5{padding-right:1.25rem}.pt-0\\.5{padding-top:0.125rem}.pt-1{padding-top:0.25rem}.pt-2{padding-top:0.5rem}.pt-3{padding-top:0.75rem}.pt-4{padding-top:1rem}.text-left{text-align:left}.text-center{text-align:center}.font-\\[\\'Plus_Jakarta_Sans\\'\\2c sans-serif\\]{font-family:'Plus Jakarta Sans',sans-serif}.text-3xl{font-size:1.875rem;line-height:2.25rem}.text-\\[10\\.5px\\]{font-size:10.5px}.text-\\[10px\\]{font-size:10px}.text-\\[11\\.5px\\]{font-size:11.5px}.text-\\[11px\\]{font-size:11px}.text-\\[12\\.5px\\]{font-size:12.5px}.text-\\[12px\\]{font-size:12px}.text-\\[13\\.5px\\]{font-size:13.5px}.text-\\[13px\\]{font-size:13px}.text-\\[14\\.5px\\]{font-size:14.5px}.text-\\[14px\\]{font-size:14px}.text-\\[15px\\]{font-size:15px}.text-\\[16px\\]{font-size:16px}.text-\\[17px\\]{font-size:17px}.text-\\[18px\\]{font-size:18px}.text-\\[19px\\]{font-size:19px}.text-\\[22px\\]{font-size:22px}.text-\\[23px\\]{font-size:23px}.text-\\[68px\\]{font-size:68px}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:0.875rem;line-height:1.25rem}.font-bold{font-weight:700}.font-extrabold{font-weight:800}.font-medium{font-weight:500}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.leading-snug{line-height:1.375}.leading-tight{line-height:1.25}.tracking-\\[-0\\.03em\\]{letter-spacing:-0.03em}.tracking-tight{letter-spacing:-0.025em}.tracking-wide{letter-spacing:0.025em}.tracking-wider{letter-spacing:0.05em}.text-\\[\\#0F172A\\]{--tw-text-opacity:1;color:rgb(15 23 42 / var(--tw-text-opacity, 1))}.text-\\[\\#105A43\\]{--tw-text-opacity:1;color:rgb(16 90 67 / var(--tw-text-opacity, 1))}.text-\\[\\#16B879\\]{--tw-text-opacity:1;color:rgb(22 184 121 / var(--tw-text-opacity, 1))}.text-\\[\\#202823\\]{--tw-text-opacity:1;color:rgb(32 40 35 / var(--tw-text-opacity, 1))}.text-\\[\\#4B544F\\]{--tw-text-opacity:1;color:rgb(75 84 79 / var(--tw-text-opacity, 1))}.text-\\[\\#5A635E\\]{--tw-text-opacity:1;color:rgb(90 99 94 / var(--tw-text-opacity, 1))}.text-\\[\\#7C847F\\]{--tw-text-opacity:1;color:rgb(124 132 127 / var(--tw-text-opacity, 1))}.text-\\[\\#98A09B\\]{--tw-text-opacity:1;color:rgb(152 160 155 / var(--tw-text-opacity, 1))}.text-\\[\\#9AA29D\\]{--tw-text-opacity:1;color:rgb(154 162 157 / var(--tw-text-opacity, 1))}.text-\\[\\#B47800\\]{--tw-text-opacity:1;color:rgb(180 120 0 / var(--tw-text-opacity, 1))}.text-\\[\\#C63631\\]{--tw-text-opacity:1;color:rgb(198 54 49 / var(--tw-text-opacity, 1))}.text-\\[\\#D99100\\]{--tw-text-opacity:1;color:rgb(217 145 0 / var(--tw-text-opacity, 1))}.text-\\[\\#E94B45\\]{--tw-text-opacity:1;color:rgb(233 75 69 / var(--tw-text-opacity, 1))}.text-\\[\\#FFBC42\\]{--tw-text-opacity:1;color:rgb(255 188 66 / var(--tw-text-opacity, 1))}.text-slate-200{--tw-text-opacity:1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity:1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity:1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity:1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity:1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.opacity-60{opacity:0.6}.opacity-65{opacity:0.65}.opacity-75{opacity:0.75}.opacity-80{opacity:0.8}.opacity-85{opacity:0.85}.opacity-90{opacity:0.9}.shadow-2xl{--tw-shadow:0 25px 50px -12px rgb(0 0 0 / 0.25);--tw-shadow-colored:0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.shadow-\\[0_0_0_1px_rgba\\(255\\2c 188\\2c 66\\2c 0\\.4\\)\\]{--tw-shadow:0 0 0 1px rgba(255,188,66,0.4);--tw-shadow-colored:0 0 0 1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.shadow-\\[0_12px_0_\\#C98512\\2c 0_28px_60px_rgba\\(0\\2c 0\\2c 0\\2c 0\\.45\\)\\]{--tw-shadow:0 12px 0 #C98512,0 28px 60px rgba(0,0,0,0.45);--tw-shadow-colored:0 12px 0 var(--tw-shadow-color), 0 28px 60px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.shadow-\\[0_18px_40px_rgba\\(7\\2c 61\\2c 49\\2c 0\\.22\\)\\]{--tw-shadow:0 18px 40px rgba(7,61,49,0.22);--tw-shadow-colored:0 18px 40px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.shadow-\\[0_30px_90px_rgba\\(0\\2c 0\\2c 0\\2c 0\\.65\\)\\]{--tw-shadow:0 30px 90px rgba(0,0,0,0.65);--tw-shadow-colored:0 30px 90px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.shadow-\\[0_32px_80px_rgba\\(3\\2c 24\\2c 19\\2c 0\\.52\\)\\2c inset_0_1px_0_rgba\\(255\\2c 255\\2c 255\\2c 0\\.9\\)\\]{--tw-shadow:0 32px 80px rgba(3,24,19,0.52),inset 0 1px 0 rgba(255,255,255,0.9);--tw-shadow-colored:0 32px 80px var(--tw-shadow-color), inset 0 1px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.shadow-\\[0_3px_0_\\#0E8F5D\\]{--tw-shadow:0 3px 0 #0E8F5D;--tw-shadow-colored:0 3px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.shadow-\\[0_3px_0_\\#C98512\\]{--tw-shadow:0 3px 0 #C98512;--tw-shadow-colored:0 3px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.shadow-\\[0_3px_0_\\#E8E4DA\\]{--tw-shadow:0 3px 0 #E8E4DA;--tw-shadow-colored:0 3px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.shadow-\\[0_4px_0_\\#073D31\\2c 0_8px_18px_rgba\\(7\\2c 61\\2c 49\\2c 0\\.2\\)\\]{--tw-shadow:0 4px 0 #073D31,0 8px 18px rgba(7,61,49,0.2);--tw-shadow-colored:0 4px 0 var(--tw-shadow-color), 0 8px 18px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.shadow-\\[0_4px_0_\\#0E8F5D\\2c 0_8px_18px_rgba\\(22\\2c 184\\2c 121\\2c 0\\.28\\)\\]{--tw-shadow:0 4px 0 #0E8F5D,0 8px 18px rgba(22,184,121,0.28);--tw-shadow-colored:0 4px 0 var(--tw-shadow-color), 0 8px 18px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.shadow-\\[0_4px_0_\\#D99416\\2c 0_8px_20px_rgba\\(255\\2c 188\\2c 66\\2c 0\\.32\\)\\]{--tw-shadow:0 4px 0 #D99416,0 8px 20px rgba(255,188,66,0.32);--tw-shadow-colored:0 4px 0 var(--tw-shadow-color), 0 8px 20px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.shadow-\\[0_6px_18px_rgba\\(32\\2c 40\\2c 35\\2c 0\\.06\\)\\]{--tw-shadow:0 6px 18px rgba(32,40,35,0.06);--tw-shadow-colored:0 6px 18px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.shadow-lg{--tw-shadow:0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);--tw-shadow-colored:0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.shadow-sm{--tw-shadow:0 1px 2px 0 rgb(0 0 0 / 0.05);--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.shadow-xl{--tw-shadow:0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);--tw-shadow-colored:0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.ring-2{--tw-ring-offset-shadow:var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow:var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow, 0 0 #0000)}.ring-4{--tw-ring-offset-shadow:var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow:var(--tw-ring-inset) 0 0 0 calc(4px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow, 0 0 #0000)}.ring-\\[\\#16B879\\]{--tw-ring-opacity:1;--tw-ring-color:rgb(22 184 121 / var(--tw-ring-opacity, 1))}.ring-\\[\\#16B879\\]\\/15{--tw-ring-color:rgb(22 184 121 / 0.15)}.drop-shadow{--tw-drop-shadow:drop-shadow(0 1px 2px rgb(0 0 0 / 0.1)) drop-shadow(0 1px 1px rgb(0 0 0 / 0.06));filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.drop-shadow-\\[0_12px_16px_rgba\\(0\\2c 0\\2c 0\\2c 0\\.35\\)\\]{--tw-drop-shadow:drop-shadow(0 12px 16px rgba(0,0,0,0.35));filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.drop-shadow-\\[0_14px_22px_rgba\\(7\\2c 61\\2c 49\\2c 0\\.16\\)\\]{--tw-drop-shadow:drop-shadow(0 14px 22px rgba(7,61,49,0.16));filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.drop-shadow-\\[0_16px_18px_rgba\\(0\\2c 0\\2c 0\\2c 0\\.35\\)\\]{--tw-drop-shadow:drop-shadow(0 16px 18px rgba(0,0,0,0.35));filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.drop-shadow-\\[0_16px_20px_rgba\\(0\\2c 0\\2c 0\\2c 0\\.35\\)\\]{--tw-drop-shadow:drop-shadow(0 16px 20px rgba(0,0,0,0.35));filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.drop-shadow-\\[0_18px_22px_rgba\\(0\\2c 0\\2c 0\\2c 0\\.35\\)\\]{--tw-drop-shadow:drop-shadow(0 18px 22px rgba(0,0,0,0.35));filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.drop-shadow-md{--tw-drop-shadow:drop-shadow(0 4px 3px rgb(0 0 0 / 0.07)) drop-shadow(0 2px 2px rgb(0 0 0 / 0.06));filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.backdrop-blur-\\[2px\\]{--tw-backdrop-blur:blur(2px);-webkit-backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.backdrop-blur-\\[3px\\]{--tw-backdrop-blur:blur(3px);-webkit-backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.backdrop-blur-sm{--tw-backdrop-blur:blur(4px);-webkit-backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.transition{transition-property:color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;transition-timing-function:cubic-bezier(0.4, 0, 0.2, 1);transition-duration:150ms}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(0.4, 0, 0.2, 1);transition-duration:150ms}.transition-colors{transition-property:color, background-color, border-color, text-decoration-color, fill, stroke;transition-timing-function:cubic-bezier(0.4, 0, 0.2, 1);transition-duration:150ms}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(0.4, 0, 0.2, 1);transition-duration:150ms}.duration-200{transition-duration:200ms}.ease-in-out{transition-timing-function:cubic-bezier(0.4, 0, 0.2, 1)}button:focus-visible{outline:2px solid #16b879;outline-offset:2px}.placeholder\\:text-\\[\\#98A09B\\]::placeholder{--tw-text-opacity:1;color:rgb(152 160 155 / var(--tw-text-opacity, 1))}.hover\\:scale-105:hover{--tw-scale-x:1.05;--tw-scale-y:1.05;transform:translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.hover\\:border-\\[\\#16B879\\]:hover{--tw-border-opacity:1;border-color:rgb(22 184 121 / var(--tw-border-opacity, 1))}.hover\\:border-\\[\\#CFC8B8\\]:hover{--tw-border-opacity:1;border-color:rgb(207 200 184 / var(--tw-border-opacity, 1))}.hover\\:border-\\[\\#D3CCC0\\]:hover{--tw-border-opacity:1;border-color:rgb(211 204 192 / var(--tw-border-opacity, 1))}.hover\\:border-\\[\\#D5CFC2\\]:hover{--tw-border-opacity:1;border-color:rgb(213 207 194 / var(--tw-border-opacity, 1))}.hover\\:border-\\[\\#D6CFC0\\]:hover{--tw-border-opacity:1;border-color:rgb(214 207 192 / var(--tw-border-opacity, 1))}.hover\\:border-\\[\\#E94B45\\]\\/40:hover{border-color:rgb(233 75 69 / 0.4)}.hover\\:border-slate-500:hover{--tw-border-opacity:1;border-color:rgb(100 116 139 / var(--tw-border-opacity, 1))}.hover\\:bg-\\[\\#18C582\\]:hover{--tw-bg-opacity:1;background-color:rgb(24 197 130 / var(--tw-bg-opacity, 1))}.hover\\:bg-\\[\\#D5EDE2\\]:hover{--tw-bg-opacity:1;background-color:rgb(213 237 226 / var(--tw-bg-opacity, 1))}.hover\\:bg-\\[\\#F9D9D7\\]:hover{--tw-bg-opacity:1;background-color:rgb(249 217 215 / var(--tw-bg-opacity, 1))}.hover\\:bg-\\[\\#FDECEB\\]:hover{--tw-bg-opacity:1;background-color:rgb(253 236 235 / var(--tw-bg-opacity, 1))}.hover\\:bg-\\[\\#FFC457\\]:hover{--tw-bg-opacity:1;background-color:rgb(255 196 87 / var(--tw-bg-opacity, 1))}.hover\\:bg-\\[\\#FFC65B\\]:hover{--tw-bg-opacity:1;background-color:rgb(255 198 91 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-700:hover{--tw-bg-opacity:1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.hover\\:text-\\[\\#202823\\]:hover{--tw-text-opacity:1;color:rgb(32 40 35 / var(--tw-text-opacity, 1))}.hover\\:text-\\[\\#E94B45\\]:hover{--tw-text-opacity:1;color:rgb(233 75 69 / var(--tw-text-opacity, 1))}.hover\\:text-white:hover{--tw-text-opacity:1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.focus\\:border-\\[\\#16B879\\]:focus{--tw-border-opacity:1;border-color:rgb(22 184 121 / var(--tw-border-opacity, 1))}.focus\\:border-\\[\\#FFBC42\\]:focus{--tw-border-opacity:1;border-color:rgb(255 188 66 / var(--tw-border-opacity, 1))}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-2:focus{--tw-ring-offset-shadow:var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow:var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow, 0 0 #0000)}.focus\\:ring-\\[\\#16B879\\]:focus{--tw-ring-opacity:1;--tw-ring-color:rgb(22 184 121 / var(--tw-ring-opacity, 1))}.focus\\:ring-\\[\\#16B879\\]\\/25:focus{--tw-ring-color:rgb(22 184 121 / 0.25)}.active\\:translate-y-\\[1px\\]:active{--tw-translate-y:1px;transform:translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.active\\:translate-y-\\[2px\\]:active{--tw-translate-y:2px;transform:translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.active\\:shadow-\\[0_1px_0_\\#E8E4DA\\]:active{--tw-shadow:0 1px 0 #E8E4DA;--tw-shadow-colored:0 1px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.active\\:shadow-\\[0_2px_0_\\#073D31\\]:active{--tw-shadow:0 2px 0 #073D31;--tw-shadow-colored:0 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.active\\:shadow-\\[0_2px_0_\\#0E8F5D\\]:active{--tw-shadow:0 2px 0 #0E8F5D;--tw-shadow-colored:0 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.active\\:shadow-\\[0_2px_0_\\#D99416\\]:active{--tw-shadow:0 2px 0 #D99416;--tw-shadow-colored:0 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-40:disabled{opacity:0.4}.disabled\\:opacity-50:disabled{opacity:0.5}.group:hover .group-hover\\:scale-110{--tw-scale-x:1.1;--tw-scale-y:1.1;transform:translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.group:hover .group-hover\\:text-\\[\\#16B879\\]{--tw-text-opacity:1;color:rgb(22 184 121 / var(--tw-text-opacity, 1))}@media (max-width: 380px){.max-\\[380px\\]\\:scale-90{--tw-scale-x:.9;--tw-scale-y:.9;transform:translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}}@media (min-width: 640px){.sm\\:col-span-2{grid-column:span 2 / span 2}.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:flex{display:flex}.sm\\:max-h-\\[80vh\\]{max-height:80vh}.sm\\:w-40{width:10rem}.sm\\:max-w-\\[160px\\]{max-width:160px}.sm\\:max-w-\\[620px\\]{max-width:620px}.sm\\:grid-cols-2{grid-template-columns:repeat(2, minmax(0, 1fr))}.sm\\:flex-nowrap{flex-wrap:nowrap}.sm\\:items-center{align-items:center}.sm\\:gap-3{gap:0.75rem}.sm\\:rounded-\\[24px\\]{border-radius:24px}.sm\\:rounded-\\[28px\\]{border-radius:28px}.sm\\:p-3\\.5{padding:0.875rem}.sm\\:p-4{padding:1rem}.sm\\:p-5{padding:1.25rem}.sm\\:p-7{padding:1.75rem}.sm\\:px-5{padding-left:1.25rem;padding-right:1.25rem}.sm\\:pr-0{padding-right:0px}.sm\\:text-\\[34px\\]{font-size:34px}}@media (min-width: 1024px){.lg\\:flex{display:flex}.lg\\:hidden{display:none}.lg\\:max-h-\\[345px\\]{max-height:345px}.lg\\:grid-cols-\\[52fr_48fr\\]{grid-template-columns:52fr 48fr}.lg\\:p-6{padding:1.5rem}.lg\\:p-8{padding:2rem}}#root>div:first-child{min-height:100dvh}
@media(max-width:1023px){
 #root>div:first-child{height:100dvh;padding:clamp(5px,1.4vw,14px);padding-bottom:max(10px,env(safe-area-inset-bottom));overflow:hidden}
 main[class]{max-height:100%;max-width:680px;padding:clamp(10px,3vw,22px);gap:12px}
 main>header,main>footer,main>.mobileTabs{flex:none}
 main>.grid{min-height:0;overflow-y:auto;overscroll-behavior:contain;grid-template-rows:minmax(0,1fr);padding:2px}
 main>.grid>section{min-height:0;max-height:100%;gap:10px}
 main>.grid>section:first-child>.custom-scroll{min-height:0;max-height:none;padding-bottom:4px}
 main>.grid>section:nth-child(2){overflow:auto;padding-right:3px}
 main>.grid>section:nth-child(2)>*{flex-shrink:0}
 main>footer{padding-top:9px;gap:8px}
 main>footer>div:last-child{display:grid;grid-template-columns:1fr 1.3fr 42px;gap:7px}
 main>footer>div:last-child>*{min-width:0;padding:5px;min-height:44px;font-size:14px}
 main>footer>div:last-child>button:last-child span{display:none}
 main>footer>div:first-child{font-size:12px;gap:5px}
 main>footer>div:first-child>div{width:100%;justify-content:space-between;gap:4px}
 main>footer>div:first-child>div button{min-height:31px}
 main>footer>div:first-child>button{min-height:32px;padding:4px 8px}
 input[type=text],input[type=number]{font-size:16px!important}
 .dark-scroll{overscroll-behavior:contain}
 main>.mobileTabs button{min-height:39px}
 main header>div:nth-child(2){margin-right:auto}
 main header>div:nth-child(3){font-size:12px}
 main>.grid>section:first-child>.relative.rounded-2xl{padding:9px;gap:8px}
 main>.grid>section:first-child>.relative.rounded-2xl p{display:none}
 main>.grid>section:first-child>.relative.rounded-2xl>div:nth-child(2)>div{column-gap:5px}
 main .custom-scroll>div{flex-shrink:0}
}
@media(max-width:370px),(max-height:700px) and (max-width:1023px){
 main[class]{gap:7px;padding:9px}main header>div:nth-child(3){display:none}
 main>footer>div:first-child>span{display:none}main>footer>div:first-child>div{width:auto}
 main>footer>div:first-child>div button{padding:3px 6px}
 main>footer>div:first-child>div button:first-child{display:none}
 main>footer>div:last-child>*{font-size:13px;gap:4px}
 main h1{font-size:21px!important}main>.mobileTabs button{font-size:12px;gap:4px}
 main>.grid>section:first-child>div:nth-child(2)>div:last-child{font-size:11px}
}
@media(max-height:540px) and (orientation:landscape){
 #root>div:first-child{padding:5px}
 main[class]{max-width:100%;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:auto minmax(0,1fr) auto;height:100%;gap:7px;padding:10px}
 main>header{grid-column:1}main>header>div:first-child{display:none}
 main>.mobileTabs{grid-column:2;display:flex}
 main>.grid{grid-column:1/-1;display:block;overflow:auto}
 main>.grid>section{max-height:none}main>.grid>section:first-child>.custom-scroll{overflow:visible}
 main>.grid>section:first-child>div:first-child{display:none}
 main>footer{grid-column:1/-1;display:grid;grid-template-columns:1fr 1.4fr;align-items:center;gap:6px;padding-top:4px}
 main>footer>div:first-child>span,main>footer>div:first-child>div button:first-child{display:none}
 main>footer>div:first-child>div{width:auto}
 main>footer>div:last-child>button{padding:2px;min-height:39px}
}
@media(min-width:1024px) and (max-height:870px){
 #root>div:first-child{padding:9px 18px}
 main[class]{padding:16px 24px;gap:12px}
 main>.grid>section{gap:8px}
 main>.grid>section:nth-child(2) svg[aria-label]{max-height:clamp(112px,calc(100dvh - 568px),182px)}
 main>.grid>section:first-child>.custom-scroll{max-height:clamp(180px,calc(100dvh - 435px),340px)}
 main>footer{padding-top:9px;gap:8px}
}
@media(max-width:1023px) and (orientation:portrait),(max-width:710px) and (orientation:landscape){
 #root>div:first-child{padding-bottom:max(55px,env(safe-area-inset-bottom))}
}
@media(min-width:1024px) and (max-width:1450px){
 #root>div:first-child{padding-bottom:54px}
 main>.grid>section:first-child>.custom-scroll{max-height:clamp(160px,calc(100dvh - 482px),340px)}
}
main>footer>div:first-child>div button:first-child[data-host="false"]{display:inline-flex}
.modeBtn{background:#fff0c3;color:#674007;border-radius:9px;font-weight:800;padding:7px 10px}
.modes{margin:auto;border:0;border-radius:23px;width:min(94vw,470px);background:#fbf8f0;color:#202823;font:600 14px/1.5 'Plus Jakarta Sans',sans-serif;max-height:calc(100dvh - 66px);padding:17px;box-shadow:0 24px 90px #051e1ba6;transform:translateY(-16px)}
.modes[open]{display:flex;flex-direction:column;gap:12px}.modes::backdrop{background:#041f1dc9}
.modeHead,.modeTabs,.modePreview{display:flex;align-items:center;justify-content:space-between;gap:8px}.modeHead strong{font-size:21px}.modeHead button{background:white;border-radius:50%;width:38px;height:38px;font-size:24px}
.modeBody{overflow:auto;overscroll-behavior:contain;padding:3px}.modeTabs button{flex:1;background:white;border-radius:14px;border:1px solid #dedbcf;min-height:76px;font-weight:800;font-size:clamp(11px,3.3vw,14px)}
.modeTabs span{display:block;font-size:23px}.modeTabs [aria-pressed=true]{background:#e0f7ec;border:2px solid #15805c;color:#105a43}
.modeBody p,.modeTip{margin:13px 0;color:#505952}.modeTip{background:#fff0c3;padding:12px;border-radius:12px;color:#71451a}.modeBody label{display:block;flex:1;min-width:0;font-size:13px;font-weight:800;margin:9px 0}
.modeBody input,.modeBody select{display:block;background:white;border:1px solid #dcd7c9;border-radius:10px;padding:9px;margin-top:4px;width:100%;font-size:16px;font-weight:600}
.modePreview>div{border-top:6px solid #14a577;background:#fff;box-shadow:0 2px 5px #392a1521;text-align:center;width:106px;border-radius:8px;font-size:12px;padding:6px;overflow-wrap:anywhere}.modePreview b{display:block}.modePreview img{height:52px;width:100%;object-fit:contain}
.modeSave{background:#105a43;border-radius:12px;padding:12px;color:white;font-weight:800}.undoMode{color:#905026;display:block;padding:8px 0;font-size:13px}
@media(max-width:1023px){main>footer>div:first-child{justify-content:center}main>footer>div:first-child>div{width:auto}main>footer>div:first-child>span{display:none}}
@media(max-width:580px),(max-height:540px){main>footer>div:first-child>div button:first-child{display:none}.modeBtn{padding:4px 6px}}
@media(max-width:410px){main>footer>div:first-child>div button svg{display:none}main>footer>div:first-child>div button{padding-inline:4px}.modeBtn{font-size:11px}}
.modeList{display:grid;gap:10px;padding:3px;overflow:auto}
.modeList button,.modeSplash{display:flex;align-items:center;text-align:left;gap:14px;border-radius:17px;padding:18px 14px;background:#fff0c2;color:#653d0d;font-size:22px}
.modeList button:nth-child(2),.modeSplash.m1{background:#104a3d;color:#fff7da}.modeList button:nth-child(3){background:#e7e3ff;color:#412f6b}
.modeList button:hover{box-shadow:0 0 0 2px #14a577}.modeList button div{flex:1}.modeList b,.modeList small{display:block;font-size:17px}.modeList small{font-size:13px;font-weight:600;opacity:.9}.modeList span,.modeSplash span{font-size:32px}.modeHead strong{display:flex;align-items:center;gap:7px}
.theme0{--light:#ffe5a0;--accent:#ffbe42;--ink:#623611;--felt:#135642}
.theme1{--light:#b2f1dc;--accent:#4cd3ae;--ink:#083e39;--felt:#084354}
.theme2{--light:#e2d7ff;--accent:#bba0ff;--ink:#432481;--felt:#3c285d}
.selectPage{min-height:100dvh;background:radial-gradient(ellipse at 50% 36%,#14614d 0%,transparent 70%),repeating-linear-gradient(45deg,#ffffff03 0 1px,transparent 1px 5px),#05382f;display:flex;align-items:center;justify-content:center;padding:32px 4vw 54px;color:#fffaf0;font-family:'Plus Jakarta Sans',sans-serif;text-align:center}
.selectInner{width:min(1050px,100%)}.wordmark,.edition,.enter,.localLine{display:flex;align-items:center;justify-content:center;gap:10px}
.wordmark{font-size:28px;letter-spacing:-1.4px}.wordmark b{font-weight:800}.wordmark span{color:#65e1b6}
.edition{font-size:10px;font-weight:800;letter-spacing:3px;color:#ffda87;margin:6px 0 0}.edition:before,.edition:after{content:"";width:32px;height:1px;background:#ffda8777}
.selectInner h1{font-size:clamp(36px,4.4vw,58px);font-weight:800;letter-spacing:-.05em;line-height:1.1;margin:clamp(20px,4dvh,46px) 0}
.choices{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(12px,2vw,24px)}
.choice{display:flex;flex-direction:column;background:#fffaf0;color:#172d26;border-radius:26px;overflow:hidden;box-shadow:0 6px 0 #d0c8b7,0 19px 32px #001c1866;border:3px solid #fffaf0;transition:transform .22s;text-align:left}
.picture{display:grid;width:100%;place-items:center;background:radial-gradient(circle at 50% 12%,var(--light),var(--accent));border-radius:22px 22px 0 0;overflow:hidden}
.picture svg{height:clamp(145px,24dvh,218px);width:100%;transition:transform .3s}
.desc{padding:20px 7% 22px;flex:1}.desc strong{font-size:clamp(23px,2.4vw,30px);font-weight:800;letter-spacing:-.04em}.desc p{font-size:15px;font-weight:600;color:#52625d;margin-top:6px;line-height:1.5}
.enter{margin:0 7% 7%;align-self:stretch;justify-content:space-between;border-radius:14px;padding:14px 18px;background:var(--light);color:var(--ink);font-size:15px;font-weight:800}
.continueMatch,.localLine{margin-top:32px;font-size:14px;font-weight:600;color:#d1e8df}.localLine span{font-size:8px;color:#fc6}.continueMatch{text-decoration:underline;text-underline-offset:4px}
.choice:focus-visible{outline:4px solid #fff;outline-offset:6px}
@media(hover:hover) and (prefers-reduced-motion:no-preference){.choice:hover{transform:translateY(-7px)}.choice:hover svg{transform:scale(1.05)}.choice:hover .enter{background:var(--accent)}}
.room .felt-bg{background:radial-gradient(ellipse at center,var(--felt),#042e29 135%)}.roomBar{flex:none;display:flex;align-items:center;background:linear-gradient(115deg,var(--accent),var(--light) 55%);border-radius:16px;color:var(--ink);padding:4px 14px 4px 6px;gap:10px}
.roomBar svg{width:95px;height:58px}.roomBar strong{font-size:19px;font-weight:800;letter-spacing:-.03em}.roomBar p{font-size:13px;font-weight:600}
.roomBar .modeBtn{background:#fffdf8;color:var(--ink);margin-left:auto;padding:10px 14px;box-shadow:0 2px 0 #0002;font-size:14px;white-space:nowrap}
.room footer .modeBtn{background:var(--light);color:var(--ink)}
@media(min-width:1024px){.room main[class]{max-height:calc(100dvh - 74px);gap:12px;padding:16px 22px}.room main>.grid{min-height:0;overflow:auto}.room main>.grid>section{max-height:100%;min-height:0;gap:9px}.room main>.grid>section:first-child>.custom-scroll{max-height:none;min-height:0}.room main>.grid>section:nth-child(2){overflow:auto}.room main>.grid>section:nth-child(2)>*{flex:none}.mapBanner svg[aria-label]{max-height:clamp(90px,calc(100dvh - 665px),184px)}.room main>footer{padding-top:9px;gap:9px}}
@media(max-width:1023px){.roomBar{gap:6px;padding:5px 8px}.roomBar svg{width:60px;height:42px}.roomBar strong{font-size:16px}.roomBar p{font-size:11px}.roomBar .modeBtn{padding:9px;font-size:12px}.room main>.grid>section:first-child>div:not(.custom-scroll){flex:none}}
@media(max-width:490px){.roomBar svg{display:none}.roomBar p{font-size:10.5px}.roomBar strong{font-size:15px}}
@media(max-height:540px) and (orientation:landscape){.room main[class]{grid-template-rows:auto auto minmax(0,1fr) auto}.roomBar{grid-column:1/-1;padding:2px 9px}.roomBar svg{height:34px}.roomBar p{display:inline;margin-left:10px}.roomBar .modeBtn{padding:6px 9px}.room main>.grid>section:first-child{max-height:none}.room main>footer{padding-top:3px;gap:4px}.room main>footer>div:first-child{flex-wrap:nowrap}}
@media(max-width:730px) and (orientation:portrait),(max-width:540px){
.selectPage{padding:18px 4vw 58px}.selectInner{max-width:480px}.wordmark{font-size:22px}.wordmark svg{width:28px;height:28px}.edition{font-size:9px}.selectInner h1{font-size:clamp(26px,7vw,34px);margin:clamp(12px,3.2dvh,28px) 0}
.choices{grid-template-columns:1fr;gap:clamp(11px,2.1dvh,20px)}
.choice{display:grid;grid-template-columns:34% 1fr;grid-template-rows:1fr auto;border-radius:19px;box-shadow:0 4px 0 #d0c8b7,0 8px 20px #001c1844;min-height:clamp(105px,19dvh,162px)}
.picture{grid-row:1/3;align-self:stretch;border-radius:15px 0 0 15px}.picture svg{height:auto;transform:scale(1.2)}
.desc{padding:10px 12px 3px;align-self:center}.desc strong{font-size:20px}.desc p{font-size:12px;line-height:1.4;margin-top:2px}.enter{padding:0;background:none;margin:0 12px 10px;font-size:12px}.enter svg{width:16px}
.localLine,.continueMatch{font-size:11px;margin-top:20px;gap:6px}
}
@media(max-height:670px) and (orientation:portrait){.desc p{font-size:11px}.desc{padding:4px 8px}.desc strong{font-size:17px}.enter{margin:0 8px 4px}.localLine{display:none}.selectPage{padding-top:8px}}
@media(max-height:540px) and (orientation:landscape) and (min-width:541px){.selectPage{padding:8px 3vw 50px}.edition,.localLine{display:none}.wordmark{font-size:18px}.wordmark svg{width:22px;height:22px}.selectInner h1{font-size:22px;margin:5px 0 10px}.picture svg{height:clamp(65px,24dvh,115px)}.desc{padding:5px 9px}.desc strong{font-size:17px}.desc p{font-size:10px;line-height:1.3;margin-top:0}.enter{margin:1px 8px 6px;padding:4px 9px;font-size:11px}.choice{border-radius:15px}.picture{border-radius:12px 12px 0 0}.continueMatch{margin:10px 0 0}}
.lengthChoice{display:flex;gap:10px;align-items:center;font-size:13px;font-weight:700;margin-left:auto}.lengthChoice select{font-size:14px;font-weight:800;border-radius:10px;background:#ffffffab;color:var(--ink);padding:10px 6px;cursor:pointer;max-width:155px}
.roomBar .modeBtn{margin-left:0}
@media(max-width:800px){.lengthChoice span{display:none}.lengthChoice select{font-size:12px;padding:9px 4px}}
@media(max-width:610px){.roomBar svg,.roomBar p{display:none}.roomBar strong{font-size:14px}.roomBar{gap:5px}.lengthChoice select{max-width:112px}.roomBar .modeBtn{font-size:12px;padding:9px 6px}}
@media(max-width:380px){.roomBar strong{display:block;max-width:78px;font-size:12px}.roomBar .modeBtn,.lengthChoice select{font-size:11px;padding:9px 3px}.lengthChoice select{max-width:100px}}
@media(max-height:540px) and (orientation:landscape){.roomBar p{display:none}.roomBar strong{font-size:14px}.lengthChoice select{padding:5px}.room main>footer>div:first-child>div{width:auto}.room main[class]>footer{display:flex;flex-direction:row;justify-content:center}.room main>footer>div:last-child{display:flex}.room main>footer>div:last-child>button{padding:4px 7px;font-size:12px}.room main>footer>div:first-child>div button svg{display:none}}
@media(max-height:540px) and (orientation:landscape){
 .room main>.mobileTabs{grid-area:1/2}.room main>.roomBar{grid-row:2}
 .room main>.grid{grid-row:3}.room main>footer{grid-row:4}
 .room main[class]>footer{justify-content:flex-start}
 .room main>.mobileTabs button{min-height:32px}
 .room main>footer>div:first-child>button{font-size:11px}
}
.room .messageToast{pointer-events:none;top:8px;bottom:auto;left:0;right:0;width:max-content;max-width:94%;margin:auto;translate:0;transform:none}
.rideBtn{display:flex;align-items:center;justify-content:center;gap:3px;flex:none;padding:2px 5px;border:1px solid #dedbd1;background:#fffdf6;border-radius:12px;min-height:41px;font-size:15px;font-weight:900;color:#0d674e}
.rideBtn:hover,.fleet button:hover{background:#e7f8ef;border-color:#0b926c}
.rideBtn span:last-child{margin-top:-5px}
.garage .modeBody{display:block}.garage .modeSave:disabled{opacity:.5;cursor:default}
.showride{display:flex;align-items:center;justify-content:center;gap:18px;border-radius:18px;padding:8px 12px;overflow-wrap:anywhere}.showride span{flex:none}.showride b{display:block;font-weight:800;font-size:19px;line-height:1.2}.showride small{font-size:13px}
.fleet{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:12px 0}
.fleet button{display:grid;justify-items:center;background:white;border:2px solid #e5e3db;border-radius:13px;padding:8px 0;font-weight:800;font-size:12px}
.fleet button[aria-pressed=true]{background:#e2f8eb;border-color:#10966b;color:#0c674d}
.paintTitle,.garage .modeBody label.customPaint{display:flex;align-items:center;justify-content:space-between;font-weight:800}.paintTitle small{color:#627369;font-weight:600}
.paints{display:grid;grid-template-columns:repeat(6,1fr);margin:5px auto}
.paints button{display:grid;place-items:center;min-height:42px;border-radius:10px}
.paints i{display:grid;place-items:center;height:32px;width:32px;border-radius:50%;font:900 20px system-ui;color:white;text-shadow:0 1px 4px #000;box-shadow:inset 0 -3px 1px #0002,inset 0 0 0 1px #0002}
.paints button[aria-pressed=true] i{outline:2px solid #0e5848;outline-offset:2px}
.paints button:disabled{cursor:not-allowed}.paints button:disabled i{opacity:.65}.paints svg{background:#fffd;border-radius:50%;padding:3px;width:21px;height:21px}
.garage .modeBody input[type=color]{width:75px;height:34px;margin:0;padding:1px 4px;cursor:pointer}
@media(max-width:490px){.rideBtn{gap:0;padding:2px 4px}.rideBtn svg{width:32px}.room main .custom-scroll>[role=button]{gap:6px;padding:5px 7px}.room main>.grid>section:first-child>.relative.rounded-2xl{padding:7px;gap:5px}.room main>.grid>section:first-child>.relative.rounded-2xl>div:nth-child(2)>div{gap:3px}.garage{padding:12px}.showride{gap:10px}.showride b{font-size:16px}}
@media(max-width:365px){.rideBtn span:last-child{display:none}.room main>.grid>section:first-child>.relative.rounded-2xl>div:nth-child(2)>div>button{max-width:76px}}
.rideBtn{position:relative;background:linear-gradient(160deg,#fffaf0,#eee2c9);border-color:#c1ac82}
.rideBtn .idTag,.showride .idTag{display:inline-block;border:1px solid #fff6dc;border-radius:6px;font-size:10px;line-height:1.3;font-weight:800;padding:1px 4px;box-shadow:0 1px 2px #46332140}
.rideBtn .idTag{position:absolute;left:-6px;top:-6px}
.showride .idTag{font-size:12px;vertical-align:middle}
.showride svg,.fleet svg{filter:drop-shadow(0 3px 2px #49381730)}
.currency{font-size:13px;min-height:35px;padding:5px 8px;color:#0c5943;background:#fffdf8;border:1px solid #dcd6c6;font-weight:800;border-radius:9px;max-width:54%}
.onlineBtn,.returnRoom{background:#125343;color:white;border-radius:10px;padding:7px 11px;font-weight:800}
.selectInner .onlineBtn{margin-top:22px;color:#fff3cd;background:#ffffff0a;border:1px solid #efdcad99;padding:9px 25px}
.selectInner .localLine,.selectInner .continueMatch{margin:12px auto 0;display:flex;justify-content:center}
.online .modeSave{width:100%}.online button:disabled{opacity:.5}
.onlineSeat{display:flex;align-items:center;gap:10px;padding:9px;background:white;margin-top:6px;border-radius:12px}.onlineSeat b{overflow-wrap:anywhere}.onlineSeat small{margin-left:auto;white-space:nowrap}
.online [role=alert]{color:#912d1a;font-size:14px}.online .returnRoom{background:#e1f5e7;color:#10543c}
@media(max-width:500px){.room main>footer>div:first-child{gap:4px}.room main>footer>div:first-child>button{font-size:11px;padding:4px 5px}.room main>footer>div:first-child>div{gap:3px}}
@media(max-height:675px){.selectInner .localLine{display:none}.selectInner .onlineBtn{margin-top:14px;padding:5px 16px}}
.inviteBar{display:flex;gap:8px;margin:12px 0}.inviteBar button{flex:1;background:#10543c;color:white;font-weight:800;border-radius:12px;min-height:44px}.inviteBar button:first-child{background:#e1f5e7;color:#10543c}
.shareStatus{overflow-wrap:anywhere;user-select:all;color:#125343}.onlineSeat b{min-width:0}.online .modeHead{flex-shrink:0}.online .modeBody{min-height:0}
@media(max-width:440px){.online .modeHead strong{font-size:18px}.onlineSeat{flex-wrap:wrap}.onlineSeat b{flex:1}.onlineSeat small{white-space:normal}.online .modeSave,.onlineBtn,.online .undoMode{min-height:44px}}
@media(max-height:480px){.modes.online{max-height:96dvh;transform:none;padding:10px}}
.winChoice{border:1px solid #dcded0;background:#f5f6ed;padding:9px 12px;border-radius:12px}
.winChoice label{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px;color:#31423b;font-size:13px;font-weight:700}
.winChoice select,.winChoice strong{color:#105a43;font-weight:800;background:transparent;min-height:34px;max-width:100%}
.winChoice small{display:block;font-size:12px;line-height:1.4;color:#50645b;margin-top:2px}
@media(max-width:600px){.winChoice select{font-size:16px;min-height:44px}}
.roomBar.friendBar{gap:10px;padding:10px 16px}
.friendBar .joinFriends{margin-left:auto;border:1px solid #193e3333;background:#ffffffc9;color:#105343}
.friendBar .createRoom{background:#105343;color:white}
.friendBar .onlineBtn{font-size:14px;min-height:39px;padding:7px 16px}
.friendBar .onlineBtn:hover{box-shadow:0 0 0 2px #fff8}
.quickMatch{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.quickMatch label{flex:1}
.quickMatch .modeBtn{font-size:12px;margin:0;padding:8px 10px}
.roomForm,.roomQuick{display:grid;gap:12px}
.roomQuick{background:#eef3eb;border:1px solid #d8e4d7;padding:14px;border-radius:14px}
.roomQuick>div{display:flex;align-items:center;justify-content:space-between;gap:10px}
.roomQuick button{color:#105343;font-weight:700;font-size:13px;text-decoration:underline}
.room main>footer .localGuests button:first-child{display:inline-flex}
@media(max-width:580px){
 .roomBar.friendBar{gap:5px;padding:6px 8px}
 .friendBar .onlineBtn{font-size:12px;padding:5px 8px;min-height:36px}
 .friendBar strong{flex:1}
 .quickMatch{gap:6px}.quickMatch label{flex-basis:100%}
}
.club{
 min-height:100dvh;display:grid;place-items:center;padding:32px 18px 55px;
 color:#f9f6ed;font:600 14px/1.45 'Plus Jakarta Sans',sans-serif;
 background:radial-gradient(ellipse at 50% 10%,#17624c,transparent 72%),repeating-linear-gradient(50deg,#ffffff04 0 1px,transparent 1px 6px),#042f29
}
.club button{transition:background .16s,transform .16s,box-shadow .16s;cursor:pointer}
.club button:disabled{opacity:.48;cursor:default}
.club button:focus-visible{outline:3px solid #329eda;outline-offset:2px}
.club button:not(:disabled):hover{filter:brightness(1.06)}
.clubLogo,.clubWrap>header,.club button,.roomHeading,.inviteBand,.clubFooter,.currentMode,.setupTitle,.roomPerson,.saveRoom{display:flex;align-items:center;gap:9px}
.clubLogo{font-size:25px;letter-spacing:-1px;color:#fffced;justify-content:center}
.clubLogo b{font-weight:850}.clubLogo span{color:#ffd477}
.entryWrap{width:min(780px,100%);text-align:center}
.entryWrap .clubLogo{font-size:31px}
.clubEdition{font-size:11px;letter-spacing:4px;color:#ffdc94;margin:9px 0 32px;font-weight:800}
.club h1{font-weight:850;letter-spacing:-1.4px;font-size:30px;line-height:1.13}
.entryWrap h1{font-size:clamp(32px,5vw,50px);margin-bottom:32px}
.entryCards{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.entryCards button{position:relative;flex-direction:column;color:#352606;border-radius:28px;padding:18px 12px 32px;background:linear-gradient(145deg,#fff0ad,#ffbd45);box-shadow:inset 0 2px #fff9,0 7px #bc7a22,0 22px 35px #011e2066}
.entryCards button+button{background:linear-gradient(145deg,#b6ffdb,#45d6a5);box-shadow:inset 0 2px #fff9,0 7px #16855e,0 22px 35px #011e2066;color:#083e33}
.entryCards button:hover{transform:translateY(-4px)}
.entryCards button>svg{width:78%;max-height:174px}
.entryCards b{display:flex;align-items:center;gap:12px;font-size:25px;font-weight:850;letter-spacing:-.7px}
.entryCards button span{font-size:13px}
.clubWrap{width:min(966px,100%);min-width:0}
.setupWrap{width:min(825px,100%)}
.clubWrap>header{justify-content:space-between;margin-bottom:18px}
.backBtn{border:1px solid #ffffff50;padding:9px 14px;border-radius:12px;font-size:13px}
.roomPaper{background:#faf8f1;color:#1d3028;border-radius:26px;padding:24px;box-shadow:0 24px 65px #00171355;min-width:0}
.setupTitle,.clubFooter,.currentMode{justify-content:space-between;flex-wrap:wrap}
.setupTitle small,.inviteBand small{font-size:10px;letter-spacing:2px;font-weight:850;color:#147658}
.setupTitle h1{margin-top:4px}
.club label{display:grid;gap:6px;font-size:12px;color:#52625d;font-weight:750;min-width:0}
.club input:not([type=checkbox]),.club select,.settingGrid strong{
 display:block;min-width:0;width:100%;border:1px solid #d6dfd9;color:#193f34;font-weight:750;background:white;border-radius:10px;min-height:42px;padding:8px 11px;font-size:14px
}
.club input:focus,.club select:focus{outline:2px solid #23aa81}
.club select:disabled,.club input:disabled{opacity:1;appearance:none}
.club .modeCards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:20px 0}
.modeCards button{position:relative;flex-direction:column;text-align:center;gap:3px;padding:10px;border-radius:16px;background:#fff1cb;border:2px solid transparent}
.modeCards button:nth-child(2){background:#d8f6e8}
.modeCards button:nth-child(3){background:#ebe4ff}
.modeCards button[aria-pressed=true]{border-color:#117058;box-shadow:0 0 0 2px #14765720}
.modeCards button>svg:first-child{height:85px;max-width:100%}
.modeCards button>svg:last-child{position:absolute;right:7px;top:7px;stroke:#fff;border-radius:50%;background:#117058;padding:2px}
.modeCards b{font-size:16px;font-weight:850}
.modeCards small,.roomPerson small{display:block;font-size:12px;margin-top:2px;font-weight:550}
.roomHeading{margin-bottom:13px;flex-wrap:wrap}
.club h2{font-weight:850;font-size:18px;letter-spacing:-.5px}
.roomHeading>svg{color:#13855e}
.roomHeading button{margin-left:auto}
.quickPanel fieldset{min-width:0}
.settingGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.setupPaper .settingGrid{grid-template-columns:repeat(3,minmax(0,1fr))}
.club details{margin-top:16px;border-top:1px solid #dfe5dc}
.club summary{cursor:pointer;padding:14px 0 0;font-size:13px;color:#165842;font-weight:800}
.club details[open] summary{padding-bottom:12px}
.club label.ruleSwitch{display:flex;align-items:center;justify-content:space-between;padding:10px 0;font-size:13px;border-bottom:1px solid #e4e6df}
.club input[type=checkbox]{width:18px;height:18px;accent-color:#117957}
.clubFooter{border-top:1px solid #dedfd6;padding-top:16px;margin-top:18px;font-size:13px}
.clubFooter span,.roomNote{color:#63746a;font-size:12px}
.club .clubPrimary,.club .readyButton,.addBot,.currentMode button,.saveRoom button{
 background:#105a43;color:white;padding:12px 18px;border-radius:12px;font-weight:800;justify-content:center
}
.club .clubPrimary{background:#ffbf45;color:#372500;box-shadow:0 3px #d89822;font-size:14px}
.inviteBand{background:#113e36;color:#fff8e6;padding:15px 20px;border-radius:17px;flex-wrap:wrap}
.inviteBand small{display:block;color:#abd7c7}
.inviteBand strong{font-size:24px;font-weight:850;letter-spacing:3px}
.inviteBand button{border:1px solid #ffffff38;border-radius:10px;padding:10px}
.inviteBand .shareRoom{margin-left:auto;color:#ffdc95}
.waitingGrid{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:22px}
.waitingGrid>section,.roomSettings{min-width:0}
.addBot,.currentMode button{background:#d9f1e6;color:#0d6648;padding:8px 12px;font-size:13px}
.currentMode{color:#0c7053;font-weight:800;margin-bottom:14px}
.roomSettings{border-left:1px solid #dedfd6;padding-left:24px}
.roomSettings .modeCards button{padding:5px 2px}
.roomSettings .modeCards b{font-size:12px}
.roomSettings .modeCards small{display:none}
.roomSettings .modeCards button>svg:first-child{height:44px}
.roomPerson{padding:10px;border:1px solid #dfe5de;background:white;border-radius:14px;margin-bottom:7px;flex-wrap:wrap}
.roomPerson>div:first-of-type{flex:1;min-width:70px;overflow-wrap:anywhere}
.roomPerson small,.roomPerson>span{font-size:11px;color:#6d776f}
.roomPerson .isReady{background:#e1f7ed;color:#087653;font-weight:800;padding:5px 7px;border-radius:20px}
.personIcon{border:2px solid;display:grid;place-items:center;width:42px;height:39px;border-radius:11px}
.roomPerson button[title^=Remove]{color:#b13c38;padding:7px;border-radius:9px;background:#fff0ed}
.kickChoice{flex-basis:100%;display:flex;gap:12px;align-items:center;font-size:13px}
.kickChoice button{color:#9d3023;font-weight:bold;padding:6px}
.roomFeedback,.roomError,.waitingNote{margin:12px 0;padding:12px;border-radius:10px;background:#e0f2e9;color:#0d6648;overflow-wrap:anywhere}
.roomError{color:#852826;background:#ffe3e0}
.roomNote{margin:10px 0}
.clubFooter strong{margin-right:auto}
.club .readyButton[aria-pressed=true]{color:#0f694c;background:#ddf2e7}
.saveRoom{justify-content:flex-end}
@media(max-width:760px){
 .club{padding:16px 10px 40px;align-items:start}
 .entryClub{align-items:center}
 .clubWrap>header{padding:0 5px;margin-bottom:13px}
 .clubLogo{font-size:20px}
 .clubLogo svg{width:27px}
 .roomPaper{padding:15px;border-radius:19px}
 .waitingGrid{grid-template-columns:1fr;gap:14px}
 .roomSettings{border:0;border-top:1px solid #ddd;padding:14px 0 0}
 .setupPaper .settingGrid{grid-template-columns:repeat(2,minmax(0,1fr))}
 .club .modeCards{gap:6px;margin:14px 0}
 .modeCards button{padding:5px 2px}
 .modeCards button>svg:first-child{height:56px}
 .modeCards button b{font-size:12px}
 .modeCards small{display:none}
 .club h1{font-size:24px}
 .entryClub h1{font-size:32px}
 .clubFooter{position:sticky;bottom:0;z-index:2;padding:12px 0;background:#faf8f1;gap:7px}
 .clubFooter strong{width:100%}.clubFooter button{flex:auto}
 .club .clubPrimary,.club .readyButton{padding:11px 8px;font-size:13px}
 .club select,.club input:not([type=checkbox]){padding:7px;font-size:13px}
 .inviteBand{padding:12px;gap:5px}
 .inviteBand strong{font-size:19px;letter-spacing:1px}
 .inviteBand button{padding:7px;font-size:12px}
 .setupTitle>label{width:100%}
}
@media(max-width:600px){
 .entryCards{grid-template-columns:1fr}
 .entryWrap{max-width:398px}
 .entryCards button{padding:14px 10px 20px}
 .entryCards button>svg{height:clamp(75px,15dvh,130px)}
 .entryCards b{font-size:20px}
 .entryCards button span{font-size:12px}
 .clubEdition{margin-bottom:20px}
 .entryWrap h1{margin-bottom:20px}
}
@media(max-height:540px) and (min-width:601px){
 .entryCards button>svg{height:100px}
 .clubEdition{margin:0 0 10px}
 .entryClub h1{font-size:27px;margin-bottom:16px}
 .entryCards button{padding:9px 4px 13px}
 .entryCards b{font-size:20px}
}
`, "/board.html": `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="/icon.svg" type="image/svg+xml"><title>Monopoly.so \u2014 India Edition</title>
<style>
*{box-sizing:border-box}
:root{color-scheme:dark;--gold:#e7c581;--ink:#24271e}
body{margin:0;background:#0d1719;color:#f5f1e7;font-family:Inter,Arial,sans-serif;font-size:13px}
button{font:inherit;cursor:pointer;border:0;color:inherit;transition:.22s;background:none}
button:hover{filter:brightness(1.12)}
button:focus-visible{outline:2px solid #f8d78e;outline-offset:3px}
header{display:flex;align-items:center;justify-content:space-between;padding:17px 24px;border-bottom:1px solid #ffffff15;background:#101c20;gap:12px}
.brand{font-size:22px;font-weight:900;letter-spacing:-1px}.brand span{color:var(--gold)}
.label{font-size:10px;letter-spacing:2px;color:#8ca9a3;font-weight:700;text-transform:uppercase}
.headright{display:flex;align-items:center;gap:12px}
.pill{border:1px solid #c4ab6938;border-radius:30px;background:#e8bc6011;color:#e9cb8b;padding:8px 12px;font-size:11px}
#designs{display:grid;gap:8px;margin:14px 0}
#designs strong{font-size:14px}
#designs small{font-size:12px}
#designs .active:after{content:"\u2713";margin-left:auto;color:var(--gold);font-size:18px}
.themeSetting{display:flex;align-items:center;gap:10px;width:100%;background:#192d38;border:1px solid #40525c;border-radius:12px;padding:10px 12px;text-align:left;margin:14px 0}
.themeSetting small{display:block;color:var(--gold);margin-top:3px}
.themeSetting:after{content:"\u203A";margin-left:auto;font-size:22px;color:var(--gold)}
.themeSetting:hover{border-color:var(--gold)}
.design{display:flex;align-items:center;text-align:left;gap:10px;background:#18272b;border:1px solid #ffffff0c;padding:12px;border-radius:11px;min-width:0}
.design.active{border-color:#e6bd70;background:#443921;box-shadow:inset 0 0 18px #eabe5010}
.design strong{display:block;font-size:12px;line-height:1.3}
.design small{display:block;font-size:10px;color:#97aaa8;margin-top:4px}
.sample{flex-shrink:0;width:30px;height:37px;position:relative;border-radius:4px;background:#f2e4c5;border:2px solid #c9a567;box-shadow:0 3px 4px #0007}
.sample:before{content:"";position:absolute;inset:3px 2px auto;height:6px;background:#278b72}
.sample:after{content:"\u25C6";position:absolute;top:10px;left:0;right:0;text-align:center;color:#86622e;font-size:14px}
.s2{background:linear-gradient(145deg,#fffdf3,#e3c790);border-radius:7px;box-shadow:0 4px 0 #946528,0 7px 7px #0008}
.s2:before{top:auto;bottom:2px;background:#b43949;border-radius:2px}
.s3{background:#e8d2a2;border:2px dashed #bd9052}.s3:before{background:#bb593d}
.s4{background:#173b3c;border-color:#be9d59}.s4:after{color:#f1d085}.s4:before{background:#604b91}
.s5{background:linear-gradient(#7aceda 35%,#4c9366 35% 65%,#fff1ce 65%)}.s5:before{display:none}
.workspace{display:grid;grid-template-columns:minmax(0,1fr) 258px;min-height:650px}
.stage{position:relative;overflow:hidden;display:flex;align-items:center;flex-direction:column;justify-content:center;padding:16px 18px 20px;background:radial-gradient(ellipse at 47% 42%,#48513b 0%,#28372c 53%,#141f1b 100%)}
.stage:before{content:"";position:absolute;width:95%;aspect-ratio:1;border-radius:50%;border:1px solid #c6ad6650;box-shadow:0 0 0 30px #0000,0 0 0 31px #c6ad6640,0 0 0 90px #0000,0 0 0 91px #c6ad6628;pointer-events:none}
.stage:after{content:"";position:absolute;inset:0;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.88' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath filter='url(%23n)' opacity='.28' d='M0 0h180v180H0z'/%3E%3C/svg%3E");opacity:.32;pointer-events:none;mix-blend-mode:overlay}
.status{z-index:2;display:flex;align-items:center;gap:12px;border:1px solid #e1bf6740;background:#111f2ceb;border-radius:40px;padding:10px 15px;box-shadow:0 5px 14px #0003;margin-bottom:19px;font-size:12px}
.dot{width:8px;height:8px;border-radius:50%;background:#36d59a;box-shadow:0 0 10px #36d59a80}
.status span{color:#edca83}.status i{height:12px;border-left:1px solid #ffffff30}
.board{aspect-ratio:1;position:relative;z-index:1;container-type:inline-size;transform:perspective(1500px) rotateX(5deg)}
.frame{position:absolute;inset:0;border-radius:2.8%;background:linear-gradient(128deg,#8b5e29,#ffe5a3 15%,#ca9c51 34%,#f2d59b 52%,#785022 73%,#e8c07b 92%);box-shadow:0 4px 0 #91662e,0 9px 0 #4a301b,0 14px 0 #2b1c10,0 32px 35px #0008,0 7px 9px #0009}
.grid{position:absolute;inset:1.15%;display:grid;grid-template-columns:14.4% repeat(9,1fr) 14.4%;grid-template-rows:14.4% repeat(9,1fr) 14.4%;background:#463a26;border-radius:1.8%;overflow:visible;padding:.25%;gap:.16cqw}
.center{grid-area:2/2/11/11;position:relative;isolation:isolate;overflow:hidden;background:radial-gradient(ellipse at 35% 27%,#2b5950,#173f38 48%,#0b2927);border:.4cqw solid #b29558;box-shadow:inset 0 0 4cqw #0009,inset 0 0 0 .2cqw #080e0c;display:flex;align-items:center;justify-content:center}
.center:before{content:"";position:absolute;inset:2.8%;border:1px solid #d7b9789c;outline:1px solid #d7b97866;outline-offset:.6cqw;pointer-events:none}
.center:after,.tile:after{content:"";position:absolute;inset:0;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 140 140' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.73' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath filter='url(%23n)' opacity='.4' d='M0 0h140v140H0z'/%3E%3C/svg%3E");mix-blend-mode:overlay;opacity:.56;pointer-events:none;border-radius:inherit}
.ornament{position:absolute;width:95%;height:95%;pointer-events:none;opacity:.85}
.logo{position:absolute;transform:rotate(-32deg);text-align:center;z-index:1;pointer-events:none}
.word{font:900 5.2cqw Georgia,serif;letter-spacing:-.18cqw;background:linear-gradient(140deg,#203e37,#0d2224);color:#e9c88b;padding:.7cqw 1.8cqw;border:.28cqw solid #c7a76d;border-radius:.8cqw;box-shadow:0 .8cqw 1cqw #0008,inset 0 0 0 .35cqw #18302d,inset 0 0 0 .43cqw #8e794c;text-shadow:0 .25cqw #63471f}
.edition{font:600 1.35cqw Georgia;letter-spacing:.55cqw;color:#e8cd94;margin-top:1.2cqw}
.tile{padding:.4cqw .25cqw;position:relative;min-width:0;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;overflow:hidden;color:#2e291e;background:linear-gradient(135deg,#fff8e5,#e7d5ae);box-shadow:inset 0 0 .7cqw #78593a32;transition:transform .2s,box-shadow .2s,filter .2s;isolation:isolate}
.tile:hover,.tile:focus-visible{z-index:7;transform:translateY(-.85cqw) scale(1.08);box-shadow:0 1.5cqw 1.8cqw #0007,0 0 0 .2cqw #efd399;filter:brightness(1.07)}
.tile.selected{z-index:5;box-shadow:0 0 0 .32cqw #ffe3a1,0 .6cqw 1.3cqw #0008;transform:translateY(-.45cqw)}
.tile.passing{transform:translateY(-.9cqw);filter:brightness(1.22);z-index:8}
.name{font-size:1.39cqw;line-height:1.03;font-weight:800;letter-spacing:-.055cqw;position:relative;z-index:1;max-width:100%;overflow-wrap:anywhere}
.price{font-size:1.29cqw;font-weight:750;line-height:1.1;font-variant-numeric:tabular-nums}
.art{display:block;width:88%;height:48%;min-height:0;flex-shrink:1;filter:drop-shadow(0 .2cqw .1cqw #3b271820)}
.band{height:1.65cqw;width:100%;flex-shrink:0;background:linear-gradient(180deg,#ffffff3a,transparent 65%,#0002),var(--district);box-shadow:inset 0 1px #fff5,inset 0 -1px #0004}
.tile.bottom .band{order:-2}.tile.top .band{order:4}
.tile.side{display:grid;grid-template-columns:39% 61%;grid-template-rows:1fr .8fr;align-items:center;justify-items:center;gap:0;padding:.35cqw .4cqw}
.side .art{grid-area:1/1/3/2;width:100%;height:92%}
.side .name{align-self:end;font-size:1.33cqw}
.side .price{align-self:center;font-size:1.25cqw}
.side .band{position:absolute;width:1.2cqw;top:0;height:100%;right:0}
.side.left{padding-right:1.4cqw}
.side.right{padding-left:1.4cqw}
.side.right .band{right:auto;left:0}
.corner .name{font:900 1.75cqw Georgia;letter-spacing:.07cqw}
.corner .art{height:60%;width:75%}
.corner .price{font-size:1.1cqw}
.corner{background:linear-gradient(145deg,#fff7df,#e6c895)}
.corner .band,.special .band{display:none}
.tile.tl{border-radius:1.5cqw 0 0 0}.tile.tr{border-radius:0 1.5cqw 0 0}.tile.bl{border-radius:0 0 0 1.5cqw}.tile.br{border-radius:0 0 1.5cqw 0}
.die{position:absolute;z-index:3;width:8.45cqw;height:8.45cqw;border-radius:23%;padding:1.05cqw;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);gap:.25cqw;cursor:pointer;align-items:center;justify-items:center;border:.18cqw solid #f9daa0;transform:rotate(-18deg);background:linear-gradient(135deg,#fffef5,#f5e9ce 62%,#d4b987);box-shadow:inset .5cqw .6cqw .7cqw #fff9,inset -.4cqw -.5cqw .8cqw #98764138,0 .8cqw 0 #c2a676,0 1.1cqw 0 #8c724e,0 2cqw 2cqw #000b}
.die.one{top:17%;left:19%}.die.two{bottom:18%;right:19%;transform:rotate(22deg);background:linear-gradient(140deg,#327569,#154c42 55%,#08332d);box-shadow:inset .4cqw .4cqw 1cqw #a3e4ca55,inset -.4cqw -.4cqw .8cqw #0004,0 .8cqw 0 #0b352f,0 1.1cqw 0 #061f1b,0 2cqw 2cqw #000b}
.pip{width:1.35cqw;height:1.35cqw;background:radial-gradient(circle at 68% 70%,#edcb7b,#aa762c 64%,#695022);border-radius:50%;box-shadow:inset .13cqw .16cqw .22cqw #2f210a90,0 .1cqw .1cqw #fff9}
.two .pip{background:radial-gradient(circle at 65% 65%,#fff0b3,#c09448)}
.rolling.one{animation:roll1 1.05s ease-in-out}.rolling.two{animation:roll2 1.05s ease-in-out}
@keyframes roll1{0%{transform:rotate(-18deg)}35%{transform:translate(14cqw,5cqw) rotate(310deg) scale(1.3)}67%{transform:translate(7cqw,12cqw) rotate(600deg) scale(.92)}100%{transform:rotate(702deg)}}
@keyframes roll2{0%{transform:rotate(22deg)}35%{transform:translate(-13cqw,-6cqw) rotate(-290deg) scale(1.25)}70%{transform:translate(-4cqw,-11cqw) rotate(-510deg)}100%{transform:rotate(-698deg)}}
.token{position:absolute;z-index:9;width:5.2cqw;height:5.2cqw;pointer-events:none;transform:translate(-50%,-50%);transition:left .14s ease,top .14s ease;filter:drop-shadow(0 .55cqw .34cqw #000b)}
.token svg{width:100%;height:100%}
.house{position:absolute;width:2cqw;height:1.7cqw;bottom:0;left:42%;background:#168454;box-shadow:.25cqw .22cqw .25cqw #0006;z-index:3;clip-path:polygon(50% 0,100% 40%,90% 40%,90% 100%,10% 100%,10% 40%,0 40%)}
.house.red{background:#c94436}
.bottom .house{top:0}.side.left .house{right:0;left:auto;bottom:40%}
.action{margin-top:26px;width:fit-content;max-width:100%;z-index:2;display:flex;align-items:center;justify-content:center;gap:12px;padding:12px 14px 12px 18px;background:#11202d;border:1px solid #ffffff1f;border-radius:14px;box-shadow:0 8px 22px #0004}
.action strong{display:block;font-size:14px}
.action small{display:block;color:#a7b6bd;font-size:11px;margin-top:5px}
.roll{padding:14px 20px;background:linear-gradient(#fce09a,#e9b450);border:1px solid #f5d486;color:#282012;border-radius:10px;box-shadow:0 3px 0 #946b25;font-weight:850;white-space:nowrap}
.roll:active{transform:translateY(3px);box-shadow:none}
.roll:disabled{opacity:.6;cursor:wait}
aside{background:#101c20;padding:20px 16px;border-left:1px solid #ffffff12}
aside h2{font:23px Georgia;margin:7px 0 9px;color:#efd29b}
.desc{color:#a6b9b8;line-height:1.6;font-size:12px;margin:0 0 16px}






.info{display:flex;justify-content:space-between;align-items:center;margin:14px 0}
.info span{font-size:11px;color:#9bb2ae}
.info strong{font-size:13px;color:#e1c18b}
#district{display:flex;gap:6px;align-items:center;font-weight:700;font-size:12px}
.swatch{display:inline-block;width:10px;height:10px;border-radius:3px}
.choose{width:100%;padding:13px;border-radius:9px;background:#e5c280;color:#29231a;font-weight:800;margin:6px 0}
.hint{color:#859e9b;font-size:11px;line-height:1.6;margin:7px 0}
hr{border:none;border-top:1px solid #ffffff13;margin:17px 0}
.players{display:flex;flex-direction:column;gap:7px}
.player{padding:10px;display:flex;align-items:center;gap:9px;border:1px solid #ffffff0e;background:#1a2a30;border-radius:9px}
.avatar{height:29px;width:29px;display:grid;place-items:center;border-radius:50%;color:#192721;font-size:12px;font-weight:900}
.player b{font-size:12px}.player small{display:block;font-size:10px;color:#9eb2ad;margin-top:3px}
.player .cash{margin-left:auto;font-weight:700;font-size:11px;color:#e7c688}
.player.me{border-color:#d7b87966;background:#15392f}
.player .you{font-size:9px;color:#edcb82}
.toolbar{display:flex;gap:6px;margin-bottom:15px}
.toolbar button{flex:1;padding:10px 4px;border-radius:8px;background:#203239;border:1px solid #ffffff12;font-size:11px}
.toolbar .on{color:#edc57b;border-color:#edc57b66}
.footertext{padding:12px 20px;text-align:center;background:#0e191d;color:#77928d;font-size:11px;border-top:1px solid #ffffff10}
body[data-style="2"] .grid{gap:.38cqw;background:#4c3923;padding:.5cqw}
body[data-style="2"] .grid .tile{border-radius:.8cqw;background:linear-gradient(145deg,#fffdf5 12%,color-mix(in srgb,var(--district) 17%,#fff7df) 80%);box-shadow:inset .15cqw .18cqw .2cqw #fff,inset -.18cqw -.18cqw .25cqw #8d642944,0 .35cqw 0 #936c3b,0 .55cqw .65cqw #0009}
body[data-style="2"] .tile .band{background:linear-gradient(180deg,#fff4 0%,transparent 26%,#0002 90%),var(--district);border-radius:.3cqw}
body[data-style="2"] .grid .tile:not(.side) .band{position:absolute;bottom:0;height:2.5cqw;left:0}
body[data-style="2"] .grid .tile:not(.side):not(.special):not(.corner) .price{z-index:1;color:#fff;text-shadow:0 1px 2px #0008;position:absolute;bottom:.48cqw}
body[data-style="2"] .grid .tile:not(.side):not(.special):not(.corner){padding-bottom:2.7cqw}



body[data-style="3"] .tile{background:repeating-linear-gradient(0deg,#00000004 0 1px,transparent 1px 3px),#f1dbb1;border:1px dashed #9d734a;box-shadow:inset 0 0 1cqw #a7814b40}
body[data-style="3"] .tile .name{font-family:Georgia,serif}
body[data-style="3"] .tile .art{filter:sepia(.7) contrast(1.25)}
body[data-style="3"] .tile .price{border-top:1px dashed #80613a;width:90%;padding-top:.2cqw;font-family:monospace}
body[data-style="3"] .grid .tile:not(.side){clip-path:polygon(0 0,100% 0,100% 69%,92% 73%,100% 77%,100% 100%,0 100%,0 77%,8% 73%,0 69%)}
body[data-style="3"] .grid{background:#684729;gap:.24cqw}
body[data-style="3"] .center{background:radial-gradient(#55442a,#30291c)}
body[data-style="3"] .frame{background:linear-gradient(140deg,#a46436,#e6a96c,#6e3519)}
body[data-style="4"] .tile{background:radial-gradient(ellipse at 45% 40%,color-mix(in srgb,var(--district) 27%,#253e3c),#102627);color:#f4dfad;border:1px solid #b6955c;box-shadow:inset 0 0 1cqw #0008}
body[data-style="4"] .grid .tile{border-radius:.55cqw}
body[data-style="4"] .art{background:radial-gradient(ellipse,var(--district),#172e32);border:1px solid #d7b87b;border-radius:50%;max-width:85%;padding:.2cqw;filter:sepia(.55) brightness(1.18)}
body[data-style="4"] .name{font-family:Georgia,serif}
body[data-style="4"] .price{color:#efc979}
body[data-style="4"] .center{background:radial-gradient(ellipse,#173b46,#0b2027)}
body[data-style="4"] .grid{background:#352b20;gap:.26cqw}
body[data-style="5"] .tile{background:#fff2d4}
body[data-style="5"] .grid .tile:not(.side) .art{order:-1;width:100%;height:55%;background:linear-gradient(#91d5db,#ffe3ae);border-radius:.25cqw}
body[data-style="5"] .grid .tile:not(.side) .band{position:absolute;width:.6cqw;top:0;bottom:0;left:0;height:100%}
body[data-style="5"] .grid .tile:not(.side){padding:.15cqw .1cqw .35cqw .65cqw}
body[data-style="5"] .side .art{background:linear-gradient(#9edadd,#f8e4bd)}
body[data-style="5"] .center{background:radial-gradient(#26746a,#103c38)}
body[data-style="5"] .frame{background:linear-gradient(130deg,#ad7644,#f0d7a0,#a66c38)}
body[data-style] .grid .tile:hover,body[data-style] .grid .tile.selected{box-shadow:0 0 0 .3cqw #ffe097,0 1.1cqw 1.5cqw #0009}
body.flat .board{transform:none}
body.focus .workspace{grid-template-columns:1fr}body.focus aside{display:none}
@media(max-width:950px){.workspace{grid-template-columns:minmax(0,1fr) 220px}.stage{padding:14px 10px}}
@media(max-width:740px){header{padding:12px 14px}.headright .label{display:none}.workspace{display:block;min-height:0}.stage{padding:12px 9px 16px}.board{width:100%;min-width:0}.status{margin-bottom:13px}.action{margin-top:22px}aside{padding:18px;display:grid;grid-template-columns:1fr 1fr;gap:15px}.toolbar{grid-column:1/-1;margin:0}.player{padding:8px}.brand{font-size:19px}.roll{padding:12px}.action strong{font-size:12px}.action small{font-size:10px}.desc{font-size:11px}.footertext{font-size:10px}.pill{font-size:10px}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
#tools,#actions,.row,.opts{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
#tools{margin-bottom:12px}#actions{justify-content:flex-end}
.opt,dialog input,dialog select{border:1px solid #ffffff24;background:#21333e;padding:9px;border-radius:8px;font-size:12px}
.opt:hover,.opt.on{border-color:#e1bf7a;color:#f5d99d;background:#36443f}
.opt:disabled,.roll:disabled{opacity:.45;cursor:default}
.opt.main{background:#efcb81;color:#262115;font-weight:bold}
.opt.warn{color:#ffaca1}
#details,.copy{line-height:1.65;color:#c4d0ce;font-size:12px;margin:10px 0}
#seats{margin-top:14px}.player{width:100%;text-align:left;margin-top:5px}
dialog{width:min(470px,95vw);max-height:85dvh;border:1px solid #ffffff25;border-radius:18px;padding:20px;background:#11232c;color:#fff;box-shadow:0 24px 80px #0009}
dialog::backdrop{background:#05151399;backdrop-filter:blur(3px)}
dialog h2{font:23px Georgia;color:#efcb81;margin:0 auto 0 0}
dialog h3{margin:16px 0 8px;font-size:14px}
dialog .row{margin:9px 0;justify-content:space-between}
dialog label{display:flex;align-items:center;gap:8px;margin:8px 0}
dialog input[type=number]{width:110px}
dialog .box{padding:12px;border:1px solid #ffffff1c;border-radius:10px;margin:10px 0;background:#ffffff05}
dialog.tradeDialog{width:min(880px,96vw);max-height:91dvh;padding:0;background:#121e31;border:1px solid #33445c;border-radius:22px;overflow:auto}
.tradeDialog::backdrop{background:#050a12b8;backdrop-filter:blur(7px)}
.tradeHeader{display:flex;align-items:center;gap:10px;padding:20px 22px 14px;position:sticky;top:0;z-index:4;background:linear-gradient(#121e31 78%,#121e3100)}
.tradeHeading{display:flex;align-items:center;gap:11px;min-width:0;margin-right:auto}.tradeHeading h2{margin:0;font:800 24px Inter,Arial,sans-serif;color:#f4f6fb;letter-spacing:-.04em}
.tradeGlyph{display:grid;place-items:center;width:40px;height:40px;border:1px solid #e2bd6b99;border-radius:13px;color:#efc86d;font-size:24px;line-height:1;background:#27344b}.tradeOffers,.tradeClose{height:40px;display:inline-flex;align-items:center;gap:7px;border:1px solid #46556d;background:#1b2a40;color:#b8c5d8;border-radius:12px;padding:0 13px;font-weight:750}.tradeClose{width:40px;justify-content:center;padding:0;font-size:23px;font-weight:400}.tradeOffers:before{content:'\u25B1';font-size:18px;color:#ccd5e2}
.tradeBody{padding:0 22px 22px}.tradeRecipient{display:inline-flex;align-items:center;gap:9px;border:1px solid #e2bd6b;border-radius:24px;padding:6px 14px 6px 7px;background:#202e43;color:#eef2f8;font-size:16px;font-weight:800}.tradeRecipient .tradeAvatar{width:28px;height:28px}.tradeAvatar{display:grid;place-items:center;flex:none;width:34px;height:34px;border:2px solid var(--tradeColor,#e2bd6b);border-radius:50%;background:#101a2c;overflow:hidden}.tradeAvatar svg{width:100%;height:100%}
.tradeOfferGrid{display:grid;grid-template-columns:minmax(0,1fr) 42px minmax(0,1fr);gap:14px;align-items:stretch;margin-top:18px}.tradeSide{min-width:0;padding:17px 15px 14px;background:#080f1b;border:1px solid #28364d;border-radius:15px}.tradeSideTitle{color:#899ab3;font-size:12px;font-weight:850;letter-spacing:.12em;margin-bottom:14px}.tradeChips{display:flex;flex-wrap:wrap;align-content:flex-start;gap:8px;min-height:178px;max-height:228px;overflow:auto;padding:1px 3px 7px 1px}.tradeChip{display:inline-flex;align-items:center;gap:7px;min-height:39px;max-width:100%;padding:0 10px 0 0;border:1px solid #26354b;border-radius:10px;background:#0e1726;color:#e9edf5;font-weight:800;cursor:pointer}.tradeChip input{position:absolute;opacity:0;pointer-events:none}.tradeChip:hover{border-color:#e2bd6b}.tradeChip:has(input:checked){border-color:#e2bd6b;background:#27354a;box-shadow:0 0 0 1px #e2bd6b55}.tradeChipMark{width:6px;height:100%;min-height:37px;align-self:stretch;border-radius:9px 0 0 9px;background:var(--chip,#e2bd6b)}.tradeChipName{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tradeChipValue{color:#8798b1;font-variant-numeric:tabular-nums;font-weight:700}.tradeSwap{display:grid;place-items:center;color:#efc86d;font-size:26px}.tradeEmpty{color:#667891;font-size:12px;padding:8px 2px}.tradeFieldLabel{display:block;color:#899ab3;font-size:12px;font-weight:850;letter-spacing:.12em;margin:10px 0 7px}.tradeControl{display:grid;grid-template-columns:46px minmax(0,1fr) 46px;height:51px;border:1px solid #2b3a52;border-radius:13px;overflow:hidden;background:#0e1726}.tradeControl button{font-size:22px;color:#91a2b9;background:#172236}.tradeControl button:hover{background:#24344d;color:#f3d18a}.tradeControl input{width:100%;min-width:0;border:0;border-left:1px solid #1b2a40;border-right:1px solid #1b2a40;background:transparent;text-align:center;color:#f3d18a;font-size:20px;font-weight:850;outline:0}.tradeControl input::-webkit-inner-spin-button,.tradeControl input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}.tradePassControl{grid-template-columns:46px 50px 46px;justify-content:start}.tradePassControl input{font-size:16px;color:#f3f5fa}.tradeNote{margin:13px 0 0;color:#8394ad;font-size:12px;line-height:1.5}.tradeFooter{display:flex;justify-content:flex-end;gap:9px;align-items:center;margin-top:18px}.tradeSecondary,.tradePrimary{min-height:45px;border-radius:13px;padding:0 20px;font-size:14px;font-weight:850}.tradeSecondary{background:#1b2a40;border-color:#40516b;color:#d6deea}.tradePrimary{background:linear-gradient(#f8d98a,#d7a848);border-color:#f6d98d;color:#241e14;box-shadow:0 4px 0 #8d662c}.tradePrimary:active{transform:translateY(3px);box-shadow:none}.tradeRecipientLine{display:flex;align-items:center;gap:10px;color:#8293aa;font-size:16px;font-weight:750;margin:0 0 16px}.tradeRecipientLine .tradeYou{color:#d7e0ec}.tradeDirection{color:#95a7bd;font-size:22px}.tradeStatus{display:inline-flex;align-items:center;border-radius:14px;padding:5px 9px;background:#35312a;color:#f0cf88;font-size:10px;font-weight:900;letter-spacing:.05em;white-space:nowrap}.tradeListLabel{margin:2px 0 10px;color:#899ab3;font-size:12px;font-weight:850;letter-spacing:.12em}.tradeList{display:grid;gap:9px}.tradeRequest{display:flex;align-items:center;gap:10px;width:100%;padding:11px 13px;text-align:left;background:#080f1b;border:1px solid #2b394e;border-radius:14px}.tradeRequest:hover{border-color:#e2bd6b;background:#101b2d}.tradeRequestInfo{display:flex;align-items:baseline;gap:9px;min-width:0}.tradeRequestInfo strong{font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tradeRequestInfo span{color:#8293aa;font-size:12px;white-space:nowrap}.tradeListStatus{margin-left:auto}.tradeOfferCompare{display:grid;grid-template-columns:minmax(0,1fr) 42px minmax(0,1fr);gap:14px;align-items:stretch}.tradeOfferCard{min-height:105px;padding:15px;background:#080f1b;border:1px solid #28364d;border-radius:15px}.tradeOfferCard .tradeChips{min-height:0;max-height:none;overflow:visible}.tradeOfferCardTitle{color:#899ab3;font-size:12px;font-weight:850;letter-spacing:.12em;margin-bottom:12px}.tradeOfferActions{display:flex;justify-content:flex-end;gap:9px;margin-top:17px}.tradeOfferActions .tradeSecondary{padding:0 17px}.tradeOfferActions .tradePrimary{padding:0 24px}
@media(max-width:650px){.tradeHeader{padding:15px 14px 10px}.tradeBody{padding:0 14px 16px}.tradeHeading h2{font-size:20px}.tradeOffers{font-size:0;width:40px;padding:0;justify-content:center}.tradeOffers:before{font-size:20px}.tradeOfferGrid,.tradeOfferCompare{grid-template-columns:1fr;gap:10px}.tradeSwap{height:20px;transform:rotate(90deg)}.tradeChips{min-height:100px;max-height:190px}.tradeFooter,.tradeOfferActions{flex-wrap:wrap}.tradeFooter .opt,.tradeOfferActions .opt{flex:1}.tradeRequestInfo{display:grid;gap:2px}.tradeStatus{font-size:9px}}
.exitPrompt{text-align:center;padding:8px 2px 2px}.exitIcon{width:76px;height:76px;margin:0 auto 14px;display:grid;place-items:center;border:1px solid #e7c58199;border-radius:24px;background:radial-gradient(circle at 35% 25%,#3d6759,#142d2a 72%);box-shadow:inset 0 0 0 5px #e7c58112,0 10px 24px #0005}.exitIcon svg{width:42px;height:42px;stroke:#f5d697;fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}.exitPrompt .exitHeadline{display:block;color:#f5d697;font-size:16px}.exitPrompt .exitCopy{margin:7px auto 0;color:#a9bdb8;line-height:1.55;max-width:330px}.exitActions{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:17px}.exitActions .opt{width:100%;min-height:42px}.exitActions .warn{background:#713d42;color:#ffe8df;border-color:#dc8275}
.tradeTotal{display:block;margin-top:8px;color:#899ab3;font-size:11px;text-align:right}.tradeFilters{display:flex;gap:6px;margin:0 0 15px}.tradeFilters .opt{padding:6px 10px;border-radius:9px;font-size:11px}.tradeError{color:#ffaca1;min-height:18px}
#notice{position:fixed;bottom:16px;left:50%;transform:translateX(-50%);background:#142d2a;color:#f5d697;padding:13px 20px;border:1px solid #ba9956;border-radius:10px;z-index:40;pointer-events:none}
#notice:empty{display:none}
.grid .marked{outline:2px solid gold;z-index:4}
.owner{position:absolute;top:2px;right:2px;border:1px solid white;min-width:.95cqw;height:.95cqw;line-height:.88cqw;font-size:.8cqw;font-weight:900;color:#142321;border-radius:1cqw;z-index:3}
.token{border-bottom:2px solid var(--color);border-radius:40%}
body.low *{animation:none!important;transition:none!important}
#clock{font-variant-numeric:tabular-nums}
.status{flex-wrap:wrap;justify-content:center}
body.focus .pill{cursor:pointer}
.board{scale:var(--z,1);translate:var(--x,0px) var(--y,0px)}
.status,.action{z-index:12}
@media(max-width:740px){#tools,#seats{grid-column:1/-1}#seats{display:grid;grid-template-columns:1fr 1fr;gap:5px}.status{gap:6px;font-size:11px}.action{flex-wrap:wrap}.stage{overflow:clip}.info{flex-wrap:wrap}}
.grid .side.left{grid-template-columns:34% minmax(0,1fr);grid-template-rows:minmax(0,1.2fr) minmax(0,1fr)}
.grid .side.left .name{grid-area:1/2;align-self:end;text-wrap:balance;line-height:1.08}
.grid .side.left .price{grid-area:2/2;white-space:nowrap}
.grid .side.left .band{inset:0 0 0 auto}
/* Inner labels from Vacation down to Prison. */
.grid #tile19 .name,.grid #tile16 .name{font-size:1.21cqw}
@media(min-width:741px){.workspace{grid-template-columns:minmax(0,1fr) clamp(300px,27vw,368px)}}
.workspace aside{background:#111c2b;border-left:1px solid #293549;padding:0;display:block;min-width:0;font-family:Inter,system-ui,sans-serif;color:#f9fafb}
#tools{display:grid;grid-template-columns:1fr repeat(4,36px);gap:5px;padding:10px;border-bottom:1px solid #2a3749;margin:0}
#tools button{display:flex;align-items:center;justify-content:center;gap:6px;background:#192639;height:36px;border-radius:11px;color:#98a8bd;font-weight:750}
#tools .tr{color:#f6ca71;border:1px solid #84714e}
#tools .active{background:#f7c96d;color:#122034}
#tools svg,.chev{width:18px;height:18px;flex:none}
.badge{font-size:11px;background:#ec514f;color:white;width:17px;line-height:17px;border-radius:100%}
#seats{display:block;padding:0 12px 18px;margin:0}
.railTitle,.inventoryHead{display:flex;align-items:center;justify-content:space-between}
.railTitle{color:#9daabc;font-weight:800;letter-spacing:.045em;font-size:13px;margin:15px 2px 11px}
.railTitle span{color:#f6c96e}
.seat{border:1px solid #324052;background:#19263b;border-radius:16px;margin-bottom:10px;overflow:hidden}
.seat.current{border-color:var(--seat);box-shadow:0 0 0 1px color-mix(in srgb,var(--seat) 30%,transparent)}
.seatBtn{width:100%;display:block;text-align:left;padding:12px}
.seatBtn:hover{background:#23334a}
.identity{display:grid;grid-template-columns:40px minmax(0,1fr) auto 15px;align-items:center;gap:8px}
.pieceBox{display:grid;place-items:center;height:40px;background:#0f1c2c;border:2px solid var(--seat);border-radius:12px}
.who{font-size:15px;font-weight:800}
.who em{font:800 10px system-ui;color:var(--seat);background:color-mix(in srgb,var(--seat) 14%,transparent);padding:2px 5px;border-radius:4px;vertical-align:2px}
.where,.net{display:block;font-size:11.5px;color:#acb9cb;line-height:1.25;margin-top:3px}
.funds{text-align:right;color:#22bd8b;font-size:15px;font-weight:800;font-variant-numeric:tabular-nums}
.net{font-weight:500}
.chev{color:#9baac0;width:15px}
[aria-expanded=true] .chev{transform:rotate(180deg)}
.counts,.deeds{display:flex;flex-wrap:wrap;gap:5px}
.counts{margin-top:10px}
.frac,.deeds button{display:inline-flex;align-items:center;gap:4px;font-weight:700}
.frac{font-size:11px;border-radius:4px;padding:2px 6px;background:color-mix(in srgb,var(--c) 15%,transparent);color:color-mix(in srgb,var(--c) 65%,white)}
.frac:before,.deeds button:before{content:'';width:8px;height:8px;border-radius:100%;background:var(--c)}
.frac:before{width:6px;height:6px}
.inventory{border-top:1px solid #354156;padding:10px 12px 13px}
.inventoryHead{color:#a6b2c4;margin-bottom:9px;font-size:12px}
.inventoryHead b{color:#fff}
.deeds button{padding:4px 7px;font-size:11px;border:1px solid #2d3b4d;background:#101c2c;border-radius:6px}
.deeds button:hover{border-color:var(--c)}
@media(max-width:740px){#seats,#tools{max-width:470px;margin:auto}.workspace aside{padding:0 2px}}
</style>
<style>
.grid .tile.held:before{content:"";position:absolute;inset:0;pointer-events:none;z-index:2;border:clamp(1.5px,.42cqw,4px) solid var(--holder);border-radius:inherit;box-shadow:inset 0 0 0 1px #101e32aa,inset 0 0 1.5cqw color-mix(in srgb,var(--holder) 35%,transparent)}
.grid .tile .owner{inset:.15cqw auto auto .15cqw;background:var(--holder);color:#071825;border:0;border-radius:.35cqw;padding:.15cqw .32cqw;font:900 1.13cqw/1.1 system-ui;height:auto;box-shadow:0 1px 2px #0006}
.grid .tile.held:not(.side){padding-top:1.65cqw}
.grid .side .owner{top:auto;bottom:.25cqw;left:.35cqw}
.grid .side.right .owner{left:1.65cqw}
.grid .tile.side .price{grid-area:2/2}
.grid .tile.side .name{grid-area:1/2}
body[data-style] .grid .tile:not(.special) .band{background:var(--district);display:block}
.grid .buildings{display:flex;gap:.1cqw;position:absolute;right:.42cqw;top:.35cqw;z-index:4}
.grid .side .buildings{left:.5cqw;right:auto}
.grid .side.right .buildings{left:1.6cqw}
.buildings i{width:1.08cqw;height:1.14cqw;background:linear-gradient(115deg,#27ac69,#035130);clip-path:polygon(50% 0,100% 45%,90% 45%,90% 100%,10% 100%,10% 45%,0 45%)}
.buildings i.hotel{width:2.4cqw;background:linear-gradient(#ff6553,#a4161e);clip-path:polygon(0 32%,20% 0,80% 0,100% 32%,100% 100%,0 100%)}
.buildings{filter:drop-shadow(0 0 .12cqw white) drop-shadow(0 .12cqw .09cqw #12282d)}
.seat .seatBtn{border-left:4px solid var(--seat)}
.seat .who{color:var(--seat)}
.seat .deeds button{border:1px solid var(--seat);background:color-mix(in srgb,var(--seat) 17%,#101c2c);color:white}
.seat .deeds button:before{border-radius:2px;width:5px;height:13px}
.seat .deeds button b{color:var(--seat)}
#builder:empty{display:none}
#builder{max-width:260px;font-size:12px;line-height:1.45;color:#d6e6e3}
#builder button{background:#16694c;color:white;font-weight:750;padding:10px 12px;border-radius:8px}
#builder small{display:block;margin-top:3px}
.action{flex-wrap:wrap;justify-content:center}
@media(max-width:740px){#builder{max-width:100%}}
</style><style>
.frac.full{outline:1px solid var(--c);color:white}
.seat .deeds{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,120px),1fr));gap:6px}
.seat .deeds button{min-height:32px;text-align:left;line-height:1.2}
.deeds button span{flex:1;overflow-wrap:anywhere}
.deeds button strong{color:#81edbc;font-size:16px}
.grid .tile.ready .owner:after{content:' +';font-weight:900}
.grid .tile.held.bottom .band,.grid .tile.held.top .band{flex-shrink:1}
body[data-style] .grid .side:not(.special) .band{width:1.22cqw}
body[data-style="2"] .grid .tile:not(.side):not(.special) .price{background:#132131e8;color:white;padding:0 .36cqw;border-radius:.3cqw}
.grid .tile.held.side .art{height:55%;align-self:center}
.grid .tile.held:not(.side) .art{max-height:43%}

button:disabled{opacity:.45;cursor:not-allowed;filter:none}.token[hidden]{display:none!important}.headright{flex-wrap:wrap;justify-content:flex-end}.headright .opt:hover{background:#ffffff18}.seat .who{overflow-wrap:anywhere}.status{flex-wrap:wrap;justify-content:center}.action{flex-wrap:wrap}.die:disabled{opacity:.8}@media(max-width:600px){header{padding:12px}.headright .label{display:none}.headright{gap:4px}.headright button{font-size:11px}.status{font-size:11px;margin-bottom:10px}.action{max-width:100%}.stage{padding:8px}.board{width:100%;min-width:0}.stage{min-height:0}}

.deedArt{border-top:8px solid var(--strip);background:#fff0d1;padding:10px;border-radius:12px;margin:15px 0}.deedArt .art{height:90px;margin:auto}dialog summary{cursor:pointer;color:#f1cc83;padding:10px 0}dialog .opt{margin:3px 2px}dialog,.opt,.copy{font-size:14px}dialog[open]{animation:appear .18s ease-out}@keyframes appear{from{opacity:0;transform:translateY(8px)}}.die:disabled{opacity:1;cursor:default}.token svg{display:block}.token{background:#fff4d5;border:2px solid var(--color);border-radius:50%}.stage:after{z-index:0}.action{min-height:62px}#notice{top:12px;bottom:auto;max-width:92%;text-align:center}.headright{gap:7px}.status{max-width:100%}.status strong{overflow-wrap:anywhere}.action small{font-size:13px}#builder:empty{display:none}#actions{justify-content:center}#panel{overflow-wrap:anywhere}
@media(min-width:741px){.workspace aside{overflow:auto}}
@media(max-width:740px){.headright button{padding:7px;font-size:12px}.brand{font-size:18px}.stage{padding-bottom:14px}.workspace aside{display:block}.footertext{display:none}.action{width:100%;padding:10px;gap:8px}.status{font-size:12px}.board{transform:none}#tools{position:sticky;top:0;background:#111c2b;z-index:4}.action strong{font-size:14px}.action .opt{min-height:40px}.stage .action{margin-top:19px}}
 
.opt.roll,.opt.roll:hover{background:linear-gradient(#ffe39c,#f1b344);color:#262115;border-color:#efc365;padding:12px 21px;font-size:15px}
/* Size the play area from the actual header, turn and action bars. */
body{display:flex;flex-direction:column;height:100vh;height:100dvh}
header,.footertext{flex:none}
header{padding:10px 18px;gap:10px;padding-top:max(10px,env(safe-area-inset-top))}
.brand{white-space:nowrap}
.headright{flex-wrap:nowrap;gap:8px}
.headright .label{margin-right:5px}
.headright button{
 display:inline-flex;align-items:center;justify-content:center;gap:7px;white-space:nowrap;
 min-height:36px;padding:0 12px;border-radius:9px;background:#1a2c33;border:1px solid #35484e;
 color:#f3f0e7;font-size:13px;font-weight:650;transition:background .15s,border-color .15s
}
.headright svg{width:17px;height:17px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round}
.headright button:hover:enabled{border-color:#d3b477;background:#284047}
.headright button:active:enabled{background:#111f25}
.headright #expand{background:#383425;color:#ffda8d;border-color:#93784a}
@media(min-width:960px){#expand{min-width:142px}}
.headright #expand:hover,.headright #expand[aria-pressed=true]{background:#51432a;border-color:#ebc57e}
#expand .restore,.large #expand .enlarge{display:none}
.large #expand .restore{display:block}
#sidebarToggle[aria-expanded=false] svg{transform:scaleX(-1)}
#pauseMatch[hidden],#pauseMatch[aria-pressed=true] path:first-child,#pauseMatch:not([aria-pressed=true]) path:last-child{display:none}
#pauseMatch[aria-pressed=true]{color:#ffdc96;border-color:#c79649}
@media(max-width:1220px){#pauseLabel{display:none}}
@media(max-width:420px){.compact .brand{display:none}.compact .headright{width:100%;justify-content:space-between}}
.headright #lobby{background:transparent}
.headright #lobby:hover{background:#492f2c;border-color:#c98976;color:#ffd4bc}
.zoomTools{display:flex}
.zoomTools button{border-radius:0;padding:0;width:34px}
.zoomTools button:first-child{border-radius:9px 0 0 9px}
.zoomTools button:last-child{border-radius:0 9px 9px 0}
.zoomTools button:focus-visible{z-index:1}
.zoomTools #zoomReset{border-inline:0;width:52px;background:#122127;font:600 12px Arial,sans-serif;font-variant-numeric:tabular-nums;color:#f5d590}

#pcView,#zoom,.compact .headright :is(.label,#quickTrade,#expand,.zoomTools,#sidebarToggle),
.large #sidebarToggle,.large .footertext,.compact .footertext{display:none}
.compact #zoom{display:inline-flex}
.workspace{flex:1;display:grid;grid-template-columns:minmax(0,1fr) clamp(300px,27vw,368px);grid-template-rows:minmax(0,1fr);min-height:0}
.workspace aside{min-width:0;min-height:0;max-height:none;overflow:auto;overscroll-behavior:contain}
.workspace .stage{padding:9px 0;min-width:0;min-height:0;justify-content:flex-start}
.stage:before{top:50%;transform:translateY(-50%)}
.stage .status,.stage .action{flex:none;margin:0;max-width:calc(100% - 12px)}
.stage .action{padding:8px 12px;overflow:auto;max-height:34dvh}
.mapWindow{
 display:grid;place-items:center;grid-template:minmax(0,1fr)/minmax(0,1fr);
 flex:1 1 0;width:100%;min-width:0;min-height:0;position:relative;
 overflow:clip;isolation:isolate;container-type:size;padding-bottom:16px;z-index:1
}
.mapWindow .board{
 width:min(96cqw,calc(100cqh - 12px),760px);min-width:0;
 margin:0;transform-origin:center;transition:none;user-select:none;-webkit-user-select:none
}
.zoomed .board{touch-action:none;cursor:grab}
.zoomed .board.dragging,.zoomed .board.dragging *{cursor:grabbing}
.zoomed .board.dragging .tile{transform:none}

/* Enlarge uses the full height beside the players, with actions still accessible. */
.split .workspace{
 grid-template-rows:auto auto minmax(0,1fr);
 background:radial-gradient(ellipse at 34% 42%,#48513b,#28372c 53%,#141f1b)
}
.split .workspace .stage{display:contents}
.split .stage:before,.split .stage:after{display:none}
.split .mapWindow{grid-area:1/1/4/2}
:is(.large,.split) .mapWindow .board{width:min(96cqw,calc(100cqh - 16px),950px);transform:none}
.split .stage .status,.split .stage .action,.split .workspace aside{
 grid-column:2;margin:0;background:#111c2b;max-width:100%;width:100%;
 border-radius:0;box-shadow:none;border:0;border-bottom:1px solid #293549;gap:8px
}
.split .stage .status{grid-row:1;padding:12px 6px}
.split .stage .action{grid-row:2;text-align:center;padding:10px 6px}
.split .workspace aside{grid-row:3}
.split #tools button:last-child,.compact #tools button:last-child{display:none}
.split #tools,.compact #tools{grid-template-columns:minmax(62px,1fr) 54px repeat(3,40px)}
.split #builder:not(:empty){order:3;width:100%}

@media(max-height:840px){
 .footertext{display:none}
}
@media(max-height:720px){
 header{padding-block:6px}
 .workspace .stage{padding:5px 0}.stage .status{padding:5px 10px}.stage .action{padding:5px 10px;min-height:52px}
 .stage .action .opt.roll{padding:9px 18px}
}
@media(max-width:1080px){
 .headright .label{display:none}#sidebarLabel{display:none}
 .headright button{padding:0 9px}
}
@media(max-width:959px){
 #pcView{display:inline-flex}
 header{padding:6px 10px;gap:5px;padding-top:max(6px,env(safe-area-inset-top))}
 .brand{font-size:18px}.headright{gap:5px}
 .pcView .workspace{grid-template-columns:minmax(0,1fr) clamp(280px,33vw,320px)}
 .pcView .headright :is(#quickTrade,#expandLabel){display:none}
 .pcView:not(.split) #tools{grid-template-columns:minmax(58px,1fr) 48px repeat(4,31px)}
 .pcView .workspace aside{padding:0}
 .action .opt,dialog .opt,dialog select,dialog input{min-height:42px;font-size:14px}
 dialog{max-height:88dvh;width:min(94vw,480px);padding:14px;overscroll-behavior:contain}
 dialog input,dialog select{font-size:16px}dialog h2{font-size:20px}
}
.compact .workspace aside{padding:0}
.compact #tools{position:sticky;top:0;z-index:10;padding:6px 9px;background:#111c2b;max-width:none}
.compact #tools button{height:42px}
.compact #seats{max-width:none;padding:1px 9px 62px}
.compact .railTitle{margin:8px 0}
.compact .mapWindow .board{transform:none}
.compact .grid .tile:hover{transform:none}
.compact .status{font-size:12px;border-radius:13px;gap:7px;padding:7px 10px}
.compact .status strong{min-width:0;max-width:12ch;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}
.compact .action{padding:6px 8px;gap:6px;min-height:58px;justify-content:space-evenly}
.compact .action strong{font-size:14px}.compact .action small{font-size:12px;margin-top:2px}
.compact #builder{font-size:12px;max-width:100%}
.compact .stage:after,.compact .stage:before{display:none}
.compact.split .workspace{
 grid-template-columns:minmax(0,1fr) clamp(265px,39vw,365px);
 padding-left:env(safe-area-inset-left);padding-right:env(safe-area-inset-right)
}
.compact.split .stage :is(.status,.action){gap:5px;padding:8px 3px}
.compact.split #tools{padding:5px}.compact.split #tools button{height:38px}

.compact:not(.split) .workspace{
 grid-template-columns:100%;grid-template-rows:auto minmax(54px,1fr);overflow:auto
}
.compact:not(.split) .stage{padding:5px 7px;gap:4px}
.compact:not(.split) .stage .status{max-width:100%;width:100%;padding:8px 4px}
.compact:not(.split) .mapWindow{height:min(102vw,max(240px,calc(100dvh - 294px)),775px);flex:none}
.compact:not(.split) .mapWindow .board{width:min(100cqw,100cqh)}
.compact:not(.split) .stage .action{max-width:755px;width:100%}
.compact:not(.split) #actions{gap:4px}
.compact:not(.split) .action .opt{padding:7px 9px}
.compact:not(.split) #builder:not(:empty){order:3;width:100%;text-align:center;max-height:58px;overflow:auto}
.compact:not(.split) #builder small{display:inline;margin-left:6px}
@media(max-width:630px){
 .pcView .brand{display:none}
 .pcView .headright{width:100%;justify-content:center;flex-wrap:wrap}
 .headright button{font-size:12px;padding:0 7px}
 #lobby svg{display:none}
}
@media(max-width:549px){
 .pcView .workspace{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) minmax(110px,30%)}
 .pcView #expand,.pcView #sidebarToggle,.pcView #tools button:last-child{display:none}
 .pcView:not(.split) #tools{grid-template-columns:minmax(62px,1fr) 54px repeat(3,40px)}
 .pcView .stage .status{padding:6px}
}
@media(max-width:385px){
 .brand{font-size:15px}header{padding-inline:5px}.headright{gap:3px}
 .headright button{font-size:11px;padding:0 5px}
 .status{font-size:11px;gap:5px}.status strong{max-width:9ch}
 .action .opt{font-size:13px}.action strong{font-size:13px}.action small{font-size:11px}
}
.token.locator{display:grid;place-items:center;width:5.7cqw;height:4.6cqw;background:none;pointer-events:auto;cursor:pointer;filter:drop-shadow(0 .45cqw .27cqw #071b1cbb);z-index:10;outline-offset:.2cqw;border:0}
.token.locator svg{display:block;overflow:visible;position:relative;z-index:2}
.token.locator.west svg{transform:scaleX(-1)}
.token.locator.activePiece{width:6.45cqw;height:5.1cqw;z-index:11;filter:drop-shadow(0 .2cqw .2cqw #0b1717) drop-shadow(0 0 .22cqw #ffe8a5)}
.token.locator.activePiece:after{content:"";position:absolute;bottom:-.08cqw;height:1.15cqw;width:92%;border-radius:50%;background:#f5cb76;box-shadow:0 0 .65cqw #ffdf86}
.token.locator:not(.cornerPiece):before{content:"";position:absolute;left:50%;top:50%;width:6.9cqw;height:6.9cqw;transform:translate(-50%,-50%) rotate(var(--angle));background:var(--color);clip-path:polygon(38% 85%,62% 85%,50% 100%)}
.token.locator small{position:absolute;left:68%;bottom:74%;padding:.12cqw .38cqw;background:#15263b;border:.15cqw solid white;color:#fff;border-radius:1cqw;font:800 max(8px,1.58cqw)/1.15 system-ui;z-index:4;white-space:nowrap}
.token.locator.cornerPiece{width:7.6cqw;height:6cqw}
.token.locator.jailed{transition:none}
.cellBars{position:absolute;inset:-.6cqw -.3cqw -.3cqw;z-index:3;border-block:.48cqw solid #51473c;background:repeating-linear-gradient(90deg,#20242a 0 .25cqw,#bbb5a3 .25cqw .48cqw,transparent .48cqw 1.92cqw);border-radius:.4cqw}
#tile10.locked .price{color:#922d1a;font-size:0}
#tile10.locked .price:after{content:'DETAINED';font:900 1.12cqw/1 system-ui}
#activeId{display:grid;place-items:center;width:30px;height:23px;flex:none}
#activeId svg{width:100%;height:100%}
.pieceBox{position:relative}
@media(prefers-reduced-motion:no-preference){.cellBars{animation:shut .35s ease-out}@keyframes shut{from{clip-path:inset(0 0 100%)}to{clip-path:inset(0)}}}
.visitors,.visitors span{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.visitors{margin-bottom:12px;font-size:14px}.visitors span{background:#ffffff12;padding:4px 8px;border-radius:10px}
@media(max-width:400px){#activeId{width:17px;height:17px;font-size:11px}.status strong{max-width:8ch}}
@media(prefers-reduced-motion:reduce){.token.locator{transition:none}}
@media(max-width:480px){.stage .status strong{max-width:12ch}.stage .status{gap:5px}}
.grid .tile.corner.parked .art{visibility:hidden}
.token.locator.cornerPiece{width:8.6cqw;height:7.1cqw}
.token.locator.splitCell{width:6.15cqw;height:5.2cqw}
.token.locator.cornerPiece small{bottom:65%;left:70%;font-size:1.6cqw;line-height:1}
.token.locator.splitCell small{bottom:82%;left:42%}
.token.locator:not(.cornerPiece){height:4.9cqw}
.token.locator.activePiece:not(.cornerPiece){height:5.5cqw}
/* Cream enamel faces, brass bevels, jewel-toned district ribbons. */
body[data-style="1"] .grid{background:#624828;gap:.28cqw;padding:.36cqw}
body[data-style="1"] .grid .tile{background:linear-gradient(128deg,#fffcf3 12%,#fff7e6 58%,#f1e2c6);border-radius:.52cqw;box-shadow:inset 0 .18cqw .18cqw #fff,inset 0 -.23cqw .21cqw #c1a16d99,0 .2cqw .3cqw #24140288;color:#30271d}
body[data-style="1"] .grid .tile:not(.special):not(.side){padding-bottom:2.5cqw}
body[data-style="1"] .grid .tile:not(.side):not(.special) .band{position:absolute;inset:auto 0 0;height:2.44cqw;background:linear-gradient(#fff2,transparent 40%,#12060538),var(--district);border-top:.15cqw solid #e3c28c}
body[data-style="1"] .grid .tile:not(.side):not(.special) .price{position:absolute;bottom:.51cqw;color:white;text-shadow:0 1px 2px #231907aa;font-weight:800}
body[data-style="1"] .grid .tile.side:not(.special) .band{width:1.06cqw;background:linear-gradient(90deg,#0002,#fff2,#0002),var(--district)}
body[data-style="1"] .grid .tile .art{filter:drop-shadow(0 .24cqw .13cqw #59270638)}
body[data-style="1"] .grid .tile.selected{box-shadow:inset 0 0 0 .28cqw #f0ca75,0 0 .65cqw #f7d893}
.grid .tile.held:before{border-width:.31cqw;box-shadow:inset 0 0 0 .1cqw #2b211855}
.grid .tile .owner{color:var(--label);font-weight:900}
.seat .who,.seat .who em,.seat .funds{color:color-mix(in srgb,var(--seat) 58%,white)}
.lastThrow{display:block;font-size:11px;color:#ebcb8e;margin-top:4px}
.pieceBox{background:radial-gradient(ellipse at 50% 80%,#fff9de,#ebddc2);border:2px solid var(--seat)}
.pieceBox b,.token .plate{position:absolute;display:grid;place-items:center;z-index:5;border-radius:30%;font:900 10px/1 system-ui;background:var(--seat);top:-8px;left:-8px;border:1px solid #ffedc1;padding:2px;min-width:20px;box-shadow:0 1px 3px #0006}
.token.locator .plate{inset:auto auto 83% 50%;transform:translateX(-50%);background:var(--color);color:var(--ink);min-width:3.6cqw;font-size:clamp(7px,1.5cqw,15px);border-radius:.6cqw;padding:.23cqw .32cqw;border-width:.13cqw}
.token.locator.edge1 .plate{inset:50% auto auto 94%;transform:translateY(-50%)}
.token.locator.edge2 .plate{inset:85% auto auto 50%}
.token.locator.edge3 .plate{inset:50% 94% auto auto;transform:translateY(-50%)}
.token.locator.cornerPiece .plate{inset:auto auto 74% 23%;transform:translateX(-50%)}
.token.locator.splitCell .plate{inset:auto auto 74% 35%}
.token.locator small{left:85%;bottom:45%}
.token.locator:has(small) .plate{border-color:#fff5d7}
.token.locator:not(.cornerPiece).edge1 small{left:0;bottom:69%}
.token.locator:not(.cornerPiece).edge2 small{bottom:7%}
.die:disabled{opacity:1}
#tools{grid-template-columns:minmax(65px,1fr) 56px repeat(4,35px);padding-inline:6px;gap:4px}
#tools .bankBtn{color:#ffde95;background:#30312d;border:1px solid #ae925c;font-size:13px}
#tools .tr{font-size:13px;gap:4px}
.bankGrid{border:1px solid #caa46270;background:#1a3440;padding:5px 13px;border-radius:12px}
.bankGrid b{color:#ffde95}.bankInput{display:flex;align-items:center;gap:12px}
.bankInput input{width:100%;border:1px solid #597a8a;color:white;padding:10px;background:#162531;border-radius:10px}
.bankActions{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:10px 0}
#bankQuote{margin:10px 0;color:#fed886}
@media(max-width:350px),(max-height:430px){#tools .tr svg{display:none}}
#seats .seat{border-radius:14px;box-shadow:none;margin-bottom:7px;background:#14252c;border:1px solid #ffffff14}
#seats .seat.current{border-color:color-mix(in srgb,var(--seat) 70%,#fff3c9);background:linear-gradient(115deg,#173830,#12252c)}
#seats .seatBtn{padding:11px 10px;border:0}
#seats .seatBtn:hover{background:#ffffff07}
#seats .counts:empty{display:none}
#seats .who{font-size:14px;overflow-wrap:anywhere;color:#fff3d3}
#seats .funds{font-size:14px;color:#ffe2a3}
#seats .net,#seats .where,#seats .lastThrow{font-size:12px;color:#adbfbe}
#seats .deeds button{border:1px solid #ffffff12;background:#08191977;min-height:38px;font-size:12px}
#seats .deeds button:before{background:var(--c);height:18px}
#seats .deeds button strong{color:#75ebbe;font-size:11px}
#seats .inventoryHead{color:#c6d4ce}
#seats .inventoryHead b{color:#edcb82}
.buildNote{font-size:14px;font-weight:700;color:#ffe1a3;line-height:1.45}
.buildActions{margin-top:12px;padding:12px;border-radius:12px;background:#ffffff08;border:1px solid #ffffff16}
.buildActions .opt{min-height:42px;margin:5px 4px 0 0}
.buildActions .main{width:100%;margin:6px 0}
@media(max-width:740px){#seats{display:block}#seats .deeds button{min-height:44px}.deedArt{max-height:86px;overflow:hidden;display:grid;place-items:center}.deedArt .art{height:58px}}
/* Keep the label, price, ownership and development indicators in separate lanes. */
body[data-style] .grid .tile.side.left{grid-template-columns:30% minmax(0,1fr);grid-template-rows:58% 42%;padding:.24cqw 1.36cqw .24cqw .3cqw;column-gap:.12cqw}
body[data-style] .grid .tile.side.left .name{width:100%;align-self:end;font-size:1.32cqw;line-height:1.04;letter-spacing:-.025cqw;text-align:center;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
body[data-style] .grid .tile.side.left .price{font-size:1.29cqw;line-height:1.12;align-self:start;padding-top:.38cqw;color:inherit}
body[data-style] .grid .tile.side.left.special .name{grid-row:1/3;align-self:center}
body[data-style] .grid .tile.side.left .buildings{left:.28cqw;top:.24cqw;gap:.07cqw}
body[data-style] .grid .tile.side.left .buildings i:not(.hotel){width:.85cqw}
body[data-style] .grid .tile.side.left .owner{max-width:4cqw;font-size:.99cqw;line-height:1.05;white-space:nowrap}
body[data-style] .grid .tile.side.left .band{inset:0 0 0 auto;width:1.1cqw}
body .token.locator.packed{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));grid-template-rows:repeat(var(--rows),minmax(0,1fr));gap:.16cqw;padding:.15cqw;width:7.1cqw;height:6.7cqw;border:.11cqw solid #ebcf87aa;border-radius:.8cqw;background:#092922ed;filter:drop-shadow(0 .18cqw .24cqw #0007)}
body .token.locator.packed[hidden]{display:none}
body .token.locator.packed.cornerPiece{width:11.2cqw;height:7.9cqw}
body .token.locator.packed.splitCell{width:6cqw}
body .token.locator.packed:before,body .token.locator.packed:after{display:none}
.miniRide{position:relative;display:flex;min-width:0;min-height:0;align-items:center;justify-content:center;flex-direction:column;background:color-mix(in srgb,var(--paint) 21%,#081e1d);border-radius:.4cqw;overflow:hidden}
.miniRide.currentRide{box-shadow:inset 0 0 0 .17cqw #ffe38b}
.token.locator .miniRide svg{width:95%;height:65%;min-height:0;max-height:3.3cqw;flex:1}
.miniRide b{padding:0 .18cqw;line-height:1.03;font-weight:900;font-size:1.1cqw;color:var(--contrast);background:var(--paint);border-radius:.23cqw}
.crowd .miniRide b,.splitCell .miniRide b{font-size:.82cqw}
.miniRide .cellBars{inset:0;opacity:.7}
.visitors span{overflow-wrap:anywhere;max-width:100%}
body .token.locator[hidden]{display:none!important}
.visitors span{display:inline-flex;gap:6px;align-items:center;min-height:34px}
body .token.locator.nearCorner:not([hidden]){width:6.8cqw;height:3.24cqw;border-radius:.55cqw;background:#092922ef;display:flex;align-items:center;padding:.1cqw;gap:.08cqw}
body .token.locator.nearCorner:before,body .token.locator.nearCorner:after{display:none}
body .token.locator.nearCorner .plate{position:static;transform:none;min-width:0;font-size:1.14cqw}
body .token.locator.nearCorner.packed:not([hidden]){display:grid}
body .token.locator.nearCorner.packed .miniRide b{font-size:.7cqw}
body .token.locator.nearCorner.crowd .miniRide b{display:none}
.visitors{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(132px,100%),1fr));gap:6px}
.visitors>b{grid-column:1/-1}
.visitors span{min-width:0;line-height:1.25;gap:5px;padding:5px 7px}
.visitors span svg{flex-shrink:0}
/* Intrinsic SVG sizes must never expand a shared parking slot. */
body .token.locator.packed:not([hidden]){place-items:stretch;align-content:stretch;justify-content:stretch;box-sizing:border-box}
body .token.locator.packed:not(.cornerPiece):not(.nearCorner){height:6.7cqw}
.token.locator.packed .miniRide{width:100%;height:100%;min-height:0;min-width:0;display:grid;grid-template-rows:minmax(0,1fr) auto;justify-items:center;justify-content:stretch;align-items:center;contain:size;box-sizing:border-box}
.token.locator.packed .miniRide svg{display:block;min-width:0;min-height:0;width:100%;height:100%;max-height:3.4cqw;overflow:hidden}
.token.locator.packed .miniRide b{font-size:1cqw;line-height:1;max-width:100%;padding:0 .08cqw;white-space:nowrap}
.token.locator.packed.crowd .miniRide b{font-size:.74cqw}
.token.locator.packed.nearCorner .miniRide b{display:none}
.token.locator.packed .miniRide .cellBars{border-width:.14cqw}

/* The two sheets sit on the table beside the board on wide displays. */
#openBuild svg{color:#edca83}
@media(max-width:1080px){#openBuild span{display:none}}
@media(max-width:440px){
 .headright #openBuild{padding-inline:6px}
 .brand{font-size:15px}
 .headright button{font-size:11px;padding-inline:5px}
 header{padding-inline:5px}.headright{gap:3px}
}
@media(max-width:355px){.brand{font-size:13px}.headright button{padding-inline:4px}}
@media(max-width:349px){.compact .brand{display:none}.compact .headright{width:100%;justify-content:space-between}}
.buildActions svg,.estatePanel button svg,.estateBand svg,.stock svg,.auctionHeading svg,.estateEmpty svg{
 width:17px;height:17px;flex:none;vertical-align:middle
}
dialog.estatePanel{
 --goldFill:linear-gradient(#ffeba9,#e5b760 80%,#cc993e);
 --muted:#a6b5ce;--line:#303d51;--well:#0c1320;
 position:fixed;inset:0 auto 0 clamp(12px,1.6vw,30px);margin:auto 0;
 width:min(366px,calc(100vw - 24px));max-width:none;
 padding:0;max-height:min(86dvh,720px);overflow-y:auto;overscroll-behavior:contain;
 background:linear-gradient(155deg,#1a273a,#111a2b 50%,#0d1421);color:#f1f5fc;
 border:1px solid #887044;border-radius:20px;box-shadow:0 18px 52px #0008,0 3px 12px #0005;
 font:500 14px/1.4 Inter,Arial,sans-serif;font-variant-numeric:tabular-nums;
 scrollbar-width:thin;scrollbar-color:#536077 #101827
}
dialog.estatePanel::backdrop{background:#02081242;backdrop-filter:none}
@media(min-width:1120px){
 body:has(.estatePanel[open]):not(.split) .workspace .stage{padding-left:min(380px,32vw)}
 body.split:has(.estatePanel[open]) .mapWindow{padding-left:min(380px,32vw)}
}
.estatePanel :is(h2,h3,p){margin:0}
.estatePanel h2{font:850 25px/1.14 Inter,Arial,sans-serif;letter-spacing:-.7px;color:#f5f7ff}
.estatePanel h3{font-size:14px;margin:20px 0 10px;color:#ffe4a2}
.estatePanel p,.estatePanel small,.estateMeta,.levelRow,.bidLimits{color:var(--muted)}
.estatePanel p{line-height:1.5;margin-top:6px}
.estatePanel button{font-weight:700}
.estatePanel button:focus-visible{outline-offset:-3px}
.estateBand,.auctionHeading,.estateBand span,.auctionHeading>span,.auctionHeading>b,.estatePanel .main,.bidSubmit button,.deedControls button,.stock{
 display:flex;align-items:center;justify-content:center;gap:8px
}
.estateBand{
 justify-content:space-between;padding:6px 12px 6px 20px;
 position:sticky;top:0;z-index:2;
 background:linear-gradient(105deg,#0005,transparent),var(--deed);color:#fff
}
.estateBand>span,.estateEyebrow,.deedStats small,.auctionHeading>span,.bidder>strong{
 font-size:11px;font-weight:800;letter-spacing:1.25px;text-transform:uppercase
}
.estateBand>span{text-shadow:0 1px 4px #0009;background:#0a10188c;border-radius:20px;padding:5px 11px}
.estatePanel .estateClose{
 width:32px;height:32px;flex:none;border-radius:10px;background:#070e1c66;
 font:400 24px/1 Arial;color:white;display:grid;place-items:center
}
.estatePanel .estateClose:hover{background:#050912a8}
.estateTabs{
 position:sticky;top:44px;z-index:1;display:flex;gap:4px;
 padding:0 14px;background:#152134;border-bottom:1px solid var(--line)
}
.estateTabs button{padding:12px 3px 10px;color:#b4c2d7;flex:auto;font-size:12px;border-bottom:2px solid transparent}
.estateTabs [aria-pressed=true]{border-color:#f7cd7b;color:#ffda90}
.estateBody{padding:18px 20px 20px}
.estateMeta{display:flex;align-items:center;gap:10px;margin:5px 0 15px}
.estateMeta b,.auctionHeading>span{background:var(--goldFill);color:#221b0f;border-radius:20px;padding:2px 9px;font-size:12px}
.deedStats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.deedStats>div,.rentCard,.bidLead,.estateEmpty,.streetLink{
 background:var(--well);border:1px solid #ffffff14;border-radius:13px
}
.deedStats>div{padding:10px 12px}
.deedStats small,.estateEyebrow{display:block;color:#99aac5}
.deedStats strong{display:block;margin-top:4px;font-size:18px;font-weight:800;line-height:1.35}
.estatePlayer{display:inline-flex;align-items:center;gap:7px;min-width:0;vertical-align:middle;font-size:14px;font-weight:750}
.estatePlayer i{background:#0c1526;border:2px solid var(--seat);border-radius:50%;width:24px;height:24px;flex:none;display:grid;place-items:center}
.estatePlayer i svg{width:20px;height:20px}
.estatePlayer>span{min-width:0;overflow-wrap:anywhere}
.levelRow{display:flex;flex-wrap:wrap;gap:4px;align-items:center;font-size:12px;margin:14px 0}
.levelRow>i{width:15px;height:16px;border-radius:4px;background:#0a111d;border:1px solid #3d4a60}
.levelRow>.hotelSlot{width:22px}
.levelRow .built{background:#30b98b;border-color:#77e0ba;box-shadow:inset 0 -3px #0003}
.levelRow .built.hotelSlot{background:#f17162;border-color:#ffb3a8}
.levelRow span{margin-left:4px}.levelRow b{margin-left:auto;color:#ffdf98}
.estatePanel .buildActions{border:0;margin:0;padding:0;background:none}
.estatePanel .deedControls:not(:empty){margin:10px 0 15px}
.estatePanel .deedControls button,.estatePanel .estateEmpty button,.bidSubmit button{
 width:100%;margin:7px 0 0;border-radius:13px;font-size:15px;min-height:43px;
 background:linear-gradient(#1f2e45,#162237);border:1px solid #43546e;color:#ebf1fb
}
.estatePanel button.main,.estatePanel button.main:hover{
 background:var(--goldFill);color:#241b0a;border:1px solid #f4d48d;
 box-shadow:inset 0 2px 0 #fff4,0 3px 0 #906123,0 5px 12px #0003;font-weight:800
}
.estatePanel .buildActions .row{font-size:12px;color:var(--muted);margin:9px 2px}
.estatePanel .buildActions .row b{color:#ffdf98}
.estatePanel .buildNote{font-size:13px;margin-bottom:6px}
.estatePanel .buildActions small{display:block;margin-top:6px}
.rentCard{padding:13px}
.rentHeading,.rentLine,.streetLink,.bidLead,.bidder{display:flex;align-items:center;justify-content:space-between;gap:6px}
.rentHeading{margin-bottom:10px}
.stock{display:inline-flex;gap:5px;font-size:12px;color:#b1c2dc;font-weight:600}
.stock svg{width:14px}
.rentLine{padding:6px 8px;color:#c3cde0;font-size:13px;border-radius:7px}
.rentLine b{color:#ffdf9b}
.rentLine[aria-current=true]{background:#ebb45222;box-shadow:inset 0 0 0 1px #deb06570;color:#fff;font-weight:700}
.streetLink{margin:7px 0;padding:10px 12px;width:100%;text-align:left;border-left:5px solid var(--stripe)}
.streetLink small{display:block;font-weight:500;margin-top:3px}
.streetLink b{color:#f8d48c;font-size:12px}
.streetLink[aria-current=true],.streetLink:hover{background:#22314a}
.estatePanel .visitors{margin:17px 0 0;font-size:13px}
.estateEmpty{text-align:center;padding:20px 16px;margin-top:18px}
.estateEmpty>svg{display:block;margin:0 auto 8px;width:32px;height:32px;color:#f2cb7b}
.estateEmpty .opt{margin-top:14px}
.estateRules{list-style:none;padding:0;counter-reset:rule;margin-bottom:0}
.estateRules li{position:relative;counter-increment:rule;padding:12px 0 12px 36px;border-top:1px solid var(--line)}
.estateRules li:before{content:counter(rule);position:absolute;left:0;top:11px;width:24px;line-height:24px;text-align:center;border-radius:50%;background:#f5c7751c;color:#f7ce7c;font-weight:bold}
.estateRules li p{font-size:13px;margin-top:3px}

/* Auction controls stay within reach, even with a full room. */
dialog.auctionSheet{border-color:#35445c;border-top:6px solid var(--deed)}
.auctionHeading{justify-content:space-between;position:sticky;top:0;z-index:1;background:#192639;margin:-18px -20px 0;padding:14px 20px 12px}
.auctionHeading>span{padding:6px 12px;font-size:11px}
.auctionHeading>b{margin-left:auto;background:#0b1320;border:1px solid #957433;border-radius:20px;padding:6px 11px}
.auctionHeading>b svg{width:15px;color:#ffcf69}
.estatePanel .auctionMeta{margin-top:4px;font-size:13px}
.auctionMeta span{white-space:nowrap}
.bidLead{padding:14px 15px;margin-top:15px;gap:12px}
.bidLead strong{display:block;font-size:29px;font-weight:850;color:#ffe2a1;line-height:1.25;letter-spacing:-.7px}
.bidLead>span{color:#b5c4d9;font-size:13px}.bidLead>.estatePlayer{color:#f3f6ff;font-size:15px}
.estatePanel .localBidHint{font-size:12px;margin:11px 0 0}
.bidList{max-height:clamp(85px,21dvh,165px);overflow:auto;margin:8px 0 12px;scrollbar-width:thin}
.bidder{min-height:40px;width:100%;padding:7px 10px;border-radius:10px;color:#f2f4fc;border:1px solid transparent;text-align:left}
.bidder>strong{color:#98a9c5;font-size:10px;flex:none}
.bidder.leading{background:#f3d68b10}.bidder.leading strong{color:#ffda86}
.bidder.bidding{border-color:#678dc579;background:#366aa328}
.bidder.bidding strong{color:#a8d6ff}
button.bidder:hover{background:#243756}
.bidJumps,.bidStepper,.bidSubmit{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
.bidJumps button,.bidStepper{background:#192437;border:1px solid #3a4961;border-radius:11px;min-height:40px}
.bidJumps button:hover{background:#35322a;border-color:#c59b52}
.bidStepper{margin:10px 0;grid-template-columns:46px minmax(0,1fr) 46px;background:#111a29;gap:0;overflow:hidden}
.bidStepper button{font-size:21px;font-weight:400}
.bidStepper button:hover{background:#ffffff0c}
dialog .bidStepper input[type=number]{
 width:100%;min-height:47px;appearance:textfield;background:#0a111e;border:none;border-radius:0;
 font-size:21px;font-weight:800;text-align:center;color:#ffdf96;outline-offset:-3px
}
.bidStepper input::-webkit-inner-spin-button,.bidStepper input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}
.bidLimits{font-size:13px}
.bidLimits small{display:block;font-size:12px}
.bidSubmit{grid-template-columns:2fr 3fr;gap:9px;margin:5px 0 3px}
.bidSubmit button{min-height:48px}
.estatePanel .bidWaiting{padding:12px 10px;background:var(--well);border-radius:11px;text-align:center;color:#ffdc95}
@media(max-width:760px){
 dialog.estatePanel{inset:0;margin:auto;max-height:92dvh}
 dialog.estatePanel::backdrop{background:#03091694}
 .estateBody{padding:15px}
 .auctionHeading{margin:-15px -15px 0;padding:13px 15px}
 .estateBand{padding-left:15px}
}
@media(max-width:360px),(max-height:520px){
 .estateBody{padding:12px}
 .auctionHeading{margin:-12px -12px 0;padding:10px 12px}
 .deedStats>div{padding:7px 8px}.deedStats strong{font-size:16px}
 .estatePanel h2{font-size:22px}.estatePlayer{font-size:13px}
 .bidLead{margin-top:9px;padding:8px 12px}
 .bidLead strong{font-size:23px}
 .bidder{min-height:37px;padding:5px 8px}
 .bidList{margin-block:5px}
 .estateTabs button{font-size:11px}
}

@media(min-width:1024px){dialog.tradeDialog{width:min(760px,92vw);max-height:88dvh}.tradeHeader{padding:16px 18px 11px}.tradeBody{padding:0 18px 18px}}
</style></head>
<body data-style="1">
<header>
<div class="brand">Monopoly<span>.so</span></div>
<div class="headright">
 <div class="label">India Edition</div>
 <button id="openBuild" onclick="openBuildings()" title="House building" aria-label="House building">
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m2 11 10-8 10 8m-17-2v12h14V9m-10 12v-7h6v7"/></svg>
  <span>Build</span>
 </button>
 <button id="quickTrade" onclick="trades()">
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18l-4-4M21 17H3l4 4"/></svg>
  <span id="tradeLabel">Trades</span>
 </button>
 <button id="pcView" aria-pressed="false" onclick="togglePCView()">PC view</button>
 <button id="zoom" aria-pressed="false" onclick="zoomBoard()">Zoom</button>
 <div class="zoomTools" role="group" aria-label="Board zoom">
  <button id="zoomOut" title="Zoom out (\u2212)" aria-label="Zoom out" disabled><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg></button>
  <button id="zoomReset" title="Fit board (0) \xB7 Scroll to zoom and drag to pan" aria-label="Reset board zoom">100%</button>
  <button id="zoomIn" title="Zoom in (+)" aria-label="Zoom in"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14"/></svg></button>
 </div>
 <button class="pill" id="sidebarToggle" aria-controls="sidebar" aria-expanded="true" onclick="toggleSidebar()">
  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M15 4v16M8 9l3 3-3 3"/></svg>
  <span id="sidebarLabel">Hide sidebar</span>
 </button>
 <button id="expand" aria-pressed="false" aria-controls="mapWindow" onclick="expandBoard()">
  <svg viewBox="0 0 24 24" aria-hidden="true"><path class="enlarge" d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/><path class="restore" d="M10 4v6H4m16 0h-6V4m0 16v-6h6M4 14h6v6"/></svg>
  <span id="expandLabel">Enlarge board</span>
 </button>
 <button id="pauseMatch" onclick="pauseGame()" aria-label="Pause game" title="Pause game">
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14m8-14v14" stroke-width="4"/><path d="M6 4v16l13-8z" fill="currentColor"/></svg>
  <span id="pauseLabel">Pause</span>
 </button>
 <button id="lobby" onclick="returnLobby()">
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 8l-4 4 4 4m-4-4h11m-5-9h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7"/></svg>
  <span id="lobbyLabel">Lobby</span>
 </button>
</div>
</header>
<div class="workspace">
<section class="stage">
<div class="status"><b id="activeId"></b><strong id="actor">Your Turn</strong><i></i><span id="turn">Roll Dice</span><i></i><b id="cash"></b><span id="clock"></span></div>
<div class="mapWindow" id="mapWindow"><div class="board" id="board">
<div class="frame"></div>
<div class="grid" id="grid">
<div class="center">
<svg class="ornament" viewBox="0 0 500 500" fill="none" stroke="#c7aa71" stroke-width="1">
<defs>
<g id="deco">
<path d="M5 90V5H90M11 100V11H100M5 65H25V25H65V5M11 80L80 11M15 15H44V44H15ZM22 22H51V51H22ZM5 105L15 115L5 125M105 5L115 15L125 5"/>
<path d="M5 46L46 5M5 57L57 5M37 58L58 37M5 90Q30 90 30 65Q55 65 65 30Q90 30 90 5"/>
</g>
<g id="petal"><path d="M250 163Q220 185 250 219Q280 185 250 163ZM250 175V215M238 182L250 194L262 182"/></g>
</defs>
<use href="#deco"/><use href="#deco" transform="rotate(90 250 250)"/><use href="#deco" transform="rotate(180 250 250)"/><use href="#deco" transform="rotate(270 250 250)"/>
<path d="M5 125V240L15 250L5 260V375M495 125V240L485 250L495 260V375M125 5H240L250 15L260 5H375M125 495H240L250 485L260 495H375"/>
<g opacity=".65" id="flower"></g>
<circle cx="250" cy="250" r="68" opacity=".45"/>
<circle cx="250" cy="250" r="73" opacity=".35"/>
</svg>
<div class="logo"><div class="word">MONOPOLY.SO</div><div class="edition">INDIA EDITION</div></div>
<button class="die one" id="dice1" aria-label="Roll ivory die" onclick="roll()"></button>
<button class="die two" id="dice2" aria-label="Roll emerald die" onclick="roll()"></button>
</div>
</div>
<div class="token" id="token"></div></div>
</div>
<div class="action">
<div><strong id="actionTitle">Munnar \xB7 Kerala</strong><small id="actionText"></small></div>
<div id="builder"></div><div id="actions"></div>
</div>
</section>
<aside id="sidebar">
<div id="tools"></div>
<div id="seats"></div>
</aside></div>
<div class="footertext">Border = owner \xB7 Strip = set \xB7 Select a property to build \xB7 Space to roll \xB7 1\u20135 to change finish \xB7 Scroll to zoom \xB7 Drag to pan \xB7 Esc to reset view</div>
<dialog id="panel"></dialog><div id="notice" role="status"></div>
<script>
const $=id=>document.getElementById(id);
const styles=[
['Brass & Ivory','Letterpress','Warm parchment, engraved outlines and traditional illustrated landmarks. Closest to your reference.'],
['Floating Enamel','Raised tiles','Beveled porcelain, jewel-coloured enamel and individually floating property boxes.'],
['Railway Tickets','Vintage print','Textured ticket stock, perforated borders and sepia travel illustrations.'],
['Midnight Gold','Dark luxury','Deep lacquer, gold typography and collectible architectural medallions.'],
['Coastal Postcards','Scenic art','Colourful landscape illustrations, warm paper and destination-first property cards.']
];
const groups={
 r:['Residential','#216498'],e:['City Event','#478ba3'],x:['Tax Office','#af4435'],t:['Transportation','#52687c'],c:['Commercial','#aa5423'],m:['Market Event','#bb8132'],z:['Special Location','#a28552'],v:['Technology','#bc3984'],u:['Utility','#d5a534'],i:['Industrial','#da681c'],a:['Tourism','#057561'],h:['Heritage','#a03458'],f:['Financial','#986618'],p:['Premium Real Estate','#403487'],q:['Moscow \xB7 Montreal','#EC8DC5'],w:['Istanbul \xB7 Antalya','#FF9A90'],y:['Wonsan \xB7 Pyongyang','#B8DEE8']
};
const data=[
['START','z',0,'start'],['Indiranagar','r',1400,'home'],['City Event','e',0,'star'],['Anna Nagar','r',1500,'home'],['Tax Office','x',0,'tax'],['CSMT','t',2000,'train'],['Connaught Pl.','c',1800,'bank'],['Market Event','m',0,'market'],['Comm. Street','c',1750,'shop'],['T. Nagar','c',1900,'shop'],
['PRISON','z',0,'prison'],['MOSCOW','q',3000,'home'],['MONTREAL','q',1500,'home'],['TREASURE','m',0,'market'],['ISTANBUL','w',3200,'palace'],['AIRPORT','t',2000,'plane'],['ANTALYA','w',2200,'palace'],['WONSAN','y',2200,'home'],['ENERGY','u',1500,'bulb'],['PYONGYANG','y',2300,'home'],
['VACATION','z',0,'beach'],['Goa Beach','a',2600,'beach'],['Market Event','m',0,'market'],['Munnar','a',2400,'hills'],['Udaipur','a',2500,'palace'],['Delhi Airport','t',2400,'plane'],['Jaipur','h',2700,'palace'],['Agra','h',2600,'taj'],['Water Works','u',1500,'water'],['Varanasi','h',2550,'temple'],
['POLICE','z',0,'police'],['BKC','f',4000,'tower'],['Dalal St.','f',3800,'bank'],['City Event','e',0,'star'],['GIFT City','f',3500,'tower'],['Mumbai Air.','t',2400,'plane'],['Market Event','m',0,'market'],['Malabar Hill','p',4500,'home'],['Luxury Tax','x',0,'tax'],["Lutyens' Del.",'p',4400,'palace']
];
let design=1,selected=0,busy=false;
const money=n=>(rules.currency==='USD'?'$':'\u20B9')+n.toLocaleString(rules.currency==='USD'?'en-US':'en-IN');
const rect=(x,y,w,h,f,r=0)=>\`<rect x="\${x}" y="\${y}" width="\${w}" height="\${h}" fill="\${f}" rx="\${r}"/>\`;
const path=(d,f='none')=>\`<path d="\${d}" fill="\${f}"/>\`;
const circle=(x,y,r,f)=>\`<circle cx="\${x}" cy="\${y}" r="\${r}" fill="\${f}"/>\`;
const line=(x,y,X,Y)=>\`<path d="M\${x} \${y}L\${X} \${Y}" fill="none"/>\`;
function art(kind,id){
if(deedIcons[id])return '<img class="art" alt="" style="object-fit:contain" referrerpolicy="no-referrer" src="'+deedIcons[id]+'" onerror="delete deedIcons['+id+'];this.outerHTML=art(data['+id+'][3],'+id+')">';
let s='',cream='#f5e2c0',gold='#c28b3a',red='#a94a37',blue='#407a96',dark='#273e47',green='#207356';
let ground=path('M4 52Q30 48 76 52L67 55H14Z','#ad9569');
const windows=(x,y,c,r,dx=8,dy=9)=>Array.from({length:r},(_,a)=>Array.from({length:c},(_,b)=>rect(x+b*dx,y+a*dy,4,5,'#51737a')).join('')).join('');
const dome=(x,y,r,f)=>path(\`M\${x-r} \${y}Q\${x-r-3} \${y-r} \${x} \${y-r-5}Q\${x+r+3} \${y-r} \${x+r} \${y}Z\`,f)+line(x,y-r-5,x,y-r-10);
const wheel=(x,y,r=6)=>circle(x,y,r,'#302f2b')+circle(x,y,r*.58,'#d8c396')+circle(x,y,r*.18,'#6a5741');
switch(kind){
case 'hills':
s=circle(56,13,9,'#ecc05e')+path('M2 34L19 11L29 22L40 8L65 30L78 20V50H2Z','#839899')+path('M2 34Q19 17 41 29Q56 20 78 31V53H2Z','#6d9b55')+path('M2 46Q34 23 78 40V54H2Z','#376b3d');
for(let i=0;i<5;i++)s+=\`<path d="M\${4+i*13} 53Q\${9+i*11} 42 \${35+i*6} 34" stroke="#c1cf72" stroke-width="2.2" fill="none"/>\`;
s+=path('M15 42V22H18V42Z','#735435')+circle(14,21,7,green)+circle(21,19,6,'#4b824a')+circle(17,14,6,'#669853');break;
case 'palace':case 'taj':case 'temple':
let wall=kind==='taj'?'#ffedcd':'#edb17b',roof=kind==='taj'?'#e2d4b0':red;
s=ground+rect(8,31,64,20,wall)+rect(27,20,26,31,wall)+dome(40,20,12,roof);
for(let x of [9,60])s+=rect(x,24,11,27,wall)+dome(x+5.5,24,5.5,roof)+rect(x+3,30,5,10,dark);
s+=path('M33 51V37Q40 23 47 37V51Z','#644833')+rect(24,22,32,4,gold)+rect(5,50,70,4,'#b47f45');
for(let x of [22,53])s+=rect(x,36,5,10,'#765440',2);
if(kind==='temple')s+=path('M22 30L35 4H45L58 30Z',gold)+line(28,18,52,18)+line(25,24,55,24);break;
case 'beach':
s=circle(59,15,10,'#ecb542')+path('M2 38Q22 30 41 37T78 36V53H2Z','#72bfd0')+path('M2 44Q25 37 78 52H2Z','#edcb86')+path('M20 49Q33 29 25 14L29 13Q39 32 25 49Z','#9a6c3b');
for(let d of ['M27 16Q8 1 4 21Q16 14 27 16','M27 16Q42 0 51 19Q39 12 27 16','M27 16Q7 8 11 30Q19 18 27 16','M27 16Q29 0 15 3Q22 8 27 16','M27 16Q45 9 43 29Q34 17 27 16'])s+=path(d,'#4b8c55');
s+=line(57,29,52,48)+path('M41 29Q57 12 73 33Z',red)+path('M51 30L58 21L63 32Z',cream);break;
case 'train':
s=ground+line(3,54,77,54)+rect(9,29,61,15,dark,2)+rect(45,15,22,24,'#3d5b53',2)+rect(42,12,28,5,red,2)+rect(50,20,11,10,'#acd2cb')+rect(13,23,32,16,'#3d5051',5)+path('M16 24L13 9H25L22 24Z',dark)+rect(12,8,14,4,gold)+rect(5,38,69,5,red)+path('M9 43L3 50H15Z',gold);
for(let x of [19,36,55,67])s+=wheel(x,46,x===36?8:6);
s+=line(19,46,55,46)+circle(11,29,4,gold);break;
case 'plane':
s=path('M4 38L32 27L24 6L32 4L49 21L68 14Q79 13 76 20L51 34L44 54L36 55L38 38L17 44L8 50L5 47L12 39Z','#f5f1dd')+path('M6 38L33 29L69 16L75 17L47 31L15 42Z',blue)+path('M38 38L51 34L44 54H36Z','#abc6d1')+path('M4 38L4 24L11 24L19 33Z',red);break;
case 'bank':
s=ground+rect(8,47,64,5,'#b89055')+rect(12,42,56,5,cream)+rect(13,18,54,5,gold);
for(let x=16;x<66;x+=13)s+=rect(x,23,7,19,cream)+line(x+3,25,x+3,40);
s+=path('M6 18L40 3L74 18Z','#e2b96d')+circle(40,12,4,'#f5e2a2');break;
case 'tower':
for(let [x,y,w] of [[8,21,21],[52,17,19],[27,6,26]]){s+=rect(x,y,w,51-y,blue)+path(\`M\${x+w-6} \${y}h6V51h-6Z\`,'#365f71');for(let Y=y+5;Y<48;Y+=6)s+=\`<path d="M\${x+3} \${Y}H\${x+w-8}" stroke="#c5e3db" stroke-width="2"/>\`}
s+=ground+line(40,6,40,1)+circle(18,43,6,green);break;
case 'home':case 'hospital':
s=ground+rect(13,21,53,30,cream)+path('M7 22L39 5L72 22Z',kind==='hospital'?'#5e8983':red)+windows(19,27,2,2)+windows(51,27,2,2)+rect(35,34,11,17,dark);
if(kind==='hospital')s+=rect(36,13,7,16,'#bd3b3b')+rect(31,18,17,6,'#bd3b3b');
else s+=circle(13,42,8,green)+circle(68,44,6,green);break;
case 'shop':case 'market':
s=ground+rect(12,18,56,33,'#efc68b')+rect(17,29,27,16,'#80a8ad')+rect(49,28,13,23,dark)+rect(11,9,58,10,'#9a4835');
for(let x=0;x<7;x++)s+=path(\`M\${12+x*8} 18h8l3 10q-5 5-9 0Z\`,x%2?cream:red);
s+=line(30,29,30,45);break;
case 'factory':
s=ground+path('M50 35L53 5H61L65 35Z',red)+rect(52,10,10,6,cream)+path('M7 51V27L27 17V29L46 17V29L69 24V51Z','#b7795b')+windows(13,34,5,1,10)+rect(53,40,12,11,dark);break;
case 'prison':
s=ground+rect(10,9,60,42,'#a7987d',3)+path('M22 51V29Q40 5 58 29V51Z','#354042')+rect(6,5,68,8,'#c5b390');
for(let x=25;x<59;x+=6)s+=\`<path d="M\${x} 25V51" stroke="#c5c3b3" stroke-width="2.5"/>\`;s+=line(21,35,58,35);break;
case 'police':
s=path('M15 10L40 3L65 10L60 35Q55 47 40 55Q25 47 20 35Z','#2d526e')+path('M21 14L40 8L59 14L54 33Q51 41 40 48Q28 41 26 33Z','#477a93')+path('M40 15L44 24L55 25L47 32L49 42L40 36L31 42L33 32L25 25L36 24Z','#edc36c');break;
case 'start':s=path('M5 29L28 8V20H72V38H28V50Z','#c44737')+path('M12 29L24 17V24H68V28H24V36Z','#ec8360');break;
case 'tax':
s=path('M19 4H61V53L54 48L47 53L40 48L33 53L26 48L19 53Z','#fff2d2')+line(25,12,54,12)+line(25,18,54,18)+line(25,24,44,24)+circle(50,37,13,gold)+\`<text x="50" y="43" text-anchor="middle" font-size="18" fill="#5d421d" stroke="none">\${rules.currency==='USD'?'$':'\u20B9'}</text>\`;break;
case 'water':
s=ground+path('M40 3Q17 29 20 39C22 62 58 62 60 39Q63 29 40 3Z','#479bc4')+path('M28 36Q27 45 37 48','none','#fff',4);break;
case 'bulb':
s=path('M32 39Q32 34 26 28Q15 5 40 5Q65 5 54 28Q48 34 48 39Z','#f6c54a')+rect(32,39,16,11,dark,2)+line(35,45,45,45)+path('M37 39L34 21L40 26L46 21L43 39');
for(let a=0;a<8;a++){let t=a*Math.PI/4;s+=line(40+24*Math.cos(t),22+18*Math.sin(t),40+30*Math.cos(t),22+22*Math.sin(t))}break;
case 'star':
s=path('M13 18L40 5L67 18V46L40 56L13 46Z',blue)+path('M13 18L40 29L67 18L40 5Z','#a3cad1')+path('M36 27L44 27V54L36 54Z',gold)+path('M13 28L40 39L67 28V34L40 45L13 34Z',gold)+rect(35,33,10,10,'#e7b758',2);break;
case 'auto':
s=path('M6 36L11 14Q15 5 35 5H55Q66 5 68 16L74 36V47H6Z','#eeb43a')+path('M13 15H33V33H9Z','#4d7774')+path('M38 14H57L65 32H38Z','#365856')+path('M6 34H74V47H6Z','#19704e')+rect(8,38,10,5,'#ffdd8a',2)+rect(61,37,10,5,'#ffdd8a',2)+wheel(19,47,8)+wheel(60,47,8)+path('M10 13Q12 3 32 3H55Q66 4 69 13Z','#e3a325');break;
}
return \`<svg class="art" viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g stroke="#493923" stroke-width="1.18" stroke-linejoin="round" stroke-linecap="round">\${s}</g></svg>\`;
}
function tileContent(i){
let [n,g,p,k]=data[i];
if(i===19&&n==='Sriperumb.')n='Sriperum<br>budur';
if(i===16&&n==='Jamshedpur')n='Jamshed<br>pur';
if(i===13&&n==='Elec. City')n='Electronic<br>City';
return \`<span class="band"></span><span class="name">\${n}</span>\${art(k,i)}<span class="price">\${p?money(p):i===0?money(rules.passStartBonus):i===10?'VISITING':i===20?'FREE REST':i===30?'STATION':g==='x'?money(1000):''}</span>\`;
}
function tileColor(i){
 const fallback=groups[data[i][1]][1];
 if(i<11||i>19)return fallback;
 const t=tiles[i];
 return ({technology:'#9566E8',industrial:'#EB6262',transport:'#64748B',utility:'#F59E42',city_event:'#4495FF'})[t.district||t.type]||fallback;
}
function draw(){
document.querySelectorAll('.grid>.tile').forEach(x=>x.remove());
data.forEach((d,i)=>{
let r,c,side;
if(i===0){r=11;c=11;side='corner br'}
else if(i<10){r=11;c=11-i;side='bottom'}
else if(i===10){r=11;c=1;side='corner bl'}
else if(i<20){r=21-i;c=1;side='side left'}
else if(i===20){r=1;c=1;side='corner tl'}
else if(i<30){r=1;c=i-19;side='top'}
else if(i===30){r=1;c=11;side='corner tr'}
else{r=i-29;c=11;side='side right'}
let b=document.createElement('button');
b.className='tile '+side+(!d[2]?' special':'');
b.id='tile'+i;b.style.gridRow=r;b.style.gridColumn=c;b.style.setProperty('--district',chipColor(tiles[i]));
b.innerHTML=tileContent(i);
b.title=(i>=11&&i<=19?tiles[i].name:d[0])+' \xB7 '+groups[d[1]][0]+(d[2]?' \xB7 '+money(d[2]):'');
b.onclick=()=>details(i);
$('grid').appendChild(b);
});
inspect(selected);place();
}
function inspect(i){
selected=i;
document.querySelectorAll('.grid>.selected').forEach(t=>t.classList.remove('selected'));
$('tile'+i).classList.add('selected');
}
function themeSetting(){
 return \`<button class="themeSetting" onclick="boardThemes()"><span class="sample s\${design}" aria-hidden="true"></span><span>Board theme<small>\${styles[design-1][0]}</small></span></button>\`
}
function boardThemes(){
 const choices=styles.map(([name,finish],i)=>\`<button class="design\${design===i+1?' active':''}" aria-pressed="\${design===i+1}" onclick="chooseTheme(\${i+1});panel.close()"><span class="sample s\${i+1}" aria-hidden="true"></span><span><strong>\${name}</strong><small>\${finish}</small></span></button>\`)
 show('Board theme','<div id="designs">'+choices.join('')+'</div>'+opt('Back to settings','settings()'))
}
function chooseTheme(n){
 setDesign(n)
 try{localStorage.setItem('mso.boardTheme',String(n))}catch{}
}
function setDesign(n){
design=n;document.body.dataset.style=n;
inspect(selected);requestAnimationFrame(place);saveState()}
function face(el,n){
let map=[[5],[1,9],[1,5,9],[1,3,7,9],[1,3,5,7,9],[1,3,4,6,7,9]];
el.dataset.value=n;el.title='Die showing '+n;el.innerHTML=map[n-1].map(x=>\`<i class="pip" style="grid-row:\${Math.ceil(x/3)};grid-column:\${(x-1)%3+1}"></i>\`).join('');
}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
// View preferences can accompany an online game or a practice scenario.
const scene=(location.search||'').slice(1).split('&').find(key=>['online','shared','crowd','cash','net'].includes(key));
const remote=scene==='online'?JSON.parse(sessionStorage.getItem('mso.remote')||'null'):null;
const sample=['shared','crowd','cash','net'].includes(scene)
const practice=sample?{
 players:['Neha','Arjun','Riya','Farah','Sam','Diya','Raj','Kabir','Ira','Asha','Dev','Zoya'].slice(0,scene==='crowd'?12:3).map((name,i)=>({name,vehicle:['auto','car','lorry','scooter'][i%4],color:['#16b879','#ffbc42','#ed5144','#2684ff','#9451e6','#00888a','#fe7823','#105a43','#ec4899','#86bb18','#0284c7','#cb6b28'][i]})),
 rules:{durationType:'fixed_rounds',fixedRounds:5,turnTimer:'unlimited',winRule:scene==='cash'?'cash':'net'}
}:null
const config=sample?practice:remote?remote.config:JSON.parse(sessionStorage.getItem('mso.match')||'null');
if(!config || !Array.isArray(config.players) || config.players.length<2){location.replace('index.html');throw new Error('Open the lobby to start a match')}
const rules={winRule:'net',startingCash:15000,passStartBonus:1500,turnTimer:60,tradeSystem:true,propertyAuctions:true,auctionTimer:15,evenBuilding:true,completeSetRequired:true,mortgages:true,doubleBaseRent:true,durationType:'timed',timedMinutes:30,fixedRounds:20,rentMultiplier:1,buildingCostMultiplier:1,collectRentWhileDetained:true,extraTurnOnDoubles:true,freeParkingJackpot:false,...config?.rules};
rules.durationLabel=rules.durationType==='timed'?'Timed \xB7 '+rules.timedMinutes+' min':rules.durationType==='fixed_rounds'?rules.fixedRounds+' rounds':'Last standing';
const turnLimit=rules.turnTimer==='unlimited'?Infinity:rules.turnTimer;
const matchLimit=rules.durationType==='timed'?rules.timedMinutes*60:Infinity;
const safeName=n=>String(n||'Player').replace(/[^\\p{L}\\p{M}\\p{N} ._'-]/gu,'').trim().slice(0,20)||'Player';
let exitLobby=()=>{saveState();location.replace('index.html#'+(['party','strategy','customizer'][rules.gameMode?.mode]||'party'))}
function confirmLobbyExit(){if(busy)return;panel.close();exitLobby()}
function returnLobby(){if(busy)return;show('Leave the game?','<div class="exitPrompt"><div class="exitIcon" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="M25 10h25v44H25z"/><path d="M25 32H8m9-9-9 9 9 9"/><circle cx="43" cy="32" r="2" fill="currentColor" stroke="none"/></svg></div><strong class="exitHeadline">Return to the lobby?</strong><p class="exitCopy">Your current match will be saved before you leave the India board.</p><div class="exitActions">'+opt('Stay in game','panel.close()','main')+opt('Exit to lobby','confirmLobbyExit()','warn')+'</div></div>')}
const tiles=[
  // Bottom edge: 0 (BR corner) -> 10 (BL corner)
  { id: 0, name: 'Start', shortName: 'START', type: 'start', subtitle:'Collect '+money(rules.passStartBonus), level: 0 },
  { id: 1, name: 'Indiranagar', shortName: 'Indiranagar', city: 'Bengaluru', type: 'property', district: 'residential', price: 1400, baseRent: 140, upgradeCost: 700, mortgageValue: 700, ownerId: 'p1', level: 1 },
  { id: 2, name: 'City Events', shortName: 'City Event', type: 'city_event', subtitle: 'Draw Card', level: 0 },
  { id: 3, name: 'Anna Nagar', shortName: 'Anna Nagar', city: 'Chennai', type: 'property', district: 'residential', price: 1500, baseRent: 150, upgradeCost: 750, mortgageValue: 750, ownerId: 'p2', level: 0 },
  { id: 4, name: 'Income Tax', shortName: 'Tax Office', type: 'tax', subtitle: 'Pay '+money(1000), level: 0 },
  { id: 5, name: 'CSMT Mumbai', shortName: 'CSMT', city: 'Mumbai', type: 'transport', district: 'transport', price: 2000, baseRent: 250, upgradeCost: 0, mortgageValue: 1000, ownerId: 'p1', level: 0 },
  { id: 6, name: 'Connaught Place', shortName: 'Connaught Pl.', city: 'Delhi', type: 'property', district: 'commercial', price: 1800, baseRent: 180, upgradeCost: 900, mortgageValue: 900, ownerId: 'p1', level: 2 },
  { id: 7, name: 'Market Events', shortName: 'Market Event', type: 'market_event', subtitle: 'Draw Card', level: 0 },
  { id: 8, name: 'Commercial Street', shortName: 'Comm. Street', city: 'Bengaluru', type: 'property', district: 'commercial', price: 1750, baseRent: 175, upgradeCost: 875, mortgageValue: 875, ownerId: null, level: 0 },
  { id: 9, name: 'T. Nagar', shortName: 'T. Nagar', city: 'Chennai', type: 'property', district: 'commercial', price: 1900, baseRent: 190, upgradeCost: 950, mortgageValue: 950, ownerId: 'p3', level: 0 },

  // Left edge: 10 (BL corner) -> 20 (TL corner)
  { id: 10, name: 'Prison', shortName: 'PRISON', type: 'prison', subtitle: 'Visiting / Jail', level: 0 },
  { id: 11, name: 'Moscow', shortName: 'MOSCOW', city: 'Moscow', type: 'property', district: 'moscow_montreal', price: 3000, baseRent: 300, upgradeCost: 1500, mortgageValue: 1500, ownerId: 'p2', level: 2 },
  { id: 12, name: 'Montreal', shortName: 'MONTREAL', city: 'Montreal', type: 'property', district: 'moscow_montreal', price: 1500, baseRent: 150, upgradeCost: 750, mortgageValue: 750, ownerId: null, level: 0 },
  { id: 13, name: 'Treasure', shortName: 'TREASURE', type: 'market_event', subtitle: 'Draw Card', level: 0 },
  { id: 14, name: 'Istanbul', shortName: 'ISTANBUL', city: 'Istanbul', type: 'property', district: 'istanbul_antalya', price: 3200, baseRent: 320, upgradeCost: 1600, mortgageValue: 1600, ownerId: null, level: 0 },
  { id: 15, name: 'Airport', shortName: 'AIRPORT', city: 'Airport', type: 'transport', district: 'transport', price: 2000, baseRent: 250, upgradeCost: 0, mortgageValue: 1000, ownerId: 'p4', level: 0 },
  { id: 16, name: 'Antalya', shortName: 'ANTALYA', city: 'Antalya', type: 'property', district: 'istanbul_antalya', price: 2200, baseRent: 220, upgradeCost: 1100, mortgageValue: 1100, ownerId: 'p3', level: 1 },
  { id: 17, name: 'Wonsan', shortName: 'WONSAN', city: 'Wonsan', type: 'property', district: 'wonsan_pyongyang', price: 2200, baseRent: 220, upgradeCost: 1100, mortgageValue: 1100, ownerId: null, level: 0 },
  { id: 18, name: 'Energy', shortName: 'ENERGY', type: 'utility', subtitle: 'Utility', price: 1500, baseRent: 150, mortgageValue: 750, ownerId: null, level: 0 },
  { id: 19, name: 'Pyongyang', shortName: 'PYONGYANG', city: 'Pyongyang', type: 'property', district: 'wonsan_pyongyang', price: 2300, baseRent: 230, upgradeCost: 1150, mortgageValue: 1150, ownerId: 'p4', level: 0 },

  // Top edge: 20 (TL corner) -> 30 (TR corner)
  { id: 20, name: 'Vacation', shortName: 'VACATION', type: 'bank', subtitle: 'Free Rest', level: 0 },
  { id: 21, name: 'Goa', shortName: 'Goa Beach', city: 'Goa', type: 'property', district: 'tourism', price: 2600, baseRent: 260, upgradeCost: 1300, mortgageValue: 1300, ownerId: 'p1', level: 1 },
  { id: 22, name: 'Market Events', shortName: 'Market Event', type: 'market_event', subtitle: 'Draw Card', level: 0 },
  { id: 23, name: 'Munnar', shortName: 'Munnar', city: 'Kerala', type: 'property', district: 'tourism', price: 2400, baseRent: 240, upgradeCost: 1200, mortgageValue: 1200, ownerId: null, level: 0 },
  { id: 24, name: 'Udaipur', shortName: 'Udaipur', city: 'Rajasthan', type: 'property', district: 'tourism', price: 2500, baseRent: 250, upgradeCost: 1250, mortgageValue: 1250, ownerId: 'p3', level: 0 },
  { id: 25, name: 'Delhi Airport', shortName: 'Delhi Airport', city: 'DEL', type: 'transport', district: 'transport', price: 2400, baseRent: 300, upgradeCost: 0, mortgageValue: 1200, ownerId: null, level: 0 },
  { id: 26, name: 'Jaipur', shortName: 'Jaipur', city: 'Rajasthan', type: 'property', district: 'heritage', price: 2700, baseRent: 270, upgradeCost: 1350, mortgageValue: 1350, ownerId: 'p4', level: 1 },
  { id: 27, name: 'Agra', shortName: 'Agra', city: 'UP', type: 'property', district: 'heritage', price: 2600, baseRent: 260, upgradeCost: 1300, mortgageValue: 1300, ownerId: null, level: 0 },
  { id: 28, name: 'Water Works', shortName: 'Water Works', type: 'utility', price: 1500, baseRent: 150, mortgageValue: 750, ownerId: null, level: 0 },
  { id: 29, name: 'Varanasi', shortName: 'Varanasi', city: 'UP', type: 'property', district: 'heritage', price: 2550, baseRent: 255, upgradeCost: 1275, mortgageValue: 1275, ownerId: 'p2', level: 0 },

  // Right edge: 30 (TR corner) -> 39 -> back to 0
  { id: 30, name: 'Go to Prison', shortName: 'POLICE', type: 'police', subtitle: 'Arrest', level: 0 },
  { id: 31, name: 'Bandra Kurla Complex', shortName: 'BKC', city: 'Mumbai', type: 'property', district: 'financial', price: 4000, baseRent: 400, upgradeCost: 2000, mortgageValue: 2000, ownerId: 'p1', level: 3 },
  { id: 32, name: 'Dalal Street', shortName: 'Dalal St.', city: 'Mumbai', type: 'property', district: 'financial', price: 3800, baseRent: 380, upgradeCost: 1900, mortgageValue: 1900, ownerId: 'p1', level: 2 },
  { id: 33, name: 'City Events', shortName: 'City Event', type: 'city_event', subtitle: 'Draw Card', level: 0 },
  { id: 34, name: 'GIFT City', shortName: 'GIFT City', city: 'Gandhinagar', type: 'property', district: 'financial', price: 3500, baseRent: 350, upgradeCost: 1750, mortgageValue: 1750, ownerId: null, level: 0 },
  { id: 35, name: 'Mumbai Airport', shortName: 'Mumbai Air.', city: 'BOM', type: 'transport', district: 'transport', price: 2400, baseRent: 300, upgradeCost: 0, mortgageValue: 1200, ownerId: 'p1', level: 0 },
  { id: 36, name: 'Market Events', shortName: 'Market Event', type: 'market_event', subtitle: 'Draw Card', level: 0 },
  { id: 37, name: 'Malabar Hill', shortName: 'Malabar Hill', city: 'Mumbai', type: 'property', district: 'premium', price: 4500, baseRent: 450, upgradeCost: 2250, mortgageValue: 2250, ownerId: null, level: 0 },
  { id: 38, name: 'Income Tax', shortName: 'Luxury Tax', type: 'tax', subtitle: 'Pay '+money(1000), level: 0 },
  { id: 39, name: "Lutyens' Delhi", shortName: "Lutyens' Del.", city: 'Delhi', type: 'property', district: 'premium', price: 4400, baseRent: 440, upgradeCost: 2200, mortgageValue: 2200, ownerId: 'p2', level: 1 },
];
const players=(config?.players||[]).map((p,i)=>{
 const name=safeName(p.name),color=/^#[0-9a-f]{6}$/i.test(p.color)?p.color:'#4495ff';
 const tokens=['auto','car','lorry','scooter','taxi','local_train','metro','ev_car','cricket','chai','plane','elephant','houseboat','lighthouse'];
 return {id:'p'+i,seatId:p.id,avatarId:p.avatarId,bot:!!p.bot,name,initials:name.slice(0,2).toUpperCase(),color,cash:rules.startingCash,position:0,detainedTurns:0,freePrisonPasses:0,eliminated:false,token:{tokenId:tokens.includes(p.vehicle)?p.vehicle:'auto',finish:['gold','silver','matte_black','pearl'].includes(p.finish)?p.finish:'classic',accentColor:color}}
});
const offers=[];
for(const t of tiles){t.ownerId=null;t.level=0;t.mortgaged=false;t.upgradeCost=Math.round((t.upgradeCost??0)*rules.buildingCostMultiplier)}
tiles[0].subtitle='Collect '+money(rules.passStartBonus);
const market=[
  {
    id: 'm1',
    deck: 'market',
    title: 'Tech Investment Boom',
    description: 'Global venture funding surges across Bengaluru and Hyderabad tech corridors.',
    effectLabel: 'Receive '+money(2000),
    cashDelta: 2000,
  },
  {
    id: 'm2',
    deck: 'market',
    title: 'Infrastructure Dividend',
    description: 'New expressway and metro links boost commercial real estate yields.',
    effectLabel: 'Receive '+money(1500),
    cashDelta: 1500,
  },
  {
    id: 'm3',
    deck: 'market',
    title: 'Property Maintenance',
    description: 'Monsoon repairs are due across your managed properties.',
    effectLabel: 'Pay '+money(800),
    cashDelta: -800,
  },
  {
    id: 'm4',
    deck: 'market',
    title: 'Festival Season Demand',
    description: 'Record retail footfall increases returns across shopping districts.',
    effectLabel: 'Receive '+money(1200),
    cashDelta: 1200,
  },
];
const city=[
  {
    id: 'c1',
    deck: 'city',
    title: 'Cricket Tournament Win',
    description: 'Your city franchise lifts the championship trophy!',
    effectLabel: 'Receive '+money(1800),
    cashDelta: 1800,
  },
  {
    id: 'c2',
    deck: 'city',
    title: 'Tax Refund Approved',
    description: 'The Income Tax department processes an early refund.',
    effectLabel: 'Receive '+money(1000),
    cashDelta: 1000,
  },
  {
    id: 'c3',
    deck: 'city',
    title: 'Traffic Fine',
    description: 'Automated camera challan issued on the expressway.',
    effectLabel: 'Pay '+money(500),
    cashDelta: -500,
  },
  {
    id: 'c4',
    deck: 'city',
    title: 'Advance to Start',
    description: 'Direct flight cleared to Start platform. Collect your bonus!',
    effectLabel: 'Move to Start (+'+money(rules.passStartBonus)+')',
    cashDelta: 1500,
    moveTo: 0,
  },
];
const catalog=[
  { id: 'auto', name: 'Auto-Rickshaw' },
  { id: 'car', name: 'Car' }, { id: 'lorry', name: 'Lorry' },
  { id: 'taxi', name: 'Classic Taxi' },
  { id: 'scooter', name: 'Scooter' },
  { id: 'local_train', name: 'Mumbai Local' },
  { id: 'metro', name: 'Metro Train' },
  { id: 'ev_car', name: 'Electric Car' },
  { id: 'cricket', name: 'Cricket Bat & Ball' },
  { id: 'chai', name: 'Chai Glass' },
  { id: 'plane', name: 'Aeroplane' },
  { id: 'elephant', name: 'Royal Elephant' },
  { id: 'houseboat', name: 'Houseboat' },
  { id: 'lighthouse', name: 'Lighthouse' },
];
const materials=[
  { id: 'classic', label: 'Classic Painted', primary: '#F5C66A', secondary: '#105A43', stroke: '#111B2D' },
  { id: 'gold', label: 'Polished Gold', primary: '#F7D279', secondary: '#C99326', stroke: '#5A3E0A' },
  { id: 'silver', label: 'Brushed Silver', primary: '#E2E8F0', secondary: '#94A3B8', stroke: '#334155' },
  { id: 'matte_black', label: 'Matte Black', primary: '#334155', secondary: '#0F172A', stroke: '#F5C66A' },
  { id: 'pearl', label: 'Pearl White', primary: '#FAF7EF', secondary: '#CBD5E1', stroke: '#475569' },
];


let lastDice=[1,1],pendingRoll=null;
let who=0,phase='roll',left=turnLimit,remaining=matchLimit,round=1,started=false,auction=null,card=null,logs=['Local match ready'],pickedGroup='',timer,scale=1,tx=0,ty=0,paused=false,doubles=false,jackpot=0;
const me=()=>players[who],by=id=>players.find(p=>p.id===id),owned=p=>tiles.filter(t=>t.ownerId===p.id),worth=p=>p.cash+(p.bank?.savings||0)-(p.bank?.debt||0)+owned(p).reduce((n,t)=>n+t.price+t.level*t.upgradeCost-(t.mortgaged?t.mortgageValue:0),0);
const lastStanding=rules.durationType==='last_standing'
const cashWins=!lastStanding&&rules.winRule==='cash'
const winLabel=lastStanding?'Last player standing':cashWins?'Highest cash':'Highest net worth'
function standings(){
 const entries=players.map(p=>({id:p.id,name:p.name,out:!!p.eliminated,score:cashWins?p.cash:worth(p)}))
 entries.sort((a,b)=>Number(a.out)-Number(b.out)||b.score-a.score)
 const top=entries[0]?.score
 return entries.map((e,i)=>({...e,winner:!e.out&&e.score===top,rank:e.out?null:1+entries.filter(other=>!other.out&&other.score>e.score).length}))
}
const fmt=n=>Number.isFinite(n)?String(Math.floor(Math.max(0,n)/60)).padStart(2,'0')+':'+String(Math.max(0,n)%60).padStart(2,'0'):'\u221E';
const opt=(label,fn,cl='',off=false)=>'<button class="opt '+cl+'" onclick="'+fn+'" '+(off?'disabled':'')+'>'+label+'</button>';
const row=(a,b)=>'<div class="row"><span>'+a+'</span><b>'+b+'</b></div>';
const panel=$('panel');
function show(title,html){panel.className='';panel.scrollTop=0;panel.innerHTML='<div class="row"><h2>'+title+'</h2>'+opt('Close','panel.close()')+'</div>'+html;if(!panel.open)panel.showModal()}
function tradeShow(title,html){panel.className='tradeDialog';panel.scrollTop=0;panel.innerHTML='<div class="tradeHeader"><div class="tradeHeading"><span class="tradeGlyph" aria-hidden="true">\u21C4</span><h2>'+title+'</h2></div>'+opt('Offers','trades()','tradeOffers')+opt('\xD7','panel.close()','tradeClose')+'</div><div class="tradeBody">'+html+'</div>';if(!panel.open)panel.showModal()}
function log(msg){logs.unshift((Number.isFinite(remaining)?fmt(remaining):'Round '+round)+' \xB7 '+msg);$('notice').textContent=msg;clearTimeout(timer);timer=setTimeout(()=>$('notice').textContent='',2400)}
function piece(t,size=40){
 let m=materials.find(a=>a.id===t.finish);
 if(Object.hasOwn(rides,t.tokenId))return vehicleSvg(t.tokenId,t.accentColor,size,t.finish==='classic'?'#ffc433':m.primary);
 return '<svg width="'+size+'" height="'+size+'" viewBox="2 2 32 32" fill="none">'+icons[t.tokenId].replaceAll('@mat.stroke',m.stroke).replaceAll('@fillMain',t.accentColor).replaceAll('@fillSub',m.secondary)+'</svg>'
}

const here=id=>players.filter(p=>!p.eliminated&&p.position===id).sort((a,b)=>Number(b===me())-Number(a===me()));
function place(){
 const g=$('grid'),b=$('board'),w=b.clientWidth;
 for(const i of [0,10,20,30])$('tile'+i).classList.toggle('parked',here(i).length>0);
 players.forEach((p,i)=>{
 const pos=p.position,t=$('tile'+pos);if(!t)return;
 let el=$(i?'piece'+i:'token');
 if(!el){el=document.createElement('div');el.id='piece'+i;b.append(el)}
 const group=here(pos).filter(q=>pos!==10||!!q.detainedTurns===!!p.detainedTurns);
 el.hidden=p.eliminated||group[0]!==p;if(el.hidden)return;
 let x=t.offsetLeft+g.offsetLeft+t.offsetWidth/2,y=t.offsetTop+g.offsetTop+t.offsetHeight/2;
 const offset=w*(group.length>1?.039:.032);
 const split=pos===10&&here(10).some(q=>!!q.detainedTurns!==!!p.detainedTurns);
 if(pos%10===0){
   y+=w*.004;
   if(split)x+=t.offsetWidth*(p.detainedTurns?-.235:.235);
 }
 if(pos%10!==0){
 if(pos<10)y=t.offsetTop+g.offsetTop-offset;
 else if(pos<20)x=t.offsetLeft+g.offsetLeft+t.offsetWidth+offset;
 else if(pos<30)y=t.offsetTop+g.offsetTop+t.offsetHeight+offset;
 else x=t.offsetLeft+g.offsetLeft-offset;
 }
 // Two spaces flanking a corner otherwise point to the same square.
 const across=pos%10===1?(pos+38)%40:pos%10===9?(pos+2)%40:null
 const paired=across!==null&&here(across).length>0
 if(paired){
  const vertical=pos>10&&pos<20||pos>30
  const side=vertical?t:$('tile'+across)
  const flat=vertical?$('tile'+across):t
  x=g.offsetLeft+flat.offsetLeft+flat.offsetWidth/2
  y=g.offsetTop+side.offsetTop+side.offsetHeight*((pos>=20)===vertical?.75:.25)
 }
 const current=i===who;
 el.className='token locator edge'+Math.floor(pos/10)+(current?' activePiece':'')+(pos%10===0?' cornerPiece':'')+(paired?' nearCorner':'')+(split?' splitCell':'')+(p.detainedTurns?' jailed':'')+(pos>0&&pos<10?' west':'');
 el.style.cssText='--color:'+p.color+';--ink:'+paintInk(p.color)+';left:'+x+'px;top:'+y+'px;--angle:'+(Math.floor(pos/10)*90)+'deg';
 const packed=group.length>1;
 if(packed){
  el.className+=' packed'+(group.length>4?' crowd':'')
  const columns=Math.min(group.length,group.length<=4?2:group.length<=9?3:4)
  el.style.cssText+=';--cols:'+columns+';--rows:'+Math.ceil(group.length/columns)
 }
 const visual=packed?group.map(q=>'<span class="miniRide'+(q===me()?' currentRide':'')+'" style="--paint:'+q.color+';--contrast:'+paintInk(q.color)+'">'+piece(q.token,24)+'<b>'+ownerMark(q)+'</b>'+(q.detainedTurns?'<span class="cellBars"></span>':'')+'</span>').join(''):piece(p.token,40)+'<b class="plate">'+ownerMark(p)+'</b>'+(p.detainedTurns?'<span class="cellBars"></span>':'');
 if(el.visual!==visual){el.innerHTML=visual;el.visual=visual}
 el.title=tiles[pos].name+' \xB7 '+group.map(q=>q.name+(pos===10?' \xB7 '+jailLabel(q):'')).join(', ');
 el.setAttribute('role','button');el.setAttribute('aria-label',el.title);el.tabIndex=0;
 el.onclick=()=>details(pos);el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();details(pos)}};
 })
}
// Each buildable set follows its printed colour band.
const setOf=t=>t.type==='property'?tiles.filter(x=>x.type==='property'&&data[x.id][1]===data[t.id][1]):[];
const levelName=n=>['Land','1 house','2 houses','3 houses','4 houses','Hotel'][n];
const HOUSE_LIMIT=32,HOTEL_LIMIT=12;
function buildingSupply(){
 // A hotel returns the four houses it replaces to the bank.
 let houses=HOUSE_LIMIT,hotels=HOTEL_LIMIT;
 for(const t of tiles){if(t.level===5)hotels--;else houses-=t.level||0}
 return {houses,hotels}
}
function buildingStockReason(t){
 const stock=buildingSupply();
 return t.level===4&&stock.hotels<=0?'No hotels left in the bank':t.level<4&&stock.houses<=0?'No houses left in the bank':'';
}
function saleBlocked(t){
 if(!t.level)return 'No buildings to sell';
 if(rules.evenBuilding&&setOf(t).some(x=>x.ownerId===t.ownerId&&x.level>t.level))return 'Sell from the most developed street first';
 if(t.level===5&&buildingSupply().houses<4)return 'The bank needs four houses to replace a hotel';
 return ''
}
function streetRent(t,level,complete){
 const factor=level?[1,3,5,8,11,15][level]:complete&&rules.doubleBaseRent?2:1;
 return Math.round((t.baseRent||0)*factor*rules.rentMultiplier)
}
function rent(t){
 if(t.mortgaged||(!rules.collectRentWhileDetained&&by(t.ownerId)?.detainedTurns))return 0;
 if(t.type==='transport'){
  const routes=t.ownerId?tiles.filter(x=>x.type==='transport'&&x.ownerId===t.ownerId).length:1
  return Math.round(250*2**(routes-1)*rules.rentMultiplier)
 }
 if(t.type==='utility'){
  const both=t.ownerId&&tiles.filter(x=>x.type==='utility').every(x=>x.ownerId===t.ownerId)
  return Math.round((lastDice[0]+lastDice[1])*(both?100:40)*rules.rentMultiplier)
 }
 const complete=t.type==='property'&&t.ownerId&&setOf(t).every(x=>x.ownerId===t.ownerId);
 return streetRent(t,t.level,complete)
}
function blocked(t,ignoreCash=false){
 if(me().eliminated)return 'Player eliminated';if(!t.upgradeCost||t.type!=='property')return 'No building here';
 if(t.ownerId!==me().id)return 'Only the owner can build';
 if(t.level>=5)return 'Hotel \xB7 Maximum level';
 if(paused||busy||!['roll','end','jail'].includes(phase))return 'Finish the current action first';
 const g=setOf(t),missing=g.filter(x=>x.ownerId!==me().id);
 if(rules.completeSetRequired&&missing.length)return 'Complete the set \xB7 Get '+missing.map(x=>x.shortName).join(' and ');
 if(g.some(x=>x.ownerId===me().id&&x.mortgaged))return 'Repay mortgages in this set first';
 const lower=g.filter(x=>x.ownerId===me().id&&x.level<t.level);
 if(rules.evenBuilding&&lower.length)return 'Build evenly \xB7 Upgrade '+lower.map(x=>x.shortName).join(' or ')+' first';
 const stockReason=buildingStockReason(t);
 if(stockReason)return stockReason;
 if(!ignoreCash&&me().cash<t.upgradeCost)return 'Need '+money(t.upgradeCost-me().cash)+' more';
 return ''
}
function buildingFunds(t){
 if(!t||blocked(t,true))return null
 const p=me(),a=account(p),gap=t.upgradeCost-p.cash
 if(gap<=0)return null
 const withdraw=Math.min(gap,a.savings),borrow=gap-withdraw
 if(borrow&&(a.debt||borrow>accountLimit))return null
 return {withdraw,borrow}
}
function fundedBuild(i,withdraw,borrow){
 const plan=buildingFunds(tiles[i])
 if(!plan||withdraw!==plan.withdraw||borrow!==plan.borrow||me().bot)return false
 if(withdraw&&!bankChange('withdraw',withdraw))return false
 if(borrow&&!bankChange('borrow',borrow))return false
 manage(i,1)
 return true
}
function updateBuild(){
 const t=tiles[selected],box=$('builder');
 box.innerHTML='';
 if(!t?.price||busy||paused||!['roll','end','jail'].includes(phase))return;
 $('actionTitle').textContent=t.name+(t.city?' \xB7 '+t.city:'');
 $('actionText').textContent=(t.ownerId?'Owner '+by(t.ownerId).name+' \xB7 '+(t.mortgaged?'Mortgaged':t.upgradeCost?levelName(t.level):money(t.price)):money(t.price))+' \xB7 Rent '+money(rent(t));
 if(t.ownerId!==me().id||!t.upgradeCost||me().bot||(remote&&remote.index!==who))return;
 const reason=blocked(t);
 const next=setOf(t).find(x=>!blocked(x));
 if(buildingFunds(t)){box.innerHTML=opt('Review funding \xB7 '+money(t.upgradeCost-me().cash),'details('+t.id+')');return}
 box.innerHTML=reason&&next?opt('Build on '+next.shortName+' \u2192','details('+next.id+')')+'<small>Build evenly across the set</small>':reason||opt('+ '+(t.level===4?'Hotel':'House')+' '+money(t.upgradeCost),'manage('+t.id+',1)')+'<small>New rent '+money(rent({...t,level:t.level+1}))+'</small>'
}
function paint(t){
 const e=$('tile'+t.id),p=by(t.ownerId);
 e.querySelectorAll('.owner,.buildings').forEach(n=>n.remove());
 e.classList.toggle('marked',!!pickedGroup&&chipColor(t)===pickedGroup&&!!t.price);
 e.classList.toggle('held',!!p);e.classList.toggle('ready',!!p&&!blocked(t));
 if(!t.price)return;
 e.title=t.name+' \xB7 '+(p?p.name+' \xB7 '+(t.mortgaged?'Mortgaged':t.upgradeCost?levelName(t.level):'Owned'):'Available')+' \xB7 Rent '+money(rent(t));
 e.setAttribute('aria-label',e.title+(here(t.id).length?' \xB7 Here now '+here(t.id).map(q=>q.name).join(', '):''));
 if(!p)return;
 e.style.setProperty('--holder',p.color);e.style.setProperty('--label',paintInk(p.color));
 e.insertAdjacentHTML('beforeend','<span class="owner">'+ownerMark(p)+(t.mortgaged?' M':'')+'</span><span class="buildings">'+(t.level===5?'<i class="hotel"></i>':'<i></i>'.repeat(t.level))+'</span>')
}
function management(t){
 let p=me(),group=setOf(t),cost=t.mortgaged?Math.round(t.mortgageValue*1.1):t.mortgageValue;
 if(remote&&remote.index!==who)return ''
 const closed=p.bot&&!automating||busy||!['roll','end','jail','buy','rent'].includes(phase)||paused
 const reason=blocked(t),plan=buildingFunds(t),next=group.find(x=>x.level<t.level&&!blocked(x,true))
 let html=''
 if(t.upgradeCost){
  const title=t.level===4?'Build hotel':'Build house'
  if(!reason)html+=opt(glyph('hammer')+title+' \xB7 '+money(t.upgradeCost),'manage('+t.id+',1)','main',closed)+row('Rent after upgrade',money(rent({...t,level:t.level+1})))
  else {
   html+='<div class="buildNote">'+reason+'</div>'
   if(plan)html+=row('Available cash',money(p.cash))+opt('Review funding','reviewBuild('+t.id+')','main',closed)
   else if(next&&rules.evenBuilding)html+=opt('Upgrade '+next.shortName,'details('+next.id+')','main')
   else if(!blocked(t,true))html+=opt('Open bank','bankView()')
  }
 }
 if(t.level){
  const why=saleBlocked(t)
  html+=opt('Sell '+(t.level===5?'hotel':'house')+' \xB7 +'+money(Math.round(t.upgradeCost/2)),'manage('+t.id+',-1)','',closed||!!why)+(why?'<small>'+why+'</small>':'')
 }
 if(cost&&rules.mortgages&&!group.some(x=>x.ownerId===p.id&&x.level))html+=opt(glyph('bank')+(t.mortgaged?'Repay ':'Mortgage +')+money(cost),'manage('+t.id+',0)','',closed||(t.mortgaged&&p.cash<cost))
 return '<div class="buildActions">'+html+'</div>'
}
function manage(i,n){
 let t=tiles[i],p=me();if(p.bot&&!automating||t.ownerId!==p.id||busy||paused||['auction','over'].includes(phase))return;
 if(n===1){if(blocked(t))return;p.cash-=t.upgradeCost;t.level++;inspect(i)}
 else if(n===-1){if(saleBlocked(t))return;t.level--;p.cash+=Math.round(t.upgradeCost/2)}
 else{if(!rules.mortgages)return;let delta=t.mortgaged?-Math.round(t.mortgageValue*1.1):t.mortgageValue;if(!delta||setOf(t).some(x=>x.ownerId===p.id&&x.level)||p.cash+delta<0)return;p.cash+=delta;t.mortgaged=!t.mortgaged}
 log(p.name+' \xB7 '+t.name+' \xB7 '+(n?levelName(t.level):t.mortgaged?'Mortgaged':'Repaid'));render();if(panel.open)details(i)
}
let expandedSeat=0;
const marks={
 house:'M2 11l10-8 10 8M5 9v12h14V9M9 21v-7h6v7',
 hammer:'M10 5l4-3 8 8-4 4-3-3L5 21l-3-3L12 8Z',
 bank:'M2 9l10-6 10 6H2ZM5 12v6m5-6v6m4-6v6m5-6v6M2 21h20',
 gavel:'M8 6l5-5m-4 4 9 9m-6-12 9 9m-4 4 5-5M13 9 3 19l2 2 10-10m-3 10h10',
 clock:'M12 3a9 9 0 1 0 .01 0M12 7v5l3 2',
 hand:'M5 13V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-8a1.5 1.5 0 0 1 3 0v8-5a1.5 1.5 0 0 1 3 0v7l2-2q3-2 3 1l-4 6q-2 4-6 4-7 0-7-9Z',
 trade:'M3 7h18l-4-4M21 17H3l4 4',
 portfolio:'M4 7h16q2 0 2 2v11H2V9q0-2 2-2M8 20V5q0-2 2-2h4q2 0 2 2v15',
 players:'M15 21v-2a6 6 0 0 0-12 0v2M9 3a4 4 0 1 0 .01 0M16 4a4 4 0 0 1 0 7M18 14q4 1 4 7',
 settings:'M9 3l1-2h4l1 3 3 1 2-1 2 4-2 2v4l2 2-2 4-3-1-2 1-1 3h-4l-1-3-3-1-2 1-2-4 2-2v-4L2 8l2-4 3 1Z M12 8a4 4 0 1 0 .01 0',
 hide:'M3 3h18v18H3zM15 3v18M7 8l4 4-4 4',down:'M5 9l7 7 7-7'
};
function glyph(key){return '<svg aria-hidden="true" class="'+(key==='down'?'chev':'')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+marks[key]+'"/></svg>'}
function toolbar(count){
 const btn=(icon,label,fn,cls='',txt='')=>'<button class="'+cls+'" title="'+label+'" aria-label="'+label+'" onclick="'+fn+'">'+glyph(icon)+txt+'</button>';
 $('tools').innerHTML=btn('trade','Trades, '+count+' incoming','trades()','tr','Trades'+(count?'<span class="badge">'+count+'</span>':''))+'<button class="bankBtn" onclick="bankView()">Bank</button>'+btn('portfolio','Portfolio','portfolio(remote?remote.index:who)')+btn('players','Players','roster()','active')+btn('settings','Settings','settings()')+btn('hide','Collapse sidebar','toggleSidebar()');
 drawSeats()
}
function flipSeat(i){expandedSeat=expandedSeat===i?-1:i;drawSeats()}
function chipColor(t){return groups[data[t.id][1]][1]}
function drawSeats(){
 const order=players.map((q,i)=>({q,i}))
 // Keep seat IDs stable when a large table moves the active player into view.
 if(players.length>5&&phase!=='over'){
  const priority=i=>i===who?0:i===remote?.index?1:2
  order.sort((a,b)=>priority(a.i)-priority(b.i))
 }
 $('seats').innerHTML='<div class="railTitle">PLAYERS<span>'+players.length+'</span></div>'+order.map(({q,i})=>{
 const list=owned(q),open=i===expandedSeat,current=phase!=='over'&&i===who;
 const counts=[...new Set(list.map(chipColor))].map(c=>{
 const matches=tiles.filter(t=>t.price&&chipColor(t)===c);
 const done=matches.every(t=>t.ownerId===q.id&&t.type==='property');return '<span class="frac'+(done?' full':'')+'" style="--c:'+c+'" title="'+matches.map(t=>t.name).join(' \xB7 ')+'">'+list.filter(t=>chipColor(t)===c).length+'/'+matches.length+(done?' \u2713':'')+'</span>'
 }).join('');
 const chips=list.sort((a,b)=>chipColor(a).localeCompare(chipColor(b))).map(t=>'<button style="--c:'+chipColor(t)+'" onclick="details('+t.id+')" title="'+t.name+'">'+'<span>'+data[t.id][0]+'</span>'+(t.mortgaged?' <b>M</b>':t.level?' <b>'+(t.level===5?'Hotel':'L'+t.level)+'</b>':'')+(!blocked(t)&&!q.bot&&(!remote||who===remote.index)?'<strong>Build</strong>':'')+'</button>').join('');
 const status=q.eliminated?'Bankrupt':phase==='over'?'Finished':q.detainedTurns?'Detained':q.bot?'CPU':current?(paused?'Paused':remote&&remote.index!==i?'Playing':'Your Turn'):'Waiting';
 return '<section class="seat '+(current?'current':'')+'" style="--seat:'+q.color+'"><button class="seatBtn" aria-expanded="'+open+'" onclick="flipSeat('+i+')"><span class="identity"><span class="pieceBox"><b style="color:'+paintInk(q.color)+'">'+ownerMark(q)+'</b>'+piece(q.token,34)+'</span><span><span class="who">'+q.name+(q.bot?' \xB7 CPU':'')+(current?' <em>TURN</em>':q.eliminated?' <em>OUT</em>':'')+'</span><span class="where">'+(q.position===10?'Prison \xB7 '+jailLabel(q):tiles[q.position].name)+'</span>'+(!open?'':q.bank?.debt?'<span class="lastThrow">Loan '+money(q.bank.debt)+' \xB7 '+q.bank.due+' turns</span>':q.bank?.savings?'<span class="lastThrow">Saved '+money(q.bank.savings)+'</span>':'')+(open&&q.lastRoll?'<span class="lastThrow">Last roll \xB7 '+q.lastRoll[0]+' + '+q.lastRoll[1]+' = '+(q.lastRoll[0]+q.lastRoll[1])+'</span>':'')+'</span><span class="funds">'+money(q.cash)+'<span class="net">'+(cashWins?'Cash score':'Net '+money(worth(q)))+'</span></span>'+glyph('down')+'</span><span class="counts">'+(open?counts:'')+'</span></button>'+(open?'<div class="inventory"><div class="inventoryHead">Properties ('+list.length+')<b>'+status+'</b></div><div class="deeds">'+(chips||'No properties yet')+'</div></div>':'')+'</section>'
 }).join('')
}

function render(){
 let p=me(),t=tiles[p.position],count=offers.filter(o=>o.toPlayerId===p.id&&pending(o)).length;
 $('activeId').innerHTML=piece(p.token,30);
 $('actor').textContent=phase==='over'||matchMedia('(max-width:480px)').matches?p.name:p.name+"'s turn";$('cash').textContent=money(p.cash);
 toolbar(count);
 tiles.forEach(paint);
 $('quickTrade').disabled=!rules.tradeSystem;$('tradeLabel').textContent='Trades'+(count?' \xB7 '+count:'');let text={roll:'Roll Dice',moving:'Moving',buy:rules.propertyAuctions?'Buy or auction':'Buy or skip',rent:'Rent due',event:'Event',end:'End turn',jail:'Detained',auction:'Auction',over:'Match over'}[phase];
 $('turn').textContent=paused?'Paused':text;$('actionTitle').textContent=t.name+(t.city?' \xB7 '+t.city:'');
 $('actionText').textContent=t.price?money(t.price)+' \xB7 Rent '+money(rent(t)):(t.id===0?'Collect '+money(rules.passStartBonus+districtBonus(p)):t.subtitle||text);
 if(t.id===10){$('actionTitle').textContent='Prison';$('actionText').textContent=jailLabel(p)}
 $('tile10').classList.toggle('locked',here(10).some(q=>q.detainedTurns));
 $('tile10').setAttribute('aria-label','Prison \xB7 '+(here(10).map(q=>q.name+' '+jailLabel(q)).join(', ')||'Visiting'));
 let actions={roll:opt('Roll Dice','roll()','roll'),moving:'Moving\u2026',buy:(rules.propertyAuctions?opt('Auction','startAuction()'):opt('Skip','skipPurchase()'))+opt('Buy '+money(t.price||0),'buy()','main',p.cash<t.price),rent:opt('Pay '+money(rent(t)),'pay()','main'),event:opt('View card','eventView()','main'),end:opt(doubles&&!p.eliminated&&!p.detainedTurns?'Roll again':'End turn','next()','main'),jail:opt('Wait \xB7 '+p.detainedTurns,'release(false)')+opt('Bail '+money(fees.total),'bailView()','main'),auction:opt('Open auction','bidding()','main'),over:opt('Results','results()','main')};
 $('actions').innerHTML=paused?opt('Resume','pauseGame()','main'):p.bot&&phase!=='auction'&&phase!=='over'?p.name+' \xB7 CPU':actions[phase];updateBuild();place();tickDisplay();
 if(p.bot)$('builder').innerHTML='';
 for(const id of ['dice1','dice2'])$(id).disabled=busy||paused||phase!=='roll'||p.bot;
 $('quickTrade').disabled=!rules.tradeSystem||p.bot||busy;
 $('tools').querySelectorAll('.tr').forEach(b=>b.disabled=$('quickTrade').disabled);
 $('tools').querySelectorAll('button').forEach(b=>{if(busy)b.disabled=true});
 $('lobby').disabled=busy;
 $('openBuild').disabled=busy;
 const pause=$('pauseMatch')
 pause.hidden=!!remote&&remote.index!==0
 pause.disabled=busy||phase==='over'
 $('pauseLabel').textContent=paused?'Resume':'Pause'
 pause.title=$('pauseLabel').textContent+' game'
 pause.setAttribute('aria-label',pause.title)
 pause.setAttribute('aria-pressed',String(paused))
 saveState();planComputer();
}
function pauseGame(){if(!busy&&phase!=='over'){paused=!paused;render();if(!paused&&auction)bidding()}}
function finish(){phase='over';paused=false;panel.close();render();results()}
function next(force=false){
 if(busy||paused||phase==='over'||(!force&&!['end','jail'].includes(phase)))return;
 panel.close();
 if(players.filter(p=>!p.eliminated).length<=1)return finish();
 if(!force&&doubles&&!me().detainedTurns&&!me().eliminated){doubles=false;phase='roll';left=turnLimit;render();return}
 doubles=false;
 closeBankTurn(me());
 if(players.filter(p=>!p.eliminated).length<=1)return finish();
 do{who++;if(who>=players.length){if(rules.durationType==='fixed_rounds'&&round>=rules.fixedRounds){who=players.findIndex(p=>!p.eliminated);return finish()}who=0;round++}}while(players[who].eliminated);
 expandedSeat=who;phase=me().detainedTurns?'jail':'roll';left=turnLimit;inspect(me().position);render()
}
function skipPurchase(){if(phase!=='buy'||paused)return;phase='end';render()}
function charge(p,amount,creditor=null,pool=false){
 const a=account(p)
 if(p.cash<amount&&a.savings){const draw=Math.min(a.savings,amount-p.cash);a.savings-=draw;p.cash+=draw;log(p.name+' \xB7 auto-withdraw '+money(draw))}

 if(p.cash<amount){
  // Sell a single level at a time, always from a highest developed street.
  const property=owned(p)
  while(p.cash<amount){
   const developed=property.filter(x=>x.level>0).sort((a,b)=>b.level-a.level||a.upgradeCost-b.upgradeCost)
   if(!developed.length)break
   const t=developed.find(x=>!saleBlocked(x))
   if(!t){
    // A forced sale cannot create four unavailable houses. Return the entire set's buildings.
    for(const x of setOf(developed[0]).filter(x=>x.ownerId===p.id&&x.level)){
     const refund=x.level*Math.round(x.upgradeCost/2)
     x.level=0;p.cash+=refund;log(p.name+' sold all buildings on '+x.name+' \xB7 +'+money(refund))
    }
    continue
   }
   const refund=Math.round(t.upgradeCost/2)
   p.cash+=refund;t.level--
   log(p.name+' sold one level on '+t.name+' \xB7 +'+money(refund))
  }
  for(const t of owned(p)){
   if(p.cash>=amount)break;
   
   if(p.cash<amount&&rules.mortgages&&!t.mortgaged&&t.mortgageValue){p.cash+=t.mortgageValue;t.mortgaged=true;log(p.name+' mortgaged '+t.name)}
  }
 }
 const paid=Math.min(p.cash,amount);p.cash-=paid;if(creditor)creditor.cash+=paid;if(pool&&rules.freeParkingJackpot)jackpot+=paid;
 if(paid<amount){p.eliminated=true;doubles=false;for(const t of owned(p)){t.ownerId=null;t.level=0;t.mortgaged=false}for(const o of offers)if(pending(o)&&[o.fromPlayerId,o.toPlayerId].includes(p.id))o.status='Void';log(p.name+' is bankrupt')}
 return paid
}
function release(paid){if(phase!=='jail'||paused)return;let p=me();if(paid&&p.cash<fees.total)return;if(paid){p.cash-=fees.total;account(p).taxes+=fees.tax;p.detainedTurns=0;phase='roll';log(p.name+' paid '+money(fees.total)+' including lawyer and tax');render()}else{p.detainedTurns--;next(true)}}
async function roll(recover=false){
 if(busy||phase!=='roll'||paused||panel.open||me().bot&&!automating&&!recover)return;
 boardView.reset()
 started=true;busy=true;phase='moving';render();
 let [a,b]=pendingRoll||[die(),die()],p=me();pendingRoll=[a,b];saveState(true);doubles=rules.extraTurnOnDoubles&&a===b;
 let dice=[$('dice1'),$('dice2')],fast=p.bot||document.body.classList.contains('low')||matchMedia('(prefers-reduced-motion:reduce)').matches;
 if(!fast){dice.forEach(d=>d.classList.add('rolling'));let timer=setInterval(()=>dice.forEach(d=>face(d,1+Math.floor(Math.random()*6))),100);await wait(920);clearInterval(timer)}
 lastDice=[a,b];p.lastRoll=[a,b];face(dice[0],a);face(dice[1],b);await wait(fast?50:350);dice.forEach(d=>d.classList.remove('rolling'));
 const bonus=partyBonus(a,b);
 p.cash+=bonus;
 const rollMessage=p.name+' rolled '+a+' + '+b+' = '+(a+b)+(bonus?(a===b?' \xB7 Double trouble!':' \xB7 Lucky seven!')+' +'+money(bonus):a===b?' \xB7 Doubles':'');
 $('actionTitle').textContent=rollMessage;
 $('actionText').textContent='Moving '+(a+b)+' spaces';
 drawSeats();
 log(rollMessage);
 for(let i=0;i<a+b;i++){
 p.position=(p.position+1)%40;if(!p.position){const payout=rules.passStartBonus+districtBonus(p);p.cash+=payout;log(p.name+' passed Start \xB7 +'+money(payout))}
 $('cash').textContent=money(p.cash);
 const movingSeat=document.querySelector('.seat.current .where');if(movingSeat)movingSeat.textContent=tiles[p.position].name;
 place();let t=$('tile'+p.position);t.classList.add('passing');await wait(fast?15:145);t.classList.remove('passing')
 }
 if(p.position===30){
   $('actionTitle').textContent='Police station';
   $('actionText').textContent='Going straight to Prison';
   if(!fast)await wait(380);
   const car=$(who?'piece'+who:'token');
   if(!fast&&car.animate){
     const from=$('tile30'),to=$('tile10');
     const dx=to.offsetLeft-from.offsetLeft,dy=to.offsetTop-from.offsetTop;
     const ride=car.animate([{translate:'0 0'},{translate:dx*.5+'px '+dy*.5+'px',scale:1.4},{translate:dx+'px '+dy+'px'}],{duration:650,easing:'ease-in-out'});
     await ride.finished.catch(()=>{});
   }
 }
 busy=false;pendingRoll=null;land();
 if(bonus&&!panel.open&&!p.detainedTurns)$('notice').textContent=rollMessage+' \xB7 '+tiles[p.position].name
}
function land(){
 let p=me(),t=tiles[p.position];phase='end';log(p.name+' landed on '+t.name);
 if(t.price){if(!t.ownerId)phase='buy';else if(t.ownerId!==p.id&&rent(t))phase='rent'}
 else if(t.type.endsWith('_event')){let deck=t.type==='city_event'?city:market;card=deck[Math.floor(Math.random()*deck.length)];phase='event';eventView()}
 else if(t.type==='tax'){let amt=charge(p,1000,null,true);account(p).taxes+=amt;log(p.name+' paid tax \xB7 '+money(amt))}
 else if(t.type==='bank'&&rules.freeParkingJackpot){p.cash+=jackpot;log(p.name+' claimed jackpot \xB7 '+money(jackpot));jackpot=0}
 else if(t.type==='police'){doubles=false;p.position=10;p.detainedTurns=2;log(p.name+' went straight to Prison \xB7 2 turns or '+money(fees.total)+' including lawyer and tax')}
 inspect(p.position);render();if(players.filter(x=>!x.eliminated).length<=1)finish()
}
function buy(){let p=me(),t=tiles[p.position];if(phase!=='buy'||paused||t.ownerId||p.cash<t.price)return;p.cash-=t.price;t.ownerId=p.id;phase='end';log(p.name+' bought '+t.name);render()}
function pay(auto=false){if(phase!=='rent'||paused)return;let p=me(),t=tiles[p.position];if(!auto&&!p.bot&&p.cash<rent(t))return show('Rent due',row('Amount owed',money(rent(t)))+row('Cash',money(p.cash))+'<p class="copy">Sell improvements or mortgage a deed in your portfolio. Auto-settle raises funds for you. If you still cannot cover rent, you are out of the match.</p>'+opt('Portfolio','portfolio(remote?remote.index:who)')+opt('Auto-settle','panel.close();pay(true)','main'));let amt=charge(p,rent(t),by(t.ownerId));log(p.name+' paid '+by(t.ownerId).name+' '+money(amt));phase='end';render();if(players.filter(x=>!x.eliminated).length<=1)finish()}
function eventView(){if(!card)return;show(card.title,'<p class="copy">'+card.description+'</p>'+opt(card.moveTo===0?'Move to Start (+'+money(rules.passStartBonus+districtBonus(me()))+')':card.effectLabel,'applyCard()','main'))}
function applyCard(){if(phase!=='event'||paused)return;let p=me();let delta=card.moveTo===0?rules.passStartBonus+districtBonus(p):card.cashDelta;if(delta<0)charge(p,-delta,null,true);else p.cash+=delta;if(card.moveTo!=null)p.position=card.moveTo;log(p.name+' \xB7 '+card.title+' \xB7 '+money(delta));card=null;panel.close();phase='end';inspect(p.position);render();if(players.filter(x=>!x.eliminated).length<=1)finish()}


function startAuction(){
 if(phase!=='buy'||paused||!rules.propertyAuctions)return;
 auction={amount:0,high:-1,id:me().position,time:rules.auctionTimer,passed:[]};phase='auction';render();bidding()
}
function bidding(){
 if(auction&&!paused)auctionPanel()
}
function bid(i,n){
 if(!canBid(i)||!Number.isSafeInteger(n)||n<=auction.amount||players[i].cash<n)return false
 Object.assign(auction,{amount:n,high:i,time:rules.auctionTimer})
 log(players[i].name+' bid '+money(n)+' on '+tiles[auction.id].name)
 updateAuction()
 return true
}
// Shared by local play and the room server. Passing lasts for this auction only.
function inAuction(i){
 const p=players[i]
 return !!(auction&&p&&!p.eliminated&&i!==auction.high&&!auction.passed?.includes(i)&&p.cash>auction.amount)
}
function canBid(i){
 return !paused&&phase==='auction'&&inAuction(i)&&(!players[i].bot||automating)
}
function passAuction(i){
 if(!canBid(i))return false
 ;(auction.passed??=[]).push(i)
 updateAuction()
 return true
}
function updateAuction(){
 if(!players.some((p,i)=>inAuction(i)))return settle()
 saveState();bidding();planComputer()
}
function settle(){if(!auction||paused)return;let a=auction,p=players[a.high],t=tiles[a.id];if(p&&!p.eliminated&&p.cash>=a.amount&&!t.ownerId){t.ownerId=p.id;p.cash-=a.amount;log(p.name+' won '+t.name+' \xB7 '+money(a.amount))}else log('No sale');auction=null;phase='end';panel.close();render()}
function tickDisplay(){$('clock').textContent=fmt(left)+' \xB7 '+(rules.durationType==='timed'?fmt(remaining):rules.durationType==='fixed_rounds'?'Round '+Math.min(round,rules.fixedRounds)+'/'+rules.fixedRounds:'Round '+round);if(auction&&$('seconds'))$('seconds').textContent=auction.time+'s'}
function results(){
 const entries=remote?.state?.standings&&remote.state.id===config.id?remote.state.standings:standings()
 const winners=entries.filter(e=>e.winner)
 const headline=winners.length>1?'Shared win':winners.length?'Winner':'No winner'
 show('Final standings','<div class="box">'+row('Win condition',winLabel)+row(headline,winners.map(e=>e.name).join(', ')||'\u2014')+'</div>'+
 entries.map(e=>row((e.out?'Out':e.rank)+'. '+e.name,e.out?'Bankrupt':money(e.score))).join('')+
 opt('Rematch','rematch()','main')+opt('Lobby','returnLobby()'))
}
setInterval(()=>{
 if(remote||!started||paused||busy||phase==='over'||document.hidden||me().bot&&panel.open&&!auction&&phase!=='event')return;
 if(Number.isFinite(remaining))remaining--;if(auction){if(--auction.time<=0||remaining<=0)settle()}
 else if(Number.isFinite(left)&&--left<=0){
 panel.close();
 if(phase==='event')applyCard();
 if(phase==='rent')pay(true);
 if(phase==='jail')me().detainedTurns--;
 if(phase==='over')return;if(phase==='buy'&&rules.propertyAuctions&&remaining>0){left=1;startAuction()}else {if(phase==='buy')skipPurchase();if(remaining>0)next(true)}
 }
 if(remaining<=0&&phase!=='over'){if(phase==='rent')pay(true);if(phase==='event')applyCard();if(phase!=='over')finish()}tickDisplay();saveState()
},1000);
function jump(i){panel.close();inspect(i);updateBuild();$('tile'+i).focus({preventScroll:true});boardView.reveal(i)}
function portfolio(i){
 let p=players[i];show(p.name+' \xB7 Portfolio',row('Cash',money(p.cash))+row('Net worth',money(worth(p)))+row('Location',tiles[p.position].name)+opt('Locate','jump('+p.position+')')+(i!==who&&(!remote||remote.index===who)&&rules.tradeSystem&&!p.eliminated?opt('Offer trade','compose('+i+')'):'')+'<h3>Properties \xB7 '+owned(p).length+'</h3>'+owned(p).map(t=>'<div class="box">'+row(opt(t.name,'details('+t.id+')'),money(t.price))+'<div class="copy">'+(t.mortgaged?'Mortgaged':'Rent '+money(rent(t))+(t.upgradeCost?' \xB7 '+levelName(t.level):''))+'</div>'+(i===who?management(t):'')+'</div>').join(''))
}
function roster(){show('Players',players.map((p,i)=>row(p.name+' \xB7 '+data[p.position][0],opt('View '+money(cashWins?p.cash:worth(p)),'portfolio('+i+')'))).join(''))}
function guide(){const a=tiles.filter(t=>t.price);show('Colour sets','<p class="copy">Each piece matches a player in the list. Shared spaces show smaller vehicles. Tap them for names. Colored initials mark property owners. There are nine buildable colour sets of two or three properties. Match the narrow colour strips to complete a set. Select a property and click + House to build evenly. Four houses on every property unlock hotels, with 32 houses and 12 hotels available from the bank. Transport rent doubles for each additional route. Utility rent uses 40 times the dice total, or 100 times with both utilities. Neither can be developed.</p>'+[...new Set(a.map(chipColor))].map(c=>{const g=a.filter(t=>chipColor(t)===c);return row('<i class="swatch" style="background:'+c+'"></i> '+g.map(x=>x.shortName).join(', '),opt(g.filter(x=>x.ownerId===me().id).length+' / '+g.length,"mark('"+c+"')"))}).join('')+opt('Clear highlights',"mark('')"))}
function mark(d){pickedGroup=d;panel.close();render()}
function activity(){show('Match activity',logs.map(x=>'<div class="box">'+x+'</div>').join(''))}
function settings(){show('Match settings',themeSetting()+'<div class="opts">'+opt('Token','tokens()')+opt('Colour sets','guide()')+opt('Activity','activity()')+opt(paused?'Resume':'Pause','panel.close();pauseGame()','',busy||phase==='over')+'</div><p class="copy">Pass the device after each turn. The clock starts on the first roll. Pause to stop the timers.</p>'+row('Currency',rules.currency==='USD'?'US Dollar ($)':'Indian Rupee (\u20B9)')+row('Format',rules.durationLabel)+row('Win condition',winLabel)+row('Starting cash',money(rules.startingCash))+row('Start bonus',money(rules.passStartBonus))+row('Turn / auction',fmt(turnLimit)+' / '+rules.auctionTimer+'s')+row('Trading',rules.tradeSystem?'On':'Off')+row('Mortgages',rules.mortgages?'On':'Off')+row('Auctions',rules.propertyAuctions?'On':'Off')+row('Even building',rules.evenBuilding?'On':'Off')+row('Complete set required',rules.completeSetRequired?'On':'Off')+row('Rent multiplier',rules.rentMultiplier+'\xD7')+opt('Reduced motion \xB7 '+(document.body.classList.contains('low')?'On':'Off'),"document.body.classList.toggle('low');settings()")+opt('Return to lobby','returnLobby()','warn'))}
let draft;
function applyPiece(){
 if(!savePiece(me(),draft))return show('Color taken','<p class="copy">Pick a different paint color to keep the players distinct.</p>'+opt('Back','tokens(draft)'));
 panel.close();render()
}
function tokens(t={...me().token}){if(me().bot||phase==='over')return show('Choose a piece','Select your piece on your turn.');
 draft=t;show('Choose a piece','<div style="text-align:center">'+piece(t,85)+'</div><div class="opts">'+catalog.map((x,i)=>opt(piece({...t,tokenId:x.id},30)+'<br>'+x.name,'tokens({...draft,tokenId:catalog['+i+'].id})',x.id===t.tokenId?'on':'')).join('')+'</div><h3>Finish</h3><div class="opts">'+materials.map((x,i)=>opt(x.label,'tokens({...draft,finish:materials['+i+'].id})',x.id===t.finish?'on':'')).join('')+'</div><label>Paint <input type="color" value="'+t.accentColor+'" onchange="tokens({...draft,finish:materials[0].id,accentColor:this.value})"></label>'+opt('Randomise','tokens({...draft,tokenId:catalog[Math.floor(Math.random()*catalog.length)].id,finish:materials[Math.floor(Math.random()*5)].id})')+opt('Apply','applyPiece()','main'))
}
const pending=o=>['incoming','sent'].includes(o.status);
const tradable=t=>!t.mortgaged&&!setOf(t).some(x=>x.ownerId===t.ownerId&&x.level);
function valid(o){
 return [[o.fromPlayerId,o.offerPropertyIds,o.offerCash],[o.toPlayerId,o.requestPropertyIds,o.requestCash]].every(([id,ids,c])=>!by(id)?.eliminated&&Number.isSafeInteger(c)&&c>=0&&c<=by(id).cash&&ids.every(i=>tiles[i].ownerId===id&&tradable(tiles[i])))
}
function terms(ids,c){return [...ids.map(i=>tiles[i].name),...(c?[money(c)]:[])].join(' + ')||'Nothing'}
function trades(tab=0){
 if(me().bot)return;if(!rules.tradeSystem)return show('Trading disabled','Trading was disabled in the lobby.');
 let id=me().id,list=offers.filter(o=>(o.fromPlayerId===id||o.toPlayerId===id)&&(tab===2?!pending(o):pending(o)&&(tab===0?o.toPlayerId:o.fromPlayerId)===id));
 show('Trades','<div class="opts">'+['Incoming','Sent','History'].map((x,i)=>opt(x,'trades('+i+')',tab===i?'on':'')).join('')+'</div><p class="copy">Offers are reviewed on the recipient\u2019s turn. Mortgaged or developed sets must be cleared before trading.</p>'+(list.map(o=>{
 let n=offers.indexOf(o);return '<div class="box"><b>'+by(o.fromPlayerId).name+' \u2192 '+by(o.toPlayerId).name+'</b><p>Offers '+terms(o.offerPropertyIds,o.offerCash)+'</p><p>Requests '+terms(o.requestPropertyIds,o.requestCash)+'</p>'+(tab===2?o.status:tab===1?opt('Cancel offer','resolveOffer('+n+',2)'):(valid(o)?opt('Accept','resolveOffer('+n+',0)','main'):'<p>Cash or ownership changed</p>')+opt('Counter','compose('+players.indexOf(by(o.fromPlayerId))+','+n+')')+opt('Decline','resolveOffer('+n+',1)'))+'</div>'}).join('')||'<p>No offers here.</p>')+opt('New offer','compose(players.findIndex((p,i)=>i!==who&&!p.eliminated))','main'))
}
function canTrade(){return (!me().bot||automating)&&rules.tradeSystem&&!me().eliminated&&!paused&&!busy&&['roll','end','jail'].includes(phase)}
function resolveOffer(n,action){
 let o=offers[n];if(!o||!pending(o)||me().id!==(action===2?o.fromPlayerId:o.toPlayerId))return;
 if(!canTrade())return show('Trade unavailable','Resume play and finish the current action first.');
 if(!action){
 if(!valid(o))return trades();
 let a=by(o.fromPlayerId),b=by(o.toPlayerId),offerPasses=o.offerPrisonPasses||0,requestPasses=o.requestPrisonPasses||0;
 if(offerPasses>(a.freePrisonPasses||0)||requestPasses>(b.freePrisonPasses||0))return trades();
 a.cash+=o.requestCash-o.offerCash;b.cash+=o.offerCash-o.requestCash;
 a.freePrisonPasses=(a.freePrisonPasses||0)-offerPasses+requestPasses;b.freePrisonPasses=(b.freePrisonPasses||0)+offerPasses-requestPasses;
 o.offerPropertyIds.forEach(i=>tiles[i].ownerId=b.id);o.requestPropertyIds.forEach(i=>tiles[i].ownerId=a.id)
 }
 o.status=['Accepted','Declined','Cancelled'][action];log(me().name+' \xB7 Trade '+o.status);render();trades(2)
}
function compose(i,n=-1){
 if(!canTrade()||!players[i]||players[i].eliminated||i===who)return show('Trade unavailable','Finish your current action or choose an active player.');
 let o=offers[n];
 function side(p,k,ids=[],cash=0){return '<div class="box"><b>'+p.name+' gives</b>'+owned(p).filter(tradable).map(t=>'<label><input type="checkbox" name="'+k+'" value="'+t.id+'" '+(ids.includes(t.id)?'checked':'')+' onchange="totals()">'+t.name+' \xB7 '+money(t.price)+'</label>').join('')+'<label>Cash '+(rules.currency==='USD'?'$':'\u20B9')+' <input id="'+k+'Cash" type="number" min="0" max="'+p.cash+'" value="'+cash+'" oninput="totals()"></label><b id="'+k+'Sum"></b></div>'}
 show(o?'Counteroffer':'New offer','<select aria-label="Recipient" onchange="compose(+this.value)" '+(o?'disabled':'')+'>'+players.map((p,j)=>j===who||p.eliminated?'':'<option value="'+j+'" '+(i===j?'selected':'')+'>'+p.name+'</option>').join('')+'</select>'+side(me(),'offer',o?.requestPropertyIds,o?.requestCash)+side(players[i],'request',o?.offerPropertyIds,o?.offerCash)+'<p id="error"></p>'+opt('Back','trades()')+opt('Send offer','sendOffer('+i+','+n+')','main'));totals()
}
function totals(){let value={};for(let k of ['offer','request']){
 let ids=Array.from(panel.querySelectorAll('input[name='+k+']:checked'),el=>+el.value),c=+$(k+'Cash').value;
 value[k+'PropertyIds']=ids;value[k+'Cash']=c;$(k+'Sum').textContent='Total '+money(ids.reduce((x,i)=>x+tiles[i].price+tiles[i].level*tiles[i].upgradeCost,c))
}return value}
function sendOffer(i,n){
 let o={...totals(),fromPlayerId:me().id,toPlayerId:players[i].id,status:'sent'};
 if(!canTrade())return $('error').textContent='Finish the current action or resume play first.';
 if(!valid(o)||!(o.offerCash||o.requestCash||o.offerPropertyIds.length||o.requestPropertyIds.length))return $('error').textContent='Select property or enter a valid whole amount within the available balance.';
 if(n>=0)offers[n].status='Countered';offers.unshift(o);log(me().name+' sent an offer to '+players[i].name);render();trades(1)
}


const passCount=p=>Math.max(0,Number.isSafeInteger(p?.freePrisonPasses)?p.freePrisonPasses:0);
function tradeAvatar(p){return '<span class="tradeAvatar" style="--tradeColor:'+p.color+'">'+piece(p.token,28)+'</span>'}
function tradeStatic(label,value,color='#e2bd6b'){return '<span class="tradeChip tradeChipStatic" style="--chip:'+color+'"><span class="tradeChipMark"></span><span class="tradeChipName">'+label+'</span><span class="tradeChipValue">'+value+'</span></span>'}
function tradeItems(ids=[],cash=0,passes=0){let html=(ids||[]).map(i=>tradeStatic(tiles[i].shortName||tiles[i].name,money(tiles[i].price),chipColor(tiles[i]))).join('');if(cash)html+=tradeStatic('Cash',money(cash),'#e2bd6b');if(passes)html+=tradeStatic('Free prison pass',passes,'#8f9bb0');return html||'<span class="tradeEmpty">Nothing selected</span>'}
function tradeChip(t,k,checked=false){return '<label class="tradeChip" style="--chip:'+chipColor(t)+'"><input type="checkbox" name="'+k+'" value="'+t.id+'" '+(checked?'checked':'')+' onchange="totals()"><span class="tradeChipMark"></span><span class="tradeChipName">'+(t.shortName||t.name)+'</span><span class="tradeChipValue">'+money(t.price)+'</span></label>'}
function tradeControl(id,value,max,step,label,pass=false){return '<div class="tradeControl'+(pass?' tradePassControl':'')+'"><button type="button" aria-label="Decrease '+label+'" onclick="adjustTrade(\\''+id+'\\',-1)">\u2212</button><input id="'+id+'" type="number" min="0" max="'+max+'" step="'+step+'" data-step="'+step+'" value="'+value+'" aria-label="'+label+'" oninput="totals()"><button type="button" aria-label="Increase '+label+'" onclick="adjustTrade(\\''+id+'\\',1)">+</button></div>'}
function adjustTrade(id,direction){let input=$(id);if(!input)return;let step=+(input.dataset.step||1),max=+(input.max||0);input.value=Math.max(0,Math.min(max,(+input.value||0)+direction*step));totals()}
function tradeSide(p,k,title,ids=[],cash=0,passes=0){const props=owned(p).filter(tradable),selected=ids||[];return '<section class="tradeSide"><div class="tradeSideTitle">'+title+'</div><div class="tradeChips">'+(props.length?props.map(t=>tradeChip(t,k,selected.includes(t.id))).join(''):'<span class="tradeEmpty">No tradeable properties</span>')+'</div><label class="tradeFieldLabel" for="'+k+'Cash">CASH</label>'+tradeControl(k+'Cash',cash,p.cash,100,'Cash')+'<label class="tradeFieldLabel" for="'+k+'Pass">FREE PRISON PASS</label>'+tradeControl(k+'Pass',passes,passCount(p),1,'Free prison passes',true)+'<b class="tradeTotal" id="'+k+'Sum"></b></section>'}
function valid(o){return [[o.fromPlayerId,o.offerPropertyIds,o.offerCash,o.offerPrisonPasses],[o.toPlayerId,o.requestPropertyIds,o.requestCash,o.requestPrisonPasses]].every(([id,ids,c,passes])=>{const p=by(id),properties=Array.isArray(ids)?ids:[],cash=c??0,count=passes??0;return !!p&&!p.eliminated&&Number.isSafeInteger(cash)&&cash>=0&&cash<=p.cash&&Number.isSafeInteger(count)&&count>=0&&count<=passCount(p)&&properties.every(i=>Number.isInteger(i)&&tiles[i]?.ownerId===id&&tradable(tiles[i]))})}
function trades(tab=0){if(me().bot)return;if(!rules.tradeSystem)return show('Trading disabled','Trading was disabled in the lobby.');const id=me().id,list=offers.filter(o=>(o.fromPlayerId===id||o.toPlayerId===id)&&(tab===2?!pending(o):pending(o)&&(tab===0?o.toPlayerId:o.fromPlayerId)===id));const rows=list.map(o=>{const n=offers.indexOf(o),from=by(o.fromPlayerId),to=by(o.toPlayerId),other=tab===0?from:tab===1?to:(from.id===id?to:from),label=tab===2?from.name+' \u2192 '+to.name:other.name,status=tab===2?o.status.toUpperCase():tab===0?'WAITING FOR AN ANSWER':'WAITING FOR THEIR ANSWER';return '<button class="tradeRequest" onclick="openTradeOffer('+n+','+tab+')">'+tradeAvatar(other)+'<span class="tradeRequestInfo"><strong>'+label+'</strong><span>'+owned(other).length+' properties</span></span><span class="tradeStatus tradeListStatus">'+status+'</span></button>'}).join('')||'<div class="tradeEmpty">No offers here.</div>';const recipient=players.findIndex((p,i)=>i!==who&&!p.eliminated);tradeShow('Trades','<div class="tradeFilters">'+['For you','Sent','History'].map((label,i)=>opt(label,'trades('+i+')',tab===i?'on':'')).join('')+'</div><div class="tradeListLabel">'+(tab===0?'FOR YOU':tab===1?'SENT OFFERS':'TRADE HISTORY')+'</div><div class="tradeList">'+rows+'</div><div class="tradeFooter">'+(recipient>=0?opt('\u2194  New offer','compose('+recipient+')','tradePrimary'):'')+'</div>')}
function openTradeOffer(n,tab=0){const o=offers[n];if(!o)return trades(tab);const from=by(o.fromPlayerId),to=by(o.toPlayerId),self=me().id,incoming=from.id===self,history=tab===2,getIds=incoming?o.offerPropertyIds:o.requestPropertyIds,giveIds=incoming?o.requestPropertyIds:o.offerPropertyIds,getCash=incoming?o.offerCash:o.requestCash,giveCash=incoming?o.requestCash:o.offerCash,getPass=incoming?o.offerPrisonPasses:o.requestPrisonPasses,givePass=incoming?o.requestPrisonPasses:o.offerPrisonPasses,status=history?String(o.status||'History').toUpperCase():incoming?'WAITING FOR AN ANSWER':'WAITING FOR THEIR ANSWER',display=p=>p.id===self?p.name+' \xB7 You':p.name;let actions=history?'<span class="tradeStatus">'+status+'</span>':incoming?(valid(o)?opt('Decline','resolveOffer('+n+',1)','tradeSecondary')+opt('Counter offer','compose('+players.indexOf(from)+','+n+')','tradeSecondary')+opt('Accept','resolveOffer('+n+',0)','tradePrimary'):'<span class="tradeEmpty">Cash or ownership changed</span>'):opt('Cancel offer','resolveOffer('+n+',2)','tradeSecondary');tradeShow(history?'Trade history':incoming?'Offer for you':'Offer sent','<div class="tradeRecipientLine">'+tradeAvatar(from)+'<span>'+display(from)+'</span><span class="tradeDirection">\u2194</span>'+tradeAvatar(to)+'<span class="tradeYou">'+display(to)+'</span><span class="tradeStatus">'+status+'</span></div><div class="tradeOfferCompare"><section class="tradeOfferCard"><div class="tradeOfferCardTitle">YOU GET</div><div class="tradeChips">'+tradeItems(getIds,getCash,getPass)+'</div></section><div class="tradeSwap">\u21C4</div><section class="tradeOfferCard"><div class="tradeOfferCardTitle">YOU GIVE</div><div class="tradeChips">'+tradeItems(giveIds,giveCash,givePass)+'</div></section></div><div class="tradeOfferActions">'+actions+'</div>')}
function resolveOffer(n,action){let o=offers[n];if(!o||!pending(o)||me().id!==(action===2?o.fromPlayerId:o.toPlayerId))return;if(!canTrade())return show('Trade unavailable','Resume play and finish the current action first.');if(!action){if(!valid(o))return trades();let a=by(o.fromPlayerId),b=by(o.toPlayerId),offerPasses=o.offerPrisonPasses||0,requestPasses=o.requestPrisonPasses||0;a.cash+=o.requestCash-o.offerCash;b.cash+=o.offerCash-o.requestCash;a.freePrisonPasses=passCount(a)-offerPasses+requestPasses;b.freePrisonPasses=passCount(b)+offerPasses-requestPasses;o.offerPropertyIds.forEach(i=>tiles[i].ownerId=b.id);o.requestPropertyIds.forEach(i=>tiles[i].ownerId=a.id)}o.status=['Accepted','Declined','Cancelled'][action];log(me().name+' \xB7 Trade '+o.status);render();trades(2)}
function compose(i,n=-1){if(!canTrade()||!players[i]||players[i].eliminated||i===who)return show('Trade unavailable','Finish your current action or choose an active player.');let o=offers[n],recipient=players[i];tradeShow(o?'Counter offer':'New offer','<div class="tradeRecipient">'+tradeAvatar(recipient)+recipient.name+'</div><div class="tradeOfferGrid">'+tradeSide(me(),'offer','YOU GIVE',o?.requestPropertyIds||[],o?.requestCash||0,o?.requestPrisonPasses||0)+'<div class="tradeSwap">\u21C4</div>'+tradeSide(recipient,'request',recipient.name.toUpperCase()+' GIVES',o?.offerPropertyIds||[],o?.offerCash||0,o?.offerPrisonPasses||0)+'</div><p class="tradeNote">Mortgaged properties stay mortgaged after a trade. Properties with buildings cannot be traded.</p><p id="error" class="tradeError"></p><div class="tradeFooter">'+opt('Cancel','trades()','tradeSecondary')+opt('\u2708  Send offer','sendOffer('+i+','+n+')','tradePrimary')+'</div>');totals()}
function totals(){let value={};for(let k of ['offer','request']){let ids=Array.from(panel.querySelectorAll('input[name='+k+']:checked'),el=>+el.value),cashInput=$(k+'Cash'),passInput=$(k+'Pass'),c=Math.max(0,Math.min(+(cashInput?.max||0),+(cashInput?.value||0))),passes=Math.max(0,Math.min(+(passInput?.max||0),+(passInput?.value||0)));if(cashInput)cashInput.value=c;if(passInput)passInput.value=passes;value[k+'PropertyIds']=ids;value[k+'Cash']=c;value[k+'PrisonPasses']=passes;if($(k+'Sum'))$(k+'Sum').textContent='Total '+money(ids.reduce((x,i)=>x+tiles[i].price+tiles[i].level*tiles[i].upgradeCost,c))}return value}
function sendOffer(i,n){let o={...totals(),fromPlayerId:me().id,toPlayerId:players[i].id,status:'sent'};if(!canTrade())return $('error').textContent='Finish the current action or resume play first.';if(!valid(o)||!(o.offerCash||o.requestCash||o.offerPrisonPasses||o.requestPrisonPasses||o.offerPropertyIds.length||o.requestPropertyIds.length))return $('error').textContent='Select property, cash, or a free prison pass before sending.';if(n>=0)offers[n].status='Countered';offers.unshift(o);log(me().name+' sent an offer to '+players[i].name);render();trades(1)}
// Trade UI overrides keep the visual offer flow separate from the game rules.
$('flower').innerHTML=Array.from({length:16},(_,i)=>\`<use href="#petal" transform="rotate(\${i*22.5} 250 250)"/>\`).join('');


// Monetary amounts are whole game units. Settle once at the end of a player's turn,
// after any bonus rolls. The same functions run inside the room API.
const fees={bail:500,lawyer:150,tax:15,total:665}
const accountLimit=Math.min(3000,Math.floor(rules.startingCash/5))
function account(p){
 p.bank??={savings:0,debt:0,due:0,interestPaid:0,interestEarned:0,taxes:0}
 return p.bank
}
function bankChange(type,amount){
 const p=me(),a=account(p)
 if(busy||paused||p.eliminated||!['roll','buy','rent','end','jail'].includes(phase)||!Number.isSafeInteger(amount)||amount<=0)return false
 switch(type){
  case 'deposit':
   if(a.debt||amount>p.cash)return false
   p.cash-=amount;a.savings+=amount;break
  case 'withdraw':
   if(amount>a.savings)return false
   p.cash+=amount;a.savings-=amount;break
  case 'borrow':
   if(a.savings||a.debt||amount>accountLimit)return false
   p.cash+=amount;a.debt=amount;a.due=5;break
  case 'repay':
   if(amount>p.cash||amount>a.debt)return false
   p.cash-=amount;a.debt-=amount;if(!a.debt)a.due=0;break
  default:return false
 }
 log(p.name+' \xB7 '+type+' '+money(amount))
 return true
}
function closeBankTurn(p){
 const a=account(p)
 if(p.eliminated)return
 if(a.savings){
  const gross=Math.floor(a.savings*.02),tax=Math.round(gross*.10)
  a.savings+=gross-tax;a.interestEarned+=gross;a.taxes+=tax
  if(gross)log(p.name+' \xB7 savings +'+money(gross)+' \xB7 tax \u2212'+money(tax))
 }
 if(a.debt){
  const interest=Math.ceil(a.debt*.05)
  a.debt+=interest;a.interestPaid+=interest;a.due--
  log(p.name+' \xB7 loan interest '+money(interest))
  if(a.due<=0){
   const due=a.debt;a.debt=0
   const paid=charge(p,due,null,false)
   log(p.name+' \xB7 loan settlement '+money(paid))
  }
 }
}

function feeBreakdown(){
 return row('Bail',money(fees.bail))+row('Lawyer',money(fees.lawyer))+row('Service tax \xB7 10% of lawyer fee',money(fees.tax))+row('Total',money(fees.total))
}
function bailView(){
 if(phase!=='jail'||paused)return
 show('Release from Prison',feeBreakdown()+'<p class="copy">Pay now and roll, or wait for free. '+jailLabel(me())+'</p>'+opt('Pay '+money(fees.total),'panel.close();release(true)','main',me().cash<fees.total)+opt('Wait this turn','panel.close();release(false)')+opt('Bank','bankView()'))
}
function bankView(){
 const i=remote?remote.index:who,p=players[i],a=account(p)
 const allowed=!paused&&!busy&&!p.eliminated&&!p.bot&&i===who&&['roll','end','buy','rent','jail'].includes(phase)
 const gross=Math.floor(a.savings*.02)
 const positions=owned(p).filter(x=>x.mortgaged)
 let html='<div class="bankGrid">'+row('Cash',money(p.cash))+row('Savings',money(a.savings))+row('Loan balance',money(a.debt))+row('Net worth',money(worth(p)))+'</div>'
 html+='<p class="copy">Savings earn 2% after each of your turns. Tax is 10% of interest. Savings automatically cover cash shortfalls.</p>'
 if(a.savings)html+=row('Next net interest',money(gross-Math.round(gross*.1)))
 html+='<p class="copy">Borrow up to '+money(accountLimit)+'. Unpaid debt grows by 5% each turn, rounded up. The bank collects after five turns, including this one. Withdraw savings before borrowing. Clear debt before depositing.</p>'
 if(a.debt)html+=row('Turns until collection',a.due)+row('Next interest',money(Math.ceil(a.debt*.05)))
 if(allowed){
  const options=[['deposit','Deposit',a.debt?0:p.cash],['withdraw','Withdraw',a.savings],['borrow','Borrow',a.debt||a.savings?0:accountLimit],['repay','Repay',Math.min(p.cash,a.debt)]]
  html+='<label class="bankInput">Amount<input type="number" inputmode="numeric" min="1" step="1" id="bankAmount" value="'+Math.min(500,Math.max(...options.map(o=>o[2])))+'"></label><div class="bankActions">'+options.map(([k,label,max])=>opt(label,"quoteBank('"+k+"',"+max+")","",!max)).join('')+'</div><div id="bankQuote" role="status"></div>'
 }else html+='<p class="copy">Banking is available on your turn outside auctions and pending events.</p>'
 html+='<details><summary>Statement & mortgages</summary>'+row('Gross interest earned',money(a.interestEarned))+row('Loan interest charged',money(a.interestPaid))+row('Tax paid',money(a.taxes))+row('Mortgage repayment due',money(positions.reduce((n,x)=>n+Math.round(x.mortgageValue*1.1),0)))+'<p>Manage individual property mortgages in Portfolio. Repay principal plus 10% to restore rent.</p></details>'
 show('Bank \xB7 '+p.name,html)
}
function quoteBank(type,max){
 const amount=Number($('bankAmount').value),q=$('bankQuote')
 if(!Number.isSafeInteger(amount)||amount<1||amount>max){q.textContent='Choose a whole amount up to '+money(max);return}
 let note=''
 if(type==='borrow'){
  let total=amount;for(let n=0;n<5;n++)total+=Math.ceil(total*.05)
  note='If left unpaid, '+money(total)+' will be collected after your fifth turn. This may force asset sales or bankruptcy.'
 }
 if(type==='deposit'){const interest=Math.floor(amount*.02);note='Estimated first net interest on this amount is '+money(interest-Math.round(interest*.1))+'.'}
 q.innerHTML='<p class="copy">'+note+'</p>'+opt('Confirm '+type+' \xB7 '+money(amount),"transact('"+type+"',"+amount+")","main")
 $('bankAmount').oninput=()=>q.replaceChildren()
}
function transact(type,amount){
 if(me().bot||!bankChange(type,amount))return bankView()
 render();bankView()
}

const rides={auto:'Auto',car:'Car',lorry:'Lorry',scooter:'Scooter'}
function vehicleSvg(id,colour,size,trim='#ffc433'){
 const c=/^#[0-9a-f]{6}$/i.test(colour)?colour:'#16b879'
 if(!Object.hasOwn(rides,id)&&Object.hasOwn(icons,id))return '<svg width="'+size+'" height="'+size+'" viewBox="2 2 32 32" fill="none">'+icons[id].replaceAll('@mat.stroke','#182a31').replaceAll('@fillMain',c).replaceAll('@fillSub','#105a43')+'</svg>'
 const key='v'+id+c.slice(1)+size+trim.slice(1)
 const grad=(name,colors)=>'<linearGradient id="'+key+name+'" x1="0" x2="0.12" y1="0" y2="1">'+colors.map(([offset,color])=>'<stop offset="'+offset+'" stop-color="'+color+'"/>').join('')+'</linearGradient>'
 const shade=(mix,target)=>'#'+[1,3,5].map(n=>Math.round(parseInt(c.slice(n,n+2),16)*(1-mix)+target*mix).toString(16).padStart(2,'0')).join('')
 const defs=grad('body',[[0,shade(.54,255)],[.13,shade(.16,255)],[.4,c],[.56,shade(.18,0)],[.6,c],[.8,c],[1,shade(.39,0)]])+grad('roof',[[0,'#fff3bc'],[.15,'#f9d577'],[.46,trim],[.91,'#c37b19'],[1,'#694a22']])+grad('glass',[[0,'#1c3439'],[.52,'#55757b'],[.55,'#425f68'],[1,'#162e38']])+grad('rim',[[0,'#fff9df'],[.38,'#cdc2a8'],[.6,'#776855'],[1,'#c0a271']])+grad('rubber',[[0,'#46443e'],[.16,'#262623'],[1,'#121611']])
 const url=n=>'url(#'+key+n+')'
 const wheel=(x,y,r=10)=>\`<g transform="translate(\${x} \${y}) scale(\${r/10})" stroke-width=".85"><circle r="10" fill="\${url('rubber')}"/><circle r="7.6" fill="none" stroke="#080e11"/><circle r="5.8" fill="\${url('rim')}"/><circle r="3.8" fill="#544e44"/><circle r="2.6" fill="\${url('rim')}"/><path d="M-8-3Q-4-11 5-7" fill="none" stroke="#a19b89" opacity=".6"/></g>\`
 const artwork={
 auto:\`<path d="M10 53H80V62L28 64H12Z" fill="#23211c"/>
 <path d="M10 22Q12 11 25 11H57Q69 11 73 20L82 43 87 56 67 61 10 57Z" fill="\${url('rubber')}"/>
 <path d="M18 23H36V39H18Z" fill="\${url('glass')}" stroke="#ab9055"/>
 <path d="M36 23H58L60 55H37Z" fill="#171c1b"/>
 <path d="M40 25H55L56 37H40Z" fill="#37433e" stroke="none"/>
 <path d="M34 33L38 34 39 44H47V49H34Z" fill="#905d36"/>
 <path d="M54 49V42L58 40M51 40L59 41" stroke="#b6a481" fill="none" stroke-width="1.6"/>
 <path d="M10 23H17V36H39L40 54H56L56 22H64L74 23 84 42Q89 50 88 57L81 61 11 62Z" fill="\${url('body')}"/>
 <path d="M61 23H72L80 42 62 43Z" fill="\${url('glass')}" stroke="#51412c"/>
 <path d="M64 25H71L77 38 66 32Z" fill="#e5eee9" opacity=".28" stroke="none"/>
 <path d="M8 23Q6 8 23 7L56 6Q72 6 76 22L58 23 16 22Z" fill="\${url('body')}"/>
 <path d="M9 23Q7 11 22 8H34Q24 10 23 22L19 41H10Z" fill="\${url('body')}"/>
 <path d="M13 15Q15 10 24 10M28 10L57 9Q66 9 69 13" fill="none" stroke="#fff6c5" opacity=".8"/>
 <path d="M11 23L75 22M36 23V54M58 23L60 55M11 39H39M60 45L83 44" stroke="\${url('roof')}" stroke-width="2.5" fill="none"/>
 <path d="M13 43H35M65 49H82" stroke="#fff" opacity=".45"/>
 <path d="M11 58L67 59M37 56H57" stroke="\${url('rim')}" stroke-width="2.2"/>
 <path d="M80 42L84 32" stroke="#312e29"/><ellipse cx="84" cy="31" rx="2" ry="3" fill="#494a44"/>
 <rect x="9" y="47" width="3" height="7" fill="#b43423"/>
 <rect x="61" y="51" width="9" height="4" rx=".7" fill="#f6cb58"/>
 <path d="M11 59Q19 43 33 54L36 61M68 60Q77 44 90 58" fill="#252822"/>
 \${wheel(23,61,10)}\${wheel(80,61,9.6)}
 <path d="M11 58Q20 44 34 57M68 59Q78 46 91 58" fill="none" stroke="\${url('body')}" stroke-width="3.5"/>
 <path d="M13 55Q20 48 30 54M71 55Q77 50 86 55" fill="none" stroke="#e7ca89"/>
 <ellipse cx="86" cy="49" rx="2.8" ry="3.7" fill="#fff1bf" stroke="#947949"/>\`,
 car:\`<path d="M5 46L15 40 29 22Q45 14 63 22L76 39 92 44Q97 48 96 61L5 63Q0 53 5 46Z" fill="\${url('body')}"/>
 <path d="M23 39L33 25H44V39ZM49 25H60L71 39H49Z" fill="\${url('glass')}"/><path d="M27 37l8-10h7zm25-10h7l5 6Z" fill="#a1daed" stroke="none"/>
 <path d="M9 46L84 43M50 44V59M38 48H44M63 48H69" fill="none" stroke="white" opacity=".6"/>
 <path d="M7 56H94" stroke="#242d38"/><path d="M88 47h7v6H86Z" fill="#fff2a4"/><path d="M9 47h3" stroke="#db4b23" stroke-width="5"/>
 <path d="M31 24L23 40 10 44M49 41V55H65L70 40M82 57H95M4 57H13" fill="none" stroke="\${url('rim')}" stroke-width="2"/>
 <path d="M13 48L21 46M72 46L80 47" stroke="#fff" opacity=".5"/><path d="M51 25L67 37H52Z" fill="white" opacity=".2"/>
 \${wheel(23,60,11)}\${wheel(75,60,11)}\`,
 lorry:\`<rect x="4" y="18" width="52" height="38" rx="3" fill="\${url('body')}"/><path d="M8 49V23H52V49ZM16 22V49M24 22V49M32 22V49M40 22V49M48 22V49" stroke="#392d2099" fill="none" stroke-width="1.2"/>
 <path d="M59 60V15H83L93 40V60Z" fill="\${url('body')}"/><rect x="56" y="11" width="32" height="9" rx="3" fill="\${url('roof')}"/>
 <path d="M63 25h18l6 14H63Z" fill="\${url('glass')}"/><path d="M65 27H79L65 36Z" fill="#b2ddec" stroke="none"/>
 <path d="M5 54H96V61H5Z" fill="#28434b"/><path d="M59 46H93" stroke="#ffe2a3" stroke-width="4"/><path d="M67 14h10" stroke="#a04e26"/>
 <path d="M5 20H55M5 51H55M60 18H85M65 42H71M86 56H97" stroke="\${url('rim')}" stroke-width="2"/>
 <path d="M9 26H51M9 47H51" stroke="\${url('roof')}" stroke-width="2"/>
 <rect x="61" y="12" width="22" height="5" rx="1" fill="#22463e"/>
 <path d="M65 14H79" stroke="#f6d483"/><path d="M89 38L92 26" stroke="#443824"/><rect x="91" y="24" width="4" height="6" rx="2" fill="#27353a"/>
 <circle cx="90" cy="50" r="4" fill="#fff9b0"/>\${wheel(16,62)}\${wheel(37,62)}\${wheel(78,62,11)}\`,
 scooter:\`\${wheel(22,61,12)}\${wheel(79,61,12)}
 <path d="M8 56Q6 38 22 35L41 37 49 53H61L66 27 60 18H72L82 50 73 56 63 62H42L35 56Z" fill="\${url('body')}"/>
 <path d="M64 56Q72 39 90 51L93 56Z" fill="\${url('body')}"/><path d="M16 39Q11 30 22 30H43Q48 32 45 39Z" fill="#2d3032"/>
 <path d="M53 20H71L61 9" fill="none"/><circle cx="61" cy="9" r="4" fill="#aedee7"/><circle cx="73" cy="21" r="7" fill="#fff5a9"/>
 <path d="M10 51Q17 39 34 43M41 55H61M70 52Q80 45 89 51" stroke="\${url('rim')}" stroke-width="2" fill="none"/>
 <path d="M16 46H29M16 49H29M16 52H29" stroke="#182d32" opacity=".7"/><path d="M69 28L72 43" stroke="white" opacity=".6" stroke-width="2"/>
 <path d="M15 47H34" stroke="#ffe89b" stroke-width="3"/>\`
 }
 return \`<svg width="\${size}" height="\${Math.round(size*.84)}" viewBox="0 0 100 84" aria-hidden="true"><defs>\${defs}</defs><ellipse cx="50" cy="70" rx="43" ry="4" fill="#162927" opacity=".19"/><g stroke="#403b30" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round">\${artwork[id]||artwork.auto}</g></svg>\`
}

const icons={"auto": "<g stroke=\\"@mat.stroke\\" stroke-width=\\"1.6\\" stroke-linejoin=\\"round\\">\\n          <path d=\\"M7 22V14C7 10.5 10 8 14 8H24L29 15V22H7Z\\" fill=\\"@fillMain\\" />\\n          <path d=\\"M13 8V15H28\\" fill=\\"@fillSub\\" />\\n          <rect x=\\"9\\" y=\\"16\\" width=\\"6\\" height=\\"4\\" rx=\\"1\\" fill=\\"#FAF7EF\\" />\\n          <circle cx=\\"12\\" cy=\\"24\\" r=\\"3\\" fill=\\"#111B2D\\" />\\n          <circle cx=\\"25\\" cy=\\"24\\" r=\\"3\\" fill=\\"#111B2D\\" />\\n        </g>", "taxi": "<g stroke=\\"@mat.stroke\\" stroke-width=\\"1.6\\" stroke-linejoin=\\"round\\">\\n          <path d=\\"M5 22L8 14H14L17 10H23L27 14H31V22H5Z\\" fill=\\"@fillMain\\" />\\n          <rect x=\\"13\\" y=\\"13\\" width=\\"10\\" height=\\"4\\" rx=\\"1\\" fill=\\"#FAF7EF\\" />\\n          <circle cx=\\"11\\" cy=\\"23\\" r=\\"3\\" fill=\\"#111B2D\\" />\\n          <circle cx=\\"25\\" cy=\\"23\\" r=\\"3\\" fill=\\"#111B2D\\" />\\n        </g>", "scooter": "<g stroke=\\"@mat.stroke\\" stroke-width=\\"1.6\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\">\\n          <path d=\\"M9 22H21L24 12H27\\" fill=\\"none\\" />\\n          <path d=\\"M8 18C8 15 11 14 16 14H20V22H8V18Z\\" fill=\\"@fillMain\\" />\\n          <circle cx=\\"10\\" cy=\\"24\\" r=\\"3\\" fill=\\"#111B2D\\" />\\n          <circle cx=\\"26\\" cy=\\"24\\" r=\\"3\\" fill=\\"#111B2D\\" />\\n        </g>", "local_train": "<g stroke=\\"@mat.stroke\\" stroke-width=\\"1.6\\" stroke-linejoin=\\"round\\">\\n          <rect x=\\"8\\" y=\\"8\\" width=\\"20\\" height=\\"17\\" rx=\\"4\\" fill=\\"@fillMain\\" />\\n          <rect x=\\"11\\" y=\\"11\\" width=\\"14\\" height=\\"6\\" rx=\\"1.5\\" fill=\\"#FAF7EF\\" />\\n          <rect x=\\"11\\" y=\\"20\\" width=\\"4\\" height=\\"2\\" rx=\\"0.5\\" fill=\\"@fillSub\\" />\\n          <rect x=\\"21\\" y=\\"20\\" width=\\"4\\" height=\\"2\\" rx=\\"0.5\\" fill=\\"@fillSub\\" />\\n          <path d=\\"M12 27L10 30M24 27L26 30\\" />\\n        </g>", "metro": "<g stroke=\\"@mat.stroke\\" stroke-width=\\"1.6\\" stroke-linejoin=\\"round\\">\\n          <rect x=\\"8\\" y=\\"8\\" width=\\"20\\" height=\\"17\\" rx=\\"4\\" fill=\\"@fillMain\\" />\\n          <rect x=\\"11\\" y=\\"11\\" width=\\"14\\" height=\\"6\\" rx=\\"1.5\\" fill=\\"#FAF7EF\\" />\\n          <rect x=\\"11\\" y=\\"20\\" width=\\"4\\" height=\\"2\\" rx=\\"0.5\\" fill=\\"@fillSub\\" />\\n          <rect x=\\"21\\" y=\\"20\\" width=\\"4\\" height=\\"2\\" rx=\\"0.5\\" fill=\\"@fillSub\\" />\\n          <path d=\\"M12 27L10 30M24 27L26 30\\" />\\n        </g>", "ev_car": "<g stroke=\\"@mat.stroke\\" stroke-width=\\"1.6\\" stroke-linejoin=\\"round\\">\\n          <path d=\\"M6 21C6 16 10 12 16 12H22L29 17V21H6Z\\" fill=\\"@fillMain\\" />\\n          <path d=\\"M18 14L15 18H19L16 21\\" stroke=\\"#F5C66A\\" stroke-width=\\"1.8\\" stroke-linecap=\\"round\\" />\\n          <circle cx=\\"11\\" cy=\\"23\\" r=\\"3\\" fill=\\"#111B2D\\" />\\n          <circle cx=\\"25\\" cy=\\"23\\" r=\\"3\\" fill=\\"#111B2D\\" />\\n        </g>", "cricket": "<g stroke=\\"@mat.stroke\\" stroke-width=\\"1.6\\" stroke-linejoin=\\"round\\">\\n          <rect x=\\"13\\" y=\\"11\\" width=\\"7\\" height=\\"18\\" rx=\\"2\\" transform=\\"rotate(-18 13 11)\\" fill=\\"@fillMain\\" />\\n          <circle cx=\\"24\\" cy=\\"22\\" r=\\"5\\" fill=\\"#EF5350\\" />\\n          <path d=\\"M21 19.5C23 21 25 23 27 24.5\\" stroke=\\"#FAF7EF\\" stroke-width=\\"1\\" />\\n        </g>", "chai": "<g stroke=\\"@mat.stroke\\" stroke-width=\\"1.6\\" stroke-linejoin=\\"round\\">\\n          <path d=\\"M11 10H25L22.5 27H13.5L11 10Z\\" fill=\\"#FAF7EF\\" />\\n          <path d=\\"M12 15H24L22.2 26H13.8L12 15Z\\" fill=\\"@fillMain\\" />\\n          <path d=\\"M15 7C15 5 17 5 17 7M20 7C20 5 22 5 22 7\\" stroke=\\"@mat.stroke\\" stroke-linecap=\\"round\\" />\\n        </g>", "plane": "<g stroke=\\"@mat.stroke\\" stroke-width=\\"1.6\\" stroke-linejoin=\\"round\\">\\n          <path d=\\"M18 6L21 15L31 20V23L21 20L20 27L24 30V32L18 30L12 32V30L16 27L15 20L5 23V20L15 15L18 6Z\\" fill=\\"@fillMain\\" />\\n        </g>", "elephant": "<g stroke=\\"@mat.stroke\\" stroke-width=\\"1.6\\" stroke-linejoin=\\"round\\">\\n          <path d=\\"M9 17C9 12 13 9 19 9C24 9 27 12 27 17V24H23V21H15V24H11V17H9Z\\" fill=\\"@fillMain\\" />\\n          <path d=\\"M27 15C30 15 31 18 29 21\\" stroke=\\"@mat.stroke\\" stroke-width=\\"2.4\\" fill=\\"none\\" stroke-linecap=\\"round\\" />\\n          <circle cx=\\"22\\" cy=\\"14\\" r=\\"1.2\\" fill=\\"#111B2D\\" />\\n        </g>", "houseboat": "<g stroke=\\"@mat.stroke\\" stroke-width=\\"1.6\\" stroke-linejoin=\\"round\\">\\n          <path d=\\"M5 22H31L27 27H9L5 22Z\\" fill=\\"@fillSub\\" />\\n          <path d=\\"M10 22C10 14 14 11 18 11C22 11 26 14 26 22H10Z\\" fill=\\"@fillMain\\" />\\n          <rect x=\\"15\\" y=\\"16\\" width=\\"6\\" height=\\"4\\" rx=\\"1\\" fill=\\"#FAF7EF\\" />\\n        </g>", "lighthouse": "<g stroke=\\"@mat.stroke\\" stroke-width=\\"1.6\\" stroke-linejoin=\\"round\\">\\n          <path d=\\"M14 27L16 11H20L22 27H14Z\\" fill=\\"@fillMain\\" />\\n          <rect x=\\"14.5\\" y=\\"7\\" width=\\"7\\" height=\\"4\\" rx=\\"1\\" fill=\\"#F5C66A\\" />\\n          <path d=\\"M10 27H26\\" stroke-width=\\"2.2\\" />\\n        </g>"}

function paintInk(color){
 const rgb=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16)/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);
 return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722>.18?'#071721':'#ffffff'
}
function signature(p,players){
 const used=new Set();
 for(const q of players){
  const letters=Array.from(q.name.toUpperCase().replace(/[^\\p{L}\\p{N}]/gu,'')),first=letters[0]||'P';
  const mark=[...letters.slice(1),...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(c=>first+c).find(m=>!used.has(m))||first+(used.size+1);
  if(q===p)return mark;
  used.add(mark);
 }
}

function ownerMark(p){return signature(p,players)}
function jailLabel(p){
 return p.detainedTurns?'Detained \xB7 '+p.detainedTurns+(p.detainedTurns===1?' turn':' turns'):'Just visiting'
}

const mode=rules.gameMode||{};
const styleMode=mode.mode===2?mode.base:mode.mode;
const deedIcons={};
if(mode.mode===2)for(const t of tiles.filter(t=>t.price)){
 const custom=mode.edits?.[t.id];
 if(!custom)continue;
 const label=String(custom.name||'').replace(/[^\\p{L}\\p{M}\\p{N} ._'\u2019-]/gu,'').trim().slice(0,24);
 if(label){
  t.name=label;
  data[t.id][0]=t.shortName=label.length>12?label.slice(0,11)+'\u2026':label;
 }
 if(/^https:\\/\\//i.test(custom.url))try{
  const src=new URL(custom.url);
  if(!src.username&&!src.password)deedIcons[t.id]=src.href.replaceAll('&','&amp;').replaceAll('"','&quot;')
 }catch{}
}
if(styleMode===0){
 const comedy=[
 ['Chai IPO','Your tea stall goes public. The biscuits are still private.',900],
 ['Wedding season','Your cousin invited 800 people. You were put in charge of paneer.',-600],
 ['Viral pigeon','A pigeon crashes your property tour. It now has more followers than you.',750],
 ['Family discount','Your uncle knows a guy. Unfortunately, he is the tax inspector.',-350],
 ['Auto legend','You found a driver who used the meter. The city awards you a medal.',500],
 ['Group trip','Everyone cancelled. You already booked the bus.',-450]];
 comedy.forEach(([title,description,cashDelta],i)=>(i%2?city:market).push({title,description,cashDelta,effectLabel:(cashDelta<0?'Pay ':'Collect ')+money(Math.abs(cashDelta))}))
}
function die(){
 if(!globalThis.crypto?.getRandomValues)return Math.floor(Math.random()*6)+1;
 const buf=new Uint8Array(1);
 do{crypto.getRandomValues(buf)}while(buf[0]>=252);
 return 1+buf[0]%6
}
function districtBonus(p){
 return styleMode===1?([100,200,400].includes(mode.rate)?mode.rate:200)*new Set(tiles.filter(t=>t.ownerId===p.id&&!t.mortgaged).map(t=>t.district||t.type)).size:0
}
function partyBonus(a,b){
 if(styleMode!==0||a!==b&&a+b!==7)return 0;
 return (mode.mult===2?2:1)*(a===b?1000:250*(1+(a-1)%3))
}

let leavingMatch=false;
function saveState(beforeMove=false){
 // Keep the original position, balance and dice until landing commits the whole move.
 if(remote||leavingMatch||!config?.id||(busy&&beforeMove!==true))return;
 try{
  const state={id:config.id,pendingRoll,players,tiles:tiles.map(({ownerId,level,mortgaged})=>({ownerId,level,mortgaged})),offers,logs:logs.slice(0,150),who,phase,left,remaining,round,started,auction,card,doubles,jackpot,design,selected,paused,low:document.body.classList.contains('low'),dice:lastDice};
  sessionStorage.setItem('mso.save',JSON.stringify(state));
 }catch{$('notice').textContent='Storage unavailable. Keep this tab open.'}
}
function restore(){
 if(!config?.id)return;
 const s=JSON.parse(sessionStorage.getItem('mso.save')||'null');
 if(!s||s.id!==config.id||s.tiles?.length!==40||s.players.length!==players.length)return;
 s.players.forEach((p,i)=>{Object.assign(players[i],p);players[i].token.accentColor=players[i].color});
 s.tiles.forEach((t,i)=>Object.assign(tiles[i],t));
 offers.push(...s.offers);
 ({who,phase,round,started,auction,card,doubles,jackpot,design,selected,paused,logs}=s);
 left=s.left??Infinity;remaining=s.remaining??Infinity;lastDice=s.dice;pendingRoll=s.pendingRoll;expandedSeat=who;
 document.body.classList.toggle('low',s.low);
}

function savePiece(p,t){
 if(sample)return true
 const key='mso.lobby#'+(['party','strategy','customizer'][rules.gameMode?.mode]||'party');
 const lobby=JSON.parse(sessionStorage.getItem(key)||'null');
 const color=t.accentColor.toLowerCase();
 const taken=q=>q.color?.toLowerCase()===color;
 if(players.some(q=>q!==p&&taken(q))||lobby?.players.some(q=>q.id!==p.seatId&&taken(q)))return false;
 const next={vehicle:t.tokenId,color,finish:t.finish};
 const seat=lobby?.players.find(q=>q.id===p.seatId);
 if(seat){
   Object.assign(seat,next);
   sessionStorage.setItem(key,JSON.stringify(lobby));
 }
 Object.assign(config.players[players.indexOf(p)],next);
 sessionStorage.setItem('mso.match',JSON.stringify(config));
 Object.assign(p,next,{token:{...t,accentColor:color}});
 return true
}

let cpuTimer,automating=false;
function planComputer(){
 if(remote)return;
 clearTimeout(cpuTimer);
 if(phase==='over'||busy||paused||!me().bot&&!auction)return;
 const turn=who,action=phase;
 cpuTimer=setTimeout(()=>{
  if(phase!==action||turn!==who||busy||paused)return;
  if(panel.open&&!auction&&phase!=='event')return planComputer();
  automating=true;
  try{
   const p=me(),t=tiles[p.position];
   const conserve=cashWins&&(rules.durationType==='fixed_rounds'?round>=rules.fixedRounds:remaining<=60)
   if(auction){
    if(conserve)return
    const price=auction.amount?auction.amount+100:tiles[auction.id].price/2;
    const bidder=players.findIndex((q,i)=>q.bot&&inAuction(i)&&q.cash-price>=650&&price<=tiles[auction.id].price*.9);
    if(bidder!==-1)bid(bidder,price);
    return;
   }
   if(!p.bot)return;
   if(phase==='roll'||phase==='jail'){
    const i=offers.findIndex(o=>o.toPlayerId===p.id&&pending(o));
    if(i>=0){
     const o=offers[i],value=ids=>ids.reduce((n,id)=>n+tiles[id].price,0);
     resolveOffer(i,valid(o)&&value(o.offerPropertyIds)+o.offerCash>=value(o.requestPropertyIds)+o.requestCash?0:1);
     panel.close();return planComputer()
    }
    if(phase==='jail')return release(p.cash>2000);
    return roll()
   }
   if(phase==='event')return applyCard();
   if(phase==='buy')return !conserve&&p.cash>=t.price+600?buy():rules.propertyAuctions?startAuction():skipPurchase();
   if(phase==='rent')return pay();
   if(phase==='end'){
    const deed=owned(p).find(x=>!blocked(x)&&p.cash>x.upgradeCost+1800);
    if(deed&&!conserve)manage(deed.id,1);
    next()
   }
  }finally{automating=false}
 },auction?900:phase==='event'?1450:670)
}

function details(i){
 if(busy)return;
 const t=tiles[i],p=me(),owner=by(t.ownerId);
 inspect(i);updateBuild();
 const viewer=remote?players[remote.index]:p;
 const visitors=here(i);
 const occupants='<div class="visitors"><b>On this space</b>'+(visitors.length?visitors.map(q=>'<span>'+piece(q.token,32)+q.name+(i===10?' \xB7 '+jailLabel(q):'')+(q===me()?' \xB7 Turn':'')+'</span>').join(''):'<span>No players</span>')+'</div>';
 let body='<div class="deedArt" style="--strip:'+chipColor(t)+'">'+art(data[i][3],i)+'</div>'+occupants;
 if(!t.price)return show(t.name,body+(i===10?feeBreakdown():'')+'<p class="copy">'+(t.type==='bank'&&rules.freeParkingJackpot?'Vacation jackpot \xB7 '+money(jackpot):t.id===10?'Visitors move normally. Detained players wait two turns or pay '+money(fees.total)+' including legal fees and tax.':t.subtitle)+'</p>');
 body+=row(t.city||groups[data[i][1]][0],money(t.price))+row('Owner',owner?ownerMark(owner)+' \xB7 '+owner.name:'Available')+row('Current rent',money(rent(t)));
 if(t.type==='transport'||t.type==='utility'){
  const network=tiles.filter(x=>x.type===t.type)
  const count=owner?network.filter(x=>x.ownerId===owner.id).length:0
  body+='<div class="box">'+row(t.type==='transport'?'Routes held by owner':'Utilities held by owner',count+' / '+network.length)+
   (t.type==='transport'?row('Rent for 1\u20134 routes',[250,500,1000,2000].map(x=>money(Math.round(x*rules.rentMultiplier))).join(' \xB7 ')):row('Dice total \xD7 rate',(lastDice[0]+lastDice[1])+' \xD7 '+(count===2?100:40)*rules.rentMultiplier))+'</div>'
 }
 let actions='';
 if(viewer!==p&&owner===viewer)actions+='<p class="copy">Manage this property on your turn.</p>';
 if(viewer===p&&!p.bot&&!paused&&!p.eliminated&&phase!=='over'){
  if(owner===p)actions+=management(t);
  else if(i===p.position&&phase==='buy')actions+=opt('Buy '+money(t.price),'panel.close();buy()','main',p.cash<t.price)+opt(rules.propertyAuctions?'Auction':'Skip',rules.propertyAuctions?'panel.close();startAuction()':'panel.close();skipPurchase()');
  else if(i===p.position&&phase==='rent')actions+=opt('Pay '+money(rent(t)),'panel.close();pay()','main');
  else if(owner&&canTrade()&&tradable(t))actions+=opt('Offer trade','requestDeed('+i+')');
 }
 if(t.type==='property')return propertyPanel(t,viewer,owner,actions,occupants)
 show(t.name,body+actions)
}
function requestDeed(i){
 compose(players.indexOf(by(tiles[i].ownerId)));
 const check=Array.from(panel.querySelectorAll('input[name=request]')).find(el=>Number(el.value)===i);
 if(check)check.click()
}

function reviewBuild(i){
 const t=tiles[i],plan=buildingFunds(t)
 if(!plan||(remote&&remote.index!==who))return details(i)
 const {withdraw,borrow}=plan
 let body=row('Cash used',money(me().cash))
 if(withdraw)body+=row('Withdraw savings',money(withdraw))
 if(borrow){
  let due=borrow
  for(let n=0;n<5;n++)due+=Math.ceil(due*.05)
  body+=row('New loan',money(borrow))+'<p class="copy">Interest is 5% per turn, rounded up. If unpaid, '+money(due)+' is due after five turns including this turn. Collection can force asset sales or bankruptcy.</p>'
 }
 body+=row('Build cost',money(t.upgradeCost))+row('Cash after building',money(0))+row('New rent',money(rent({...t,level:t.level+1})))
 show(t.name,body+opt(borrow?'Confirm loan & build':'Withdraw & build','fundedBuild('+i+','+withdraw+','+borrow+')','main')+opt('Back','details('+i+')'))
}

// The property and auction sheets share the game's modal, currency and rule functions.
function estateSheet(kind,colour,html){
 panel.className='estatePanel '+kind
 panel.style.setProperty('--deed',colour)
 panel.innerHTML=html
 panel.scrollTop=0
 if(!panel.open)panel.showModal()
}
const estateClose='<button class="estateClose" aria-label="Close" onclick="panel.close()">\xD7</button>'
const buildingViewer=()=>remote?players[remote.index]:me()
const myStreets=()=>owned(buildingViewer()).filter(t=>t.type==='property')
function openBuildings(){
 if(busy)return
 const streets=myStreets()
 const first=streets.find(t=>t.id===selected)||streets.find(t=>!blocked(t,true))||streets[0]
 if(first)details(first.id)
 else buildingIndex()
}
function buildingHeader(tab,id){
 const button=(name,fn)=>\`<button aria-pressed="\${tab===name}" onclick="\${fn}">\${name}</button>\`
 return \`<div class="estateBand"><span>\${glyph('house')} House building</span>\${estateClose}</div>
  <div class="estateTabs" role="group" aria-label="House building">
   \${id!=null?button('Property','details('+id+')'):''}
   \${button('My streets','buildingIndex('+id+')')}
   \${button('Building rules','buildingRules('+id+')')}
  </div>\`
}
function supplyText(){
 const stock=buildingSupply()
 return \`<span class="stock">\${glyph('house')} \${stock.houses} houses \xB7 \${stock.hotels} hotels</span>\`
}
function streetLink(t,current){
 const owner=by(t.ownerId)
 const yours=owner===buildingViewer()
 const status=t.mortgaged?'Mortgaged':!owner?'Available':!yours?owner.name:levelName(t.level)
 const ready=yours&&!blocked(t,true)&&!owner.bot
 return \`<button class="streetLink" style="--stripe:\${chipColor(t)}" onclick="details(\${t.id})" \${current?'aria-current="true"':''}>
  <span>\${t.name}<small>\${status}</small></span>
  <b>\${ready?'Build \xB7 '+money(t.upgradeCost):money(t.price)}</b>
 </button>\`
}
function buildingIndex(id){
 const streets=myStreets()
 const list=streets.map(t=>streetLink(t,id===t.id)).join('')
 estateSheet('buildSheet','#326c64',buildingHeader('My streets',id)+\`
  <div class="estateBody">
   <div class="estateEyebrow">\${buildingViewer().name} \xB7 \${money(buildingViewer().cash)}</div>
   <h2>My streets</h2>
   <p>\${supplyText()}</p>
   \${list||\`<div class="estateEmpty">\${glyph('house')}<strong>No streets yet</strong>
   <p>Buy a street or trade for one. Select a property on the board to see its colour set and rent.</p>
   <button class="opt main" onclick="panel.close()">Browse the board</button></div>\`}
  </div>\`)
}
function buildingRules(id){
 const tips=[
  ['Ownership',rules.completeSetRequired?'Own every street in a colour set before building.':'This match allows building on individual streets. You only need to own the street you improve.'],
  ['When to build','Build on your turn before rolling, while detained or after resolving your landing. Routes and utilities cannot be developed.'],
  ['Distribution',rules.evenBuilding?'Build on a street with the fewest houses in your set. Sell from a street with the most.':'This match allows uneven building and selling.'],
  ['Houses and hotels','Pay the listed cost per level. After four houses, one more upgrade replaces them with a hotel and returns the houses to the bank. One hotel is the maximum.'],
  ['Bank stock','The bank starts with 32 houses and 12 hotels. If a piece runs out, wait for another player to return one.'],
  ['Selling','Receive half the building cost, rounded to the nearest unit. Selling a hotel requires four available houses to put back on the street.'],
  ['Mortgages',rules.mortgages?'Sell all buildings in your colour set before mortgaging. Repay any mortgages in that set before building again.':'Mortgages are disabled for this match.'],
  ['Rent',rules.doubleBaseRent?'A complete colour set doubles base rent on undeveloped streets. Each upgrade has its own rent in the property schedule.':'This match keeps base rent unchanged on complete sets. Each upgrade has its own rent in the property schedule.']
 ]
 estateSheet('buildSheet','#326c64',buildingHeader('Building rules',id)+\`<div class="estateBody">
  <h2>Building rules</h2><p>\${supplyText()} available</p>
  <ol class="estateRules">\${tips.map(([label,description])=>\`<li><b>\${label}</b><p>\${description}</p></li>\`).join('')}</ol>
 </div>\`)
}
function rentSchedule(t,complete){
 const levels=['Base rent','Full colour set','1 house','2 houses','3 houses','4 houses','Hotel']
 const active=rent(t)===0?-1:t.level?t.level+1:complete?1:0
 return \`<section class="rentCard"><div class="rentHeading"><b class="estateEyebrow">Rent schedule</b>\${supplyText()}</div>
  \${levels.map((name,i)=>\`<div class="rentLine" \${i===active?'aria-current="true"':''}><span>\${name}</span>
    <b>\${money(streetRent(t,Math.max(0,i-1),i===1))}</b></div>\`).join('')}
 </section>\`
}
function propertyPanel(t,viewer,owner,actions,occupants){
 const group=setOf(t),mine=owner===viewer
 const count=group.filter(x=>x.ownerId===(owner||viewer).id).length
 const stat=(label,value)=>\`<div><small>\${label}</small><strong>\${value}</strong></div>\`
 const badge=mine?'Yours':owner?'Owned':'Available'
 const progress=[1,2,3,4,5].map(n=>\`<i class="\${n===5?'hotelSlot':''} \${t.level>=n?'built':''}"></i>\`).join('')
 const title=groups[data[t.id][1]][0]
 estateSheet('buildSheet',chipColor(t),buildingHeader('Property',t.id)+\`
  <div class="estateBody">
   <h2>\${t.name}</h2>
   <div class="estateMeta">\${t.city||title}<b>\${t.mortgaged?'Mortgaged':badge}</b></div>
   <div class="deedStats">
    \${stat('Price',money(t.price))}\${stat('Base rent',money(streetRent(t,0,false)))}
    \${stat('House cost',money(t.upgradeCost))}\${stat('Mortgage',money(t.mortgageValue))}
    \${stat('Colour set',count+' of '+group.length)}\${stat('Owner',owner?playerLabel(owner,mine?'You':owner.name):'Bank')}
   </div>
   <div class="levelRow">\${progress}<span>\${t.level?levelName(t.level):'No buildings'}</span><b>Rent \${money(rent(t))}</b></div>
   <div class="deedControls">\${actions}</div>
   \${rentSchedule(t,!!owner&&count===group.length)}
   <h3>\${title} \xB7 Colour set</h3>
   \${group.map(x=>streetLink(x,x.id===t.id)).join('')}
   \${occupants}
  </div>\`)
}
function playerLabel(player,label){
 return \`<span class="estatePlayer"><i style="--seat:\${player.color}">\${piece(player.token,22)}</i><span>\${label}</span></span>\`
}

// Local players share the device. Online players always act as their authenticated seat.
let bidderSeat=-1
function auctionPanel(chosen){
 const a=auction,t=tiles[a.id],minimum=a.amount+1
 const localSeat=i=>canBid(i)&&!players[i].bot
 const first=players.findIndex((p,i)=>localSeat(i))
 bidderSeat=remote?remote.index:localSeat(chosen)?chosen:localSeat(who)?who:first
 const bidder=players[bidderSeat],leader=players[a.high],enabled=canBid(bidderSeat)
 const names=players.map((p,i)=>{
  const status=p.eliminated?'Out':i===a.high?'Leading':a.passed?.includes(i)?'Passed':!inAuction(i)?'Short of cash':p.bot?'CPU':i===bidderSeat?'Bidding':'In'
  const body=playerLabel(p,remote&&i===remote.index?'You':p.name)+'<strong>'+status+'</strong>'
  const cls='bidder'+(i===a.high?' leading':'')+(i===bidderSeat&&enabled?' bidding':'')
  return !remote&&localSeat(i)?\`<button class="\${cls}" onclick="auctionPanel(\${i})">\${body}</button>\`:\`<div class="\${cls}">\${body}</div>\`
 }).join('')
 const subtitle=t.type==='property'?'Property \xB7 '+(t.city||groups[data[t.id][1]][0]):t.type==='transport'?'Transport':'Utility'
 const hint=remote?'':\`<p class="localBidHint">Select the player using this device.</p>\`
 const waiting=!bidder?'Waiting for bids\u2026':leader===bidder?'You have the highest bid.':a.passed?.includes(bidderSeat)?'You passed on this property.':'You cannot bid in this auction.'
 const controls=enabled?\`<form class="bidForm" onsubmit="placeAuctionBid(event)">
   <div class="bidJumps">\${[10,50,100].map(n=>\`<button type="button" onclick="stepBid(\${n})" \${a.amount+n>bidder.cash?'disabled':''}>+\${n}</button>\`).join('')}</div>
   <div class="bidStepper">
    <button type="button" id="bidDown" aria-label="Decrease bid" onclick="stepBid(-1)" disabled>\u2212</button>
    <input id="bidAmount" type="number" inputmode="numeric" min="\${minimum}" max="\${bidder.cash}" step="1" value="\${minimum}" required aria-label="Bid amount" oninput="checkBid()">
    <button type="button" id="bidUp" aria-label="Increase bid" onclick="stepBid(1)" \${minimum===bidder.cash?'disabled':''}>+</button>
   </div>
   <div class="bidLimits">\${remote?'':bidder.name+' \xB7 '}Minimum \${money(minimum)} \xB7 Cash \${money(bidder.cash)}<small>Passing takes you out of this auction.</small></div>
   <div class="bidSubmit"><button type="button" id="passBid" onclick="passAuction(bidderSeat)">\${glyph('hand')} Pass</button>
   <button class="main" id="placeBid" type="submit">\${glyph('gavel')} <span id="bidText">Bid \${money(minimum)}</span></button></div>
  </form>\`:\`<p class="bidWaiting">\${waiting}</p>\`
 estateSheet('auctionSheet',chipColor(t),\`<div class="estateBody">
   <div class="auctionHeading"><span>\${glyph('gavel')} Auction</span><b>\${glyph('clock')} <span id="seconds">\${a.time}s</span></b>\${estateClose}</div>
   <h2>\${t.name}</h2>
   <p class="auctionMeta">\${subtitle} \xB7 List price \${money(t.price)} \xB7 <span>\${t.type==='property'?'Base rent':'Rent'} \${money(rent(t))}</span></p>
   <div class="bidLead" aria-live="polite"><div><small class="estateEyebrow">Highest bid</small><strong>\${money(a.amount)}</strong></div>
    \${leader?playerLabel(leader,leader.name):'<span>No bids yet</span>'}</div>
   \${hint}<div class="bidList">\${names}</div>
   \${controls}
  </div>\`)
 tickDisplay()
}
function checkBid(){
 if(!canBid(bidderSeat))return
 const n=$('bidAmount').valueAsNumber,limit=players[bidderSeat].cash
 const valid=Number.isSafeInteger(n)&&n>auction.amount&&n<=limit
 $('placeBid').disabled=!valid
 $('bidText').textContent=valid?'Bid '+money(n):'Invalid bid'
 $('bidDown').disabled=n<=auction.amount+1
 $('bidUp').disabled=n>=limit
}
function stepBid(delta){
 if(!canBid(bidderSeat))return
 const field=$('bidAmount'),min=auction.amount+1
 const value=field.valueAsNumber||min
 const base=delta>1&&value===min?auction.amount:value
 field.value=Math.max(min,Math.min(players[bidderSeat].cash,base+delta))
 checkBid()
}
function placeAuctionBid(e){
 e.preventDefault()
 if(canBid(bidderSeat))bid(bidderSeat,$('bidAmount').valueAsNumber)
}

// Online games only display server snapshots. The room key never goes in the URL.
function connectRoom(){
 const seat=remote.index,auth=JSON.parse(sessionStorage.getItem('mso.online')||'null')
 let disconnected=false,revision=-1,sending=false,reading=false,closing=false
 const samples=[]
 let failures=0,lastSync=0
 const renderBoard=render,viewPay=pay
 const myTurn=()=>who===seat
 const notice=text=>{$('notice').textContent=text;clearTimeout(timer);timer=setTimeout(()=>$('notice').textContent='',3300)}
 const leave=()=>{closing=true;location.replace('index.html')}
 exitLobby=leave
 render=()=>{
  renderBoard()
  if(!myTurn()&&phase!=='over'){
   $('dice1').disabled=$('dice2').disabled=true
   $('builder').innerHTML=''
   $('quickTrade').disabled=true
   $('tools').querySelectorAll('.tr').forEach(b=>b.disabled=true)
   $('actions').innerHTML=paused?(seat===0?opt('Resume','pauseGame()','main'):'Paused'):auction?opt('Open auction','bidding()','main'):'Waiting for '+me().name
  }
  if(paused&&seat!==0)$('actions').textContent='Paused by host'
  $('lobbyLabel').textContent='Exit'
  $('actor').textContent=(myTurn()?'You':me().name)
  $('actor').title='Room '+remote.code+' \xB7 '+players[seat].name
  $('turn').textContent=paused?'Paused':!myTurn()&&phase!=='over'?'Playing':$('turn').textContent
 }
 function deviceReport(){
  const agent=navigator.userAgent
  const platform=/Android/i.test(agent)?'Android':/iPhone|iPad|iPod/i.test(agent)?'iOS or iPadOS':'Desktop or other'
  const engine=/CriOS|Chrome/i.test(agent)?'Chrome':/FxiOS|Firefox/i.test(agent)?'Firefox':/Safari/i.test(agent)?'Safari':'Other'
  const sort=[...samples].sort((a,b)=>a-b)
  const summary=[
   'India Edition \xB7 Crossplay check',new Date().toISOString(),
   platform+' / '+engine+' \xB7 '+innerWidth+' x '+innerHeight+' CSS px',
   'Players '+players.length+' \xB7 Seat '+(seat+1)+' \xB7 Active seat '+(who+1),
   'Round '+round+' \xB7 '+phase+' \xB7 Revision '+revision,
   'Dice '+lastDice.join(' + ')+' \xB7 Space '+me().position,
   'Recent requests '+sort.length+' \xB7 Median '+(sort.length?sort[Math.ceil(sort.length/2)-1]+' ms':'pending'),
   'Failed requests since open '+failures+' \xB7 Last sync '+(lastSync?Math.floor((Date.now()-lastSync)/1000)+'s ago':'pending')
  ].join('\\n')
  show('Device report','<p class="copy">Share this report when a turn looks wrong. It excludes player names, room codes and seat keys.</p><textarea id="deviceInfo" aria-label="Device report" readonly style="width:100%;min-height:240px;padding:12px;background:#0a2121;color:#ffe2a3;font:15px/1.5 system-ui"></textarea>'+opt('Copy report','document.getElementById(&quot;deviceInfo&quot;).select();copyDeviceReport()','main')+'<div role="status" id="copyStatus"></div>')
  $('deviceInfo').value=summary
 }
 window.copyDeviceReport=async()=>{
  const status=$('copyStatus')
  try{await navigator.clipboard.writeText($('deviceInfo').value);status.textContent='Report copied'}
  catch{status.textContent='Select and copy the text above.'}
 }
 window.deviceReport=deviceReport
 settings=()=>show('Room '+remote.code,themeSetting()+row('Playing as',players[seat].name)+row('Currency',rules.currency)+row('Format',rules.durationLabel)+row('Win condition',winLabel)+
 '<div class="opts">'+opt('Device report','deviceReport()')+opt('Activity','activity()')+opt('Colour sets','guide()')+(seat===0&&phase!=='over'?opt(paused?'Resume':'Pause','pauseGame()'):'')+opt('Exit to menu','returnLobby()')+'</div><p class="copy">Enter the same code in Join friends on this tab to return.</p>')
 const resultView=results
 results=()=>{resultView();if(seat!==0)panel.querySelector('.main')?.remove()}
 function clock(values){
  left=values[0]??Infinity;remaining=values[1]??Infinity
  if(auction&&values[2]!=null)auction.time=values[2]
  tickDisplay()
 }
 async function loadRoom(r){
  if(r.version<revision)return
  if(!r.state){if(r.config)leave();else if(r.clock)clock(r.clock);return}
  if(r.config.id!==config.id||r.index!==seat){leave();return}
  if(r.version===revision)return
  const s=r.state
  remote.state=s
  panel.close()
  if(s.action==='roll')boardView.reset()
  if(revision!==-1&&r.version===revision+1&&s.action==='roll'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   busy=true
   const dice=[$('dice1'),$('dice2')]
   dice.forEach(el=>{el.disabled=true;el.classList.add('rolling')})
   $('actions').textContent='Rolling\u2026'
   await wait(480);dice.forEach((el,i)=>face(el,s.dice[i]));await wait(550)
   dice.forEach(el=>el.classList.remove('rolling'))
   for(let n=0;n<s.dice[0]+s.dice[1];n++){me().position=(me().position+1)%40;place();await wait(95)}
   busy=false
  }
  if(revision!==-1&&s.logs[0]!==logs[0])notice(s.logs[0])
  revision=r.version;sessionStorage.setItem('mso.remote',JSON.stringify(r))
  s.players.forEach((p,i)=>Object.assign(players[i],p))
  s.tiles.forEach((t,i)=>Object.assign(tiles[i],t))
  offers.splice(0,offers.length,...s.offers)
  ;({who,phase,round,started,auction,card,doubles,jackpot,paused,logs,selected}=s)
  lastDice=s.dice;expandedSeat=who;clock([s.left,s.remaining,auction?.time])
  face($('dice1'),lastDice[0]);face($('dice2'),lastDice[1]);inspect(me().position);render()
  if(phase==='over')results()
  else if(!paused&&auction)bidding()
  else if(!paused&&phase==='event'&&myTurn())eventView()
 }
 async function send(op,...args){
  if(closing||busy||sending||(op==='poll'&&reading))return
  if(op!=='poll'&&!['bid','passBid','pause','reset'].includes(op)&&!myTurn())return notice('Wait for your turn')
  const poll=op==='poll',base=revision
  if(poll)reading=true;else sending=true
  const controller=new AbortController(),deadline=setTimeout(()=>controller.abort(),10000)
  try{
   const sent=performance.now()
   const response=await fetch('/api/room',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...auth,op,args,version:base}),signal:controller.signal})
   const r=await response.json()
   if(!response.ok){
    failures++
    if([403,404].includes(response.status)){
     closing=true
     sessionStorage.removeItem('mso.online');sessionStorage.removeItem('mso.remote')
     show('Room unavailable','<p class="copy">Your seat is no longer active or the room expired.</p>'+opt('Back to modes','returnLobby()','main'))
     return
    }
    if(response.status===409){setTimeout(()=>send('poll'),50);notice('The room changed. Refreshing the turn\u2026');return}
    throw Error(r.error)
   }
   samples.push(Math.round(performance.now()-sent));if(samples.length>30)samples.shift();lastSync=Date.now()
   if(disconnected){disconnected=false;notice('Connected \xB7 game synced')}
   if(poll&&(sending||revision!==base))return
   await loadRoom(r)
   if((op==='manage'||op==='fundBuild')&&r.state?.action===op&&myTurn()&&revision===r.version)details(args[0])
   }catch(e){
   if(!closing&&(e.name==='TypeError'||e.name==='TimeoutError'||e.name==='AbortError')){failures++;disconnected=true;notice('Reconnecting\u2026 Checking the latest turn')}
   else notice(e.message||'Connection interrupted')}
  finally{clearTimeout(deadline);if(poll)reading=false;else sending=false}
 }
 roll=()=>{if(!panel.open&&phase==='roll'&&!paused)send('roll')}
 next=()=>send('next');buy=()=>send('buy');skipPurchase=()=>send('skip')
 pay=auto=>myTurn()&&!auto&&me().cash<rent(tiles[me().position])?viewPay():send('pay',!!auto)
 applyCard=()=>send('card');release=v=>send('release',v)
 transact=(type,amount)=>send('bank',type,amount);
 fundedBuild=(i,w,b)=>send('fundBuild',i,w,b)
 manage=(i,n)=>send('manage',i,n);pauseGame=()=>{if(seat===0)send('pause')}
 startAuction=()=>send('auction');bid=(i,n)=>send('bid',n)
 passAuction=()=>send('passBid')
 rematch=()=>send('reset')
 sendOffer=(i,n)=>send('offer',i,n,totals());resolveOffer=(n,a)=>send('resolve',n,a)
 loadRoom(remote)
 setInterval(()=>{if(!document.hidden)send('poll')},1250)
 for(const event of ['online','pageshow'])window.addEventListener(event,()=>send('poll'))
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)send('poll')})
}

// View-only controls. The board and tokens keep their original layout coordinates.
const boardView=(()=>{
 const board=$('board'), pane=$('mapWindow'), body=document.body
 const narrow=matchMedia('(max-width: 959px)')
 const landscape=matchMedia('(min-width: 550px) and (orientation: landscape)')
 const roomForSidebar=matchMedia('(min-aspect-ratio: 6/5)')
 const maxZoom=3
 let scale=1,x=0,y=0,drag=null,ignoreClick=false
 let pc=/[?&]view=pc(?:&|$)/.test(location.search||''),large=false,hidden=false

 function paint(){
  // Keep opposite edges reachable without letting the board drift off the table.
  const limit=(scale-1)*board.offsetWidth*0.52
  x=Math.max(-limit,Math.min(limit,x))
  y=Math.max(-limit,Math.min(limit,y))
  board.style.setProperty('--x',x+'px')
  board.style.setProperty('--y',y+'px')
  board.style.setProperty('--z',scale)
 }
 function zoomTo(value,px=0,py=0){
  const next=Math.min(maxZoom,Math.max(1,value))
  if(next===scale)return
  // Keep the point under the wheel stationary, even after a drag.
  const ratio=next/scale
  x=px-(px-x)*ratio
  y=py-(py-y)*ratio
  scale=next
  paint()
  body.classList.toggle('zoomed',scale>1)
  $('zoomReset').textContent=Math.round(scale*100)+'%'
  $('zoomOut').disabled=scale===1
  $('zoomIn').disabled=scale===maxZoom
  $('zoom').textContent=scale>1?'Fit':'Zoom'
  $('zoom').setAttribute('aria-pressed',String(scale>1))
 }
 function reset(){zoomTo(1)}
 function origin(){
  const rect=pane.getBoundingClientRect()
  return [rect.left+board.offsetLeft+board.offsetWidth/2,rect.top+board.offsetTop+board.offsetHeight/2]
 }
 function reveal(i){
  if(scale===1)return
  const rect=$('tile'+i).getBoundingClientRect(),[cx,cy]=origin()
  x+=cx-rect.left-rect.width/2
  y+=cy-rect.top-rect.height/2
  paint()
 }
 $('zoomIn').onclick=()=>zoomTo(scale+0.25)
 $('zoomOut').onclick=()=>zoomTo(scale-0.25)
 $('zoomReset').onclick=reset
 board.addEventListener('wheel',e=>{
  if(e.ctrlKey||e.metaKey||!e.deltaY)return
  e.preventDefault()
  const pixels=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?pane.clientHeight:1)
  const [cx,cy]=origin()
  zoomTo(scale*Math.exp(-Math.max(-240,Math.min(240,pixels))*0.002),e.clientX-cx,e.clientY-cy)
 },{passive:false})

 // Delay capture until actual movement so a click still reaches a tile or die.
 board.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return
  ignoreClick=false
  if(scale>1)drag={id:e.pointerId,left:e.clientX,top:e.clientY,x,y}
 })
 window.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return
  if(!(e.buttons&1)||scale===1)return endDrag(e)
  const dx=e.clientX-drag.left,dy=e.clientY-drag.top
  if(!ignoreClick){
   if(Math.hypot(dx,dy)<5)return
   board.setPointerCapture(e.pointerId)
   board.classList.add('dragging')
   ignoreClick=true
  }
  x=drag.x+dx
  y=drag.y+dy
  paint()
 })
 function endDrag(e){
  if(!drag||drag.id!==e.pointerId)return
  drag=null
  board.classList.remove('dragging')
 }
 for(const type of ['pointerup','pointercancel'])window.addEventListener(type,endDrag)
 // Touch browsers transfer implicit capture from the pressed child to the board.
 board.addEventListener('lostpointercapture',e=>{if(e.target===board)endDrag(e)})
 board.addEventListener('click',e=>{
  if(ignoreClick&&e.detail){
   e.preventDefault()
   e.stopPropagation()
   ignoreClick=false
  }
 },true)
 new ResizeObserver(()=>{if(scale>1)paint()}).observe(board)

 function layout(){
  const compact=narrow.matches&&!pc
  // On tall screens the sidebar limits the board's width, so reclaim it during enlargement.
  const split=large?roomForSidebar.matches:compact&&landscape.matches
  const hideSidebar=large?!split:hidden
  reset()
  body.classList.toggle('compact',compact)
  body.classList.toggle('pcView',pc)
  body.classList.toggle('large',large)
  body.classList.toggle('split',split)
  body.classList.toggle('focus',hideSidebar)
  $('pcView').textContent=pc?'Mobile view':'PC view'
  $('pcView').setAttribute('aria-pressed',String(pc))
  $('expandLabel').textContent=large?'Standard view':'Enlarge board'
  $('expand').title=$('expandLabel').textContent
  $('expand').setAttribute('aria-label',$('expand').title)
  $('expand').setAttribute('aria-pressed',String(large))
  $('sidebarLabel').textContent=hideSidebar?'Show sidebar':'Hide sidebar'
  $('sidebarToggle').title=$('sidebarLabel').textContent
  $('sidebarToggle').setAttribute('aria-label',$('sidebarToggle').title)
  $('sidebarToggle').setAttribute('aria-expanded',String(!hideSidebar))
 }
 function adapt(){large=false;hidden=false;layout()}
 narrow.addEventListener?.('change',adapt)
 landscape.addEventListener?.('change',()=>{if(narrow.matches)adapt()})
 roomForSidebar.addEventListener?.('change',()=>{if(large)layout()})
 layout()
 function key(e){
  if(e.key==='+'||e.key==='=')zoomTo(scale+0.25)
  else if(e.key==='-')zoomTo(scale-0.25)
  else if(e.key==='0')reset()
  else if(e.key==='Escape'){
   if(scale>1)reset()
   else if(large||hidden)adapt()
  }
 }
 return {reset,reveal,key,
  toggleZoom(){if(scale>1)reset();else{zoomTo(2);reveal(selected)}},
  togglePC(){pc=!pc;adapt()},
  toggleLarge(){large=!large;layout()},
  toggleSidebar(){hidden=!hidden;layout()}
 }
})()

function zoomBoard(){boardView.toggleZoom()}
function expandBoard(){boardView.toggleLarge()}
function togglePCView(){boardView.togglePC()}
function toggleSidebar(){boardView.toggleSidebar()}

try{
 const saved=Number(window.localStorage.getItem('mso.boardTheme'))
 if(Number.isInteger(saved)&&saved>=1&&saved<=styles.length)design=saved
}catch{} // Private browsing can disable storage.
function rematch(){if(sample)return location.reload();leavingMatch=true;sessionStorage.removeItem('mso.save');location.reload()}
if(sample)document.title='Practice board \xB7 India Edition';
if(styleMode!=null)document.querySelector('.headright .label').textContent=(mode.mode===2?'Custom \xB7 ':'')+(styleMode===0?'Party':'Strategy');
 if(remote){draw();setDesign(design);connectRoom()}else{
 if(sample){
  players.forEach(p=>p.position=11)
  for(const id of [11,12])tiles[id].ownerId=players[0].id
  if(['net','cash'].includes(scene)){
   players[0].cash=3000;players[1].cash=6000;players[2].cash=4000
   phase='over';round=5
  }
  selected=11
 }else restore()
 draw();setDesign(design);face($("dice1"),lastDice[0]);face($("dice2"),lastDice[1]);render();
if(pendingRoll){phase='roll';roll(true)}else if(!paused){if(auction)bidding();else if(phase==='event')eventView();else if(phase==='over')results()}
// Optional practice links use the same controls without loading a saved match.
if(scene==='shared'){
 const preview=(location.search||'').split('&')
 if(preview.includes('panel=build'))openBuildings()
 else if(preview.includes('panel=auction')){
  started=true;me().position=1;land();startAuction();bid(1,90)
 }
}
window.addEventListener('pagehide',()=>saveState());}
new ResizeObserver(place).observe($('board'));
window.addEventListener('keydown',e=>{
if($('panel').open||e.target.matches('input,select,textarea'))return;
if(/^[1-5]$/.test(e.key))chooseTheme(+e.key);
if(!e.ctrlKey&&!e.metaKey&&!e.altKey)boardView.key(e);
if(!e.repeat&&e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();roll()}
});
</script></body></html>
`, "/index.html": `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="/icon.svg" type="image/svg+xml"><title>Monopoly.so \u2014 India Edition</title><meta name="theme-color" content="#073D31"><link rel="preload" href="jakarta.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="lobby.css"></head><body style="background:#073D31"><div id="root"></div><script src="lobby.js"></script></body></html>
`, "/jakarta.woff2": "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", "/jakarta-license.txt": `Google Inc.

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
` };
var O = (u, f = 200) => Response.json(u, { status: f, headers: { "Cache-Control": "no-store" } });
var I = (u, f = "Invalid request") => {
  if (!u) throw Error(f);
};
var mt = ["#16b879", "#ffbc42", "#e94b45", "#3b82f6", "#8b5cf6", "#0f766e", "#f97316", "#105a43", "#ec4899", "#86bb18", "#0284c7", "#cb6b28"];
function qe(u) {
  const f = {};
  for (const s of ["tradeSystem", "propertyAuctions", "evenBuilding", "completeSetRequired", "mortgages", "doubleBaseRent", "collectRentWhileDetained", "extraTurnOnDoubles", "freeParkingJackpot"]) typeof u[s] == "boolean" && (f[s] = u[s]);
  for (const [s, C] of Object.entries({ winRule: ["net", "cash"], currency: ["INR", "USD"], turnTimer: [15, 30, 45, 60, "unlimited"], auctionTimer: [10, 15, 30, 45], durationType: ["timed", "fixed_rounds", "last_standing"], timedMinutes: [15, 30, 45, 60], fixedRounds: [5, 10, 20, 30, 50], buildingCostMultiplier: [0.5, 1, 1.5, 2], rentMultiplier: [0.5, 1, 1.5, 2] })) u[s] !== void 0 && (I(C.includes(u[s]), "Unsupported " + s), f[s] = u[s]);
  for (const s of ["startingCash", "passStartBonus"]) u[s] != null && (I(Number.isSafeInteger(u[s]) && u[s] >= (s === "startingCash" ? 1e3 : 200) && u[s] <= 1e7), f[s] = u[s]);
  const p = u.gameMode || {}, r = {};
  if (p.mode === 2) for (const [s, C] of Object.entries(p.edits || {})) {
    if (!/^[1-9][0-9]?$/.test(s) || +s >= 40) continue;
    const F = String(C.url || "");
    I(!F || /^https:\/\//i.test(F) && F.length <= 2048, "Use HTTPS images"), r[s] = { name: String(C.name || "").slice(0, 24), url: F };
  }
  return f.gameMode = { mode: [0, 1, 2].includes(p.mode) ? p.mode : 0, base: p.base === 1 ? 1 : 0, mult: p.mult === 2 ? 2 : 1, rate: [100, 200, 400].includes(p.rate) ? p.rate : 200, edits: r }, { currency: "INR", winRule: "net", ...f };
}
function he(u, f, p) {
  const r = String(u.name || "").replace(/[^\p{L}\p{M}\p{N} ._'-]/gu, "").trim().slice(0, 20);
  I(r && f.every((w) => w.name.toLowerCase() !== r.toLowerCase()), "Enter a unique player name");
  const s = ["auto", "car", "lorry", "scooter"].includes(u.vehicle) ? u.vehicle : "auto";
  let C = String(u.color || "").toLowerCase();
  const F = (w) => f.every((G) => G.color !== w);
  return p && (!F(C) || !C) && (C = mt.find(F)), I(/^#[0-9a-f]{6}$/.test(C) && F(C), "That colour is already taken"), { name: r, color: C, vehicle: s };
}
var He = 864e5;
function ht(u, f, p) {
  const r = u.state;
  if (!r || r.paused || r.phase === "over") return false;
  const s = Math.floor((f - r.stamp) / 1e3);
  return s <= 0 ? false : (r.stamp += s * 1e3, r.remaining != null && (r.remaining = Math.max(0, r.remaining - s)), r.auction ? r.auction.time = Math.max(0, r.auction.time - s) : r.left != null && (r.left = Math.max(0, r.left - s)), r.remaining === 0 || (r.auction ? r.auction.time === 0 : r.left === 0) ? (u.state = me(u.config, r, "timeout", r.who, [], f), true) : p && (r.auction ? r.players.some((C) => C.bot) : r.players[r.who].bot) ? (u.state = me(u.config, r, "cpu", r.who, [], f), u.state !== r) : false);
}
async function gt(u, f) {
  I(u.method === "POST" && u.headers.get("content-type")?.includes("application/json"));
  const p = await u.text();
  I(p.length <= 9e4);
  const { op: r, code: s, token: C, version: F, input: w = {}, args: G = [] } = JSON.parse(p), M = Date.now();
  if (r === "create") {
    const K = crypto.randomUUID(), q = { keys: [K], config: { id: crypto.randomUUID(), rules: qe(w.rules), players: [{ ...he(w, [], true), id: crypto.randomUUID(), ready: true }] }, state: null };
    await f.prepare("UPDATE rooms SET data='{}',expires=0 WHERE expires>0 AND expires<=?").bind(M).run();
    for (let y = 0; y < 16; y++) {
      const N = crypto.randomUUID().replaceAll("-", "").slice(0, 8).toUpperCase();
      if ((await f.prepare("INSERT INTO rooms(code,version,data,expires) VALUES(?,1,?,?) ON CONFLICT(code) DO NOTHING").bind(N, JSON.stringify(q), M + He).run()).meta.changes) return O({ code: N, token: K, version: 1, index: 0, config: q.config });
    }
    return O({ error: "Could not reserve a new room. Please try again." }, 503);
  }
  I(typeof s == "string" && /^[A-F0-9]{8}$/.test(s));
  for (let K = 0; K < 12; K++) {
    const q = await f.prepare("SELECT data,version FROM rooms WHERE code=? AND expires>?").bind(s, M).first();
    if (!q) return O({ error: "Room expired or code not found" }, 404);
    const y = JSON.parse(q.data), { config: N, keys: z } = y, E = N.players;
    let T = typeof C == "string" ? z.indexOf(C) : -1, X, h = ht(y, M, r === "poll" && T >= 0);
    if (r === "join") I(!y.state && E.length < 12, "Room already started or full"), E.push({ ...he(w, E, true), id: crypto.randomUUID(), ready: false }), T = z.push(X = crypto.randomUUID()) - 1, h = true;
    else {
      if (T < 0) return O({ error: "This seat is no longer active" }, 403);
      if (r !== "poll" && r !== "resume" && !h) {
        const H = r === "ready" && !y.state && T > 0 && typeof w.ready == "boolean" && w.currency === N.rules.currency && (w.winRule ?? "net") === (N.rules.winRule ?? "net") && w.game === N.id && w.color === E[T].color && w.vehicle === E[T].vehicle;
        if (F !== q.version && !H) return O({ error: "The room changed. Try again." }, 409);
        if (r === "addBot") {
          I(!y.state && T === 0, "Host only"), I(E.length < 12, "Room already full");
          let S = 1;
          for (; E.some((D) => D.name.toLowerCase() === "bot " + S); ) S++;
          const A = he({ name: "Bot " + S, vehicle: ["car", "lorry", "scooter", "auto"][(S - 1) % 4] }, E, true);
          E.push({ ...A, id: crypto.randomUUID(), bot: true, ready: true }), z.push(null);
        } else if (r === "remove" || r === "leave") {
          I(!y.state);
          const S = r === "leave" ? T : E.findIndex((A) => A.id === w.id);
          if (r === "remove" && I(T === 0 && S > 0, "Host only"), E.splice(S, 1), z.splice(S, 1), r === "leave" && (T = -1), S === 0) {
            const A = E.findIndex((D) => !D.bot);
            A < 0 ? (z.length = 0, E.length = 0) : (E.unshift(E.splice(A, 1)[0]), z.unshift(z.splice(A, 1)[0]), E[0].ready = true);
          }
        } else if (r === "rules" || r === "start" || r === "reset") I(T === 0, "Host only"), r === "reset" ? (I(y.state?.phase === "over"), y.state = null, N.id = crypto.randomUUID(), E.forEach((S, A) => S.ready = A === 0 || !!S.bot)) : (I(!y.state), r === "rules" ? (N.rules = qe({ ...N.rules, ...w }), N.id = crypto.randomUUID(), E.forEach((S, A) => S.ready = A === 0 || !!S.bot)) : (I(E.length >= 2 && E.every((S) => S.ready), "Wait for everyone to be ready"), y.state = me(N, null, "start", 0, [], M)));
        else if (r === "profile" || r === "ready") {
          I(!y.state);
          const S = E[T];
          r === "profile" ? Object.assign(S, he(w, E.filter((A) => A !== S), false), { ready: T === 0 }) : S.ready = typeof w.ready == "boolean" ? w.ready : !S.ready;
        } else I(y.state && Array.isArray(G) && !["start", "timeout", "cpu"].includes(r)), y.state = me(N, y.state, r, T, G, y.state.stamp), ["next", "release", "pause", "auction", "bid"].includes(r) && (y.state.stamp = M);
        h = true;
      }
    }
    if (h) {
      const H = await f.prepare("UPDATE rooms SET data=?,version=version+1,expires=? WHERE code=? AND version=?").bind(z.length ? JSON.stringify(y) : "{}", z.length ? M + He : 0, s, q.version).run();
      if (!H.meta.changes && (r === "poll" || r === "resume" || r === "join" || r === "ready" && typeof w.ready == "boolean")) continue;
      if (!H.meta.changes) return O({ error: "Room updated. Try again." }, 409);
    }
    const te = q.version + (h ? 1 : 0);
    return O(r === "poll" && te === F ? { version: te, clock: y.state && [y.state.left, y.state.remaining, y.state.auction?.time] } : { code: s, index: T, version: te, token: X, config: N, state: y.state });
  }
  return O({ error: "Busy room. Try again." }, 409);
}
var Pt = { async fetch(u, f) {
  const p = new URL(u.url), r = p.pathname === "/" ? "/index.html" : p.pathname;
  if (r === "/favicon.ico" || r === "/icon.svg") return new Response('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#073d31"/><rect x="10" y="10" width="44" height="44" rx="10" fill="#ffe1a1"/><path stroke="#073d31" stroke-linecap="round" stroke-width="8" d="M21 21h.1M43 43h.1M32 32h.1M21 43h.1M43 21h.1"/></svg>', { headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public,max-age=86400" } });
  if (r === "/api/room") try {
    return await gt(u, f.DB);
  } catch (C) {
    return /^([A-Z][a-z]+ (unavailable|only|room|expired|already|a |for |changed|colour|request|https|HTTPS)|Unsupported |Host only|Action unavailable)/.test(C.message) ? O({ error: C.message }, 400) : (console.error("Room error", C.message), O({ error: "Cannot process the room request" }, 400));
  }
  if (!Object.hasOwn(Se, r)) return new Response("Not found", { status: 404 });
  const s = r.split(".").pop();
  return new Response(s === "woff2" ? Uint8Array.from(atob(Se[r]), (C) => C.charCodeAt(0)) : Se[r], { headers: { "Content-Type": { js: "application/javascript", css: "text/css", html: "text/html; charset=utf-8", woff2: "font/woff2" }[s] || "text/plain", "Cache-Control": "no-cache", "Referrer-Policy": "no-referrer" } });
} };

// server/local.mjs
import { pathToFileURL } from "node:url";
function storage(path = ":memory:") {
  const db = new DatabaseSync(path);
  db.exec("CREATE TABLE IF NOT EXISTS applied(name TEXT PRIMARY KEY)");
  const migrations = typeof define_EMBEDDED_MIGRATIONS_default === "undefined" ? Object.fromEntries(readdirSync("drizzle").filter((n) => n.endsWith(".sql")).sort().map((n) => [n, readFileSync("drizzle/" + n, "utf8")])) : define_EMBEDDED_MIGRATIONS_default;
  for (const [name, sql] of Object.entries(migrations)) {
    if (db.prepare("SELECT name FROM applied WHERE name=?").get(name)) continue;
    db.exec("BEGIN");
    db.exec(sql);
    db.prepare("INSERT INTO applied VALUES (?)").run(name);
    db.exec("COMMIT");
  }
  return { prepare(sql) {
    const query = db.prepare(sql);
    return { bind(...params) {
      return { first: () => query.get(...params), run: () => ({ meta: query.run(...params) }) };
    } };
  } };
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const DB = storage(process.env.ROOM_DB || "rooms.sqlite");
  const port = Number(process.env.PORT || 8787);
  const handleRequest = async (req, res) => {
    try {
      if (req.url === "/healthz" && (req.method === "GET" || req.method === "HEAD")) {
        res.writeHead(200, { "Content-Type": "text/plain", "Cache-Control": "no-store" }).end("ok");
        return;
      }
      const body = [];
      let size = 0;
      for await (const chunk of req) {
        if ((size += chunk.length) > 3e5) {
          res.writeHead(413).end();
          return;
        }
        body.push(chunk);
      }
      const request = new Request("http://localhost" + req.url, { method: req.method, headers: req.headers, body: body.length ? Buffer.concat(body) : void 0 });
      const reply = await Pt.fetch(request, { DB });
      res.writeHead(reply.status, Object.fromEntries(reply.headers));
      res.end(Buffer.from(await reply.arrayBuffer()));
    } catch {
      res.writeHead(400).end();
    }
  };
  const host = process.env.HOST || (process.env.RENDER === "true" ? "0.0.0.0" : "127.0.0.1");
  const ports = process.argv.includes("--both-local-ports") ? [8787, 4173] : [port];
  for (const [i, number] of ports.entries()) {
    const address = i === 0 ? host : "127.0.0.1";
    const server = createServer(handleRequest);
    server.on("error", (error) => {
      if (error.code !== "EADDRINUSE" || process.env.RENDER === "true") throw error;
      console.warn("Port " + number + " is already in use. Its existing server was left running.");
    });
    server.listen(number, address, () => console.log("Open http://" + address + ":" + number + "/"));
  }
}
export {
  storage
};
