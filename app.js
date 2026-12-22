"use strict";
const $=s=>document.querySelector(s);
const KEY="pdms-v1";
const MOMENTS=[["matin","Matin"],["midi","Midi"],["collation","Collation"],["soir","Soir"]];
/* Valeurs moyennes pour 100 g : [nom, kcal, protéines] */
const FOODS=[
// Viandes (cuites)
["Blanc de poulet cuit",165,31,0,3.6],["Cuisse de poulet rôtie",210,26,0,11.3],["Poulet rôti avec la peau",215,27,0,11.5],["Nuggets de poulet",260,15,19,12],["Cordon bleu",250,14,15,13],
["Escalope de dinde cuite",135,29,0,2.1],["Blanc de dinde en tranches",105,22,0.8,1.7],["Escalope de veau cuite",150,30,0,2.5],
["Steak haché 5% cuit",150,26,0,5.8],["Steak haché 15% cuit",230,25,0,16],["Steak haché 20% cuit",250,24,0,19],["Bœuf rumsteck cuit",180,30,0,6.5],["Entrecôte grillée",220,27,0,12],["Bœuf bourguignon",140,15,3.5,6.5],
["Côte de porc grillée",230,28,0,11],["Filet mignon de porc cuit",160,28,0,7],["Rôti de porc",200,28,0,9.5],["Lardons cuits",300,15,0.5,25],
["Saucisse de Toulouse cuite",300,16,1.3,22],["Merguez cuite",300,15,1.8,22],["Saucisse de Strasbourg",270,12,1.4,24],["Jambon blanc",115,20,1,3.5],["Jambon cru",250,26,0.5,16],["Chorizo",450,24,1.5,36],["Saucisson sec",430,26,4,33],
["Gigot d'agneau cuit",230,27,0,13],["Magret de canard cuit",230,25,0,13],["Viande de kebab",250,18,3,17],
// Poissons
["Thon au naturel",116,26,0,1],["Thon à l'huile",190,25,0,8],["Saumon cuit",208,22,0,13],["Saumon fumé",180,22,0.5,10.5],["Cabillaud cuit",105,23,0,0.9],["Colin cuit",100,21,0,0.8],["Truite cuite",150,22,0,6.3],
["Sardines à l'huile",210,24,0.3,13.7],["Maquereau",230,20,0,16],["Crevettes cuites",99,24,0,1],["Moules cuites",120,20,4,3],["Surimi",100,8,12,4],["Poisson pané",220,12,14,10],
// Œufs et produits laitiers
["Œuf entier",145,12.6,0.7,10],["Œuf dur",145,12.6,0.7,10],["Blanc d'œuf",52,11,0.7,0.2],["Omelette nature",150,11,1,11],
["Lait écrémé",33,3.4,4.8,0.1],["Lait demi-écrémé",46,3.3,4.8,1.6],["Lait entier",64,3.2,4.8,3.6],["Lait d'amande",15,0.5,0.5,1.2],["Lait chocolaté",75,3.2,11,1.6],
["Yaourt nature",60,4,4.5,2.9],["Yaourt grec",125,5,4,10],["Yaourt aux fruits",95,3.5,13,2.5],["Yaourt protéiné (type HiPro)",60,10,4,0.2],["Skyr",63,11,4,0.2],["Fromage blanc 0%",45,7.5,4,0.1],["Fromage blanc 3%",75,7,4,3.2],["Petit-suisse",110,9,4,8],["Cottage cheese",100,11,3.4,4.3],["Crème dessert",120,3,18,3.5],
["Emmental",380,28,0,29],["Comté",410,27,0,34],["Camembert",290,20,0.5,22],["Mozzarella",250,18,1,19],["Feta",260,16,1.5,21],["Chèvre frais",200,12,2.5,15],["Parmesan",400,35,0,28],["Fromage à raclette",340,23,0,27],
["Beurre",740,0.7,0.7,82],["Crème fraîche épaisse",300,2.4,3,30],["Crème légère 15%",160,3,4,15],
// Féculents (cuits)
["Riz blanc cuit",130,2.7,28,0.3],["Riz complet cuit",123,2.7,25,1],["Riz basmati cuit",130,3,28,0.4],["Pâtes cuites",157,5.8,31,0.9],["Pâtes complètes cuites",150,6,28,1.2],["Pâtes fraîches cuites",165,6,31,1.3],["Nouilles cuites",140,4.5,27,1.5],
["Semoule cuite",115,4,23,0.3],["Boulgour cuit",85,3,17,0.3],["Quinoa cuit",120,4.4,21,1.9],["Pomme de terre cuite",80,2,17,0.1],["Purée de pommes de terre",85,2,14,2.5],["Frites",300,3.5,38,15],["Potatoes",220,3,28,10],["Patate douce cuite",90,2,20,0.1],
["Lentilles cuites",116,9,17,0.4],["Pois chiches cuits",140,7.5,20,2.6],["Haricots rouges cuits",127,8.7,18,0.5],["Haricots blancs cuits",110,7,16,0.5],["Maïs",100,3,19,1.5],
["Flocons d'avoine",370,13,58,7],["Muesli",380,9,66,6],["Granola",450,9,64,16],["Corn flakes",380,7,84,0.9],["Céréales chocolatées",390,7,78,4.5],
// Pains
["Pain blanc",270,9,55,1.5],["Baguette",270,9,55,1.3],["Pain complet",240,9,43,2.5],["Pain de mie",265,8,49,4],["Pain de mie complet",250,9,42,4.1],["Pain burger",280,9,48,5],["Wrap tortilla",300,8,50,7.5],["Biscotte",400,11,73,6],["Pain au lait",340,9,52,12],
// Viennoiseries, desserts et sucré
["Croissant",420,8,46,22],["Pain au chocolat",420,7,48,22],["Viennoise au chocolat",410,8,55,15],["Brioche",360,8,52,13],["Pain aux raisins",330,6,53,12],["Crêpe",220,6,28,8],["Gaufre",400,6,48,20],
["Cookie",480,5,62,23],["Biscuits secs",440,7,71,14],["Biscuits fourrés",460,6,69,18],["Gâteau au chocolat",400,5,50,22],["Muffin",400,5,50,19],["Donut",420,5,45,22],["Glace",210,3.5,25,10],["Compote",70,0.3,16,0.1],
["Pâte à tartiner chocolat-noisette",540,6,57,31],["Confiture",250,0.4,60,0.2],["Miel",320,0.4,80,0],["Chocolat noir 70%",580,8,34,42],["Chocolat au lait",540,7,58,31],["Barre chocolatée",450,4,65,18],["Bonbons",350,3,80,0.3],["Chocolat en poudre",400,5,78,5],
// Fruits
["Banane",90,1.1,20,0.3],["Pomme",52,0.3,12,0.2],["Poire",55,0.4,13,0.1],["Orange",47,0.9,9,0.2],["Clémentine",47,0.8,10,0.2],["Kiwi",60,1,11,0.6],["Fraises",33,0.7,6,0.3],["Raisin",70,0.6,16,0.2],["Mangue",65,0.6,14,0.3],["Ananas",50,0.5,11,0.2],["Myrtilles",57,0.7,11,0.3],
["Avocat",160,2,1.9,15],["Dattes",280,2.5,65,0.2],["Abricots secs",240,3,55,0.5],["Raisins secs",300,3,70,0.5],
// Légumes
["Brocoli cuit",35,2.8,2.5,0.4],["Haricots verts cuits",30,2,3.5,0.2],["Courgette cuite",20,1.2,2.5,0.2],["Carotte",35,0.8,7,0.2],["Tomate",20,0.9,3,0.2],["Salade verte",15,1.4,1.5,0.2],["Concombre",12,0.6,2,0.1],["Épinards cuits",25,3,1,0.3],
["Champignons",25,3,2,0.3],["Poivron",30,1,5,0.3],["Petits pois",80,5,11,0.4],["Chou-fleur cuit",25,2,2,0.5],["Oignon",40,1.2,7,0.2],["Ratatouille",60,1.2,6,3],["Soupe de légumes",35,1,5,1.3],
// Plats
["Poulet à la crème",180,16,3,11],["Poulet au curry",150,14,5,8],["Lasagnes",150,8,13,7.5],["Spaghetti bolognaise",140,7,18,4],["Pâtes carbonara",200,8,20,9],["Gratin de pâtes",170,8,17,8.5],
["Pizza margherita",250,11,30,9],["Pizza 4 fromages",280,12,28,13],["Pizza reine",240,11,28,8.5],["Quiche lorraine",270,10,20,18],["Hachis parmentier",140,8,11,7],["Chili con carne",120,9,10,4.5],["Couscous",140,9,14,5],["Paella",150,9,17,5],
["Gratin dauphinois",140,3.5,13,8],["Tartiflette",200,8,13,13],["Croque-monsieur",250,13,25,11],["Sandwich jambon-beurre",260,12,37,9],["Sandwich poulet crudités",210,11,27,7],["Wrap au poulet",210,11,24,8],["Hot-dog",260,10,27,13],
["Hamburger",250,13,29,9],["Cheeseburger",260,14,25,12],["Kebab complet",220,11,22,9],["Tacos",230,10,24,10],["Sushi et maki",150,6,27,3.5],["Salade César",150,9,6,10],["Taboulé",160,4,22,6],["Nouilles sautées",170,5,25,5.5],["Riz cantonais",170,6,24,5.5],
// En-cas
["Amandes",600,21,9,52],["Noix",680,15,7,65],["Noix de cajou",590,18,27,46],["Cacahuètes",600,26,14,49],["Beurre de cacahuète",590,25,16,50],["Chips",540,6,51,33],["Pop-corn",450,9,60,18],["Barre protéinée",360,30,35,12],["Barre de céréales",400,6,66,13],["Crackers",450,9,60,18],
["Houmous",300,7,14,22],["Falafel",330,13,30,18],["Tofu ferme",130,14,2,8],["Tempeh",190,19,8,11],
// Boissons
["Soda",42,0,10.6,0],["Soda zéro",0.3,0,0,0],["Jus d'orange",45,0.7,9.5,0.2],["Smoothie",55,0.6,12.5,0.3],["Bière",43,0.4,3.5,0],["Vin",85,0.1,2.5,0],["Boisson énergisante",45,0,11,0],
// Sauces et matières grasses
["Huile d'olive",900,0,0,100],["Mayonnaise",700,1.5,3,75],["Ketchup",110,1.2,24,0.2],["Moutarde",150,7,4,11],["Sauce soja",60,8,5,0.1],["Vinaigrette",450,0.5,3,48],["Sauce tomate",50,1.5,7,1.5],["Pesto",450,5,6,45],
// Compléments
["Whey (poudre)",380,75,8,6],["Caséine (poudre)",360,78,5,1.5],["Gainer (poudre)",380,15,72,4]
];
/* Mots ignorés et synonymes pour la recherche souple dans la liste. */
const STOP=new Set(["de","du","des","la","le","les","l","d","a","au","aux","et","en","avec","un","une","type","cuit","cuite","cuits","cuites","nature"]);
const SYN={coca:"soda",cola:"soda",pepsi:"soda",nutella:"pate tartiner chocolat noisette",burger:"hamburger",bigmac:"hamburger",yaourt:"yaourt",yogourt:"yaourt",hipro:"yaourt proteine",oeufs:"oeuf",steak:"steak hache",kebab:"kebab",frite:"frites",pates:"pates",spaghetti:"pates",spaghettis:"pates",coquillettes:"pates",penne:"pates",riz:"riz",patates:"pomme terre",patate:"pomme terre",pdt:"pomme terre",viennoise:"viennoise",chocolatine:"pain chocolat",prot:"proteine",proteinee:"proteine",proteine:"proteine"};
function toks(s){
  const out=[];
  for(let w of norm(s).replace(/['’]/g," ").split(/[^a-z0-9%]+/)){
    if(!w||STOP.has(w))continue;
    if(SYN[w]){out.push(...SYN[w].split(" "));continue}
    if(w.length>3&&/[sx]$/.test(w))w=w.slice(0,-1);
    out.push(w);
  }
  return out;
}

const z=n=>String(n).padStart(2,"0");
const ds=d=>d.getFullYear()+"-"+z(d.getMonth()+1)+"-"+z(d.getDate());
const parse=s=>{const[y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d)};
const shift=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return ds(d)};
const norm=s=>String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/œ/gi,"oe").toLowerCase().trim().replace(/\s+/g," ");
const slug=s=>norm(s).replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,100)||"aliment";
const clone=d=>JSON.parse(JSON.stringify(d));
const fmt=n=>Math.round(n).toLocaleString("fr-FR");
const n1=v=>(Math.round(v*10)/10).toLocaleString("fr-FR",{minimumFractionDigits:1,maximumFractionDigits:1});
const sgn=v=>(v>0?"+":v<0?"−":"±")+n1(Math.abs(v));
const dShort=s=>parse(s).toLocaleDateString("fr-FR",{day:"numeric",month:"short"});
/* Échappe aussi les guillemets : le résultat sert dans du texte ET dans des attributs HTML. */
function esc(t){const e=document.createElement("span");e.textContent=t==null?"":String(t);return e.innerHTML.replace(/"/g,"&quot;").replace(/'/g,"&#39;")}

/* Données venues d'un fichier ou du stockage : seuls les textes libres (toujours affichés avec esc) gardent < > et ".
   Partout ailleurs (identifiants, dates, nombres, clés), ces caractères n'ont rien à faire là : on les retire. */
const TEXTE_LIBRE=new Set(["nom","aliment","label","titre","quantite","prenom","email","aliments","perso"]);
function assainir(v,libre){
  if(typeof v==="string")return libre?v:v.replace(/[<>"]/g,"");
  if(Array.isArray(v))return v.map(x=>assainir(x,libre&&typeof x==="string"));
  if(!v||typeof v!=="object")return v;
  const r={};
  for(const[k,x]of Object.entries(v)){if(k==="__proto__")continue;r[k.replace(/[<>"]/g,"")]=assainir(x,typeof x==="string"?libre||TEXTE_LIBRE.has(k):TEXTE_LIBRE.has(k))}
  return r;
}

let TODAY=ds(new Date());
let cur=TODAY;

/* ---------- Stockage local ---------- */
function emptyState(){return{jours:{},aliments:{},mesures:{},objectifs:{kcal:0,prot:0},profil:{},activites:{},gouts:{aime:[],seulement:false},favoris:{},repasComposes:{},planning:null,planSport:{},entrainements:{seances:[],programmes:[],perso:[]},seanceEnCours:null,semaines:[],semaineActive:null,planAuto:null,recoVue:null,rappelExport:null,cible:null,ajust:null,bilanVu:null,complements:null,niveau:null,fonctions:null,nivChoisi:false,compte:null,lancements:0,aideVue:false,aideRepas:false,onboarded:false,dernierExport:null}}
let S=emptyState();
try{const raw=localStorage.getItem(KEY);if(raw){const o=assainir(JSON.parse(raw));S=Object.assign(emptyState(),o)}}catch(e){}
function persist(){
  try{localStorage.setItem(KEY,JSON.stringify(S));return true}
  catch(e){return false}
}
if(navigator.storage&&navigator.storage.persist){navigator.storage.persist().catch(()=>{})}

/* ---------- Repas ---------- */
function blank(){return{repas:[],whey:false,creatine:false}}
function day(s){return S.jours[s]||blank()}
function tot(d){return(d.repas||[]).reduce((a,r)=>({k:a.k+(+r.kcal||0),p:a.p+(+r.prot||0)}),{k:0,p:0})}
/* Glucides / lipides d'une ligne : enregistrés, sinon recalculés depuis l'aliment et le grammage (anciennes lignes). */
function glFor(nom,g){const f=g>0?findFood(nom):null;return f&&f.gluc100!=null&&f.lip100!=null?{gluc:Math.round(f.gluc100*g/10)/10,lip:Math.round(f.lip100*g/10)/10}:{}}
function macros(r){
  if(r.gluc!=null&&r.lip!=null)return{g:+r.gluc,l:+r.lip};
  const x=glFor(r.aliment,+r.grammes||0);
  /* Aliment sans détail (valeurs tapées à la main) : répartition moyenne des calories restantes. */
  if(x.gluc==null){if(!(+r.kcal>0))return null;const sp=splitGL(+r.kcal,+r.prot||0);return{g:sp.g,l:sp.l,est:true}}
  /* Si les calories ont été corrigées à la main, on garde la proportion. */
  const f=findFood(r.aliment), est=f?f.kcal100*(+r.grammes)/100:0, ratio=est>0&&r.kcal>0?Math.min(2,Math.max(.5,r.kcal/est)):1;
  return{g:x.gluc*ratio,l:x.lip*ratio};
}
function totGL(d){let g=0,l=0,manque=0;for(const r of d.repas||[]){const m=macros(r);if(m){g+=m.g;l+=m.l;if(m.est)manque++}}return{g,l,manque}}
function rowEntry(r,moment){return{moment,aliment:r.n,quantite:r.lab,grammes:r.g,kcal:Math.round(r.k),prot:Math.round(r.p*10)/10,gluc:Math.round((r.gl||0)*10)/10,lip:Math.round((r.li||0)*10)/10}}
/* ---------- Bases d'aliments : liste intégrée + Ciqual 2025 (ANSES) + plats du monde, chargées depuis data/ ---------- */
const SRC_LABEL={mine:"tes aliments",liste:"liste de l'app",ciqual:"Ciqual",monde:"plat du monde, estimation"};
let DB={ciqual:[],monde:[]}, DB_ALL=null;
async function loadDB(){
  try{
    const [c,m]=await Promise.all(["data/ciqual-2025.json","data/plats-du-monde.json"].map(u=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.json()})));
    DB.ciqual=c.aliments||[]; DB.monde=m.aliments||[]; DB_ALL=null; recalc(); renderIdeas(tot(day(cur)));renderHome();
  }catch(e){}
}
/* Plats du monde : seuls kcal et protéines sont connus. Le reste des calories est partagé moitié glucides, moitié lipides (estimation). */
function splitGL(k,p){const r=Math.max(0,k-4*p);return{g:Math.round(r*.5/4*10)/10,l:Math.round(r*.5/9*10)/10}}
function allEntries(){
  if(!DB_ALL){
    DB_ALL=[...FOODS.map(f=>({nom:f[0],k:f[1],p:f[2],g:f[3],l:f[4],src:"liste",pr:1})),
      ...DB.monde.map(f=>({nom:f[0],k:f[1],p:f[2],...splitGL(f[1],f[2]),src:"monde",pr:2,orig:f[3]})),
      ...DB.ciqual.map(f=>({nom:f[0],k:f[1],p:f[2],g:f[3],l:f[4],src:"ciqual",pr:3}))].map(o=>(o.t=toks(o.nom),o));
  }
  return DB_ALL;
}
/* Recherche souple : tous les mots tapés doivent se retrouver (au début d'un mot) dans le nom.
   Classement : nom qui commence par le premier mot tapé, puis tes aliments > liste de l'app > plats du monde > Ciqual, puis noms les plus courts. */
/* Mot courant tapé seul : l'aliment de base passe en premier (« poulet » → blanc de poulet, pas poulet au curry). */
const BASE={poulet:"Blanc de poulet cuit",riz:"Riz blanc cuit",pates:"Pâtes cuites",pate:"Pâtes cuites",steak:"Steak haché 5% cuit","steak hache":"Steak haché 5% cuit",thon:"Thon au naturel",oeuf:"Œuf entier",oeufs:"Œuf entier",saumon:"Saumon cuit",dinde:"Escalope de dinde cuite",boeuf:"Bœuf rumsteck cuit",lait:"Lait demi-écrémé",yaourt:"Yaourt nature","fromage blanc":"Fromage blanc 0%",pain:"Pain complet","patate douce":"Patate douce cuite","pomme de terre":"Pomme de terre cuite",patate:"Pomme de terre cuite",lentilles:"Lentilles cuites",brocoli:"Brocoli cuit",whey:"Whey (poudre)",avoine:"Flocons d'avoine",flocons:"Flocons d'avoine",jambon:"Jambon blanc",quinoa:"Quinoa cuit",cabillaud:"Cabillaud cuit",poisson:"Cabillaud cuit",huile:"Huile d'olive",fromage:"Emmental"};
function candidates(name,n){
  const q=toks(name); if(!q.length)return[];
  const pref=BASE[norm(name)]||BASE[norm(name).replace(/s$/,"")]||null, prefN=pref?norm(pref):null;
  const hit=t=>q.every(w=>t.some(x=>x.startsWith(w)||(w.length>=4&&w.startsWith(x)&&x.length>=4)));
  const mine=Object.values(S.aliments).filter(a=>a&&a.nom).map(a=>({nom:a.nom,k:+a.kcal100||0,p:+a.prot100||0,g:a.gluc100,l:a.lip100,src:"mine",pr:0,t:toks(a.nom)}));
  const first=o=>(o.t[0]||"").startsWith(q[0])?0:1;
  const isPref=o=>prefN&&norm(o.nom)===prefN?0:1;
  const list=[...mine,...allEntries()].filter(o=>hit(o.t)||isPref(o)===0).sort((x,y)=>isPref(x)-isPref(y)||first(x)-first(y)||x.pr-y.pr||x.t.length-y.t.length||x.nom.length-y.nom.length);
  const seen=new Set(), out=[];
  for(const o of list){const k=norm(o.nom);if(seen.has(k))continue;seen.add(k);out.push(o);if(out.length>=n)break}
  return out;
}
function findFood(name){
  const n=norm(name); if(!n)return null;
  const c=S.aliments[slug(name)]; if(c)return{kcal100:+c.kcal100||0,prot100:+c.prot100||0,gluc100:c.gluc100,lip100:c.lip100,nom:c.nom,src:"mine"};
  const ex=allEntries().find(o=>norm(o.nom)===n); if(ex)return{kcal100:ex.k,prot100:ex.p,gluc100:ex.g,lip100:ex.l,nom:ex.nom,src:ex.src};
  const best=candidates(name,1)[0];
  return best?{kcal100:best.k,prot100:best.p,gluc100:best.g,lip100:best.l,nom:best.nom,src:best.src,approx:true}:null;
}
function fillDatalist(){
  const names=[...new Set([...FOODS.map(f=>f[0]),...Object.values(S.aliments).map(c=>c.nom).filter(Boolean)])].sort((a,b)=>a.localeCompare(b,"fr"));
  $("#foods").innerHTML=names.map(n=>`<option value="${esc(n)}"></option>`).join("");
}
/* manual = l'utilisateur a tapé lui-même les calories ou protéines : on ne les écrase pas tant que l'aliment ne change pas. */
let manual=false, lastName="";
/* N'écrit la zone de calcul que si son contenu change : la réécrire pendant un appui ferait rater le bouton « Autres choix ». */
let calcHtml="";
function setCalc(h){if(h!==calcHtml){calcHtml=h;$("#calc").innerHTML=h}}
/* gTouche = la personne a tapé elle-même les grammes : sinon, un aliment reconnu part sur 100 g (ou 1 portion, voir uSync). */
let gTouche=false;
function recalcCore(){
  const name=$("#fAl").value, f=findFood(name);
  if(f&&!gTouche&&!(+$("#fG").value>0)&&!unitFor(f.nom)&&!unitFor(name))$("#fG").value=100;
  if(!name.trim()&&!gTouche)$("#fG").value="";
  const g=+$("#fG").value;
  if(norm(name)!==lastName){lastName=norm(name);manual=false}
  $("#est").hidden=!(name.trim()&&!f);
  if(norm(name)!==offFor)$("#offRes").innerHTML="";
  if(!name.trim()){setCalc("Tape un aliment et un grammage : le calcul se fait tout seul.");return}
  if(!f&&!manual){$("#fK").value="";$("#fP").value=""}
  if(!f){setCalc("Pas dans la liste : estime-le en ligne ou tape les valeurs.");return}
  setCalc(`<b>${fmt(f.kcal100)}</b> kcal · <b>${String(Math.round(f.prot100*10)/10).replace(".",",")}</b> g prot pour 100 g`
    +(f.approx||norm(f.nom)!==norm(name)?`<br>d'après « ${esc(f.nom)} » (${SRC_LABEL[f.src]||""})`:f.src!=="liste"?` (${SRC_LABEL[f.src]||""})`:"")
    +` <button type="button" class="lnk" id="altBtn">Autres choix</button>`
    +(g>0?"":`<br><b>Indique les grammes</b> pour calculer.`));
  if(manual)return;
  if(g>0){$("#fK").value=Math.round(f.kcal100*g/100);$("#fP").value=Math.round(f.prot100*g/10)/10}
  else{$("#fK").value="";$("#fP").value=""}
}

/* ---------- Estimation via Open Food Facts (seule fonction qui utilise le réseau, l'app marche sans) ---------- */
let offFor="", offBusy=false;
function offPick(o){
  const n=o.nutriments||{};
  let k=parseFloat(n["energy-kcal_100g"]);
  if(!(k>=0)){const kj=parseFloat(n["energy-kj_100g"]??n["energy_100g"]);if(kj>=0)k=kj/4.184}
  const p=parseFloat(n["proteins_100g"]);
  if(!(k>=0)||!(p>=0)||k>950)return null;
  const nom=String(o.product_name_fr||o.product_name||"").trim(); if(!nom)return null;
  const br=Array.isArray(o.brands)?o.brands[0]:String(o.brands||"").split(",")[0];
  const gg=parseFloat(n["carbohydrates_100g"]), ll=parseFloat(n["fat_100g"]);
  return{nom,marque:(br||"").trim(),k:Math.round(k),p:Math.round(p*10)/10,g:gg>=0?Math.round(gg*10)/10:null,l:ll>=0?Math.round(ll*10)/10:null};
}
async function offSearch(q){
  const fields="code,product_name,product_name_fr,brands,nutriments";
  const urls=[
    `https://search.openfoodfacts.org/search?q=${encodeURIComponent(q)}&langs=fr&page_size=20&fields=${fields}`,
    `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(q)}&search_simple=1&action=process&json=1&page_size=20&lc=fr&fields=${fields}`
  ];
  let lastErr;
  for(const u of urls){
    try{
      const ctl=new AbortController(), t=setTimeout(()=>ctl.abort(),10000);
      const r=await fetch(u,{signal:ctl.signal}); clearTimeout(t);
      if(!r.ok)throw new Error("http "+r.status);
      const j=await r.json(), list=j.hits||j.products||[];
      const seen=new Set(), out=[];
      for(const o of list){const x=offPick(o);if(!x)continue;const key=norm(x.nom+"|"+x.marque);if(seen.has(key))continue;seen.add(key);out.push(x);if(out.length>=6)break}
      return out;
    }catch(e){lastErr=e}
  }
  throw lastErr||new Error("off");
}
function offList(res){
  return res.map((x,i)=>`<button type="button" class="offItem" data-i="${i}"><span class="on">${esc(x.nom)}${x.marque?` <small>${esc(x.marque)}</small>`:""}</span><span class="ov"><span class="k">${x.k} kcal</span> · <span class="p">${x.p} g</span></span></button>`).join("")+'<div class="src">Données Open Food Facts · valeurs pour 100 g</div>';
}
function offApply(x,typed){
  rememberFood(typed,x.k,x.p,x.g,x.l); offFor=norm(typed); recalc();
  const box=$("#offRes");
  box.innerHTML=`<div class="hint">Valeurs de « ${esc(x.nom)}${x.marque?" "+esc(x.marque):""} » (Open Food Facts). <button type="button" class="lnk" id="offMore">Pas le bon ? Voir d'autres résultats</button></div>`;
  if(!(+$("#fG").value>0))$("#fG").focus();
}
$("#est").onclick=async()=>{
  const name=$("#fAl").value.trim(); if(!name||offBusy)return;
  const box=$("#offRes"), b=$("#est");
  if(navigator.onLine===false){box.innerHTML='<div class="hint">Pas de réseau : mets les valeurs à la main.</div>';return}
  offBusy=true; b.disabled=true; b.textContent="Recherche…"; offFor=norm(name);
  try{
    const res=await offSearch(name);
    if(norm($("#fAl").value)!==offFor)return;
    box._res=res; box._typed=name;
    if(res.length)offApply(res[0],name);
    else box.innerHTML='<div class="hint">Rien trouvé. Essaie un autre nom (ou la marque), ou mets les valeurs à la main.</div>';
  }catch(e){
    box.innerHTML='<div class="hint">Recherche impossible pour l\'instant. Réessaie dans une minute, ou mets les valeurs à la main.</div>';
  }finally{offBusy=false; b.disabled=false; b.textContent="Estimer en ligne"}
};
$("#calc").addEventListener("click",e=>{
  if(!e.target.closest("#altBtn"))return;
  const name=$("#fAl").value, box=$("#offRes"), alt=candidates(name,8);
  box._alt=alt; box._typed=name; offFor=norm(name);
  box.innerHTML='<div class="hint">Choisis l\'aliment qui correspond (valeurs pour 100 g) :</div>'
    +alt.map((x,i)=>`<button type="button" class="offItem" data-alt="${i}"><span class="on">${esc(x.nom)} <small>${esc(SRC_LABEL[x.src]||"")}</small></span><span class="ov"><span class="k">${fmt(x.k)} kcal</span> · <span class="p">${x.p} g</span></span></button>`).join("")
    +'<button type="button" class="lnk" id="altOnline">Pas dans la liste ? Chercher un produit de marque en ligne</button>';
});
$("#offRes").addEventListener("click",e=>{
  const box=$("#offRes");
  if(e.target.closest("#altOnline")){$("#est").click();return}
  const ab=e.target.closest("[data-alt]");
  if(ab){const x=(box._alt||[])[+ab.dataset.alt];if(!x)return;rememberFood(box._typed||$("#fAl").value,x.k,x.p,x.g,x.l);box.innerHTML="";offFor="";manual=false;recalc();return}
  if(e.target.closest("#offMore")){box.innerHTML='<div class="hint">Choisis le bon produit :</div>'+offList(box._res||[]);return}
  const b=e.target.closest(".offItem"); if(!b)return;
  const x=(box._res||[])[+b.dataset.i]; if(!x)return;
  offApply(x,box._typed||$("#fAl").value);
});
const C=2*Math.PI*52;
function ring(val,goal,unit,rId,pId,gId){
  const pct=goal>0?val/goal:0;
  $(rId).setAttribute("stroke-dashoffset",(C*(1-Math.min(1,pct))).toFixed(2));
  $(pId).textContent=goal>0?Math.round(pct*100)+" %":"";
  const g=$(gId); g.className="goal";
  if(!(goal>0)){g.textContent="Pas d'objectif";return}
  if(val>=goal){g.classList.add("done");g.innerHTML=`<b>Objectif atteint ✓</b><br>${val>goal?"+"+fmt(val-goal)+" "+unit+" · ":""}sur ${fmt(goal)} ${unit}`}
  else g.innerHTML=`${document.body.classList.contains("simple")?"Il te reste":"Reste"} <b>${fmt(goal-val)} ${unit}</b><br>sur ${fmt(goal)} ${unit}`;
}
function render(){
  renderStreak(); renderBilan();
  const d=day(cur), t=tot(d), goals=objJour(cur);
  const dl=parse(cur).toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"}); $("#dayLabel").textContent=dl.charAt(0).toUpperCase()+dl.slice(1);
  const pn=S.compte&&S.compte.prenom?S.compte.prenom:"";
  $("#dayRel").textContent=(pn&&cur===TODAY?`Salut ${pn} · `:"")+(cur===TODAY?"aujourd'hui":cur===shift(TODAY,-1)?"hier":"")+(jsActif()?(cur===TODAY||cur===shift(TODAY,-1)?" · ":"")+(jourSport(cur)?"jour de sport":"jour de repos"):"");
  $("#next").disabled=cur>=TODAY;
  $("#tK").textContent=fmt(t.k);
  $("#tP").textContent=fmt(t.p);
  ring(t.k,+goals.kcal||0,"kcal","#rK","#pK","#gK");
  ring(t.p,+goals.prot||0,"g","#rP","#pP","#gP");
  renderMacros(d,goals); renderEau(d);
  $("#editGoals").textContent=(goals.kcal>0||goals.prot>0)?"Modifier mes objectifs":"Régler mes objectifs";
  renderSupps(d);
  if(typeof renderIdeas==="function")renderIdeas(t);
  renderHome();
  renderActivites();
  $("#goalNow").textContent=jsActif()?`${fmt(S.objSport.sport)} / ${fmt(S.objSport.repos)} kcal · ${goals.prot||0} g`:(goals.kcal>0||goals.prot>0)?`${fmt(S.objectifs.kcal||0)} kcal · ${goals.prot||0} g`:"";
  if(typeof renderJS==="function")renderJS();
  $("#addDay").textContent=cur===TODAY?"Pour aujourd'hui":"Pour "+parse(cur).toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"});
  const list=d.repas||[];
  $("#meals").innerHTML=MOMENTS.map(([key,lab])=>{
    const items=list.map((r,i)=>({...r,i})).filter(r=>(r.moment||"midi")===key);
    if(!items.length)return `<div class="mcard vide"><div class="mtop"><h2>${lab}</h2><button class="mplus" data-m="${key}">+ Ajouter</button></div></div>`;
    const st=tot({repas:items});
    const pp=key==="collation"?"":st.p>=25?`<span class="ppill ok">✓ ${fmt(st.p)} g de protéines</span>`:`<span class="ppill low">${fmt(st.p)} g de protéines · vise 25 g</span>`;
    return `<div class="mcard"><div class="mtop"><div><h2>${lab}</h2>${pp}</div><div class="r"><span class="sub mono">${fmt(st.k)} kcal · ${fmt(st.p)} g${fOn("detail")?(()=>{const m=totGL({repas:items});return`<span class="gl">G ${fmt(m.g)} · L ${fmt(m.l)} g</span>`})():""}</span><button class="mplus" data-m="${key}" aria-label="Ajouter au ${lab.toLowerCase()}">+</button></div></div>`+
      items.map(r=>`<div class="row editable" data-e="${r.i}"><button type="button" class="name" data-e="${r.i}" aria-label="Modifier ${esc(r.aliment)}">${esc(r.aliment)}${r.quantite?`<small>${esc(r.quantite)}</small>`:""}</button><span class="v k">${fmt(+r.kcal||0)}</span><span class="v p">${fmt(+r.prot||0)} g</span><button class="del" data-i="${r.i}" aria-label="Supprimer ${esc(r.aliment)}">×</button></div>`).join("")+
      `<button class="msave" data-m="${key}">Enregistrer comme repas composé</button></div>`;
  }).join("");
  renderWeek(); renderCal(); renderLists(); renderCopy(); renderPlan();
}
/* Repères : lipides ≈ 28 % des calories, protéines selon l'objectif, glucides pour le reste. */
function renderMacros(d,goals){
  const m=totGL(d), gk=+goals.kcal||0, gp=+goals.prot||0;
  const lT=gk?Math.round(gk*.28/9):0, gT=gk?Math.max(0,Math.round((gk-gp*4-lT*9)/4)):0;
  $("#mgV").textContent=gT?`${fmt(m.g)} / ${gT} g`:`${fmt(m.g)} g`; $("#mlV").textContent=lT?`${fmt(m.l)} / ${lT} g`:`${fmt(m.l)} g`;
  $("#mgB").style.width=(gT?Math.min(100,m.g/gT*100):0)+"%"; $("#mlB").style.width=(lT?Math.min(100,m.l/lT*100):0)+"%";
  $("#macHint").textContent=m.manque?`${m.manque} aliment${m.manque>1?"s":""} tapé${m.manque>1?"s":""} à la main : glucides et lipides estimés.`:gk?"Repères : lipides autour de 28 % des calories, glucides pour le reste.":"";
}
function eauObjectif(){const w=dernierPoids(cur);return w?Math.min(4000,Math.max(1500,Math.round(+w.poids*35/250)*250)):2000}
const litres=ml=>(Math.round(ml/50)*50/1000).toLocaleString("fr-FR",{maximumFractionDigits:2});
function renderEau(d){
  const ml=+d.eau||0, obj=eauObjectif();
  $("#eauV").textContent=`${litres(ml)} / ${litres(obj)} L`;
  $("#eauB").style.width=Math.min(100,ml/obj*100)+"%";
  $("#eauFix").hidden=!(ml>0);
  $("#eauHint").textContent=ml>=obj?"Objectif d'eau atteint ✓":`Objectif : ${litres(obj)} L (35 ml par kg de poids), un peu plus les jours de sport ou de chaleur.`;
}
/* Les 7 derniers jours (jusqu'au jour affiché), avec la ligne d'objectif. */
function renderWeek(){
  const goals=S.objectifs||{}, gk=+goals.kcal||0, gp=+goals.prot||0;
  const span=[...Array(7)].map((_,i)=>shift(cur,i-6));
  const tots=span.map(s=>tot(day(s)));
  const max=Math.max(1,gk*1.05,...tots.map(x=>x.k));
  const wk=$("#week"); wk.innerHTML="";
  span.forEach((s,i)=>{
    const k=tots[i].k;
    const b=document.createElement("button");b.className="bar"+(s===cur?" sel":"");
    b.setAttribute("aria-label",parse(s).toLocaleDateString("fr-FR",{weekday:"long",day:"numeric"})+" : "+Math.round(k)+" kcal");
    b.innerHTML=`<span class="val">${k?Math.round(k):""}</span><span class="b" style="height:${Math.round(k/max*95)}px"></span><span class="lab">${parse(s).toLocaleDateString("fr-FR",{weekday:"short"}).replace(".","")}</span>`;
    b.onclick=()=>{if(s<=TODAY){cur=s;render();showTab("today")}};
    wk.appendChild(b);
  });
  /* Ligne d'objectif : même échelle que les barres (zone de 95 px en bas, sous l'étiquette du jour). */
  const line=$("#weekLine");
  if(gk>0){line.hidden=false;line.style.top=`calc(100% - ${Math.round(gk/max*95)}px - 1.35rem)`}else line.hidden=true;
  const pleins=span.map((s,i)=>({s,t:tots[i]})).filter(o=>(day(o.s).repas||[]).length);
  if(!pleins.length){$("#weekAvg").textContent="";$("#weekStats").textContent="Rien de noté sur ces 7 jours.";return}
  const ak=pleins.reduce((a,o)=>a+o.t.k,0)/pleins.length, ap=pleins.reduce((a,o)=>a+o.t.p,0)/pleins.length;
  $("#weekAvg").textContent=`moy. ${fmt(ak)} kcal · ${fmt(ap)} g`;
  const okP=gp>0?pleins.filter(o=>o.t.p>=gp*.95).length:null, okK=gk>0?pleins.filter(o=>Math.abs(o.t.k-gk)<=gk*.1).length:null;
  const parts=[];
  if(okP!=null)parts.push(`Protéines atteintes ${okP} jour${okP>1?"s":""} sur ${pleins.length}`);
  if(okK!=null)parts.push(`calories proches de ton objectif (à 10 % près) ${okK} jour${okK>1?"s":""} sur ${pleins.length}`);
  $("#weekStats").textContent=(parts.length?parts.join(" · "):"Règle tes objectifs pour suivre ta régularité.")+(gk>0?". Ligne pointillée : ton objectif.":"");
}
function say(sel,t,kind,base){const s=$(sel);s.textContent=t;s.className=(base||"status full")+(kind?" "+kind:"")}
function save(next){
  next.date=cur; next.maj=new Date().toISOString();
  const before=S.jours[cur]; S.jours[cur]=next;
  if(!persist()){if(before)S.jours[cur]=before;else delete S.jours[cur];render();say("#status","Pas enregistré : le stockage du téléphone est plein ou bloqué.","err");return false}
  render(); say("#status","Enregistré ✓","ok"); return true;
}
function rememberFood(name,kcal100,prot100,gluc100,lip100){
  S.aliments[slug(name)]={nom:name.trim(),kcal100:Math.round(kcal100),prot100:Math.round(prot100*10)/10};
  if(gluc100!=null&&lip100!=null){S.aliments[slug(name)].gluc100=Math.round(gluc100*10)/10;S.aliments[slug(name)].lip100=Math.round(lip100*10)/10}
  persist(); fillDatalist();
}

/* Eau : ajout, retrait (−250 / −500 ml) ou remise à zéro, toujours annulable avec le bandeau. */
$("#eauMore").addEventListener("click",e=>{
  const b=e.target.closest("[data-ml]"); if(!b)return;
  const v=+b.dataset.ml, avant=+day(cur).eau||0;
  if(v<=0&&!avant)return;
  snapshot(); const d=clone(day(cur));
  d.eau=v===0?0:Math.max(0,avant+v);
  const q=Math.abs(v)>=1000?"1 L":Math.abs(v)+" ml";
  if(save(d))toast(v===0?"Eau remise à 0":v>0?`+${q} d'eau`:`${avant+v<0?"Eau remise à 0":"−"+q+" d'eau"}`);
});
$("#prev").onclick=()=>{cur=shift(cur,-1);render()};
$("#next").onclick=()=>{if(cur<TODAY){cur=shift(cur,1);render()}};
$("#supps").addEventListener("click",e=>{
  const b=e.target.closest("[data-sup]"); if(!b)return;
  const id=b.dataset.sup, d=clone(day(cur)); setPris(d,id,!pris(d,id)); save(d);
});
$("#meals").addEventListener("click",e=>{
  const del=e.target.closest(".del");
  if(del){const d=clone(day(cur)),r=d.repas[+del.dataset.i];snapshot();d.repas.splice(+del.dataset.i,1);if(save(d))toast(`${r?r.aliment:"Aliment"} supprimé`);return}
  const ed=e.target.closest("[data-e]");
  if(ed){openEdit(+ed.dataset.e);return}
  const pl=e.target.closest(".mplus");
  if(pl){$("#fM").value=pl.dataset.m;showTab("add");setTimeout(()=>$("#fAl").focus(),50);return}
  const sv=e.target.closest(".msave");
  if(sv){const items=(day(cur).repas||[]).filter(r=>(r.moment||"midi")===sv.dataset.m);openRc(null,items,{matin:"Mon petit-déj",midi:"Mon déjeuner",collation:"Ma collation",soir:"Mon dîner"}[sv.dataset.m]||"Mon repas");showTab("profil");setTimeout(()=>{$("#rcCard").scrollIntoView({block:"start"});$("#rcName").focus()},60)}
});
/* "change" en plus de "input" : sur iPhone, choisir une suggestion du clavier ne déclenche pas toujours "input". */
$("#fG").addEventListener("input",e=>{if(e.isTrusted)gTouche=$("#fG").value!==""});
for(const ev of["input","change"]){$("#fAl").addEventListener(ev,recalc);$("#fG").addEventListener(ev,recalc)}
for(const id of["#fK","#fP"])$(id).addEventListener("input",()=>{manual=true});
$("#fM").value=new Date().getHours()<11?"matin":new Date().getHours()<16?"midi":"soir";
$("#f").addEventListener("submit",e=>{
  e.preventDefault();
  if(phOn()){phAdd();return}
  const al=$("#fAl").value.trim(); if(!al)return;
  recalc();
  const g=+$("#fG").value||0, k=+$("#fK").value||0, p=+$("#fP").value||0;
  if(g>0&&!findFood(al)&&(k||p))rememberFood(al,k*100/g,p*100/g);
  snapshot(); const d=clone(day(cur)); d.repas=d.repas||[];
  d.repas.push(Object.assign({moment:$("#fM").value,aliment:al,quantite:quantiteLabel(g),grammes:g,kcal:k,prot:p},manual?{}:glFor(al,g)));
  if(save(d)){["#fAl","#fG","#fK","#fP"].forEach(s=>$(s).value="");manual=false;gTouche=false;uReset();recalc();toast(`${al} ajouté ${AU_MOMENT[$("#fM").value]||""}`)}
});

/* ---------- Scanner de code-barres : caméra + ZXing (local), produit cherché sur Open Food Facts ---------- */
let scanReader=null, scanProd=null, scanG=0, scanBusy=false;
function loadZX(){
  if(window.ZXing)return Promise.resolve();
  return new Promise((ok,ko)=>{const sc=document.createElement("script");sc.src="vendor/zxing.min.js";sc.onload=ok;sc.onerror=ko;document.head.appendChild(sc)});
}
function scanStop(){try{if(scanReader)scanReader.reset()}catch(e){}scanReader=null;const v=$("#scanV");if(v.srcObject){v.srcObject.getTracks().forEach(t=>t.stop());v.srcObject=null}}
function scanClose(){scanStop();$("#scan").hidden=true;scanProd=null}
function scanMsg(t){$("#scanMsg").textContent=t}
async function scanOpen(){
  $("#scan").hidden=false; $("#scanRes").hidden=true; $("#scanForm").hidden=true; $("#scanType").hidden=false; $("#scanFrame").hidden=false; scanProd=null; scanBusy=false;
  scanMsg("Vise le code-barres");
  if(!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)){scanManuel("Appareil photo indisponible : tape les chiffres du code.");return}
  try{
    await loadZX();
    const hints=new Map(); hints.set(ZXing.DecodeHintType.POSSIBLE_FORMATS,[ZXing.BarcodeFormat.EAN_13,ZXing.BarcodeFormat.EAN_8,ZXing.BarcodeFormat.UPC_A,ZXing.BarcodeFormat.UPC_E]);
    scanReader=new ZXing.BrowserMultiFormatReader(hints,250);
    await scanReader.decodeFromConstraints({audio:false,video:{facingMode:"environment"}},$("#scanV"),(res)=>{if(res&&!scanBusy&&!$("#scan").hidden){const c=res.getText();if(/^\d{8,14}$/.test(c)){if(navigator.vibrate)navigator.vibrate(40);scanChercher(c)}}});
  }catch(e){scanStop();scanManuel(e&&e.name==="NotAllowedError"?"Accès à l'appareil photo refusé : autorise-le dans les réglages, ou tape les chiffres.":"Impossible d'ouvrir l'appareil photo : tape les chiffres du code.")}
}
function scanManuel(msg){$("#scanType").hidden=true;$("#scanForm").hidden=false;if(msg)scanMsg(msg);setTimeout(()=>$("#scanCode").focus(),50)}
const aliEan=c=>Object.values(S.aliments).find(a=>a&&a.ean===c);
async function scanChercher(code){
  scanBusy=true; scanStop(); $("#scanFrame").hidden=true;
  const mine=aliEan(code);
  if(mine){scanMontrer({nom:mine.nom,marque:"",k:+mine.kcal100,p:+mine.prot100,g:mine.gluc100,l:mine.lip100,portion:+mine.portion||0,paquet:+mine.paquet||0,ean:code,deja:true});return}
  scanMsg("Recherche du produit…");
  try{
    const ctl=new AbortController(), t=setTimeout(()=>ctl.abort(),10000);
    const r=await fetch(`https://world.openfoodfacts.org/api/v2/product/${code}.json?fields=code,product_name,product_name_fr,brands,nutriments,serving_quantity,product_quantity`,{signal:ctl.signal,credentials:"omit",referrerPolicy:"no-referrer"});
    clearTimeout(t);
    const j=r.ok?await r.json():null, o=j&&j.status===1?j.product:null, x=o?offPick(o):null;
    if(!x){scanErreur(o?"Produit trouvé, mais sans calories ou protéines connues.":"Produit inconnu d'Open Food Facts.",code);return}
    const sq=parseFloat(o.serving_quantity), pq=parseFloat(o.product_quantity);
    scanMontrer(Object.assign(x,{portion:sq>0&&sq<=1000?Math.round(sq):0,paquet:pq>0&&pq<=1000?Math.round(pq):0,ean:code}));
  }catch(e){scanErreur(navigator.onLine===false?"Pas de réseau : la recherche du produit en a besoin.":"La recherche n'a pas répondu, réessaie dans un instant.",code)}
}
function scanErreur(msg,code){
  scanBusy=false; $("#scanRes").hidden=false;
  $("#scanRes").innerHTML=`<div class="sh"><div><b>${esc(msg)}</b><small class="mono">Code ${esc(code)}</small></div></div><div class="hint">Tu peux taper le nom du produit dans la recherche, ou noter ses valeurs avec « Ajout rapide ».</div><div class="btns2"><button type="button" class="ghost" data-sc="again">Rescanner</button><button type="button" class="add" data-sc="close">Fermer</button></div>`;
  scanMsg("Pas trouvé");
}
function scanMontrer(x){
  scanProd=x; scanBusy=false; scanMsg(x.deja?"Déjà dans tes aliments":"Produit trouvé");
  scanG=x.portion||x.paquet&&x.paquet<=250&&x.paquet||100; scanRender();
}
function scanRender(){
  const x=scanProd, opts=[];
  if(x.portion)opts.push([x.portion,`1 portion (${x.portion} g)`]);
  if(x.paquet&&x.paquet!==x.portion)opts.push([x.paquet,`${x.paquet<=250?"1 pot / paquet":"Tout le paquet"} (${x.paquet} g)`]);
  for(const g of[100,200])if(!opts.some(o=>o[0]===g))opts.push([g,`${g} g`]);
  const k=x.k*scanG/100, p=x.p*scanG/100, mo=$("#fM").value;
  $("#scanRes").hidden=false;
  $("#scanRes").innerHTML=`<div class="sh"><span class="sico" aria-hidden="true">${'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M20 17v2a1 1 0 0 1-1 1h-2M7 20H5a1 1 0 0 1-1-1v-2M8 8v8M11 8v8M14 8v8M17 8v8"/></svg>'}</span><div><b>${esc(x.nom)}</b><small>${x.marque?esc(x.marque)+" · ":""}${x.deja?"déjà dans tes aliments":"trouvé sur Open Food Facts"}</small></div></div>
    <div class="s100">Pour 100 g : <b>${fmt(x.k)} kcal</b> · <b>${String(x.p).replace(".",",")} g</b> de protéines</div>
    <div class="eyebrow">Quantité</div>
    <div class="sqty">${opts.map(([g,l])=>`<button type="button" data-sg="${g}" aria-pressed="${g===scanG}">${esc(l)}</button>`).join("")}<input type="number" inputmode="decimal" min="1" id="scanGIn" placeholder="Autre (g)" aria-label="Autre quantité en grammes" value="${opts.some(o=>o[0]===scanG)?"":scanG}"></div>
    <div class="stot"><span class="hint">Au total</span><span><b style="color:var(--accent)">${fmt(k)} kcal</b> · <b style="color:var(--prot)">${fmt(p)} g prot.</b></span></div>
    <button type="button" class="add big grad" data-sc="add">Ajouter ${AU_MOMENT[mo]||""}</button>
    <button type="button" class="lnk2" data-sc="again">Scanner un autre produit</button>`;
}
$("#scanBtn").onclick=scanOpen;
$("#scanX").onclick=scanClose;
$("#scanType").onclick=()=>{scanStop();$("#scanFrame").hidden=true;scanManuel("Tape les chiffres sous le code-barres")};
$("#scanForm").addEventListener("submit",e=>{e.preventDefault();const c=$("#scanCode").value.replace(/\D/g,"");if(c.length<8){scanMsg("Le code fait 8 à 13 chiffres.");return}$("#scanForm").hidden=true;scanChercher(c)});
$("#scanRes").addEventListener("click",e=>{
  const g=e.target.closest("[data-sg]"), a=e.target.closest("[data-sc]");
  if(g){scanG=+g.dataset.sg;scanRender();return}
  if(!a)return;
  if(a.dataset.sc==="close"){scanClose();return}
  if(a.dataset.sc==="again"){$("#scanCode").value="";scanOpen();return}
  if(a.dataset.sc==="add"&&scanProd&&scanG>0){
    const x=scanProd, nom=x.marque&&!norm(x.nom).includes(norm(x.marque))?`${x.nom} (${x.marque})`:x.nom;
    rememberFood(nom,x.k,x.p,x.g,x.l); Object.assign(S.aliments[slug(nom)],{ean:x.ean},x.portion?{portion:x.portion}:{},x.paquet?{paquet:x.paquet}:{});
    const mo=$("#fM").value; snapshot(); const d=clone(day(cur)); d.repas=d.repas||[];
    d.repas.push(Object.assign({moment:mo,aliment:nom,quantite:`${Math.round(scanG)} g`,grammes:Math.round(scanG),kcal:Math.round(x.k*scanG/100),prot:Math.round(x.p*scanG/10)/10},x.g!=null&&x.l!=null?{gluc:Math.round(x.g*scanG/10)/10,lip:Math.round(x.l*scanG/10)/10}:{}));
    scanClose(); if(save(d))toast(`${nom} ajouté ${AU_MOMENT[mo]||""}`);
  }
});
$("#scanRes").addEventListener("input",e=>{if(e.target.id==="scanGIn"){const v=+e.target.value;if(v>0){scanG=v;const k=scanProd.k*v/100,p=scanProd.p*v/100;$("#scanRes .stot").innerHTML=`<span class="hint">Au total</span><span><b style="color:var(--accent)">${fmt(k)} kcal</b> · <b style="color:var(--prot)">${fmt(p)} g prot.</b></span>`;document.querySelectorAll("#scanRes [data-sg]").forEach(b=>b.setAttribute("aria-pressed","false"))}}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#scan").hidden){e.stopImmediatePropagation();scanClose()}},true);
document.addEventListener("visibilitychange",()=>{
  if($("#scan").hidden)return;
  if(document.hidden){if(scanReader)scanStop()}
  else if(!scanReader&&!scanProd&&!scanBusy&&$("#scanRes").hidden&&$("#scanForm").hidden)scanOpen();
});
/* ---------- Ajout rapide : calories et protéines sans chercher l'aliment ---------- */
const AU_MOMENT={matin:"au matin",midi:"au midi",collation:"à la collation",soir:"au soir"};
const numIn=sel=>{const v=parseFloat(String($(sel).value).replace(",","."));return v>0?v:0};
function setAddMode(r){
  $("#modeS").setAttribute("aria-pressed",String(!r)); $("#modeR").setAttribute("aria-pressed",String(r));
  $("#f").hidden=r; $("#fr").hidden=!r; frCalc();
}
function frCalc(){
  $("#frSubmit").textContent="Ajouter "+(AU_MOMENT[$("#fM").value]||"");
  const k=numIn("#frK"), p=numIn("#frP"), g=numIn("#frG"), l=numIn("#frL"), c=$("#frCalc");
  if(!k){c.textContent="Pratique au resto ou chez quelqu'un. Sans glucides ni lipides, l'app les estime avec le reste des calories.";return}
  const somme=4*p+4*g+9*l;
  if(somme>k*1.15){c.innerHTML="<b>Les macros dépassent les calories</b> : vérifie les chiffres.";return}
  if(!g&&!l){const sp=splitGL(k,p);c.innerHTML=`Estimé : <b>${fmt(sp.g)} g</b> de glucides et <b>${fmt(sp.l)} g</b> de lipides.`;return}
  const gg=g||Math.max(0,(k-4*p-9*l)/4), ll=l||Math.max(0,(k-4*p-4*g)/9);
  c.innerHTML=`<b>${fmt(gg)} g</b> de glucides et <b>${fmt(ll)} g</b> de lipides${g&&l?"":" (le reste est estimé)"}.`;
}
$("#modeS").onclick=()=>setAddMode(false);
$("#modeR").onclick=()=>{setAddMode(true);$("#frK").focus()};
$("#fM").addEventListener("change",()=>{frCalc();if(phOn())phRender()});
for(const id of["#frK","#frP","#frG","#frL"])$(id).addEventListener("input",frCalc);
$("#fr").addEventListener("submit",e=>{
  e.preventDefault();
  const k=Math.round(numIn("#frK")), p=Math.round(numIn("#frP")*10)/10, g=numIn("#frG"), l=numIn("#frL");
  if(!k){say("#frStatus","Tape au moins les calories.","err");$("#frK").focus();return}
  const nom=$("#frN").value.trim().slice(0,60)||"Ajout rapide";
  const line={moment:$("#fM").value,aliment:nom,quantite:"ajout rapide",grammes:0,kcal:k,prot:p,rapide:true};
  if(g||l){line.gluc=Math.round((g||Math.max(0,(k-4*p-9*l)/4))*10)/10;line.lip=Math.round((l||Math.max(0,(k-4*p-4*g)/9))*10)/10}
  snapshot(); const d=clone(day(cur)); d.repas=d.repas||[]; d.repas.push(line);
  if(save(d)){["#frN","#frK","#frP","#frG","#frL"].forEach(x=>$(x).value="");frCalc();say("#frStatus","","");toast(`${nom} ajouté ${AU_MOMENT[line.moment]||""}`)}
});

/* ---------- Idées pour compléter ---------- */
/* Créneaux de la journée : un repas principal est proposé tant que son heure de fin n'est pas passée et qu'il n'a pas encore été noté. */
const SLOTS=[
 {m:"matin",nom:"ton petit-déj",fin:10.5,main:true},
 {m:"midi",nom:"ton déjeuner",fin:14.5,main:true},
 {m:"collation",nom:"ta collation",fin:18.5,main:false},
 {m:"soir",nom:"ton dîner",fin:22.5,main:true}
];
const PAIN={f:"Pain complet",g:80,u:["tranche de pain complet","tranches de pain complet",40]};
const BANANE={f:"Banane",g:120,u:["banane","bananes",120],fix:1};
const IDEAS=[
 // Repas
 {nom:"Poulet, riz et brocoli",type:"repas",m:["midi","soir"],it:[{f:"Blanc de poulet cuit",g:150,n:"poulet"},{f:"Riz blanc cuit",g:200,n:"riz cuit"},{f:"Brocoli cuit",g:150,n:"brocoli",fix:1}]},
 {nom:"Steak haché et pâtes",type:"repas",m:["midi","soir"],it:[{f:"Steak haché 5% cuit",g:150,n:"steak haché 5 %"},{f:"Pâtes cuites",g:220,n:"pâtes cuites"}]},
 {nom:"Saumon et patate douce",type:"repas",m:["midi","soir"],it:[{f:"Saumon cuit",g:150,n:"saumon"},{f:"Patate douce cuite",g:250,n:"patate douce"},{f:"Haricots verts cuits",g:150,n:"haricots verts",fix:1}]},
 {nom:"Dinde, quinoa et courgette",type:"repas",m:["midi","soir"],it:[{f:"Escalope de dinde cuite",g:150,n:"dinde"},{f:"Quinoa cuit",g:200,n:"quinoa cuit"},{f:"Courgette cuite",g:150,n:"courgette",fix:1}]},
 {nom:"Cabillaud, pommes de terre et brocoli",type:"repas",m:["midi","soir"],it:[{f:"Cabillaud cuit",g:180,n:"cabillaud"},{f:"Pomme de terre cuite",g:300,n:"pommes de terre"},{f:"Brocoli cuit",g:150,n:"brocoli",fix:1}]},
 {nom:"Thon, riz et haricots verts",type:"repas",m:["midi","soir"],it:[{f:"Thon au naturel",g:140,u:["boîte de thon","boîtes de thon",140]},{f:"Riz blanc cuit",g:200,n:"riz cuit"},{f:"Haricots verts cuits",g:150,n:"haricots verts",fix:1}]},
 {nom:"Lentilles et œufs",type:"repas",m:["midi","soir"],it:[{f:"Lentilles cuites",g:250,n:"lentilles cuites"},{f:"Œuf entier",g:120,u:["œuf","œufs",60]}]},
 {nom:"Omelette et pain complet",type:"repas",m:["matin","soir"],it:[{f:"Œuf entier",g:180,u:["œuf","œufs",60]},PAIN]},
 {nom:"Bowl skyr, avoine et banane",type:"repas",m:["matin"],it:[{f:"Skyr",g:300,n:"skyr"},{f:"Flocons d'avoine",g:50,n:"flocons d'avoine"},BANANE]},
 {nom:"Porridge protéiné",type:"repas",m:["matin"],it:[{f:"Flocons d'avoine",g:60,n:"flocons d'avoine"},{f:"Lait demi-écrémé",g:250,cl:"lait demi-écrémé"},{f:"Whey (poudre)",g:30,n:"whey",fix:1}]},
 {nom:"Tartines beurre de cacahuète et skyr",type:"repas",m:["matin"],it:[PAIN,{f:"Beurre de cacahuète",g:20,n:"beurre de cacahuète"},{f:"Skyr",g:200,n:"skyr"}]},
 // Collations
 {nom:"Shaker whey, lait et banane",type:"collation",it:[{f:"Whey (poudre)",g:30,n:"whey"},{f:"Lait demi-écrémé",g:300,cl:"lait demi-écrémé"},BANANE]},
 {nom:"Shaker whey à l'eau",type:"collation",it:[{f:"Whey (poudre)",g:30,n:"whey"}]},
 {nom:"Fromage blanc et amandes",type:"collation",it:[{f:"Fromage blanc 0%",g:250,n:"fromage blanc 0 %"},{f:"Amandes",g:25,n:"amandes"}]},
 {nom:"Skyr nature",type:"collation",it:[{f:"Skyr",g:200,n:"skyr"}]},
 {nom:"Skyr, flocons d'avoine et banane",type:"collation",it:[{f:"Skyr",g:150,n:"skyr"},{f:"Flocons d'avoine",g:30,n:"flocons d'avoine"},BANANE]},
 {nom:"Tartines beurre de cacahuète",type:"collation",it:[PAIN,{f:"Beurre de cacahuète",g:30,n:"beurre de cacahuète"},BANANE]},
 {nom:"Jambon et pain complet",type:"collation",it:[{f:"Jambon blanc",g:80,u:["tranche de jambon","tranches de jambon",40]},PAIN]},
 {nom:"Banane et amandes",type:"collation",it:[BANANE,{f:"Amandes",g:30,n:"amandes"}]}
];
/* Construit une version de l'idée avec ses portions multipliées par f (les légumes et unités fixes ne bougent pas). */
function build(idea,f){
  let k=0,p=0;
  const rows=idea.it.map(x=>{
    const ff=x.fix?1:f;
    if(x.dish){
      const g=x.fix?x.g:Math.max(150,Math.round(x.g*ff/10)*10), kk=x.k100*g/100, pp=x.p100*g/100; k+=kk; p+=pp;
      const sp=x.g100!=null?{g:x.g100,l:x.l100}:splitGL(x.k100,x.p100);
      return{n:x.dish,g,lab:g+" g",k:kk,p:pp,gl:sp.g*g/100,li:sp.l*g/100};
    }
    const F=FOODS.find(y=>y[0]===x.f);
    let g, lab;
    if(x.u){const n=Math.max(1,Math.round(x.g*ff/x.u[2]));g=n*x.u[2];lab=n+" "+(n>1?x.u[1]:x.u[0])}
    else if(x.cl){g=Math.max(50,Math.round(x.g*ff/50)*50);lab=Math.round(g/10)+" cl de "+x.cl}
    else{const step=x.g<=40?5:10;g=Math.max(step,Math.round(x.g*ff/step)*step);lab=g+" g "+(/^[aeiouyéèêœ]/i.test(x.n)?"d'":"de ")+x.n}
    const kk=F[1]*g/100, pp=F[2]*g/100; k+=kk; p+=pp;
    return{n:x.f,g,lab,k:kk,p:pp,gl:(F[3]||0)*g/100,li:(F[4]||0)*g/100};
  });
  return{nom:idea.nom,type:idea.type,rows,k,p,monde:idea.monde,orig:idea.orig};
}
function sized(idea,Tk){
  const base=build(idea,1); if(!(Tk>0))return base;
  const f=Math.min(1.4,Math.max(.6,Math.round(Tk/base.k*10)/10));
  return build(idea,f);
}
/* Note d'une proposition : couvrir les protéines et les calories visées sans dépasser ce qu'il reste. */
function fit(x,Tk,Tp,Rk){
  const covK=Tk>0?Math.min(x.k,Tk)/Tk:1, covP=Tp>0?Math.min(x.p,Tp)/Tp:1;
  const over=Rk>0?Math.max(0,x.k-Rk)/Math.max(Rk,200):x.k/400;
  const dev=Tk>0?Math.abs(x.k-Tk)/Tk:0;
  return covP*.55+covK*.45-over*1.3-dev*.15;
}
/* ---------- Goûts ---------- */
const GOUTS=[
 ["Protéines",[["poulet","Poulet"],["dinde","Dinde"],["boeuf","Bœuf"],["agneau","Agneau"],["porc","Porc / jambon"],["saumon","Saumon"],["thon","Thon"],["poisson","Poisson blanc"],["crevettes","Crevettes / fruits de mer"],["oeufs","Œufs"],["tofu","Tofu"],["legumineuses","Lentilles / pois chiches / haricots"],["laitiers","Skyr / fromage blanc"],["fromage","Fromage"],["whey","Whey"]]],
 ["Féculents",[["riz","Riz"],["pates","Pâtes / nouilles"],["pdt","Pommes de terre / frites"],["patate","Patate douce"],["quinoa","Quinoa"],["semoule","Semoule / couscous"],["pain","Pain / wraps / burgers"],["avoine","Flocons d'avoine"]]],
 ["Légumes",[["brocoli","Brocoli"],["haricotsverts","Haricots verts"],["courgette","Courgette"],["legumes","Autres légumes"]]],
 ["Fruits et autres",[["banane","Banane"],["lait","Lait"],["cacahuete","Beurre de cacahuète"],["noix","Amandes / noix"],["epice","Plats épicés"]]]
];
/* Ingrédients des idées → goûts */
const FOOD_TAG={"Blanc de poulet cuit":"poulet","Escalope de dinde cuite":"dinde","Steak haché 5% cuit":"boeuf","Saumon cuit":"saumon","Cabillaud cuit":"poisson","Thon au naturel":"thon",
 "Œuf entier":"oeufs","Lentilles cuites":"legumineuses","Skyr":"laitiers","Fromage blanc 0%":"laitiers","Whey (poudre)":"whey","Jambon blanc":"porc",
 "Riz blanc cuit":"riz","Pâtes cuites":"pates","Patate douce cuite":"patate","Pomme de terre cuite":"pdt","Quinoa cuit":"quinoa","Pain complet":"pain","Flocons d'avoine":"avoine",
 "Brocoli cuit":"brocoli","Haricots verts cuits":"haricotsverts","Courgette cuite":"courgette","Banane":"banane","Lait demi-écrémé":"lait","Beurre de cacahuète":"cacahuete","Amandes":"noix"};
/* Mots des plats du monde → goûts */
const DISH_RULES=[
 [/poulet|chicken|yakitori|chich taouk|adobo/,"poulet"],[/b(œ|oe)uf|bulgogi|rendang|kefta|goulash|chili|bolognaise|köttbullar|burger|pho/,"boeuf"],[/agneau|mouton|gyros|souvlaki(?! poulet)/,"agneau"],
 [/porc|char siu|chorizo|jambon|currywurst|carbonara|pulled pork|feijoada|pelmeni|banh mi/,"porc"],[/saumon|smørrebrød/,"saumon"],[/thon/,"thon"],
 [/poisson|fish|thiéboudienne|attiéké|cabillaud|ceviche/,"poisson"],[/crevette|fruits de mer|laksa|tom yum/,"crevettes"],[/(œ|oe)uf|tortilla espagnole|chakchouka|bibimbap|english breakfast|galette complète/,"oeufs"],
 [/tofu/,"tofu"],[/lentille|dal |chana|haricots rouges|pois chiche|feijoada|falafel|chili sin carne/,"legumineuses"],
 [/fromage|cheese|raclette|fondue|quesadilla|khachapuri|börek|calzone|piadina|palak paneer|nachos|enchiladas|pizza/,"fromage"],
 [/riz|biryani|paella|risotto|nasi|jollof|chirashi|poke|bibimbap|katsu|thiéboudienne|colombo|butter chicken|tikka|curry|bulgogi|adobo|rendang|chili/,"riz"],
 [/pâtes|penne|nouilles|pad thaï|ramen|udon|chow mein|mie goreng|japchae|pelmeni|pierogi|laksa|pho|mac and cheese|bo bun/,"pates"],
 [/frites|poutine|patatas|shepherd|fish and chips|pommes de terre|tortilla espagnole|moussaka/,"pdt"],[/couscous|semoule|taboulé/,"semoule"],
 [/pain|burger|sandwich|bagel|pita|wrap|burrito|tacos|fajitas|banh mi|naan|arepa|empanadas|lahmacun|smørrebrød|club|gyros|shawarma|manakish|piadina|bretzel|khachapuri|quesadilla|calzone|börek|galette/,"pain"],
 [/curry|chili|tikka|tandoori|kung pao|rendang|laksa|tom yum|harissa|vindaloo|tteokbokki|poulet frit coréen|chakchouka|arrabbiata|mafé|biryani|chana masala|dal |colombo/,"epice"],
 [/quinoa/,"quinoa"],[/patate douce/,"patate"],[/attiéké/,"semoule"],[/mafé|satay|cacahuète/,"cacahuete"],
 /* Ingrédients principaux que le nom du plat ne dit pas */
 [/club sandwich|enchiladas|jollof|nasi goreng|mie goreng/,"poulet"],[/lahmacun|moussaka|osso buco|empanadas|kebab|bo bun|japchae|bibimbap/,"boeuf"],
 [/schnitzel|gyros|okonomiyaki|ramen|banh mi|katsu|galette complète|calzone|piadina|club sandwich|feijoada/,"porc"],
 [/okonomiyaki|ramen|nasi goreng|khachapuri|galette complète|bibimbap|pad thaï|riz sauté/,"oeufs"],[/poke|chirashi/,"saumon"],
 [/poutine|khachapuri|galette complète|calzone|piadina|moussaka|lasagne/,"fromage"],[/feijoada|riz haricots rouges|burrito|chili/,"legumineuses"],
 [/enchiladas|riz haricots rouges|feijoada|colombo|mafé|poulet yassa|butter chicken|tikka|bulgogi|adobo|rendang|kung pao|aigre-doux|bœuf aux oignons|porc au caramel|curry/,"riz"]
];
function dishTags(nom){const n=nom.toLowerCase();const t=new Set();for(const[re,tag]of DISH_RULES)if(re.test(n))t.add(tag);return t}
function ideaTags(idea){
  if(idea.tags)return idea.tags;
  const t=new Set();for(const x of idea.it){if(x.dish){dishTags(x.dish).forEach(v=>t.add(v));if(idea.aimeDirect)tagsDuNom(x.dish).forEach(v=>t.add(v))}else if(FOOD_TAG[x.f])t.add(FOOD_TAG[x.f])}
  if(/curry|épic/i.test(idea.nom))t.add("epice");
  return idea.tags=t;
}
/* Aliments en plus, affichés avec « Afficher plus ». Le 3e élément rattache l'aliment à un goût déjà utilisé par les idées. */
const GOUTS_PLUS=[
 ["Autres viandes et poissons",[["veau","Veau","boeuf"],["canard","Canard","poulet"],["charcuterie","Charcuterie / chorizo","porc"],["merguez","Saucisses / merguez","porc"],["cabillaud","Cabillaud / colin","poisson"],["sardines","Sardines / maquereau","poisson"],["moules","Moules","crevettes"],["surimi","Surimi","poisson"],["steakveg","Steak végétal","tofu"]]],
 ["Laitiers et fromages",[["yaourt","Yaourt","laitiers"],["fromageblanc","Fromage blanc","laitiers"],["mozzarella","Mozzarella","fromage"],["feta","Feta / chèvre","fromage"],["cottage","Cottage cheese","laitiers"]]],
 ["Autres féculents",[["boulgour","Boulgour","semoule"],["lentillescorail","Lentilles corail","legumineuses"],["poischiches","Pois chiches","legumineuses"],["haricotsrouges","Haricots rouges","legumineuses"],["mais","Maïs","legumes"],["gnocchis","Gnocchis","pates"],["patesfraiches","Pâtes fraîches / raviolis","pates"],["tortillas","Tortillas / wraps","pain"],["muesli","Muesli / granola","avoine"]]],
 ["Autres légumes",[["epinards","Épinards","legumes"],["carottes","Carottes","legumes"],["tomates","Tomates","legumes"],["poivrons","Poivrons","legumes"],["champignons","Champignons","legumes"],["aubergine","Aubergine","legumes"],["chou","Chou / chou-fleur","legumes"],["petitspois","Petits pois","legumes"],["salade","Salade verte","legumes"],["concombre","Concombre","legumes"],["avocat","Avocat","legumes"],["oignon","Oignon / ail","legumes"]]],
 ["Fruits",[["pomme","Pomme / poire","banane"],["fraises","Fraises / fruits rouges","banane"],["orange","Orange / clémentine","banane"],["kiwi","Kiwi","banane"],["mangue","Mangue / ananas","banane"],["raisin","Raisin","banane"],["fruitssecs","Fruits secs (dattes, abricots)","noix"]]],
 ["Divers",[["chocolat","Chocolat","cacahuete"],["miel","Miel / confiture","cacahuete"],["huileolive","Huile d'olive","legumes"],["sauces","Sauces (pesto, tomate…)","legumes"],["coco","Lait de coco","epice"]]]
];
const GOUT_PARENT=Object.fromEntries(GOUTS_PLUS.flatMap(g=>g[1].map(([k,,p])=>[k,p])));
/* Reconnaît les goûts d'un aliment ou d'un plat d'après son nom. */
const NAME_RULES=[
 [/poulet|volaille|chicken/,"poulet"],[/dinde/,"dinde"],[/b(oe|œ)uf|steak|bavette|entrecote|rumsteck|kefta/,"boeuf"],[/agneau|mouton/,"agneau"],[/porc|jambon|lardon|chorizo|saucisse|bacon|merguez/,"porc"],
 [/saumon/,"saumon"],[/thon/,"thon"],[/cabillaud|colin|merlu|lieu|poisson|sardine|maquereau|truite|bar |dorade|sole|surimi/,"poisson"],[/crevette|moule|calamar|fruits de mer|gambas/,"crevettes"],
 [/oeuf|omelette/,"oeufs"],[/tofu|tempeh|seitan|vegetal/,"tofu"],[/lentille|pois chiche|haricot (rouge|blanc)|haricots (rouges|blancs)|feve|falafel|houmous/,"legumineuses"],
 [/skyr|fromage blanc|yaourt|petit.suisse|cottage/,"laitiers"],[/fromage|emmental|comte|mozzarella|feta|chevre|parmesan|raclette|camembert|cheddar/,"fromage"],[/whey|proteine en poudre|caseine/,"whey"],
 [/riz/,"riz"],[/pate|nouille|spaghetti|penne|tagliatelle|lasagne|ravioli|gnocchi|vermicelle/,"pates"],[/pomme de terre|frite|puree|potatoes/,"pdt"],[/patate douce/,"patate"],[/quinoa/,"quinoa"],
 [/semoule|couscous|boulgour/,"semoule"],[/pain|baguette|wrap|tortilla|burger|sandwich|pita|bagel|brioche/,"pain"],[/avoine|muesli|granola|porridge/,"avoine"],
 [/brocoli/,"brocoli"],[/haricot.? vert/,"haricotsverts"],[/courgette/,"courgette"],[/epinard|carotte|tomate|poivron|champignon|aubergine|chou|petit.? pois|salade|concombre|oignon|legume|ratatouille|soupe/,"legumes"],
 [/banane|pomme(?! de terre)|poire|fraise|framboise|myrtille|orange|clementine|kiwi|mangue|ananas|raisin|fruit/,"banane"],[/lait(?! de coco)/,"lait"],[/cacahuete|chocolat|miel|confiture/,"cacahuete"],[/amande|noix|noisette|cajou|pistache|datte|abricot sec/,"noix"],
 [/curry|piment|epice|chili|harissa|tandoori|tikka/,"epice"]
];
function tagsDuNom(nom){const n=norm(nom);const t=new Set();for(const[re,tag]of NAME_RULES)if(re.test(n))t.add(tag);return t}
function gouts(){
  const g=S.gouts||{}, aime=new Set(g.aime||[]);
  /* Les aliments « en plus » comptent aussi pour leur goût parent, et chaque aliment ajouté par la recherche pour ses goûts reconnus. */
  for(const k of[...aime])if(GOUT_PARENT[k])aime.add(GOUT_PARENT[k]);
  const alim=(g.aliments||[]).slice();
  for(const a of alim)tagsDuNom(a).forEach(t=>aime.add(t));
  return{aime,seulement:!!g.seulement,choisis:new Set(g.aime||[]),aliments:alim};
}
/* Une idée passe si tous ses ingrédients reconnus sont cochés ; un plat épicé demande « Plats épicés ». */
function aime(idea){
  const g=gouts(); if(!g.seulement||idea.aimeDirect)return true;
  const t=ideaTags(idea); if(!t.size)return false;
  for(const v of t)if(!g.aime.has(v))return false;
  return true;
}
/* Plats du monde proposés comme repas complets (pas les desserts ni les accompagnements). */
const MONDE_REPAS=["Paella aux fruits de mer","Paella poulet chorizo","Tortilla espagnole","Risotto aux champignons","Risotto au poulet","Gnocchis à la sauce tomate","Osso buco","Penne all'arrabbiata","Pâtes au pesto","Calzone","Piadina jambon fromage",
 "Moussaka","Souvlaki poulet","Gyros pita","Goulash","Pierogi","Schnitzel (escalope viennoise)","Fish and chips","Shepherd's pie","Mac and cheese","Bagel saumon cream cheese","Pulled pork burger","Poke bowl saumon","Club sandwich",
 "Burrito bœuf","Burrito poulet","Tacos mexicains bœuf","Fajitas poulet","Quesadilla fromage","Enchiladas","Feijoada","Empanadas viande","Ceviche","Riz haricots rouges","Colombo de poulet",
 "Tajine poulet citron olives","Pastilla au poulet","Chakchouka","Kefta grillées","Mafé poulet","Poulet yassa","Thiéboudienne","Attiéké poisson","Poulet DG","Ndolé","Riz jollof",
 "Shawarma poulet (sandwich)","Chich taouk","Kebab assiette (viande, riz, salade)","Lahmacun","Butter chicken","Poulet tikka masala","Poulet tandoori","Biryani au poulet","Dal de lentilles","Chana masala","Palak paneer",
 "Pad thaï crevettes","Pad thaï poulet","Curry vert thaï poulet","Curry rouge thaï","Riz sauté thaï","Pho bœuf","Bo bun","Porc au caramel","Banh mi","Poulet aigre-doux","Bœuf aux oignons","Poulet kung pao","Chow mein poulet",
 "Ramen","Udon sautés","Katsu curry","Yakitori","Okonomiyaki","Chirashi saumon","Bibimbap","Bulgogi","Japchae","Nasi goreng","Mie goreng","Rendang de bœuf","Satay de poulet sauce cacahuète","Laksa","Adobo de poulet",
 "Bowl protéiné poulet quinoa","Wrap falafel","Galette complète (jambon, œuf, fromage)","Poutine","Köttbullar (boulettes suédoises)","Pelmeni","Khachapuri"];
let MONDE_IDEAS=null;
function mondeIdeas(){
  if(MONDE_IDEAS&&MONDE_IDEAS.n===DB.monde.length)return MONDE_IDEAS.list;
  const set=new Set(MONDE_REPAS);
  const list=DB.monde.filter(d=>set.has(d[0])).map(d=>({nom:d[0],type:"repas",m:["midi","soir"],monde:true,orig:d[3],it:[{dish:d[0],g:350,k100:d[1],p100:d[2]}]}));
  MONDE_IDEAS={n:DB.monde.length,list}; return list;
}
/* Petit hasard stable sur la journée : les idées changent d'un jour à l'autre, pas à chaque ajout. */
function jitter(key){let h=2166136261;for(const c of TODAY+key){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return((h>>>0)%1000)/1000}
/* Un plat ajouté depuis la recherche (assez protéiné pour faire un repas) devient une idée de repas. */
function platsAimes(){
  const out=[];
  for(const nom of gouts().aliments){
    const e=allEntries().find(o=>norm(o.nom)===norm(nom))||(S.aliments[slug(nom)]&&{nom,k:+S.aliments[slug(nom)].kcal100,p:+S.aliments[slug(nom)].prot100});
    if(!e||!(e.p>=6&&e.k>=80&&e.k<=450))continue;
    out.push({nom:e.nom,type:"repas",m:["midi","soir"],aimeDirect:true,monde:e.src==="monde",orig:e.orig,it:[{dish:e.nom,g:350,k100:e.k,p100:e.p}]});
  }
  return out;
}
/* Bonus selon l'objectif : en sèche / perte, plats riches en protéines pour peu de calories ;
   en prise de masse, plats plus denses (plus de lipides) pour atteindre le surplus sans gros volumes. */
function objBonus(b){
  const o=(S.profil||{}).objectif||"masse", k=+b.k||0; if(k<=0)return 0;
  const pr=Math.min(1,(+b.p||0)*4/k), li=b.rows?b.rows.reduce((a,r)=>a+(+r.li||0),0)*9/k:.3;
  if(o==="seche")return (pr-.3)*1.2-Math.max(0,li-.35)*.6;
  if(o==="perte")return (pr-.25)*.8-Math.max(0,li-.35)*.4;
  if(o==="masse")return (pr-.25)*.3;
  if(o==="masseClassique")return (Math.min(li,.45)-.25)*.8+(pr-.2)*.2;
  return 0;
}
const OBJ_IDEES={seche:"choisies pour ta sèche : riches en protéines, légères en calories",perte:"choisies pour ta perte de poids : rassasiantes et équilibrées",masse:"choisies pour ta prise de masse sèche : protéinées, sans excès",masseClassique:"choisies pour ta prise de masse : plus denses en calories"};
function repasPour(slot,Tk,Tp,Rk){
  const g=gouts(), decouverte=!g.seulement;
  const pool=[...IDEAS.filter(x=>x.type==="repas"&&x.m.includes(slot.m)),...(slot.m==="matin"?[]:[...mondeIdeas(),...platsAimes()])].filter(aime);
  return pool.map(x=>{const b=sized(x,Tk);let s=fit(b,Tk,Tp,Rk)+objBonus(b);
      /* Mode découverte : on met en avant les plats du monde et on varie davantage. */
      if(decouverte){s+=jitter(slot.m+x.nom)*.25+(x.monde?.08:0)}
      /* Goûts : on préfère les idées qui utilisent plusieurs aliments cochés. */
      else s+=jitter(slot.m+x.nom)*.06+Math.min(4,ideaTags(x).size)*.05+(x.aimeDirect?.15:0);
      return{b,s}})
    .sort((a,b)=>b.s-a.s).slice(0,3).map(o=>o.b);
}
function bestSnacks(Lk,Lp,n,exclude){
  return IDEAS.filter(x=>x.type==="collation"&&!(exclude&&exclude.has(x.nom))&&aime(x)).map(x=>{const b=build(x,1);return{b,s:fit(b,Math.max(0,Lk),Math.max(0,Lp),Lk)+objBonus(b)*.6+jitter("c"+x.nom)*.05}})
    .sort((a,b)=>b.s-a.s).slice(0,n).map(o=>o.b);
}
let gPlus=false;
function renderGouts(){
  const g=gouts();
  $("#gSeul").checked=g.seulement;
  const grp=([titre,items])=>`<div class="ggrp"><div class="eyebrow">${esc(titre)}</div><div class="gch">${items.map(([k,l])=>`<button type="button" class="gc" data-g="${k}" aria-pressed="${g.choisis.has(k)}">${esc(l)}</button>`).join("")}</div></div>`;
  $("#gChips").innerHTML=GOUTS.map(grp).join("")+(gPlus?GOUTS_PLUS.map(grp).join(""):"");
  $("#gMoreBtn").textContent=gPlus?"Afficher moins":"Afficher plus d'aliments";
  $("#gMine").innerHTML=g.aliments.length?`<div class="gmine"><div class="eyebrow">Ajoutés par la recherche</div><div class="gch">${g.aliments.map((a,i)=>`<span class="gmc"><span>${esc(a)}</span><button type="button" data-gx="${i}" aria-label="Retirer ${esc(a)}">×</button></span>`).join("")}</div></div>`:"";
  $("#gHint").textContent=g.seulement
    ?(g.aime.size?"Les idées n'utilisent que les aliments cochés.":"Coche les aliments que tu aimes pour avoir des idées.")
    :"Mode découverte : idées variées, dont des plats du monde, qui changent chaque jour. Coche la case pour ne voir que ce que tu aimes.";
  const nb=g.choisis.size+g.aliments.length;
  $("#gSum").textContent=g.seulement?`Mes goûts · ${nb} aliment${nb>1?"s":""}`:"Mes goûts · mode découverte";
}
$("#gSeul").addEventListener("change",()=>{S.gouts=Object.assign({aime:[]},S.gouts,{seulement:$("#gSeul").checked});persist();renderGouts();renderIdeas(tot(day(cur)))});
$("#gChips").addEventListener("click",e=>{
  const b=e.target.closest("[data-g]"); if(!b)return;
  const set=new Set((S.gouts||{}).aime||[]), k=b.dataset.g; if(set.has(k))set.delete(k); else set.add(k);
  S.gouts=Object.assign({},S.gouts,{aime:[...set]}); persist();
  renderGouts(); renderIdeas(tot(day(cur)));renderHome();
});
$("#gMoreBtn").onclick=()=>{gPlus=!gPlus;renderGouts()};
/* Recherche dans toutes les bases d'aliments */
let gRes=[];
function renderGRes(){
  const q=$("#gQ").value.trim(), box=$("#gRes");
  if(!q){box.hidden=true;return}
  gRes=candidates(q,12); box.hidden=false;
  const mine=new Set(gouts().aliments.map(norm));
  box.innerHTML=gRes.length?gRes.map((x,i)=>{const on=mine.has(norm(x.nom));return`<div class="li"><div class="nm">${esc(x.nom)}<small>${esc(SRC_LABEL[x.src]||"")}${x.orig?" · "+esc(x.orig):""} · <span class="mono">${fmt(x.k)} kcal · ${x.p} g / 100 g</span></small></div><button type="button" class="like" data-gl="${i}" aria-pressed="${on}">${on?"Aimé ✓":"J'aime"}</button></div>`}).join("")
    :'<div class="li"><div class="hint">Rien trouvé. Essaie un autre mot.</div></div>';
}
$("#gQ").addEventListener("input",renderGRes);
$("#gRes").addEventListener("click",e=>{
  const b=e.target.closest("[data-gl]"); if(!b)return; const x=gRes[+b.dataset.gl]; if(!x)return;
  const l=((S.gouts||{}).aliments||[]).slice(), i=l.findIndex(a=>norm(a)===norm(x.nom));
  if(i>=0)l.splice(i,1); else l.push(x.nom);
  S.gouts=Object.assign({aime:[]},S.gouts,{aliments:l}); persist();
  renderGouts(); renderGRes(); renderIdeas(tot(day(cur)));renderHome();
});
$("#gMine").addEventListener("click",e=>{
  const b=e.target.closest("[data-gx]"); if(!b)return;
  const l=((S.gouts||{}).aliments||[]).slice(); l.splice(+b.dataset.gx,1);
  S.gouts=Object.assign({aime:[]},S.gouts,{aliments:l}); persist();
  renderGouts(); renderGRes(); renderIdeas(tot(day(cur)));renderHome();
});
let shown=[];
const valsHtml=x=>{
  let gl="";
  if(fOn("detail")&&x.rows){const g=x.rows.reduce((a,r)=>a+(+r.gl||0),0),l=x.rows.reduce((a,r)=>a+(+r.li||0),0);if(g||l)gl=` · G ${fmt(g)} · L ${fmt(l)}`}
  return`<span class="k">+${fmt(x.k)} kcal</span> · <span class="p">+${fmt(x.p)} g prot</span>${gl}`;
};
function afterText(Rk,Rp,gk,gp,suffix){
  const a=[];
  if(gk>0)a.push(Rk>40?`${fmt(Rk)} kcal`:Rk<-40?`+${fmt(-Rk)} kcal au-dessus`:"kcal OK");
  if(gp>0)a.push(Rp>3?`${fmt(Rp)} g prot`:"prot OK");
  return "Après ça : "+a.join(" · ")+(suffix||"");
}
function renderIdeas(t){
  if(!$("#v-repas").hidden)renderRepasTab();
  const g=objJour(cur), box=$("#ideas"); shown=[];
  if(!(g.kcal>0||g.prot>0)){box.innerHTML='<div class="hint">Règle tes objectifs pour avoir des idées de repas adaptées à ce qu\'il te reste.</div>';return}
  if(cur!==TODAY){box.innerHTML='<div class="hint">Les idées de repas s\'affichent pour la journée en cours.</div>';return}
  const Rk=g.kcal>0?g.kcal-t.k:0, Rp=g.prot>0?g.prot-t.p:0;
  if(Rk<=40&&Rp<=3){box.innerHTML='<div class="empty">Objectifs du jour atteints ✓ Rien à ajouter.</div>';return}
  const now=new Date(), h=now.getHours()+now.getMinutes()/60;
  const logged=new Set((day(cur).repas||[]).map(r=>r.moment));
  const mains=SLOTS.filter(s=>s.main&&h<s.fin&&!logged.has(s.m));
  const parts=[];
  if(Rk>40)parts.push(`<b class="k">${fmt(Rk)} kcal</b>`);
  if(Rp>3)parts.push(`<b class="p">${fmt(Rp)} g</b> de protéines`);
  const oid=OBJ_IDEES[(S.profil||{}).objectif||"masse"];
  let html=`<div class="need">Il te reste ${parts.join(" et ")}${Rk<=40&&g.kcal>0?" (calories déjà atteintes)":""}.</div>${oid?`<div class="hint">Idées ${oid}.</div>`:""}`;

  if(mains.length&&Rk>250){
    const slot=mains[0], last=mains.length===1;
    /* Part de la journée de chaque repas : le dîner reste un vrai repas, le reste part en collation. */
    const W={matin:.25,midi:.35,soir:.4}, share=W[slot.m]/mains.reduce((a,s)=>a+W[s.m],0);
    const Tk=last?Math.min(Rk,Math.max(500,Math.min(750,Rk*.75))):Rk*share*.85;
    const Tp=Rk>0?Rp*Tk/Rk:Rp*share;
    const meals=repasPour(slot,Tk,Tp,Rk);
    if(!meals.length){box.innerHTML=html+'<div class="empty">Aucune idée avec tes goûts pour ce repas. Coche d\'autres aliments dans « Mes goûts », ou décoche la case pour le mode découverte.</div>';return}
    const later=mains.slice(1).map(s=>s.nom.replace(/^ton |^ta /,"le ")).join(" et ");
    html+=`<div class="slot">Pour ${slot.nom}</div>`;
    const usedSnacks=new Set();
    html+=meals.map(meal=>{
      const mi=shown.push({x:meal,moment:slot.m})-1;
      const Lk=Rk-meal.k, Lp=Rp-meal.p;
      let snack="", fin=afterText(Lk,Lp,g.kcal,g.prot,later&&(Lk>40||Lp>3)?` pour ${later}`:"");
      if(last&&(Lk>=150||Lp>=10)){
        const s=bestSnacks(Lk,Lp,1,usedSnacks)[0];
        if(s){usedSnacks.add(s.nom);const si=shown.push({x:s,moment:"collation"})-1;
          snack=`<div class="then"><div><div class="tl">Puis en collation : ${esc(s.nom)}</div><div class="items">${s.rows.map(r=>esc(r.lab)).join(" · ")}</div><div class="vals">${valsHtml(s)}</div></div><button class="plus sm" data-i="${si}" aria-label="Ajouter ${esc(s.nom)}">Ajouter</button></div>`;
          fin=afterText(Lk-s.k,Lp-s.p,g.kcal,g.prot);
        }
      }
      return `<div class="idea"><div class="head"><div><div class="t">${esc(meal.nom)}${meal.monde&&meal.orig?`<span class="tag">${esc(meal.orig)}</span>`:""}</div><div class="items">${meal.rows.map(r=>esc(r.lab)).join(" · ")}</div><div class="vals">${valsHtml(meal)}</div></div><button class="plus" data-i="${mi}" aria-label="Ajouter ${esc(meal.nom)}">Ajouter</button></div>${snack}<div class="after">${fin}</div></div>`;
    }).join("");
  }else{
    const snacks=bestSnacks(Rk,Rp,3);
    if(!snacks.length){box.innerHTML=html+'<div class="empty">Aucune collation avec tes goûts. Coche d\'autres aliments dans « Mes goûts ».</div>';return}
    html+=`<div class="slot">${mains.length?"Une collation suffit":"Pour finir ta journée"}</div>`;
    html+=snacks.map(s=>{
      const si=shown.push({x:s,moment:"collation"})-1;
      return `<div class="idea"><div class="head"><div><div class="t">${esc(s.nom)}</div><div class="items">${s.rows.map(r=>esc(r.lab)).join(" · ")}</div><div class="vals">${valsHtml(s)}</div></div><button class="plus" data-i="${si}" aria-label="Ajouter ${esc(s.nom)}">Ajouter</button></div><div class="after">${afterText(Rk-s.k,Rp-s.p,g.kcal,g.prot)}</div></div>`;
    }).join("");
  }
  box.classList.remove("all");
  const n=(html.match(/class="idea"/g)||[]).length;
  box.innerHTML=html+(n>1?`<button type="button" class="moreideas" id="moreIdeas">Voir d'autres idées (${n-1})</button>`:"");
}
$("#ideas").addEventListener("click",e=>{
  if(e.target.closest("#moreIdeas")){$("#ideas").classList.add("all");e.target.closest("#moreIdeas").remove();return}
  const b=e.target.closest(".plus"); if(!b)return;
  const o=shown[+b.dataset.i]; if(!o)return;
  const d=clone(day(cur)); d.repas=d.repas||[];
  for(const r of o.x.rows)d.repas.push(rowEntry(r,o.moment));
  save(d);
});

/* ---------- Onglet Repas : idées selon le moment, le lieu et la cuisine ---------- */
const LIEUX=[["tous","Partout"],["maison","Fait maison"],["resto","Resto"],["fastfood","Fast-food"],["boulangerie","Boulangerie"],["supermarche","Supermarché"]];
const CUISINES=[["toutes","Toutes"],["classique","Classique"],["francaise","Française"],["italienne","Italienne"],["asiatique","Asiatique"],["indienne","Indienne"],["latino","Mexicaine, latino"],["orientale","Orientale"],["africaine","Africaine"],["americaine","Américaine"],["europeenne","Européenne"]];
const LIEU_LAB=Object.fromEntries(LIEUX), CUIS_LAB=Object.fromEntries(CUISINES);
const ORIG_CUIS={"France":"francaise","France / Suisse":"francaise","France / monde":"francaise","Italie":"italienne","Inde":"indienne","Monde":"classique",
 "Japon":"asiatique","Chine":"asiatique","Thaïlande":"asiatique","Vietnam":"asiatique","Corée":"asiatique","Indonésie":"asiatique","Malaisie":"asiatique","Philippines":"asiatique","Asie du Sud-Est":"asiatique",
 "Mexique":"latino","Brésil":"latino","Argentine":"latino","Pérou":"latino","Venezuela / Colombie":"latino","Caraïbes":"latino","Antilles":"latino",
 "Maroc":"orientale","Maghreb":"orientale","Tunisie":"orientale","Liban":"orientale","Turquie":"orientale","Moyen-Orient":"orientale","Grèce / Turquie":"orientale",
 "Afrique de l'Ouest":"africaine","Sénégal":"africaine","Cameroun":"africaine","Côte d'Ivoire":"africaine","Éthiopie":"africaine","Sénégal / Mali":"africaine",
 "États-Unis":"americaine","Canada":"americaine","Hawaï":"americaine"};
const FAST_FOOD=new Set(["Fish and chips","Pulled pork burger","Burrito bœuf","Burrito poulet","Tacos mexicains bœuf","Shawarma poulet (sandwich)","Kebab assiette (viande, riz, salade)","Lahmacun","Gyros pita","Poutine","Wrap falafel","Banh mi","Bagel saumon cream cheese","Club sandwich","Poke bowl saumon"]);
const BOULANGERIE=new Set(["Club sandwich","Bagel saumon cream cheese","Piadina jambon fromage"]);
const SUPERMARCHE=new Set(["Poke bowl saumon","Bowl protéiné poulet quinoa","Wrap falafel","Bagel saumon cream cheese"]);
/* Repas « sur le pouce » : estimations moyennes, portion d'une part (elle ne change pas). */
const sp=(nom,type,lieux,cuis,k100,p100,g,m)=>({nom,type,m:m||["midi","soir"],lieux,cuis,sur:true,it:[{dish:nom,g,k100,p100,fix:1}]});
const SUR_PLACE=[
 sp("Sandwich jambon-beurre","repas",["boulangerie"],"francaise",270,12,220),
 sp("Sandwich poulet crudités","repas",["boulangerie","supermarche"],"francaise",215,11,250),
 sp("Sandwich thon crudités","repas",["boulangerie","supermarche"],"francaise",210,10,250),
 sp("Quiche lorraine","repas",["boulangerie"],"francaise",270,10,200),
 sp("Croque-monsieur","repas",["boulangerie"],"francaise",250,13,180),
 sp("Panini poulet mozzarella","repas",["boulangerie","fastfood"],"italienne",250,14,220),
 sp("Double cheeseburger","repas",["fastfood"],"americaine",270,15,170),
 sp("Burger poulet","repas",["fastfood"],"americaine",245,12,220),
 sp("Nuggets de poulet (9)","repas",["fastfood"],"americaine",260,15,160),
 sp("Tacos poulet (taille M)","repas",["fastfood"],"francaise",230,11,400),
 sp("Kebab sandwich","repas",["fastfood"],"orientale",230,12,350),
 sp("Wrap poulet croustillant","repas",["fastfood"],"americaine",240,11,200),
 sp("Pizza reine (une moitié)","repas",["fastfood","resto"],"italienne",230,11,300),
 sp("Salade composée poulet","repas",["supermarche"],"classique",120,9,350),
 sp("Poulet rôti et taboulé","repas",["supermarche"],"classique",175,12,400),
 sp("Wrap poulet (rayon frais)","repas",["supermarche"],"classique",220,11,200),
 sp("Hachis parmentier (plat préparé)","repas",["supermarche"],"francaise",125,7,400),
 sp("Croissant jambon-fromage","repas",["boulangerie"],"francaise",290,12,140,["matin"]),
 sp("Muffin œuf, bacon et fromage","repas",["fastfood"],"americaine",250,13,140,["matin"]),
 sp("Brunch œufs brouillés, pain et bacon","repas",["resto"],"americaine",220,12,350,["matin"]),
 sp("Fromage blanc et muesli (pot)","repas",["supermarche"],"classique",110,7,300,["matin"]),
 sp("Demi-sandwich jambon-beurre","collation",["boulangerie"],"francaise",270,12,110),
 sp("Skyr à boire","collation",["supermarche"],"classique",65,8.5,350),
 sp("Barre protéinée","collation",["supermarche"],"classique",360,30,60),
 sp("Sandwich triangle poulet","collation",["supermarche"],"classique",220,11,150)
];
function lieuxDe(x){
  if(x.lieux)return x.lieux;
  if(x.monde){const l=FAST_FOOD.has(x.nom)?["fastfood","resto","maison"]:["resto","maison"];if(BOULANGERIE.has(x.nom))l.push("boulangerie");if(SUPERMARCHE.has(x.nom))l.push("supermarche");return l}
  return["maison"];
}
const cuisineDe=x=>x.cuis||(x.orig?ORIG_CUIS[x.orig]||"europeenne":"classique");
var RQ={m:null,lieu:"tous",cuis:"toutes",n:8}, rqShown=[];
function rqMoment(){const n=new Date(),h=n.getHours()+n.getMinutes()/60;return(SLOTS.find(s=>h<s.fin)||SLOTS[3]).m}
function renderRepasTab(){
  if(!RQ.m)RQ.m=rqMoment();
  document.querySelectorAll("[data-rm]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.rm===RQ.m)));
  $("#rqLieu").innerHTML=LIEUX.map(([k,l])=>`<button type="button" class="rqc" data-rl="${k}" aria-pressed="${k===RQ.lieu}">${l}</button>`).join("");
  $("#rqCuis").innerHTML=CUISINES.map(([k,l])=>`<button type="button" class="rqc" data-rc="${k}" aria-pressed="${k===RQ.cuis}">${l}</button>`).join("");
  const g=objJour(cur), d=day(cur), t=tot(d), Rk=g.kcal>0?g.kcal-t.k:0, Rp=g.prot>0?g.prot-t.p:0, coll=RQ.m==="collation";
  let Tk=coll?300:650, Tp=coll?20:35;
  if(g.kcal>0&&Rk>150){
    if(coll)Tk=Math.min(Rk,450);
    else{const logged=new Set((d.repas||[]).map(r=>r.moment)), n=new Date(), h=n.getHours()+n.getMinutes()/60, W={matin:.25,midi:.35,soir:.4};
      const rest=SLOTS.filter(s=>s.main&&(s.m===RQ.m||(!logged.has(s.m)&&(cur!==TODAY||h<s.fin))));
      Tk=rest.length===1?Math.min(Rk,Math.max(500,Math.min(750,Rk*.75))):Rk*W[RQ.m]/rest.reduce((a,s)=>a+W[s.m],0)*.85}
    Tp=Rp>0?Rp*Tk/Rk:Tp;
  }
  const parts=[]; if(Rk>40)parts.push(`<b>${fmt(Rk)} kcal</b>`); if(Rp>3)parts.push(`<b>${fmt(Rp)} g</b> de protéines`);
  $("#rqNeed").innerHTML=!(g.kcal>0||g.prot>0)?"Règle tes objectifs dans Profil pour des portions adaptées.":parts.length?`Il te reste ${parts.join(" et ")}.`:"Objectifs du jour atteints ✓";
  const seen=new Set(), pool=[...IDEAS,...mondeIdeas(),...platsAimes(),...SUR_PLACE].filter(x=>{
    if(seen.has(x.nom))return false; seen.add(x.nom);
    if(coll?x.type!=="collation":x.type!=="repas"||!(x.m||["midi","soir"]).includes(RQ.m))return false;
    if(RQ.lieu!=="tous"&&!lieuxDe(x).includes(RQ.lieu))return false;
    if(RQ.cuis!=="toutes"&&cuisineDe(x)!==RQ.cuis)return false;
    return aime(x);
  });
  const Rr=Rk>0?Rk:Tk*1.5;
  const list=pool.map(x=>{const b=coll||x.sur?build(x,1):sized(x,Tk);return{x,b,s:fit(b,Tk,Tp,Rr)+jitter("rq"+RQ.m+x.nom)*.12}}).sort((a,b)=>b.s-a.s);
  rqShown=list.slice(0,RQ.n);
  $("#rqList").innerHTML=rqShown.length?rqShown.map(({x,b},i)=>{
    const tags=lieuxDe(x).slice(0,2).map(l=>LIEU_LAB[l]), c=cuisineDe(x); if(c!=="classique")tags.push(CUIS_LAB[c]);
    return`<div class="idea"><div class="head"><div><div class="t">${esc(b.nom)}</div><div class="items">${b.rows.map(r=>esc(r.lab)).join(" · ")}</div><div class="vals">${valsHtml(b)}</div><div class="rtags">${tags.map(l=>`<span class="tag">${esc(l)}</span>`).join("")}</div></div><button type="button" class="plus" data-rq="${i}" aria-label="Ajouter ${esc(b.nom)}">Ajouter</button></div></div>`}).join("")
    :`<div class="empty">Pas d'idée pour ce choix${gouts().seulement?" avec tes goûts":""}. Essaie un autre filtre.</div>`;
  $("#rqMore").hidden=list.length<=RQ.n;
}
document.querySelector(".rqm").addEventListener("click",e=>{const b=e.target.closest("[data-rm]");if(!b)return;RQ.m=b.dataset.rm;RQ.n=8;renderRepasTab()});
$("#rqLieu").addEventListener("click",e=>{const b=e.target.closest("[data-rl]");if(!b)return;RQ.lieu=b.dataset.rl;RQ.n=8;renderRepasTab()});
$("#rqCuis").addEventListener("click",e=>{const b=e.target.closest("[data-rc]");if(!b)return;RQ.cuis=b.dataset.rc;RQ.n=8;renderRepasTab()});
$("#rqMore").onclick=()=>{RQ.n+=8;renderRepasTab()};
$("#rqList").addEventListener("click",e=>{
  const b=e.target.closest("[data-rq]"); if(!b)return; const o=rqShown[+b.dataset.rq]; if(!o)return;
  snapshot(); const d=clone(day(cur)); d.repas=d.repas||[];
  for(const r of o.b.rows)d.repas.push(rowEntry(r,RQ.m));
  if(save(d))toast(`${o.b.nom} ajouté ${AU_MOMENT[RQ.m]||""}`);
});
/* Recalcule les idées quand l'heure change de créneau, même sans rien toucher. */
setInterval(()=>{if(document.visibilityState==="visible"&&cur===TODAY){renderIdeas(tot(day(cur)));renderHome()}},5*60*1000);

/* ---------- Objectifs ---------- */
$("#editGoals").onclick=()=>{$("#gfK").value=S.objectifs.kcal||"";$("#gfP").value=S.objectifs.prot||"";$("#gf").hidden=false;$("#editGoals").hidden=true;$("#gfK").focus()};
$("#gfCancel").onclick=()=>{$("#gf").hidden=true;$("#editGoals").hidden=false};
$("#gf").addEventListener("submit",e=>{
  e.preventDefault();
  S.objectifs={kcal:Math.max(0,Math.round(+$("#gfK").value||0)),prot:Math.max(0,Math.round(+$("#gfP").value||0))};
  persist(); render();
  $("#gf").hidden=true; $("#editGoals").hidden=false;
});


/* ---------- Jours sport / jours repos ---------- */
function jourSport(date){
  const l=S.activites[date]||[];
  if(l.some(a=>a.type==="repos"))return false;
  if(l.some(a=>!estPas(a)))return true;
  const p=planJour(parse(date).getDay()); return!!(p&&(p.seances||[]).length);
}
function jsActif(){const o=S.objSport;return fOn("jsport")&&!!o&&!!o.on&&+o.sport>0&&+o.repos>0}
/* Objectif du jour : celui du profil, ou celui du jour de sport / de repos. */
function objJour(date){const g=S.objectifs||{};if(!jsActif())return g;return Object.assign({},g,{kcal:jourSport(date||cur)?+S.objSport.sport:+S.objSport.repos})}
function renderJS(){
  const o=S.objSport||{}, on=!!o.on;
  $("#jsOn").checked=on; $("#jsVals").hidden=!on;
  if(!on)return;
  if(document.activeElement!==$("#jsS"))$("#jsS").value=o.sport||""; if(document.activeElement!==$("#jsR"))$("#jsR").value=o.repos||"";
  const n=[0,1,2,3,4,5,6].filter(wd=>{const p=planJour(wd);return p&&(p.seances||[]).length}).length;
  const moy=o.sport>0&&o.repos>0?(n*o.sport+(7-n)*o.repos)/7:0;
  $("#jsHint").innerHTML=n?`Ton planning a <b>${n} jour${n>1?"s":""} de sport</b> par semaine : moyenne <b class="mono">${fmt(moy)} kcal</b> par jour.`:"Ton planning sportif est vide : ajoute tes séances dans « Planning sportif » pour que l'app sache quels jours sont du sport.";
}
$("#jsOn").addEventListener("change",()=>{
  const o=Object.assign({},S.objSport), base=+(S.objectifs||{}).kcal||((besoins()||{}).kcal)||0;
  o.on=$("#jsOn").checked;
  if(o.on&&!(o.sport>0&&o.repos>0)&&base>0){o.sport=Math.round((base+200)/50)*50;o.repos=Math.round((base-200)/50)*50}
  S.objSport=o; persist(); renderJS(); render(); renderHome();
});
for(const id of["#jsS","#jsR"])$(id).addEventListener("change",()=>{
  const o=Object.assign({},S.objSport); o.sport=Math.max(0,Math.round(+$("#jsS").value||0)); o.repos=Math.max(0,Math.round(+$("#jsR").value||0));
  S.objSport=o; persist(); renderJS(); render(); renderHome();
});
/* ---------- Poids & mensurations ---------- */
const MF=[["poids","#mPoids"],["taille","#mTaille"],["bras","#mBras"],["poitrine","#mPoitrine"],["cuisse","#mCuisse"]];
function renderMesures(){
  renderProfil();
  const all=Object.values(S.mesures).filter(m=>m&&m.date).sort((a,b)=>a.date<b.date?-1:1);
  const w=all.filter(m=>+m.poids>0);
  /* Poids lissé : pour chaque pesée, moyenne des pesées des 7 derniers jours (les variations d'eau et de digestion s'effacent). */
  const sm=w.map(m=>{const d0=shift(m.date,-6);const g=w.filter(x=>x.date>=d0&&x.date<=m.date);return{date:m.date,v:g.reduce((a,x)=>a+ +x.poids,0)/g.length,raw:+m.poids}});
  const tr=$("#wTrend"); tr.hidden=true;
  if(w.length){
    const last=sm[sm.length-1], first=sm[0];
    $("#wNow").textContent=n1(last.v);
    $("#wDate").textContent=`Dernière pesée : ${n1(last.raw)} kg, ${parse(last.date).toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})}`+(w.length<3?". La moyenne devient fiable après quelques pesées.":"");
    /* Rythme par mois sur les 4 dernières semaines (au moins 7 jours d'écart) */
    const ref=sm.find(x=>x.date>=shift(last.date,-28))||first, jours=(parse(last.date)-parse(ref.date))/864e5;
    if(jours>=7){
      const rate=(last.v-ref.v)/jours*30, obj=(S.profil||{}).objectif||"masse";
      const [lo,hi]=objInfo(obj).rythme;
      const ok=rate>=lo&&rate<=hi;
      tr.hidden=false; tr.className="trend "+(ok?"ok":"warn");
      tr.textContent=`${sgn(rate)} kg / mois · ${ok?"dans la cible":rate<lo?"plus lent que prévu":"plus rapide que prévu"}`;
    }
    $("#wDeltas").innerHTML=sm.length>2?`<span class="delta"><b>${sgn(last.v-first.v)} kg</b> depuis le début (${dShort(first.date)})</span>`:"";
  }else{$("#wNow").textContent="—";$("#wDate").textContent="Aucune pesée pour l'instant.";$("#wDeltas").innerHTML=""}
  const pts=sm.slice(-30);
  const ry=rythme(sm), cib=S.cible&&+S.cible.kg>0?+S.cible.kg:0;
  if(pts.length<2){$("#wChart").innerHTML='<div class="hint">Ajoute au moins deux pesées pour voir la courbe.</div>'}
  else{
    const W=360,H=170,L=34,R=40,T=14,B=24;
    /* Tendance : la moyenne lissée prolongée d'un mois au rythme des 4 dernières semaines. */
    const lastP=pts[pts.length-1], proj=ry&&ry.j>=14?{date:shift(lastP.date,30),v:lastP.v+ry.rate}:null;
    const t0=parse(pts[0].date).getTime(), t1=parse((proj||lastP).date).getTime();
    const vs=pts.flatMap(p=>[p.v,p.raw]); if(proj)vs.push(proj.v); const cibOk=cib&&Math.abs(cib-lastP.v)<=5; if(cibOk)vs.push(cib);
    let lo=Math.min(...vs), hi=Math.max(...vs);
    const pad=Math.max(.5,(hi-lo)*.15); lo=Math.floor((lo-pad)*2)/2; hi=Math.ceil((hi+pad)*2)/2;
    const x=d=>L+(t1>t0?(parse(d).getTime()-t0)/(t1-t0):.5)*(W-L-R);
    const y=v=>T+(hi-v)/(hi-lo)*(H-T-B);
    let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Évolution du poids : pesées et moyenne sur 7 jours">`;
    for(const tv of[lo,(lo+hi)/2,hi])s+=`<line class="grid" x1="${L}" x2="${W-R}" y1="${y(tv)}" y2="${y(tv)}"/><text class="axis" x="${L-6}" y="${y(tv)+3}" text-anchor="end">${n1(tv)}</text>`;
    const raw=pts.map((p,i)=>(i?"L":"M")+x(p.date).toFixed(1)+" "+y(p.raw).toFixed(1)).join(" ");
    const path=pts.map((p,i)=>(i?"L":"M")+x(p.date).toFixed(1)+" "+y(p.v).toFixed(1)).join(" ");
    s+=`<path d="${raw}" fill="none" stroke="var(--muted)" stroke-opacity=".55" stroke-width="1.3" stroke-dasharray="3 3"/>`;
    if(pts.length<=20)pts.forEach(p=>{s+=`<circle cx="${x(p.date)}" cy="${y(p.raw)}" r="2.2" fill="var(--muted)" fill-opacity=".6"/>`});
    s+=`<path class="area" d="${path} L${x(pts[pts.length-1].date).toFixed(1)} ${H-B} L${x(pts[0].date).toFixed(1)} ${H-B} Z"/><path class="line" d="${path}"/>`;
    const e=pts[pts.length-1];
    if(cibOk)s+=`<line class="cible" x1="${L}" x2="${W-R}" y1="${y(cib)}" y2="${y(cib)}"/><text class="ciblelab" x="${L+4}" y="${y(cib)-4}">cible ${n1(cib)}</text>`;
    if(proj)s+=`<path class="proj" d="M${x(e.date).toFixed(1)} ${y(e.v).toFixed(1)} L${x(proj.date).toFixed(1)} ${y(proj.v).toFixed(1)}"/><text class="endlab" x="${x(proj.date)}" y="${y(proj.v)+(proj.v>=e.v?-8:14)}" text-anchor="end">≈ ${n1(proj.v)}</text>`;
    s+=`<circle class="end" cx="${x(e.date)}" cy="${y(e.v)}" r="4.5"/><text class="endlab" x="${proj?x(e.date):x(e.date)+7}" y="${proj?y(e.v)+(proj.v>=e.v?16:-9):y(e.v)+4}" ${proj?'text-anchor="middle"':""}>${n1(e.v)}</text>`;
    s+=`<text class="axis" x="${L}" y="${H-6}">${dShort(pts[0].date)}</text><text class="axis" x="${W-R}" y="${H-6}" text-anchor="end">${proj?"dans 1 mois":dShort(e.date)}</text></svg>`;
    $("#wChart").innerHTML=s+`<div class="hint">Pointillés : tes pesées. Trait plein : la moyenne sur 7 jours.${proj?" Tirets : ta tendance si tu gardes ce rythme un mois de plus.":""}${cibOk?" Ligne verte : ta cible.":""}</div>`;
  }
  renderAjust(sm); renderCible(sm); renderMens();
  if(!all.length){$("#mHist").innerHTML='<div class="hint">Tes mesures apparaîtront ici, de la plus récente à la plus ancienne.</div>';return}
  /* Les colonnes de mensurations n'apparaissent que si au moins une a été notée. */
  const tours=[["taille","Taille"],["bras","Bras"],["poitrine","Poitrine"],["cuisse","Cuisse"]].filter(([k])=>all.some(m=>+m[k]>0));
  let t='<div class="tblwrap"><table><thead><tr><th>Date</th><th>Poids</th><th>Δ</th>'+tours.map(x=>`<th>${x[1]}</th>`).join("")+'<th></th></tr></thead><tbody>';
  for(const m of all.slice().reverse().slice(0,30)){
    const i=w.findIndex(x=>x.date===m.date), pv=i>0?w[i-1]:null;
    const c=k=>+m[k]>0?n1(+m[k]):"–";
    t+=`<tr><td>${dShort(m.date)}</td><td>${c("poids")}</td><td class="dl">${pv?sgn(m.poids-pv.poids):""}</td>${tours.map(([k])=>`<td>${c(k)}</td>`).join("")}<td><button class="del" data-d="${esc(m.date)}" aria-label="Supprimer la mesure du ${dShort(m.date)}">×</button></td></tr>`;
  }
  $("#mHist").innerHTML=t+"</tbody></table></div>";
}
$("#mDate").value=TODAY; $("#mDate").max=TODAY;
try{const v=localStorage.getItem("pdms-ui-mensurations");$("#mMore").open=v?v==="1":Object.values(S.mesures).some(m=>m&&(m.taille||m.bras||m.poitrine||m.cuisse))}catch(e){}
$("#mMore").addEventListener("toggle",()=>{try{localStorage.setItem("pdms-ui-mensurations",$("#mMore").open?"1":"0")}catch(e){}});
$("#mf").addEventListener("submit",e=>{
  e.preventDefault();
  const date=$("#mDate").value||TODAY;
  const next=Object.assign({},S.mesures[date]||{},{date});
  let any=false;
  for(const[k,sel]of MF){const v=parseFloat(String($(sel).value).replace(",","."));if(v>0){next[k]=Math.round(v*10)/10;any=true}}
  if(!any){say("#mStatus","Remplis au moins une valeur.","err");return}
  const before=S.mesures[date]; S.mesures[date]=next;
  if(!persist()){if(before)S.mesures[date]=before;else delete S.mesures[date];say("#mStatus","Pas enregistré : stockage plein ou bloqué.","err");return}
  renderMesures(); renderActivites(); say("#mStatus","Mesure enregistrée ✓","ok"); MF.forEach(([,sel])=>$(sel).value="");
});
$("#mHist").addEventListener("click",e=>{
  const b=e.target.closest(".del"); if(!b)return;
  snapshot(); delete S.mesures[b.dataset.d]; persist(); renderMesures(); toast("Mesure supprimée");
});

/* ---------- Profil, IMC et besoins ---------- */
const OBJ_LABEL={perte:"perte de poids",seche:"sèche",maintien:"maintien",masse:"prise de masse sèche",masseClassique:"prise de masse"};
/* Objectifs : facteur appliqué à la dépense, protéines par kg, rythme conseillé (kg par mois). */
const OBJS={
  perte:{f:.8,prot:2,rythme:[-3,-1],deficit:true},
  seche:{f:.85,prot:2.2,rythme:[-2,-.5],deficit:true},
  maintien:{f:1,prot:1.6,rythme:[-.5,.5]},
  masse:{f:1.1,prot:2,rythme:[.2,.6],surplus:true},
  masseClassique:{f:1.2,prot:1.8,rythme:[.5,1.5],surplus:true}
};
function objInfo(o){return OBJS[o]||OBJS.masse}
function dernierPoids(avant){
  const w=Object.values(S.mesures).filter(m=>m&&+m.poids>0&&(!avant||m.date<=avant)).sort((a,b)=>a.date<b.date?-1:1);
  const all=w.length?w:Object.values(S.mesures).filter(m=>m&&+m.poids>0).sort((a,b)=>a.date<b.date?-1:1);
  return all.length?all[all.length-1]:null;
}
/* Moyenne quotidienne des activités notées sur les 14 derniers jours (au moins 7 jours, pour qu'une seule séance ne gonfle pas le calcul). */
function activiteMoyenne(){
  if(typeof planActif==="function"&&planActif()){
    /* Avec un planning : chaque jour des 14 derniers compte le prévu, remplacé par ce qui a été noté ce jour-là. */
    const w=dernierPoids(), kg=w?+w.poids:0; let sum=0;
    for(let i=0;i<14;i++)sum+=activiteJour(shift(TODAY,-i),kg);
    return{avg:sum/14,jours:14,aucune:false,plan:true};
  }
  const dates=Object.keys(S.activites).filter(d=>(S.activites[d]||[]).length).sort();
  if(!dates.length)return{avg:0,jours:0,aucune:true};
  const depuis=Math.round((parse(TODAY)-parse(dates[0]))/864e5)+1;
  const n=Math.max(7,Math.min(14,depuis));
  let sum=0;for(let i=0;i<n;i++)for(const a of S.activites[shift(TODAY,-i)]||[])sum+=+a.kcal||0;
  return{avg:sum/n,jours:n,aucune:false};
}
/* Poids lissé : moyenne des pesées des 7 derniers jours à chaque pesée. */
function lisse(){
  const w=Object.values(S.mesures).filter(m=>m&&+m.poids>0).sort((a,b)=>a.date<b.date?-1:1);
  return w.map(m=>{const d0=shift(m.date,-6);const g=w.filter(x=>x.date>=d0&&x.date<=m.date);return{date:m.date,v:g.reduce((a,x)=>a+ +x.poids,0)/g.length}});
}
/* Dépense réelle sur les 4 dernières semaines : apports moyens moins l'énergie stockée ou perdue (7 700 kcal par kg). */
function depenseReelle(){
  const fin=shift(TODAY,-1), debut=shift(TODAY,-28), jours=[];
  for(let d=debut;d<=fin;d=shift(d,1)){const j=S.jours[d];if(j&&(j.repas||[]).length>=2){const t=tot(j);if(t.k>=800)jours.push(t.k)}}
  const sm=lisse().filter(x=>x.date>=shift(debut,-3)&&x.date<=TODAY);
  const span=sm.length>=2?(parse(sm[sm.length-1].date)-parse(sm[0].date))/864e5:0;
  if(jours.length<10||sm.length<3||span<14)return{ok:false,jours:jours.length,pesees:sm.length,span};
  const avg=jours.reduce((a,x)=>a+x,0)/jours.length, delta=sm[sm.length-1].v-sm[0].v;
  return{ok:true,tdee:avg-delta*7700/span,avg,delta,jours:jours.length,span:Math.round(span)};
}
function besoins(){
  const pr=S.profil||{}, w=dernierPoids(), kg=w?+w.poids:0, h=+pr.taille||0, age=+pr.age||0;
  if(!(kg>0&&h>0))return kg>0||h>0?{manque:true,kg,h}:null;
  const imc=kg/((h/100)**2);
  if(!(age>0))return{imc,kg,h,manque:true};
  /* Métabolisme de base : formule de Mifflin-St Jeor */
  const mb=10*kg+6.25*h-5*age+(pr.sexe==="f"?-161:5);
  const quot=mb*1.2, act=activiteMoyenne(), tdeeF=quot+act.avg;
  const dr=depenseReelle(), mesure=dr.ok&&dr.tdee>=mb*1.05&&dr.tdee<=mb*2.6, tdee=mesure?dr.tdee:tdeeF;
  const obj=pr.objectif||"masse";
  const oi=objInfo(obj);
  let kcal=tdee*oi.f;
  if(oi.deficit)kcal=Math.max(kcal,pr.sexe==="f"?1200:1500,mb);
  kcal=Math.round(kcal/50)*50;
  const prot=Math.round(kg*oi.prot/5)*5;
  return{imc,kg,h,age,mb,quot,act,tdee,tdeeF,dr,mesure,obj,kcal,prot,date:w.date};
}
function imcCat(v){
  if(v<18.5)return["Maigreur","warn"];if(v<25)return["Corpulence normale","ok"];if(v<30)return["Surpoids","warn"];
  if(v<35)return["Obésité modérée","warn"];if(v<40)return["Obésité sévère","warn"];return["Obésité morbide","warn"];
}
function renderProfil(){
  const pr=S.profil||{};
  if(document.activeElement===null||!$("#pf").contains(document.activeElement)){
    $("#pSexe").value=pr.sexe||"h"; $("#pAge").value=pr.age||""; $("#pTaille").value=pr.taille||""; $("#pObj").value=pr.objectif||"masse";
  }
  const b=besoins(), box=$("#pRes");
  renderSport(); renderBan(b); renderComplProfil(); renderNiveau(); renderCompte();
  if(!b){box.innerHTML='<div class="hint">Renseigne ton âge et ta taille, et ajoute une pesée plus bas : l\'app calcule ton IMC et tes besoins en calories et protéines.</div>';return}
  let h="";
  if(b.imc){
    const [cat,cls]=imcCat(b.imc), pos=Math.min(100,Math.max(0,(b.imc-15)/(40-15)*100));
    h+=`<div><div class="eyebrow">IMC</div><div class="imc"><span class="big">${n1(b.imc)}</span><span class="chip2 ${cls}">${cat}</span></div></div>
      <div class="scale" aria-hidden="true"><i style="left:${pos}%"></i></div><div class="scalelab"><span style="left:0">15</span><span style="left:14%">18,5</span><span style="left:40%">25</span><span style="left:60%">30</span><span style="left:100%">40</span></div>
      <div class="hint">Calculé avec ${n1(b.kg)} kg (pesée du ${dShort(b.date||TODAY)}) et ${b.h} cm. L'IMC ne fait pas la différence entre muscle et graisse : avec beaucoup de muscle, il peut sortir élevé.${b.age&&b.age<18?" Avant 18 ans, l'IMC se lit avec des courbes de croissance, pas ces seuils.":""}</div>`;
  }
  if(b.manque){
    h+=`<div class="hint">${!b.kg?"Ajoute une pesée plus bas":!b.h?"Renseigne ta taille":"Renseigne ton âge"} pour avoir tes besoins en calories.</div>`;
    box.innerHTML=h; return;
  }
  const g=S.objectifs||{};
  h+=`<div class="kv">
      <span>Métabolisme de base</span><span>${fmt(b.mb)} kcal</span>
      <span>Vie quotidienne</span><span>${fmt(b.quot)} kcal</span>
      <span>Activité physique</span><span>${b.act.aucune?"–":"+"+fmt(b.act.avg)+" kcal"}</span>
      <small class="sub2">${b.act.aucune?"Aucune activité notée : remplis ton planning sportif plus bas ou note tes séances dans Ajouter.":b.act.plan?`Moyenne par jour sur 14 jours : ton planning sportif, remplacé par tes séances notées les jours où tu en as noté.`:`Moyenne par jour sur les ${b.act.jours} derniers jours.`}</small>
      ${fOn("detail")?`<span>Dépense estimée (formules)</span><span>${fmt(b.tdeeF)} kcal</span>`:""}
      <span>Dépense mesurée</span><span>${b.dr.ok?fmt(b.dr.tdee)+" kcal":"–"}</span>
      <small class="sub2">${b.dr.ok?`Sur ${b.dr.jours} jours de repas notés et ${b.dr.span} jours de pesées : ${fmt(b.dr.avg)} kcal mangées en moyenne, poids ${sgn(b.dr.delta)} kg.${b.mesure?"":" Résultat hors des valeurs plausibles : l'app garde les formules (vérifie que tes repas sont bien tous notés)."}`
        :`Pour la mesurer : au moins 10 jours de repas complets sur 4 semaines (${b.dr.jours} pour l'instant) et des pesées sur au moins 2 semaines (${Math.round(b.dr.span)} jours pour l'instant).`}</small>
      <span><b>Dépense utilisée</b></span><span><b>${fmt(b.tdee)} kcal/jour</b></span>
    </div>`;
  const txt={perte:"Déficit d'environ 20 % : vise une perte d'environ 0,5 kg par semaine.",
    seche:"Déficit d'environ 15 % et protéines hautes : vise −0,5 à −2 kg par mois pour perdre du gras sans perdre de muscle.",
    maintien:"Calories égales à ta dépense : ton poids devrait rester stable.",
    masse:"Léger surplus d'environ 10 % : vise +0,25 à +0,5 kg par mois pour prendre surtout du muscle.",
    masseClassique:"Surplus d'environ 20 % : vise +0,5 à +1,5 kg par mois. Tu prends plus vite, avec un peu plus de gras qu'en prise de masse sèche."}[b.obj];
  let warn="";
  if(objInfo(b.obj).deficit&&b.imc<18.5)warn="Ton IMC est déjà bas : perdre du poids n'est pas conseillé. Parles-en à un médecin avant.";
  else if(b.obj==="perte"&&b.imc<20)warn="Ton IMC est dans le bas de la normale : une perte de poids n'est pas forcément utile.";
  else if(b.obj==="masseClassique"&&b.imc>=25&&b.imc<30)warn="Avec cet IMC, une prise de masse sèche (surplus plus léger) limite la prise de gras.";
  else if(objInfo(b.obj).surplus&&b.imc>=30)warn="Avec cet IMC, une perte de poids ou une recomposition (maintien + musculation) est en général plus adaptée qu'un surplus.";
  const deja=g.kcal===b.kcal&&g.prot===b.prot;
  h+=`<div class="reco"><div class="t">Recommandé pour : ${OBJ_LABEL[b.obj]}</div>
      <div class="v"><span class="k">${fmt(b.kcal)} kcal</span> · <span class="p">${b.prot} g de protéines</span></div><div class="hint" style="margin-top:-4px">par jour</div>
      <div class="hint">${txt} Protéines : ${String(objInfo(b.obj).prot).replace(".",",")} g par kg de poids.${b.mesure?" Calculé à partir de ta dépense mesurée, plus fiable que les formules.":""}</div>
      ${warn?`<div class="warnbox">${warn}</div>`:""}
      <button type="button" class="${deja?"ghost":"add"}" id="pApply" ${deja?"disabled":""}>${deja?"Ce sont déjà tes objectifs ✓":"Utiliser comme objectifs"}</button>
      ${!deja&&(g.kcal||g.prot)?`<div class="hint">Tes objectifs actuels : ${fmt(g.kcal||0)} kcal · ${g.prot||0} g.</div>`:""}
    </div>
    <div class="hint">Estimations à partir de formules moyennes (Mifflin-St Jeor). Ajuste selon l'évolution réelle de ton poids sur 2 à 3 semaines.</div>`;
  box.innerHTML=h;
}
$("#pf").addEventListener("submit",e=>{
  e.preventDefault();
  S.profil={sexe:$("#pSexe").value,age:Math.round(+$("#pAge").value)||null,taille:Math.round(+$("#pTaille").value)||null,objectif:$("#pObj").value};
  persist(); document.activeElement&&document.activeElement.blur&&document.activeElement.blur(); renderProfil();
});
$("#pObj").addEventListener("change",()=>{S.profil=Object.assign({},S.profil,{objectif:$("#pObj").value});persist();renderProfil()});
$("#pRes").addEventListener("click",e=>{
  if(!e.target.closest("#pApply"))return;
  const b=besoins(); if(!b||!b.kcal)return;
  S.objectifs={kcal:b.kcal,prot:b.prot}; persist(); render(); renderProfil();
});
/* Bandeau : la recommandation s'écarte des objectifs (planning ou poids qui change). « Plus tard » le cache jusqu'au prochain changement. */
function renderBan(b){
  const ban=$("#pBan"), g=S.objectifs||{};
  const ecart=b&&!b.manque&&b.kcal&&g.kcal>0&&(Math.abs(g.kcal-b.kcal)>100||Math.abs((g.prot||0)-b.prot)>=10);
  const cle=b&&b.kcal?b.kcal+"/"+b.prot:"";
  if(!ecart||S.recoVue===cle){ban.hidden=true;ban.innerHTML="";return}
  ban.hidden=false;
  ban.innerHTML=`<div class="t">${planActif()?"Ton planning a changé tes besoins":"Tes besoins ont changé"}</div>
    <p>Recommandé : <b>${fmt(b.kcal)} kcal · ${b.prot} g</b>. Tes objectifs actuels : ${fmt(g.kcal)} kcal · ${g.prot||0} g.</p>
    <div class="r"><button type="button" class="ok" id="banOk">Mettre à jour</button><button type="button" class="later" id="banLater">Plus tard</button></div>`;
}
$("#pBan").addEventListener("click",e=>{
  const b=besoins(); if(!b||!b.kcal)return;
  if(e.target.closest("#banOk")){snapshot();S.objectifs={kcal:b.kcal,prot:b.prot};persist();render();renderProfil();toast(`Objectifs : ${fmt(b.kcal)} kcal · ${b.prot} g`)}
  else if(e.target.closest("#banLater")){S.recoVue=b.kcal+"/"+b.prot;persist();renderBan(b)}
});

/* ---------- Activité physique ---------- */
/* Valeurs MET (Compendium des activités physiques) pour légère / modérée / intense. Dépense nette = (MET - 1) x poids x durée,
   le métabolisme de repos étant déjà compté dans la « vie quotidienne ». */
const ACTS=[
 ["muscu","Musculation",[3.5,5,6]],["course","Course à pied",[8,9.8,11.5]],["velo","Vélo",[4,6.8,10]],["marche","Marche (nombre de pas)",[2.8,3.5,5]],
 ["natation","Natation",[5.8,7,9.8]],["foot","Football",[7,8,10]],["hand","Handball",[6,8,12]],["basket","Basket",[4.5,6.5,8]],["rugby","Rugby",[6.3,8.3,10]],
 ["volley","Volley",[3,4,8]],["tennis","Tennis / padel",[5,7.3,8]],["badminton","Badminton",[4.5,5.5,7]],["squash","Squash",[7.3,9,12]],["pingpong","Ping-pong",[3,4,5]],
 ["corde","Corde à sauter",[8.3,11,12.3]],["calisthenics","Poids du corps / street workout",[3.8,5,8]],["pilates","Pilates",[2.8,3,3.8]],
 ["roller","Roller / skate",[5,7.5,9.8]],["ski","Ski / snowboard",[4.3,5.3,8]],["surf","Surf",[3,4,5]],["aviron","Aviron / kayak",[3.5,5.8,12]],
 ["equitation","Équitation",[3.8,5.5,7.3]],["golf","Golf",[3.5,4.3,4.8]],
 ["combat","Boxe / sports de combat",[5.5,7.8,10.3]],["hiit","HIIT / CrossFit",[6,8,10]],["cardio","Cardio en salle (elliptique, rameur…)",[5,7,8.5]],
 ["danse","Danse",[4.5,6,7.8]],["escalade","Escalade",[5.8,7.5,8]],["rando","Randonnée",[5.3,6,7.8]],["yoga","Yoga / étirements",[2.5,3,4]],
 ["travail","Travail physique / déménagement",[3,4.5,6]],["autre","Autre (calories à la main)",null]
];
let aManual=false;
function aPoids(){const w=dernierPoids(cur);return w?+w.poids:0}
/* Marche au nombre de pas : longueur de pas ≈ 41,4 % de la taille, coût net de la marche ≈ 0,5 kcal par kg et par km (équations ACSM).
   Les 3 000 premiers pas de la journée sont déjà comptés dans la « vie quotidienne » du profil. */
const PAS_BASE=3000;
function foulee(){const t=+(S.profil||{}).taille;return t>0?t*.414/100:.75}
function pasKcal(pas,kg){const km=Math.max(0,pas-PAS_BASE)*foulee()/1000;return{km,kcal:.5*kg*km,kmTot:pas*foulee()/1000}}
function aCalc(){
  const a=ACTS.find(x=>x[0]===$("#aType").value), i=+$("#aInt").value, m=+$("#aMin").value, kg=aPoids();
  const marche=!!a&&a[0]==="marche";
  $("#aPasL").hidden=!marche; $("#aIntL").hidden=marche; $("#aMinL").hidden=marche;
  if(marche){
    const pas=Math.round(+$("#aPas").value)||0;
    if(!kg){$("#aCalc").textContent="Ajoute une pesée (Poids et mensurations) pour calculer la dépense.";if(!aManual)$("#aK").value="";return}
    const r=pasKcal(pas,kg), t=+(S.profil||{}).taille;
    $("#aCalc").innerHTML=pas>0
      ?`${fmt(pas)} pas ≈ <b>${n1(r.kmTot)} km</b> (pas de ${Math.round(foulee()*100)} cm${t?"":", taille non renseignée"}). Les ${fmt(PAS_BASE)} premiers pas sont déjà comptés dans ta vie quotidienne.`
      :`Tape le total de pas de la journée (app Santé de l'iPhone). Les ${fmt(PAS_BASE)} premiers sont déjà comptés dans ta vie quotidienne.`;
    if(!aManual)$("#aK").value=pas>0?Math.round(r.kcal):"";
    return;
  }
  if(!a||!a[2]){$("#aCalc").textContent="Tape les calories dépensées (par exemple celles de ta montre).";return}
  if(!kg){$("#aCalc").textContent="Ajoute une pesée (Poids et mensurations) pour calculer la dépense.";if(!aManual)$("#aK").value="";return}
  const per=(a[2][i]-1)*kg/60;
  $("#aCalc").innerHTML=`<b>${fmt(per*60)}</b> kcal par heure pour ${n1(kg)} kg`;
  if(!aManual)$("#aK").value=m>0?Math.round(per*m):"";
}
function renderActivites(){
  const l=S.activites[cur]||[], tot=l.reduce((s,a)=>s+(+a.kcal||0),0);
  renderAPlan();
  $("#aTot").textContent=fmt(tot)+" kcal";
  $("#aList").innerHTML=l.length?l.map((a,i)=>`<div class="row"><div class="name">${esc(a.label)}<small>${a.pas?fmt(a.pas)+" pas":a.minutes?(+a.minutes||0)+" min":""}${a.intensite!=null&&a.type!=="autre"&&!a.pas?" · "+["légère","modérée","intense"][a.intensite]:""}${a.auto?" · noté automatiquement":""}</small></div><span class="v k">${fmt(+a.kcal||0)}</span><span class="v"></span><button class="del" data-ai="${i}" aria-label="Supprimer ${esc(a.label)}">×</button></div>`).join("")
    :'<div class="hint">Aucune activité ce jour-là.</div>';
  const m=activiteMoyenne();
  $("#aAvg").textContent=m.aucune?"La moyenne de tes activités sert à calculer ta dépense dans ton profil.":`Moyenne : ${fmt(m.avg)} kcal par jour sur les ${m.jours} derniers jours, utilisée pour calculer ta dépense dans ton profil.`;
  aCalc();
}
$("#aType").innerHTML=ACTS.map(a=>`<option value="${a[0]}">${esc(a[1])}</option>`).join("");
for(const id of["#aType","#aInt","#aMin","#aPas"])for(const ev of["input","change"])$(id).addEventListener(ev,()=>{if(id==="#aType"||id==="#aInt")aManual=false;aCalc()});
$("#aK").addEventListener("input",()=>{aManual=true});
$("#af").addEventListener("submit",e=>{
  e.preventDefault(); aCalc();
  const a=ACTS.find(x=>x[0]===$("#aType").value), m=Math.round(+$("#aMin").value)||0, k=Math.round(+$("#aK").value)||0;
  const l=(S.activites[cur]||[]).slice();
  if(a[0]==="marche"){
    const pas=Math.round(+$("#aPas").value)||0;
    if(!pas){say("#aStatus","Tape ton nombre de pas de la journée.","err");return}
    /* Un seul total de pas par jour : une nouvelle saisie remplace la précédente. */
    const i=l.findIndex(x=>x.type==="marche"&&x.pas), item={type:"marche",label:"Marche",pas,minutes:0,kcal:k};
    const remplace=i>=0; if(remplace)l[i]=item; else l.push(item);
    S.activites[cur]=l;
    if(!persist()){say("#aStatus","Pas enregistré : stockage plein ou bloqué.","err");return}
    $("#aPas").value="";$("#aK").value="";aManual=false;
    renderActivites(); renderProfil(); renderProgAct(); say("#aStatus",remplace?"Pas de la journée mis à jour ✓":"Pas ajoutés ✓","ok");
    return;
  }
  if(!k){say("#aStatus",a&&a[2]?"Indique une durée (et une pesée) pour estimer la dépense.":"Tape les calories dépensées.","err");return}
  l.push({type:a[0],label:a[1].replace(/ \(.*\)$/,""),intensite:+$("#aInt").value,minutes:m,kcal:k});
  S.activites[cur]=l;
  if(!persist()){say("#aStatus","Pas enregistré : stockage plein ou bloqué.","err");return}
  $("#aMin").value="";$("#aK").value="";aManual=false;
  renderActivites(); renderProfil(); renderProgAct(); say("#aStatus","Activité ajoutée ✓","ok");
});
$("#aList").addEventListener("click",e=>{
  const b=e.target.closest("[data-ai]"); if(!b)return;
  snapshot(); const l=(S.activites[cur]||[]).slice(); const a=l.splice(+b.dataset.ai,1)[0];
  if(l.length)S.activites[cur]=l; else delete S.activites[cur];
  persist(); renderActivites(); renderProfil(); renderProgAct(); toast(`${a?a.label:"Activité"} supprimée`);
});

/* ---------- Planning sportif ----------
   S.planSport = { "1": {seances:[{type,minutes,intensite}], pas:8000}, … } avec la clé = jour de la semaine (0 = dimanche).
   La dépense prévue sert pour les jours sans activité notée ; une séance notée remplace les séances prévues de ce jour,
   des pas notés remplacent les pas prévus. */
const JOURS=[[1,"Lundi"],[2,"Mardi"],[3,"Mercredi"],[4,"Jeudi"],[5,"Vendredi"],[6,"Samedi"],[0,"Dimanche"]];
const SP_ACTS=()=>ACTS.filter(a=>a[2]&&a[0]!=="marche");
function planJour(wd){const p=(S.planSport||{})[wd];return p&&(((p.seances||[]).length)||+p.pas>0)?p:null}
function planActif(){return fOn("sport")&&JOURS.some(([w])=>planJour(w))}
function seanceKcal(x,kg){const a=ACTS.find(y=>y[0]===x.type);if(!a||!a[2]||!kg)return 0;return Math.round((a[2][x.intensite==null?1:+x.intensite]-1)*kg*(+x.minutes||0)/60)}
function planKcal(p,kg){
  if(!p||!kg)return{s:0,pas:0,tot:0};
  const sk=(p.seances||[]).reduce((t,x)=>t+seanceKcal(x,kg),0), pk=+p.pas>0?Math.round(pasKcal(+p.pas,kg).kcal):0;
  return{s:sk,pas:pk,tot:sk+pk};
}
const estPas=a=>a.type==="marche"&&a.pas;
function activiteJour(date,kg){
  const l=S.activites[date]||[], sports=l.filter(a=>!estPas(a)), pas=l.filter(estPas);
  const pk=fOn("sport")?planKcal(planJour(parse(date).getDay()),kg):{s:0,pas:0}, som=x=>x.reduce((t,a)=>t+(+a.kcal||0),0);
  return(sports.length?som(sports):pk.s)+(pas.length?som(pas):pk.pas);
}
const actNom=t=>{const a=ACTS.find(x=>x[0]===t);return a?a[1].replace(/ \(.*\)$/,""):t};
const INT=["légère","modérée","intense"];
function spKg(){const w=dernierPoids();return w?+w.poids:0}
function renderSport(){
  renderSemaines();
  const kg=spKg(); let tot=0;
  $("#spKg").textContent=kg?`pour ${n1(kg)} kg`:"";
  $("#spHint").textContent=!planActif()?"Touche un jour pour y mettre tes séances et tes pas habituels : ta dépense et tes objectifs en tiennent compte.":!kg?"Ajoute une pesée (Progrès) pour calculer la dépense.":"";
  $("#spList").innerHTML=JOURS.map(([w,nom])=>{
    const p=planJour(w), se=p?p.seances||[]:[], k=planKcal(p,kg); tot+=k.tot;
    const titre=se.length?se.map(x=>`<b>${esc(actNom(x.type))}</b> ${+x.minutes||0} min`).join(" + "):(p?"Repos":"Rien de prévu");
    const sous=[se.length===1?INT[se[0].intensite==null?1:se[0].intensite]:"",p&&+p.pas>0?fmt(p.pas)+" pas":""].filter(Boolean).join(" · ");
    return`<button type="button" class="spday${se.length?" on":""}" data-spd="${w}" aria-label="Modifier le ${nom.toLowerCase()}"><span class="c">${nom[0]}</span><span class="t${se.length?"":" repos"}">${titre}${sous?`<small>${sous}</small>`:""}</span><span class="k">${p&&kg?fmt(k.tot):""}</span></button>`;
  }).join("");
  $("#spTot").innerHTML=planActif()&&kg?`<div>Semaine<b>${fmt(tot)} kcal</b></div><div>Moyenne par jour<b>+${fmt(tot/7)} kcal</b></div>`:"";
}
let spDraft=null;
/* Réécrit seulement si le contenu change : sinon le « change » du champ pas (au moment du tap) remplacerait le bouton touché. */
function setH(sel,h){const e=$(sel);if(e._h!==h){e._h=h;e.innerHTML=h}}
function spOpen(w){
  const p=(S.planSport||{})[w]||{};
  spDraft={w,seances:(p.seances||[]).map(x=>({...x})),pas:+p.pas||0,copie:new Set()};
  $("#spView").hidden=true; $("#spEd").hidden=false;
  $("#spEdTitle").textContent=JOURS.find(j=>j[0]===w)[1];
  $("#spPas").value=spDraft.pas||""; $("#spMin").value="";
  renderSpEd(); $("#spCard").scrollIntoView({block:"start",behavior:"smooth"});
}
function spClose(){spDraft=null;$("#spEd").hidden=true;$("#spView").hidden=false;renderSport()}
function renderSpEd(){
  if(!spDraft)return;
  const kg=spKg(), d=spDraft;
  d.pas=Math.max(0,Math.round(+$("#spPas").value)||0);
  setH("#spSeances",d.seances.length?d.seances.map((x,i)=>`<div class="row"><div class="name">${esc(actNom(x.type))}<small>${+x.minutes||0} min · ${INT[x.intensite==null?1:x.intensite]}</small></div><span class="v k">${kg?fmt(seanceKcal(x,kg)):""}</span><span class="v"></span><button type="button" class="del" data-spx="${i}" aria-label="Retirer ${esc(actNom(x.type))}">×</button></div>`).join("")
    :'<div class="hint">Aucune séance : jour de repos.</div>');
  const pk=d.pas>0&&kg?pasKcal(d.pas,kg):null;
  $("#spPasCalc").innerHTML=d.pas>0?(kg?`≈ ${n1(pk.kmTot)} km · <b>${fmt(pk.kcal)} kcal</b> (les ${fmt(PAS_BASE)} premiers pas sont déjà comptés dans ta vie quotidienne)`:"Ajoute une pesée pour calculer la dépense."):"Ton total de pas habituel ce jour-là (app Santé de l'iPhone).";
  const k=planKcal(d,kg);
  $("#spEdK").innerHTML=kg?`Dépense prévue <b>${fmt(k.tot)} kcal</b>`:"";
  const a=ACTS.find(y=>y[0]===$("#spType").value), m=+$("#spMin").value;
  $("#spAddS").textContent="+ Ajouter la séance"+(a&&m>0&&kg?` ≈ ${fmt(seanceKcal({type:a[0],minutes:m,intensite:+$("#spInt").value},kg))} kcal`:"");
  setH("#spCopy",JOURS.map(([w,nom])=>`<button type="button" data-spc="${w}" aria-label="${w===d.w?nom+" (ce jour)":"Copier sur "+nom.toLowerCase()}" aria-pressed="${d.copie.has(w)}" ${w===d.w?"disabled":""}>${nom[0]}</button>`).join(""));
}
$("#spType").innerHTML=SP_ACTS().map(a=>`<option value="${a[0]}">${esc(a[1])}</option>`).join("");
$("#spList").addEventListener("click",e=>{const b=e.target.closest("[data-spd]");if(b)spOpen(+b.dataset.spd)});
$("#spBack").onclick=spClose; $("#spCancel").onclick=spClose;
for(const id of["#spType","#spMin","#spInt","#spPas"])for(const ev of["input","change"])$(id).addEventListener(ev,renderSpEd);
$("#spAddS").onclick=()=>{
  const m=Math.round(+$("#spMin").value)||0;
  if(!m){$("#spMin").focus();return}
  spDraft.seances.push({type:$("#spType").value,minutes:m,intensite:+$("#spInt").value});
  $("#spMin").value=""; renderSpEd();
};
$("#spSeances").addEventListener("click",e=>{const b=e.target.closest("[data-spx]");if(!b)return;spDraft.seances.splice(+b.dataset.spx,1);renderSpEd()});
$("#spCopy").addEventListener("click",e=>{const b=e.target.closest("[data-spc]");if(!b||b.disabled)return;const w=+b.dataset.spc;if(spDraft.copie.has(w))spDraft.copie.delete(w);else spDraft.copie.add(w);renderSpEd()});
$("#spSave").onclick=()=>{
  renderSpEd(); const d=spDraft; if(!d)return;
  /* Une séance tapée sans appuyer sur « Ajouter la séance » est gardée aussi. */
  const m=Math.round(+$("#spMin").value)||0; if(m)d.seances.push({type:$("#spType").value,minutes:m,intensite:+$("#spInt").value});
  snapshot();
  const val={seances:d.seances,pas:d.pas};
  S.planSport=Object.assign({},S.planSport);
  for(const w of[d.w,...d.copie]){if(val.seances.length||val.pas)S.planSport[w]=JSON.parse(JSON.stringify(val));else delete S.planSport[w]}
  syncSemaine(); autoRefaitAujourdhui();
  if(!persist()){toast("Pas enregistré : stockage plein ou bloqué.");return}
  const n=d.copie.size; spClose(); renderProfil(); renderActivites(); renderProgAct();
  toast(n?`Planning enregistré sur ${n+1} jours`:"Planning enregistré");
};
/* ---------- Semaines types ----------
   S.semaines = [{id, nom, jours}] ; S.planSport est la copie de travail de la semaine active (utilisée partout). */
const clonePlan=o=>JSON.parse(JSON.stringify(o||{}));
function semainesInit(){
  if(!Array.isArray(S.semaines))S.semaines=[];
  if(!S.semaines.length)S.semaines=[{id:"s1",nom:"Normale",jours:clonePlan(S.planSport)}];
  if(!S.semaines.some(w=>w.id===S.semaineActive))S.semaineActive=S.semaines[0].id;
}
function semActive(){return S.semaines.find(w=>w.id===S.semaineActive)}
function syncSemaine(){semainesInit();semActive().jours=clonePlan(S.planSport)}
let swMode=null;
function renderSemaines(){
  semainesInit();
  setH("#spWeeks",S.semaines.map(w=>`<button type="button" data-sw="${esc(w.id)}" aria-pressed="${w.id===S.semaineActive}">${w.id===S.semaineActive?"✓ ":""}${esc(w.nom)}</button>`).join("")+`<button type="button" class="new" data-swnew="1">+ Nouvelle</button>`);
  $("#spWAct [data-swa=\"del\"]").disabled=S.semaines.length<2;
  $("#spWForm").hidden=!swMode; $("#spWAct").hidden=!!swMode;
  $("#spAuto").checked=!!(S.planAuto&&S.planAuto.on);
}
function swEdit(mode){swMode=mode;renderSemaines();const a=semActive();$("#spWName").value=mode==="ren"?a.nom:"";$("#spWName").placeholder=mode==="new"?"Ex. : Semaine avec match":a.nom;$("#spWName").focus()}
function swUid(){let id;do id="s"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);while(S.semaines.some(w=>w.id===id));return id}
$("#spWeeks").addEventListener("click",e=>{
  const n=e.target.closest("[data-swnew]"); if(n){swEdit("new");return}
  const b=e.target.closest("[data-sw]"); if(!b||b.dataset.sw===S.semaineActive)return;
  snapshot(); syncSemaine();
  const w=S.semaines.find(x=>x.id===b.dataset.sw); S.semaineActive=w.id; S.planSport=clonePlan(w.jours);
  autoRefaitAujourdhui(); persist(); swMode=null; renderProfil(); renderActivites(); renderProgAct(); toast(`Semaine « ${w.nom} » active`);
});
$("#spWAct").addEventListener("click",e=>{
  const b=e.target.closest("[data-swa]"); if(!b||b.disabled)return;
  const a=b.dataset.swa;
  if(a==="ren"||a==="dup"){swEdit(a);return}
  if(a==="del"&&S.semaines.length>1){
    snapshot(); const old=semActive(); S.semaines=S.semaines.filter(w=>w.id!==old.id);
    S.semaineActive=S.semaines[0].id; S.planSport=clonePlan(S.semaines[0].jours);
    autoRefaitAujourdhui(); persist(); renderProfil(); renderActivites(); renderProgAct(); toast(`Semaine « ${old.nom} » supprimée`);
  }
});
function swValider(){
  const nom=$("#spWName").value.trim().slice(0,30), mode=swMode; if(!mode)return;
  syncSemaine(); snapshot();
  if(mode==="ren"){if(nom)semActive().nom=nom}
  else{
    const w={id:swUid(),nom:nom||(mode==="dup"?semActive().nom+" (copie)":"Semaine "+(S.semaines.length+1)),jours:mode==="dup"?clonePlan(S.planSport):{}};
    S.semaines.push(w); S.semaineActive=w.id; S.planSport=clonePlan(w.jours); autoRefaitAujourdhui();
  }
  swMode=null; persist(); renderProfil(); renderActivites(); renderProgAct();
  if(mode!=="ren")toast(mode==="dup"?"Semaine dupliquée":"Nouvelle semaine : touche un jour pour la remplir");
}
$("#spWOk").onclick=swValider;
$("#spWName").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();swValider()}if(e.key==="Escape"){swMode=null;renderSemaines()}});
/* ---------- Noter automatiquement : chaque jour (une seule fois), les séances et pas prévus vont dans le journal ---------- */
function autoJour(date){
  const p=planJour(parse(date).getDay()); if(!p)return false;
  const w=dernierPoids(date), kg=w?+w.poids:0, l=(S.activites[date]||[]).slice(); let ch=false;
  if(!l.some(a=>!estPas(a)))for(const x of p.seances||[]){l.push({type:x.type,label:actNom(x.type),intensite:x.intensite==null?1:+x.intensite,minutes:+x.minutes||0,kcal:seanceKcal(x,kg),auto:true});ch=true}
  if(!l.some(estPas)&&+p.pas>0){l.push({type:"marche",label:"Marche",pas:+p.pas,minutes:0,kcal:kg?Math.round(pasKcal(+p.pas,kg).kcal):0,auto:true});ch=true}
  if(ch)S.activites[date]=l;
  return ch;
}
function autoRattrape(){
  const a=S.planAuto; if(!a||!a.on||!fOn("sport"))return false;
  let d=a.fait?shift(a.fait,1):a.depuis||TODAY; if(a.depuis&&d<a.depuis)d=a.depuis;
  let ch=false, n=0;
  while(d<=TODAY&&n<62){if(autoJour(d))ch=true;d=shift(d,1);n++}
  a.fait=TODAY; return ch;
}
/* Planning modifié ou semaine changée : les activités auto d'aujourd'hui suivent le nouveau prévu. */
function autoRefaitAujourdhui(){
  const a=S.planAuto; if(!a||!a.on)return;
  const l=S.activites[TODAY]||[]; if(!l.some(x=>x.auto))return;
  const reste=l.filter(x=>!x.auto); if(reste.length)S.activites[TODAY]=reste;else delete S.activites[TODAY];
  autoJour(TODAY);
}
$("#spAuto").addEventListener("change",()=>{
  snapshot();
  if($("#spAuto").checked){S.planAuto={on:true,depuis:TODAY,fait:shift(TODAY,-1)};autoRattrape()}
  else S.planAuto=Object.assign({},S.planAuto,{on:false});
  persist(); renderProfil(); renderActivites(); renderProgAct();
  toast($("#spAuto").checked?"Ajout automatique activé : le prévu d'aujourd'hui est noté":"Ajout automatique désactivé");
});

/* Ajouter : la séance prévue du jour affiché, notée en un appui. */
function renderAPlan(){
  const box=$("#aPlan"), p=fOn("sport")?planJour(parse(cur).getDay()):null, l=S.activites[cur]||[];
  const sports=l.some(a=>!estPas(a)), pasNotes=l.some(estPas);
  const se=p&&!sports?p.seances||[]:[], pas=p&&!pasNotes&&+p.pas>0?+p.pas:0;
  if(!se.length&&!pas){box.hidden=true;box.innerHTML="";return}
  const kg=aPoids();
  box.hidden=false;
  box.innerHTML=`<div class="eyebrow">${cur===TODAY?"Prévu aujourd'hui":"Prévu ce jour-là"}</div>
    ${se.map(x=>`<div class="it"><span><b>${esc(actNom(x.type))}</b> <span>${+x.minutes||0} min · ${INT[x.intensite==null?1:x.intensite]}</span></span><span class="k">${kg?fmt(seanceKcal(x,kg)):""}</span></div>`).join("")}
    ${pas?`<div class="it"><span><b>Pas</b> <span>${fmt(pas)}</span></span><span class="k">${kg?fmt(pasKcal(pas,kg).kcal):""}</span></div>`:""}
    <div class="r"><button type="button" class="add" id="aPlanOk">✓ Fait comme prévu</button>${se.length?'<button type="button" class="ghost" id="aPlanNo">Pas fait</button>':""}</div>
    ${se.length?'<div class="hint">Fait autre chose ? Note ta vraie séance plus bas : elle remplace le prévu.</div>':""}`;
}
$("#aPlan").addEventListener("click",e=>{
  const ok=e.target.closest("#aPlanOk"), no=e.target.closest("#aPlanNo"); if(!ok&&!no)return;
  const p=planJour(parse(cur).getDay()); if(!p)return;
  const kg=aPoids(), l=(S.activites[cur]||[]).slice();
  snapshot();
  if(no){l.push({type:"repos",label:"Pas de séance",minutes:0,kcal:0})}
  else{
    if(!l.some(a=>!estPas(a)))for(const x of p.seances||[])l.push({type:x.type,label:actNom(x.type),intensite:x.intensite==null?1:+x.intensite,minutes:+x.minutes||0,kcal:seanceKcal(x,kg)});
    if(!l.some(estPas)&&+p.pas>0)l.push({type:"marche",label:"Marche",pas:+p.pas,minutes:0,kcal:Math.round(pasKcal(+p.pas,kg).kcal)});
  }
  S.activites[cur]=l;
  if(!persist()){toast("Pas enregistré : stockage plein ou bloqué.");return}
  renderActivites(); renderProfil(); renderProgAct();
  toast(no?"Noté : pas de séance":"Séance notée comme prévu");
});

/* ---------- Niveau et fonctions affichées ----------
   S.niveau = debutant | moyen | confirme | expert | perso ; S.fonctions = {id:true/false} (cases réglées à la main).
   Calories et protéines sont toujours affichées. Une fonction décochée est cachée (et le planning sportif n'est plus compté) ; les données restent. */
const FONCTIONS=[
 ["Nutrition",[
  ["macros","Glucides et lipides","Voir si ton énergie vient plutôt des féculents ou du gras. Utile pour affiner une sèche."],
  ["eau","Eau","Compter ce que tu bois, avec un objectif de 35 ml par kg."],
  ["compl","Compléments alimentaires","Cocher chaque jour whey, créatine… pour ne pas oublier."],
  ["idees","Idées repas","Des plats qui collent à ce qu'il te reste à manger, selon tes goûts."],
  ["demain","Planning de demain","4 repas préparés pour demain, avec la liste de courses."],
  ["scan","Scanner un code-barres","L'appareil photo lit le code du produit et trouve ses calories et protéines (Open Food Facts)."],
  ["recettes","Recettes en parts","Une recette pour plusieurs parts (un plat pour 4…) : tu notes « 1 part » et le calcul se fait seul."],
  ["detail","Détails pour experts","Glucides et lipides de chaque repas et idée, calculs complets de la dépense."]]],
 ["Sport et suivi",[
  ["depense","Dépense du jour et activités","Ce que tu brûles (vie quotidienne + sport), pour savoir si tu manges assez."],
  ["jsport","Jours sport / jours repos","Un objectif de calories pour les jours de sport, un autre pour les jours de repos. Les protéines restent les mêmes."],
  ["entrainement","Entraînement (onglet Sport)","Lancer une séance chronométrée : muscu avec charges et records, ou tout autre sport, avec la dépense calculée sur ton poids."],
  ["sport","Planning sportif","Tes séances de la semaine, comptées dans tes besoins et notées en un appui."],
  ["serie","Série","Le nombre de jours d'affilée où tu atteins tes protéines, pour la motivation."],
  ["bilan","Bilan de la semaine","Tes moyennes de la semaine, le dimanche et le lundi."],
  ["calendrier","Calendrier du mois","Le mois en un coup d'œil : chaque jour en couleur selon tes objectifs."],
  ["partage","Bilan à partager","Une image de ta semaine à envoyer à un pote ou à ton coach."],
  ["cible","Poids cible","Ta progression vers un poids à atteindre et la date estimée."],
  ["ajust","Ajustement guidé","Une proposition de −150 ou +150 kcal quand ton poids va trop vite ou stagne."],
  ["mens","Mensurations","Tours de bras, taille… pour voir si tu prends du muscle ou du gras."]]]
];
const NIVEAUX={
 debutant:["Débutant","Je veux juste suivre mes calories et mes protéines, simplement.",["eau","idees","depense","scan"]],
 moyen:["Moyen","Je fais du sport et je veux voir ce que je dépense, mes compléments et mes habitudes.",["eau","idees","depense","compl","serie","sport","bilan","scan","calendrier","partage","entrainement"]],
 confirme:["Confirmé","Je suis aussi mes glucides et lipides, et je prépare mes repas à l'avance.",["eau","idees","depense","compl","serie","sport","bilan","macros","demain","cible","ajust","recettes","scan","calendrier","partage","entrainement"]],
 expert:["Expert","Je veux tout : macros détaillées partout, mensurations, calculs complets.",null]
};
const F_IDS=FONCTIONS.flatMap(g=>g[1].map(f=>f[0]));
function nivInit(){
  if(S.niveau&&(NIVEAUX[S.niveau]||S.niveau==="perso"))return;
  /* Journal existant : tout reste affiché (Expert). */
  S.niveau="expert"; S.fonctions=null;
}
function fOn(id){
  nivInit();
  if(S.niveau==="perso"&&S.fonctions&&typeof S.fonctions==="object")return!!S.fonctions[id];
  const l=NIVEAUX[S.niveau][2]; return l===null||l.includes(id);
}
function setNiveau(n){S.niveau=n;S.fonctions=null;applyFonctions()}
function applyFonctions(){
  nivInit();
  for(const id of F_IDS)document.body.classList.toggle("f-"+id,fOn(id));
  document.body.classList.toggle("simple",S.niveau==="debutant");
}
function nivButtons(sel){
  return Object.entries(NIVEAUX).map(([k,[n,t]])=>`<button type="button" role="radio" data-niv="${k}" aria-checked="${k===sel}"><span class="r" aria-hidden="true"></span><span><b>${n}</b><small>${t}</small></span></button>`).join("");
}
function renderNiveau(){
  nivInit();
  $("#nivs").innerHTML=nivButtons(S.niveau);
  const n=F_IDS.filter(fOn).length;
  $("#fctSum").textContent=`Ce que j'affiche · ${S.niveau==="perso"?"personnalisé, ":""}${n} sur ${F_IDS.length}`;
  $("#fctList").innerHTML=`<label class="chk"><input type="checkbox" checked disabled><span><b>Calories et protéines</b><small>Les deux cercles : l'essentiel. Toujours affiché.</small></span></label>`+
    FONCTIONS.map(([g,l])=>`<div class="fgrp">${g}</div>`+l.map(([id,nom,txt])=>`<label class="chk"><input type="checkbox" data-fct="${id}" ${fOn(id)?"checked":""}><span><b>${nom}</b><small>${txt}</small></span></label>`).join("")).join("");
}
$("#nivs").addEventListener("click",e=>{
  const b=e.target.closest("[data-niv]"); if(!b||b.dataset.niv===S.niveau)return;
  snapshot(); setNiveau(b.dataset.niv); S.nivChoisi=true; persist(); renderAll(); toast(`Niveau ${NIVEAUX[b.dataset.niv][0]}`);
});
$("#fctList").addEventListener("change",e=>{
  const i=e.target.closest("[data-fct]"); if(!i)return;
  const f={}; for(const id of F_IDS)f[id]=fOn(id); f[i.dataset.fct]=i.checked;
  const egal=Object.keys(NIVEAUX).find(k=>F_IDS.every(id=>{const l=NIVEAUX[k][2];return(l===null||l.includes(id))===f[id]}));
  if(egal){S.niveau=egal;S.fonctions=null}else{S.niveau="perso";S.fonctions=f}
  applyFonctions(); persist(); renderAll(); $("#fctMore").open=true;
});
nivInit(); applyFonctions();
semainesInit();
if(autoRattrape())persist(); else if(S.planAuto&&S.planAuto.on)persist();

/* ---------- Compléments alimentaires : chacun choisit ce qu'il suit ----------
   S.complements = {actifs:[ids], perso:{id:nom}}. Par jour : whey et créatine restent dans d.whey / d.creatine (anciens journaux), les autres dans d.compl. */
const COMPL=[["whey","Whey"],["creatine","Créatine"],["omega3","Oméga-3"],["vitd","Vitamine D"],["magnesium","Magnésium"],["multivit","Multivitamines"],["prewo","Pré-workout / caféine"]];
function complInit(){
  if(isObj(S.complements)&&Array.isArray(S.complements.actifs)){if(!isObj(S.complements.perso))S.complements.perso={};return}
  /* Migration : ceux qui cochaient déjà whey ou créatine les gardent. */
  const j=Object.values(S.jours||{}), actifs=[];
  if(j.some(d=>d&&d.whey))actifs.push("whey"); if(j.some(d=>d&&d.creatine))actifs.push("creatine");
  S.complements={actifs,perso:{}};
}
const complNom=id=>{const c=COMPL.find(x=>x[0]===id);return c?c[1]:(S.complements.perso||{})[id]||id};
const complActifs=()=>{complInit();return S.complements.actifs.filter(id=>COMPL.some(c=>c[0]===id)||(S.complements.perso||{})[id]).map(id=>({id,nom:complNom(id)}))};
const pris=(d,id)=>id==="whey"||id==="creatine"?!!d[id]:!!(d.compl||{})[id];
function setPris(d,id,v){if(id==="whey"||id==="creatine"){d[id]=v;return}d.compl=Object.assign({},d.compl);if(v)d.compl[id]=true;else delete d.compl[id]}
function complsPris(d){complInit();const ids=new Set([...COMPL.map(c=>c[0]),...Object.keys(S.complements.perso||{})]);return[...ids].filter(id=>pris(d,id)).map(id=>({id,nom:complNom(id)}))}
function renderSupps(d){
  const l=complActifs();
  $("#supps").innerHTML=l.map(c=>`<button class="chip" type="button" data-sup="${esc(c.id)}" aria-pressed="${pris(d,c.id)}"><span class="dot">✓</span>${esc(c.nom)}</button>`).join("");
  $("#suppsHint").textContent=l.length?"Touche un complément quand tu l'as pris.":"Aucun complément suivi. Choisis-les dans Profil › Mes compléments alimentaires.";
}
function renderComplProfil(){
  complInit(); const a=new Set(S.complements.actifs);
  const all=[...COMPL,...Object.entries(S.complements.perso).map(([id,n])=>[id,n,true])];
  $("#complList").innerHTML=all.map(([id,n,perso])=>`<label class="chk"><input type="checkbox" data-cid="${esc(id)}" ${a.has(id)?"checked":""}><span>${esc(n)}</span>${perso?`<button type="button" class="x" data-cdel="${esc(id)}" aria-label="Retirer ${esc(n)}">×</button>`:""}</label>`).join("");
}
$("#complList").addEventListener("change",e=>{
  const i=e.target.closest("[data-cid]"); if(!i)return;
  complInit(); const a=S.complements.actifs.filter(x=>x!==i.dataset.cid); if(i.checked)a.push(i.dataset.cid);
  const ordre=[...COMPL.map(c=>c[0]),...Object.keys(S.complements.perso)];
  S.complements.actifs=ordre.filter(id=>a.includes(id)); persist(); render();
});
$("#complList").addEventListener("click",e=>{
  const b=e.target.closest("[data-cdel]"); if(!b)return; e.preventDefault();
  snapshot(); const id=b.dataset.cdel, nom=complNom(id);
  delete S.complements.perso[id]; S.complements.actifs=S.complements.actifs.filter(x=>x!==id);
  persist(); renderComplProfil(); render(); toast(`${nom} retiré`);
});
function complAjoute(){
  const nom=$("#complNew").value.trim().slice(0,30); if(!nom){$("#complNew").focus();return}
  complInit();
  const ex=COMPL.find(c=>norm(c[1])===norm(nom))||Object.entries(S.complements.perso).find(([,n])=>norm(n)===norm(nom));
  const id=ex?ex[0]:"c"+Date.now().toString(36);
  if(!ex)S.complements.perso[id]=nom;
  if(!S.complements.actifs.includes(id))S.complements.actifs.push(id);
  $("#complNew").value=""; persist(); renderComplProfil(); render(); toast(`${complNom(id)} ajouté à tes compléments`);
}
$("#complAdd").onclick=complAjoute;
$("#complNew").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();complAjoute()}});

/* ---------- Accueil : cercles, dépense du jour, tuiles qui ouvrent chaque partie ---------- */
const PANELS={activite:"Activité et pas",repas:"Mes repas",eau:"Eau",idees:"Idées repas",compl:"Compléments",macros:"Glucides et lipides",demain:"Planning de demain"};
let panel=null;
function openPanel(p){
  panel=p; const v=$("#v-today"); v.classList.add("detail");
  v.querySelectorAll("[data-panel]").forEach(x=>x.classList.toggle("on",x.dataset.panel===p));
  $("#pTitle").textContent=p==="demain"&&$("#planTitle").textContent?$("#planTitle").textContent:PANELS[p];
  window.scrollTo(0,0);
  if(p==="activite")$("#actMore").open=true;
  if(p==="repas"&&typeof maybeTourRepas==="function")maybeTourRepas();
}
function closePanel(top){
  panel=null; const v=$("#v-today"); v.classList.remove("detail");
  v.querySelectorAll("[data-panel].on").forEach(x=>x.classList.remove("on"));
  if(top)window.scrollTo(0,0);
}
$("#pBack").onclick=()=>closePanel(true);
$("#tiles").addEventListener("click",e=>{
  const b=e.target.closest("[data-open]"); if(b){if(b.dataset.open==="idees")showTab("repas");else openPanel(b.dataset.open);return}
  const g=e.target.closest("[data-go]"); if(!g)return;
  showTab(g.dataset.go); const c=g.dataset.cible;
  if(c){const el=$("#"+c);if(el.tagName==="DETAILS")el.open=true;setTimeout(()=>el.scrollIntoView({block:"start"}),50)}
});
function momentAuto(){const h=new Date().getHours(),l=new Set((day(cur).repas||[]).map(r=>r.moment));return h<11?"matin":h<15?"midi":h<18&&!l.has("collation")?"collation":"soir"}
function ouvrirAjout(rapide){
  if(cur===TODAY)$("#fM").value=momentAuto();
  showTab("add"); setAddMode(!!rapide); frCalc();
  if(!rapide&&!S.aidePhrase&&$("#tour").hidden){setTimeout(()=>tourStart([{sel:"#fAl",t:"Astuce : tout d'un coup",p:"Tape plusieurs aliments séparés par des virgules, par exemple « 200 g riz, 150 g poulet, 2 œufs ». L'app les reconnaît et les ajoute tous en un appui."}],()=>{S.aidePhrase=true;persist();$("#fAl").focus()}),300);return}
  setTimeout(()=>(rapide?$("#frK"):$("#fAl")).focus(),60);
}
$("#hsFind").onclick=()=>ouvrirAjout(false);
$("#hsRap").onclick=()=>ouvrirAjout(true);
/* Puces d'ajout express : le repas d'hier au même moment, et les derniers aliments notés. */
let hcRec=[];
const HC_MOM={matin:"le petit-déj",midi:"le déjeuner",collation:"la collation",soir:"le dîner"};
function renderHChips(){
  const box=$("#hChips"); if(cur!==TODAY){box.hidden=true;return}
  const mo=momentAuto(), has=new Set((day(cur).repas||[]).map(r=>r.moment||"midi")), y=(day(shift(cur,-1)).repas||[]).filter(r=>(r.moment||"midi")===mo);
  let h=y.length&&!has.has(mo)?`<button type="button" class="hchip" data-hcopy="${mo}">+ Copier ${HC_MOM[mo]} d'hier</button>`:"";
  hcRec=recents().slice(0,3);
  h+=hcRec.map((r,i)=>{const n=r.aliment.length>22?r.aliment.slice(0,21)+"…":r.aliment;return`<button type="button" class="hchip" data-hrec="${i}" aria-label="Ajouter ${esc(r.aliment)}${r.quantite?", "+esc(r.quantite):""}">+ ${esc(n)}${r.quantite?" · "+esc(r.quantite):""}</button>`}).join("");
  box.innerHTML=h; box.hidden=!h;
}
$("#hChips").addEventListener("click",e=>{
  const c=e.target.closest("[data-hcopy]"), r=e.target.closest("[data-hrec]");
  if(c){const k=c.dataset.hcopy, items=(day(shift(cur,-1)).repas||[]).filter(x=>(x.moment||"midi")===k);
    snapshot(); const d=clone(day(cur)); d.repas=d.repas||[]; for(const x of items)d.repas.push(Object.assign({},x,{moment:k}));
    if(save(d))toast(`${HC_MOM[k].replace(/^(le|la) /,"").replace(/^./,m=>m.toUpperCase())} d'hier copié`);return}
  if(r){const x=hcRec[+r.dataset.hrec]; if(!x)return; $("#fM").value=momentAuto(); addItems([x],x.aliment)}
});
$("#hMac").onclick=()=>openPanel("macros");
$("#dep").onclick=e=>{e.preventDefault();const b=besoins();if(b&&!b.manque&&b.quot)openPanel("activite");else showTab("profil")};
const FEU='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 .3 1.6 1 2.5 2 3 0-3 0-5.5.5-8z"/></svg>';
function renderHome(){
  const d=day(cur), t=tot(d), g=objJour(cur);
  /* Dépense du jour : vie quotidienne du profil + activités notées (ou prévues par le planning). */
  const b=besoins(), dep=$("#dep");
  if(b&&!b.manque&&b.quot){
    const w=dernierPoids(cur), kg=w?+w.poids:b.kg, act=Math.round(activiteJour(cur,kg)), tdep=b.quot+act;
    const l=S.activites[cur]||[], noms=l.filter(a=>!estPas(a)&&a.type!=="repos").map(a=>a.label);
    const prevu=!l.length&&act>0;
    dep.innerHTML=`<span class="ic">${FEU}</span><span class="t"><b>Dépensé ≈ ${fmt(tdep)} kcal</b><small>vie quotidienne ${fmt(b.quot)}${act?` + ${noms.length?esc(noms.join(", ")):prevu?"sport prévu":"activité"} ${fmt(act)}`:" · aucune activité notée"}</small></span><span class="r">${t.k<tdep?`encore ≈<b>${fmt(tdep-t.k)} kcal</b>pour couvrir ta journée`:`au-dessus de ta dépense<b>+${fmt(t.k-tdep)} kcal</b>${objInfo((S.profil||{}).objectif).surplus?"c'est voulu en prise de masse":""}`}</span>`;
  }else dep.innerHTML=`<span class="ic">${FEU}</span><span class="t"><b>Ta dépense du jour</b><small>Renseigne ton âge, ta taille et une pesée dans Profil pour la voir.</small></span><span class="r">›</span>`;
  /* Tuiles */
  const M=[["matin","matin"],["midi","midi"],["collation","collation"],["soir","soir"]], has=new Set((d.repas||[]).map(r=>r.moment||"midi"));
  const manque=M.filter(([m])=>!has.has(m)&&m!=="collation").map(x=>x[1]);
  const eauMl=+d.eau||0, eauObj=eauObjectif(), gl=totGL(d), cl=complActifs(), idea=cur===TODAY&&typeof shown!=="undefined"&&shown[0]?shown[0]:null;
  const lT=g.kcal?Math.round(g.kcal*.28/9):0, gT=g.kcal?Math.max(0,Math.round((g.kcal-(g.prot||0)*4-lT*9)/4)):0;
  const demain=S.planning&&S.planning.date>TODAY, planDuJour=S.planning&&S.planning.date===TODAY;
  const tile=(p,h,b2,small,cls)=>`<button type="button" class="tile" data-open="${p}"><span class="h">${h}<span aria-hidden="true">›</span></span><b class="${cls||""}">${b2}</b>${small}</button>`;
  let h="";
  h+=tile("repas","Mes repas",`${M.filter(([m])=>has.has(m)).length} / 4`,`<small>${!has.size?"rien de noté":manque.length?"reste : "+manque.join(", "):"tout est noté ✓"}</small>`);
  if(fOn("eau"))h+=tile("eau","Eau",`${litres(eauMl)} L`,`<div class="mbar"><i style="width:${Math.min(100,eauMl/eauObj*100)}%;background:var(--g-eau)"></i></div><small>sur ${litres(eauObj)} L</small>`);
  if(fOn("idees"))h+=tile("idees",idea?(idea.moment==="collation"?"Idée collation":"Idée repas"):"Idées repas",idea?esc(idea.x.nom):"Selon ton reste",`<small>${idea?`+${fmt(idea.x.k)} kcal · +${fmt(idea.x.p)} g`:"et tes goûts"}</small>`,"sm");
  if(fOn("compl")&&cl.length){const n=cl.filter(c=>pris(d,c.id)).length;h+=tile("compl","Compléments",`${n} / ${cl.length}`,`<small>${cl.slice(0,3).map(c=>esc(c.nom.split(" ")[0].toLowerCase())+(pris(d,c.id)?" ✓":"")).join(" · ")}${cl.length>3?"…":""}</small>`)}
  $("#hmG").textContent=gT?`${fmt(gl.g)} / ${gT} g`:`${fmt(gl.g)} g`; $("#hmL").textContent=lT?`${fmt(gl.l)} / ${lT} g`:`${fmt(gl.l)} g`;
  $("#hmGB").style.width=(gT?Math.min(100,gl.g/gT*100):0)+"%"; $("#hmLB").style.width=(lT?Math.min(100,gl.l/lT*100):0)+"%";
  renderHChips();
  if(fOn("demain"))h+=tile("demain",planDuJour?"Planning du jour":"Demain",demain||planDuJour?"Planning prêt ✓":"Planning repas","<small>+ liste de courses</small>","sm");
  /* Raccourcis vers les autres onglets */
  const go=(tab,cible,hd,b2,small,cls)=>`<button type="button" class="tile" data-go="${tab}" data-cible="${cible}"><span class="h">${hd}<span aria-hidden="true">›</span></span><b class="${cls||""}">${b2}</b>${small}</button>`;
  if(fOn("cible")){const l=lisse();if(l.length){const r=rythme(l),c=S.cible&&+S.cible.kg>0?` · cible ${n1(S.cible.kg)}`:"";h+=go("prog","",`Poids`,`${n1(l[l.length-1].v)} kg`,`<small>${r?sgn(r.rate)+" kg / mois":"moyenne 7 jours"}${c}</small>`)}}
  if(fOn("sport")&&cur===TODAY){const p=planJour(parse(cur).getDay()),se=p?p.seances||[]:[];if(se.length){const w=dernierPoids(cur),kg=w?+w.poids:0;h+=tile("activite","Séance du jour",se.map(x=>actNom(x.type)+" "+(+x.minutes||0)+" min").join(" + "),`<small>prévue${kg?" · "+fmt(se.reduce((a,x)=>a+seanceKcal(x,kg),0))+" kcal":""}</small>`,"sm")}}
  if(fOn("mens")){const m=MENS.map(([k,n])=>[k,n,serieMens(k)]).find(x=>x[2].length);if(m){const e=ecart4(m[2]),v=m[2][m[2].length-1].v;h+=go("prog","mensCard","Mensurations",`${m[1].split(" ").pop()} ${n1(v)}`,`<small>${e?sgn(e.d)+" cm en "+Math.max(1,Math.round(e.j/7))+" sem.":"cm"}</small>`,"sm")}}
  $("#tiles").innerHTML=h;
  if(panel)$("#pTitle").textContent=panel==="demain"&&$("#planTitle").textContent?$("#planTitle").textContent:PANELS[panel];
}

/* ---------- Série : jours d'affilée avec les protéines atteintes ---------- */
const estDate=k=>/^\d{4}-\d{2}-\d{2}$/.test(k);
function serie(){
  const gp=+(S.objectifs||{}).prot||0; if(!gp)return null;
  const ok=d=>tot(day(d)).p>=gp, auj=ok(TODAY);
  let n=0, d=auj?TODAY:shift(TODAY,-1);
  while(n<3660&&ok(d)){n++;d=shift(d,-1)}
  let best=0, run=0, prev=null;
  for(const k of Object.keys(S.jours).filter(estDate).sort()){
    if(ok(k)){run=prev&&shift(prev,1)===k?run+1:1;prev=k;if(run>best)best=run}else{run=0;prev=null}
  }
  return{n,best:Math.max(best,n),auj,reste:Math.max(0,gp-tot(day(TODAY)).p)};
}
const FLAMME='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 .3 1.6 1 2.5 2 3 0-3 0-5.5.5-8z"/></svg>';
function renderStreak(){
  const box=$("#streak"), r=cur===TODAY?serie():null;
  if(!r||(!r.n&&!r.best)){box.hidden=true;return}
  const j=v=>v+" jour"+(v>1?"s":"");
  box.hidden=false;
  box.innerHTML=`<span class="ic">${FLAMME}</span>
    <div class="t">${r.n?`<b>${j(r.n)}</b> d'affilée`:"<b>Nouvelle série</b>"}<small>${r.n?"avec tes protéines atteintes":"atteins tes protéines aujourd'hui pour la lancer"} · record : ${j(r.best)}</small></div>
    <div class="r">${r.auj?"Aujourd'hui<br><b>✓</b>":`Encore<br><b>${fmt(r.reste)} g</b>`}</div>`;
}
/* ---------- Bilan de la semaine (lundi → dimanche) ---------- */
function finBilan(){const wd=parse(TODAY).getDay();return wd===0?TODAY:shift(TODAY,-wd)}
function bilanSemaine(fin){
  const jours=[...Array(7)].map((_,i)=>shift(fin,i-6)), g=S.objectifs||{}, gk=+g.kcal||0, gp=+g.prot||0;
  const notes=jours.filter(d=>(day(d).repas||[]).length), t=notes.map(d=>tot(day(d)));
  const moy=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
  const cible=notes.filter((d,i)=>{const x=t[i],k=+objJour(d).kcal||0;return(!gp||x.p>=gp)&&(!k||Math.abs(x.k-k)<=k*.1)}).length;
  const ws=Object.values(S.mesures).filter(m=>m&&+m.poids>0);
  const pm=(a,b)=>{const l=ws.filter(m=>m.date>=a&&m.date<=b).map(m=>+m.poids);return l.length?moy(l):null};
  let faites=0, prevues=0;
  for(const d of jours){faites+=(S.activites[d]||[]).filter(a=>!estPas(a)&&a.type!=="repos").length;const p=planJour(parse(d).getDay());prevues+=p?(p.seances||[]).length:0}
  const eaux=jours.map(d=>+day(d).eau||0).filter(v=>v>0);
  return{debut:jours[0],fin,n:notes.length,k:moy(t.map(x=>x.k)),p:moy(t.map(x=>x.p)),gk,gp,cible,pw:pm(jours[0],fin),pw0:pm(shift(jours[0],-7),shift(fin,-7)),faites,prevues,eau:moy(eaux)};
}
function bilanHTML(b){
  const dw=b.pw!=null&&b.pw0!=null?b.pw-b.pw0:null;
  const lignes=[];
  if(fOn("depense")&&(b.prevues||b.faites))lignes.push(`Séances : <b>${b.prevues?`${b.faites} sur ${b.prevues} prévue${b.prevues>1?"s":""}`:b.faites}</b>`);
  if(b.eau&&fOn("eau"))lignes.push(`eau : ${litres(b.eau)} L par jour`);
  return`<div class="btiles">
    <div>Calories par jour<b>${fmt(b.k)}${b.gk?` <small>/ ${fmt(b.gk)}</small>`:""}</b></div>
    <div>Protéines par jour<b>${fmt(b.p)} g${b.gp?` <small>/ ${b.gp}</small>`:""}</b></div>
    <div>Jours dans la cible<b>${b.cible} <small>/ 7</small></b></div>
    <div>Poids moyen<b>${b.pw!=null?n1(b.pw)+" kg":"–"}${dw!=null?` <small class="${Math.abs(dw)<.05?"":(dw>0)===!objInfo((S.profil||{}).objectif).deficit?"up":"dn"}">${sgn(dw)}</small>`:""}</b></div>
  </div>${lignes.length?`<div class="sub3">${lignes.join(" · ")}</div>`:""}${b.n<7?`<div class="sub3">${b.n} jour${b.n>1?"s":""} sur 7 avec des repas notés : les moyennes portent sur ceux-là.</div>`:""}`;
}
function renderBilan(){
  const fin=finBilan(), b=bilanSemaine(fin), dates=`${dShort(b.debut)} – ${dShort(fin)}`;
  $("#bilanDates").textContent=dates;
  $("#bilanBody").innerHTML=b.n?bilanHTML(b):`<div class="hint">Rien de noté du ${dShort(b.debut)} au ${dShort(fin)}.</div>`;
  const wd=parse(TODAY).getDay(), box=$("#bilanToday");
  if(cur!==TODAY||(wd!==0&&wd!==1)||!b.n||S.bilanVu===fin){box.hidden=true;box.innerHTML="";return}
  box.hidden=false;
  box.innerHTML=`<div class="t" style="display:flex;justify-content:space-between;gap:10px"><span>Bilan de la semaine</span><span class="sub3">${dates}</span></div>${bilanHTML(b)}<div class="r"><button type="button" class="later" id="bilanHide">Masquer</button></div>`;
}

/* ---------- Calendrier du mois (dans la carte « 7 derniers jours ») ---------- */
var wkMode="sem", calM=null;
function jourEtat(d){
  const l=day(d).repas||[]; if(!l.length)return"";
  const t=tot(day(d)), g=objJour(d), gk=+g.kcal||0, gp=+g.prot||0;
  const okK=!gk||Math.abs(t.k-gk)<=gk*.1, okP=!gp||t.p>=gp;
  return okK&&okP?"ok":okK||okP?"mi":"no";
}
const seanceJour=d=>(S.activites[d]||[]).some(a=>!estPas(a)&&a.type!=="repos");
function renderCal(){
  const on=fOn("calendrier")&&wkMode==="mois";
  document.querySelectorAll("[data-wk]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.wk===(on?"mois":"sem"))));
  $("#cal").hidden=!on; $(".weekwrap").hidden=on; $("#weekAvg").hidden=on; $("#weekStats").hidden=on;
  $("#wkTitle").textContent=on?"Mon mois":"7 derniers jours";
  if(!on)return;
  if(!calM)calM=TODAY.slice(0,7);
  const [y,m]=calM.split("-").map(Number), n=new Date(y,m,0).getDate(), first=(new Date(y,m-1,1).getDay()+6)%7;
  const nom=new Date(y,m-1,1).toLocaleDateString("fr-FR",{month:"long",year:"numeric"});
  let h=`<div class="calnav"><button type="button" data-cm="-1" aria-label="Mois précédent">‹</button><b>${nom.charAt(0).toUpperCase()+nom.slice(1)}</b><button type="button" data-cm="1" aria-label="Mois suivant"${calM>=TODAY.slice(0,7)?" disabled":""}>›</button></div>`;
  h+=`<div class="calg">${["L","M","M","J","V","S","D"].map(x=>`<span class="wd" aria-hidden="true">${x}</span>`).join("")}${'<span></span>'.repeat(first)}`;
  let nOk=0,nMi=0,nSe=0;
  const LAB={ok:"calories et protéines atteintes",mi:"un des deux objectifs atteint",no:"objectifs pas atteints","":"rien de noté"};
  for(let i=1;i<=n;i++){
    const d=`${calM}-${String(i).padStart(2,"0")}`, fut=d>TODAY, e=fut?"":jourEtat(d), se=!fut&&seanceJour(d);
    if(e==="ok")nOk++; if(e==="mi")nMi++; if(se)nSe++;
    h+=`<button type="button" class="cday ${fut?"fut":e}${d===TODAY?" auj":""}" data-cd="${d}"${fut?" disabled":""} aria-label="${i} : ${fut?"à venir":LAB[e]}${se?", séance":""}">${i}<i class="${se?"":"vide"}"></i></button>`;
  }
  h+=`</div><div class="callg"><span><em style="background:#1d8a55"></em>les deux atteints</span><span><em style="background:#ffb35b"></em>un des deux</span><span><em style="background:color-mix(in srgb,var(--accent) 22%,transparent)"></em>aucun</span><span><em style="background:color-mix(in srgb,var(--ink) 6%,transparent)"></em>rien de noté</span>${fOn("depense")?'<span><i style="width:7px;height:7px;border-radius:50%;background:var(--prot);display:inline-block"></i>séance</span>':""}</div>`;
  h+=`<div class="calst"><div><b style="color:#1d8a55">${nOk}</b><small>jours au top</small></div><div><b>${nMi}</b><small>à moitié</small></div><div><b>${nSe}</b><small>séance${nSe>1?"s":""}</small></div></div>`;
  $("#cal").innerHTML=h;
}
document.querySelector(".wkseg").addEventListener("click",e=>{const b=e.target.closest("[data-wk]");if(!b)return;wkMode=b.dataset.wk;try{localStorage.setItem("pdms-cal",wkMode)}catch(x){}renderCal()});
try{if(localStorage.getItem("pdms-cal")==="mois")wkMode="mois"}catch(x){}
$("#cal").addEventListener("click",e=>{
  const m=e.target.closest("[data-cm]"), d=e.target.closest("[data-cd]");
  if(m){const [y,mo]=calM.split("-").map(Number), dt=new Date(y,mo-1+ +m.dataset.cm,1);calM=`${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,"0")}`;renderCal();return}
  if(d&&!d.disabled){cur=d.dataset.cd;closePanel();render();showTab("today")}
});

/* ---------- Bilan à partager : image de la semaine (dessinée sur le téléphone) ---------- */
let shBlob=null;
function shWrap(ctx,txt,maxW){const w=txt.split(" "),l=[];let c="";for(const x of w){const t=c?c+" "+x:x;if(ctx.measureText(t).width>maxW&&c){l.push(c);c=x}else c=t}if(c)l.push(c);return l}
function shRound(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
async function shDraw(){
  try{await Promise.all(["700 80px Outfit","600 40px Outfit","500 30px Inter","600 30px Inter"].map(f=>document.fonts.load(f)))}catch(e){}
  const fin=finBilan(), b=bilanSemaine(fin), poids=$("#shPoids").checked, W=1080, H=1350;
  const c=document.createElement("canvas"); c.width=W; c.height=H; const x=c.getContext("2d");
  x.fillStyle="#1c1735"; x.fillRect(0,0,W,H);
  let gr=x.createRadialGradient(80,0,0,80,0,760); gr.addColorStop(0,"rgba(255,138,91,.95)"); gr.addColorStop(1,"rgba(255,138,91,0)"); x.fillStyle=gr; x.fillRect(0,0,W,H);
  gr=x.createRadialGradient(W,H,0,W,H,900); gr.addColorStop(0,"rgba(123,92,255,.95)"); gr.addColorStop(1,"rgba(123,92,255,0)"); x.fillStyle=gr; x.fillRect(0,0,W,H);
  x.fillStyle="#fff"; x.textBaseline="alphabetic";
  x.font="700 56px Outfit"; x.fillText("Carbu",72,128);
  x.font="600 36px Outfit"; x.textAlign="right"; x.fillStyle="rgba(255,255,255,.85)"; x.fillText(`${dShort(b.debut)} – ${dShort(fin)}`,W-72,124); x.textAlign="left";
  const obj=(S.profil||{}).objectif||"masse", titre={masse:"Ma semaine de prise de masse",masseClassique:"Ma semaine de prise de masse",perte:"Ma semaine de sèche",seche:"Ma semaine de sèche",maintien:"Ma semaine en maintien"}[obj]||"Ma semaine";
  x.fillStyle="#fff"; x.font="700 84px Outfit"; shWrap(x,titre,W-144).forEach((l,i)=>x.fillText(l,72,270+i*96));
  const tiles=[["Calories / jour",b.n?fmt(b.k):"–",b.gk?`sur ${fmt(b.gk)}`:""],["Protéines / jour",b.n?`${fmt(b.p)} g`:"–",b.gp?`sur ${b.gp} g`:""],["Jours dans la cible",`${b.cible} / 7`,(()=>{const r=serie();return r&&r.n>1?`série de ${r.n} jours`:""})()]];
  const dw=b.pw!=null&&b.pw0!=null?b.pw-b.pw0:null;
  if(poids)tiles.push(["Poids moyen",b.pw!=null?`${n1(b.pw)} kg`:"–",dw!=null?`${sgn(dw)} kg`:""]);
  else tiles.push(["Séances",String(b.faites),b.prevues?`sur ${b.prevues} prévues`:""]);
  const tw=(W-144-28)/2, th=250, ty=480;
  tiles.forEach(([l,v,s2],i)=>{const tx=72+(i%2)*(tw+28), yy=ty+Math.floor(i/2)*(th+28);
    x.fillStyle="rgba(255,255,255,.11)"; shRound(x,tx,yy,tw,th,36); x.fill();
    x.fillStyle="rgba(255,255,255,.78)"; x.font="500 32px Inter"; x.fillText(l,tx+36,yy+70);
    x.fillStyle="#fff"; x.font="700 84px Outfit"; x.fillText(v,tx+36,yy+168);
    x.fillStyle="rgba(255,255,255,.8)"; x.font="600 32px Outfit"; x.fillText(s2,tx+36,yy+218)});
  const yb=ty+2*(th+28);
  x.fillStyle="rgba(255,255,255,.11)"; shRound(x,72,yb,W-144,150,36); x.fill();
  const acts=[...new Set(jours7(fin).flatMap(d=>(S.activites[d]||[]).filter(a=>!estPas(a)&&a.type!=="repos").map(a=>a.label||actNom(a.type))))].slice(0,3);
  x.fillStyle="rgba(255,255,255,.78)"; x.font="500 32px Inter"; x.fillText(poids?"Séances":"Eau par jour",108,yb+64);
  x.fillStyle="#fff"; x.font="700 52px Outfit";
  const bas=poids?`${b.faites}${acts.length?" · "+acts.join(", "):""}`:b.eau?`${litres(b.eau)} L`:"–";
  let bt=bas; while(x.measureText(bt).width>W-216&&bt.length>4)bt=bt.slice(0,-2); if(bt!==bas)bt=bt.trim()+"…";
  x.fillText(bt,108,yb+124);
  x.fillStyle="rgba(255,255,255,.6)"; x.font="500 28px Inter"; x.fillText("Fait avec Carbu",72,H-64);
  $("#shImg").src=c.toDataURL("image/png");
  shBlob=await new Promise(r=>c.toBlob(r,"image/png"));
}
const jours7=fin=>[...Array(7)].map((_,i)=>shift(fin,i-6));
async function shOpen(){$("#shareSheet").hidden=false;const fin=finBilan(),b=bilanSemaine(fin);$("#shDates").textContent=`${dShort(b.debut)} – ${dShort(fin)}`;await shDraw()}
$("#shareOpen").onclick=shOpen;
$("#shClose").onclick=()=>{$("#shareSheet").hidden=true};
$("#shareSheet").addEventListener("click",e=>{if(e.target.id==="shareSheet")$("#shareSheet").hidden=true});
$("#shPoids").addEventListener("change",shDraw);
$("#shGo").onclick=async()=>{
  if(!shBlob)await shDraw(); if(!shBlob)return;
  const file=new File([shBlob],`carbu-semaine-${finBilan()}.png`,{type:"image/png"});
  try{
    if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:"Ma semaine sur Carbu"});return}
  }catch(e){if(e&&e.name==="AbortError")return}
  const u=URL.createObjectURL(file), a=document.createElement("a"); a.href=u; a.download=file.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(u),4000);
  $("#shHint").textContent="Image enregistrée : envoie-la depuis tes photos ou tes fichiers.";
};
$("#bilanToday").addEventListener("click",e=>{if(e.target.closest("#bilanHide")){S.bilanVu=finBilan();persist();renderBilan()}});
/* ---------- Rythme, ajustement guidé et poids cible ---------- */
function rythme(sm){
  if(!sm||sm.length<2)return null;
  const last=sm[sm.length-1], ref=sm.find(x=>x.date>=shift(last.date,-28))||sm[0], j=(parse(last.date)-parse(ref.date))/864e5;
  return j>=7?{rate:(last.v-ref.v)/j*30,j,last}:null;
}
function renderAjust(sm){
  const box=$("#ajust"), g=S.objectifs||{}; box.hidden=true; box.innerHTML="";
  if(!(+g.kcal>0)||sm.length<4)return;
  const last=sm[sm.length-1]; if(last.date<shift(TODAY,-10))return;
  if((parse(last.date)-parse(sm[0].date))/864e5<21)return;
  const ry=rythme(sm); if(!ry||ry.j<14)return;
  const r21=sm.find(x=>x.date>=shift(last.date,-21)), j21=r21?(parse(last.date)-parse(r21.date))/864e5:0, ch21=r21?last.v-r21.v:0;
  const obj=(S.profil||{}).objectif||"masse", sem=v=>Math.round(v/7)+" semaines";
  let delta=0, titre="", txt="";
  if(obj==="masse"){
    if(ry.rate>.5){delta=-150;titre="Tu prends un peu trop vite";txt=`Sur ${sem(ry.j)} : <b>${sgn(ry.rate)} kg par mois</b>. Pour une prise de masse sèche, vise <b>+0,25 à +0,5 kg</b> : au-delà, c'est surtout du gras.`}
    else if(j21>=18&&ch21<.1){delta=150;titre="Ton poids stagne";txt=`Sur ${sem(j21)} : <b>${sgn(ch21)} kg</b>. Pour construire du muscle, il faut un léger surplus : vise +0,25 à +0,5 kg par mois.`}
  }else if(obj==="masseClassique"){
    if(ry.rate>1.5){delta=-150;titre="Tu prends trop vite";txt=`Sur ${sem(ry.j)} : <b>${sgn(ry.rate)} kg par mois</b>. Pour une prise de masse, vise <b>+0,5 à +1,5 kg</b> : au-delà, c'est surtout du gras.`}
    else if(j21>=18&&ch21<.2){delta=150;titre="Ton poids stagne";txt=`Sur ${sem(j21)} : <b>${sgn(ch21)} kg</b>. Pour une prise de masse, vise +0,5 à +1,5 kg par mois.`}
  }else if(obj==="seche"){
    if(ry.rate<-3){delta=150;titre="Tu perds trop vite";txt=`Sur ${sem(ry.j)} : <b>${sgn(ry.rate)} kg par mois</b>. En sèche, vise −0,5 à −2 kg par mois pour garder ton muscle.`}
    else if(j21>=18&&ch21>-.1){delta=-150;titre="Ta sèche stagne";txt=`Sur ${sem(j21)} : <b>${sgn(ch21)} kg</b>. Vise −0,5 à −2 kg par mois.`}
  }else if(obj==="perte"){
    if(ry.rate<-4){delta=150;titre="Tu perds trop vite";txt=`Sur ${sem(ry.j)} : <b>${sgn(ry.rate)} kg par mois</b>. Vise −1 à −3 kg par mois pour garder ton muscle.`}
    else if(j21>=18&&ch21>-.2){delta=-150;titre="Ta perte de poids stagne";txt=`Sur ${sem(j21)} : <b>${sgn(ch21)} kg</b>. Vise −1 à −3 kg par mois.`}
  }else if(Math.abs(ry.rate)>.75){delta=ry.rate>0?-150:150;titre=ry.rate>0?"Ton poids monte":"Ton poids baisse";txt=`Sur ${sem(ry.j)} : <b>${sgn(ry.rate)} kg par mois</b> alors que tu veux le garder stable.`}
  if(!delta)return;
  const a=S.ajust||{};
  if(a.fait&&a.fait>shift(TODAY,-14))return;
  if(a.vu&&a.vu>shift(TODAY,-7)&&a.sens===delta)return;
  const nk=Math.max(1200,Math.round((+g.kcal+delta)/50)*50);
  box.hidden=false;
  box.innerHTML=`<b>${titre}</b><p>${txt}</p><p>Proposition : <b class="${delta<0?"dn":"up"}">${delta>0?"+":"−"}150 kcal</b> → ${fmt(nk)} kcal par jour (protéines inchangées).</p>
    <div class="r"><button type="button" class="add" id="ajOk" data-k="${nk}">Passer à ${fmt(nk)} kcal</button><button type="button" class="ghost" id="ajNo" data-s="${delta}">Pas maintenant</button></div>`;
}
$("#ajust").addEventListener("click",e=>{
  const ok=e.target.closest("#ajOk"), no=e.target.closest("#ajNo");
  if(ok){
    snapshot(); const k=+ok.dataset.k;
    const dl=k-(+(S.objectifs||{}).kcal||0); S.objectifs=Object.assign({},S.objectifs,{kcal:k}); S.ajust={fait:TODAY};
    if(S.objSport&&S.objSport.on&&dl)S.objSport=Object.assign({},S.objSport,{sport:Math.max(0,S.objSport.sport+dl),repos:Math.max(0,S.objSport.repos+dl)});
    const b=besoins(); if(b&&b.kcal)S.recoVue=b.kcal+"/"+b.prot;
    persist(); render(); renderMesures(); toast(`Objectif : ${fmt(k)} kcal par jour`);
  }else if(no){S.ajust=Object.assign({},S.ajust,{vu:TODAY,sens:+no.dataset.s});persist();renderMesures()}
});
function vers(d){const x=parse(d),j=x.getDate();return`${j<=10?"début":j<=20?"mi-":"fin"}${j>10&&j<=20?"":" "}${x.toLocaleDateString("fr-FR",{month:"long",year:"numeric"})}`}
function duree(mois){
  if(mois<1.75)return`≈ ${Math.max(1,Math.round(mois*4.35))} semaine${Math.round(mois*4.35)>1?"s":""}`;
  if(mois>24)return"plus de 2 ans";
  const m=Math.round(mois*2)/2;return`≈ ${Math.floor(m)} mois${m%1?" et demi":""}`;
}
function renderCible(sm){
  const box=$("#cibleRes"), c=S.cible;
  if(document.activeElement!==$("#cibleKg"))$("#cibleKg").value=c&&+c.kg>0?c.kg:"";
  if(!c||!(+c.kg>0)){box.innerHTML='<div class="hint">Mets un poids à atteindre : l\'app affiche ta progression et estime la date à ton rythme.</div>';return}
  if(!sm.length){box.innerHTML='<div class="hint">Ajoute une pesée pour suivre ta progression.</div>';return}
  const last=sm[sm.length-1], dep=+c.depart>0?+c.depart:last.v, reste=c.kg-last.v, total=c.kg-dep;
  if(Math.abs(reste)<.15){box.innerHTML=`<div class="mensverdict ok"><b>Cible atteinte ✓</b> ${n1(last.v)} kg en moyenne. Mets une nouvelle cible quand tu veux.</div>`;return}
  const pct=total?Math.min(100,Math.max(0,(last.v-dep)/total*100)):0;
  const ry=rythme(sm), obj=(S.profil||{}).objectif||"masse";
  let est;
  if(!ry||ry.j<14)est="Il faut environ 2 semaines de pesées pour estimer une date.";
  else if(Math.sign(ry.rate)===Math.sign(reste)&&Math.abs(ry.rate)>=.05){const m=reste/ry.rate;est=`À ton rythme actuel (${sgn(ry.rate)} kg par mois) : <b>vers ${vers(shift(TODAY,Math.round(m*30.4)))}</b> (${duree(m)}).`}
  else est=`À ton rythme actuel (${sgn(ry.rate)} kg par mois), tu ne te rapproches pas de ta cible.`;
  const oc=objInfo(obj), cons=reste>0?(oc.deficit?0:obj==="masseClassique"?1:.4):(oc.surplus?0:obj==="seche"?-1.25:-2);
  const conseil=cons?`<div class="hint">Au rythme conseillé (${sgn(cons)} kg par mois) : vers ${vers(shift(TODAY,Math.round(reste/cons*30.4)))}.</div>`:"";
  box.innerHTML=`<div class="pbar" role="img" aria-label="Progression : ${Math.round(pct)} %"><i style="width:${pct}%"></i></div>
    <div class="pbl"><span>Départ ${n1(dep)} kg</span><span>encore ${n1(Math.abs(reste))} kg</span></div>
    <div>${est}</div>${conseil}`;
}
$("#cibleKg").addEventListener("change",()=>{
  const v=parseFloat(String($("#cibleKg").value).replace(",","."));
  snapshot();
  if(v>=30&&v<=250){const l=lisse(),dep=l.length?Math.round(l[l.length-1].v*10)/10:null;if(!S.cible||+S.cible.kg!==Math.round(v*10)/10)S.cible={kg:Math.round(v*10)/10,depart:dep,date:TODAY}}
  else S.cible=null;
  persist(); renderMesures(); toast(S.cible?`Cible : ${n1(S.cible.kg)} kg`:"Cible retirée");
});
/* ---------- Courbes des mensurations ---------- */
const MENS=[["bras","Bras"],["taille","Tour de taille"],["poitrine","Poitrine"],["cuisse","Cuisse"]];
let mensSel=null;
function serieMens(k){return Object.values(S.mesures).filter(m=>m&&m.date&&+m[k]>0).sort((a,b)=>a.date<b.date?-1:1).map(m=>({date:m.date,v:+m[k]}))}
function ecart4(l){
  if(l.length<2)return null;
  const e=l[l.length-1]; let r=l.find(x=>x.date>=shift(e.date,-28))||l[0]; if(r===e)r=l[l.length-2];
  return{d:e.v-r.v,j:(parse(e.date)-parse(r.date))/864e5};
}
function mensChart(l,nom){
  const W=360,H=150,L=34,R=40,T=14,B=24, t0=parse(l[0].date).getTime(), t1=parse(l[l.length-1].date).getTime();
  let lo=Math.min(...l.map(p=>p.v)), hi=Math.max(...l.map(p=>p.v)); const pad=Math.max(.5,(hi-lo)*.2); lo=Math.floor(lo-pad); hi=Math.ceil(hi+pad);
  const x=d=>L+(t1>t0?(parse(d).getTime()-t0)/(t1-t0):.5)*(W-L-R), y=v=>T+(hi-v)/(hi-lo)*(H-T-B);
  const path=l.map((p,i)=>(i?"L":"M")+x(p.date).toFixed(1)+" "+y(p.v).toFixed(1)).join(" "), e=l[l.length-1];
  let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(nom)} : de ${n1(l[0].v)} à ${n1(e.v)} cm">`;
  for(const tv of[lo,(lo+hi)/2,hi])s+=`<line class="grid" x1="${L}" x2="${W-R}" y1="${y(tv)}" y2="${y(tv)}"/><text class="axis" x="${L-6}" y="${y(tv)+3}" text-anchor="end">${n1(tv)}</text>`;
  s+=`<path class="marea" d="${path} L${x(e.date).toFixed(1)} ${H-B} L${x(l[0].date).toFixed(1)} ${H-B} Z"/><path class="mline" d="${path}"/>`;
  if(l.length<=24)l.forEach(p=>{s+=`<circle class="mpt" cx="${x(p.date)}" cy="${y(p.v)}" r="3"/>`});
  s+=`<text class="endlab" x="${x(e.date)+7}" y="${y(e.v)+4}">${n1(e.v)}</text><text class="axis" x="${L}" y="${H-6}">${dShort(l[0].date)}</text><text class="axis" x="${W-R}" y="${H-6}" text-anchor="end">${dShort(e.date)}</text></svg>`;
  return s;
}
function verdictMens(){
  const b=ecart4(serieMens("bras")), t=ecart4(serieMens("taille")), obj=(S.profil||{}).objectif||"masse";
  if(!b||!t)return'<div class="hint">Note ton tour de bras et ton tour de taille toutes les 2 semaines : l\'app te dira si tu prends plutôt du muscle ou du gras.</div>';
  const sem=Math.max(1,Math.round(Math.max(b.j,t.j)/7)), info=`bras ${sgn(b.d)} cm, taille ${sgn(t.d)} cm en ${sem} semaine${sem>1?"s":""}`;
  if(objInfo(obj).deficit){
    if(t.d<=-.5&&b.d>=-.3)return`<div class="mensverdict ok"><b>Tu perds du ventre en gardant tes bras</b> (${info}). Parfait.</div>`;
    if(b.d<-.5)return`<div class="mensverdict warn"><b>Le bras baisse</b> (${info}) : garde tes protéines et ta muscu pour garder ton muscle.</div>`;
    return`<div class="mensverdict">Pas encore assez de changement pour conclure (${info}).</div>`;
  }
  if(b.d>=.3&&t.d<=.5)return`<div class="mensverdict ok"><b>Plutôt du muscle</b> : le bras monte et la taille reste stable (${info}). Continue comme ça.</div>`;
  if(t.d>.5&&b.d<.3)return`<div class="mensverdict warn"><b>La taille monte plus vite que le bras</b> (${info}) : le surplus est peut-être trop grand, plutôt du gras. Regarde le rythme de ton poids plus haut.</div>`;
  if(t.d>.5)return`<div class="mensverdict"><b>Le bras et la taille montent</b> (${info}) : normal en prise de masse, garde un œil sur la taille.</div>`;
  return`<div class="mensverdict">Pas encore assez de changement pour conclure (${info}). Continue à mesurer toutes les 2 semaines.</div>`;
}
function renderMens(){
  const dispo=MENS.filter(([k])=>serieMens(k).length);
  $("#mensCard").hidden=!dispo.length; if(!dispo.length)return;
  if(!mensSel||!dispo.some(([k])=>k===mensSel))mensSel=(dispo.find(([k])=>serieMens(k).length>1)||dispo[0])[0];
  $("#mensChips").innerHTML=dispo.map(([k,n])=>`<button type="button" data-mk="${k}" aria-pressed="${k===mensSel}">${n}</button>`).join("");
  const nom=MENS.find(m=>m[0]===mensSel)[1], l=serieMens(mensSel), e=l[l.length-1], d=ecart4(l);
  const bon=d?(mensSel==="taille"?d.d<=.3:d.d>=0):true;
  let h=`<div class="wnow"><span class="big">${n1(e.v)}</span><span class="u">cm</span>${d?`<span class="trend ${Math.abs(d.d)<.05?"":bon?"ok":"warn"}">${sgn(d.d)} cm en ${Math.max(1,Math.round(d.j/7))} sem.</span>`:""}</div>`;
  h+=l.length>1?`<div class="chart">${mensChart(l,nom)}</div>`:'<div class="hint">Encore une mesure pour voir la courbe.</div>';
  h+=verdictMens()+'<div class="hint">Mesure toujours au même moment (le matin, avant de manger) pour pouvoir comparer.</div>';
  $("#mensBody").innerHTML=h;
}
$("#mensChips").addEventListener("click",e=>{const b=e.target.closest("[data-mk]");if(b){mensSel=b.dataset.mk;renderMens()}});

/* ---------- Sauvegarde ---------- */
function backupInfo(){
  const n=Object.keys(S.jours).length, m=Object.keys(S.mesures).length;
  let t=`${n} jour${n>1?"s":""} de repas et ${m} mesure${m>1?"s":""} enregistrés sur ce téléphone. `;
  if(S.dernierExport){const j=Math.floor((Date.now()-new Date(S.dernierExport).getTime())/864e5);t+=j<1?"Dernier export : aujourd'hui.":`Dernier export : il y a ${j} jour${j>1?"s":""}.`}
  else t+="Aucun export pour l'instant : pense à en faire un de temps en temps.";
  $("#bInfo").textContent=t;
  renderSaveBan(); renderRestore();
}
function exportData(){return JSON.stringify({app:"prise-de-masse-seche",version:1,exporte:new Date().toISOString(),jours:S.jours,aliments:S.aliments,mesures:S.mesures,objectifs:S.objectifs,profil:S.profil,activites:S.activites,gouts:S.gouts,favoris:S.favoris,repasComposes:S.repasComposes,planSport:S.planSport,semaines:S.semaines,semaineActive:S.semaineActive,planAuto:S.planAuto,cible:S.cible,complements:S.complements,objSport:S.objSport||null,entrainements:S.entrainements||null,niveau:S.niveau,fonctions:S.fonctions,compte:S.compte?{prenom:S.compte.prenom,email:S.compte.email,cree:S.compte.cree}:null},null,1)}
$("#bExport").onclick=async()=>{
  const name="carbu-"+TODAY+".json", json=exportData();
  const file=new File([json],name,{type:"application/json"});
  try{
    if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:"Carbu"})}
    else{const a=document.createElement("a");a.href=URL.createObjectURL(file);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}
    S.dernierExport=new Date().toISOString(); persist(); backupInfo();
    say("#bStatus","Export prêt ✓","ok","status");
  }catch(e){if(e&&e.name==="AbortError")say("#bStatus","Export annulé.","","status");else say("#bStatus","Export impossible sur cet appareil.","err","status")}
};
function summary(){
  const g=S.objectifs||{};
  let t=`Récap Carbu (export du ${TODAY})\nObjectifs : ${g.kcal||"?"} kcal, ${g.prot||"?"} g de protéines par jour\n\nRepas, 14 derniers jours :\n`;
  for(let i=13;i>=0;i--){const s=shift(TODAY,-i),d=S.jours[s];if(!d||!(d.repas||[]).length)continue;const x=tot(d);
    const gl=totGL(d);
    t+=`- ${s} : ${fmt(x.k)} kcal, ${fmt(x.p)} g prot, ${fmt(gl.g)} g glucides, ${fmt(gl.l)} g lipides${d.eau?`, eau ${litres(d.eau)} L`:""}${complsPris(d).map(c=>", "+c.nom.toLowerCase()).join("")}\n`}
  const all=Object.values(S.mesures).filter(m=>m&&m.date).sort((a,b)=>a.date<b.date?-1:1);
  const pr=S.profil||{}, b=besoins();
  if(pr.age||pr.taille)t+=`\nProfil : ${pr.sexe==="f"?"femme":"homme"}, ${pr.age||"?"} ans, ${pr.taille||"?"} cm, objectif ${OBJ_LABEL[pr.objectif]||"?"}${b&&b.imc?`, IMC ${n1(b.imc)}`:""}\n`;
  const act=[];for(let i=13;i>=0;i--){const s=shift(TODAY,-i),l=S.activites[s]||[];if(l.length)act.push(`- ${s} : ${l.map(a=>`${a.label}${a.pas?" "+a.pas+" pas":a.minutes?" "+a.minutes+" min":""} (${fmt(a.kcal)} kcal)`).join(", ")}`)}
  t+="\nActivité physique, 14 derniers jours :\n"+(act.length?act.join("\n")+"\n":"- aucune activité notée\n");
  if(b&&b.tdee)t+=`Dépense estimée : ${fmt(b.tdee)} kcal/jour (dont ${fmt(b.act.avg)} kcal/jour d'activité en moyenne)\n`;
  t+="\nPoids et mensurations :\n";
  if(!all.length)t+="- aucune mesure\n";
  for(const m of all){const p=[];if(m.poids)p.push(`poids ${m.poids} kg`);if(m.taille)p.push(`tour de taille ${m.taille} cm`);if(m.bras)p.push(`bras ${m.bras} cm`);if(m.poitrine)p.push(`poitrine ${m.poitrine} cm`);if(m.cuisse)p.push(`cuisse ${m.cuisse} cm`);t+=`- ${m.date} : ${p.join(", ")}\n`}
  return t;
}
$("#bCopy").onclick=async()=>{
  const t=summary();
  try{await navigator.clipboard.writeText(t);say("#bStatus","Résumé copié ✓ Colle-le dans ta conversation avec Claude.","ok","status")}
  catch(e){say("#bStatus","Copie impossible ici, utilise plutôt Exporter.","err","status")}
};
$("#bImport").onclick=()=>$("#bFile").click();
/* Import : lecture et contrôle du fichier, aperçu, puis fusion. Une copie du journal d'avant est gardée pour revenir en arrière. */
const KEY_AVANT=KEY+"-avant-import";
const isDate=k=>/^\d{4}-\d{2}-\d{2}$/.test(k);
const isObj=v=>!!v&&typeof v==="object"&&!Array.isArray(v);
function nettoieImport(o){
  if(!isObj(o)||!(isObj(o.jours)||isObj(o.mesures)||isObj(o.aliments)))return null;
  const c=Object.assign({},o), garde=(src,ok)=>{const r={};if(isObj(src))for(const[k,v]of Object.entries(src))if(ok(k,v))r[k]=v;return r};
  c.jours=garde(o.jours,(k,v)=>isDate(k)&&isObj(v)&&(v.repas==null||Array.isArray(v.repas)));
  c.mesures=garde(o.mesures,(k,v)=>isDate(k)&&isObj(v));
  c.activites=garde(o.activites,(k,v)=>isDate(k)&&Array.isArray(v));
  c.aliments=garde(o.aliments,(k,v)=>isObj(v));
  return c;
}
let importEnAttente=null;
$("#bFile").addEventListener("change",async e=>{
  const f=e.target.files&&e.target.files[0]; e.target.value=""; if(!f)return;
  $("#bPrev").hidden=true; importEnAttente=null;
  try{
    if(f.size>10*1024*1024)throw 0;
    const o=nettoieImport(assainir(JSON.parse(await f.text()))); if(!o)throw 0;
    const dj=Object.keys(o.jours).sort(), nj=dj.length, nm=Object.values(o.mesures).filter(m=>+m.poids>0).length, nmes=Object.keys(o.mesures).length;
    const na=Object.keys(o.activites).length, nal=Object.keys(o.aliments).length;
    const communs=dj.filter(d=>S.jours[d]&&(S.jours[d].repas||[]).length).length;
    if(!nj&&!nmes&&!nal)throw 0;
    const li=[];
    if(nj)li.push(`${nj} jour${nj>1?"s":""} de repas (du ${dShort(dj[0])} au ${dShort(dj[nj-1])})`);
    if(nmes)li.push(`${nmes} mesure${nmes>1?"s":""} dont ${nm} pesée${nm>1?"s":""}`);
    if(na)li.push(`${na} jour${na>1?"s":""} d'activité`);
    if(nal)li.push(`${nal} aliment${nal>1?"s":""} retenu${nal>1?"s":""}`);
    if(isObj(o.objectifs)&&(o.objectifs.kcal||o.objectifs.prot))li.push(`objectifs : ${fmt(+o.objectifs.kcal||0)} kcal · ${+o.objectifs.prot||0} g`);
    if(Array.isArray(o.semaines)&&o.semaines.length)li.push(`${o.semaines.length} semaine${o.semaines.length>1?"s":""} type`);
    importEnAttente=o;
    $("#bPrev").innerHTML=`<b>Ce fichier contient :</b><ul>${li.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
      ${communs?`<div class="warnbox">${communs} jour${communs>1?"s":""} déjà noté${communs>1?"s":""} ici ser${communs>1?"ont":"a"} remplacé${communs>1?"s par ceux":" par celui"} du fichier.</div>`:""}
      <div class="hint">Une copie de ton journal actuel est gardée : tu pourras revenir en arrière.</div>
      <div class="btns2"><button type="button" class="ghost" id="bPrevNo">Annuler</button><button type="button" class="add" id="bPrevOk">Importer</button></div>`;
    $("#bPrev").hidden=false; say("#bStatus","","","status");
  }catch(err){say("#bStatus","Ce fichier n'est pas un export de l'app (ou il est abîmé).","err","status")}
});
$("#bPrev").addEventListener("click",e=>{
  if(e.target.closest("#bPrevNo")){importEnAttente=null;$("#bPrev").hidden=true;return}
  if(!e.target.closest("#bPrevOk")||!importEnAttente)return;
  const o=importEnAttente;
  let copie=true; try{localStorage.setItem(KEY_AVANT,JSON.stringify({date:new Date().toISOString(),etat:S}))}catch(err){copie=false}
  snapshot();
  Object.assign(S.jours,o.jours); Object.assign(S.aliments,o.aliments); Object.assign(S.mesures,o.mesures);
  if(isObj(o.objectifs)&&(o.objectifs.kcal||o.objectifs.prot))S.objectifs={kcal:+o.objectifs.kcal||0,prot:+o.objectifs.prot||0};
  if(isObj(o.profil)&&Object.keys(o.profil).length)S.profil=Object.assign({},S.profil,o.profil);
  Object.assign(S.activites,o.activites);
  if(isObj(o.gouts)&&Array.isArray(o.gouts.aime))S.gouts={aime:o.gouts.aime.slice(),seulement:!!o.gouts.seulement,aliments:Array.isArray(o.gouts.aliments)?o.gouts.aliments.slice():[]};
  if(isObj(o.favoris))Object.assign(S.favoris,o.favoris);
  if(isObj(o.repasComposes))Object.assign(S.repasComposes,o.repasComposes);
  if(isObj(o.planSport)&&Object.keys(o.planSport).length)S.planSport=JSON.parse(JSON.stringify(o.planSport));
  if(isObj(o.entrainements)&&Array.isArray(o.entrainements.seances))S.entrainements={seances:o.entrainements.seances.filter(isObj).slice(-400),programmes:Array.isArray(o.entrainements.programmes)?o.entrainements.programmes.filter(isObj):[],perso:Array.isArray(o.entrainements.perso)?o.entrainements.perso.filter(isObj):[]};
  if(isObj(o.objSport))S.objSport={on:!!o.objSport.on,sport:Math.max(0,Math.round(+o.objSport.sport||0)),repos:Math.max(0,Math.round(+o.objSport.repos||0))};
  if(Array.isArray(o.semaines)&&o.semaines.length){S.semaines=JSON.parse(JSON.stringify(o.semaines.filter(isObj)));S.semaineActive=o.semaineActive||(S.semaines[0]||{}).id}
  if(isObj(o.planAuto))S.planAuto=Object.assign({},o.planAuto);
  if(isObj(o.cible)&&+o.cible.kg>0)S.cible=Object.assign({},o.cible);
  if(typeof o.niveau==="string"&&(NIVEAUX[o.niveau]||o.niveau==="perso")){S.niveau=o.niveau;S.fonctions=isObj(o.fonctions)?Object.assign({},o.fonctions):null;S.nivChoisi=true}
  /* Compte : prénom et email seulement (jamais d'empreinte de mot de passe dans un export) ; un compte déjà sur ce téléphone est gardé. */
  if(!S.compte&&isObj(o.compte)&&typeof o.compte.email==="string")S.compte={prenom:String(o.compte.prenom||"").slice(0,30),email:String(o.compte.email).slice(0,120),cree:o.compte.cree||new Date().toISOString(),hash:null,connecte:true};
  if(isObj(o.complements)&&Array.isArray(o.complements.actifs))S.complements={actifs:o.complements.actifs.slice(),perso:isObj(o.complements.perso)?Object.assign({},o.complements.perso):{}};
  semainesInit();
  S.onboarded=true; $("#onb").hidden=true; importEnAttente=null; $("#bPrev").hidden=true;
  if(!persist()){try{S=Object.assign(emptyState(),JSON.parse(undoSnap))}catch(err){}say("#bStatus","Import impossible : stockage plein ou bloqué.","err","status");return}
  renderAll();
  const nj=Object.keys(o.jours).length;
  say("#bStatus",`Importé ✓ ${nj} jour${nj>1?"s":""} de repas.${copie?"":" (Pas de place pour garder la copie d'avant.)"}`,"ok","status");
  toast("Import terminé");
  if(compteObligatoire())ouvrirCreation("force");
});
function renderRestore(){
  let a=null; try{a=JSON.parse(localStorage.getItem(KEY_AVANT)||"null")}catch(e){}
  const b=$("#bRestore"); b.hidden=!(a&&a.etat);
  if(a&&a.date)b.textContent=`Revenir au journal d'avant l'import du ${new Date(a.date).toLocaleDateString("fr-FR",{day:"numeric",month:"long"})}`;
}
$("#bRestore").onclick=()=>{
  let a=null; try{a=JSON.parse(localStorage.getItem(KEY_AVANT)||"null")}catch(e){}
  if(!a||!a.etat)return;
  snapshot(); S=Object.assign(emptyState(),assainir(a.etat)); semainesInit();
  if(!persist()){say("#bStatus","Impossible : stockage plein ou bloqué.","err","status");return}
  try{localStorage.removeItem(KEY_AVANT)}catch(e){}
  renderAll(); say("#bStatus","Journal d'avant l'import remis ✓","ok","status"); toast("Journal d'avant l'import remis");
};
/* Rappel de sauvegarde sur Aujourd'hui : dernier export de plus de 7 jours (ou jamais, avec plus de 7 jours de journal). */
function renderSaveBan(){
  const ban=$("#saveBan"), dates=Object.keys(S.jours).sort();
  const jours=d=>Math.floor((parse(TODAY)-parse(d))/864e5);
  const depuis=S.dernierExport?jours(ds(new Date(S.dernierExport))):(dates.length?jours(dates[0]):0);
  const vu=S.rappelExport&&jours(S.rappelExport)<3;
  if(dates.length<3||depuis<=7||vu){ban.hidden=true;return}
  ban.hidden=false;
  ban.innerHTML=`<div class="t">Pense à sauvegarder ton journal</div>
    <p>${S.dernierExport?`Ton dernier export date de ${depuis} jours.`:"Tu n'as encore jamais exporté ton journal."} Supprimer l'app de l'écran d'accueil efface tout.</p>
    <div class="r"><button type="button" class="ok" id="saveOk">Exporter maintenant</button><button type="button" class="later" id="saveLater">Plus tard</button></div>`;
}
$("#saveBan").addEventListener("click",e=>{
  if(e.target.closest("#saveOk"))$("#bExport").onclick();
  else if(e.target.closest("#saveLater")){S.rappelExport=TODAY;persist();renderSaveBan()}
});

/* ---------- Planning du lendemain et liste de courses ---------- */
const PLAN_SLOTS=[["matin",.25,"Petit-déj"],["midi",.35,"Déjeuner"],["collation",.12,"Collation"],["soir",.28,"Dîner"]];
function jit(key){let h=2166136261;for(const c of key){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return((h>>>0)%1000)/1000}
function planPick(slot,share,seed,date){
  const g=objJour(date), Tk=(+g.kcal||0)*share, Tp=(+g.prot||0)*share, key=date+slot+seed;
  if(slot==="collation"){
    const pool=IDEAS.filter(x=>x.type==="collation"&&aime(x)).map(x=>{const b=build(x,1);return{b,s:fit(b,Tk,Tp,Tk*1.2)+objBonus(b)*.6+jit(key+x.nom)*.35}});
    pool.sort((a,b)=>b.s-a.s); return pool[0]?pool[0].b:null;
  }
  const pool=[...IDEAS.filter(x=>x.type==="repas"&&x.m.includes(slot)),...(slot==="matin"?[]:[...mondeIdeas(),...platsAimes()])].filter(aime)
    .map(x=>{const b=sized(x,Tk);return{b,s:fit(b,Tk,Tp,Tk*1.15)+objBonus(b)+jit(key+x.nom)*.35+(x.aimeDirect&&gouts().seulement?.1:0)}});
  pool.sort((a,b)=>b.s-a.s); return pool[0]?pool[0].b:null;
}
function genPlan(date){
  const seeds={matin:0,midi:0,collation:0,soir:0}, repas={};
  for(const[k,sh]of PLAN_SLOTS)repas[k]=planPick(k,sh,0,date);
  S.planning={date,seeds,repas,coches:{},ajoutes:{}}; persist();
}
function courses(P){
  const m=new Map();
  for(const[k]of PLAN_SLOTS){const r=P.repas[k];if(!r)continue;for(const row of r.rows){const e=m.get(row.n)||{nom:row.n,g:0};e.g+=row.g;m.set(row.n,e)}}
  return[...m.values()].map(e=>{const u=unitFor(e.nom);const n=u?Math.ceil(e.g/u.g*2)/2:0;return{...e,q:u&&n?`${fmtQty(n)} ${n>1?u.p:u.s} (${Math.round(e.g)} g)`:e.g>=1000?`${(Math.round(e.g/100)/10).toLocaleString("fr-FR")} kg`:`${Math.round(e.g)} g`}}).sort((a,b)=>a.nom.localeCompare(b.nom,"fr"));
}
function renderPlan(){
  const P=S.planning, dem=shift(TODAY,1), box=$("#plan"), g=objJour(P&&P.date||dem);
  const actif=P&&(P.date===TODAY||P.date===dem)?P:null;
  $("#planTitle").textContent=actif&&actif.date===TODAY?"Planning du jour":"Planning de demain";
  if(!actif){
    box.innerHTML=(g.kcal>0||g.prot>0)?'<div class="hint">L\'app prépare tes 4 repas de demain selon tes objectifs et tes goûts, avec la liste de courses.</div><button type="button" class="add" id="planGo">Préparer le planning de demain</button>'
      :'<div class="hint">Règle tes objectifs (onglet Profil) pour préparer un planning.</div>';
    return;
  }
  const jour=actif.date===TODAY, t={k:0,p:0};
  let h="";
  for(const[k,,lab]of PLAN_SLOTS){
    const r=actif.repas[k]; if(!r)continue; t.k+=r.k; t.p+=r.p;
    const fait=actif.ajoutes&&actif.ajoutes[k];
    h+=`<div class="pmeal"><div class="ph"><div><div class="eyebrow">${lab}</div><div class="t">${esc(r.nom)}${r.monde&&r.orig?`<span class="tag">${esc(r.orig)}</span>`:""}</div></div>${jour?`<button type="button" class="pill${fait?" ghostpill":""}" data-padd="${k}" ${fait?"disabled":""}>${fait?"Ajouté ✓":"Ajouter"}</button>`:`<button type="button" class="pill ghostpill" data-pchg="${k}">Changer</button>`}</div><div class="items">${r.rows.map(x=>esc(x.lab)).join(" · ")}</div><div class="vals"><span class="k">${fmt(r.k)} kcal</span> · <span class="p">${fmt(r.p)} g prot</span></div></div>`;
  }
  const c=courses(actif), coch=actif.coches||{};
  h+=`<div class="hint">Total : <b class="mono">${fmt(t.k)} kcal · ${fmt(t.p)} g</b>${g.kcal?` pour un objectif de ${fmt(g.kcal)} kcal · ${g.prot||0} g`:""}.</div>
    <details class="more" id="coursesMore"><summary>Liste de courses (${c.length})</summary><div class="courses">${c.map((x,i)=>`<label><input type="checkbox" data-ci="${i}" ${coch[x.nom]?"checked":""}><span>${esc(x.nom)}</span><span class="q">${esc(x.q)}</span></label>`).join("")}</div>
    <div class="btns2" style="padding-bottom:12px"><button type="button" class="ghost" id="coursesCopy">Copier la liste</button><button type="button" class="ghost" id="planDel">Supprimer le planning</button></div></details>`;
  box.innerHTML=h;
}
$("#plan").addEventListener("click",e=>{
  if(e.target.closest("#planGo")){genPlan(shift(TODAY,1));renderPlan();return}
  const chg=e.target.closest("[data-pchg]");
  if(chg){const P=S.planning,k=chg.dataset.pchg,sh=PLAN_SLOTS.find(x=>x[0]===k)[1];P.seeds[k]=(P.seeds[k]||0)+1;P.repas[k]=planPick(k,sh,P.seeds[k],P.date);persist();renderPlan();return}
  const add=e.target.closest("[data-padd]");
  if(add){const P=S.planning,k=add.dataset.padd,r=P.repas[k];if(!r)return;snapshot();
    const d=clone(day(TODAY));d.repas=d.repas||[];for(const row of r.rows)d.repas.push(rowEntry(row,k));
    P.ajoutes=Object.assign({},P.ajoutes,{[k]:true});cur=TODAY;if(save(d))toast(`${r.nom} ajouté`);return}
  if(e.target.closest("#planDel")){snapshot();S.planning=null;persist();renderPlan();toast("Planning supprimé");return}
  if(e.target.closest("#coursesCopy")){
    const c=courses(S.planning),t=`Courses pour le ${parse(S.planning.date).toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})}\n`+c.map(x=>`- ${x.nom} : ${x.q}`).join("\n");
    navigator.clipboard.writeText(t).then(()=>toast("Liste copiée ✓"),()=>toast("Copie impossible ici"));undoSnap=null;
  }
});
$("#plan").addEventListener("change",e=>{
  const cb=e.target.closest("[data-ci]"); if(!cb||!S.planning)return;
  const x=courses(S.planning)[+cb.dataset.ci]; if(!x)return;
  S.planning.coches=Object.assign({},S.planning.coches,{[x.nom]:cb.checked}); persist();
});

/* ---------- Onglets ---------- */
const TABS=["today","repas","sport","prog","profil","add"];
function showTab(t){
  if(!TABS.includes(t))t="today";
  for(const id of["#status","#frStatus","#aStatus","#mStatus","#bStatus"]){const e=$(id);if(e&&e.classList.contains("ok")){e.textContent="";e.classList.remove("ok")}}
  if(t==="add"){$("#v-add").hidden=false;document.body.classList.add("addopen");$("#v-add").scrollTop=0;return}
  $("#v-add").hidden=true; document.body.classList.remove("addopen");
  for(const k of TABS)if(k!=="add")$("#v-"+k).hidden=k!==t;
  document.querySelectorAll(".tabb").forEach(b=>{if(b.dataset.tab===t)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
  if(t==="repas")renderRepasTab();
  if(t==="sport")renderSportTab();
  window.scrollTo(0,0);
}
function fermerAjout(){$("#v-add").hidden=true;document.body.classList.remove("addopen")}
$("#addClose").onclick=fermerAjout;
/* Toucher la zone assombrie autour de la fenêtre la ferme aussi. */
document.addEventListener("click",e=>{if(e.target===document.body&&document.body.classList.contains("addopen"))fermerAjout()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#v-add").hidden)fermerAjout()});
document.querySelector(".tabbar").addEventListener("click",e=>{const b=e.target.closest(".tabb");if(!b)return;if(b.dataset.tab==="today")closePanel(true);showTab(b.dataset.tab)});

/* ---------- Annuler : photo de l'état juste avant une action, restaurée par le bandeau ---------- */
let undoSnap=null, toastTimer=0;
function snapshot(){undoSnap=JSON.stringify(S)}
function toast(msg){
  const t=$("#toast"); $("#toastMsg").textContent=msg; $("#toastUndo").hidden=!undoSnap; t.hidden=false;
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>{t.hidden=true;undoSnap=null},6000);
}
$("#toastUndo").addEventListener("click",()=>{
  if(!undoSnap)return;
  try{S=Object.assign(emptyState(),JSON.parse(undoSnap))}catch(e){return}
  undoSnap=null; persist(); renderAll(); $("#toast").hidden=true;
});
function renderAll(){applyFonctions();if(panel&&panel!=="repas"&&!fOn(panel))closePanel();renderGouts();fillDatalist();render();renderMesures();backupInfo();renderRcList();renderProgAct()}

/* ---------- Portions en unités ---------- */
/* [motif sur le nom sans accents, singulier, pluriel, grammes par unité] */
const UNITS=[
 [/^blancs? d.?oeuf/,"blanc","blancs",33],[/^oeuf/,"œuf","œufs",60],[/^banane/,"banane","bananes",120],[/^pomme(?! de terre)/,"pomme","pommes",150],
 [/^poire/,"poire","poires",150],[/^orange/,"orange","oranges",150],[/^clementine/,"clémentine","clémentines",70],[/^kiwi/,"kiwi","kiwis",75],
 [/^avocat/,"avocat","avocats",150],[/^tomate/,"tomate","tomates",120],[/^dattes?/,"datte","dattes",8],
 [/^pain de mie/,"tranche","tranches",25],[/^baguette/,"quart de baguette","quarts de baguette",62],[/^pain(?! au)/,"tranche","tranches",40],
 [/^biscotte/,"biscotte","biscottes",9],[/^(jambon|blanc de dinde en tranches)/,"tranche","tranches",40],
 [/^skyr/,"pot","pots",150],[/^petit.suisse/,"petit-suisse","petits-suisses",60],[/^(yaourt|fromage blanc|creme dessert|compote)/,"pot","pots",125],
 [/^(whey|caseine|gainer)/,"dose","doses",30],[/^croissant/,"croissant","croissants",60],[/^(pain au chocolat|chocolatine)/,"pain au chocolat","pains au chocolat",70],
 [/^viennoise/,"viennoise","viennoises",90],[/^pain aux raisins/,"pain aux raisins","pains aux raisins",90],[/^brioche/,"tranche","tranches",35],
 [/^(cookie)/,"cookie","cookies",25],[/^crepe/,"crêpe","crêpes",60],[/^gaufre/,"gaufre","gaufres",50],[/^muffin/,"muffin","muffins",90],[/^donut/,"donut","donuts",60],
 [/^chocolat (noir|au lait)/,"carré","carrés",5],[/^barre/,"barre","barres",50],
 [/^huile/,"c. à soupe","c. à soupe",10],[/^(beurre de cacahuete|pate a tartiner)/,"c. à soupe","c. à soupe",15],[/^beurre$/,"noisette","noisettes",10],[/^miel|^confiture/,"c. à café","c. à café",8],
 [/^steak hache/,"steak","steaks",125],[/^nuggets/,"nugget","nuggets",18],[/^(hamburger|cheeseburger)/,"burger","burgers",220],[/^pizza/,"part","parts",120],
 [/^croque/,"croque","croques",150],[/^sandwich/,"sandwich","sandwichs",220],[/^kebab complet/,"kebab","kebabs",350],[/^tacos$/,"tacos","tacos",400],
 [/^(amandes|noix|cacahuetes)/,"poignée","poignées",25],[/^(soda|biere|boisson energisante)/,"canette","canettes",330],[/^(lait|jus d.orange|smoothie)/,"verre","verres",250]
];
function unitFor(name){const n=norm(name);for(const[re,s1,s2,g]of UNITS)if(re.test(n))return{s:s1,p:s2,g};return null}
let uMode="g", uQty=1, uKey="", uCur=null;
const fmtQty=q=>q===.5?"½":String(q).replace(".",",");
function uReset(){uMode="g";uQty=1;uKey="";uCur=null}
function quantiteLabel(g){
  if(uMode==="u"&&uCur&&uQty>0)return`${fmtQty(uQty)} ${uQty>1?uCur.p:uCur.s} · ${Math.round(g)} g`;
  return g?Math.round(g*10)/10+" g":"";
}
function uApply(){if(uMode==="u"&&uCur){$("#fG").value=Math.round(uQty*uCur.g);recalcCore()}uSync()}
function uSync(){
  const name=$("#fAl").value, f=name.trim()?findFood(name):null, u=f?unitFor(f.nom)||unitFor(name):null;
  const key=f?norm(f.nom):"";
  if(key!==uKey){uKey=key;uCur=u;if(u&&!(+$("#fG").value>0)){uMode="u";uQty=1;uApply();return}if(!u)uMode="g"}
  uCur=u;
  $("#uBox").hidden=!u; $("#fGL").hidden=!!u&&uMode==="u";
  if(!u)return;
  $("#uModeU").textContent=`${u.s} (${u.g} g)`;
  $("#uModeU").setAttribute("aria-pressed",uMode==="u"); $("#uModeG").setAttribute("aria-pressed",uMode==="g");
  $("#uStep").hidden=uMode!=="u"; $("#uQuick").hidden=uMode!=="u";
  $("#uQty").textContent=fmtQty(uQty); $("#uLab").textContent=`${uQty>1?u.p:u.s} · ${Math.round(uQty*u.g)} g`;
  $("#uQuick").innerHTML=[.5,1,2,3,4].map(q=>`<button type="button" data-q="${q}" aria-pressed="${q===uQty}">${fmtQty(q)}</button>`).join("");
}
function recalc(){if(phCheck())return;recalcCore();uSync()}
/* ---------- Ajout en une phrase : « 200 g riz, 150 g poulet, 2 œufs » ---------- */
const NB_MOTS={un:1,une:1,deux:2,trois:3,quatre:4,cinq:5,six:6,sept:7,huit:8,dix:10,demi:.5,demie:.5};
const PH_UNITS=[[/^(kg|kgs|kilos?)$/,"kg"],[/^(g|gr|grs|grammes?)$/,"g"],[/^cl$/,"cl"],[/^ml$/,"ml"],[/^(l|litres?)$/,"l"],[/^tranches?$/,"tranche"],[/^pots?$/,"pot"],[/^(doses?|scoops?|mesurettes?)$/,"dose"],
 [/^(cs|cas|c\.a\.s|cuilleres?|cuill)$/,"cs"],[/^verres?$/,"verre"],[/^poignees?$/,"poignee"],[/^parts?$/,"part"],[/^bols?$/,"bol"],[/^(assiettes?)$/,"assiette"]];
const PH_G={tranche:40,pot:125,dose:30,cs:15,verre:250,poignee:25,part:120,bol:300,assiette:350};
let phText=null, phRows=[];
const phOn=()=>/[,;+\n]/.test($("#fAl").value);
function phEntry(o){return o?{nom:o.nom,k:+o.k||0,p:+o.p||0,g:o.g,l:o.l,src:o.src}:null}
function phParse(seg){
  let s=seg.trim().replace(/(\d)([a-zA-Zàâäéèêëîïôöûüç])/g,"$1 $2").replace(/\s+/g," "); if(!s)return null;
  const w=s.split(" "); let n=null,u=null,uTxt="";const rest=[];
  for(let i=0;i<w.length;i++){
    const t=w[i], tl=norm(t);
    if(n===null&&(/^\d+([.,]\d+)?$/.test(t)||/^\d+\/\d+$/.test(t)||t==="½"||(NB_MOTS[tl]!=null&&(i===0||rest.length)))){
      n=/^\d+\/\d+$/.test(t)?t.split("/").reduce((a,b)=>+a/+b):/^\d/.test(t)?parseFloat(t.replace(",",".")):t==="½"?.5:NB_MOTS[tl];
      const nx=w[i+1]?norm(w[i+1]):"", um=nx&&PH_UNITS.find(([re])=>re.test(nx));
      if(um){u=um[1];uTxt=w[i+1];i++}
      continue;
    }
    rest.push(t);
  }
  const nom=rest.join(" ").replace(/^(de |d'|d’|des |du |de la |la |le |les )/i,"").trim();
  if(!nom)return{seg:s,nom:"",f:null,cands:[],g:0,lab:"",warn:true};
  const ff=findFood(nom), f=ff?{nom:ff.nom,k:ff.kcal100,p:ff.prot100,g:ff.gluc100,l:ff.lip100,src:ff.src}:null;
  const cands=candidates(nom,6).map(phEntry); if(f&&!cands.some(c=>norm(c.nom)===norm(f.nom)))cands.unshift(f);
  const uu=(f&&unitFor(f.nom))||unitFor(nom);
  let g=0,lab="",warn=!f||!!(ff&&ff.approx&&!norm(nom).split(" ").every(m=>norm(ff.nom).includes(m.replace(/(s|x)$/,""))));
  if(u==="g")g=n; else if(u==="kg")g=n*1000; else if(u==="cl")g=n*10; else if(u==="ml")g=n; else if(u==="l")g=n*1000;
  else if(u){const per=uu&&norm(uu.s).startsWith(u.slice(0,4))?uu.g:PH_G[u];g=n*per;lab=`${fmtQty(n)} ${uTxt}`}
  else if(uu&&/^quart de /.test(uu.s)){g=(n??1)*uu.g*4;lab=`${fmtQty(n??1)} ${uu.s.replace(/^quart de /,"")}`}
  else if(n!=null){if(uu){g=n*uu.g;lab=`${fmtQty(n)} ${n>1?uu.p:uu.s}`}else if(n>=15)g=n;else{g=n*100;warn=true}}
  else if(uu){g=uu.g;lab=`1 ${uu.s}`}else{g=100;warn=true}
  return{seg:s,nom,f,cands,g:Math.round(g),lab,warn};
}
function phCheck(){
  const on=phOn(); $("#f").classList.toggle("phrase",on); $("#phBox").hidden=!on;
  if(!on){if(phText!==null){phText=null;phRows=[];$("#fSubmit").textContent="Ajouter"}return false}
  const v=$("#fAl").value;
  if(v!==phText){phText=v;phRows=v.split(/[,;+\n]/).map(phParse).filter(Boolean)}
  phRender(); return true;
}
function phVals(r){if(!r.f||!(r.g>0))return null;const k=r.f.k*r.g/100,p=r.f.p*r.g/100;return{k,p,gl:r.f.g!=null&&r.f.l!=null?{gluc:Math.round(r.f.g*r.g/10)/10,lip:Math.round(r.f.l*r.g/10)/10}:{}}}
function phRender(){
  const ok=phRows.filter(r=>phVals(r));
  let tk=0,tp=0; for(const r of ok){const v=phVals(r);tk+=v.k;tp+=v.p}
  $("#phBox").innerHTML=(phRows.length?phRows.map((r,i)=>{
    const v=phVals(r), st=!r.f?'<span class="phst no" aria-label="Pas trouvé">?</span>':r.warn?'<span class="phst warn" aria-label="À vérifier">!</span>':'<span class="phst ok" aria-label="Reconnu">✓</span>';
    const l1=r.f?`<select data-phf="${i}" aria-label="Aliment pour « ${esc(r.seg)} »">${r.cands.map((c,j)=>`<option value="${j}"${norm(c.nom)===norm(r.f.nom)?" selected":""}>${esc(c.nom)}</option>`).join("")}</select>`
      :`<span class="phnf">${esc(r.nom||r.seg)}<small class="phhint" style="display:block;font-weight:400">pas trouvé : ajoute-le seul pour l'estimer</small></span>`;
    return`<div class="phrow${r.f?"":" no"}">
      <div class="phl1">${st}${l1}<button type="button" class="phx" data-phx="${i}" aria-label="Retirer ${esc(r.nom||r.seg)}">×</button></div>
      ${r.f?`<div class="phl2"><label class="phg"><input type="number" inputmode="decimal" min="0" data-phg="${i}" value="${r.g||""}" aria-label="Grammes de ${esc(r.f.nom)}">g</label><span class="phq">${esc(r.lab)}</span><span class="phv">${v?`${fmt(v.k)} kcal · ${fmt(v.p)} g`:"—"}</span></div>`:""}
    </div>`}).join(""):"")
    +(ok.length?`<div class="phtot"><span class="phhint">${ok.length} aliment${ok.length>1?"s":""}${phRows.some(r=>r.warn&&r.f)?" · vérifie ceux marqués !":""}</span><span><b style="color:var(--accent)">${fmt(tk)} kcal</b> · <b style="color:var(--prot)">${fmt(tp)} g prot.</b></span></div>`
      :`<div class="phhint">Sépare les aliments par des virgules : « 200 g riz, 150 g poulet, 2 œufs ».</div>`);
  $("#fSubmit").textContent=ok.length?`Tout ajouter (${ok.length}) ${AU_MOMENT[$("#fM").value]||""}`:"Ajouter";
}
$("#phBox").addEventListener("change",e=>{
  const f=e.target.closest("[data-phf]"), g=e.target.closest("[data-phg]");
  if(f){const r=phRows[+f.dataset.phf];r.f=r.cands[+f.value];r.warn=false;const uu=unitFor(r.f.nom);if(r.lab&&uu&&/^\d/.test(r.lab)){const q=parseFloat(r.lab.replace(",","."))||1;r.g=Math.round(q*uu.g)}phRender()}
  if(g){const r=phRows[+g.dataset.phg];r.g=Math.max(0,+g.value||0);r.lab="";r.warn=false;phRender()}
});
$("#phBox").addEventListener("click",e=>{
  const x=e.target.closest("[data-phx]"); if(!x)return;
  phRows.splice(+x.dataset.phx,1);
  if(!phRows.length){$("#fAl").value="";phCheck();recalc();return}
  phRender();
});
function phAdd(){
  const ok=phRows.filter(r=>phVals(r)); if(!ok.length)return;
  const mo=$("#fM").value; snapshot(); const d=clone(day(cur)); d.repas=d.repas||[];
  for(const r of ok){const v=phVals(r);d.repas.push(Object.assign({moment:mo,aliment:r.f.nom,quantite:r.lab?`${r.lab} · ${r.g} g`:`${r.g} g`,grammes:r.g,kcal:Math.round(v.k),prot:Math.round(v.p*10)/10},v.gl))}
  if(save(d)){$("#fAl").value="";phCheck();recalc();toast(`${ok.length} aliment${ok.length>1?"s":""} ajouté${ok.length>1?"s":""} ${AU_MOMENT[mo]||""}`)}
}
$("#uModeU").onclick=()=>{uMode="u";if(!(uQty>0))uQty=1;uApply()};
$("#uModeG").onclick=()=>{uMode="g";uSync()};
$("#uMinus").onclick=()=>{uQty=uQty>1?uQty-1:.5;uApply()};
$("#uPlus").onclick=()=>{uQty=uQty<1?1:uQty+1;uApply()};
$("#uQuick").addEventListener("click",e=>{const b=e.target.closest("[data-q]");if(!b)return;uQty=+b.dataset.q;uApply()});
$("#fG").addEventListener("input",()=>{if(uMode==="u"&&uCur&&Math.round(uQty*uCur.g)!==Math.round(+$("#fG").value)){uMode="g";uSync()}});

/* ---------- Récents, favoris, mes repas ---------- */
let listTab="recents";
const itemKey=a=>slug(a);
function recents(){
  const out=[], seen=new Set();
  const dates=Object.keys(S.jours).filter(d=>d<=TODAY&&d>=shift(TODAY,-60)).sort().reverse();
  for(const d of dates){const l=(S.jours[d].repas||[]).slice().reverse();for(const r of l){const k=itemKey(r.aliment);if(!r.aliment||seen.has(k))continue;seen.add(k);out.push(r);if(out.length>=25)return out}}
  return out;
}
const itemLine=r=>`${r.quantite?esc(r.quantite)+" · ":""}<span class="mono">${fmt(+r.kcal||0)} kcal · ${fmt(+r.prot||0)} g</span>`;
let listData=[], rcPick=null;
function renderLists(){
  document.querySelectorAll(".seg [data-list]").forEach(b=>b.setAttribute("aria-selected",b.dataset.list===listTab));
  const box=$("#listBox");
  if(listTab==="repas"){
    listData=Object.entries(S.repasComposes).map(([id,r])=>({id,...r}));
    if(!listData.length){box.innerHTML='<div class="li"><div class="hint">Crée un repas composé dans Profil, ou enregistre un repas de ta journée avec « Enregistrer comme repas composé ».</div></div>';return}
    box.innerHTML=listData.map((r,i)=>{const t=tot({repas:r.items||[]}),pp=rcPartsOf(r);return`<div class="li"><div class="nm">${esc(r.nom)}<small>${pp>1?`recette ${pp} parts`:`${(r.items||[]).length} ingrédient${(r.items||[]).length>1?"s":""}`} · <span class="mono">${fmt(t.k/pp)} kcal · ${fmt(t.p/pp)} g${pp>1?" la part":""}</span></small></div><button class="go" data-go="${i}" aria-label="Ajouter ${esc(r.nom)}">+</button></div>${rcPick===i?`<div class="rcpick"><span>J'en mange</span>${[.5,1,1.5,2].map(q=>`<button type="button" data-rq2="${q}">${partsLab(q)}</button>`).join("")}</div>`:""}`}).join("");
    return;
  }
  listData=listTab==="favoris"?Object.values(S.favoris):recents();
  if(!listData.length){box.innerHTML=`<div class="li"><div class="hint">${listTab==="favoris"?"Touche ☆ sur un aliment récent pour le garder ici.":"Tes derniers aliments apparaîtront ici, pour les remettre en un appui."}</div></div>`;return}
  box.innerHTML=listData.map((r,i)=>{const fav=!!S.favoris[itemKey(r.aliment)];return`<div class="li"><button type="button" class="nm" data-fill="${i}">${esc(r.aliment)}<small>${itemLine(r)}</small></button><button type="button" class="star" data-star="${i}" aria-pressed="${fav}" aria-label="${fav?"Retirer des":"Ajouter aux"} favoris">${fav?"★":"☆"}</button><button type="button" class="go" data-go="${i}" aria-label="Ajouter ${esc(r.aliment)}">+</button></div>`}).join("");
}
function addItems(items,label){
  snapshot();
  const d=clone(day(cur)); d.repas=d.repas||[]; const mo=$("#fM").value;
  for(const r of items)d.repas.push(Object.assign({moment:mo,aliment:r.aliment,quantite:r.quantite||"",grammes:+r.grammes||0,kcal:+r.kcal||0,prot:+r.prot||0},r.gluc!=null?{gluc:r.gluc,lip:r.lip}:{}));
  if(save(d))toast(`${label} ajouté${items.length>1?"s":""} ${AU_MOMENT[mo]||""}`);
}
document.querySelector(".seg").addEventListener("click",e=>{const b=e.target.closest("[data-list]");if(!b)return;listTab=b.dataset.list;rcPick=null;renderLists()});
$("#listBox").addEventListener("click",e=>{
  const go=e.target.closest("[data-go]"), st=e.target.closest("[data-star]"), fi=e.target.closest("[data-fill]");
  const rq=e.target.closest("[data-rq2]");
  if(rq){const r=listData[rcPick];if(!r)return;const q=+rq.dataset.rq2,pp=rcPartsOf(r),f=q/pp,t=tot({repas:r.items||[]}),gl=totGL({repas:r.items||[]}),g=(r.items||[]).reduce((a,x)=>a+(+x.grammes||0),0);
    rcPick=null;addItems([{aliment:r.nom,quantite:`${partsLab(q)} · ${Math.round(g*f)} g`,grammes:Math.round(g*f),kcal:Math.round(t.k*f),prot:Math.round(t.p*f*10)/10,gluc:Math.round(gl.g*f*10)/10,lip:Math.round(gl.l*f*10)/10}],`${partsLab(q)} de ${r.nom}`);return}
  if(go){const r=listData[+go.dataset.go];if(!r)return;if(listTab==="repas"&&rcPartsOf(r)>1){rcPick=rcPick===+go.dataset.go?null:+go.dataset.go;renderLists();return}if(listTab==="repas")addItems(r.items||[],r.nom);else addItems([r],r.aliment);return}
  if(st){const r=listData[+st.dataset.star];if(!r)return;const k=itemKey(r.aliment);
    if(S.favoris[k])delete S.favoris[k];else S.favoris[k]=Object.assign({aliment:r.aliment,quantite:r.quantite||"",grammes:+r.grammes||0,kcal:+r.kcal||0,prot:+r.prot||0},r.gluc!=null?{gluc:r.gluc,lip:r.lip}:{});
    persist();renderLists();return}
  if(fi){const r=listData[+fi.dataset.fill];if(!r)return;
    $("#fAl").value=r.aliment;$("#fG").value=r.grammes||"";manual=false;uReset();recalc();
    const m=String(r.quantite||"").match(/^([\d½,.]+)\s/);
    if(m&&uCur){uQty=m[1]==="½"?.5:parseFloat(m[1].replace(",","."));uMode="u";uApply()}
    $("#v-add").scrollTo({top:0,behavior:"smooth"});}
});

/* ---------- Copier un repas de la veille ---------- */
const MOMENT_VEILLE={matin:"Petit-déj",midi:"Déjeuner",collation:"Collation",soir:"Dîner"};
function renderCopy(){
  const y=shift(cur,-1), l=day(y).repas||[], box=$("#copyY");
  const ms=MOMENTS.map(([k])=>k).filter(k=>l.some(r=>(r.moment||"midi")===k));
  $("#copyBox").hidden=!ms.length;
  box.innerHTML=ms.map(k=>{const t=tot({repas:l.filter(r=>(r.moment||"midi")===k)});return`<button type="button" class="cchip" data-copy="${k}">${MOMENT_VEILLE[k]} de la veille<small>${fmt(t.k)} kcal · ${fmt(t.p)} g</small></button>`}).join("");
}
$("#copyY").addEventListener("click",e=>{
  const b=e.target.closest("[data-copy]"); if(!b)return;
  const k=b.dataset.copy, items=(day(shift(cur,-1)).repas||[]).filter(r=>(r.moment||"midi")===k);
  snapshot(); const d=clone(day(cur)); d.repas=d.repas||[];
  for(const r of items)d.repas.push(Object.assign({},r,{moment:k}));
  if(save(d))toast(`${MOMENT_VEILLE[k]} de la veille copié`);
});

/* ---------- Repas composés ---------- */
let rcDraft=null, rcParts=1;
const partsLab=q=>`${fmtQty(q)} part${q>1?"s":""}`;
function openRc(id,items,nom){
  const ex=id&&S.repasComposes[id]; rcParts=ex&&+ex.parts>1?+ex.parts:1;
  rcDraft={id:id||null,items:clone(items||[]).map(r=>Object.assign({aliment:r.aliment,grammes:+r.grammes||0,quantite:r.quantite||"",kcal:+r.kcal||0,prot:+r.prot||0},r.gluc!=null?{gluc:r.gluc,lip:r.lip}:{}))};
  $("#rcName").value=nom||""; $("#rcEd").hidden=false; $("#rcHint").textContent=""; renderRcEd();
}
function renderRcEd(){
  const l=rcDraft?rcDraft.items:[];
  $("#rcItems").innerHTML=l.length?`<div class="card list" style="border:0;padding:0">${l.map((r,i)=>`<div class="li"><div class="nm">${esc(r.aliment)}<small class="mono">${fmt(r.kcal)} kcal · ${fmt(r.prot)} g</small></div><input class="mono" style="width:84px" type="number" inputmode="decimal" min="0" data-rg="${i}" value="${r.grammes||""}" aria-label="Grammes de ${esc(r.aliment)}"><button type="button" class="x" data-rx="${i}" aria-label="Retirer ${esc(r.aliment)}">×</button></div>`).join("")}</div>`:'<div class="hint">Ajoute les ingrédients un par un.</div>';
  const t=tot({repas:l}), pp=rcParts;
  $("#rcPv").textContent=rcParts; $("#rcPl").textContent=rcParts>1?"parts":"part";
  $("#rcTot").innerHTML=l.length?`<div><span>${pp>1?"Tout le plat":"Total"}</span><span class="mono"><span style="color:var(--accent)">${fmt(t.k)} kcal</span> · <span style="color:var(--prot)">${fmt(t.p)} g</span></span></div>`
    +(pp>1?`<div><span>Une part</span><span class="mono"><b style="color:var(--accent)">${fmt(t.k/pp)} kcal</b> · <b style="color:var(--prot)">${fmt(t.p/pp)} g</b></span></div>`:""):"";
}
const rcPartsOf=r=>+r.parts>1?Math.round(+r.parts):1;
function renderRcList(){
  const e=Object.entries(S.repasComposes);
  $("#rcTitle").textContent=fOn("recettes")?"Mes recettes et repas":"Mes repas composés";
  $("#rcList").innerHTML=e.length?`<div class="card list" style="border:0;padding:0">${e.map(([id,r])=>{const t=tot({repas:r.items||[]}),pp=rcPartsOf(r);return`<div class="li"><div class="nm">${esc(r.nom)}<small>${pp>1?`${pp} parts · `:""}${(r.items||[]).map(x=>esc(x.aliment)).join(", ")} · <span class="mono">${fmt(t.k/pp)} kcal · ${fmt(t.p/pp)} g${pp>1?" par part":""}</span></small></div><button type="button" class="pill ghostpill" data-rce="${esc(id)}">Modifier</button><button type="button" class="x" data-rcd="${esc(id)}" aria-label="Supprimer ${esc(r.nom)}">×</button></div>`}).join("")}</div>`
    :'<div class="hint">Enregistre tes repas habituels (ton bowl du midi, ton petit-déj…) pour les ajouter en un appui depuis Ajouter › Mes repas.</div>';
}
$("#rcNew").onclick=()=>{openRc(null,[],"");$("#rcName").focus()};
$("#rcPm").onclick=()=>{rcParts=Math.max(1,rcParts-1);renderRcEd()};
$("#rcPp").onclick=()=>{rcParts=Math.min(20,rcParts+1);renderRcEd()};
$("#rcCancel").onclick=()=>{rcDraft=null;$("#rcEd").hidden=true};
$("#rcAddIt").onclick=()=>{
  const name=$("#rcAl").value.trim(), g=+$("#rcG").value||0; if(!name||!rcDraft)return;
  if(!(g>0)){$("#rcHint").textContent="Indique le grammage.";return}
  const f=findFood(name); if(!f){$("#rcHint").textContent="Aliment pas trouvé : ajoute-le une fois dans Ajouter (en ligne ou à la main), il sera ensuite reconnu ici.";return}
  rcDraft.items.push(Object.assign({aliment:f.approx?f.nom:name,grammes:g,quantite:g+" g",kcal:Math.round(f.kcal100*g/100),prot:Math.round(f.prot100*g/10)/10},glFor(f.approx?f.nom:name,g)));
  $("#rcAl").value="";$("#rcG").value="";$("#rcHint").textContent="";renderRcEd();$("#rcAl").focus();
};
$("#rcItems").addEventListener("click",e=>{const b=e.target.closest("[data-rx]");if(!b||!rcDraft)return;rcDraft.items.splice(+b.dataset.rx,1);renderRcEd()});
$("#rcItems").addEventListener("change",e=>{
  const inp=e.target.closest("[data-rg]"); if(!inp||!rcDraft)return;
  const r=rcDraft.items[+inp.dataset.rg], g=+inp.value||0; if(!r||!(g>0))return;
  if(r.grammes>0){const f=g/r.grammes;r.kcal=Math.round(r.kcal*f);r.prot=Math.round(r.prot*f*10)/10;if(r.gluc!=null){r.gluc=Math.round(r.gluc*f*10)/10;r.lip=Math.round(r.lip*f*10)/10}}
  r.grammes=g; r.quantite=g+" g"; renderRcEd();
});
$("#rcSave").onclick=()=>{
  if(!rcDraft)return; const nom=$("#rcName").value.trim();
  if(!nom){$("#rcHint").textContent="Donne un nom à ton repas.";$("#rcName").focus();return}
  if(!rcDraft.items.length){$("#rcHint").textContent="Ajoute au moins un ingrédient.";return}
  const id=rcDraft.id||("r"+Date.now().toString(36));
  S.repasComposes[id]=Object.assign({nom,items:rcDraft.items},rcParts>1?{parts:rcParts}:{}); persist();
  rcDraft=null; $("#rcEd").hidden=true; undoSnap=null; renderRcList(); renderLists(); toast(`« ${nom} » enregistré`);
};
$("#rcList").addEventListener("click",e=>{
  const ed=e.target.closest("[data-rce]"), dl=e.target.closest("[data-rcd]");
  if(ed){const r=S.repasComposes[ed.dataset.rce];if(r){openRc(ed.dataset.rce,r.items,r.nom);$("#rcName").focus()}return}
  if(dl){const r=S.repasComposes[dl.dataset.rcd];snapshot();delete S.repasComposes[dl.dataset.rcd];persist();renderRcList();renderLists();toast(`« ${r?r.nom:"Repas"} » supprimé`)}
});

/* ---------- Progrès : activité ---------- */
function renderProgAct(){
  const m=activiteMoyenne(), lines=[];
  for(let i=0;i<7;i++){const d=shift(TODAY,-i),l=S.activites[d]||[];if(!l.length)continue;
    const k=l.reduce((s,a)=>s+(+a.kcal||0),0);
    lines.push(`<div class="li"><div class="nm">${esc(parse(d).toLocaleDateString("fr-FR",{weekday:"short",day:"numeric"}))}<small>${l.map(a=>esc(a.label)+(a.pas?" "+fmt(a.pas)+" pas":a.minutes?" "+(+a.minutes||0)+" min":"")).join(", ")}</small></div><span class="mono sub">${fmt(k)} kcal</span></div>`)}
  $("#progAct").innerHTML=(m.aucune?"Aucune activité notée.":`Moyenne : <b>${fmt(m.avg)} kcal par jour</b> sur ${m.jours} jours (utilisée dans ton profil).`)+(lines.length?`<div class="card list" style="border:0;padding:0;margin-top:8px">${lines.join("")}</div>`:"");
}
$("#goAct").onclick=()=>{showTab("today");openPanel("activite")};
$("#goPesee").onclick=()=>{$("#peseeCard").scrollIntoView({block:"start",behavior:"smooth"});setTimeout(()=>$("#mPoids").focus(),300)};

/* ---------- Modifier un aliment déjà noté ----------
   Les nouvelles valeurs gardent les proportions de la ligne (y compris une correction faite à la main). */
let ED=null;
const MOM=[["matin","Matin"],["midi","Midi"],["collation","Collation"],["soir","Soir"]];
function openEdit(i){
  const r=(day(cur).repas||[])[i]; if(!r)return;
  const g0=+r.grammes||0, direct=!(g0>0)||r.rapide;
  const u=direct?null:(unitFor(r.aliment)||(findFood(r.aliment)?unitFor(findFood(r.aliment).nom):null));
  ED={i,r,direct,g:g0,u,mode:u&&(/·/.test(r.quantite||"")||Math.abs(g0/u.g-Math.round(g0/u.g*2)/2)<.01)?"u":"g",moment:r.moment||"midi",
      kpg:g0?(+r.kcal||0)/g0:0,ppg:g0?(+r.prot||0)/g0:0,gpg:g0&&r.gluc!=null?+r.gluc/g0:null,lpg:g0&&r.lip!=null?+r.lip/g0:null};
  $("#edName").textContent=r.aliment;
  $("#edPer").textContent=direct?"Ajout rapide : modifie directement les valeurs.":`${fmt(ED.kpg*100)} kcal · ${n1(ED.ppg*100)} g de protéines pour 100 g`;
  $("#edQ").hidden=direct; $("#edDirect").hidden=!direct;
  if(direct){$("#edK").value=+r.kcal||0;$("#edP").value=+r.prot||0;$("#edG").value=r.gluc!=null?r.gluc:"";$("#edL").value=r.lip!=null?r.lip:""}
  $("#edMode").hidden=!u; if(u)$('#edMode [data-md="u"]').textContent=u.p;
  $("#edMoment").innerHTML=MOM.map(([m,l])=>`<button type="button" data-mo="${m}" aria-selected="${m===ED.moment}">${l}</button>`).join("");
  edRender(); $("#editSheet").hidden=false;
}
const edQty=()=>ED.mode==="u"?Math.round(ED.g/ED.u.g*2)/2:Math.round(ED.g);
function edRender(){
  if(!ED)return;
  if(!ED.direct){
    document.querySelectorAll("#edMode [data-md]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.md===ED.mode)));
    if(document.activeElement!==$("#edVal"))$("#edVal").value=edQty();
    $("#edUnit").textContent=ED.mode==="u"?`${edQty()>1?ED.u.p:ED.u.s} · ${Math.round(ED.g)} g`:"grammes";
    const qs=ED.mode==="u"?[1,2,3,4]:[...new Set([50,100,150,200,250,Math.round(+ED.r.grammes)])].sort((a,b)=>a-b);
    $("#edQuick").innerHTML=qs.map(q=>`<button type="button" data-q="${q}" aria-pressed="${q===edQty()}">${ED.mode==="u"?fmtQty(q)+" "+(q>1?ED.u.p:ED.u.s):q+" g"}</button>`).join("");
  }
  const v=edValues(), old=ED.r;
  $("#edVals").innerHTML=`<div class="k">Calories<b>${fmt(v.kcal)}</b>${Math.round(v.kcal)!==Math.round(+old.kcal||0)?`avant ${fmt(+old.kcal||0)}`:""}</div><div class="p">Protéines<b>${n1(v.prot)} g</b>${Math.round(v.prot*10)!==Math.round((+old.prot||0)*10)?`avant ${n1(+old.prot||0)} g`:""}</div>`+
    (fOn("macros")&&!ED.direct&&v.gluc!=null?`<div class="gl">Glucides ${fmt(v.gluc)} g · lipides ${n1(v.lip)} g</div>`:"");
  document.querySelectorAll("#edMoment [data-mo]").forEach(b=>b.setAttribute("aria-selected",String(b.dataset.mo===ED.moment)));
}
function edValues(){
  if(ED.direct){const k=Math.max(0,Math.round(+$("#edK").value||0)),p=Math.max(0,Math.round((+$("#edP").value||0)*10)/10),gv=$("#edG").value,lv=$("#edL").value;
    return{kcal:k,prot:p,gluc:gv!==""?Math.round(+gv*10)/10:null,lip:lv!==""?Math.round(+lv*10)/10:null}}
  const g=ED.g, gl=ED.gpg!=null?ED.gpg*g:(()=>{const x=glFor(ED.r.aliment,g);return x.gluc!=null?x.gluc:null})(), li=ED.lpg!=null?ED.lpg*g:(()=>{const x=glFor(ED.r.aliment,g);return x.lip!=null?x.lip:null})();
  return{kcal:Math.round(ED.kpg*g),prot:Math.round(ED.ppg*g*10)/10,gluc:gl!=null?Math.round(gl*10)/10:null,lip:li!=null?Math.round(li*10)/10:null};
}
function edSetQty(q){q=Math.max(ED.mode==="u"?.5:1,q);ED.g=ED.mode==="u"?q*ED.u.g:q;edRender()}
function closeEdit(){ED=null;$("#editSheet").hidden=true}
$("#edClose").onclick=closeEdit;
$("#editSheet").addEventListener("click",e=>{if(e.target.id==="editSheet")closeEdit()});
$("#edMode").addEventListener("click",e=>{const b=e.target.closest("[data-md]");if(!b||!ED)return;ED.mode=b.dataset.md;if(ED.mode==="u")ED.g=Math.max(.5,Math.round(ED.g/ED.u.g*2)/2)*ED.u.g;edRender()});
$("#edMinus").onclick=()=>edSetQty(edQty()-(ED.mode==="u"?(edQty()<=1?.5:1):(edQty()>100?10:5)));
$("#edPlus").onclick=()=>edSetQty(edQty()+(ED.mode==="u"?(edQty()<1?.5:1):(edQty()>=100?10:5)));
$("#edQuick").addEventListener("click",e=>{const b=e.target.closest("[data-q]");if(b)edSetQty(+b.dataset.q)});
$("#edVal").addEventListener("input",()=>{const v=parseFloat(String($("#edVal").value).replace(",","."));if(v>0){ED.g=ED.mode==="u"?v*ED.u.g:v;edRender()}});
$("#edVal").addEventListener("blur",()=>edRender());
for(const id of["#edK","#edP","#edG","#edL"])$(id).addEventListener("input",()=>edRender());
$("#edMoment").addEventListener("click",e=>{const b=e.target.closest("[data-mo]");if(b&&ED){ED.moment=b.dataset.mo;edRender()}});
$("#edDel").onclick=()=>{
  if(!ED)return; const i=ED.i, nom=ED.r.aliment; closeEdit();
  const d=clone(day(cur)); snapshot(); d.repas.splice(i,1); if(save(d))toast(`${nom} supprimé`);
};
$("#edSave").onclick=()=>{
  if(!ED)return;
  const v=edValues(), r=Object.assign({},ED.r,{moment:ED.moment,kcal:v.kcal,prot:v.prot});
  if(!ED.direct){
    r.grammes=Math.round(ED.g*10)/10;
    r.quantite=ED.mode==="u"?`${fmtQty(edQty())} ${edQty()>1?ED.u.p:ED.u.s} · ${Math.round(ED.g)} g`:`${Math.round(ED.g*10)/10} g`;
  }
  if(v.gluc!=null&&(ED.direct||ED.r.gluc!=null))r.gluc=v.gluc; else if(ED.direct)delete r.gluc;
  if(v.lip!=null&&(ED.direct||ED.r.lip!=null))r.lip=v.lip; else if(ED.direct)delete r.lip;
  if(ED.direct&&(r.gluc==null)!==(r.lip==null)){const rest=Math.max(0,r.kcal-4*r.prot);if(r.gluc==null)r.gluc=Math.round(Math.max(0,(rest-9*r.lip)/4)*10)/10;else r.lip=Math.round(Math.max(0,(rest-4*r.gluc)/9)*10)/10}
  const i=ED.i; closeEdit();
  const d=clone(day(cur)); snapshot(); d.repas[i]=r; if(save(d))toast(`${r.aliment} modifié`);
};

/* ---------- Aide au premier passage : bulles sur l'accueil, une seule fois ---------- */
const TOUR=[
  {sel:"#tiles",t:"Touche une tuile",p:"Elle ouvre le détail : tes repas, ton eau, des idées… « ‹ Accueil » pour revenir."},
  {sel:"#homeAdd",t:"Ajoute ce que tu manges",p:"Touche la barre et cherche un aliment : calories et protéines se calculent toutes seules. « Rapide » pour noter des calories à la main, au resto par exemple."},
  {sel:'.tabb[data-tab="repas"]',t:"Des idées de repas",p:"Selon l'heure et ce qu'il te reste à manger. Filtre par lieu (fait maison, resto, fast-food…) et par cuisine."},
  {sel:'.tabb[data-tab="profil"]',t:"Règle l'app à ton goût",p:"Dans Profil : ton niveau, ce que tu affiches, tes compléments et ta sauvegarde."}
];
let tourSteps=null, tourI=0, tourFin=null;
function tourShow(){
  const st=tourSteps[tourI], el=$(st.sel);
  if(!el||!el.offsetParent){tourNext();return}
  if(!el.closest(".tabbar"))el.scrollIntoView({block:"center"});
  requestAnimationFrame(()=>{
    const r=el.getBoundingClientRect(), pad=6, spot=$("#tourSpot"), bub=$("#tourBub"), arr=$("#tourArr");
    Object.assign(spot.style,{left:r.left-pad+"px",top:r.top-pad+"px",width:r.width+pad*2+"px",height:r.height+pad*2+"px",borderRadius:el.closest(".tabbar")?"999px":el.id==="homeAdd"?"20px":"26px"});
    $("#tourT").textContent=st.t; $("#tourP").textContent=st.p;
    $("#tourN").textContent=tourSteps.length>1?`${tourI+1} / ${tourSteps.length}`:"";
    $("#tourNext").textContent=tourI<tourSteps.length-1?"Suivant":tourSteps.length>1?"C'est parti":"OK";
    $("#tourSkip").hidden=tourSteps.length<2||tourI===tourSteps.length-1;
    /* La bulle va du côté où il y a la place ; sinon en bas de l'écran, par-dessus. */
    const bh=bub.offsetHeight, bas=innerHeight-r.bottom-pad-14, haut=r.top-pad-14;
    const pos=bas>=bh+8&&(bas>=haut||haut<bh+8)?"dessous":haut>=bh+8?"dessus":"fixe";
    bub.style.top=pos==="dessous"?r.bottom+pad+14+"px":"auto";
    bub.style.bottom=pos==="dessus"?innerHeight-r.top+pad+14+"px":pos==="fixe"?"calc(env(safe-area-inset-bottom,0px) + 16px)":"auto";
    arr.hidden=pos==="fixe";
    const bl=bub.getBoundingClientRect().left;
    arr.style.left=Math.min(Math.max(18,r.left+r.width/2-bl-8),bub.offsetWidth-34)+"px";
    arr.style.top=pos==="dessous"?"-8px":"auto"; arr.style.bottom=pos==="dessus"?"-8px":"auto";
  });
}
function tourNext(){tourI++;if(tourI>=tourSteps.length)tourEnd();else tourShow()}
function tourEnd(){$("#tour").hidden=true;const f=tourFin;tourSteps=null;tourFin=null;if(f)f();window.scrollTo(0,0)}
function tourStart(steps,fin){tourSteps=steps;tourI=0;tourFin=fin;$("#tour").hidden=false;tourShow()}
$("#tourNext").onclick=tourNext;
$("#tourSkip").onclick=tourEnd;
$("#tour").addEventListener("click",e=>{if(e.target.id==="tour")tourNext()});
window.addEventListener("resize",()=>{if(tourSteps)tourShow()});
function peutGuider(){return S.onboarded&&$("#onb").hidden&&$("#login").hidden&&$("#nivSheet").hidden&&$("#editSheet").hidden&&!$("#v-today").hidden&&!panel}
function maybeTour(){
  if(S.aideVue||!peutGuider())return;
  setTimeout(()=>{if(S.aideVue||!peutGuider())return;tourStart(TOUR,()=>{S.aideVue=true;persist()})},350);
}
function maybeTourRepas(){
  if(S.aideRepas||!$("#tour").hidden)return;
  const row=$('#meals .row.editable'); if(!row)return;
  setTimeout(()=>{if(panel!=="repas"||S.aideRepas)return;tourStart([{sel:"#meals .row.editable",t:"Une erreur de quantité ?",p:"Touche un aliment pour changer les grammes, les portions ou le moment."}],()=>{S.aideRepas=true;persist()})},300);
}
$("#tourAgain").onclick=()=>{S.aideVue=false;S.aideRepas=false;S.aidePhrase=false;persist();showTab("today");closePanel(true);maybeTour()};

/* ---------- Compte de démonstration ----------
   Tout reste sur le téléphone. Le mot de passe n'est jamais gardé : seulement une empreinte PBKDF2-SHA-256 (sel aléatoire).
   Ce n'est pas une vraie protection des données (lisibles par qui a le téléphone) : c'est la maquette du futur compte en ligne. */
const PB_ITER=150000;
const b64=u=>btoa(String.fromCharCode(...new Uint8Array(u)));
const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function empreinte(pass,salt,iter){
  const k=await crypto.subtle.importKey("raw",new TextEncoder().encode(pass),"PBKDF2",false,["deriveBits"]);
  return b64(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt,iterations:iter},k,256));
}
async function motDePasse(pass){const salt=crypto.getRandomValues(new Uint8Array(16));return{hash:await empreinte(pass,salt,PB_ITER),salt:b64(salt),iter:PB_ITER}}
async function verifie(pass){const c=S.compte;if(!c||!c.hash)return false;const h=await empreinte(pass,unb64(c.salt),c.iter||PB_ITER);let d=h.length^c.hash.length;for(let i=0;i<h.length;i++)d|=h.charCodeAt(i)^(c.hash.charCodeAt(i)||0);return d===0}
const cryptoOk=()=>!!(window.crypto&&crypto.subtle);
function force(p){let n=0;if(p.length>=8)n++;if(/\d/.test(p))n++;if(/[a-z]/.test(p)&&/[A-Z]/.test(p))n++;if(/[^A-Za-z0-9]/.test(p)||p.length>=12)n++;return p?Math.max(1,n):0}
const pwOk=p=>p.length>=8&&/\d/.test(p);
const emailOk=e=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
const initiales=c=>(c&&c.prenom?c.prenom.trim()[0]:c&&c.email?c.email[0]:"?").toUpperCase();
function barre(sel,p){$(sel).dataset.n=force(p)}
/* Création : depuis le premier lancement, depuis Profil ou depuis la fenêtre « nouveau » */
let creerDepuis=null;
function ouvrirCreation(depuis){creerDepuis=depuis;
  const f=depuis==="force"; $("#cBack").hidden=f; $("#cLock").hidden=!f; $("#cIntro").hidden=!f; $("#cRestore").hidden=!f;
  $("#cTitle").textContent=f?"Crée ton compte pour continuer":"Créer un compte";$("#onb").hidden=false;["#cPrenom","#cEmail","#cPass","#cPass2"].forEach(x=>$(x).value="");$("#cOk").checked=false;barre("#cBar","");say("#cStatus","","","status");onbShow("c")}
$("#wCreate").onclick=()=>ouvrirCreation("onb");
$("#wSans").onclick=()=>onbShow(1);
$("#wLogin").onclick=()=>onbShow("l");
$("#lBack").onclick=()=>onbShow("w");
$("#lCreate").onclick=()=>ouvrirCreation("onb");
$("#lRestore").onclick=()=>{S.onboarded=true;persist();$("#onb").hidden=true;renderAll();showTab("profil");$("#bFile").click()};
$("#cRestore").onclick=()=>{$("#onb").hidden=true;showTab("profil");$("#bFile").click()};
$("#cBack").onclick=()=>{if(creerDepuis==="onb")onbShow("w");else{$("#onb").hidden=true}};
$("#cPass").addEventListener("input",()=>{barre("#cBar",$("#cPass").value);$("#cPwHint").textContent=pwOk($("#cPass").value)?["","Faible","Moyen","Solide","Très solide"][force($("#cPass").value)]+" ✓":"8 caractères minimum, avec au moins un chiffre."});
$("#cForm").addEventListener("change",()=>say("#cStatus","","","status"));
$("#cForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const prenom=$("#cPrenom").value.trim().slice(0,30), email=$("#cEmail").value.trim().toLowerCase(), p=$("#cPass").value;
  const err=!prenom?"Ton prénom ?":!emailOk(email)?"Cet email n'a pas l'air valide.":!pwOk(p)?"Mot de passe : 8 caractères minimum, avec au moins un chiffre.":p!==$("#cPass2").value?"Les deux mots de passe ne sont pas pareils.":!$("#cOk").checked?"Coche la case pour continuer.":!cryptoOk()?"Impossible de créer le compte ici (navigateur trop ancien).":"";
  if(err){say("#cStatus",err,"err","status");return}
  $("#cSubmit").disabled=true;
  try{S.compte=Object.assign({prenom,email,cree:new Date().toISOString(),connecte:true},await motDePasse(p))}
  finally{$("#cSubmit").disabled=false}
  $("#cPass").value=$("#cPass2").value="";
  persist();
  if(creerDepuis==="onb")onbShow(1);
  else if(creerDepuis==="force"){$("#onb").hidden=true;renderAll();showTab("today");toast(`Compte créé : salut ${prenom} !`);if(!S.nivChoisi)montrerNivSheet();else maybeTour()}
  else{$("#onb").hidden=true;renderAll();toast(`Compte créé : salut ${prenom} !`);maybeTour()}
});
/* Connexion */
function montrerConnexion(){
  const c=S.compte; $("#login").hidden=false; $("#loginMain").hidden=false; $("#loginReset").hidden=true;
  $("#lgAv").textContent=initiales(c); $("#lgHello").textContent=`Re-salut ${c.prenom||""}`.trim();
  $("#lgEmail").value=c.email; $("#lgPass").value=""; say("#lgStatus","","","status");
}
$("#lgForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const ok=cryptoOk()&&await verifie($("#lgPass").value);
  if(!ok){say("#lgStatus","Mot de passe incorrect.","err","status");$("#lgPass").select();return}
  S.compte.connecte=true; persist(); $("#lgPass").value=""; $("#login").hidden=true; renderAll(); showTab("today"); maybeTour();
});
/* Mot de passe oublié : pas de nouveau mot de passe sans l'ancien, seulement repartir de zéro. */
$("#lgForgot").onclick=()=>{$("#loginMain").hidden=true;$("#loginReset").hidden=false;$("#rsMot").value="";say("#rsStatus","","","status")};
$("#rsBack").onclick=()=>{$("#loginReset").hidden=true;$("#loginMain").hidden=false};
$("#rsForm").addEventListener("submit",e=>{
  e.preventDefault();
  if($("#rsMot").value.trim().toUpperCase()!=="EFFACER"){say("#rsStatus","Écris EFFACER pour confirmer.","err","status");return}
  try{localStorage.removeItem(KEY);localStorage.removeItem(KEY_AVANT)}catch(err){}
  location.reload();
});
/* Profil : mon compte */
let cpMode=null, cpSupp=false;
function renderCompte(){
  const box=$("#cpCard"), c=S.compte;
  if(!c){box.innerHTML=`<div class="cphead"><div class="avatar" aria-hidden="true">?</div><div class="t"><b>Pas encore de compte</b><small>Prénom, email et mot de passe, en 30 secondes.</small></div></div>
    <button type="button" class="add grad" id="cpCreate">Créer mon compte</button><div class="hint">Compte de démonstration : il reste sur ce téléphone.</div>`;return}
  const depuis=new Date(c.cree).toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"});
  let h=`<div class="cphead"><div class="avatar" aria-hidden="true">${esc(initiales(c))}</div><div class="t"><b>${esc(c.prenom||"Mon compte")}</b><small>${esc(c.email)}</small></div><span class="badge">Compte local</span></div>
    <div class="hint">Membre depuis le ${depuis}. Compte de démonstration : rien n'est envoyé.</div>`;
  if(!c.hash)h+=`<div class="warnbox">Compte restauré depuis un export : choisis un mot de passe.</div>`;
  if(cpMode==="edit")h+=`<form class="cpform cform" id="cpEdit" novalidate><label>Prénom<input id="cpPrenom" maxlength="30" value="${esc(c.prenom||"")}"></label><label>Email<input id="cpEmail" type="email" maxlength="120" value="${esc(c.email)}"></label><div class="status" id="cpStatus" role="status"></div><div class="btns2"><button type="button" class="ghost" data-cp="cancel">Annuler</button><button type="submit" class="add">Enregistrer</button></div></form>`;
  else if(cpMode==="pass")h+=`<form class="cpform cform" id="cpPass" novalidate>${c.hash?'<label>Mot de passe actuel<input id="cpOld" type="password" autocomplete="current-password"></label>':""}<label>Nouveau mot de passe<input id="cpNew" type="password" autocomplete="new-password"></label><div class="pwbar" id="cpBar" aria-hidden="true"><i></i><i></i><i></i><i></i></div><label>Confirmer<input id="cpNew2" type="password" autocomplete="new-password"></label><div class="status" id="cpStatus" role="status"></div><div class="btns2"><button type="button" class="ghost" data-cp="cancel">Annuler</button><button type="submit" class="add">Enregistrer</button></div></form>`;
  else h+=`<div><button type="button" class="cprow" data-cp="edit">Modifier mon prénom et mon email</button>
    <button type="button" class="cprow" data-cp="pass">${c.hash?"Changer mon mot de passe":"Choisir un mot de passe"}</button>
    ${c.hash?'<button type="button" class="cprow" data-cp="out">Se déconnecter</button>':""}
    <button type="button" class="cprow danger" data-cp="del">${cpSupp?"Touche encore pour tout effacer (journal compris)":"Supprimer mon compte et mes données"}</button></div>
    ${cpSupp?'<div class="warnbox">Tout le journal de ce téléphone sera effacé. Exporte-le avant si tu veux le garder.</div>':""}`;
  box.innerHTML=h;
}
$("#cpCard").addEventListener("click",e=>{
  if(e.target.closest("#cpCreate")){ouvrirCreation("profil");return}
  const b=e.target.closest("[data-cp]"); if(!b)return; const a=b.dataset.cp;
  if(a==="cancel"){cpMode=null;renderCompte();return}
  if(a==="edit"||a==="pass"){cpMode=a;cpSupp=false;renderCompte();setTimeout(()=>{const i=$("#cpCard input");if(i)i.focus()},40);return}
  if(a==="out"){S.compte.connecte=false;persist();cpMode=null;montrerConnexion();return}
  if(a==="del"){
    if(!cpSupp){cpSupp=true;renderCompte();setTimeout(()=>{cpSupp=false;if($("#cpCard"))renderCompte()},8000);return}
    try{localStorage.removeItem(KEY);localStorage.removeItem(KEY_AVANT)}catch(err){}
    location.reload();
  }
});
$("#cpCard").addEventListener("input",e=>{if(e.target.id==="cpNew")barre("#cpBar",e.target.value)});
$("#cpCard").addEventListener("submit",async e=>{
  e.preventDefault(); const c=S.compte;
  if(e.target.id==="cpEdit"){
    const prenom=$("#cpPrenom").value.trim().slice(0,30), email=$("#cpEmail").value.trim().toLowerCase();
    if(!prenom||!emailOk(email)){say("#cpStatus",!prenom?"Ton prénom ?":"Cet email n'a pas l'air valide.","err","status");return}
    c.prenom=prenom;c.email=email;persist();cpMode=null;render();renderCompte();toast("Compte mis à jour");return;
  }
  if(e.target.id==="cpPass"){
    if(c.hash&&!(await verifie($("#cpOld").value))){say("#cpStatus","Mot de passe actuel incorrect.","err","status");return}
    const p=$("#cpNew").value;
    if(!pwOk(p)){say("#cpStatus","8 caractères minimum, avec au moins un chiffre.","err","status");return}
    if(p!==$("#cpNew2").value){say("#cpStatus","Les deux mots de passe ne sont pas pareils.","err","status");return}
    Object.assign(c,await motDePasse(p));persist();cpMode=null;renderCompte();toast("Mot de passe enregistré");
  }
});
/* Fenêtre « nouveau » pour ceux qui avaient déjà un journal : niveau, puis compte */
let nsNiv="moyen";
function montrerNivSheet(){nsNiv=S.niveau&&NIVEAUX[S.niveau]&&S.niveau!=="expert"?S.niveau:"moyen";$("#nsNivs").innerHTML=nivButtons(nsNiv);$("#nsStep1").hidden=false;$("#nsStep2").hidden=true;$("#nivSheet").hidden=false}
$("#nsNivs").addEventListener("click",e=>{const b=e.target.closest("[data-niv]");if(b){nsNiv=b.dataset.niv;$("#nsNivs").innerHTML=nivButtons(nsNiv)}});
$("#nsOk").onclick=()=>{setNiveau(nsNiv);S.nivChoisi=true;persist();renderAll();if(S.compte){$("#nivSheet").hidden=true;maybeTour();return}$("#nsStep1").hidden=true;$("#nsStep2").hidden=false};
$("#nsLater").onclick=()=>{$("#nivSheet").hidden=true;maybeTour()};
$("#nsCreate").onclick=()=>{$("#nivSheet").hidden=true;ouvrirCreation("profil")};

/* ---------- Premier lancement ---------- */
let onbStep=1, onbObj="masse";
function onbShow(n){
  onbStep=n; document.querySelectorAll("#onb .onbstep").forEach(x=>x.hidden=x.dataset.step!==String(n));
  const num=typeof n==="number"; $("#onbDots").style.visibility=num?"":"hidden"; $("#onbSkip").hidden=!num;
  document.querySelectorAll("#onbDots i").forEach((x,i)=>x.classList.toggle("on",num&&i<n));
  if(n==="c")setTimeout(()=>$("#cPrenom").focus(),60);
  $("#onb").scrollTo(0,0);
  if(n===2)onbReco();
  if(n===3)renderONivs();
}
function onbClose(){S.onboarded=true;persist();$("#onb").hidden=true;renderAll();showTab("today");maybeTour()}
function onbReco(){
  document.querySelectorAll(".oopts [data-obj]").forEach(b=>b.setAttribute("aria-checked",b.dataset.obj===onbObj));
  S.profil=Object.assign({},S.profil,{objectif:onbObj});
  const b=besoins();
  $("#oReco").innerHTML=b&&b.kcal?`<div class="eyebrow">Tes objectifs de départ</div><div class="mono" style="font-size:1.25rem"><span style="color:var(--accent)">${fmt(b.kcal)} kcal</span> · <span style="color:var(--prot)">${b.prot} g</span></div><div class="hint">IMC ${n1(b.imc)} · ${imcCat(b.imc)[0]}. Modifiables à tout moment dans Profil.</div>`
    :'<div class="hint">Renseigne ton âge, ta taille et ton poids à l\'étape d\'avant pour avoir des objectifs calculés. Tu pourras aussi le faire plus tard dans Profil.</div>';
}
$("#onbSkip").onclick=onbClose;
$("#onb1").onclick=()=>{
  const age=Math.round(+$("#oAge").value)||null, taille=Math.round(+$("#oTaille").value)||null, kg=parseFloat(String($("#oPoids").value).replace(",","."))||0;
  S.profil=Object.assign({},S.profil,{sexe:$("#oSexe").value,age,taille,objectif:onbObj});
  if(kg>0)S.mesures[TODAY]=Object.assign({},S.mesures[TODAY]||{},{date:TODAY,poids:Math.round(kg*10)/10});
  persist(); onbShow(2);
};
document.querySelector(".oopts").addEventListener("click",e=>{const b=e.target.closest("[data-obj]");if(!b)return;onbObj=b.dataset.obj;onbReco()});
$("#onb2").onclick=()=>{const b=besoins();if(b&&b.kcal)S.objectifs={kcal:b.kcal,prot:b.prot};persist();onbShow(3)};
let onbNiv="moyen";
function renderONivs(){$("#oNivs").innerHTML=nivButtons(onbNiv)}
$("#oNivs").addEventListener("click",e=>{const b=e.target.closest("[data-niv]");if(b){onbNiv=b.dataset.niv;renderONivs()}});
$("#onbN").onclick=()=>{setNiveau(onbNiv);S.nivChoisi=true;persist();onbShow(4)};
let oRes=[];
$("#oSearch").addEventListener("input",()=>{
  const q=$("#oSearch").value; oRes=q.trim()?candidates(q,6):[];
  $("#oList").innerHTML=oRes.length?oRes.map((x,i)=>{const u=unitFor(x.nom);return`<div class="li"><div class="nm">${esc(x.nom)}<small class="mono">${fmt(x.k)} kcal · ${x.p} g / 100 g${u?` · 1 ${esc(u.s)} = ${u.g} g`:""}</small></div><button type="button" class="go" data-o="${i}" aria-label="Ajouter ${esc(x.nom)}">+</button></div>`}).join(""):'<div class="hint">Les suggestions apparaissent ici.</div>';
});
$("#oList").addEventListener("click",e=>{
  const b=e.target.closest("[data-o]"); if(!b)return; const x=oRes[+b.dataset.o]; if(!x)return;
  const u=unitFor(x.nom), g=u?u.g:100, d=clone(day(TODAY)); d.repas=d.repas||[];
  d.repas.push(Object.assign({moment:$("#fM").value,aliment:x.nom,quantite:u?`1 ${u.s} · ${g} g`:"100 g",grammes:g,kcal:Math.round(x.k*g/100),prot:Math.round(x.p*g/10)/10},x.g!=null&&x.l!=null?{gluc:Math.round(x.g*g/10)/10,lip:Math.round(x.l*g/10)/10}:{}));
  cur=TODAY; save(d); say("#oStatus",`${x.nom} ajouté ✓ (${u?"1 "+u.s:"100 g"}, modifiable ensuite)`,"ok","status");
});
$("#onb3").onclick=onbClose;


/* ---------- Sport : séances chronométrées (muscu avec séries, autres sports au chrono) ----------
   S.entrainements = {seances:[{id,date,type,titre,debut,minutes,kcal,intensite,ressenti,exos:[{id,nom,series:[{kg,reps,ok}]}]}],
                      programmes:[{id,nom,type,exos:[{id,nom,n}]}], perso:[{id,nom,m}]}
   S.seanceEnCours = séance en cours (gardée si l'app se ferme) : le chrono repart de l'heure de début. */
const MUSCLES=[["tous","Tous"],["pecs","Pectoraux"],["dos","Dos"],["jambes","Jambes"],["epaules","Épaules"],["bras","Bras"],["abdos","Abdos"],["perso","Mes exercices"]];
const EXOS=[
 ["dc","Développé couché","pecs","barre"],["dch","Développé couché haltères","pecs","haltères"],["di","Développé incliné","pecs","barre"],["dih","Développé incliné haltères","pecs","haltères"],
 ["ecp","Écarté à la poulie","pecs","poulie"],["ech","Écarté haltères","pecs","haltères"],["pompes","Pompes","pecs","poids du corps"],["dips","Dips","pecs","poids du corps"],["pecdeck","Pec deck","pecs","machine"],
 ["tractions","Tractions","dos","poids du corps"],["tirvert","Tirage vertical","dos","poulie"],["tirhor","Tirage horizontal","dos","poulie"],["rowb","Rowing barre","dos","barre"],["rowh","Rowing haltère","dos","haltère"],
 ["sdt","Soulevé de terre","dos","barre"],["pullover","Pull-over poulie","dos","poulie"],["lombaires","Extensions lombaires","dos","banc"],
 ["squat","Squat","jambes","barre"],["presse","Presse à cuisses","jambes","machine"],["fentes","Fentes","jambes","haltères"],["bulgare","Squat bulgare","jambes","haltères"],
 ["sdtj","Soulevé de terre jambes tendues","jambes","barre"],["legext","Leg extension","jambes","machine"],["legcurl","Leg curl","jambes","machine"],["hipthrust","Hip thrust","jambes","barre"],["mollets","Mollets debout","jambes","machine"],
 ["dmil","Développé militaire","epaules","barre"],["dmh","Développé épaules haltères","epaules","haltères"],["elat","Élévations latérales","epaules","haltères"],["oiseau","Oiseau","epaules","haltères"],
 ["facepull","Face pull","epaules","poulie"],["shrug","Haussements d'épaules","epaules","haltères"],
 ["curlb","Curl barre","bras","barre"],["curlh","Curl haltères","bras","haltères"],["curlm","Curl marteau","bras","haltères"],["triceps","Extensions triceps poulie","bras","poulie"],
 ["barref","Barre au front","bras","barre"],["dipsb","Dips sur banc","bras","poids du corps"],
 ["gainage","Gainage","abdos","poids du corps · secondes"],["crunch","Crunch","abdos","poids du corps"],["releve","Relevés de jambes","abdos","poids du corps"],["roue","Roue abdominale","abdos","roue"]
];
const EX_TPL=[
 ["Haut du corps",["dc","di","tirvert","rowb","elat","curlh"]],["Jambes",["squat","presse","fentes","legcurl","mollets"]],
 ["Full body",["squat","dc","rowb","dmil","sdtj","gainage"]],["Push (pousser)",["dc","dih","dmil","elat","triceps"]],["Pull (tirer)",["tractions","rowb","tirhor","facepull","curlb"]]
];
/* Tuiles de départ : [clé, nom, type ACTS par défaut, autres types proposés] */
const S_TUILES=[
 ["muscu","Muscu","muscu",null,'<path d="M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12"/>'],
 ["course","Course","course",null,'<circle cx="14" cy="4.5" r="1.8"/><path d="M9 21l2.5-5.5L14 17v4M7 12l3-4h4l2 4 3 1M10.5 8 9 13"/>'],
 ["velo","Vélo","velo",null,'<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-7h5l3 7M10 9 8 6h3"/>'],
 ["natation","Natation","natation",null,'<path d="M3 17c2 0 2-1.5 4.5-1.5S9.5 17 12 17s2-1.5 4.5-1.5S18.5 17 21 17M3 21c2 0 2-1.5 4.5-1.5S9.5 21 12 21s2-1.5 4.5-1.5S18.5 21 21 21"/><circle cx="16" cy="6" r="1.8"/><path d="M5 13l5-5 3 3"/>'],
 ["combat","Combat","combat",["combat","hiit","corde"],'<path d="M7 10V6a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v6a5 5 0 0 1-5 5h-1a4 4 0 0 1-4-4v-3Z"/><path d="M9 17v4h6v-4"/>'],
 ["raquette","Raquette","tennis",["tennis","badminton","squash","pingpong"],'<ellipse cx="10" cy="9" rx="6" ry="6.5"/><path d="m14 14 6 6"/><circle cx="19" cy="5" r="1.6"/>'],
 ["co","Sports co","hand",["hand","foot","basket","rugby","volley"],'<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/>'],
 ["autre","Autre","cardio",["cardio","hiit","calisthenics","corde","rando","escalade","danse","yoga","pilates","roller","ski","aviron","surf","equitation","golf","travail"],'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>']
];
function ent(){const e=S.entrainements;if(!e||typeof e!=="object"||!Array.isArray(e.seances))S.entrainements={seances:[],programmes:[],perso:[]};const x=S.entrainements;if(!Array.isArray(x.programmes))x.programmes=[];if(!Array.isArray(x.perso))x.perso=[];return x}
function exoInfo(id){const e=EXOS.find(x=>x[0]===id);if(e)return{id,nom:e[1],m:e[2],mat:e[3]};const p=ent().perso.find(x=>x.id===id);return p?{id,nom:p.nom,m:"perso",mat:"mon exercice"}:null}
const kgTxt=v=>String(Math.round(v*100)/100).replace(".",",");
const numF=v=>{const n=parseFloat(String(v).replace(",","."));return n>0?n:0};
function exoHisto(id){const out=[];for(const se of ent().seances.slice().reverse())for(const x of se.exos||[])if(x.id===id)out.push({date:se.date,series:x.series||[]});return out}
function exoBest(id,sauf){let b=0;for(const se of ent().seances){if(sauf&&se.id===sauf)continue;for(const x of se.exos||[])if(x.id===id)for(const st of x.series||[])if(st.ok!==false&&numF(st.kg)>b)b=numF(st.kg)}return b}
function seriesDepart(id){const h=exoHisto(id)[0];if(h&&h.series.length)return h.series.map(st=>({kg:st.kg||"",reps:st.reps||"",ok:false}));return[1,2,3].map(()=>({kg:"",reps:"",ok:false}))}
function seRun(){return S.seanceEnCours&&S.seanceEnCours.debut?S.seanceEnCours:null}
function seMs(se){const now=se.pauseDepuis||Date.now();return Math.max(0,now-se.debut-(se.pauseTotal||0))}
const chrono=ms=>{const t=Math.floor(ms/1000),h=Math.floor(t/3600),m=Math.floor(t%3600/60),sx=t%60;return(h?h+":"+String(m).padStart(2,"0"):m)+":"+String(sx).padStart(2,"0")};
function sePoids(){const w=dernierPoids(TODAY);return w?+w.poids:0}
function seKcal(se,ms,inten){if(se.blocs&&se.blocs.length&&inten==null)return blKcalSec(se,ms);const a=ACTS.find(x=>x[0]===se.type),kg=sePoids();if(!a||!a[2]||!kg)return 0;const i=inten==null?(se.intensite==null?1:+se.intensite):inten;return(a[2][i]-1)*kg*ms/3600000}
function seVolume(se){let v=0;for(const x of se.exos||[])for(const st of x.series||[])if(st.ok)v+=numF(st.kg)*numF(st.reps);return Math.round(v)}

/* ---------- Programmes d'endurance et rounds ----------
   Un programme = une suite de blocs {t:type, s:secondes}. Le bloc en cours se déduit du temps écoulé (hors pauses). */
const BL_LAB={echauf:"Échauffement",vite:"Vite",lent:"Lent",seuil:"Allure soutenue",tempo:"Allure régulière",calme:"Retour au calme",effort:"Effort",repos:"Repos",nage:"Nage"};
const BL_INT={echauf:0,lent:0,calme:0,repos:-1,vite:2,seuil:2,effort:null,tempo:1,nage:1};
const bl=(t,min)=>({t,s:Math.round(min*60)});
const rep2=(n,a,b)=>{const o=[];for(let i=0;i<n;i++){o.push(a);if(b&&b.s&&i<n-1)o.push(b)}return o};
const ENDU_PROGS={
 course:[
  [0,"Course-marche 25 min","Alterner course lente et marche",[bl("echauf",5),...rep2(6,bl("tempo",1.5),bl("lent",1.5)),bl("calme",3)]],
  [0,"Footing doux 20 min","Tranquille, tu peux parler",[bl("tempo",20)]],
  [1,"Footing 40 min","Endurance de base",[bl("tempo",40)]],
  [1,"Fractionné 6 × 1 min","Vitesse",[bl("echauf",10),...rep2(6,bl("vite",1),bl("lent",1)),bl("calme",10)]],
  [1,"Sortie longue 60 min","Fond, à allure facile",[bl("tempo",60)]],
  [2,"Fractionné 10 × 1:30","Vitesse",[bl("echauf",15),...rep2(10,bl("vite",1.5),bl("lent",1)),bl("calme",10)]],
  [2,"Seuil 3 × 8 min","Allure soutenue",[bl("echauf",15),...rep2(3,bl("seuil",8),bl("lent",2)),bl("calme",10)]],
  [2,"Côtes 10 × 30 s","Puissance",[bl("echauf",15),...rep2(10,bl("vite",.5),bl("lent",1.5)),bl("calme",10)]]],
 velo:[
  [0,"Balade 30 min","Tranquille",[bl("tempo",30)]],
  [1,"Sortie 60 min","Endurance",[bl("tempo",60)]],
  [1,"Intervalles 5 × 3 min","Puissance",[bl("echauf",10),...rep2(5,bl("vite",3),bl("lent",3)),bl("calme",8)]],
  [2,"Pyramide 1-2-3-2-1","Home-trainer",[bl("echauf",10),bl("vite",1),bl("lent",1),bl("vite",2),bl("lent",2),bl("vite",3),bl("lent",2),bl("vite",2),bl("lent",1),bl("vite",1),bl("calme",8)]],
  [2,"Sortie longue 2 h","Fond",[bl("tempo",120)]]],
 natation:[
  [0,"Découverte 20 min","Nage et pauses",[bl("echauf",4),...rep2(6,bl("nage",1.5),bl("repos",1)),bl("calme",3)]],
  [1,"Technique 30 min","Séries courtes",[bl("echauf",5),...rep2(8,bl("nage",2),bl("repos",.5)),bl("calme",5)]],
  [1,"Endurance 40 min","Nage continue",[bl("echauf",5),bl("nage",30),bl("calme",5)]],
  [2,"Fractionné 10 × 1 min","Vitesse",[bl("echauf",8),...rep2(10,bl("vite",1),bl("repos",.5)),bl("calme",6)]]]
};
const ENDU_TYPES=["course","velo","natation"];
const blTot=l=>l.reduce((a,b)=>a+b.s,0);
const blSeg=(l,cur)=>`<div class="blseg" aria-hidden="true">${l.map((b,k)=>`<i class="bt-${esc(b.t)}${cur!=null&&k<cur?" past":k===cur?" now":""}" style="flex:${Math.max(1,b.s)}"></i>`).join("")}</div>`;
const minTxt=sec=>{const m=sec/60;return m>=1?`${String(Math.round(m*10)/10).replace(".",",")} min`:`${+sec||0} s`};
function metFor(type,i){const a=ACTS.find(x=>x[0]===type);if(!a||!a[2])return 0;return i===-1?1.8:a[2][Math.max(0,Math.min(2,i))]}
function blKcalSec(se,ms){
  const kg=sePoids(); if(!kg)return 0;
  let rest=ms/1000, k=0;
  for(const b of se.blocs){if(rest<=0)break;const d=Math.min(b.s,rest),i=BL_INT[b.t]==null?+se.intensite:BL_INT[b.t];k+=(metFor(se.type,i)-1)*kg*d/3600;rest-=d}
  if(rest>0)k+=(metFor(se.type,+se.intensite)-1)*kg*rest/3600;
  return k;
}
function blEtat(se,ms){
  let t=ms/1000;
  for(let i=0;i<se.blocs.length;i++){const b=se.blocs[i];if(t<b.s)return{i,reste:b.s-t,b};t-=b.s}
  return{i:se.blocs.length,reste:0,b:null};
}
function blNom(se,i){
  const b=se.blocs[i]; if(!b)return"";
  if(se.rounds&&b.t==="effort"){const n=se.blocs.slice(0,i+1).filter(x=>x.t==="effort").length,tot=se.blocs.filter(x=>x.t==="effort").length;return`Round ${n} sur ${tot}`}
  const same=se.blocs.filter(x=>x.t===b.t).length;
  if(same>1&&(b.t==="vite"||b.t==="nage"||b.t==="seuil")){const n=se.blocs.slice(0,i+1).filter(x=>x.t===b.t).length;return`${BL_LAB[b.t]} · ${n} sur ${same}`}
  return BL_LAB[b.t]||b.t;
}
let blAudio=null, blLast=-1;
function blBip(){try{if(!blAudio)return;const o=blAudio.createOscillator(),g=blAudio.createGain();o.frequency.value=880;g.gain.value=.12;o.connect(g);g.connect(blAudio.destination);o.start();o.stop(blAudio.currentTime+.18)}catch(e){}}
function blUnlock(){try{const C=window.AudioContext||window.webkitAudioContext;if(C&&!blAudio)blAudio=new C();if(blAudio&&blAudio.state==="suspended")blAudio.resume()}catch(e){}}
function renderBlocs(se){
  const ms=seMs(se), e=blEtat(se,ms), fin=!e.b;
  const calm=e.b&&(BL_INT[e.b.t]===0||BL_INT[e.b.t]===-1);
  const suiv=se.blocs.slice(e.i+1,e.i+3).map((b,k)=>`<div><span>${k?"Puis":"Ensuite"} : ${esc(blNom(se,e.i+1+k).toLowerCase())}</span><b>${chrono(b.s*1000)}</b></div>`).join("");
  return`<div class="blk">${blSeg(se.blocs,e.i)}
    <div class="hint" style="display:flex;justify-content:space-between"><span>${fin?"Programme terminé":`Bloc ${e.i+1} sur ${se.blocs.length}`}</span><span class="mono">${chrono(Math.min(ms,blTot(se.blocs)*1000))} / ${chrono(blTot(se.blocs)*1000)}</span></div>
    ${fin?`<div class="bldone">Programme terminé ✓ Continue ou touche « Terminer ».</div>`:`<div class="blcur"><span class="pill${calm?" calm":""}">${esc(blNom(se,e.i).toUpperCase())}</span><b id="blT">${chrono(Math.ceil(e.reste)*1000)}</b><small>reste sur ce bloc</small></div>`}
    <div class="blnext">${suiv}</div>
    ${se.rounds?`<div class="eyebrow">Intensité des rounds</div><div class="useg spsint" role="group" aria-label="Intensité">${["Légère","Moyenne","Intense"].map((l,i)=>`<button type="button" data-gi="${i}" aria-pressed="${+se.intensite===i}">${l}</button>`).join("")}</div>`:""}
    <button type="button" class="sepause" id="sePause">${se.pauseDepuis?"Reprendre":"Pause"}</button></div>`;
}
function startSeance(o){
  if(seRun()){openSeance();toast("Une séance est déjà en cours");return}
  S.seanceEnCours=Object.assign({id:"s"+Date.now().toString(36),debut:Date.now(),pauseTotal:0,pauseDepuis:null,repos:null,reposDef:90,intensite:1,exos:[]},o);
  persist(); openSeance();
}
function openSeance(){if(!seRun())return;$("#seance").hidden=false;document.body.classList.add("seopen");renderSeance();seTick();seTimer()}
function minSeance(){$("#seance").hidden=true;document.body.classList.remove("seopen");seTick();seTimer()}
let seIv=null;
function seTimer(){const on=!!seRun();if(on&&!seIv)seIv=setInterval(seTick,1000);if(!on&&seIv){clearInterval(seIv);seIv=null}}
function seTick(){
  const se=seRun(), bar=$("#liveBar");
  document.body.classList.toggle("live",!!se&&$("#seance").hidden);
  if(!se){bar.hidden=true;return}
  const ms=seMs(se), k=seKcal(se,ms), kg=sePoids();
  let reste=null; if(se.repos){reste=Math.ceil((se.repos.fin-Date.now())/1000);if(reste<=0){se.repos=null;reste=null;persist();if(navigator.vibrate)navigator.vibrate([120,80,120]);if(!$("#seance").hidden)renderRest()}}
  if(!$("#seance").hidden){
    $("#seChrono").textContent=chrono(ms); $("#seChronoSub").textContent=se.pauseDepuis?"en pause":"durée";
    $("#seKcal").textContent=kg?`≈ ${fmt(k)} kcal`:"—"; $("#seKcalSub").textContent=kg?`avec ton poids (${n1(kg)} kg)`:"ajoute une pesée pour la dépense";
    if(reste!=null){const b=$("#seRestT");if(b)b.textContent=chrono(reste*1000)}
    if(se.blocs&&se.blocs.length){const e=blEtat(se,ms);if(e.i!==blLast){if(blLast>=0&&!se.pauseDepuis){blBip();if(navigator.vibrate)navigator.vibrate([160,90,160])}renderSeance()}else{const t=$("#blT");if(t)t.textContent=chrono(Math.ceil(e.reste)*1000)}}
  }else if(se.blocs&&se.blocs.length){const e=blEtat(se,ms);if(e.i!==blLast){if(blLast>=0&&!se.pauseDepuis){blBip();if(navigator.vibrate)navigator.vibrate([160,90,160])}blLast=e.i}}
  bar.hidden=!$("#seance").hidden;
  if(!bar.hidden){
    const be=se.blocs&&se.blocs.length?blEtat(se,ms):null;
    const sub=se.pauseDepuis?"En pause":reste!=null?`Repos ${chrono(reste*1000)}`:be?(be.b?`${blNom(se,be.i)} · ${chrono(Math.ceil(be.reste)*1000)}`:"programme terminé"):se.type==="muscu"?`${(se.exos||[]).reduce((a,x)=>a+(x.series||[]).filter(st=>st.ok).length,0)} séries faites`:"en cours";
    const html=`<span class="dot" aria-hidden="true"></span><span class="t"><b>${esc(se.titre)}</b><small>${esc(sub)}</small></span><span class="c">${chrono(ms)}</span>${kg?`<span class="k">${fmt(k)} kcal</span>`:""}`;
    if(bar._h!==html){bar._h=html;bar.innerHTML=html}
    bar.setAttribute("aria-label",`${se.titre} en cours, ${chrono(ms)}${kg?", environ "+fmt(k)+" kcal":""}. Rouvrir la séance`);
  }
}
function renderRest(){
  const se=seRun(), box=$("#seRest");
  if(!se||!se.repos){box.hidden=true;box.innerHTML="";return}
  const reste=Math.max(0,Math.ceil((se.repos.fin-Date.now())/1000));
  box.hidden=false;
  box.innerHTML=`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#b3570f" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/></svg><div class="t"><b>Repos <span id="seRestT">${chrono(reste*1000)}</span></b><small>sur ${chrono(se.repos.total*1000)}</small></div><button type="button" data-rest="30">+30 s</button><button type="button" class="go" data-rest="0">Passer</button>`;
}
function renderSeance(){
  const se=seRun(); if(!se)return;
  $("#seTitle").textContent=se.titre; renderRest();
  const b=$("#seBody");
  if(se.type==="muscu"){
    b.innerHTML=(se.exos||[]).map((x,i)=>{
      const best=exoBest(x.id,se.id), h=exoHisto(x.id)[0], prev=h&&h.series.length?`${h.series.length} × ${esc(h.series[0].reps||"?")}${numF(h.series[0].kg)?" à "+kgTxt(numF(h.series[0].kg))+" kg":""} la dernière fois`:"première fois";
      const pr=(x.series||[]).some(st=>st.ok&&best>0&&numF(st.kg)>best), mx=Math.max(0,...(x.series||[]).filter(st=>st.ok).map(st=>numF(st.kg)));
      return`<div class="excard" data-ex="${i}"><div class="exh"><b>${esc(x.nom)}</b><small>${best?`record ${kgTxt(best)} kg`:prev}</small></div>
      <div class="setr hd"><span>SÉRIE</span><span>KG</span><span>RÉPÉT.</span><span></span></div>
      ${(x.series||[]).map((st,j)=>`<div class="setr${st.ok?" done":""}"><span class="ix">${j+1}</span><input type="text" inputmode="decimal" data-sk="${i}.${j}" value="${esc(String(st.kg??""))}" placeholder="kg" aria-label="${esc(x.nom)}, série ${j+1}, charge en kg"><input type="text" inputmode="numeric" data-sr="${i}.${j}" value="${esc(String(st.reps??""))}" placeholder="répét." aria-label="${esc(x.nom)}, série ${j+1}, répétitions"><button type="button" class="sck" data-so="${i}.${j}" aria-pressed="${!!st.ok}" aria-label="Série ${j+1} ${st.ok?"faite":"à faire"}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg></button></div>`).join("")}
      <div class="exf"><span><button type="button" class="lnk" data-sadd="${i}">+ Série</button>${(x.series||[]).length>1?` · <button type="button" class="lnk" data-sdel="${i}">− Série</button>`:""} · <button type="button" class="lnk" data-xdel="${i}">Retirer</button></span>${pr?`<span class="newpr">Nouveau record : ${kgTxt(mx)} kg</span>`:""}</div></div>`;
    }).join("")+`<button type="button" class="seadd" id="seAddEx">+ Ajouter un exercice</button><button type="button" class="sepause" id="sePause">${se.pauseDepuis?"Reprendre":"Pause"}</button>`;
  }else if(se.blocs&&se.blocs.length){
    blLast=blEtat(se,seMs(se)).i; b.innerHTML=renderBlocs(se);
  }else{
    const a=ACTS.find(x=>x[0]===se.type);
    b.innerHTML=`<div class="segen"><div class="big">${esc(a?a[1].replace(/ \(.*\)$/,""):se.titre)} : le chrono tourne.</div>
      <div class="eyebrow">Intensité</div>
      <div class="useg spsint" role="group" aria-label="Intensité">${["Légère","Moyenne","Intense"].map((l,i)=>`<button type="button" data-gi="${i}" aria-pressed="${+se.intensite===i}">${l}</button>`).join("")}</div>
      <div class="hint">La dépense suit l'intensité et ton poids. Tu peux réduire la séance et utiliser l'app : la barre en bas garde le chrono.</div>
      <button type="button" class="sepause" id="sePause">${se.pauseDepuis?"Reprendre":"Pause"}</button></div>`;
  }
}
$("#seBody").addEventListener("input",e=>{
  const se=seRun(); if(!se)return; const t=e.target, k=t.dataset.sk||t.dataset.sr; if(!k)return;
  const [i,j]=k.split(".").map(Number), st=se.exos[i]&&se.exos[i].series[j]; if(!st)return;
  if(t.dataset.sk)st.kg=t.value.replace(/[^\d.,]/g,""); else st.reps=t.value.replace(/\D/g,"");
  persist();
});
$("#seBody").addEventListener("click",e=>{
  const se=seRun(); if(!se)return;
  const o=e.target.closest("[data-so]"), ad=e.target.closest("[data-sadd]"), dl=e.target.closest("[data-sdel]"), xd=e.target.closest("[data-xdel]"), gi=e.target.closest("[data-gi]");
  if(o){const [i,j]=o.dataset.so.split(".").map(Number), st=se.exos[i].series[j]; st.ok=!st.ok;
    if(st.ok){if(!st.reps){const prev=se.exos[i].series[j-1];if(prev&&prev.reps)st.reps=prev.reps}if(!st.kg){const prev=se.exos[i].series[j-1];if(prev&&prev.kg)st.kg=prev.kg}
      if(!se.pauseDepuis)se.repos={fin:Date.now()+se.reposDef*1000,total:se.reposDef}}
    persist(); renderSeance(); seTick(); return}
  if(ad){const x=se.exos[+ad.dataset.sadd], l=x.series[x.series.length-1]||{};x.series.push({kg:l.kg||"",reps:l.reps||"",ok:false});persist();renderSeance();return}
  if(dl){const x=se.exos[+dl.dataset.sdel];if(x.series.length>1)x.series.pop();persist();renderSeance();return}
  if(xd){se.exos.splice(+xd.dataset.xdel,1);persist();renderSeance();return}
  if(gi){se.intensite=+gi.dataset.gi;persist();renderSeance();seTick();return}
  if(e.target.closest("#seAddEx")){openExPicker("add");return}
  if(e.target.closest("#sePause")){if(se.pauseDepuis){se.pauseTotal=(se.pauseTotal||0)+(Date.now()-se.pauseDepuis);se.pauseDepuis=null}else{se.pauseDepuis=Date.now();se.repos=null}persist();renderSeance();seTick();return}
});
$("#seRest").addEventListener("click",e=>{
  const b=e.target.closest("[data-rest]"), se=seRun(); if(!b||!se||!se.repos)return;
  if(b.dataset.rest==="0")se.repos=null; else{se.repos.fin+=30000;se.repos.total+=30}
  persist(); renderRest(); seTick();
});
$("#seMin").onclick=minSeance;
$("#liveBar").onclick=openSeance;
/* Choix des exercices */
let exSel=[], exMode="new", exMus="tous";
function openExPicker(mode){
  exMode=mode; exSel=[]; exMus="tous"; $("#exQ").value=""; $("#exNewName").value="";
  $("#exTitle").textContent=mode==="add"?"Ajouter des exercices":"Séance de muscu"; $("#exTplBox").hidden=mode==="add";
  $("#exTpl").innerHTML=EX_TPL.map(([n,l],i)=>`<button type="button" data-tpl="${i}"><b>${esc(n)}</b><small>${l.length} exercices</small></button>`).join("");
  renderExList(); $("#exSheet").hidden=false;
}
function renderExList(){
  const q=norm($("#exQ").value), deja=new Set(((seRun()||{}).exos||[]).map(x=>x.id));
  $("#exMus").innerHTML=MUSCLES.filter(([k])=>k!=="perso"||ent().perso.length).map(([k,l])=>`<button type="button" class="rqc" data-mu="${k}" aria-pressed="${k===exMus}">${l}</button>`).join("");
  const all=[...EXOS.map(e=>({id:e[0],nom:e[1],m:e[2],mat:e[3]})),...ent().perso.map(p=>({id:p.id,nom:p.nom,m:"perso",mat:"mon exercice"}))];
  const l=all.filter(x=>(exMus==="tous"||x.m===exMus)&&(!q||norm(x.nom).includes(q))&&!(exMode==="add"&&deja.has(x.id)));
  $("#exList").innerHTML=l.length?l.map(x=>{const h=exoHisto(x.id)[0], st=h&&h.series[0];const on=exSel.includes(x.id);
    return`<button type="button" class="exrow" data-xi="${esc(x.id)}" aria-pressed="${on}"><span class="nm">${esc(x.nom)}<small>${esc(x.mat)}${st&&numF(st.kg)?` · dernière fois ${kgTxt(numF(st.kg))} kg`:""}</small></span><span class="exck" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="m5 12 5 5 9-10"/></svg></span></button>`}).join("")
    :'<div class="hint" style="padding:10px 2px">Aucun exercice trouvé : crée-le juste en dessous.</div>';
  const n=exSel.length; $("#exGo").disabled=!n;
  $("#exGo").textContent=n?(exMode==="add"?`Ajouter ${n} exercice${n>1?"s":""}`:`Démarrer avec ${n} exercice${n>1?"s":""}`):"Choisis au moins un exercice";
}
function exoPourSeance(id){const x=exoInfo(id);return{id,nom:x?x.nom:id,series:seriesDepart(id)}}
$("#exQ").addEventListener("input",renderExList);
$("#exMus").addEventListener("click",e=>{const b=e.target.closest("[data-mu]");if(!b)return;exMus=b.dataset.mu;renderExList()});
$("#exList").addEventListener("click",e=>{const b=e.target.closest("[data-xi]");if(!b)return;const id=b.dataset.xi,i=exSel.indexOf(id);if(i>=0)exSel.splice(i,1);else exSel.push(id);renderExList()});
$("#exTpl").addEventListener("click",e=>{const b=e.target.closest("[data-tpl]");if(!b)return;const [n,l]=EX_TPL[+b.dataset.tpl];$("#exSheet").hidden=true;startSeance({type:"muscu",titre:n,exos:l.map(exoPourSeance)})});
$("#exNewAdd").onclick=()=>{const nom=$("#exNewName").value.trim();if(!nom)return;const e=ent();let p=e.perso.find(x=>norm(x.nom)===norm(nom));if(!p){p={id:"p"+Date.now().toString(36),nom};e.perso.push(p);persist()}if(!exSel.includes(p.id))exSel.push(p.id);$("#exNewName").value="";exMus="tous";renderExList()};
$("#exGo").onclick=()=>{
  if(!exSel.length)return; $("#exSheet").hidden=true;
  if(exMode==="add"&&seRun()){seRun().exos.push(...exSel.map(exoPourSeance));persist();renderSeance();return}
  startSeance({type:"muscu",titre:"Muscu",exos:exSel.map(exoPourSeance)});
};
$("#exClose").onclick=()=>{$("#exSheet").hidden=true};
$("#exSheet").addEventListener("click",e=>{if(e.target.id==="exSheet")$("#exSheet").hidden=true});
/* Autres sports : chrono simple avec intensité */
let spsTile=null, spsType=null, spsInt=1, spsLvl=1, spsProg="chrono", spsMode="chrono", bdBlocs=[];
function openSps(k){
  const t=S_TUILES.find(x=>x[0]===k); if(!t)return; spsTile=t; spsType=t[2]; spsInt=1; spsProg="chrono"; spsMode="chrono"; bdBlocs=[bl("echauf",10),...rep2(4,bl("vite",3),bl("lent",2)),bl("calme",5)]; $("#bdNom").value="";
  $("#spsTitle").textContent=t[1]; renderSps(); $("#spSheet").hidden=false;
}
function spsBlocs(){
  if(ENDU_TYPES.includes(spsType)){if(spsProg==="chrono")return null;if(spsProg==="perso")return bdBlocs.filter(b=>b.s>0);
    if(spsProg.startsWith("g")){const p=ent().programmes.find(x=>x.id===spsProg);return p?p.blocs:null}
    const p=(ENDU_PROGS[spsType]||[])[+spsProg];return p?p[3]:null}
  if(spsMode==="rounds"){const n=Math.max(1,Math.min(30,Math.round(+$("#rdN").value||1))),e=Math.max(15,Math.round((+$("#rdE").value||0)*60)),r=Math.max(0,Math.round((+$("#rdR").value||0)*60));return rep2(n,{t:"effort",s:e},{t:"repos",s:r})}
  return null;
}
function renderBd(){
  $("#spsBlocs").innerHTML=bdBlocs.map((b,i)=>`<div class="bdrow"><select data-bdt="${i}" aria-label="Type du bloc ${i+1}">${["echauf","vite","lent","tempo","seuil","calme"].map(t=>`<option value="${t}"${t===b.t?" selected":""}>${BL_LAB[t]}</option>`).join("")}</select><input type="number" inputmode="decimal" min="0.25" step="0.25" data-bdm="${i}" value="${Math.round(b.s/15)/4}" aria-label="Durée du bloc ${i+1} en minutes"><span>min</span><button type="button" class="x" data-bdx="${i}" aria-label="Retirer le bloc ${i+1}">×</button></div>`).join("")
    +`<div class="hint">${blSeg(bdBlocs)}<span style="display:block;margin-top:6px">${bdBlocs.length} bloc${bdBlocs.length>1?"s":""} · ${minTxt(blTot(bdBlocs))}</span></div>`;
}
function renderSps(){
  const t=spsTile, types=t[3]||[t[2]];
  $("#spsTypes").innerHTML=types.length>1?types.map(ty=>`<button type="button" class="rqc" data-st="${ty}" aria-pressed="${ty===spsType}">${esc(actNom(ty))}</button>`).join(""):"";
  $("#spsTypes").hidden=types.length<2;
  const endu=ENDU_TYPES.includes(spsType); $("#spsEnd").hidden=!endu; $("#spsRnd").hidden=endu;
  if(endu){
    document.querySelectorAll("#spsLvl [data-lv]").forEach(b=>b.setAttribute("aria-pressed",String(+b.dataset.lv===spsLvl)));
    const mine=ent().programmes.filter(p=>p.type===spsType&&p.blocs);
    const opts=[["chrono","Juste le chrono","Tu arrêtes quand tu veux",null],...mine.map(p=>[p.id,p.nom,"Mon programme · "+minTxt(blTot(p.blocs)),p.blocs]),
      ...(ENDU_PROGS[spsType]||[]).map((p,i)=>[String(i),p[1],`${p[2]} · ${minTxt(blTot(p[3]))}`,p[3],p[0]]).filter(o=>o[4]===spsLvl),["perso","Mon programme","Tu enchaînes tes blocs",null]];
    if(!opts.some(o=>o[0]===spsProg))spsProg="chrono";
    $("#spsProgs").innerHTML=opts.map(([k,n,d,l])=>`<button type="button" class="spsprog" role="radio" data-pr="${k}" aria-checked="${k===spsProg}"><span><b>${esc(n)}</b><small> · ${esc(d)}</small></span>${l?blSeg(l):""}</button>`).join("");
    $("#spsBuild").hidden=spsProg!=="perso"; if(spsProg==="perso")renderBd();
  }else{
    document.querySelectorAll("#spsMode [data-md]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.md===spsMode)));
    $("#spsRounds").hidden=spsMode!=="rounds";
  }
  const blx=spsBlocs(); $("#spsInt").hidden=!!blx&&endu; $("#spsIntL").hidden=!!blx&&endu;
  $("#spsIntL").textContent=spsMode==="rounds"&&!endu?"Intensité des rounds":"Intensité";
  document.querySelectorAll("#spsInt [data-si]").forEach(b=>b.setAttribute("aria-pressed",String(+b.dataset.si===spsInt)));
  const a=ACTS.find(x=>x[0]===spsType), kg=sePoids();
  $("#spsSub").textContent=actNom(spsType);
  if(!(a&&a[2]&&kg)){$("#spsKcal").innerHTML="Ajoute une pesée (Progrès) pour que l'app calcule ta dépense.";}
  else if(blx&&blx.length){const fake={type:spsType,intensite:spsInt,blocs:blx,rounds:spsMode==="rounds"};$("#spsKcal").innerHTML=`${minTxt(blTot(blx))} · ≈ <b class="mono">${fmt(blKcalSec(fake,blTot(blx)*1000))} kcal</b> pour ${n1(kg)} kg. Un bip et une vibration (Android) à chaque changement de bloc, si le son est activé.`}
  else $("#spsKcal").innerHTML=`≈ <b class="mono">${fmt((a[2][spsInt]-1)*kg)} kcal</b> par heure pour ${n1(kg)} kg. Le chrono démarre, tu arrêtes quand tu as fini.`;
  $("#spsGo").textContent=blx&&blx.length?"Démarrer le programme":"Démarrer le chrono";
}
$("#spsTypes").addEventListener("click",e=>{const b=e.target.closest("[data-st]");if(!b)return;spsType=b.dataset.st;renderSps()});
$("#spsInt").addEventListener("click",e=>{const b=e.target.closest("[data-si]");if(!b)return;spsInt=+b.dataset.si;renderSps()});
$("#spsLvl").addEventListener("click",e=>{const b=e.target.closest("[data-lv]");if(!b)return;spsLvl=+b.dataset.lv;renderSps()});
$("#spsProgs").addEventListener("click",e=>{const b=e.target.closest("[data-pr]");if(!b)return;spsProg=b.dataset.pr;renderSps()});
$("#spsMode").addEventListener("click",e=>{const b=e.target.closest("[data-md]");if(!b)return;spsMode=b.dataset.md;renderSps()});
for(const id of["#rdN","#rdE","#rdR"])$(id).addEventListener("input",renderSps);
$("#spsBlocs").addEventListener("change",e=>{const t=e.target.closest("[data-bdt]"),m=e.target.closest("[data-bdm]");if(t)bdBlocs[+t.dataset.bdt].t=t.value;if(m)bdBlocs[+m.dataset.bdm].s=Math.max(15,Math.round((+m.value||0)*60));renderSps()});
$("#spsBlocs").addEventListener("click",e=>{const x=e.target.closest("[data-bdx]");if(!x)return;bdBlocs.splice(+x.dataset.bdx,1);renderSps()});
$("#bdRep").onclick=()=>{const n=Math.max(1,Math.min(30,Math.round(+$("#bdN").value||1))),ef=Math.max(15,Math.round((+$("#bdE").value||0)*60)),r=Math.max(0,Math.round((+$("#bdR").value||0)*60));const i=bdBlocs.findIndex(b=>b.t==="calme");bdBlocs.splice(i<0?bdBlocs.length:i,0,...rep2(n,{t:"vite",s:ef},{t:"lent",s:r}));renderSps()};
document.querySelector(".spsadd").addEventListener("click",e=>{const b=e.target.closest("[data-bdadd]");if(!b)return;const t=b.dataset.bdadd==="effort"?"tempo":b.dataset.bdadd;bdBlocs.push(bl(t,t==="tempo"?10:5));renderSps()});
$("#spsGo").onclick=()=>{
  const blx=spsBlocs(), endu=ENDU_TYPES.includes(spsType); let titre=actNom(spsType), garde=null;
  if(blx&&blx.length){
    if(endu){if(spsProg==="perso"){const nom=$("#bdNom").value.trim();titre=nom||`${actNom(spsType)} · mon programme`;if(nom){const pr=ent().programmes,ex=pr.find(p=>p.type===spsType&&norm(p.nom)===norm(nom));const data={nom,type:spsType,blocs:blx.map(b=>({t:b.t,s:b.s}))};if(ex)Object.assign(ex,data);else pr.push(Object.assign({id:"g"+Date.now().toString(36)},data));garde=nom}}
      else if(spsProg.startsWith("g")){const p=ent().programmes.find(x=>x.id===spsProg);titre=p?p.nom:titre}else titre=`${actNom(spsType)} · ${(ENDU_PROGS[spsType][+spsProg]||[])[1]||""}`}
    else titre=`${actNom(spsType)} · ${blx.filter(b=>b.t==="effort").length} rounds`;
  }
  blUnlock(); $("#spSheet").hidden=true;
  startSeance(Object.assign({type:spsType,titre,intensite:spsInt},blx&&blx.length?{blocs:blx.map(b=>({t:b.t,s:b.s})),rounds:!endu}:{}));
  if(garde)toast(`« ${garde} » gardé dans tes programmes`);
};
$("#spsClose").onclick=()=>{$("#spSheet").hidden=true};
$("#spSheet").addEventListener("click",e=>{if(e.target.id==="spSheet")$("#spSheet").hidden=true});
/* Fin de séance */
let fnFeel=1;
const FEEL_INT=[0,1,2,2];
function fnInt(se){return se.type==="muscu"?FEEL_INT[fnFeel]:Math.min(2,Math.max(0,+se.intensite+(fnFeel===0?-1:fnFeel===3?1:0)))}
const FEEL_F=[.9,1,1.1,1.2];
function fnKcal(se,ms){return se.blocs&&se.blocs.length?blKcalSec(se,ms)*FEEL_F[fnFeel]:seKcal(se,ms,fnInt(se))}
function fnDistKm(se){const v=numF($("#fnDist").value);return v?(se.type==="natation"?v/1000:v):0}
function allureTxt(se,ms,km){if(!km)return"";const min=ms/60000;if(se.type==="velo")return`${String(Math.round(km/(min/60)*10)/10).replace(".",",")} km/h de moyenne`;if(se.type==="natation"){const p=min/(km*10);return`${Math.floor(p)}:${String(Math.round(p%1*60)).padStart(2,"0")} aux 100 m`}const p=min/km;return`${Math.floor(p)}:${String(Math.round(p%1*60)).padStart(2,"0")} min/km`}
$("#fnDist").addEventListener("input",()=>{const se=seRun();if(!se)return;const km=fnDistKm(se);$("#fnAllure").textContent=km?"Allure : "+allureTxt(se,seMs(se),km):"Facultatif : l'app calcule ton allure."});
function openFin(){
  const se=seRun(); if(!se)return; fnFeel=1;
  $("#fnProg").checked=false; $("#fnProgNomL").hidden=true; $("#fnProgNom").value=se.titre&&se.titre!=="Muscu"?se.titre:"";
  $("#fnProgL").hidden=se.type!=="muscu"||!(se.exos||[]).length;
  const dist=ENDU_TYPES.includes(se.type); $("#fnDistBox").hidden=!dist; $("#fnDist").value=""; $("#fnDistU").textContent=se.type==="natation"?"m":"km"; $("#fnAllure").textContent=dist?"Facultatif : l'app calcule ton allure.":"";
  renderFin(); $("#finSheet").hidden=false;
}
function renderFin(){
  const se=seRun(); if(!se)return;
  const ms=seMs(se), k=Math.round(fnKcal(se,ms)), min=Math.max(1,Math.round(ms/60000)), kg=sePoids();
  const pr=(se.exos||[]).filter(x=>{const b=exoBest(x.id,se.id);return b>0&&(x.series||[]).some(st=>st.ok&&numF(st.kg)>b)}).length;
  document.querySelectorAll("#fnFeel [data-fe]").forEach(b=>b.setAttribute("aria-pressed",String(+b.dataset.fe===fnFeel)));
  $("#fnSub").textContent=`${se.titre} · ${parse(TODAY).toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})}`;
  const tiles=[["Durée",`${min} min`],["Dépense",kg?`≈ ${fmt(k)} kcal`:"—"]];
  if(se.type==="muscu")tiles.push(["Volume soulevé",`${fmt(seVolume(se))} kg`],["Records",String(pr)]);
  $("#fnTiles").innerHTML=tiles.map(([l,v])=>`<div>${l}<b>${v}</b></div>`).join("");
  const g=objJour(TODAY), gk=+g.kcal||0;
  $("#fnMsg").innerHTML=!kg?"Ajoute une pesée dans Progrès pour que la séance compte dans ta dépense.":`Ajouté à l'activité du jour${gk&&!jsActif()?"":""} : ta dépense du jour monte de <b>${fmt(k)} kcal</b>.${se.type==="muscu"?" Pense à <b>30 à 40 g</b> de protéines dans l'heure.":""}`;
}
$("#seEnd").onclick=openFin;
$("#fnFeel").addEventListener("click",e=>{const b=e.target.closest("[data-fe]");if(!b)return;fnFeel=+b.dataset.fe;renderFin()});
$("#fnProg").addEventListener("change",()=>{$("#fnProgNomL").hidden=!$("#fnProg").checked;if($("#fnProg").checked)$("#fnProgNom").focus()});
$("#fnClose").onclick=()=>{$("#finSheet").hidden=true};
$("#finSheet").addEventListener("click",e=>{if(e.target.id==="finSheet")$("#finSheet").hidden=true});
function finSeance(garder){
  const se=seRun(); if(!se)return;
  snapshot();
  if(garder){
    const ms=seMs(se), inten=fnInt(se), k=Math.round(fnKcal(se,ms)), min=Math.max(1,Math.round(ms/60000)), date=ds(new Date(se.debut)), km=fnDistKm(se);
    const exos=(se.exos||[]).map(x=>({id:x.id,nom:x.nom,series:(x.series||[]).filter(st=>st.ok).map(st=>({kg:numF(st.kg),reps:numF(st.reps)}))})).filter(x=>x.series.length);
    ent().seances.push(Object.assign({id:se.id,date,type:se.type,titre:se.titre,debut:se.debut,minutes:min,kcal:k,intensite:inten,ressenti:fnFeel,exos},km?{km:Math.round(km*1000)/1000}:{},se.blocs?{blocs:se.blocs.length}:{}));
    if(ent().seances.length>400)ent().seances.splice(0,ent().seances.length-400);
    const a=ACTS.find(x=>x[0]===se.type), l=(S.activites[date]||[]).slice();
    l.push({type:se.type,label:se.type==="muscu"?`Muscu · ${se.titre}`.replace("Muscu · Muscu","Musculation"):(se.titre||(a?a[1].replace(/ \(.*\)$/,""):""))+(km?` · ${se.type==="natation"?fmt(km*1000)+" m":String(Math.round(km*10)/10).replace(".",",")+" km"}`:""),intensite:inten,minutes:min,kcal:k,seance:se.id});
    S.activites[date]=l;
    if(se.type==="muscu"&&$("#fnProg").checked){const nom=$("#fnProgNom").value.trim()||se.titre;const pr=ent().programmes;const ex=pr.find(p=>norm(p.nom)===norm(nom));const data={nom,type:"muscu",exos:(se.exos||[]).map(x=>({id:x.id,nom:x.nom,n:Math.max(1,(x.series||[]).length)}))};if(ex)Object.assign(ex,data);else pr.push(Object.assign({id:"g"+Date.now().toString(36)},data))}
  }
  S.seanceEnCours=null; persist();
  $("#finSheet").hidden=true; minSeance(); seTimer();
  renderAll(); if(!$("#v-sport").hidden)renderSportTab();
  toast(garder?"Séance enregistrée":"Séance supprimée");
}
$("#fnSave").onclick=()=>finSeance(true);
$("#fnDrop").onclick=()=>finSeance(false);
/* Onglet Sport */
function renderSportTab(){
  const e=ent(), kg=sePoids(), d0=shift(TODAY,-6);
  const sem=e.seances.filter(x=>x.date>=d0);
  $("#sWeek").innerHTML=sem.length?`7 derniers jours : <b class="mono">${sem.length} séance${sem.length>1?"s":""}</b> · <b class="mono">${fmt(sem.reduce((a,x)=>a+(+x.kcal||0),0))} kcal</b> dépensées`:"Lance ta première séance : la dépense s'ajoute à ta journée.";
  $("#sGrid").innerHTML=S_TUILES.map(t=>`<button type="button" data-tu="${t[0]}"${t[0]==="muscu"?' class="mu"':""}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t[4]}</svg>${t[1]}</button>`).join("");
  $("#sPoids").hidden=!!kg; $("#sPoids").textContent="Ajoute une pesée dans Progrès : la dépense de tes séances se calcule avec ton poids.";
  $("#sProgBox").hidden=!e.programmes.length;
  $("#sProgs").innerHTML=e.programmes.map((p,i)=>`<div class="li"><div class="nm">${esc(p.nom)}<small>${p.blocs?`${esc(actNom(p.type))} · ${minTxt(blTot(p.blocs))} · ${p.blocs.length} blocs`:`Muscu · ${(p.exos||[]).length} exercice${(p.exos||[]).length>1?"s":""} · ${(p.exos||[]).slice(0,3).map(x=>esc(x.nom)).join(", ")}${(p.exos||[]).length>3?"…":""}`}</small></div><button type="button" class="x" data-pgd="${i}" aria-label="Supprimer le programme ${esc(p.nom)}">×</button><button type="button" class="splay" data-pg="${i}" aria-label="Lancer ${esc(p.nom)}"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8Z"/></svg></button></div>`).join("");
  const ids=[...new Set(e.seances.slice().reverse().flatMap(x=>(x.exos||[]).map(y=>y.id)))].slice(0,8);
  $("#sExoBox").hidden=!ids.length;
  $("#sExos").innerHTML=ids.map(id=>{const h=exoHisto(id), last=h[0], st=last&&last.series.reduce((a,b)=>numF(b.kg)>numF(a.kg)?b:a,last.series[0]), b=exoBest(id), info=exoInfo(id);
    const pts=h.slice(0,8).reverse().map(x=>Math.max(0,...x.series.map(y=>numF(y.kg))));
    let spark=""; if(pts.length>1){const mn=Math.min(...pts),mx=Math.max(...pts),r=mx-mn||1;spark=`<svg width="64" height="28" viewBox="0 0 64 28" aria-hidden="true"><polyline points="${pts.map((v,i)=>`${2+i*60/(pts.length-1)},${24-(v-mn)/r*20}`).join(" ")}" fill="none" stroke="var(--prot)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`}
    return`<div class="li"><div class="nm">${esc(info?info.nom:id)}${b&&st&&numF(st.kg)>=b?'<span class="prbadge">record</span>':""}<small class="mono">${st?`${last.series.length} × ${esc(st.reps||"?")}${numF(st.kg)?" à "+kgTxt(numF(st.kg))+" kg":""}`:""}${b?` · record ${kgTxt(b)} kg`:""}</small></div>${spark}</div>`}).join("");
  const hist=e.seances.slice(-6).reverse();
  $("#sHist").innerHTML=hist.length?hist.map(x=>`<div class="li"><div class="nm">${esc(x.type==="muscu"?"Muscu · "+x.titre:x.titre).replace("Muscu · Muscu","Muscu")}<small>${parse(x.date).toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"short"})} · ${+x.minutes||0} min${x.exos&&x.exos.length?` · ${x.exos.length} exercice${x.exos.length>1?"s":""}`:""}${x.km?` · ${x.type==="natation"?fmt(x.km*1000)+" m":String(Math.round(x.km*10)/10).replace(".",",")+" km"}`:""}</small></div><span class="sk">${fmt(x.kcal)} kcal</span></div>`).join("")
    :'<div class="li"><div class="hint">Tes séances apparaîtront ici.</div></div>';
}
$("#sGrid").addEventListener("click",e=>{const b=e.target.closest("[data-tu]");if(!b)return;if(seRun()){openSeance();return}if(b.dataset.tu==="muscu")openExPicker("new");else openSps(b.dataset.tu)});
$("#sProgs").addEventListener("click",e=>{
  const pg=e.target.closest("[data-pg]"), d=e.target.closest("[data-pgd]"), pr=ent().programmes;
  if(pg){const p=pr[+pg.dataset.pg];if(p&&p.blocs){blUnlock();startSeance({type:p.type,titre:p.nom,intensite:1,blocs:p.blocs.map(b=>({t:b.t,s:b.s}))});return}if(p)startSeance({type:"muscu",titre:p.nom,exos:p.exos.map(x=>{const o=exoPourSeance(x.id);o.nom=x.nom||o.nom;while(o.series.length<x.n)o.series.push({kg:"",reps:"",ok:false});return o})});return}
  if(d){snapshot();const p=pr.splice(+d.dataset.pgd,1)[0];persist();renderSportTab();toast(`Programme « ${p?p.nom:""} » supprimé`)}
});

/* ---------- Démarrage ---------- */
renderAll();
seTick(); seTimer();
loadDB();
/* Premier lancement : seulement si l'app ne contient encore aucune donnée. */
if(!S.onboarded){
  const has=Object.keys(S.jours).length||Object.keys(S.mesures).length||Object.keys(S.profil||{}).length;
  if(has){S.onboarded=true;persist()}else{$("#onb").hidden=false;onbShow("w")}
}
showTab("today");
/* Ouvertures de l'app : à partir de la 2e, le compte (de démonstration) devient obligatoire. Un journal d'avant compte comme déjà ouvert. */
S.lancements=(+S.lancements||(S.onboarded?1:0))+1; persist();
function compteObligatoire(){return S.onboarded&&!S.compte&&S.lancements>=2}
if(S.compte&&S.compte.hash&&S.compte.connecte===false)montrerConnexion();
else if(compteObligatoire())ouvrirCreation("force");
else if(S.onboarded&&!S.nivChoisi&&$("#onb").hidden)montrerNivSheet();
else maybeTour();
document.addEventListener("visibilitychange",()=>{
  if(document.visibilityState!=="visible")return;
  const t=ds(new Date()); if(t!==TODAY){const wasToday=cur===TODAY;TODAY=t;if(wasToday)cur=t;$("#mDate").max=t;if(autoRattrape())persist();render();renderMesures()}
});
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}))}
