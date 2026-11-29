// Non-destructive raster ingredients. The existing frame.img is a derived, opaque cache.
export function transparent(w=864,h=1080){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
export function copyCanvas(c){const n=transparent(c.width,c.height);n.getContext('2d').drawImage(c,0,0);return n}
export function createComposition(base=null){return{ink:base?copyCanvas(base):transparent(),images:[],inkVisible:true,inkOpacity:1}}
export function compositionFor(f){if(!f.composition)f.composition=createComposition(f.img);return f.composition}
export function cloneComposition(c){return c?{...c,ink:copyCanvas(c.ink),images:c.images.map(x=>({...x,canvas:copyCanvas(x.canvas)}))}:null}
export function addImage(f,img,name='Image'){const c=compositionFor(f);if(c.images.length>=5)throw Error('5 images maximum par étape.');const w=f.img.width,h=f.img.height,layer=transparent(w,h),s=Math.min(w/img.width,h/img.height);layer.getContext('2d').drawImage(img,(w-img.width*s)/2,(h-img.height*s)/2,img.width*s,img.height*s);const item={id:crypto.randomUUID(),name,canvas:layer,x:.5,y:.5,scale:1,rotation:0,opacity:1,visible:true};c.images.push(item);return item}
export function renderImage(g,item,w,h){if(!item.visible)return;g.save();g.globalAlpha=item.opacity;g.translate(item.x*w,item.y*h);g.rotate(item.rotation);g.scale(item.scale,item.scale);g.drawImage(item.canvas,-w/2,-h/2,w,h);g.restore()}
export function rebuild(f){if(!f.composition)return;const c=f.composition,g=f.img.getContext('2d'),w=f.img.width,h=f.img.height;g.save();g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#faf8f1';g.fillRect(0,0,w,h);for(const item of c.images)renderImage(g,item,w,h);if(c.inkVisible){g.globalAlpha=c.inkOpacity;g.drawImage(c.ink,0,0,w,h)}g.restore()}
export function inkFor(f){return compositionFor(f).ink}
export function clearComposition(f){f.composition=createComposition();rebuild(f)}
export function encodeComposition(c){return c?{ink:c.ink.toDataURL('image/png'),inkVisible:c.inkVisible,inkOpacity:c.inkOpacity,images:c.images.map(({canvas,...x})=>({...x,url:canvas.toDataURL('image/png')}))}:null}
export async function decodeComposition(raw,load){if(!raw)return null;async function canvas(url){const im=await load(url),c=transparent();c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c}return{ink:await canvas(raw.ink),inkVisible:raw.inkVisible!==false,inkOpacity:raw.inkOpacity??1,images:await Promise.all((raw.images||[]).slice(0,5).map(async({url,...x})=>({...x,canvas:await canvas(url)})))}}
export function moveImage(c,id,delta){const i=c.images.findIndex(x=>x.id===id),j=i+delta;if(i<0||j<0||j>=c.images.length)return false;[c.images[i],c.images[j]]=[c.images[j],c.images[i]];return true}
