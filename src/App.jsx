import { useState, useCallback, useEffect, useRef } from "react";

// ── LOGOS SVG OFFICIELS ──────────────────────────────────────────
const LOGOS = {
  // Orange CI — carré orange avec texte "orange" (identité officielle)
  or: `<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="16" fill="#FF6B00"/><text x="50" y="58" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-weight="700" font-size="24" fill="white">orange</text></svg>`,
  // MTN CI — fond jaune, texte MTN noir gras
  mt: `<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="16" fill="#FFCC00"/><text x="50" y="65" text-anchor="middle" font-family="Arial Black,Impact,sans-serif" font-weight="900" font-size="42" fill="#111">MTN</text></svg>`,
  // Moov Africa — fond bleu, texte moov blanc
  mv: `<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="16" fill="#0057FF"/><text x="50" y="62" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-weight="800" font-size="30" fill="white">moov</text></svg>`,
  // Wave CI — pingouin bleu (logo officiel Wave)
  wave: `<svg viewBox="0 0 100 100" fill="none"><rect width="100" height="100" rx="22" fill="#1B9AF7"/><ellipse cx="50" cy="65" rx="24" ry="28" fill="white"/><ellipse cx="50" cy="65" rx="16" ry="22" fill="#1B9AF7"/><ellipse cx="50" cy="71" rx="11" ry="14" fill="white"/><ellipse cx="50" cy="30" rx="19" ry="18" fill="white"/><circle cx="42" cy="25" r="4" fill="#1B9AF7"/><circle cx="58" cy="25" r="4" fill="#1B9AF7"/><circle cx="43" cy="24" r="1.4" fill="white"/><circle cx="59" cy="24" r="1.4" fill="white"/><ellipse cx="50" cy="36" rx="6" ry="4" fill="#FF9800"/><ellipse cx="24" cy="63" rx="9" ry="17" fill="white" transform="rotate(-15 24 63)"/><ellipse cx="76" cy="63" rx="9" ry="17" fill="white" transform="rotate(15 76 63)"/><ellipse cx="42" cy="91" rx="9" ry="4.5" fill="#FF9800"/><ellipse cx="58" cy="91" rx="9" ry="4.5" fill="#FF9800"/></svg>`,
  // Orange Money — carré orange avec OM
  om: `<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="16" fill="#FF6B00"/><circle cx="50" cy="42" r="22" fill="none" stroke="white" stroke-width="5"/><text x="50" y="85" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-weight="700" font-size="15" fill="white">Orange Money</text></svg>`,
  // MTN MoMo — fond jaune
  mtn: `<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="16" fill="#FFCC00"/><text x="50" y="47" text-anchor="middle" font-family="Arial Black,Impact,sans-serif" font-weight="900" font-size="30" fill="#111">MTN</text><text x="50" y="70" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-weight="700" font-size="17" fill="#333">MoMo</text></svg>`,
  // Moov Flooz — fond bleu
  moov: `<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="16" fill="#0057FF"/><text x="50" y="50" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-weight="800" font-size="28" fill="white">moov</text><text x="50" y="72" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-weight="600" font-size="16" fill="#9EC5FF">Flooz</text></svg>`,
};

const OPS = {
  or: { label:"Orange CI",   color:"#FF6B00", bg:"rgba(255,107,0,.14)", tx:"#FF8C35", id:3 },
  mt: { label:"MTN CI",      color:"#FFCC00", bg:"rgba(255,204,0,.13)", tx:"#B8940A", id:2 },
  mv: { label:"Moov Africa", color:"#0057FF", bg:"rgba(0,87,255,.12)",  tx:"#4D8FFF", id:4 },
};

const OpLogo = ({opKey, size=32}) => {
  const o = OPS[opKey]; if(!o) return null;
  return <div style={{width:size, height:size, borderRadius:Math.round(size*0.16),
    overflow:"hidden", flexShrink:0}}
    dangerouslySetInnerHTML={{__html:LOGOS[opKey]}}/>;
};

const PayLogo = ({k, size=40}) => {
  const m = {wave_ci:LOGOS.wave, orange_ci:LOGOS.om, mtn_ci:LOGOS.mtn, moov_ci:LOGOS.moov};
  const svg = m[k]||"";
  return <div style={{width:size, height:size, borderRadius:Math.round(size*0.16),
    overflow:"hidden", flexShrink:0}}
    dangerouslySetInnerHTML={{__html:svg}}/>;
};



// ── FORFAITS OFFICIELS CI ────────────────────────────────────────
const FORFAITS = {
  or:{
    jour:[
      {data:"220 Mo", dur:"24h",          price:200},
      {data:"350 Mo", dur:"24h",          price:300},
      {data:"750 Mo", dur:"24h",          price:500},
      {data:"1,5 Go", dur:"Nuit 00h–08h", price:500,  bonus:"Pass Nuit"},
    ],
    hebdo:[
      {data:"1,5 Go", dur:"7 jours", price:1000},
      {data:"3,5 Go", dur:"7 jours", price:2000},
      {data:"5 Go",   dur:"7 jours", price:2500},
    ],
    mens:[
      {data:"5 Go",  dur:"30 jours", price:3000},
      {data:"10 Go", dur:"30 jours", price:5000},
      {data:"18 Go", dur:"30 jours", price:7000},
      {data:"28 Go", dur:"30 jours", price:10000},
      {data:"42 Go", dur:"30 jours", price:15000},
      {data:"55 Go", dur:"30 jours", price:20000},
    ],
    appels:[
      {data:"Illimité Orange–Orange", dur:"Nuit 22h–06h", price:200},
      {data:"LOTOPASS MIX",           dur:"24h",          price:180},
      {data:"LOTOPASS MIX",           dur:"24h",          price:280},
      {data:"LOTOPASS MIX",           dur:"24h",          price:480},
      {data:"LOTOPASS MIX",           dur:"24h",          price:780},
      {data:"LOTOPASS MIX",           dur:"24h",          price:1080},
      {data:"LOTOPASS MIX",           dur:"24h",          price:1650},
      {data:"Pass Mix voix + data",   dur:"7 jours",      price:500},
      {data:"Pass Mix voix + data",   dur:"7 jours",      price:1000},
      {data:"Pass Mix voix + data",   dur:"7 jours",      price:2000},
      {data:"Pass Mix voix + data",   dur:"30 jours",     price:3000},
      {data:"Pass Mix voix + data",   dur:"30 jours",     price:5000},
      {data:"Pass Mix voix + data",   dur:"30 jours",     price:8000},
      {data:"Pass Mix voix + data",   dur:"30 jours",     price:10000},
    ],
  },
  mt:{
    // Source mtn.ci — *105*2# — 2026
    jour:[
      {data:"150 Mo", dur:"1 jour",  price:150},
      {data:"220 Mo", dur:"2 jours", price:200, bonus:"FB & WhatsApp"},
      {data:"400 Mo", dur:"3 jours", price:300},
      {data:"450 Mo", dur:"3 jours", price:400},
      {data:"750 Mo", dur:"3 jours", price:500},
      {data:"1,5 Go", dur:"5 jours", price:1000},
    ],
    hebdo:[
      {data:"2,2 Go", dur:"10 jours", price:1500},
      {data:"4 Go",   dur:"14 jours", price:2000},
      {data:"5 Go",   dur:"30 jours", price:2500},
    ],
    mens:[
      {data:"7 Go",   dur:"30 jours", price:3000},
      {data:"9 Go",   dur:"30 jours", price:4000},
      {data:"12 Go",  dur:"30 jours", price:5000,  bonus:"MTN TV"},
      {data:"18 Go",  dur:"30 jours", price:7000,  bonus:"MTN TV"},
      {data:"25 Go",  dur:"30 jours", price:10000, bonus:"MTN TV"},
      {data:"40 Go",  dur:"30 jours", price:15000, bonus:"MTN TV"},
      {data:"60 Go",  dur:"30 jours", price:20000, bonus:"MTN TV"},
      {data:"100 Go", dur:"30 jours", price:30000, bonus:"MTN TV"},
    ],
    appels:[
      {data:"Pack 30 min + 50 Mo",       dur:"1 jour",   price:200},
      {data:"Pack 60 min + 100 Mo",      dur:"2 jours",  price:300},
      {data:"Pack 100 min + 250 Mo",     dur:"3 jours",  price:500},
      {data:"Pack 250 min + 500 Mo",     dur:"7 jours",  price:1000},
      {data:"Pack 500 min + 1 Go",       dur:"7 jours",  price:1500, bonus:"Pack Free Maxi"},
      {data:"Pack 1 000 min + 2 Go",     dur:"30 jours", price:2000},
      {data:"Pack 2 000 min + 4 Go",     dur:"30 jours", price:3000},
      {data:"Illimité MTN + 5 Go",       dur:"30 jours", price:5000},
      {data:"Illimité tous réseaux + 12 Go", dur:"30 jours", price:10000},
    ],
  },
  mv:{
    // Source moov-africa.ci — *303*3# / *303*2# Folie — 2026
    jour:[
      {data:"150 Mo", dur:"2 jours", price:150},
      {data:"400 Mo", dur:"1 jour",  price:200, bonus:"Moov Folie"},
      {data:"500 Mo", dur:"1 jour",  price:200},
      {data:"750 Mo", dur:"2 jours", price:300},
      {data:"1 Go",   dur:"2 jours", price:500},
      {data:"2 Go",   dur:"1 jour",  price:500, bonus:"Moov Folie"},
      {data:"1,5 Go", dur:"3 jours", price:700},
    ],
    hebdo:[
      {data:"2 Go",  dur:"7 jours", price:700,  bonus:"Moov Folie"},
      {data:"4 Go",  dur:"7 jours", price:1000, bonus:"Bonus Mar/Ven"},
      {data:"6 Go",  dur:"7 jours", price:1500},
    ],
    mens:[
      {data:"4 Go",   dur:"30 jours", price:1500},
      {data:"7 Go",   dur:"30 jours", price:2000,  bonus:"Izy Mix+"},
      {data:"10 Go",  dur:"30 jours", price:2500,  bonus:"Izy Mix+"},
      {data:"15 Go",  dur:"30 jours", price:3000,  bonus:"Izy Mix+"},
      {data:"20 Go",  dur:"30 jours", price:4000,  bonus:"Izy Mix+"},
      {data:"30 Go",  dur:"30 jours", price:5000,  bonus:"Izy Mix+"},
      {data:"50 Go",  dur:"30 jours", price:8000,  bonus:"Izy Mix+"},
      {data:"80 Go",  dur:"30 jours", price:12000, bonus:"Izy Mix+"},
      {data:"100 Go", dur:"30 jours", price:15000, bonus:"Izy Mix+"},
      {data:"200 Go", dur:"30 jours", price:25000, bonus:"Izy Mix+ Max"},
      {data:"400 Go", dur:"30 jours", price:39000, bonus:"Izy Mix+ Max"},
    ],
    appels:[
      {data:"Izy Mix+ 15 min + 30 Mo",          dur:"1 jour",   price:150},
      {data:"Folie 30 min tous réseaux",         dur:"1 jour",   price:200, bonus:"Moov Folie"},
      {data:"Izy Mix+ 40 min + 80 Mo",           dur:"2 jours",  price:300},
      {data:"Folie 100 min",                     dur:"2 jours",  price:500, bonus:"Moov Folie"},
      {data:"Izy Mix+ 80 min + 150 Mo",          dur:"3 jours",  price:500},
      {data:"Folie illimité Moov",               dur:"Hebdo",    price:700, bonus:"Moov Folie"},
      {data:"Izy Mix+ 200 min + 400 Mo",         dur:"7 jours",  price:1000},
      {data:"Illimité Moov + 1 Go",              dur:"30 jours", price:2000},
      {data:"Illimité tous réseaux + 2 Go",      dur:"30 jours", price:3000},
      {data:"Illimité + 5 Go + SMS illimité",    dur:"30 jours", price:5000},
    ],
  },
};

// ── UTILS ─────────────────────────────────────────────────────────
const fmt = n => Math.round(n).toLocaleString("fr-FR");
const fmtP = v => {
  // Numéros CI = exactement 10 chiffres : XX XX XX XX XX
  let d=v.replace(/\D/g,"").slice(0,10);
  if(d.length>8) d=d.slice(0,2)+" "+d.slice(2,4)+" "+d.slice(4,6)+" "+d.slice(6,8)+" "+d.slice(8);
  else if(d.length>6) d=d.slice(0,2)+" "+d.slice(2,4)+" "+d.slice(4,6)+" "+d.slice(6);
  else if(d.length>4) d=d.slice(0,2)+" "+d.slice(2,4)+" "+d.slice(4);
  else if(d.length>2) d=d.slice(0,2)+" "+d.slice(2);
  return d;
};
const sleep = ms => new Promise(r=>setTimeout(r,ms));
const LS = { get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d;}catch{return d;}}, set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch{}} };

// Store global en mémoire — fonctionne même quand localStorage est bloqué
const STORE = {
  orders: [],
  notifs: [],
  listeners: [],
  add(order){ this.orders=[order,...this.orders.slice(0,199)]; this.notify(); },
  update(id,patch){ this.orders=this.orders.map(o=>o.id===id?{...o,...patch}:o); this.notify(); },
  clear(){ this.orders=[]; LS.set("mcb_orders",[]); this.notify(); },
  addNotif(n){ this.notifs=[n,...this.notifs.slice(0,49)]; },
  getNotifs(){ return this.notifs; },
  clearNotifs(){ this.notifs=[]; },
  subscribe(fn){ this.listeners.push(fn); return ()=>{ this.listeners=this.listeners.filter(l=>l!==fn); }; },
  notify(){ this.listeners.forEach(fn=>fn([...this.orders])); },
};


// ── SYSTÈME DE PARRAINAGE ─────────────────────────────────────────
// Règles de sécurité :
// - Achat minimum 1000 F pour activer le crédit parrain
// - 1 seul parrainage par numéro de téléphone
// - Crédit utilisable uniquement sur achat ≥ 500 F
// - Crédit expire après 30 jours
// - Pas de retrait cash — crédit MaCabine uniquement

const PARRAIN = {
  CREDIT_N1: 100,      // FCFA — crédit si filleul niveau 1 achète
  CREDIT_N2: 50,       // FCFA — crédit si filleul niveau 2 achète
  ACHAT_MIN: 1000,     // FCFA — achat minimum du filleul pour activer
  CREDIT_MIN_USE: 500, // FCFA — achat minimum pour utiliser son crédit
  EXPIRY_DAYS: 30,     // jours avant expiration du crédit

  // Générer un code de parrainage unique depuis un numéro
  genCode(phone){
    const d=phone.replace(/\D/g,"").slice(-8);
    return "MCB"+d.toUpperCase();
  },

  // Sauvegarder/charger les données de parrainage
  save(data){ LS.set("mcb_parrain",data); },
  load(){ return LS.get("mcb_parrain",{codes:{},credits:{},filleuls:{}}); },

  // Créer un code pour un numéro
  createCode(phone){
    const data=this.load();
    const code=this.genCode(phone);
    if(!data.codes[code]){
      data.codes[code]={phone,created:Date.now(),uses:0};
    }
    this.save(data);
    return code;
  },

  // Vérifier si un code existe
  getCodeOwner(code){
    const data=this.load();
    return data.codes[code.toUpperCase()]||null;
  },

  // Enregistrer un parrainage quand un filleul achète ≥ 1000 F
  registerPurchase(filleulPhone, code, amount){
    if(amount < this.ACHAT_MIN) return false;
    const data=this.load();
    const codeUp=code.toUpperCase();

    // Vérifier que ce filleul n'a pas déjà été parrainé
    if(data.filleuls[filleulPhone]) return false;

    const owner=data.codes[codeUp];
    if(!owner) return false;

    // Vérifier que le filleul ne se parraine pas lui-même
    if(owner.phone===filleulPhone) return false;

    // Marquer le filleul comme parrainé
    data.filleuls[filleulPhone]={
      parrain:owner.phone,
      code:codeUp,
      date:Date.now(),
      amount
    };

    // Créditer le parrain niveau 1
    this._addCredit(data, owner.phone, this.CREDIT_N1, "Parrainage de "+filleulPhone);

    // Créditer niveau 2 si le parrain a lui-même un parrain
    const parrain2=data.filleuls[owner.phone];
    if(parrain2){
      this._addCredit(data, parrain2.parrain, this.CREDIT_N2, "Parrainage indirect de "+filleulPhone);
    }

    data.codes[codeUp].uses=(data.codes[codeUp].uses||0)+1;
    this.save(data);
    return true;
  },

  // Ajouter du crédit à un compte
  _addCredit(data, phone, amount, note){
    if(!data.credits[phone]) data.credits[phone]=[];
    data.credits[phone].push({
      amount, note,
      date:Date.now(),
      expires:Date.now()+(this.EXPIRY_DAYS*24*3600*1000),
      used:false
    });
  },

  // Obtenir le crédit disponible (non expiré, non utilisé)
  getCredit(phone){
    const data=this.load();
    const credits=data.credits[phone]||[];
    const now=Date.now();
    return credits
      .filter(c=>!c.used && c.expires>now)
      .reduce((s,c)=>s+c.amount,0);
  },

  // Utiliser le crédit sur un achat
  useCredit(phone, purchaseAmount){
    if(purchaseAmount < this.CREDIT_MIN_USE) return 0;
    const data=this.load();
    const credits=data.credits[phone]||[];
    const now=Date.now();
    let toUse=0;
    credits.forEach(c=>{
      if(!c.used && c.expires>now){
        toUse+=c.amount;
        c.used=true;
      }
    });
    data.credits[phone]=credits;
    this.save(data);
    return toUse;
  },

  // Historique des filleuls d'un parrain
  getFilleuls(phone){
    const data=this.load();
    return Object.entries(data.filleuls)
      .filter(([,v])=>v.parrain===phone)
      .map(([filleul,v])=>({filleul,date:v.date,amount:v.amount}));
  },
};

