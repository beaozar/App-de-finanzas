// Carga los módulos puros en un solo ámbito para probarlos con Node
const fs=require('fs'),path=require('path'),vm=require('vm');
module.exports=(archivos,hoy)=>{let c=archivos.map(f=>fs.readFileSync(path.join(__dirname,'../src',f),'utf8')).join('\n');const n=[...c.matchAll(/^(?:const|let|function|async function)\s+([\w$]+)/gm)].map(m=>m[1]);
 for(const m of c.matchAll(/^const .*$/gm))for(const x of m[0].matchAll(/,([\w$]+)=(?:\(|[\w$]+=>|\[)/g))if(new RegExp('^const [\\s\\S]*?[,\\s]'+x[1].replace('$','\\$')+'=').test(m[0]))n.push(x[1]);
 const ctx={console,window:{},TextDecoder,Intl};vm.createContext(ctx);if(hoy)c=c.replace("today=()=>ymd(new Date())","today=()=>'"+hoy+"'");
 vm.runInContext(c+'\n;globalThis.__x={};for(const k of '+JSON.stringify([...new Set(n)])+')try{__x[k]=eval(k)}catch{}',ctx);return ctx.__x};
