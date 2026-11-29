// A coherent automatic current field derived from the painted material, not from UI effects.
// Cached by frame revision; no per-stroke canvas or per-frame pigment reconstruction.
export const MATERIALS=[['water','Aquarelle'],['ink','Encre'],['pastel','Pastel'],['wash','Lavis']];
export const PROFILES={ink:{strength:.42,speed:.65,spread:1.7},water:{strength:.65,speed:.48,spread:2.7},pastel:{strength:.30,speed:.85,spread:1.8},wash:{strength:.78,speed:.32,spread:3.5}};
const cache=new WeakMap();
export function materialProfile(media){return PROFILES[media]||PROFILES.water}
export function livingField(frame){const old=cache.get(frame);if(old?.revision===frame.revision&&old.motion===frame.motion)return old.value;const value={...frame.motion,flows:frame.motion?.flows||[],living:[]};if(frame.composition?.inkVisible!==false){const strokes=(frame.strokes||[]).filter(s=>s.brush?.media!=='erase'&&s.points?.length);for(const s of strokes){const p=materialProfile(s.brush.media),radius=Math.max(.025,Math.min(.20,(s.brush.size||17)*p.spread/864)),stride=Math.max(1,Math.ceil(s.points.length/18));const pts=s.points.filter((_,i)=>i%stride===0||i===s.points.length-1);value.living.push({points:pts,radius,strength:p.strength,speed:p.speed,media:s.brush.media,opacity:s.brush.opacity??1})}if(frame.gestureBase&&!strokes.length)value.ambient=true;else if(frame.gestureBase&&strokes.length)value.ambient=true;}
// Only pigment occupancy, including erasure, drives the automatic field.
value.ink=frame.composition?.inkVisible!==false?frame.composition?.ink:null;
value.inkOpacity=frame.composition?.inkOpacity??1;
cache.set(frame,{revision:frame.revision,motion:frame.motion,value});return value}
export function pigmentGrid(m,w,h){if(!m?.ink)return null;const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(m.ink,0,0,w,h);const rgba=g.getImageData(0,0,w,h).data;const out=new Float32Array(w*h);for(let i=0;i<out.length;i++){let a=0;const x=i%w,y=Math.floor(i/w);for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const xx=x+dx,yy=y+dy;if(xx>=0&&xx<w&&yy>=0&&yy<h)a=Math.max(a,rgba[(yy*w+xx)*4+3]/255*(1-Math.hypot(dx,dy)/4))}out[i]=Math.min(1,a*3)*(m.inkOpacity??1)}return out}
export function ambientVector(x,y,media='water'){const p=materialProfile(media),a=Math.sin(x*8+y*5)*1.3+Math.cos(y*9-x*3)*.8;return [Math.cos(a)*p.strength*p.speed*.045,Math.sin(a)*p.strength*p.speed*.045]}
