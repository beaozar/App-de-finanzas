// Milo: grande, gordito, ojos verdes, sin collar, más blanco que naranja.
// Dorito: pequeño, delgado, ojos amarillos, collar rojo.
const INK='#33232a',OR='#f7913d',OS='#e2752a';
let cid=0;
const CATS={
 milo:{eye:'#5fc873',
  head:'M-47 4C-51-12-48-32-43-53-34-51-23-44-16-37-6-40 6-40 16-37 23-44 34-51 43-53 48-32 51-12 47 4 55 26 34 41 0 41-34 41-55 26-47 4Z',
  spots:'M8-62C10-40 10-24 24-14 36-6 48-10 60-14V-62ZM-60-62H-28C-22-46-22-34-34-24-42-18-52-20-60-20Z',
  ears:'M-39-45C-40-38-41-33-41-28-36-34-30-37-26-38-30-42-35-44-39-45ZM39-45C40-38 41-33 41-28 36-34 30-37 26-38 30-42 35-44 39-45Z',ex:20,sx:1},
 dorito:{eye:'#ffc928',
  head:'M-39 2C-43-14-43-36-40-60-30-57-20-47-14-39-5-41 5-41 14-39 20-47 30-57 40-60 43-36 43-14 39 2 44 22 28 36 0 36-28 36-44 22-39 2Z',
  spots:'M-60-70H-5C-4-46-6-30-14-16-22-4-34-2-60-6ZM60-70H5C4-46 8-34 16-24 26-12 36-12 60-16Z',
  ears:'M-36-51C-37-42-38-35-37-29-32-35-27-39-23-41-27-46-32-49-36-51ZM36-51C37-42 38-35 37-29 32-35 27-39 23-41 27-46 32-49 36-51Z',ex:16.5,sx:.88}
};
function face(w,mood){const c=CATS[w],x=c.ex,id='h'+(++cid);
 const eye=s=>mood==='zzz'?`<path d="M${s*x-8} 2q8 8 16 0" fill="none"/>`:
  mood==='feliz'?`<path d="M${s*x-8} 4q8-10 16 0" fill="none"/>`:
  `<g class="eye"><ellipse cx="${s*x}" cy="1" rx="8.6" ry="9.6" fill="${c.eye}" stroke-width="3"/><ellipse cx="${s*x}" cy="1" rx="3.4" ry="6.6" fill="${INK}" stroke="none"/><circle cx="${s*x+2.6}" cy="-2.6" r="2.3" fill="#fff" stroke="none"/></g>`;
 return `<clipPath id="${id}"><path d="${c.head}"/></clipPath><path d="${c.head}" fill="#fffdfb" stroke="none"/><g clip-path="url(#${id})" stroke="none"><path d="${c.spots}" fill="${OR}"/><path d="${c.ears}" fill="#ffc2cd"/></g>
 <path d="${c.head}" fill="none"/>${eye(-1)}${eye(1)}
 <g stroke="none" fill="#ff9fb4" opacity=".75"><ellipse cx="${-33*c.sx}" cy="16" rx="6.5" ry="4"/><ellipse cx="${33*c.sx}" cy="16" rx="6.5" ry="4"/></g>
 <path d="M-4.5 11.5h9L0 16.5Z" fill="#ff7f9c" stroke-width="2"/><path d="M0 17q-1 7-8 5M0 17q1 7 8 5" fill="none" stroke-width="2.8"/>
 <path d="M${-40*c.sx} 8l-22-5M${-40*c.sx} 15l-23 3M${40*c.sx} 8l22-5M${40*c.sx} 15l23 3" fill="none" stroke-width="2.2"/>`}