// ── DESIGN TOKENS ─────────────────────────────────────────────────
const C = {
  bg:"#030810", bg2:"#060F1C", card:"#0A1628", card2:"#0E1E35",
  bd:"rgba(255,255,255,0.06)", bd2:"rgba(255,255,255,0.11)",
  accent:"#2563EB", accent2:"#1D4ED8", accentL:"#60A5FA",
  gold:"#F59E0B", gr:"#10B981", re:"#EF4444", ye:"#FBBF24",
  tx:"#F0F6FF", mu:"#7B9EC8", mu2:"#3D5A80",
};

// ── BASE UI ───────────────────────────────────────────────────────
const Btn = ({children,color,style,...p}) => (
  <button style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,
    padding:"13px 26px",background:color||`linear-gradient(135deg,${C.accent},${C.accent2})`,
    border:"none",borderRadius:12,color:"#fff",fontWeight:700,fontSize:".9rem",
    cursor:"pointer",fontFamily:"inherit",boxShadow:`0 4px 20px ${C.accent}40`,
    transition:"all .2s",...style}}
    onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow=`0 8px 30px ${C.accent}60`;}}
    onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow=`0 4px 20px ${C.accent}40`;}}
    {...p}>{children}</button>
);
const Ghost = ({children,style,...p}) => (
  <button style={{padding:"12px 22px",background:"transparent",border:`1.5px solid ${C.bd2}`,borderRadius:12,color:C.tx,fontWeight:600,fontSize:".87rem",cursor:"pointer",fontFamily:"inherit",transition:"all .2s",...style}} {...p}>{children}</button>
);
const INP = {width:"100%",background:C.card2,border:`1.5px solid ${C.bd}`,color:C.tx,padding:"11px 14px",borderRadius:10,fontFamily:"inherit",fontSize:".87rem",outline:"none",transition:"border-color .2s"};
const LBL = {fontSize:".6rem",fontWeight:700,color:C.mu2,marginBottom:7,display:"block",letterSpacing:"1px",textTransform:"uppercase"};

function Field({label,children}){return <div style={{marginBottom:14}}>{label&&<label style={LBL}>{label}</label>}{children}</div>;}
function Inp({label,...p}){return <Field label={label}><input style={INP} {...p} onFocus={e=>e.target.style.borderColor=C.accentL} onBlur={e=>e.target.style.borderColor=C.bd}/></Field>;}
function Sel({label,children,...p}){return <Field label={label}><select style={{...INP,WebkitAppearance:"none"}} {...p}>{children}</select></Field>;}

// ── TOAST ─────────────────────────────────────────────────────────
function useToast(){
  const [items,setItems]=useState([]);
  const add=useCallback((msg,type="info")=>{const id=Date.now()+Math.random();setItems(p=>[...p,{id,msg,type}]);setTimeout(()=>setItems(p=>p.filter(x=>x.id!==id)),4000);},[]);
  return {items,add};
}
function Toasts({items}){
  const c={ok:C.gr,err:C.re,warn:C.ye,info:C.accentL};
  return <div style={{position:"fixed",bottom:100,left:"50%",transform:"translateX(-50%)",zIndex:999,display:"flex",flexDirection:"column",gap:8,alignItems:"center",pointerEvents:"none"}}>
    {items.map(t=><div key={t.id} style={{background:C.card2,border:`1px solid ${c[t.type]}55`,color:c[t.type],padding:"11px 24px",borderRadius:100,fontWeight:700,fontSize:".78rem",boxShadow:"0 8px 32px rgba(0,0,0,.7)",animation:"slideUp .3s ease"}}>{t.msg}</div>)}
  </div>;
}

