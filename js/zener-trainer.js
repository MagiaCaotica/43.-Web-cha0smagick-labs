// Zener Card ESP Trainer — extracted from tools/zener-esp-trainer.html (plan 1.1.1)
// Usage: <script type="module">
//          import { initZenerTrainer } from '../js/zener-trainer.js';
//          initZenerTrainer();
//        </script>

export function initZenerTrainer() {
// === ZENER ESP TRAINER LOGIC ===
const SYMBOLS = [
    {id:'circle', label:'Circle', css:'symbol-circle', svg:'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="21" fill="none" stroke="currentColor" stroke-width="5"/></svg>'},
    {id:'cross', label:'Cross', css:'symbol-plus', svg:'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 9v46M9 32h46" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>'},
    {id:'waves', label:'Waves', css:'symbol-waves', svg:'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M6 24c7-7 14-7 21 0s14 7 21 0M6 40c7-7 14-7 21 0s14 7 21 0" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/></svg>'},
    {id:'square', label:'Square', css:'symbol-square', svg:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="14" y="14" width="36" height="36" rx="3" fill="none" stroke="currentColor" stroke-width="5"/></svg>'},
    {id:'star', label:'Star', css:'symbol-star', svg:'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 8l7.4 15.3 16.8 2.4-12.1 11.9 2.8 16.8L32 46.4 17.1 54.4l2.8-16.8L7.8 25.7l16.8-2.4z" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/></svg>'}
];
const BACK = '<span class="card-back-mark" aria-hidden="true">✦</span>';

const TRIALS_PER_SESSION = 25;
let mode = 'precognition';
let trial = 0;
let hits = 0;
let history = [];
let targetSymbol = null;
let awaitingGuess = false;

// Load history from localStorage
function loadHistory() {
    const saved = localStorage.getItem('zener_history');
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            // Only completed sessions belong here. Older builds also pushed
            // per-trial records into this array, which broke the list and
            // the pooled statistics; drop anything without trials+hits+pval.
            history = Array.isArray(parsed) ? parsed.filter(h => h && typeof h.trials === 'number' && typeof h.hits === 'number' && typeof h.pval === 'number') : [];
        } catch(e) { history = []; }
    }
    renderHistory();
}

function saveHistory() {
    localStorage.setItem('zener_history', JSON.stringify(history.slice(-100)));
}

function renderHistory() {
    const list = document.getElementById('historyList');
    const pooledEl = document.getElementById('pooledStats');
    if (pooledEl) {
        const ps = pooledStats();
        if (ps.trials > 0) {
            pooledEl.innerHTML = `<div class="pooled-title">All saved sessions</div><div class="pooled-grid"><span><b>${ps.sessions}</b> sessions</span><span><b>${ps.trials}</b> trials</span><span><b>${ps.hits}</b> hits (${(ps.hits/ps.trials*100).toFixed(1)}%)</span><span>z = <b>${ps.z.toFixed(2)}</b></span><span>percentile <b>${(normalCdf(ps.z)*100).toFixed(1)}%</b></span><span>p = <b>${ps.p.toFixed(4)}</b></span><span>Cohen's h = <b>${ps.h.toFixed(2)}</b></span></div>`;
        } else {
            pooledEl.innerHTML = '';
        }
    }
    if (history.length === 0) {
        list.innerHTML = '<div style="text-align:center;color:#666;padding:1rem">No sessions yet</div>';
        return;
    }
    list.innerHTML = history.slice().reverse().map((h, i) => `
        <div class="history-item">
            <span>${h.timestamp} - ${h.mode} - ${h.trials} trials</span>
            <span class="${h.hits/h.trials > 0.2 ? 'correct' : 'wrong'}">${h.hits}/${h.trials} (${(h.hits/h.trials*100).toFixed(1)}%) p=${Number(h.pval || 0).toFixed(4)}</span>
        </div>
    `).join('');
}

