const entry = document.querySelector('#entry');
const message = document.querySelector('#message');
const send = entry.querySelector('[type=submit]');
const statusText = entry.querySelector('.status');
const examples = document.querySelector('#examples');
const testToggle = document.querySelector('#testToggle');
const example = document.querySelector('#example');
const localMode = location.protocol === 'file:' || location.hostname.endsWith('.github.io');
let offline = localMode;

function toggleExamples(open) {
  examples.hidden = !open;
  testToggle.setAttribute('aria-expanded', String(open));
  testToggle.textContent = open ? 'Close examples' : 'Test phrases';
  offline = open || localMode;
  showMode();
}
testToggle.onclick = () => {
  toggleExamples(examples.hidden);
  if (!examples.hidden) example.focus();
};
example.addEventListener('change', event => {
  if (event.target.value) {
    message.value = event.target.value;
    message.focus();
  }
});
function showMode() {
  document.querySelector('#mode').textContent = offline
    ? 'Offline edition · Matches English phrases on this device.'
    : 'Model edition · Your message is sent to the project server for analysis.';
}
function enterWorld(world, via) {
  location.href = 'results.html?'+new URLSearchParams({world,via});
}
function offlineMatch(text) {
  const normalized = text.toLowerCase().replaceAll('’',"'");
  if (guide.supportPatterns.some(pattern => new RegExp(pattern).test(normalized))) return {world:'sky',via:'support'};
  const clauses = normalized.split(/[.,;!?]|\bbut\b/).reverse();
  const negation = /\b(?:not|never|no longer|isn't|wasn't|don't)(?:\s+[\w']+){0,2}\s*$/;
  for (const rule of guide.worldRules) {
    const matches = rule.all.every(pattern => clauses.some(clause =>
      Array.from(clause.matchAll(new RegExp('\\b(?:' + pattern + ')\\b', 'g')))
        .some(match => !negation.test(clause.slice(0, match.index)))
    ));
    if (matches) return {world:rule.world, via:'phrase'};
  }
  for (const clause of clauses) {
    for (const [label,pattern] of [...guide.refinements,...guide.previewRules]) {
      for(const match of clause.matchAll(new RegExp('\\b(?:'+pattern+')\\b','g'))) {
        if(!negation.test(clause.slice(0,match.index)))return {world:guide.categories[label],via:'phrase'};
      }
    }
  }
  return {world:'sky',via:'default'};
}
toggleExamples(new URLSearchParams(location.search).get('mode') === 'test');

entry.addEventListener('submit',async event => {
  event.preventDefault();
  const text=message.value.trim();
  if(send.disabled)return;
  if(!text){statusText.textContent='Write a few words first.';message.focus();return;}
  if(offline){const match=offlineMatch(text);enterWorld(match.world,match.via);return;}
  send.disabled=true;
  statusText.textContent='Reading your message… The first model load can take a moment.';
  try{
    const response=await fetch('/process-message',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text}),signal:AbortSignal.timeout(120000)});
    if(!response.ok)throw new Error();
    const data=await response.json();
    if(!Object.hasOwn(guide.worlds,data.world))throw new Error();
    enterWorld(data.world,data.self_harm?'support':'model');
  }catch{
    const match = offlineMatch(text);
    enterWorld(match.world, match.via);
  }finally{send.disabled=false;}
});
message.addEventListener('keydown',event=>{
  if(event.key==='Enter'&&!event.shiftKey&&!event.isComposing){event.preventDefault();entry.requestSubmit();}
});