// ── MODAL ─────────────────────────────────────────────────────────
function Modal({open,title,onClose,noClose,children}){
  if(!open)return null;
  return <div onClick={e=>!noClose&&e.target===e.currentTarget&&onClose?.()} style={{position:"fixed",inset:0,background:"rgba(0,0,0,.92)",zIndex:500,display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(14px)",padding:16}}>
    <div style={{background:C.card,border:`1px solid ${C.bd2}`,borderRadius:22,maxWidth:440,width:"100%",overflow:"hidden",animation:"pop .3s ease",boxShadow:`0 30px 100px rgba(0,0,0,.9),0 0 0 1px ${C.accent}15`}}>
      <div style={{padding:"18px 22px",borderBottom:`1px solid ${C.bd}`,display:"flex",alignItems:"center",justifyContent:"space-between",background:`linear-gradient(135deg,${C.accent}10,transparent)`}}>
        <span style={{fontWeight:800,fontSize:".97rem",color:C.tx}}>{title}</span>
        {!noClose&&<button onClick={onClose} style={{background:"rgba(255,255,255,.07)",border:"none",color:C.mu,width:28,height:28,borderRadius:"50%",cursor:"pointer",fontSize:".85rem",display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>}
      </div>
      <div style={{padding:22}}>{children}</div>
    </div>
  </div>;
}



// ── WIDGET COMMANDE ───────────────────────────────────────────────
function Widget({onOrder,toast,cfg,userPhone=""}){
  const [tab,setTab]=useState("recharge");
  const [opKey,setOpKey]=useState("");
  const [phone,setPhone]=useState("");
  const [amt,setAmt]=useState(0);
  const [custom,setCustom]=useState("");
  const [selF,setSelF]=useState(null);
  const [subTab,setSubTab]=useState("jour");
  const [benefPhone,setBenefPhone]=useState("");
  const [shake,setShake]=useState(false);
  const [parrainCode,setParrainCode]=useState("");
  // Bundles dynamiques depuis Reloadly
  const [bundles,setBundles]=useState({});
  const [bundleLoad,setBundleLoad]=useState(false);
  const AMTS=[100,200,500,1000,2000,5000];

  // Charger les Data Bundles Reloadly quand on sélectionne un opérateur
  const loadBundles=useCallback(async(opk)=>{
    if(!cfg?.rlClientId||!cfg?.rlClientSecret)return;
    if(bundles[opk])return; // déjà chargé
    setBundleLoad(true);
    try{
      const base=cfg.rlSandbox?"https://topups-sandbox.reloadly.com":"https://topups.reloadly.com";
      const auth=cfg.rlSandbox?"https://topups-sandbox.reloadly.com":"https://topups.reloadly.com";
      // Token
      const tkRes=await fetch("https://auth.reloadly.com/oauth/token",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          client_id:cfg.rlClientId,client_secret:cfg.rlClientSecret,
          grant_type:"client_credentials",
          audience:cfg.rlSandbox?"https://topups-sandbox.reloadly.com":"https://topups.reloadly.com"
        })
      });
      const tkData=await tkRes.json();
      if(!tkData.access_token)throw new Error("Token invalide");
      // Bundles
      const opId=OPS[opk]?.id;
      const bRes=await fetch(`${base}/operators/${opId}/data-bundles`,{
        headers:{"Authorization":"Bearer "+tkData.access_token,"Accept":"application/com.reloadly.topups-v1+json"}
      });
      const bData=await bRes.json();
      if(Array.isArray(bData)){
        // Normaliser les bundles Reloadly
        const normalized=bData.map(b=>({
          id:b.id,
          data:b.name||b.description||("Bundle "+b.amount),
          dur:b.validityInDays?(b.validityInDays+" jours"):"—",
          price:Math.round((b.localAmount||b.amount)*655), // USD→FCFA approx
          localPrice:b.localAmount||b.amount,
          priceUSD:b.amount,
          bonus:null,
          fromReloadly:true,
        }));
        setBundles(p=>({...p,[opk]:normalized}));
      }
    }catch(e){
      // Si pas de bundles dispo → on utilise les forfaits statiques
      console.log("Bundles non dispo:",e.message);
    }
    setBundleLoad(false);
  },[cfg,bundles]);

  const op=opKey?OPS[opKey]:null;
  const OP_PREF={"or":["07"],"mt":["05"],"mv":["01"]};
  const validateBenef=(ph,ok)=>{
    const d=ph.replace(/\s/g,"");
    if(d.length<10)return{ok:false,msg:"Numéro incomplet — 10 chiffres requis (ex: 07 12 34 56 78)"};
    const allowed=OP_PREF[ok]||[];
    if(allowed.length&&!allowed.includes(d.slice(0,2))){
      return{ok:false,msg:`Numéro ${OPS[ok]?.label} doit commencer par ${allowed.map(p=>p+"x").join(" ou ")}`};
    }
    return{ok:true};
  };

  const trigShake=()=>{setShake(true);setTimeout(()=>setShake(false),500);};
  const changeTab=t=>{
    setTab(t);setOpKey("");setSelF(null);setPhone("");setSubTab("jour");setBenefPhone("");
  };
  const changeOp=k=>{
    setOpKey(k);setSelF(null);setBenefPhone("");
    if(tab==="internet")loadBundles(k);
  };

  const go=()=>{
    // Pour recharge : numéro requis + opérateur détecté automatiquement
    if(tab==="recharge"){
      const a=amt||parseInt(custom)||0;
      if(!phone||phone.replace(/\s/g,"").length<10){trigShake();toast("Entrez votre numéro CI complet (10 chiffres)","err");return;}
      if(!opKey){trigShake();toast("Numéro non reconnu — vérifiez le préfixe (07, 05 ou 01)","err");return;}
      if(!a){trigShake();toast("Choisissez un montant","err");return;}
      const fraisR=Math.round(a*0.005);
      onOrder({op:op.label,opKey,type:"recharge",label:`Recharge ${fmt(a)} F`,price:a,totalPrice:a+fraisR,phone,parrainCode:parrainCode||""});
      return;
    }
    // Pour internet/appels : opérateur requis + forfait requis
    if(!opKey){trigShake();toast("Entrez d'abord un numéro pour détecter l'opérateur","err");return;}
    if(!selF){trigShake();toast("Choisissez un forfait","err");return;}
    if(benefPhone&&benefPhone.replace(/\s/g,"").length>0){
      if(benefPhone.replace(/\s/g,"").length<10){trigShake();toast("Numéro bénéficiaire incomplet","err");return;}
      const vb=validateBenef(benefPhone,opKey);
      if(!vb.ok){trigShake();toast(vb.msg,"err");return;}
    }
    const fraisF=Math.round(selF.price*0.005);
    onOrder({op:op.label,opKey,type:tab,label:`${selF.data} / ${selF.dur}`,price:selF.price,totalPrice:selF.price+fraisF,phone:benefPhone||phone||"",parrainCode:parrainCode||""});
  };

  const internetF=opKey?(FORFAITS[opKey][subTab]||[]):[];
  const appelsF=opKey?(FORFAITS[opKey].appels||[]):[];

  const ForfaitBtn=({f,sel,onSel})=>{
    const [hov,setHov]=useState(false);
    return(
      <button onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
        onClick={onSel} style={{padding:"11px 12px",borderRadius:10,
          border:`2px solid ${sel?op.color:hov?op.color+"55":C.bd}`,
          background:sel?op.bg:hov?`${op.color}06`:C.card2,
          cursor:"pointer",textAlign:"left",fontFamily:"inherit",transition:"all .18s",position:"relative",width:"100%"}}>
        <div style={{fontWeight:700,color:sel?op.tx:C.tx,fontSize:".82rem",marginBottom:2}}>{f.data}</div>
        <div style={{fontSize:".67rem",color:C.mu,marginBottom:4}}>{f.dur}</div>
        <div style={{fontWeight:800,color:sel?op.tx:C.accentL,fontSize:".88rem"}}>{fmt(f.price)} F</div>
        {f.bonus&&<div style={{fontSize:".6rem",color:C.gr,marginTop:2,fontWeight:600}}>✓ {f.bonus}</div>}
        {sel&&<div style={{position:"absolute",top:6,right:8,width:16,height:16,borderRadius:"50%",background:op.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:".55rem",color:"#fff",fontWeight:800}}>✓</div>}
      </button>
    );
  };

  const BenefField=()=>(
    <div style={{marginBottom:14}}>
      <label style={LBL}>
        Numéro bénéficiaire
        <span style={{color:C.mu2,fontWeight:400,textTransform:"none",letterSpacing:0,marginLeft:6,fontSize:".58rem"}}>
          — optionnel, laissez vide si c'est pour vous
        </span>
      </label>
      <input style={{...INP,borderColor:benefPhone&&op&&!validateBenef(benefPhone,opKey).ok?C.re:C.bd}}
        type="tel" placeholder={op?`Ex: ${(OP_PREF[opKey]||["07"])[0]} XX XX XX XX`:"07 XX XX XX XX"}
        maxLength={14} value={benefPhone} onChange={e=>setBenefPhone(fmtP(e.target.value))}
        onFocus={e=>e.target.style.borderColor=C.accentL}
        onBlur={e=>e.target.style.borderColor=benefPhone&&op&&!validateBenef(benefPhone,opKey).ok?C.re:C.bd}/>
      {benefPhone&&op&&!validateBenef(benefPhone,opKey).ok&&(
        <div style={{fontSize:".7rem",color:C.re,marginTop:5,display:"flex",gap:5,background:`${C.re}08`,padding:"6px 10px",borderRadius:8}}>
          <span>⚠</span><span>{validateBenef(benefPhone,opKey).msg}</span>
        </div>
      )}
      {benefPhone&&op&&validateBenef(benefPhone,opKey).ok&&benefPhone.replace(/\s/g,"").length>=10&&(
        <div style={{fontSize:".7rem",color:C.gr,marginTop:5,display:"flex",gap:5,alignItems:"center"}}>
          <span>✓</span><span>Forfait envoyé sur ce numéro {op.label}</span>
        </div>
      )}
    </div>
  );

  return(
    <div style={{background:C.card,border:`1px solid ${C.bd2}`,borderRadius:22,padding:22,
      position:"relative",overflow:"hidden",boxShadow:`0 24px 80px rgba(0,0,0,.6)`,
      animation:shake?"shk .4s":undefined}}>
      <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,${C.accent2},${C.accentL},${C.gold})`}}/>

      {/* Tabs service */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:4,background:C.bg2,borderRadius:12,padding:4,marginBottom:20}}>
        {[["recharge","📱","Recharge"],["internet","📶","Internet"],["appels","📞","Appels"]].map(([k,ic,l])=>(
          <button key={k} onClick={()=>changeTab(k)} style={{padding:"10px 4px",borderRadius:9,fontSize:".72rem",fontWeight:700,cursor:"pointer",border:"none",fontFamily:"inherit",display:"flex",flexDirection:"column",alignItems:"center",gap:2,background:tab===k?C.accent:"transparent",color:tab===k?"#fff":C.mu,transition:"all .2s"}}>
            <span style={{fontSize:"1rem"}}>{ic}</span><span>{l}</span>
          </button>
        ))}
      </div>

      {/* ── NUMÉRO AVEC DÉTECTION AUTO ── */}
      <div style={{marginBottom:16}}>
        <label style={LBL}>
          {tab==="recharge"?"Numéro à recharger":"Votre numéro"}
          <span style={{color:C.mu2,fontWeight:400,textTransform:"none",letterSpacing:0,marginLeft:6,fontSize:".58rem"}}>
            — l'opérateur est détecté automatiquement
          </span>
        </label>

        {/* Champ numéro avec logo opérateur détecté */}
        <div style={{position:"relative"}}>
          <input
            style={{...INP,paddingLeft:opKey?"46px":"14px",
              borderColor:phone&&phone.replace(/\s/g,"").length>=10&&!opKey?C.re:
                          phone&&opKey?`${OPS[opKey].color}66`:C.bd,
              transition:"all .2s"}}
            type="tel" placeholder="07, 05 ou 01 XX XX XX XX"
            maxLength={14} value={phone}
            onChange={e=>{
              const val=fmtP(e.target.value);
              setPhone(val);
              // Détection automatique de l'opérateur
              const digits=val.replace(/\s/g,"");
              const pref=digits.slice(0,2);
              if(digits.length>=2){
                if(pref==="07")      { if(opKey!=="or"){setOpKey("or");setSelF(null);setBenefPhone("");if(tab==="internet")loadBundles("or");} }
                else if(pref==="05") { if(opKey!=="mt"){setOpKey("mt");setSelF(null);setBenefPhone("");if(tab==="internet")loadBundles("mt");} }
                else if(pref==="01") { if(opKey!=="mv"){setOpKey("mv");setSelF(null);setBenefPhone("");if(tab==="internet")loadBundles("mv");} }
                else { setOpKey(""); }
              } else { setOpKey(""); }
            }}
            onFocus={e=>e.target.style.borderColor=opKey?`${OPS[opKey].color}88`:C.accentL}
            onBlur={e=>e.target.style.borderColor=phone&&phone.replace(/\s/g,"").length>=10&&!opKey?C.re:phone&&opKey?`${OPS[opKey].color}55`:C.bd}/>

          {/* Logo opérateur détecté — affiché dans le champ */}
          {opKey&&(
            <div style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",
              pointerEvents:"none",display:"flex",alignItems:"center",gap:6}}>
              <OpLogo opKey={opKey} size={20}/>
            </div>
          )}
        </div>

        {/* Feedback détection */}
        {phone&&phone.replace(/\s/g,"").length>=2&&!opKey&&(
          <div style={{fontSize:".7rem",color:C.re,marginTop:6,display:"flex",gap:5,
            background:`${C.re}08`,padding:"6px 10px",borderRadius:8}}>
            <span>⚠</span>
            <span>Numéro non reconnu — Orange (07x), MTN (05x), Moov (01x)</span>
          </div>
        )}
        {opKey&&phone.replace(/\s/g,"").length>=4&&phone.replace(/\s/g,"").length<10&&(
          <div style={{fontSize:".7rem",marginTop:6,display:"flex",gap:6,alignItems:"center",
            color:OPS[opKey].tx}}>
            <OpLogo opKey={opKey} size={14}/>
            <span style={{fontWeight:700}}>{OPS[opKey].label} détecté</span>
            <span style={{color:C.mu2}}>— continuez à entrer votre numéro</span>
          </div>
        )}
        {opKey&&phone.replace(/\s/g,"").length>=10&&(
          <div style={{fontSize:".7rem",marginTop:6,display:"flex",gap:6,alignItems:"center",
            padding:"6px 10px",background:`${OPS[opKey].color}10`,
            border:`1px solid ${OPS[opKey].color}25`,borderRadius:8}}>
            <OpLogo opKey={opKey} size={14}/>
            <span style={{fontWeight:700,color:OPS[opKey].tx}}>{OPS[opKey].label}</span>
            <span style={{color:C.gr,fontWeight:700}}>✓ Numéro valide</span>
          </div>
        )}
      </div>

      {/* Sélection manuelle si besoin (ex: numéros spéciaux) */}
      <div style={{marginBottom:16}}>
        <label style={LBL}>
          Opérateur
          {opKey&&<span style={{color:C.mu2,fontWeight:400,textTransform:"none",letterSpacing:0,marginLeft:6,fontSize:".58rem"}}>— détecté automatiquement via votre numéro</span>}
        </label>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
          {Object.entries(OPS).map(([k,o])=>(
            <button key={k} onClick={()=>changeOp(k)} style={{
              padding:"12px 6px",borderRadius:11,
              border:`2px solid ${opKey===k?o.color:C.bd}`,
              background:opKey===k?o.bg:C.card2,
              cursor:"pointer",fontFamily:"inherit",
              display:"flex",flexDirection:"column",alignItems:"center",gap:5,
              transition:"all .2s",transform:opKey===k?"scale(1.04)":"scale(1)"}}>
              <OpLogo opKey={k} size={opKey===k?26:20}/>
              <span style={{color:opKey===k?o.color:C.mu,fontSize:".63rem",fontWeight:700}}>
                {o.label.replace(" CI","").replace(" Africa","")}
              </span>
              {opKey===k&&<span style={{fontSize:".55rem",color:o.color,fontWeight:700}}>✓</span>}
            </button>
          ))}
        </div>
      </div>

      {/* ── RECHARGE ── */}
      {tab==="recharge"&&<>
        <Field label="Montant (FCFA) — Prix officiel opérateur">
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:6,marginBottom:8}}>
            {AMTS.map(a=>(
              <button key={a} onClick={()=>{setAmt(a);setCustom("");}}
                style={{padding:"10px 4px",borderRadius:10,
                  border:`2px solid ${amt===a?C.accentL:C.bd}`,
                  background:amt===a?`${C.accent}15`:C.card2,
                  color:amt===a?C.accentL:C.mu,
                  cursor:"pointer",fontSize:".74rem",fontWeight:700,
                  fontFamily:"inherit",transition:"all .15s"}}>
                {fmt(a)}
              </button>
            ))}
          </div>
          <input style={INP} type="number" placeholder="Autre montant…"
            value={custom} onChange={e=>{setCustom(e.target.value);setAmt(0);}}
            onFocus={e=>e.target.style.borderColor=C.accentL}
            onBlur={e=>e.target.style.borderColor=C.bd}/>
        </Field>
        {/* Code de parrainage — optionnel */}
        <div style={{marginBottom:14}}>
          <label style={LBL}>
            Code de parrainage
            <span style={{color:C.mu2,fontWeight:400,textTransform:"none",letterSpacing:0,marginLeft:6,fontSize:".58rem"}}>— optionnel</span>
          </label>
          <div style={{position:"relative"}}>
            <input style={{...INP,paddingRight:parrainCode?36:14,
              borderColor:parrainCode?(PARRAIN.getCodeOwner(parrainCode.toUpperCase())?C.gr:C.re):C.bd,
              fontFamily:"monospace",textTransform:"uppercase"}}
              placeholder="Ex: MCB12345678"
              value={parrainCode} onChange={e=>setParrainCode(e.target.value.toUpperCase())}
              onFocus={e=>e.target.style.borderColor=C.accentL}
              onBlur={e=>e.target.style.borderColor=parrainCode?(PARRAIN.getCodeOwner(parrainCode.toUpperCase())?C.gr:C.re):C.bd}/>
            {parrainCode&&(
              <div style={{position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",
                fontSize:".85rem"}}>
                {PARRAIN.getCodeOwner(parrainCode.toUpperCase())?"✅":"❌"}
              </div>
            )}
          </div>
          {parrainCode&&PARRAIN.getCodeOwner(parrainCode.toUpperCase())&&(
            <div style={{fontSize:".7rem",color:C.gr,marginTop:5}}>✓ Code valide — votre parrain sera crédité après votre achat</div>
          )}
          {parrainCode&&!PARRAIN.getCodeOwner(parrainCode.toUpperCase())&&(
            <div style={{fontSize:".7rem",color:C.re,marginTop:5}}>Code introuvable — vérifiez avec votre parrain</div>
          )}
        </div>
      </>}

      {/* ── INTERNET ── */}
      {tab==="internet"&&<>
        {!opKey&&<div style={{background:C.card2,borderRadius:10,padding:16,textAlign:"center",fontSize:".78rem",color:C.mu2,marginBottom:14}}>Sélectionnez d'abord un opérateur</div>}
        {opKey&&<>
          {/* Chargement bundles Reloadly */}
          {bundleLoad&&(
            <div style={{textAlign:"center",padding:"18px",color:C.mu,fontSize:".77rem"}}>
              <div style={{width:26,height:26,border:`2px solid ${op.color}30`,borderTopColor:op.color,borderRadius:"50%",animation:"sp .8s linear infinite",margin:"0 auto 9px"}}/>
              Chargement des forfaits…
            </div>
          )}
          {/* Bundles Reloadly disponibles */}
          {!bundleLoad&&bundles[opKey]&&bundles[opKey].length>0&&(
            <>
              <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:10,
                padding:"7px 10px",background:`${C.gr}10`,border:`1px solid ${C.gr}22`,borderRadius:8}}>
                <div style={{width:6,height:6,borderRadius:"50%",background:C.gr,flexShrink:0}}/>
                <span style={{fontSize:".7rem",color:C.gr,fontWeight:700}}>
                  {bundles[opKey].length} forfaits avec activation directe
                </span>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7,marginBottom:14,maxHeight:250,overflowY:"auto",paddingRight:2}}>
                {bundles[opKey].map((f,i)=><ForfaitBtn key={i} f={f} sel={selF===f} onSel={()=>setSelF(f)}/>)}
              </div>
            </>
          )}
          {/* Pas de bundles Reloadly → forfaits statiques */}
          {!bundleLoad&&(!bundles[opKey]||bundles[opKey].length===0)&&(
            <>
              <div style={{display:"flex",gap:5,marginBottom:10}}>
                {[["jour","Journaliers"],["hebdo","Hebdo"],["mens","Mensuels"]].map(([k,l])=>(
                  <button key={k} onClick={()=>{setSubTab(k);setSelF(null);}} style={{padding:"5px 12px",borderRadius:100,background:subTab===k?`${op.color}15`:C.card2,border:`1.5px solid ${subTab===k?op.color:C.bd}`,color:subTab===k?op.tx:C.mu,fontSize:".7rem",fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>{l}</button>
                ))}
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7,marginBottom:14,maxHeight:220,overflowY:"auto",paddingRight:2}}>
                {internetF.map((f,i)=><ForfaitBtn key={i} f={f} sel={selF===f} onSel={()=>setSelF(f)}/>)}
              </div>
            </>
          )}
          <BenefField/>
        </>}
      </>}

      {/* ── APPELS ── */}
      {tab==="appels"&&<>
        {!opKey&&<div style={{background:C.card2,borderRadius:10,padding:16,textAlign:"center",fontSize:".78rem",color:C.mu2,marginBottom:14}}>Sélectionnez d'abord un opérateur</div>}
        {opKey&&<>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7,marginBottom:14,maxHeight:220,overflowY:"auto",paddingRight:2}}>
            {appelsF.map((f,i)=><ForfaitBtn key={i} f={f} sel={selF===f} onSel={()=>setSelF(f)}/>)}
          </div>
          <BenefField/>
        </>}
      </>}

      {/* Récap avant paiement avec frais 0,5% */}
      {((selF&&opKey)||(tab==="recharge"&&opKey&&(amt||custom)&&phone))&&(()=>{
        const base=selF?.price||(amt||parseInt(custom)||0);
        const frais=Math.round(base*0.005);
        const total=base+frais;
        return(
          <div style={{background:`${C.accent}08`,border:`1px solid ${C.accent}20`,borderRadius:10,padding:"12px 14px",marginBottom:14,animation:"fadeUp .2s ease"}}>
            <div style={{fontSize:".6rem",fontWeight:700,color:C.mu2,letterSpacing:1,textTransform:"uppercase",marginBottom:8}}>Récapitulatif</div>
            {[
              ["Opérateur",op?.label],
              tab==="recharge"?["Montant",fmt(base)+" FCFA"]:["Forfait",(selF?.data||"")+" / "+(selF?.dur||"")],
              ["Prix officiel",fmt(base)+" FCFA"],
              ["Frais de service","+ "+fmt(frais)+" FCFA (0,5%)"],
              ...(userPhone&&PARRAIN.getCredit(userPhone.replace(/\s/g,""))>0&&total>=PARRAIN.CREDIT_MIN_USE?[["Crédit parrainage","— "+PARRAIN.getCredit(userPhone.replace(/\s/g,""))+" F 🎁"]]:
              parrainCode&&PARRAIN.getCodeOwner(parrainCode)?[["Code parrain",parrainCode+" ✓"]]:
              []),
              ["Total",fmt(Math.max(0,total-(userPhone&&total>=PARRAIN.CREDIT_MIN_USE?PARRAIN.getCredit(userPhone):0)))+" FCFA"],
            ].filter(([,v])=>v).map(([l,v],i,a)=>(
              <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",
                borderBottom:i<a.length-1?`1px solid ${C.bd}`:"none",fontSize:".78rem",
                fontWeight:l==="Total"?800:400}}>
                <span style={{color:l==="Total"?C.tx:C.mu}}>{l}</span>
                <strong style={{color:l==="Total"?C.accentL:l==="Frais de service"?C.ye:C.tx}}>{v}</strong>
              </div>
            ))}
          </div>
        );
      })()}

      <Btn onClick={go} style={{width:"100%",fontSize:".9rem",padding:"13px",borderRadius:12}}>
        Payer maintenant
      </Btn>
      {!opKey&&<p style={{textAlign:"center",fontSize:".7rem",color:C.mu2,marginTop:10}}>Sélectionnez un opérateur pour continuer</p>}
    </div>
  );
}

// Notifications WhatsApp — via Admin seulement (pas d'auto-envoi)
const sendWANotif = (waNum, apiKey, msg) => {
  // Stocké dans STORE pour consultation manuelle depuis Admin
  if(waNum&&waNum.trim()!==""){
    STORE.addNotif({msg,waNum,time:new Date().toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"})});
  }
};

// ── MODAL PAIEMENT ────────────────────────────────────────────────
function PayModal({order,cfg,open,onClose,onSuccess,onAddOrder,toast}){
  const [step,setStep]=useState("form");
  const [payPhone,setPayPhone]=useState(()=>LS.get("mcb_phone",""));
  const [savePhone,setSavePhone]=useState(true);
  const [method,setMethod]=useState("wave_ci");
  const [busy,setBusy]=useState(false);
  const [msg,setMsg]=useState("");
  const [txId,setTxId]=useState("");

  const METHODS=[
    {k:"wave_ci",   l:"Wave CI",      lk:"wave"},
    {k:"orange_ci", l:"Orange Money", lk:"om"},
    {k:"mtn_ci",    l:"MTN MoMo",     lk:"mtn"},
    {k:"moov_ci",   l:"Moov Flooz",   lk:"moov"},
  ];
  const selM=METHODS.find(m=>m.k===method)||METHODS[0];

  const PREFIXES={wave_ci:["05","07","01","56","04","06"],orange_ci:["07"],mtn_ci:["05"],moov_ci:["01"]};
  const validatePay=ph=>{
    const d=ph.replace(/\s/g,"");
    if(d.length<10)return{ok:false,msg:"Numéro incomplet — 10 chiffres requis (ex: 07 12 34 56 78)"};
    if(method==="wave_ci")return{ok:true};
    const allowed=PREFIXES[method]||[];
    if(!allowed.includes(d.slice(0,2)))return{ok:false,msg:`Numéro ${selM.l} doit commencer par ${allowed.map(p=>p+"x").join(" ou ")}`};
    return{ok:true};
  };

  useEffect(()=>{if(!open){setStep("form");setBusy(false);setMsg("");}}, [open]);
  const close=()=>{ if(step!=="waiting"&&step!=="sending") onClose(); };

  const makeOrder=(id,status)=>({
    id,
    op:order?.op||"",
    opKey:order?.opKey||"",
    label:order?.label||"",
    price:order?.price||0,
    phone:order?.phone||payPhone,
    type:order?.type||"recharge",
    method:selM.l,
    status,
    time:new Date().toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}),
    date:new Date().toLocaleDateString("fr-FR"),
  });

  const demoFlow=async()=>{
    const v=validatePay(payPhone);
    if(!v.ok){toast(v.msg,"err");return;}
    setBusy(true);
    try{LS.set("mcb_phone",payPhone);}catch{}
    setStep("waiting");
    setMsg("Demande envoyée sur "+selM.l+"…");
    setBusy(false);
    await sleep(2500);
    setStep("sending");
    setMsg("Envoi de la recharge en cours…");
    await sleep(1800);
    const id="MCB-"+Math.random().toString(36).slice(2,7).toUpperCase();
    onAddOrder(makeOrder(id,"done"));
    // ── Parrainage ──
    try{
      const clientPhone=(order?.phone||payPhone).replace(/\s/g,"");
      // Si le client a utilisé un code parrain → créditer le parrain
      if(order?.parrainCode&&order.parrainCode.trim()!==""){
        PARRAIN.registerPurchase(clientPhone,order.parrainCode,order.price||0);
      }
      // Si le client a du crédit parrainage → le consommer
      const credit=PARRAIN.getCredit(clientPhone);
      if(credit>0&&(order?.totalPrice||order?.price||0)>=PARRAIN.CREDIT_MIN_USE){
        PARRAIN.useCredit(clientPhone,order?.totalPrice||order?.price||0);
      }
    }catch{}
    setTxId(id);
    setStep("done");
    try{
      if(cfg.waNum)STORE.addNotif({msg:"MaCabine - PAYE\n"+order?.label+"\n"+order?.op+"\n"+fmt(order?.price||0)+" FCFA\nRef: "+id,waNum:cfg.waNum,time:new Date().toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"})});
    }catch{}
  };

  const pay=async()=>{
    const v=validatePay(payPhone);
    if(!v.ok){toast(v.msg,"err");return;}
    if(!cfg.cpApiKey||!cfg.cpSiteId){await demoFlow();return;}
    setBusy(true);
    const ordId="MCB-"+Math.random().toString(36).slice(2,7).toUpperCase();
    try{
      // Créer la transaction CinetPay
      const r=await fetch("https://api-checkout.cinetpay.com/v2/payment",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          apikey:cfg.cpApiKey,
          site_id:cfg.cpSiteId,
          transaction_id:ordId,
          amount:order.totalPrice||Math.round(order.price*1.005),
          currency:"XOF",
          description:"MaCabine - "+order.label,
          customer_name:"Client MaCabine",
          customer_phone_number:payPhone.replace(/\s/g,""),
          channels:method==="wave_ci"?"WAVE":method==="orange_ci"?"ORANGE-MONEY":method==="mtn_ci"?"MTN":"MOOV",
          return_url:window.location.origin,
          notify_url:window.location.origin,
        })
      });
      const d=await r.json();
      if(d.code!=="201"||!d.data?.payment_url){
        throw new Error(d.message||d.description||"Erreur CinetPay");
      }
      // Ouvrir la page de paiement CinetPay
      if(savePhone)LS.set("mcb_phone",payPhone);
      onAddOrder({
        id:ordId, op:order.op, opKey:order.opKey,
        label:order.label, price:order.price,
        phone:order.phone||payPhone, type:order.type||"recharge",
        method:selM.l, status:"pend",
        time:new Date().toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}),
        date:new Date().toLocaleDateString("fr-FR"),
      });
      setBusy(false);
      // Rediriger vers la page de paiement CinetPay
      window.open(d.data.payment_url,"_blank");
      setStep("waiting");
      setMsg("Page de paiement CinetPay ouverte dans un nouvel onglet. Revenez ici après avoir payé.");
      // Vérifier le statut toutes les 5 secondes
      for(let i=0;i<18;i++){
        await sleep(5000);
        try{
          const ck=await fetch("https://api-checkout.cinetpay.com/v2/payment/check",{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({apikey:cfg.cpApiKey,site_id:cfg.cpSiteId,transaction_id:ordId})
          });
          const cd=await ck.json();
          if(cd.data?.status==="ACCEPTED"){await sendR(null,ordId);return;}
          if(cd.data?.status==="REFUSED"||cd.data?.status==="CANCELLED"){
            throw new Error("Paiement refusé ou annulé");
          }
        }catch(e2){if(e2.message.includes("refusé")||e2.message.includes("annulé"))throw e2;}
      }
      throw new Error("Délai expiré — vérifiez votre paiement");
    }catch(e){
      if(e.message.includes("fetch")||e.message.includes("network"))await demoFlow();
      else{toast("Erreur : "+e.message,"err");setStep("err");setMsg(e.message);setBusy(false);}
    }
  };

  const sendR=async(pdToken,ordId)=>{
    setStep("sending");setMsg("Paiement reçu — Envoi en cours…");
    if(!cfg.rlClientId||!cfg.rlClientSecret){finalize(ordId,"pend");return;}
    try{
      const tk=await fetch("https://auth.reloadly.com/oauth/token",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({client_id:cfg.rlClientId,client_secret:cfg.rlClientSecret,grant_type:"client_credentials",audience:cfg.rlSandbox?"https://topups-sandbox.reloadly.com":"https://topups.reloadly.com"})});
      const tkd=await tk.json();
      if(!tkd.access_token)throw new Error("Token invalide");
      const rl=cfg.rlSandbox?"https://topups-sandbox.reloadly.com":"https://topups.reloadly.com";
      const tr=await fetch(rl+"/topups",{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+tkd.access_token},body:JSON.stringify({recipientPhone:{countryCode:"CI",number:(order.phone||payPhone).replace(/\s/g,"")},operatorId:OPS[order.opKey]?.id||3,amount:(order.price/655).toFixed(2),useLocalAmount:false,customIdentifier:"MCB-"+Date.now()})});
      const trd=await tr.json();
      if(trd.status==="SUCCESSFUL"||trd.transactionId)finalize("MCB-"+String(trd.transactionId||Date.now()).toUpperCase(),"done");
      else throw new Error(trd.message||"Echec");
    }catch{finalize(ordId,"pend");toast("Recharge en attente de traitement","warn");}
  };

  const finalize=(id,status)=>{
    onSuccess(id,status);setTxId(id);setStep("done");
    if(cfg.waNum)STORE.addNotif({msg:"MaCabine - PAYE\n"+order?.label+"\n"+order?.op+"\n"+fmt(order?.price||0)+" FCFA\nRef: "+id,waNum:cfg.waNum,time:new Date().toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"})});
  };

  return(
    <Modal open={open} title={step==="done"?"Commande envoyée ! 🎉":"Comment payer"} onClose={close} noClose={step==="waiting"||step==="sending"}>

      {step==="form"&&<div>
        {/* Récap commande */}
        <div style={{background:C.bg2,border:`1px solid ${C.bd}`,borderRadius:12,padding:"14px 16px",marginBottom:16}}>
          <div style={{fontSize:".6rem",fontWeight:700,color:C.mu2,letterSpacing:1,textTransform:"uppercase",marginBottom:8}}>Votre commande</div>
          {(()=>{
            const base=order?.price||0;
            const frais=Math.round(base*0.005);
            const total=order?.totalPrice||base+frais;
            return [
              ["Opérateur",order?.op],
              ["Forfait",order?.label],
              ["Prix officiel",fmt(base)+" FCFA"],
              ["Frais de service (0,5%)","+ "+fmt(frais)+" FCFA"],
              ["Total à payer",fmt(total)+" FCFA"],
            ].map(([l,v],i,a)=>(
              <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",
                borderBottom:i<a.length-1?`1px solid ${C.bd}`:"none",fontSize:".82rem",
                fontWeight:l==="Total à payer"?800:400}}>
                <span style={{color:l==="Total à payer"?C.tx:C.mu}}>{l}</span>
                <strong style={{color:l==="Total à payer"?C.accentL:l==="Frais de service (0,5%)"?C.ye:C.tx}}>{v}</strong>
              </div>
            ));
          })()}
        </div>

        {/* Instructions paiement manuel */}
        <div style={{background:`${C.gr}08`,border:`1px solid ${C.gr}25`,borderRadius:12,padding:"14px 16px",marginBottom:16}}>
          <div style={{fontWeight:700,color:C.gr,marginBottom:10,fontSize:".88rem"}}>
            📱 Comment payer en 3 étapes
          </div>
          {[
            ["1","Envoyez "+fmt((order?.totalPrice||Math.round((order?.price||0)*1.005)))+" FCFA","Sur Wave ou Orange Money au numéro ci-dessous"],
            ["2","Cliquez le bouton WhatsApp","Envoyez-nous votre reçu de paiement"],
            ["3","Recharge envoyée","Vous recevez votre forfait en moins de 5 minutes"],
          ].map(([n,t,d])=>(
            <div key={n} style={{display:"flex",gap:10,marginBottom:8,alignItems:"flex-start"}}>
              <div style={{width:22,height:22,borderRadius:"50%",background:`${C.gr}20`,color:C.gr,
                fontSize:".7rem",fontWeight:800,display:"flex",alignItems:"center",
                justifyContent:"center",flexShrink:0,marginTop:1}}>{n}</div>
              <div>
                <div style={{fontSize:".8rem",fontWeight:700,color:C.tx}}>{t}</div>
                <div style={{fontSize:".72rem",color:C.mu}}>{d}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Numéros de paiement */}
        <div style={{background:C.card2,border:`1px solid ${C.bd}`,borderRadius:12,padding:"14px 16px",marginBottom:16}}>
          <div style={{fontSize:".6rem",fontWeight:700,color:C.mu2,letterSpacing:1,textTransform:"uppercase",marginBottom:10}}>
            Numéros de paiement MaCabine
          </div>
          {[
            {ic:"🌊",l:"Wave CI",n:cfg.waNum||"Configurez dans Admin → Notifications"},
            {ic:"🟠",l:"Orange Money",n:cfg.waNum||"Configurez dans Admin → Notifications"},
          ].map(({ic,l,n})=>(
            <div key={l} style={{display:"flex",alignItems:"center",justifyContent:"space-between",
              padding:"7px 0",borderBottom:`1px solid ${C.bd}`}}>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <span style={{fontSize:"1.1rem"}}>{ic}</span>
                <span style={{fontSize:".8rem",color:C.mu}}>{l}</span>
              </div>
              <div style={{fontFamily:"monospace",fontWeight:700,color:C.tx,fontSize:".85rem"}}>
                {cfg.waNum||"—"}
              </div>
            </div>
          ))}
        </div>

        {/* Bouton WhatsApp principal */}
        <a href={"https://wa.me/"+(cfg.waNum||"").replace(/\s/g,"")+"?text="+encodeURIComponent(
          "Bonjour MaCabine 👋\n\n"+
          "Je viens d'effectuer un paiement de "+fmt(order?.totalPrice||Math.round((order?.price||0)*1.005))+" FCFA\n\n"+
          "📋 *Détails de ma commande :*\n"+
          "• Opérateur : "+order?.op+"\n"+
          "• Forfait : "+order?.label+"\n"+
          "• Montant : "+fmt(order?.price||0)+" FCFA\n\n"+
          "Ci-joint mon reçu de paiement 📸"
        )}
          target="_blank" rel="noreferrer"
          onClick={()=>{
            const id="MCB-"+Math.random().toString(36).slice(2,7).toUpperCase();
            onAddOrder({
              id,op:order?.op,opKey:order?.opKey,
              label:order?.label,price:order?.price,
              phone:order?.phone||"",method:"Manuel (WhatsApp)",
              status:"pend",
              time:new Date().toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}),
              date:new Date().toLocaleDateString("fr-FR"),
            });
            setTxId(id);
            setStep("done");
          }}
          style={{display:"flex",alignItems:"center",justifyContent:"center",gap:10,
            width:"100%",padding:"14px",background:"#25D366",border:"none",
            borderRadius:12,color:"#fff",fontWeight:800,fontSize:".95rem",
            textDecoration:"none",boxShadow:"0 4px 20px rgba(37,211,102,.5)",
            marginBottom:10}}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          Envoyer mon reçu sur WhatsApp
        </a>
        <button onClick={close} style={{width:"100%",padding:11,background:"transparent",
          border:`1px solid ${C.bd}`,borderRadius:10,color:C.mu,cursor:"pointer",
          fontFamily:"inherit",fontWeight:600,fontSize:".83rem"}}>Annuler</button>
      </div>}

      {step==="waiting"&&<div style={{textAlign:"center",padding:"8px 0"}}>
        <div style={{fontSize:"2.8rem",marginBottom:14}}>📱</div>
        <div style={{fontWeight:800,fontSize:"1rem",marginBottom:10,color:C.tx}}>Demande envoyée !</div>
        <div style={{fontSize:".83rem",color:C.mu,lineHeight:1.75,marginBottom:20}}>{msg}</div>
        <div style={{background:C.card2,border:`1px solid ${C.bd}`,borderRadius:12,padding:16,textAlign:"left",marginBottom:14}}>
          {[
            "Une page de paiement CinetPay s'est ouverte dans un nouvel onglet",
            "Choisissez "+selM.l+" et entrez votre numéro",
            "Confirmez avec votre code PIN",
            "Revenez sur cette page après confirmation",
          ].map((t,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
              <div style={{width:22,height:22,borderRadius:"50%",background:`${C.accent}20`,color:C.accentL,fontSize:".62rem",fontWeight:800,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{i+1}</div>
              <span style={{fontSize:".77rem",color:C.mu}}>{t}</span>
            </div>
          ))}
        </div>
        <div style={{width:38,height:38,border:`3px solid ${C.accent}20`,borderTopColor:C.accentL,borderRadius:"50%",animation:"sp .9s linear infinite",margin:"0 auto 10px"}}/>
        <div style={{fontSize:".72rem",color:C.mu2}}>Vérification en cours — max 90 secondes</div>
      </div>}

      {step==="sending"&&<div style={{textAlign:"center",padding:"8px 0"}}>
        <div style={{fontSize:"2.8rem",marginBottom:14}}>⚡</div>
        <div style={{fontWeight:800,fontSize:"1rem",color:C.gr,marginBottom:10}}>Paiement reçu !</div>
        <div style={{fontSize:".83rem",color:C.mu,marginBottom:20}}>{msg}</div>
        <div style={{width:38,height:38,border:`3px solid ${C.gr}20`,borderTopColor:C.gr,borderRadius:"50%",animation:"sp .9s linear infinite",margin:"0 auto"}}/>
      </div>}

      {step==="done"&&<div style={{textAlign:"center"}}>
        <div style={{fontSize:"3.2rem",marginBottom:12,animation:"pop .4s ease"}}>✅</div>
        <div style={{fontWeight:800,color:C.gr,fontSize:"1.05rem",marginBottom:12}}>Transaction réussie !</div>
        <div style={{background:C.bg2,border:`1px solid ${C.bd}`,borderRadius:12,padding:"14px 16px",marginBottom:14,textAlign:"left"}}>
          {[["Opérateur",order?.op],["Forfait",order?.label],["Montant",fmt(order?.price||0)+" FCFA"],["Moyen de paiement",selM.l],["Référence",txId]].map(([l,v])=>(
            <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:`1px solid ${C.bd}`,fontSize:".8rem"}}>
              <span style={{color:C.mu}}>{l}</span><strong style={{color:C.tx,fontFamily:l==="Référence"?"monospace":"inherit",fontSize:l==="Référence"?".72rem":"inherit"}}>{v}</strong>
            </div>
          ))}
        </div>
        <div style={{background:C.bg2,border:`1px solid ${C.bd}`,borderRadius:10,
          padding:"12px 14px",marginBottom:16,fontSize:".78rem",color:C.mu,lineHeight:1.75}}>
          Votre commande a été envoyée. Nous allons traiter votre recharge dès réception de votre paiement WhatsApp.
          Délai : <strong style={{color:C.tx}}>moins de 5 minutes</strong> après confirmation.
        </div>
        <Btn style={{width:"100%"}} onClick={close}>Fermer</Btn>
      </div>}

      {step==="err"&&<div style={{textAlign:"center"}}>
        <div style={{fontSize:"2.5rem",marginBottom:12}}>❌</div>
        <div style={{fontWeight:800,color:C.re,marginBottom:8}}>Paiement échoué</div>
        <div style={{fontSize:".8rem",color:C.mu,marginBottom:16}}>{msg}</div>
        <Btn style={{width:"100%"}} onClick={()=>setStep("form")}>Réessayer</Btn>
      </div>}
    </Modal>
  );
}

// ── HISTORIQUE CLIENT ─────────────────────────────────────────────
function Historique({orders}){
  if(!orders.length)return(
    <div style={{textAlign:"center",padding:"60px 20px"}}>
      <div style={{fontSize:"3rem",marginBottom:14}}>🛍️</div>
      <div style={{fontWeight:700,marginBottom:8,color:C.mu,fontSize:"1rem"}}>Aucun achat pour le moment</div>
      <div style={{fontSize:".82rem",color:C.mu2,lineHeight:1.7}}>
        Vos recharges et forfaits achetés<br/>apparaîtront ici automatiquement.
      </div>
    </div>
  );

  // Grouper par date
  const grouped=orders.reduce((acc,o)=>{
    const d=o.date||"Aujourd'hui";
    if(!acc[d])acc[d]=[];
    acc[d].push(o);
    return acc;
  },{});

  return(
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      {Object.entries(grouped).map(([date,txs])=>(
        <div key={date}>
          <div style={{fontSize:".65rem",fontWeight:700,color:C.mu2,letterSpacing:2,textTransform:"uppercase",marginBottom:10,paddingLeft:4}}>
            {date}
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {txs.map(o=>(
              <div key={o.id} style={{background:C.card,border:`1px solid ${o.status==="done"?C.bd:`${C.ye}22`}`,borderRadius:14,padding:"14px 16px",animation:"fadeUp .3s ease",position:"relative",overflow:"hidden"}}>
                {/* Barre latérale colorée */}
                <div style={{position:"absolute",left:0,top:0,bottom:0,width:3,background:o.status==="done"?C.gr:C.ye,borderRadius:"14px 0 0 14px"}}/>
                <div style={{paddingLeft:10}}>
                  <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:8}}>
                    <div style={{display:"flex",alignItems:"center",gap:10}}>
                      {o.opKey&&<OpLogo opKey={o.opKey} size={24}/>}
                      <div>
                        <div style={{fontWeight:700,color:C.tx,marginBottom:2,fontSize:".88rem"}}>{o.label}</div>
                        <div style={{fontSize:".73rem",color:C.mu}}>
                          {o.op}
                          {o.phone&&<span style={{color:C.mu2}}> · {o.phone}</span>}
                        </div>
                      </div>
                    </div>
                    <div style={{textAlign:"right",flexShrink:0,marginLeft:12}}>
                      <div style={{fontWeight:800,color:C.accentL,fontSize:"1rem"}}>{fmt(o.price)} F</div>
                      <span style={{display:"inline-flex",alignItems:"center",gap:4,padding:"2px 9px",borderRadius:100,fontSize:".63rem",fontWeight:700,marginTop:4,
                        background:o.status==="done"?`${C.gr}15`:`${C.ye}15`,
                        color:o.status==="done"?C.gr:C.ye}}>
                        <span style={{width:4,height:4,borderRadius:"50%",background:"currentColor"}}/>
                        {o.status==="done"?"✓ Effectué":"En cours"}
                      </span>
                    </div>
                  </div>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:".7rem",color:C.mu2,paddingTop:8,borderTop:`1px solid ${C.bd}`}}>
                    <div style={{display:"flex",alignItems:"center",gap:10}}>
                      <span style={{fontFamily:"monospace",background:C.card2,padding:"2px 7px",borderRadius:5}}>{o.id}</span>
                      {o.method&&<span>via {o.method}</span>}
                    </div>
                    <span>{o.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── ADMIN ─────────────────────────────────────────────────────────
function Admin({orders,cfg,onSave,toast,onMarkDone}){
  const [tab,setTab]=useState("orders");
  const [filter,setFilter]=useState("all");
  const [form,setForm]=useState({...cfg});
  const [pdSt,setPdSt]=useState(null);
  const [rlSt,setRlSt]=useState(null);
  const [busy,setBusy]=useState(false);
  useEffect(()=>{setForm({...cfg});},[cfg]);
  const done=orders.filter(o=>o.status==="done");
  const pend=orders.filter(o=>o.status==="pend");
  const rev=done.reduce((s,o)=>s+(o.price||0),0);
  const net=Math.max(0,rev*((parseFloat(form.remise)||5)/100)-rev*0.03);
  const filtered=filter==="all"?orders:orders.filter(o=>o.status===filter);
  const up=k=>e=>setForm(p=>({...p,[k]:e.target.value}));
  const save=()=>onSave({...cfg,...form});
  const testPD=testCP;
  const testRL=async()=>{if(!form.rlClientId||!form.rlClientSecret){toast("Entrez vos identifiants Reloadly","err");return;}setBusy(true);setRlSt("test");try{const r=await fetch("https://auth.reloadly.com/oauth/token",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({client_id:form.rlClientId,client_secret:form.rlClientSecret,grant_type:"client_credentials",audience:form.rlSandbox?"https://topups-sandbox.reloadly.com":"https://topups.reloadly.com"})});const d=await r.json();if(d.access_token){setRlSt("ok");toast("Envoi automatique opérationnel ✓","ok");}else throw new Error(d.error_description||"Erreur");}catch(e){setRlSt("err");toast("Connexion impossible : "+e.message,"err");}setBusy(false);};

  const testCP=async()=>{
    if(!form.cpApiKey||!form.cpSiteId){toast("Entrez votre API Key et Site ID","err");return;}
    setBusy(true);setPdSt("test");
    try{
      const base=form.cpEnv==="live"?"https://api-checkout.cinetpay.com":"https://api-checkout.cinetpay.com";
      const r=await fetch(base+"/v2/payment",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          apikey:form.cpApiKey,
          site_id:form.cpSiteId,
          transaction_id:"TEST-"+Date.now(),
          amount:100,
          currency:"XOF",
          description:"Test MaCabine",
          return_url:"https://mkb-lemon.vercel.app",
          notify_url:"https://mkb-lemon.vercel.app",
        })
      });
      const d=await r.json();
      if(d.code==="201"||d.data?.payment_url){
        setPdSt("ok");toast("CinetPay connecté ✓","ok");
      } else {
        throw new Error(d.message||d.description||"Clés invalides");
      }
    }catch(e){
      setPdSt("err");
      toast("Erreur : "+e.message,"err");
    }
    setBusy(false);
  };
  const Dot=({st})=><span style={{width:8,height:8,borderRadius:"50%",display:"inline-block",flexShrink:0,background:st==="ok"?C.gr:st==="err"?C.re:st==="test"?C.ye:C.mu2}}/>;
  const Card=({children,style})=><div style={{background:C.card,border:`1px solid ${C.bd}`,borderRadius:16,padding:24,...style}}>{children}</div>;
  const TABS=[["orders","📋 Commandes"],["paiement","💳 Paiement"],["recharge","⚡ Envoi auto"],["notif","🔔 Notifications"],["stock","💰 Stock"]];
  const [notifsList,setNotifsList]=useState(()=>STORE.getNotifs());
  // Rafraîchir les notifs
  useEffect(()=>{
    const t=setInterval(()=>setNotifsList([...STORE.getNotifs()]),2000);
    return()=>clearInterval(t);
  },[]);
  return(
    <div style={{maxWidth:1100,margin:"0 auto",padding:"88px 5vw 60px"}}>
      <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:24,flexWrap:"wrap",gap:12}}>
        <div><div style={{fontSize:".6rem",fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:C.accentL,marginBottom:5}}>Tableau de bord</div><div style={{fontSize:"1.65rem",fontWeight:800,color:C.tx}}>MaCabine Admin</div></div>
        <div style={{background:C.card,border:`1px solid ${C.bd}`,borderRadius:10,padding:"10px 16px",fontSize:".75rem",lineHeight:1.9,color:C.tx}}>Paiement : <strong style={{color:cfg.cpApiKey?C.gr:C.mu2}}>{cfg.cpApiKey?"CinetPay ✓":"Non configuré"}</strong>{"  "}Envoi auto : <strong style={{color:cfg.rlClientId?C.gr:C.mu2}}>{cfg.rlClientId?"Configuré":"Non configuré"}</strong></div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:10,marginBottom:22}}>
        {[["Transactions",done.length,C.accentL],["Revenus",fmt(rev)+" F",C.gr],["Bénéfice estimé",fmt(net)+" F",C.gold],["En attente",pend.length,C.re]].map(([l,v,c])=>(
          <div key={l} style={{background:C.card,border:`1px solid ${C.bd}`,borderRadius:13,padding:18}}><div style={{fontSize:".6rem",fontWeight:700,letterSpacing:"1.5px",textTransform:"uppercase",color:C.mu2,marginBottom:7}}>{l}</div><div style={{fontSize:"1.6rem",fontWeight:800,color:c}}>{v}</div></div>
        ))}
      </div>
      <div style={{display:"flex",gap:6,marginBottom:20,flexWrap:"wrap"}}>
        {TABS.map(([k,l])=>(
          <button key={k} onClick={()=>setTab(k)} style={{padding:"8px 18px",borderRadius:100,background:tab===k?`${C.accent}18`:C.card,border:`1.5px solid ${tab===k?C.accentL+"55":C.bd}`,color:tab===k?C.accentL:C.mu,fontSize:".75rem",fontWeight:700,cursor:"pointer",fontFamily:"inherit",transition:"all .2s"}}>{l}</button>
        ))}
      </div>
      {tab==="orders"&&(
        <Card style={{padding:0,borderRadius:18,overflow:"hidden"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 18px",borderBottom:`1px solid ${C.bd}`,flexWrap:"wrap",gap:8}}>
            <span style={{fontWeight:700,color:C.tx}}>Toutes les transactions</span>
            <div style={{display:"flex",gap:5}}>{[["all","Toutes"],["pend","En attente"],["done","Terminées"]].map(([k,l])=>(
              <button key={k} onClick={()=>setFilter(k)} style={{padding:"4px 12px",borderRadius:100,background:filter===k?`${C.accent}18`:C.card2,border:`1px solid ${filter===k?C.accentL+"44":C.bd}`,color:filter===k?C.accentL:C.mu,fontSize:".67rem",fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>{l}</button>
            ))}</div>
          </div>
          <div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",fontSize:".79rem"}}>
            <thead><tr>{["Référence","Forfait","Opérateur","Numéro","Montant","Statut","Mode","Heure","Action"].map(h=>(
              <th key={h} style={{textAlign:"left",padding:"8px 14px",fontSize:".6rem",fontWeight:800,letterSpacing:2,textTransform:"uppercase",color:C.mu2,background:C.bg2,borderBottom:`1px solid ${C.bd}`}}>{h}</th>
            ))}</tr></thead>
            <tbody>{filtered.length===0?<tr><td colSpan={9} style={{textAlign:"center",padding:28,color:C.mu2}}>Aucune transaction</td></tr>:filtered.map(o=>(
              <tr key={o.id} style={{borderBottom:`1px solid rgba(255,255,255,.03)`}}>
                <td style={{padding:"11px 14px",fontFamily:"monospace",fontSize:".68rem",color:C.mu2}}>{o.id}</td>
                <td style={{padding:"11px 14px"}}><strong style={{color:C.tx}}>{o.label}</strong></td>
                <td style={{padding:"11px 14px",color:C.tx}}>{o.op}</td>
                <td style={{padding:"11px 14px",fontFamily:"monospace",color:C.mu}}>{o.phone||"—"}</td>
                <td style={{padding:"11px 14px",fontWeight:700,color:C.tx}}>{fmt(o.price||0)} F</td>
                <td style={{padding:"11px 14px"}}><span style={{display:"inline-flex",alignItems:"center",gap:4,padding:"3px 9px",borderRadius:100,fontSize:".65rem",fontWeight:700,background:o.status==="done"?`${C.gr}15`:`${C.ye}15`,color:o.status==="done"?C.gr:C.ye}}><span style={{width:4,height:4,borderRadius:"50%",background:"currentColor"}}/>{o.status==="done"?"Terminée":"En attente"}</span></td>
                <td style={{padding:"11px 14px",fontSize:".7rem",color:C.mu}}>{o.method||"—"}</td>
                <td style={{padding:"11px 14px",color:C.mu2}}>{o.time}</td>
                <td style={{padding:"11px 14px"}}>{o.status==="pend"&&<button onClick={()=>onMarkDone(o.id)} style={{background:`${C.accentL}15`,border:`1px solid ${C.accentL}30`,color:C.accentL,padding:"3px 11px",borderRadius:100,fontSize:".65rem",fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>Traité</button>}</td>
              </tr>
            ))}</tbody>
          </table></div>
        </Card>
      )}
      {tab==="paiement"&&<Card>
        <div style={{fontWeight:800,marginBottom:8,fontSize:"1rem",color:C.tx}}>Paiement en ligne — CinetPay</div>
        <div style={{fontSize:".76rem",color:C.mu,lineHeight:1.75,marginBottom:16}}>
          Acceptez Wave CI, Orange Money, MTN MoMo et Moov Flooz via CinetPay.
          Créez votre compte gratuit sur <strong style={{color:C.accentL}}>cinetpay.com</strong> → Dashboard → API → copiez votre API Key et Site ID.
        </div>
        <div style={{display:"flex",alignItems:"center",gap:10,padding:"10px 14px",background:C.bg2,border:`1px solid ${pdSt==="ok"?C.gr+"33":pdSt==="err"?C.re+"33":C.bd}`,borderRadius:10,marginBottom:18,fontSize:".8rem",color:C.tx}}>
          <Dot st={pdSt}/>
          {pdSt==="ok"?"CinetPay actif ✓":pdSt==="err"?"Connexion échouée — vérifiez vos clés":form.cpApiKey?"Clés saisies — cliquez Tester":"Non configuré — Entrez votre API Key et Site ID"}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          <Inp label="API Key" type="text" placeholder="Votre API Key CinetPay" value={form.cpApiKey||""} onChange={up("cpApiKey")}/>
          <Inp label="Site ID" type="text" placeholder="Votre Site ID CinetPay" value={form.cpSiteId||""} onChange={up("cpSiteId")}/>
        </div>
        <Sel label="Mode" value={form.cpEnv||"test"} onChange={up("cpEnv")}>
          <option value="test">Test (aucun argent réel)</option>
          <option value="live">Production</option>
        </Sel>
        <div style={{display:"flex",gap:10}}>
          <Btn onClick={save}>Sauvegarder</Btn>
          <Btn disabled={busy} onClick={testCP} color={busy?"#333":`linear-gradient(135deg,${C.gr},#059669)`} style={{opacity:busy?.6:1}}>
            {busy?"Test…":"Tester la connexion"}
          </Btn>
        </div>
      </Card>}
      {tab==="recharge"&&<Card>
        <div style={{fontWeight:800,marginBottom:8,fontSize:"1rem",color:C.tx}}>Envoi automatique des recharges</div>
        <div style={{fontSize:".76rem",color:C.mu,lineHeight:1.75,marginBottom:16}}>Envoi automatique dès qu'un client paie. Créez votre compte sur <strong style={{color:C.accentL}}>reloadly.com/registration</strong>.</div>
        <div style={{display:"flex",alignItems:"center",gap:10,padding:"10px 14px",background:C.bg2,border:`1px solid ${rlSt==="ok"?C.gr+"33":rlSt==="err"?C.re+"33":C.bd}`,borderRadius:10,marginBottom:18,fontSize:".8rem",color:C.tx}}><Dot st={rlSt}/>{rlSt==="ok"?"Envoi automatique actif":rlSt==="err"?"Connexion échouée":form.rlClientId?"Identifiants saisis — testez":"Non configuré"}</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}><Inp label="Client ID" type="text" placeholder="Votre Client ID" value={form.rlClientId||""} onChange={up("rlClientId")}/><Inp label="Client Secret" type="password" placeholder="Votre Client Secret" value={form.rlClientSecret||""} onChange={up("rlClientSecret")}/></div>
        <Sel label="Mode" value={form.rlSandbox?"sandbox":"live"} onChange={e=>setForm(p=>({...p,rlSandbox:e.target.value==="sandbox"}))}><option value="sandbox">Test (simulation)</option><option value="live">Production</option></Sel>
        <div style={{display:"flex",gap:10}}><Btn onClick={save}>Sauvegarder</Btn><Btn disabled={busy} onClick={testRL} color={busy?"#333":`linear-gradient(135deg,${C.gr},#059669)`} style={{opacity:busy?.6:1}}>{busy?"Test…":"Tester"}</Btn></div>
      </Card>}
      {tab==="notif"&&<Card>
        <div style={{fontWeight:800,marginBottom:8,color:C.tx}}>Notifications WhatsApp</div>
        <div style={{fontSize:".76rem",color:C.mu,lineHeight:1.75,marginBottom:16}}>
          Après chaque paiement, une notification est stockée ici. Cliquez pour l'envoyer sur votre WhatsApp.
        </div>
        <Inp label="Votre numéro WhatsApp (+225...)" type="tel" placeholder="+225 07 XX XX XX XX" value={form.waNum||""} onChange={up("waNum")}/>
        <div style={{background:`${C.accent}06`,border:`1px solid ${C.accent}18`,borderRadius:10,padding:"12px 14px",marginBottom:14,fontSize:".75rem",color:C.mu,lineHeight:1.7}}>
          Après chaque paiement, la notification apparaît dans la liste ci-dessous. Cliquez <strong style={{color:C.tx}}>Envoyer</strong> pour l'envoyer sur votre WhatsApp.
        </div>
        <Btn onClick={save} style={{marginBottom:20}}>Sauvegarder</Btn>

        {/* Notifications en attente */}
        <div style={{fontWeight:700,color:C.tx,marginBottom:12,fontSize:".9rem"}}>
          Notifications en attente
          {notifsList.length>0&&<span style={{marginLeft:8,background:C.re,color:"#fff",fontSize:".62rem",fontWeight:800,padding:"2px 8px",borderRadius:100}}>{notifsList.length}</span>}
        </div>
        {notifsList.length===0?(
          <div style={{background:C.bg2,borderRadius:10,padding:"16px",textAlign:"center",fontSize:".78rem",color:C.mu2}}>
            Aucune notification — elles apparaissent ici après chaque paiement
          </div>
        ):(
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {notifsList.map((n,i)=>(
              <div key={i} style={{background:C.card2,border:`1px solid ${C.bd}`,borderRadius:12,padding:"13px 14px",
                display:"flex",alignItems:"center",justifyContent:"space-between",gap:12}}>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:".75rem",color:C.tx,fontFamily:"monospace",
                    whiteSpace:"pre-line",lineHeight:1.5}}>{n.msg}</div>
                  <div style={{fontSize:".67rem",color:C.mu2,marginTop:4}}>{n.time}</div>
                </div>
                <a href={"https://wa.me/"+n.waNum.replace(/\s/g,"")+"?text="+encodeURIComponent(n.msg)}
                  target="_blank" rel="noreferrer"
                  style={{display:"flex",alignItems:"center",gap:6,padding:"8px 14px",
                    background:"#25D366",borderRadius:100,color:"#fff",
                    fontWeight:700,fontSize:".73rem",textDecoration:"none",flexShrink:0,
                    boxShadow:"0 4px 14px rgba(37,211,102,.4)"}}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Envoyer
                </a>
              </div>
            ))}
            <button onClick={()=>{STORE.clearNotifs();setNotifsList([]);toast("Notifications vidées","ok");}}
              style={{padding:"7px 14px",background:"transparent",border:`1px solid ${C.re}40`,
                borderRadius:100,color:C.re,fontSize:".72rem",fontWeight:600,
                cursor:"pointer",fontFamily:"inherit",marginTop:4}}>
              Tout effacer
            </button>
          </div>
        )}
      </Card>}
      {tab==="stock"&&<Card>
        <div style={{fontWeight:800,marginBottom:18,color:C.tx}}>Stock & Marges</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:20}}><Inp label="Solde ($)" type="number" placeholder="Ex: 100" value={form.rlBalance||""} onChange={up("rlBalance")}/><Inp label="Remise (%)" type="number" placeholder="Ex: 5" value={form.remise||""} onChange={up("remise")}/></div>
        <div style={{background:C.bg2,border:`1px solid ${C.bd}`,borderRadius:12,padding:16,marginBottom:16}}>
          <div style={{fontWeight:700,color:C.accentL,marginBottom:12,fontSize:".85rem"}}>Bénéfices avec {form.remise||5}% de remise</div>
          {[["Recharge 500 F",500],["Orange 10 Go",5000],["MTN 25 Go",10000],["Moov 50 Go",8000]].map(([n,p])=>{
            const m=Math.round(p*((parseFloat(form.remise)||5)/100)-p*0.03);
            return <div key={n} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:`1px solid ${C.bd}`,fontSize:".77rem"}}><span style={{color:C.mu}}>{n}</span><strong style={{color:C.gr}}>+{fmt(m)} F</strong></div>;
          })}
        </div>
        <Btn onClick={save}>Sauvegarder</Btn>
      </Card>}
    </div>
  );
}

