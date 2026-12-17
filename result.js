const params = new URLSearchParams(location.search);
const via = params.get('via');
const oldSample = params.get('sample');
const requested = params.get('world') || (Object.hasOwn(guide.categories,oldSample) ? guide.categories[oldSample] : null);
const id = via === 'support' ? 'sky' : requested;
const get = name => document.getElementById(name);
const sources = {
  model:'Selected from the model’s reading of your message. You can explore another world at any time.',
  support:'A gentle landscape to explore at your own pace.',
  phrase:'Selected by English phrase matching on your device.',
  default:'No phrase matched your message. Cloud Atlas is the starting landscape.'
};
function openScene(){
  get('support').hidden=true;
  get('gallery').hidden=false;
  const [name,description,visualDescription]=guide.worlds[id];
  document.title=name+' · Emotional Worlds';
  get('title').textContent=name;
  get('description').textContent=description;
  get('reason').textContent=Object.hasOwn(sources,via)?sources[via]:'';
  get('stage').setAttribute('aria-label',visualDescription);
  get('stage').dataset.world=id;
  get('sceneFeedback').href='feedback.html?'+new URLSearchParams({world:name});
  get('painting').src='art/'+(id==='sky'?'skyplate':id==='fair'?'festival':id)+'.webp';
  const immersive = Object.hasOwn(sources, via);
  if (immersive) {
    document.body.classList.add('immersive');
    const controls = get('sceneControls');
    controls.hidden = false;
    controls.append(get('playStatus'), get('motion'));
    get('motion').textContent = 'Turn music on';
  }
  const setMotion = startWorld(get('stage'),id);
  if (immersive) setMotion(true);
  connectPlayback(id, get('motion'), get('playStatus'), setMotion, immersive);
}
if(!Object.hasOwn(guide.worlds,id)){get('empty').hidden=false;}
else if(via==='support'){
  get('support').hidden=false;
  get('noticeText').textContent=guide.supportNotice;
  get('continue').onclick=openScene;
}else openScene();
