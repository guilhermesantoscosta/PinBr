let AC;
function beep(f,d=.07){
  try{
    AC=AC||new(window.AudioContext||window.webkitAudioContext)();
    const o=AC.createOscillator(),g=AC.createGain();
    o.type='triangle';o.frequency.value=f;g.gain.value=.05;
    o.connect(g);g.connect(AC.destination);o.start();
    g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);
    o.stop(AC.currentTime+d);
  }catch(e){}
}