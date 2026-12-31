/* ---------- sonidos: maullidos sintetizados, sin archivos ---------- */
let AC=null,son=LS.get('son')!=='0';
function ac(){if(!son)return null;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state!=='running')AC.resume();return AC}catch{return null}}
// Un "mi-a-u": una nota que sube y baja, pasada por dos resonancias que se mueven como una boca que se abre y se cierra
function maullido(c,out,t,{f=600,d=.5,v=.5,fin=.72,ini=.82}={}){f*=.96+Math.random()*.08;const g=c.createGain(),o=c.createOscillator(),o2=c.createOscillator(),lfo=c.createOscillator(),lg=c.createGain(),mix=c.createGain();
 o.type='sawtooth';o2.type='triangle';for(const x of[o,o2]){x.frequency.setValueAtTime(f*ini,t);x.frequency.exponentialRampToValueAtTime(f*1.22,t+d*.28);x.frequency.exponentialRampToValueAtTime(f*1.08,t+d*.6);x.frequency.exponentialRampToValueAtTime(f*fin,t+d)}
 lfo.frequency.value=7;lg.gain.value=f*.018;lfo.connect(lg);lg.connect(o.frequency);lg.connect(o2.frequency);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+d*.16);g.gain.setValueAtTime(v,t+d*.45);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 for(const[a,b,z,q,w]of[[650,1250,560,3.5,.8],[2300,1900,1100,5,.42]]){const b1=c.createBiquadFilter();b1.type='bandpass';b1.Q.value=q;b1.frequency.setValueAtTime(a,t);b1.frequency.linearRampToValueAtTime(b,t+d*.4);b1.frequency.linearRampToValueAtTime(z,t+d);const w1=c.createGain();w1.gain.value=w;o.connect(b1);b1.connect(w1);w1.connect(mix)}
 const s=c.createGain();s.gain.value=.3;o2.connect(s);s.connect(mix);mix.connect(g);g.connect(out);for(const x of[o,o2,lfo]){x.start(t);x.stop(t+d+.05)}}
function nota(c,out,t,f,d,v,f2,tipo='sine'){const o=c.createOscillator(),g=c.createGain();o.type=tipo;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.02)}
function ronroneo(c,out,t,d=1){const n=c.createBufferSource(),b=c.createBuffer(1,Math.ceil(c.sampleRate*d),c.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++){const s=i/c.sampleRate;x[i]=(Math.random()*2-1)*Math.pow(.5+.5*Math.sin(2*Math.PI*25*s),3)}n.buffer=b;const l=c.createBiquadFilter();l.type='lowpass';l.frequency.value=420;const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.55,t+d*.2);g.gain.linearRampToValueAtTime(.0001,t+d);n.connect(l);l.connect(g);g.connect(out);n.start(t)}
const MILO={f:470,d:.62,v:.5},DORI={f:760,d:.4,v:.42};
const SON={
 milo:(c,o,t)=>maullido(c,o,t,MILO),dorito:(c,o,t)=>maullido(c,o,t,DORI),
 gasto:(c,o,t)=>maullido(c,o,t,Math.random()<.5?{...MILO,d:.5}:DORI),
 ingreso:(c,o,t)=>{nota(c,o,t,988,.12,.2,0,'triangle');nota(c,o,t+.09,1319,.4,.2,0,'triangle');maullido(c,o,t+.24,{...DORI,fin:1.1,ini:.75,d:.34})},
 pago:(c,o,t)=>{nota(c,o,t,784,.14,.16,0,'triangle');nota(c,o,t+.1,1175,.3,.16,0,'triangle');ronroneo(c,o,t+.12,1.1)},
 meta:(c,o,t)=>{[784,988,1175,1568].forEach((f,i)=>nota(c,o,t+i*.1,f,.35,.16,0,'triangle'));maullido(c,o,t+.45,MILO);maullido(c,o,t+.7,DORI)},
 guardar:(c,o,t)=>maullido(c,o,t,{...DORI,d:.24,v:.32,fin:1.05}),
 error:(c,o,t)=>maullido(c,o,t,{f:360,d:.42,v:.4,ini:1.15,fin:.62}),
 borrar:(c,o,t)=>nota(c,o,t,520,.16,.2,240),toque:(c,o,t)=>nota(c,o,t,620,.06,.09,900),
 tecla:(c,o,t,n=0)=>nota(c,o,t,620*Math.pow(1.122,n),.09,.12,0,'triangle'),
 entrar:(c,o,t)=>{maullido(c,o,t,MILO);maullido(c,o,t+.42,DORI)}
};
function suena(k,n){const c=ac();if(!c)return;try{const g=c.createGain();g.gain.value=1.8;g.connect(c.destination);SON[k](c,g,c.currentTime+.02,n)}catch{}}