// ── WHATSAPP FLOTTANT ─────────────────────────────────────────────
function WAButton({waNum}){
  const [hov,setHov]=useState(false);
  if(!waNum||waNum.trim()==="")return null; // Masqué si pas configuré
  const num=waNum.replace(/\s/g,"");
  return(
    <a href={`https://wa.me/${num}?text=${encodeURIComponent("Bonjour MaCabine, j'ai une question.")}`}
      target="_blank" rel="noreferrer"
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{position:"fixed",bottom:24,right:24,zIndex:400,display:"flex",alignItems:"center",gap:10,
        background:"#25D366",borderRadius:100,boxShadow:`0 8px 30px rgba(37,211,102,.5)`,
        padding:hov?"12px 20px":"14px",transition:"all .3s",textDecoration:"none"}}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
      {hov&&<span style={{color:"white",fontWeight:700,fontSize:".82rem",whiteSpace:"nowrap"}}>Support WhatsApp</span>}
    </a>
  );
}

// ── COMPOSANT PARRAINAGE ─────────────────────────────────────────
function ParrainContent({userPhone,setUserPhone}){
  const [ph,setPh]=useState(userPhone||"");
  const [code,setCode]=useState(()=>userPhone?PARRAIN.createCode(userPhone.replace(/\s/g,"")):"");
  const [copied,setCopied]=useState(false);
  const credit=code?PARRAIN.getCredit(userPhone.replace(/\s/g,"") ):0;
  const filleuls=code?PARRAIN.getFilleuls(userPhone.replace(/\s/g,"") ):[];

  const genCode=()=>{
    const clean=ph.replace(/\s/g,"");
    if(clean.length<10)return;
    setUserPhone(ph);
    LS.set("mcb_phone",ph);
    const c=PARRAIN.createCode(clean);
    setCode(c);
  };

  const shareLink=()=>{
    const msg="🎁 Je t'invite sur MaCabine !\n\nRechargez Orange CI, MTN CI et Moov Africa facilement.\nUtilise mon code *"+code+"* lors de ta première recharge !\n\n👉 "+window.location.origin;
    if(navigator.share){navigator.share({title:"MaCabine",text:msg});}
    else{navigator.clipboard?.writeText(msg);setCopied(true);setTimeout(()=>setCopied(false),2500);}
  };

  return(
    <div>
      {/* Comment ça marche */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:18}}>
        {[
          {ic:"🔗",t:"Partagez votre code",d:"Sur WhatsApp, Facebook..."},
          {ic:"👤",t:"Votre ami l'utilise",d:"Lors de sa 1ère recharge"},
          {ic:"💳",t:"Il achète ≥ 1 000 F",d:"Premier achat validé"},
          {ic:"🎁",t:"Vous gagnez 100 F",d:"Crédit sur votre compte"},
        ].map(({ic,t,d})=>(
          <div key={t} style={{background:C.card2,borderRadius:10,padding:"10px 12px",
            display:"flex",gap:8,alignItems:"flex-start"}}>
            <span style={{fontSize:"1.1rem",flexShrink:0}}>{ic}</span>
            <div>
              <div style={{fontSize:".72rem",fontWeight:700,color:C.tx}}>{t}</div>
              <div style={{fontSize:".65rem",color:C.mu2}}>{d}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Règles */}
      <div style={{background:`${C.gold}08`,border:`1px solid ${C.gold}20`,
        borderRadius:10,padding:"10px 14px",marginBottom:16,fontSize:".72rem",
        color:C.mu,lineHeight:1.7}}>
        ✓ <strong style={{color:C.tx}}>100 F</strong> par filleul direct (achat ≥ 1 000 F) ·
        ✓ <strong style={{color:C.tx}}>50 F</strong> par filleul indirect ·
        ✓ Crédit valable <strong style={{color:C.tx}}>30 jours</strong> ·
        ✓ Utilisable sur tout achat ≥ 500 F
      </div>

      {/* Obtenir son code */}
      {!code&&(
        <div style={{marginBottom:16}}>
          <label style={LBL}>Votre numéro pour obtenir votre code</label>
          <div style={{display:"flex",gap:8}}>
            <input style={{...INP,flex:1}} type="tel" placeholder="07 XX XX XX XX"
              maxLength={14} value={ph}
              onChange={e=>setPh(fmtP(e.target.value))}
              onFocus={e=>e.target.style.borderColor=C.accentL}
              onBlur={e=>e.target.style.borderColor=C.bd}/>
            <Btn onClick={genCode} style={{padding:"11px 16px",flexShrink:0}}>Obtenir</Btn>
          </div>
          {ph&&ph.replace(/\s/g,"").length<10&&ph.length>3&&(
            <div style={{fontSize:".7rem",color:C.mu2,marginTop:5}}>Entrez les 10 chiffres de votre numéro</div>
          )}
        </div>
      )}

      {/* Code + partage */}
      {code&&(
        <div style={{marginBottom:16}}>
          <label style={LBL}>Votre code de parrainage</label>
          <div style={{background:C.bg2,border:`2px solid ${C.gold}40`,borderRadius:12,
            padding:"14px 16px",display:"flex",alignItems:"center",
            justifyContent:"space-between",marginBottom:10}}>
            <div>
              <div style={{fontFamily:"monospace",fontSize:"1.4rem",
                fontWeight:800,color:C.gold,letterSpacing:3}}>{code}</div>
              <div style={{fontSize:".68rem",color:C.mu2,marginTop:3}}>Partagez ce code avec vos amis</div>
            </div>
            <button onClick={()=>{navigator.clipboard?.writeText(code);setCopied(true);setTimeout(()=>setCopied(false),2500);}}
              style={{padding:"6px 12px",background:`${C.gold}15`,border:`1px solid ${C.gold}30`,
                borderRadius:100,color:C.gold,fontSize:".7rem",fontWeight:700,
                cursor:"pointer",fontFamily:"inherit"}}>
              {copied?"✓ Copié":"Copier"}
            </button>
          </div>
          <button onClick={shareLink}
            style={{width:"100%",padding:"13px",background:"#25D366",border:"none",
              borderRadius:12,color:"#fff",fontWeight:700,fontSize:".88rem",
              cursor:"pointer",fontFamily:"inherit",
              display:"flex",alignItems:"center",justifyContent:"center",gap:8,
              boxShadow:"0 4px 20px rgba(37,211,102,.4)"}}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            {copied?"Message copié !":"Partager sur WhatsApp"}
          </button>
        </div>
      )}

      {/* Crédit disponible */}
      {credit>0&&(
        <div style={{background:`${C.gr}10`,border:`1px solid ${C.gr}25`,
          borderRadius:12,padding:"14px 16px",marginBottom:12,
          display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div>
            <div style={{fontSize:".7rem",color:C.mu2,textTransform:"uppercase",letterSpacing:1,marginBottom:4}}>Votre crédit disponible</div>
            <div style={{fontWeight:800,fontSize:"1.3rem",color:C.gr}}>{credit} F</div>
            <div style={{fontSize:".68rem",color:C.mu2}}>Appliqué automatiquement sur votre prochain achat ≥ 500 F</div>
          </div>
          <div style={{fontSize:"2rem"}}>💰</div>
        </div>
      )}

      {/* Liste filleuls */}
      {filleuls.length>0&&(
        <div>
          <div style={{fontWeight:700,color:C.tx,marginBottom:10,fontSize:".85rem"}}>
            Vos filleuls ({filleuls.length})
          </div>
          {filleuls.slice(0,5).map((f,i)=>(
            <div key={i} style={{display:"flex",justifyContent:"space-between",
              padding:"7px 0",borderBottom:`1px solid ${C.bd}`,fontSize:".77rem"}}>
              <span style={{color:C.mu,fontFamily:"monospace"}}>
                {f.filleul.slice(0,5)}•••{f.filleul.slice(-2)}
              </span>
              <span style={{color:C.gr,fontWeight:700}}>+100 F gagné</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── APP PRINCIPALE ────────────────────────────────────────────────
export default function App(){
  const [page,setPage]=useState("home");
  const [payOpen,setPayOpen]=useState(false);
  const [histOpen,setHistOpen]=useState(false);
  const [parrainOpen,setParrainOpen]=useState(false);
  const [adminModal,setAdminModal]=useState(false);
  const [userPhone,setUserPhone]=useState(()=>LS.get("mcb_phone",""));
  const [adminPwd,setAdminPwd]=useState("");
  const [adminErr,setAdminErr]=useState(false);
  const ADMIN_PWD = "Macabine2026!"; // ← Change ce mot de passe
  const [order,setOrder]=useState(null);
  // Synchroniser avec le STORE global
  const [orders,setOrders]=useState([]);
  useEffect(()=>{
    // Abonnement au store global
    const unsub=STORE.subscribe(setOrders);
    setOrders([...STORE.orders]);
    return unsub;
  },[]);
  const [selOp,setSelOp]=useState("or");
  const [selType,setSelType]=useState("jour");
  const [cfg,setCfg]=useState({pdMasterKey:"",pdPrivateKey:"",pdPublicKey:"",pdToken:"",pdEnv:"test",cpApiKey:"",cpSiteId:"",cpEnv:"test",rlClientId:"",rlClientSecret:"",rlSandbox:true,waNum:"",remise:5,...LS.get("mcb_cfg",{})});
  const {items:toasts,add:toast}=useToast();

  const saveCfg=useCallback(c=>{setCfg(c);LS.set("mcb_cfg",c);toast("Configuration sauvegardée","ok");},[toast]);
  const handleOrder=useCallback(ord=>{setOrder(ord);setPayOpen(true);},[]);
  const addOrder=useCallback(o=>{ STORE.add(o); },[]);
  const onSuccess=useCallback((txId,status)=>{ STORE.update(txId,{status,tx:txId}); },[]);
  const markDone=useCallback(id=>{ STORE.update(id,{status:"done"}); toast("Commande traitée ✓","ok"); },[toast]);

  const pendCount=orders.filter(o=>o.status==="pend").length;
  const TYPES=[["jour","Journaliers"],["hebdo","Hebdo"],["mens","Mensuels"],["appels","Appels"]];

  // Scroll reveal — hooks appelés directement (pas dans un map)
  const heroRef=useRef(null);
  const avRef=useRef(null);
  const catRef=useRef(null);
  const [heroVis,setHeroVis]=useState(false);
  const [avVis,setAvVis]=useState(false);
  const [catVis,setCatVis]=useState(false);
  useEffect(()=>{
    const observe=(ref,setVis)=>{
      const obs=new IntersectionObserver(([e])=>{if(e.isIntersecting)setVis(true);},{threshold:0.1});
      if(ref.current)obs.observe(ref.current);
      return obs;
    };
    const o1=observe(heroRef,setHeroVis);
    const o2=observe(avRef,setAvVis);
    const o3=observe(catRef,setCatVis);
    return()=>{o1.disconnect();o2.disconnect();o3.disconnect();};
  },[]);

  return(
    <div style={{minHeight:"100vh",background:C.bg,color:C.tx,fontFamily:"'DM Sans','Plus Jakarta Sans',sans-serif",overflowX:"hidden"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        body{background:#030810}
        body::before{content:'';position:fixed;inset:0;pointer-events:none;z-index:0;
          background:
            radial-gradient(ellipse 60% 60% at 10% 5%, rgba(37,99,235,.07) 0%,transparent 60%),
            radial-gradient(ellipse 50% 50% at 90% 95%, rgba(16,185,129,.04) 0%,transparent 55%)}
        select option{background:#0A1628!important;color:#F0F6FF!important}
        input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;border-radius:50%;background:#60A5FA;cursor:pointer}
        @keyframes pop{0%{transform:scale(.4) translateY(20px);opacity:0}70%{transform:scale(1.04)}100%{transform:scale(1);opacity:1}}
        @keyframes sp{to{transform:rotate(360deg)}}
        @keyframes shk{0%,100%{transform:translateX(0)}25%,75%{transform:translateX(-8px)}50%{transform:translateX(8px)}}
        @keyframes slideUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
        ::-webkit-scrollbar{width:3px}::-webkit-scrollbar-thumb{background:#2563EB;border-radius:2px}
        @media(max-width:900px){
          .hgrid{grid-template-columns:1fr!important}
          .hright{display:none!important}
          .footer-grid{grid-template-columns:1fr 1fr!important}
        }
        @media(max-width:600px){.fgrid{grid-template-columns:1fr 1fr!important}.stats-grid{grid-template-columns:1fr 1fr!important}}
      `}</style>

      {/* ── NAV ── */}
      <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:300,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 5vw",background:"rgba(3,8,16,.95)",backdropFilter:"blur(28px)",borderBottom:`1px solid ${C.bd}`}}>
        <div style={{display:"flex",alignItems:"center",gap:10,cursor:"pointer"}}
          onClick={()=>{
            if(page==="admin"){setPage("home");return;}
            // Triple-clic rapide sur le logo → ouvre l'accès admin
            const now=Date.now();
            if(!window._logoClicks) window._logoClicks=[];
            window._logoClicks.push(now);
            window._logoClicks=window._logoClicks.filter(t=>now-t<1500);
            if(window._logoClicks.length>=5){
              window._logoClicks=[];
              setAdminModal(true);
            } else {
              setPage("home");
            }
          }}>
          <div style={{width:34,height:34,background:`linear-gradient(135deg,${C.accent},${C.accentL})`,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1rem",boxShadow:`0 0 20px ${C.accent}50`}}>📶</div>
          <span style={{fontSize:"1.28rem",fontWeight:800,color:C.tx}}>Ma<span style={{color:C.accentL}}>Cabine</span></span>
        </div>
        <div style={{display:"flex",gap:6,alignItems:"center"}}>
          {page==="home"&&<>
            <button onClick={()=>document.getElementById("commande")?.scrollIntoView({behavior:"smooth"})} style={{padding:"6px 14px",borderRadius:100,background:"transparent",border:`1px solid ${C.bd2}`,color:C.mu,fontSize:".74rem",fontWeight:600,cursor:"pointer",fontFamily:"inherit",transition:"all .2s"}}>Recharger</button>
            <button onClick={()=>document.getElementById("forfaits")?.scrollIntoView({behavior:"smooth"})} style={{padding:"6px 14px",borderRadius:100,background:"transparent",border:`1px solid ${C.bd2}`,color:C.mu,fontSize:".74rem",fontWeight:600,cursor:"pointer",fontFamily:"inherit",transition:"all .2s"}}>Catalogue</button>
          </>}
          <button onClick={()=>setHistOpen(true)} style={{position:"relative",padding:"6px 14px",borderRadius:100,background:histOpen?`${C.accent}18`:"transparent",border:`1.5px solid ${histOpen?C.accentL:C.bd2}`,color:histOpen?C.accentL:C.mu,fontSize:".74rem",fontWeight:600,cursor:"pointer",fontFamily:"inherit",transition:"all .2s"}}>
            Mes achats
            {orders.length>0&&<span style={{position:"absolute",top:-6,right:-6,background:C.re,color:"#fff",fontSize:".55rem",fontWeight:800,minWidth:18,height:18,borderRadius:100,display:"flex",alignItems:"center",justifyContent:"center",padding:"0 4px"}}>{orders.length}</span>}
          </button>
          <button onClick={()=>setParrainOpen(true)} style={{position:"relative",padding:"6px 14px",borderRadius:100,background:parrainOpen?`${C.gold}18`:"transparent",border:`1.5px solid ${parrainOpen?C.gold:C.bd2}`,color:parrainOpen?C.gold:C.mu,fontSize:".74rem",fontWeight:600,cursor:"pointer",fontFamily:"inherit",transition:"all .2s"}}>
            🎁 Parrainer
            {userPhone&&PARRAIN.getCredit(userPhone)>0&&<span style={{position:"absolute",top:-6,right:-6,background:C.gold,color:"#111",fontSize:".55rem",fontWeight:800,minWidth:18,height:18,borderRadius:100,display:"flex",alignItems:"center",justifyContent:"center",padding:"0 4px"}}>+{PARRAIN.getCredit(userPhone)}F</span>}
          </button>
          {page==="admin"&&(
            <Btn style={{padding:"8px 16px",borderRadius:100,fontSize:".76rem"}}
              onClick={()=>setPage("home")}>
              ← Retour au site
            </Btn>
          )}
        </div>
      </nav>

      {/* ── HOME ── */}
      {page==="home"&&(
        <div style={{position:"relative",zIndex:1}}>

          {/* HERO */}
          <div ref={heroRef} style={{maxWidth:1280,margin:"0 auto",padding:"88px 5vw 40px"}}>

            {/* Bannière crédit parrainage si disponible */}
            {userPhone&&PARRAIN.getCredit(userPhone.replace(/\s/g,""))>0&&(
              <div style={{background:`linear-gradient(135deg,${C.gold}15,${C.gold}05)`,
                border:`1px solid ${C.gold}30`,borderRadius:14,padding:"12px 16px",
                marginBottom:20,display:"flex",alignItems:"center",gap:12}}>
                <div style={{fontSize:"1.4rem"}}>🎁</div>
                <div>
                  <div style={{fontWeight:700,color:C.gold,fontSize:".85rem"}}>
                    Vous avez {PARRAIN.getCredit(userPhone.replace(/\s/g,""))} F de crédit parrainage !
                  </div>
                  <div style={{fontSize:".7rem",color:C.mu2,marginTop:2}}>
                    Sera déduit automatiquement sur votre prochain achat ≥ 500 F
                  </div>
                </div>
              </div>
            )}

            <div id="commande"/>
            {/* Grille : texte à gauche — widget à droite (desktop) */}
            {/* Sur mobile : widget affiché seul en pleine largeur */}
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",
              alignItems:"start",gap:48}}
              className="hgrid">

              {/* Texte — caché sur mobile */}
              <div className="hright"
                style={{animation:heroVis?"slideUp .7s ease both":"none",opacity:heroVis?1:0}}>
                <h1 style={{fontSize:"clamp(2.2rem,4vw,3.8rem)",fontWeight:900,
                  lineHeight:1.05,letterSpacing:"-2px",marginBottom:18,color:C.tx}}>
                  Rechargez<br/>en toute<br/>
                  <span style={{color:C.accentL}}>confiance</span>
                </h1>
                <p style={{color:C.mu,fontSize:".9rem",lineHeight:1.85,marginBottom:24}}>
                  Forfaits officiels Orange CI, MTN CI et Moov Africa.<br/>
                  Prix opérateur garanti. Paiement sécurisé.
                </p>
                <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:20}}>
                  {Object.entries(OPS).map(([k,o])=>(
                    <div key={k} style={{display:"flex",alignItems:"center",gap:7,
                      background:C.card,border:`1px solid ${C.bd}`,
                      padding:"7px 13px",borderRadius:10,fontSize:".77rem",fontWeight:600,color:C.tx}}>
                      <OpLogo opKey={k} size={18}/>{o.label}
                    </div>
                  ))}
                </div>
                <div style={{display:"flex",gap:7,flexWrap:"wrap",alignItems:"center"}}>
                  <span style={{fontSize:".6rem",color:C.mu2,fontWeight:700,
                    textTransform:"uppercase",letterSpacing:1}}>Paiement :</span>
                  {[{k:"wave",l:"Wave"},{k:"om",l:"Orange Money"},
                    {k:"mtn",l:"MTN MoMo"},{k:"moov",l:"Moov Flooz"}].map(m=>(
                    <div key={m.k} style={{display:"flex",alignItems:"center",gap:6,
                      background:C.card2,border:`1px solid ${C.bd}`,
                      padding:"5px 11px",borderRadius:8,fontSize:".73rem",color:C.tx}}>
                      <div style={{width:16,height:16,borderRadius:4,overflow:"hidden",flexShrink:0}}
                        dangerouslySetInnerHTML={{__html:LOGOS[m.k]}}/>
                      {m.l}
                    </div>
                  ))}
                </div>
              </div>

              {/* Widget — affiché sur desktop à droite, sur mobile en pleine largeur */}
              <div style={{animation:heroVis?"slideUp .6s ease both":"none",opacity:heroVis?1:0}}>
                <Widget onOrder={handleOrder} toast={toast} cfg={cfg} userPhone={userPhone}/>
              </div>
            </div>
          </div>

          {/* STATS BAR */}
          <div style={{background:C.bg2,borderTop:`1px solid ${C.bd}`,borderBottom:`1px solid ${C.bd}`,padding:"24px 5vw"}}>
            <div className="stats-grid" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,maxWidth:900,margin:"0 auto"}}>
              {[["✓","Prix officiels","Mêmes tarifs qu'en agence"],["🔒","Paiement sécurisé","Wave, OM, MTN, Moov"],["⚡","Instantané","Recharge en moins de 30s"],["📞","3 opérateurs","Orange · MTN · Moov"]].map(([ic,t,d])=>(
                <div key={t} style={{textAlign:"center"}}>
                  <div style={{fontSize:"1.3rem",marginBottom:5}}>{ic}</div>
                  <div style={{fontWeight:700,color:C.tx,fontSize:".82rem",marginBottom:2}}>{t}</div>
                  <div style={{fontSize:".68rem",color:C.mu}}>{d}</div>
                </div>
              ))}
            </div>
          </div>


          {/* CATALOGUE FORFAITS */}
          <section ref={catRef} id="forfaits" style={{background:C.bg2,borderTop:`1px solid ${C.bd}`,padding:"52px 5vw"}}>
            <div style={{maxWidth:1100,margin:"0 auto"}}>

              {/* Titre */}
              <div style={{marginBottom:24}}>
                <div style={{fontSize:".6rem",fontWeight:700,letterSpacing:3,textTransform:"uppercase",color:C.accentL,marginBottom:6}}>Catalogue 2026</div>
                <h2 style={{fontSize:"clamp(1.4rem,2.5vw,1.9rem)",fontWeight:800,letterSpacing:"-.5px",color:C.tx,marginBottom:6}}>
                  Tous les forfaits disponibles
                </h2>
                <p style={{color:C.mu,fontSize:".8rem",lineHeight:1.7}}>
                  Cliquez sur un forfait pour l'acheter directement · Sources officielles orange.ci · mtn.ci · moov-africa.ci
                </p>
              </div>

              {/* Sélecteur opérateur */}
              <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:16}}>
                {Object.entries(OPS).map(([k,o])=>{
                  const total=Object.values(FORFAITS[k]).flat().length;
                  return(
                    <button key={k} onClick={()=>{setSelOp(k);setSelType("jour");}}
                      style={{display:"flex",alignItems:"center",gap:8,padding:"9px 16px",
                        borderRadius:100,background:selOp===k?o.bg:C.card,
                        border:`2px solid ${selOp===k?o.color:C.bd}`,
                        color:selOp===k?o.tx:C.mu,fontSize:".76rem",fontWeight:700,
                        cursor:"pointer",fontFamily:"inherit",transition:"all .2s"}}>
                      <OpLogo opKey={k} size={18}/>
                      <span>{o.label}</span>
                      <span style={{fontSize:".6rem",background:"rgba(255,255,255,.08)",
                        padding:"1px 7px",borderRadius:100,color:selOp===k?o.tx:C.mu2}}>
                        {total}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Sélecteur type */}
              <div style={{display:"flex",gap:6,marginBottom:20,flexWrap:"wrap"}}>
                {[["jour","☀️","Journaliers"],["hebdo","📅","Hebdomadaires"],["mens","🗓️","Mensuels"],["appels","📞","Appels"]].map(([k,ic,l])=>{
                  const cnt=(FORFAITS[selOp]?.[k]||[]).length;
                  const o=OPS[selOp];
                  return(
                    <button key={k} onClick={()=>setSelType(k)}
                      style={{display:"flex",alignItems:"center",gap:6,padding:"7px 14px",
                        borderRadius:100,background:selType===k?`${o.color}18`:C.card,
                        border:`2px solid ${selType===k?o.color:C.bd}`,
                        color:selType===k?o.tx:C.mu,
                        fontSize:".73rem",fontWeight:700,cursor:"pointer",
                        fontFamily:"inherit",transition:"all .18s"}}>
                      <span>{ic}</span>
                      <span>{l}</span>
                      <span style={{fontSize:".62rem",fontWeight:800,
                        background:selType===k?o.color+"25":"rgba(255,255,255,.06)",
                        color:selType===k?o.tx:C.mu2,
                        padding:"1px 7px",borderRadius:100}}>
                        {cnt}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Grille — triée par prix croissant */}
              {(()=>{
                const o=OPS[selOp];
                const isAppel=selType==="appels";
                const sorted=[...(FORFAITS[selOp]?.[selType]||[])].sort((a,b)=>a.price-b.price);
                if(sorted.length===0) return(
                  <div style={{textAlign:"center",padding:"40px",color:C.mu2,fontSize:".82rem"}}>
                    Aucun forfait pour cette catégorie
                  </div>
                );
                return(
                  <div style={{display:"grid",
                    gridTemplateColumns:"repeat(auto-fill,minmax(155px,1fr))",gap:10}}>
                    {sorted.map((f,i)=>(
                      <div key={i}
                        onClick={()=>handleOrder({
                          op:o.label,opKey:selOp,
                          type:isAppel?"appels":"internet",
                          label:`${f.data} / ${f.dur}`,
                          price:f.price,phone:""
                        })}
                        style={{background:C.card,border:`1px solid ${C.bd}`,
                          borderRadius:14,padding:"14px 13px",cursor:"pointer",
                          transition:"all .18s",position:"relative",overflow:"hidden"}}
                        onMouseEnter={e=>{
                          e.currentTarget.style.borderColor=o.color+"88";
                          e.currentTarget.style.transform="translateY(-3px)";
                          e.currentTarget.style.boxShadow=`0 10px 28px ${o.color}18`;
                          e.currentTarget.style.background=o.bg;
                        }}
                        onMouseLeave={e=>{
                          e.currentTarget.style.borderColor=C.bd;
                          e.currentTarget.style.transform="";
                          e.currentTarget.style.boxShadow="";
                          e.currentTarget.style.background=C.card;
                        }}>
                        {/* Barre couleur opérateur en haut */}
                        <div style={{position:"absolute",top:0,left:0,right:0,height:3,
                          background:o.color,borderRadius:"14px 14px 0 0"}}/>
                        {/* Volume/Nom */}
                        <div style={{fontSize:isAppel?".82rem":"1.3rem",fontWeight:800,
                          color:C.tx,lineHeight:1.15,marginBottom:3,marginTop:4,
                          letterSpacing:isAppel?"0":"-1px"}}>
                          {f.data}
                        </div>
                        {/* Durée */}
                        <div style={{fontSize:".65rem",color:C.mu,marginBottom:9,
                          display:"flex",alignItems:"center",gap:4}}>
                          <span style={{width:4,height:4,borderRadius:"50%",
                            background:o.color,flexShrink:0}}/>
                          {f.dur}
                        </div>
                        {/* Prix */}
                        <div style={{fontWeight:800,color:o.tx,fontSize:"1rem"}}>
                          {fmt(f.price)} <span style={{fontSize:".62rem",fontWeight:600,color:C.mu}}>FCFA</span>
                        </div>
                        {/* Bonus */}
                        {f.bonus&&(
                          <div style={{fontSize:".58rem",color:C.gr,fontWeight:700,
                            marginTop:5,display:"flex",alignItems:"center",gap:3}}>
                            <span>✓</span><span>{f.bonus}</span>
                          </div>
                        )}
                        {/* CTA */}
                        <div style={{marginTop:10,padding:"6px",borderRadius:8,
                          textAlign:"center",background:`${o.color}12`,
                          color:o.tx,fontSize:".68rem",fontWeight:700}}>
                          Acheter →
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>
          </section>

          {/* AVANTAGES */}
          <section ref={avRef} style={{padding:"68px 5vw"}}>
            <div style={{maxWidth:1050,margin:"0 auto"}}>
              <div style={{fontSize:".62rem",fontWeight:700,letterSpacing:3,textTransform:"uppercase",color:C.accentL,marginBottom:8}}>Pourquoi MaCabine</div>
              <h2 style={{fontSize:"clamp(1.5rem,3vw,2rem)",fontWeight:800,letterSpacing:"-.5px",marginBottom:32,color:C.tx}}>Simple. Rapide. Fiable.</h2>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:16}}>
                {[
                  {ic:"💰",t:"Prix officiel garanti",d:"Exactement le même prix qu'en agence Orange, MTN ou Moov. Zéro frais supplémentaire.",c:C.gold},
                  {ic:"⚡",t:"Instantané",d:"La recharge arrive en moins de 30 secondes après confirmation du paiement.",c:C.accentL},
                  {ic:"🔒",t:"Paiement sécurisé",d:"Wave CI, Orange Money, MTN MoMo et Moov Flooz. Votre argent est protégé.",c:C.gr},
                  {ic:"📋",t:"Suivi de vos achats",d:"Retrouvez l'historique complet de toutes vos transactions dans Mes achats.",c:"#A78BFA"},
                ].map(({ic,t,d,c},i)=>(
                  <div key={t} onClick={()=>document.getElementById("commande")?.scrollIntoView({behavior:"smooth"})}
                    style={{background:C.card,border:`1px solid ${C.bd}`,borderRadius:16,padding:24,
                      cursor:"pointer",transition:"all .25s",
                      animation:`fadeUp ${.1+i*.1}s ease both`}}
                    onMouseEnter={e=>{e.currentTarget.style.borderColor=c+"44";e.currentTarget.style.transform="translateY(-4px)";e.currentTarget.style.boxShadow=`0 16px 40px ${c}12`;}}
                    onMouseLeave={e=>{e.currentTarget.style.borderColor=C.bd;e.currentTarget.style.transform="";e.currentTarget.style.boxShadow="";}}>
                    <div style={{width:44,height:44,borderRadius:12,background:`${c}14`,border:`1px solid ${c}20`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.3rem",marginBottom:14}}>{ic}</div>
                    <div style={{fontWeight:700,color:C.tx,marginBottom:8,fontSize:".92rem"}}>{t}</div>
                    <div style={{fontSize:".78rem",color:C.mu,lineHeight:1.65}}>{d}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* FOOTER */}
          <footer style={{background:C.bg2,borderTop:`1px solid ${C.bd}`,padding:"48px 5vw 28px"}}>
            <div className="footer-grid" style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr",gap:32,maxWidth:1050,margin:"0 auto",marginBottom:32}}>
              <div>
                <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}>
                  <div style={{width:30,height:30,background:`linear-gradient(135deg,${C.accent},${C.accentL})`,borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",fontSize:".9rem"}}>📶</div>
                  <span style={{fontSize:"1.1rem",fontWeight:800,color:C.tx}}>Ma<span style={{color:C.accentL}}>Cabine</span></span>
                </div>
                <p style={{color:C.mu2,fontSize:".78rem",lineHeight:1.8,marginBottom:16,maxWidth:260}}>Recharge et forfaits officiels CI. Paiement sécurisé. 24h/24, 7j/7.</p>
                {/* Opérateurs footer */}
                <div style={{display:"flex",gap:8}}>
                  {Object.entries(OPS).map(([k,o])=>(
                    <div key={k} style={{width:32,height:32,borderRadius:"8px",overflow:"hidden",border:`1px solid ${o.color}30`,cursor:"pointer",transition:"all .2s"}}
                      dangerouslySetInnerHTML={{__html:LOGOS[k]}}
                      onMouseEnter={e=>{e.currentTarget.style.borderColor=o.color+"88";e.currentTarget.style.transform="scale(1.1)";}}
                      onMouseLeave={e=>{e.currentTarget.style.borderColor=o.color+"30";e.currentTarget.style.transform="";}}/>
                  ))}
                </div>
              </div>

              {/* Liens footer interactifs */}
              {[
                ["Services",[["Recharger maintenant","commande"],["Voir le catalogue","forfaits"],["Pass Appels","forfaits"],["Mes achats","historique"]]],
                ["Opérateurs",[["Orange CI","forfaits"],["MTN CI","forfaits"],["Moov Africa","forfaits"]]],
                ["Mon compte",[["Mes achats","historique"],["Historique","historique"],["Support","wa"]]],
              ].map(([h,ls])=>(
                <div key={h}>
                  <div style={{fontSize:".82rem",fontWeight:700,color:C.mu,marginBottom:14}}>{h}</div>
                  {ls.map(([l,target])=>(
                    <div key={l} onClick={()=>{
                      if(target==="historique")setPage("historique");
                      else if(target==="wa"&&cfg.waNum)window.open(`https://wa.me/${cfg.waNum.replace(/\s/g,"")}`);
                      else{setPage("home");setTimeout(()=>document.getElementById(target)?.scrollIntoView({behavior:"smooth"}),100);}
                    }} style={{color:C.mu2,fontSize:".78rem",marginBottom:10,cursor:"pointer",transition:"color .2s"}}
                      onMouseEnter={e=>e.currentTarget.style.color=C.accentL}
                      onMouseLeave={e=>e.currentTarget.style.color=C.mu2}>
                      {l}
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* Bottom footer */}
            <div style={{borderTop:`1px solid ${C.bd}`,paddingTop:20,display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:12,maxWidth:1050,margin:"0 auto"}}>
              <div style={{fontSize:".7rem",color:C.mu2}}>© 2026 MaCabine · Abidjan, Côte d'Ivoire · Prix officiels opérateurs CI</div>
              <div style={{display:"flex",gap:16}}>
                {[["💬","Support",()=>cfg.waNum&&window.open(`https://wa.me/${cfg.waNum.replace(/\s/g,"")}`)]].map(([ic,l,fn])=>(
                  <button key={l} onClick={fn} style={{background:"transparent",border:"none",color:C.mu2,fontSize:".72rem",cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",gap:5,transition:"color .2s"}}
                    onMouseEnter={e=>e.currentTarget.style.color=C.accentL}
                    onMouseLeave={e=>e.currentTarget.style.color=C.mu2}>
                    {ic} {l}
                  </button>
                ))}
              </div>
            </div>
          </footer>
        </div>
      )}


      {/* ── MODAL PARRAINAGE ── */}
      {parrainOpen&&(
        <div onClick={e=>e.target===e.currentTarget&&setParrainOpen(false)}
          style={{position:"fixed",inset:0,background:"rgba(0,0,0,.92)",zIndex:500,
            display:"flex",alignItems:"center",justifyContent:"center",
            backdropFilter:"blur(14px)",padding:16}}>
          <div style={{background:C.card,border:`1px solid ${C.gold}30`,borderRadius:22,
            width:"100%",maxWidth:480,overflow:"hidden",animation:"pop .3s ease",
            boxShadow:`0 30px 100px rgba(0,0,0,.9)`}}>

            {/* Header */}
            <div style={{padding:"18px 22px",borderBottom:`1px solid ${C.bd}`,
              background:`linear-gradient(135deg,${C.gold}12,transparent)`,
              display:"flex",alignItems:"center",justifyContent:"space-between"}}>
              <div>
                <div style={{fontWeight:800,fontSize:"1rem",color:C.tx}}>🎁 Parrainage MaCabine</div>
                <div style={{fontSize:".75rem",color:C.mu,marginTop:2}}>
                  Parrainez vos amis et gagnez du crédit gratuit
                </div>
              </div>
              <button onClick={()=>setParrainOpen(false)}
                style={{background:"rgba(255,255,255,.08)",border:"none",color:C.mu,
                  width:30,height:30,borderRadius:"50%",cursor:"pointer",fontSize:"1rem",
                  display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
            </div>

            <div style={{padding:22}}>
              <ParrainContent userPhone={userPhone} setUserPhone={setUserPhone}/>
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL MES ACHATS ── */}
      {histOpen&&(
        <div onClick={e=>e.target===e.currentTarget&&setHistOpen(false)}
          style={{position:"fixed",inset:0,background:"rgba(0,0,0,.92)",zIndex:500,
            display:"flex",alignItems:"center",justifyContent:"center",
            backdropFilter:"blur(14px)",padding:16}}>
          <div style={{background:C.card,border:`1px solid ${C.bd2}`,borderRadius:22,
            width:"100%",maxWidth:540,maxHeight:"88vh",overflow:"hidden",
            display:"flex",flexDirection:"column",
            boxShadow:`0 30px 100px rgba(0,0,0,.9)`,animation:"pop .3s ease"}}>

            <div style={{padding:"18px 22px",borderBottom:`1px solid ${C.bd}`,
              display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0,
              background:`linear-gradient(135deg,${C.accent}10,transparent)`}}>
              <div>
                <div style={{fontWeight:800,fontSize:"1rem",color:C.tx}}>Mes achats</div>
                <div style={{fontSize:".75rem",color:C.mu,marginTop:2}}>
                  {orders.length===0?"Aucune transaction":`${orders.length} transaction${orders.length>1?"s":""}`}
                  {orders.filter(o=>o.status==="done").length>0&&
                    <span style={{color:C.gr,marginLeft:8}}>
                      · {orders.filter(o=>o.status==="done").length} effectuée{orders.filter(o=>o.status==="done").length>1?"s":""}
                    </span>}
                </div>
              </div>
              <button onClick={()=>setHistOpen(false)}
                style={{background:"rgba(255,255,255,.08)",border:"none",color:C.mu,
                  width:30,height:30,borderRadius:"50%",cursor:"pointer",fontSize:"1rem",
                  display:"flex",alignItems:"center",justifyContent:"center"}}>
                ✕
              </button>
            </div>

            {orders.length>0&&(
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,
                padding:"12px 18px",borderBottom:`1px solid ${C.bd}`,flexShrink:0}}>
                {[
                  ["Total",fmt(orders.reduce((s,o)=>s+(o.price||0),0))+" F",C.accentL],
                  ["Effectuées",""+orders.filter(o=>o.status==="done").length,C.gr],
                  ["En cours",""+orders.filter(o=>o.status!=="done").length,C.ye],
                ].map(([l,v,c])=>(
                  <div key={l} style={{background:C.bg2,borderRadius:9,padding:"9px 10px",textAlign:"center"}}>
                    <div style={{fontSize:".57rem",color:C.mu2,textTransform:"uppercase",letterSpacing:1,marginBottom:4}}>{l}</div>
                    <div style={{fontWeight:800,fontSize:".95rem",color:c}}>{v}</div>
                  </div>
                ))}
              </div>
            )}

            <div style={{overflowY:"auto",flex:1,padding:"14px 18px"}}>
              {orders.length===0?(
                <div style={{textAlign:"center",padding:"40px 10px"}}>
                  <div style={{fontSize:"3rem",marginBottom:14}}>📭</div>
                  <div style={{fontWeight:700,color:C.mu,marginBottom:8}}>Aucun achat pour le moment</div>
                  <div style={{fontSize:".8rem",color:C.mu2,lineHeight:1.75,marginBottom:20}}>
                    Choisissez un forfait et payez.<br/>Il apparaitra ici immediatement.
                  </div>
                  <Btn onClick={()=>{setHistOpen(false);setTimeout(()=>document.getElementById("commande")?.scrollIntoView({behavior:"smooth"}),200);}}>
                    Commander maintenant
                  </Btn>
                </div>
              ):(
                <div style={{display:"flex",flexDirection:"column",gap:8}}>
                  {orders.map((o,i)=>(
                    <div key={o.id||i} style={{background:C.card2,borderRadius:12,
                      padding:"13px 14px",position:"relative",overflow:"hidden"}}>
                      <div style={{position:"absolute",left:0,top:0,bottom:0,width:3,
                        background:o.status==="done"?C.gr:C.ye,
                        borderRadius:"12px 0 0 12px"}}/>
                      <div style={{paddingLeft:10}}>
                        <div style={{display:"flex",alignItems:"center",
                          justifyContent:"space-between",marginBottom:7}}>
                          <div style={{display:"flex",alignItems:"center",gap:9,flex:1,minWidth:0}}>
                            {o.opKey&&<div style={{flexShrink:0}}><OpLogo opKey={o.opKey} size={22}/></div>}
                            <div style={{minWidth:0}}>
                              <div style={{fontWeight:700,color:C.tx,fontSize:".84rem",
                                overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                                {o.label||"Forfait"}
                              </div>
                              <div style={{fontSize:".71rem",color:C.mu}}>{o.op||"—"}</div>
                            </div>
                          </div>
                          <div style={{textAlign:"right",flexShrink:0,marginLeft:12}}>
                            <div style={{fontWeight:800,color:C.accentL}}>{fmt(o.price||0)} F</div>
                            <div style={{fontSize:".62rem",fontWeight:700,marginTop:2,
                              color:o.status==="done"?C.gr:C.ye}}>
                              {o.status==="done"?"✓ Effectue":"En cours"}
                            </div>
                          </div>
                        </div>
                        <div style={{display:"flex",justifyContent:"space-between",
                          fontSize:".67rem",color:C.mu2,paddingTop:6,borderTop:`1px solid ${C.bd}`}}>
                          <span style={{fontFamily:"monospace",background:C.bg,
                            padding:"1px 6px",borderRadius:4}}>{o.id||"—"}</span>
                          <span>{o.method?o.method+" · ":""}{o.time||""}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {orders.length>0&&(
              <div style={{padding:"12px 18px",borderTop:`1px solid ${C.bd}`,flexShrink:0,
                display:"flex",gap:10,justifyContent:"space-between",alignItems:"center"}}>
                <button onClick={()=>{STORE.clear();toast("Historique vide","ok");}}
                  style={{padding:"7px 14px",background:"transparent",
                    border:`1px solid ${C.re}40`,borderRadius:100,color:C.re,
                    fontSize:".72rem",fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>
                  Vider
                </button>
                <Btn style={{padding:"9px 20px",fontSize:".82rem"}}
                  onClick={()=>{setHistOpen(false);setTimeout(()=>document.getElementById("commande")?.scrollIntoView({behavior:"smooth"}),200);}}>
                  + Nouveau forfait
                </Btn>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── ADMIN ── */}
      {page==="admin"&&<Admin orders={orders} cfg={cfg} onSave={saveCfg} toast={toast} onMarkDone={markDone}/>}

      {/* ── MODAL ── */}
      {order&&<PayModal order={order} cfg={cfg} open={payOpen} onClose={()=>setPayOpen(false)} onSuccess={onSuccess} onAddOrder={addOrder} toast={toast}/>}

      {/* ── WHATSAPP FLOTTANT ── */}
      <WAButton waNum={cfg.waNum}/>

      {/* ── MODAL MOT DE PASSE ADMIN ── */}
      {adminModal&&(
        <div onClick={e=>e.target===e.currentTarget&&(setAdminModal(false),setAdminPwd(""),setAdminErr(false))}
          style={{position:"fixed",inset:0,background:"rgba(0,0,0,.92)",zIndex:600,
            display:"flex",alignItems:"center",justifyContent:"center",
            backdropFilter:"blur(14px)",padding:16}}>
          <div style={{background:C.card,border:`1px solid ${C.bd2}`,borderRadius:20,
            maxWidth:360,width:"100%",overflow:"hidden",animation:"pop .3s ease",
            boxShadow:`0 30px 80px rgba(0,0,0,.9)`}}>
            <div style={{padding:"20px 22px",borderBottom:`1px solid ${C.bd}`,
              background:`linear-gradient(135deg,${C.accent}12,transparent)`}}>
              <div style={{fontWeight:800,fontSize:"1rem",color:C.tx}}>🔐 Accès Admin</div>
              <div style={{fontSize:".75rem",color:C.mu,marginTop:3}}>Réservé à l'administrateur</div>
            </div>
            <div style={{padding:22}}>
              <label style={LBL}>Mot de passe</label>
              <input
                type="password"
                placeholder="Entrez le mot de passe admin"
                value={adminPwd}
                onChange={e=>{setAdminPwd(e.target.value);setAdminErr(false);}}
                onKeyDown={e=>{
                  if(e.key==="Enter"){
                    if(adminPwd===ADMIN_PWD){
                      setAdminModal(false);setAdminPwd("");setAdminErr(false);
                      setPage("admin");
                    } else {
                      setAdminErr(true);setAdminPwd("");
                    }
                  }
                }}
                autoFocus
                style={{...INP,borderColor:adminErr?C.re:C.bd,marginBottom:8}}
                onFocus={e=>e.target.style.borderColor=C.accentL}
                onBlur={e=>e.target.style.borderColor=adminErr?C.re:C.bd}/>
              {adminErr&&(
                <div style={{fontSize:".73rem",color:C.re,marginBottom:12,
                  display:"flex",gap:5,alignItems:"center"}}>
                  <span>⚠</span><span>Mot de passe incorrect</span>
                </div>
              )}
              <Btn style={{width:"100%",marginTop:4}} onClick={()=>{
                if(adminPwd===ADMIN_PWD){
                  setAdminModal(false);setAdminPwd("");setAdminErr(false);
                  setPage("admin");
                } else {
                  setAdminErr(true);setAdminPwd("");
                }
              }}>Accéder au tableau de bord</Btn>
              <button onClick={()=>{setAdminModal(false);setAdminPwd("");setAdminErr(false);}}
                style={{width:"100%",marginTop:8,padding:10,background:"transparent",
                  border:`1px solid ${C.bd}`,borderRadius:10,color:C.mu,cursor:"pointer",
                  fontFamily:"inherit",fontWeight:600,fontSize:".83rem"}}>Annuler</button>
            </div>
          </div>
        </div>
      )}

      <Toasts items={toasts}/>
    </div>
  );
}