function pickRandomSymbol() {
    return SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
}

function updateStats() {
    document.getElementById('statTrials').textContent = `${trial} / ${TRIALS_PER_SESSION}`;
    document.getElementById('statHits').textContent = hits;
    document.getElementById('statRate').textContent = trial > 0 ? `${(hits/trial*100).toFixed(1)}%` : '0%';
    document.getElementById('statPval').textContent = trial > 0 ? binomialPValue(hits, trial).toFixed(4) : '1.0000';
}

function binomialPValue(k, n) {
    // P(X >= k) where X ~ Binomial(n, 0.2)
    let p = 0;
    for (let i = k; i <= n; i++) {
        p += combination(n, i) * Math.pow(0.2, i) * Math.pow(0.8, n - i);
    }
    return Math.min(p, 1);
}

function combination(n, k) {
    if (k > n) return 0;
    if (k === 0 || k === n) return 1;
    k = Math.min(k, n - k);
    let result = 1;
    for (let i = 1; i <= k; i++) {
        result = result * (n - k + i) / i;
    }
    return result;
}

function getSignificance(pval) {
    if (pval < 0.001) return {label:'Highly Significant ***', color:'var(--green)'};
    if (pval < 0.01) return {label:'Significant **', color:'var(--green)'};
    if (pval < 0.05) return {label:'Significant *', color:'var(--green)'};
    return {label:'Not Significant', color:'var(--text)'};
}

// Ported from the Android app's PsiStats.kt (zenercards/engine/PsiStats.kt)
function zScore(hits, trials) {
    if (!trials) return 0;
    return (hits - trials * 0.2) / Math.sqrt(trials * 0.2 * 0.8);
}
function normalCdf(z) {
    var sign = z < 0 ? -1 : 1, x = Math.abs(z) / Math.sqrt(2);
    var t = 1 / (1 + 0.3275911 * x);
    var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return 0.5 * (1 + sign * y);
}
function cohensH(hits, trials) {
    if (!trials) return 0;
    var p = Math.min(Math.max(hits / trials, 0), 1);
    return 2 * (Math.asin(Math.sqrt(p)) - Math.asin(Math.sqrt(0.2)));
}
function pooledStats() {
    var totalTrials = 0, totalHits = 0;
    history.forEach(function (h) { totalTrials += (h.trials || 0); totalHits += (h.hits || 0); });
    return { sessions: history.length, trials: totalTrials, hits: totalHits,
        p: totalTrials ? binomialPValue(totalHits, totalTrials) : 1,
        z: totalTrials ? zScore(totalHits, totalTrials) : 0,
        h: totalTrials ? cohensH(totalHits, totalTrials) : 0 };
}

function setMode(newMode) {
    mode = newMode;
    document.querySelectorAll('.mode-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.mode === newMode);
    });
    resetSession();
}

function resetSession() {
    trial = 0;
    hits = 0;
    targetSymbol = null;
    awaitingGuess = false;
    updateStats();
    document.getElementById('cardDisplay').classList.remove('flash','reveal');
    document.getElementById('cardSymbol').innerHTML = BACK;
    document.getElementById('cardDisplay').className = 'zener-card';
    document.querySelectorAll('.btn-primary').forEach(b => b.disabled = false);
    document.getElementById('nextTrial').disabled = true;
    document.getElementById('resultsPanel').classList.remove('visible');
}

function startTrial() {
    if (trial >= TRIALS_PER_SESSION) return;
    targetSymbol = pickRandomSymbol();
    awaitingGuess = true;
    
    const card = document.getElementById('cardDisplay');
    const symbolEl = document.getElementById('cardSymbol');
    
    if (mode === 'precognition') {
        // Show back of card
        symbolEl.innerHTML = BACK;
        symbolEl.className = 'symbol';
        card.className = 'zener-card';
    } else {
        // Clairvoyance: show target immediately
        symbolEl.innerHTML = targetSymbol.svg;
        symbolEl.className = `symbol ${targetSymbol.css}`;
        card.className = 'zener-card';
    }
    
    document.querySelectorAll('.btn-primary').forEach(b => b.disabled = false);
    document.getElementById('nextTrial').disabled = true;
}

