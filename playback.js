// Local script assets allow the standalone file:// edition to load the same lossless recordings.
function loadRecording(world) {
  return new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.src='music/'+world+'.js';
    script.onload=()=>{
      try {
        const bytes=Uint8Array.from(atob(window.sceneRecording),char=>char.charCodeAt(0));
        resolve(bytes.buffer);
      } catch(error){ reject(error); }
      finally{ delete window.sceneRecording; script.remove(); }
    };
    script.onerror=()=>{script.remove(); reject(new Error('Recording unavailable'));};
    document.head.append(script);
  });
}

function connectPlayback(world,button,status,setMotion) {
  let context,source,buffer,offset=0,startedAt=0;
  let generation=0,playing=false,started=false;
  function pause(){
    generation++;
    if(source){
      offset=(context.currentTime-startedAt+offset)%buffer.duration;
      source.stop();source.disconnect();source=null;
    }
    playing=false;setMotion(false);button.disabled=false;
    button.textContent=started?'Resume':'Play scene with music';
  }
  button.onclick=async()=>{
    if(playing){pause();return;}
    const turn=++generation;
    button.disabled=true;status.textContent='';
    try{
      context ||= new AudioContext();
      await context.resume();
      if(turn!==generation)return;
      if(!buffer){
        status.textContent='Loading music…';
        buffer=await context.decodeAudioData(await loadRecording(world));
      }
      if(turn!==generation)return;
      source=context.createBufferSource();
      source.buffer=buffer;source.loop=true;
      const volume=context.createGain();volume.gain.value=.60;
      source.connect(volume);volume.connect(context.destination);
      const activeSource=source;
      activeSource.onended=()=>volume.disconnect();
      startedAt=context.currentTime;
      source.start(0,offset);
      started=playing=true;setMotion(true);
      button.textContent='Pause';status.textContent='';
    }catch(error){
      if(turn===generation){pause();status.textContent='Music could not start. Press play to try again.';}
    }finally{if(turn===generation)button.disabled=false;}
  };
  function hide(){if(document.hidden){pause();status.textContent='';}}
  document.addEventListener('visibilitychange',hide);
  window.addEventListener('pagehide',pause);
}
