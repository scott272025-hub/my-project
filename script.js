(() => {
const outputEl = document.getElementById('output');
const historyEl = document.getElementById('history');
const keys = document.querySelector('.keys');


let expr = '';


function updateDisplay(){
outputEl.textContent = expr === '' ? '0' : expr;
}


function appendValue(v){
if(v === '.' && expr.slice(-1) === '.') return;
expr += v;
updateDisplay();
}


function clearAll(){ expr = ''; historyEl.textContent = ''; updateDisplay(); }


function backspace(){ expr = expr.slice(0,-1); updateDisplay(); }


function safeEvaluate(s){
if(!/^[0-9.+\-*/()%\s]+$/.test(s)) return 'ERR';
try{
const res = Function(`return (${s})`)();
if(res === Infinity || res === -Infinity || Number.isNaN(res)) return 'ERR';
return String(res);
}catch(e){
return 'ERR';
}
}


function equals(){
if(!expr) return;
const result = safeEvaluate(expr);
historyEl.textContent = expr + ' =';
expr = result === 'ERR' ? '' : result;
updateDisplay();
}


keys.addEventListener('click', (ev) => {
const btn = ev.target.closest('button');
if(!btn) return;
const val = btn.dataset.value;
const action = btn.dataset.action;
if(val) appendValue(val);
else if(action === 'clear') clearAll();
else if(action === 'back') backspace();
else if(action === 'equals') equals();
});


window.addEventListener('keydown', (e) => {
if(e.key === 'Enter') { e.preventDefault(); equals(); }
else if(e.key === 'Backspace') backspace();
else if(e.key === 'Escape') clearAll();
else if(/[0-9.+\-*/()]/.test(e.key)) { appendValue(e.key); }
});


updateDisplay();
})();