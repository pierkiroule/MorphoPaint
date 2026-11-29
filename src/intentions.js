export const INTENTIONS=[
{id:'together',icon:'∞',name:'À quatre mains',detail:'Dessiner ensemble, se répondre.',hint:'Squiggle · création partagée',mode:'together',slots:['paint','fx','erase','lasso'],style:'organic',timeline:true,prompt:'Un premier trait, puis à toi de jouer.'},
{id:'change',icon:'↗',name:'Et si demain…',detail:'Imaginer un changement et ses petits pas.',hint:'Dessin solutionniste et motivationnel',mode:'change',slots:['paint','text','symbol','lasso'],style:'organic',timeline:true,prompt:'Dessine aujourd’hui, puis un demain possible.'},
{id:'feeling',icon:'≈',name:'Paysage intérieur',detail:'Donner forme à ce que je ressens.',hint:'Expression sensible',mode:'feeling',slots:['paint','fx','symbol','animate'],style:'breathe',timeline:false,prompt:'Une couleur, une forme, un mouvement…'},
{id:'resonance',icon:'♫',name:'Matières en résonance',detail:'Faire danser formes, couleurs et sons.',hint:'Exploration sensorielle',mode:'resonance',slots:['paint','animate','fx','sound'],style:'current',timeline:false,prompt:'Dessine ou ajoute un son, puis laisse la matière bouger.'},
{id:'story',icon:'▤',name:'Il était une fois…',detail:'Inventer une histoire qui prend vie.',hint:'Récit et stop-motion',mode:'story',slots:['paint','import','text','symbol'],style:'organic',timeline:true,prompt:'Imagine le début de ton histoire.'},
{id:'free',icon:'✦',name:'Atelier libre',detail:'Créer, expérimenter, sans consigne.',hint:'Création artistique',mode:'libre',slots:['paint','animate','fx','lasso'],style:'organic',timeline:true,prompt:''}
];
export const intentionFor=id=>INTENTIONS.find(x=>x.id===id)||INTENTIONS.find(x=>x.mode===id)||INTENTIONS[5];
export function intentionKit(kit,id){const intent=intentionFor(id);return kit.locked?kit:{...kit,slots:[...intent.slots]}}
export function nextStep(mode,idx,count){return mode==='change'&&count>1?{at:Math.min(idx+1,count-1),copy:false,label:'Un petit pas'}:mode==='together'?{at:idx+1,copy:true,label:'À toi de jouer'}:{at:idx+1,copy:false,label:'Et après ?'}}
export const timelineVisible=(intent,count,advanced,expanded)=>intent.timeline||count>1||advanced||expanded;

// Three public entry points; older modes remain available to saved projects.
export const HOME_INTENTIONS=[{...INTENTIONS[0],detail:'Un dessin à deux, chacun son tour.'},{...INTENTIONS[1],detail:'D’aujourd’hui à demain, pas à pas.'},{...INTENTIONS[5],name:'Créer librement',detail:'Dessiner, transformer, faire vivre.',slots:['paint','flow','lasso','transmute']}];
export const homeIntentFor=id=>HOME_INTENTIONS.find(x=>x.id===id)||HOME_INTENTIONS[2];
