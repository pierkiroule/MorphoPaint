export function readPreferences(){try{const p=JSON.parse(localStorage.getItem('mp-creative-preferences')||'{}');return p&&typeof p==='object'&&!Array.isArray(p)?p:{}}catch{return{}}}
export function like(p,style){return{...p,[style]:Math.min(20,(Number(p[style])||0)+1)}}
export function preferred(p,styles,seed){const keys=styles.map(x=>x[0]),weights=keys.map(k=>1+Math.min(20,Math.max(0,Number(p[k])||0))*.45),total=weights.reduce((a,b)=>a+b,0);let x=((Math.sin(seed*127.1+11)*43758.5453)%1+1)%1*total;for(let i=0;i<keys.length;i++){x-=weights[i];if(x<0)return keys[i]}return keys[0]}
export function savePreferences(p){try{localStorage.setItem('mp-creative-preferences',JSON.stringify(p))}catch{}}