function makeGuess(guessId) {
    if (!awaitingGuess || trial >= TRIALS_PER_SESSION) return;
    awaitingGuess = false;
    
    const guess = SYMBOLS.find(s => s.id === guessId);
    const correct = guess.id === targetSymbol.id;
    
    // Reveal card
    const symbolEl = document.getElementById('cardSymbol');
    const card = document.getElementById('cardDisplay');
    symbolEl.innerHTML = targetSymbol.svg;
    symbolEl.className = `symbol ${targetSymbol.css}`;
    card.classList.add('reveal');
    
    if (correct) {
        hits++;
        card.classList.add('flash');
    } else {
        card.classList.add('flash');
        // Could add a 'wrong' flash class
    }
    
    trial++;
    updateStats();
    
    // Per-trial detail stays in this run only; completed sessions are saved in showResults().
    document.getElementById('nextTrial').disabled = false;
    document.querySelectorAll('.btn-primary').forEach(b => b.disabled = true);
    
    if (trial >= TRIALS_PER_SESSION) {
        setTimeout(showResults, 1000);
    }
}

function showResults() {
    const pval = binomialPValue(hits, TRIALS_PER_SESSION);
    const sig = getSignificance(pval);
    const z = zScore(hits, TRIALS_PER_SESSION);
    const pct = normalCdf(z) * 100;
    const h = cohensH(hits, TRIALS_PER_SESSION);
    
    document.getElementById('resTrials').textContent = TRIALS_PER_SESSION;
    document.getElementById('resHits').textContent = hits;
    document.getElementById('resRate').textContent = `${(hits/TRIALS_PER_SESSION*100).toFixed(1)}%`;
    document.getElementById('resPval').textContent = pval.toFixed(4);
    document.getElementById('resSig').textContent = sig.label;
    document.getElementById('resSig').style.color = sig.color;
    if (document.getElementById('resZ')) document.getElementById('resZ').textContent = (z >= 0 ? '+' : '') + z.toFixed(2);
    if (document.getElementById('resPct')) document.getElementById('resPct').textContent = pct.toFixed(1) + '%';
    if (document.getElementById('resH')) document.getElementById('resH').textContent = h.toFixed(2);
    
    // Save session to history
    const session = {
        timestamp: new Date().toLocaleString(),
        mode: mode,
        trials: TRIALS_PER_SESSION,
        hits: hits,
        pval: pval
    };
    history.unshift(session);
    if (history.length > 50) history = history.slice(0, 50);
    saveHistory();
    renderHistory();
    
    document.getElementById('resultsPanel').classList.add('visible');
    document.getElementById('resultsPanel').scrollIntoView({behavior:'smooth'});
}

function newSession() {
    resetSession();
    startTrial();
}

// Event listeners
// Replace emoji labels with clean inline SVG marks (same symbols as the card)
document.querySelectorAll('.btn-primary[data-guess]').forEach(b => {
    const sym = SYMBOLS.find(s => s.id === b.dataset.guess);
    if (sym) b.innerHTML = sym.svg + '<span>' + sym.label + '</span>';
});
document.querySelectorAll('.mode-btn').forEach(b => {
    b.onclick = () => setMode(b.dataset.mode);
});

document.querySelectorAll('.btn-primary').forEach(b => {
    b.onclick = () => makeGuess(b.dataset.guess);
});

document.getElementById('nextTrial').onclick = startTrial;
document.getElementById('resetSession').onclick = resetSession;
document.getElementById('newSession').onclick = newSession;

// Initialize
loadHistory();
resetSession();
startTrial();
}