const tail=d=>`<g class="tail" fill="none"><path d="${d}" stroke="${INK}" stroke-width="23"/><path d="${d}" stroke="${OR}" stroke-width="15"/><path d="${d}" stroke="${INK}" stroke-width="15" stroke-linecap="butt" stroke-dasharray="7 11" stroke-dashoffset="-22"/></g>`;
const collar=(w,y)=>`<path d="M${-w} ${y}Q0 ${y+17} ${w} ${y}" stroke="${INK}" stroke-width="13" fill="none"/><path d="M${-w} ${y}Q0 ${y+17} ${w} ${y}" stroke="#ec2f3f" stroke-width="7.5" fill="none"/><circle cx="0" cy="${y+15}" r="6.5" fill="#ffd34d" stroke-width="3"/><path d="M0 ${y+15}v4" stroke-width="2.4"/>`;
const svg=(vb,s,cls,label)=>`<svg class="${cls||''}" viewBox="${vb}" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" ${label?`role="img" aria-label="${label}"`:'aria-hidden="true"'}>${s}</svg>`;
function cat(w,pose,cls,mood){const id='b'+(++cid),M=w==='milo',nm=M?'Milo':'Dorito';
 if(pose==='head')return svg(M?'-66 -62 132 112':'-60 -68 120 112',face(w,mood),cls);
 if(pose==='sit'){
  const b=M?'M-32 24C-64 46-82 92-74 124-70 142-44 143 0 143 44 143 70 142 74 124 82 92 64 46 32 24Z':'M-22 24C-32 48-42 86-39 112-37 128-22 129 0 129 22 129 37 128 39 112 42 86 32 48 22 24Z';
  const sp=M?'M44 46C30 60 40 84 62 88L96 80 80 30ZM-90 104C-66 96-50 108-54 124-58 136-70 140-90 140Z':'M-50 50C-26 46-16 62-22 78-28 92-40 92-60 90ZM50 66C28 66 18 84 24 100 30 114 44 116 60 112Z';
  const y=M?143:129,p=M?17:11,rx=M?16:11;
  return svg(M?'-88 -60 200 212':'-64 -66 146 204',`${tail(M?'M64 128C96 136 104 110 92 92':'M32 118C58 122 66 98 56 74')}
  <clipPath id="${id}"><path d="${b}"/></clipPath><path d="${b}" fill="#fffdfb" stroke="none"/><g clip-path="url(#${id})" stroke="none"><path d="${sp}" fill="${OR}"/></g><path d="${b}" fill="none"/>
  ${M?'<path d="M-33 92C-37 108-35 122-33 130M33 92C37 108 35 122 33 130" fill="none" stroke-width="3"/><path d="M-12 74q12 7 24 0" fill="none" stroke-width="2.6"/>':'<path d="M-22 88C-24 102-23 112-22 118M22 88C24 102 23 112 22 118M0 96v18" fill="none" stroke-width="3"/>'}
  <ellipse cx="${-p}" cy="${y-5}" rx="${rx}" ry="9" fill="#fffdfb"/><ellipse cx="${p}" cy="${y-5}" rx="${rx}" ry="9" fill="#fffdfb"/>
  <path d="M${-p-4} ${y-3}v4M${-p+4} ${y-3}v4M${p-4} ${y-3}v4M${p+4} ${y-3}v4" stroke-width="2.4"/>
  ${M?'':collar(23,33)}${face(w,mood)}`,cls,nm)}
 if(pose==='peek'){const x=M?46:36;return svg(M?'-72 -62 144 104':'-66 -70 132 108',`${M?'':collar(24,31)}${face(w,mood)}<g fill="#fffdfb"><path d="M${-x-13} 44v-14q0-10 13-10t13 10v14"/><path d="M${x-13} 44v-14q0-10 13-10t13 10v14"/></g><path d="M${-x-4} 32v8M${-x+4} 32v8M${x-4} 32v8M${x+4} 32v8" stroke-width="2.4"/>`,cls,nm)}
 if(pose==='sleep'){const b=M?'M-60 44C-70 4-30-34 26-32 84-30 108 6 100 44Z':'M-52 44C-58 14-26-14 20-14 66-12 86 16 80 44Z',sp=M?'M10-50C10-14 34-6 52-14 62-24 60-40 50-50ZM110 4C84 0 74 20 84 50H120Z':'M0-40C-2 0 22 12 44 4 58-6 50-30 40-40ZM90 14C68 10 58 28 66 50H100Z';
  return svg(M?'-112 -52 232 106':'-98 -42 196 96',`<clipPath id="${id}"><path d="${b}"/></clipPath><path d="${b}" fill="#fffdfb" stroke="none"/><path clip-path="url(#${id})" d="${sp}" fill="${OR}" stroke="none"/><path d="${b}" fill="none"/>${tail(M?'M94 40C60 48 20 46-14 42':'M74 40C48 46 20 46-6 42')}
  <g transform="translate(${M?-52:-46} ${M?10:14}) scale(${M?.86:.78})">${M?'':collar(23,31)}${face(w,'zzz')}</g>`,cls,nm+' durmiendo')}
}
const paw=cls=>`<svg class="${cls||''}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><ellipse cx="5" cy="11" rx="2.2" ry="2.9"/><ellipse cx="9.4" cy="6.2" rx="2.3" ry="3.1"/><ellipse cx="14.6" cy="6.2" rx="2.3" ry="3.1"/><ellipse cx="19" cy="11" rx="2.2" ry="2.9"/><path d="M12 11.2c3 0 5.900 3.300 5.900 6.200 0 2.200-1.600 3.200-3.300 3.200-1 0-1.700-.5-2.600-.5s-1.600.5-2.600.5c-1.700 0-3.300-1-3.300-3.200 0-2.900 2.900-6.200 5.900-6.200Z"/></svg>`;
