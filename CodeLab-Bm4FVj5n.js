import{b as e,i as t,l as n,s as r,y as i}from"./index-UuiCTVNh.js";var a=e(i(),1),o={at:`2026-12-12T02:30:00Z`,repos:49,stars:76,langs:{HTML:14,JavaScript:9,CSS:9,"C#":3,TypeScript:3,Java:2,Python:2,PHP:1,SCSS:1,Kotlin:1},recent:[{name:`portfolio`,desc:`Portfólio 3D de Caíque Gomes`,lang:`HTML`,stars:0,pushed:`2026-12-12T01:26:32Z`,home:`https://caiquegomesdev.github.io/portfolio/`},{name:`LivrosDev`,desc:`repositorio de livros`,lang:null,stars:2,pushed:`2026-12-12T00:26:59Z`,home:`https://caiquegomesdev.github.io/LivrosDev/`},{name:`caiquegomesdev`,desc:``,lang:null,stars:2,pushed:`2026-12-11T05:43:23Z`,home:``},{name:`JavaDevDojo`,desc:`Estudos do Curso de Java do DevDojo`,lang:`Java`,stars:2,pushed:`2026-12-09T00:00:00Z`,home:``},{name:`syntech-supervisorio`,desc:`Syntech - Supervisorio de OPs e OS para Sankhya ERP demo com dados ficticios`,lang:`HTML`,stars:1,pushed:`2026-12-02T00:00:00Z`,home:``},{name:`OPENDOOR`,desc:`OPENDOOR`,lang:`HTML`,stars:1,pushed:`2026-08-21T00:00:00Z`,home:`https://opendoor-mu.vercel.app`}]},s=n(),c=`caiquegomesdev`,l=`cg-gh-v1`,u=36e5,d={name:`SQL`,pct:32},f={SQL:`#00BCF2`,HTML:`#E34C26`,JavaScript:`#F1E05A`,CSS:`#663399`,"C#":`#178600`,TypeScript:`#3178C6`,Java:`#B07219`,Python:`#3572A5`,PHP:`#4F5D95`,SCSS:`#C6538C`,Kotlin:`#A97BFF`};async function p(){try{let e=JSON.parse(localStorage.getItem(l)||`null`);if(e&&Date.now()-e.t<u)return{...e.d,src:`cache`}}catch{}let e=new AbortController,t=setTimeout(()=>e.abort(),7e3);try{let[t,n]=await Promise.all([fetch(`https://api.github.com/users/${c}`,{signal:e.signal}).then(e=>{if(!e.ok)throw Error(e.status);return e.json()}),fetch(`https://api.github.com/users/${c}/repos?per_page=100&sort=pushed`,{signal:e.signal}).then(e=>{if(!e.ok)throw Error(e.status);return e.json()})]),r=n.filter(e=>!e.fork),i={};r.forEach(e=>{e.language&&(i[e.language]=(i[e.language]||0)+1)});let a={at:new Date().toISOString(),repos:t.public_repos,stars:r.reduce((e,t)=>e+t.stargazers_count,0),langs:i,recent:r.slice(0,6).map(e=>({name:e.name,desc:e.description||``,lang:e.language,stars:e.stargazers_count,pushed:e.pushed_at,home:e.homepage||``}))};try{localStorage.setItem(l,JSON.stringify({t:Date.now(),d:a}))}catch{}return{...a,src:`live`}}catch{return{...o,src:`snapshot`}}finally{clearTimeout(t)}}var m=(e,t)=>{let n=(Date.now()-new Date(e).getTime())/1e3,r=new Intl.RelativeTimeFormat(t===`en`?`en`:`pt-BR`,{numeric:`auto`});return n<3600?r.format(-Math.max(1,Math.round(n/60)),`minute`):n<86400?r.format(-Math.round(n/3600),`hour`):n<2592e3?r.format(-Math.round(n/86400),`day`):n<31536e3?r.format(-Math.round(n/2592e3),`month`):r.format(-Math.round(n/31536e3),`year`)};function h(){let e=r(),n=t(),[i,l]=(0,a.useState)(null);(0,a.useEffect)(()=>{let e=!0,t=new IntersectionObserver(([n])=>{n.isIntersecting&&(t.disconnect(),p().then(t=>e&&l(t)))},{rootMargin:`400px`}),n=document.getElementById(`github`);return n&&t.observe(n),()=>{e=!1,t.disconnect()}},[]);let u=i?Object.entries(i.langs).sort((e,t)=>t[1]-e[1]):[],h=u.reduce((e,[,t])=>e+t,0)||1,g=i?[[d.name,d.pct,!0],...u.map(([e,t])=>[e,t/h*(100-d.pct),!1])]:[];return(0,s.jsxs)(`div`,{className:`gh`,id:`github`,"aria-labelledby":`h-gh`,"aria-busy":!i,children:[(0,s.jsxs)(`div`,{className:`gh-head`,children:[(0,s.jsx)(`h3`,{className:`sub-title`,id:`h-gh`,children:e(`GitHub ao vivo`,`Live GitHub`)}),(0,s.jsx)(`p`,{className:`mono gh-src`,"aria-live":`polite`,children:i?i.src===`live`?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(`i`,{className:`dot on`}),e(`ao vivo pela API pública`,`live from the public API`)]}):i.src===`cache`?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(`i`,{className:`dot on`}),e(`atualizado há menos de 1 h`,`updated less than 1 h ago`)]}):(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(`i`,{className:`dot`}),e(`API indisponível · retrato de ${new Date(o.at).toLocaleDateString(`pt-BR`)}`,`API unavailable · snapshot from ${new Date(o.at).toLocaleDateString(`en`)}`)]}):e(`carregando…`,`loading…`)})]}),(0,s.jsxs)(`div`,{className:`gh-grid`,children:[(0,s.jsxs)(`div`,{className:`gh-stats`,children:[(0,s.jsxs)(`div`,{children:[(0,s.jsx)(`b`,{children:i?i.repos:`—`}),(0,s.jsx)(`span`,{children:e(`repositórios públicos`,`public repositories`)})]}),(0,s.jsxs)(`div`,{children:[(0,s.jsx)(`b`,{children:i?i.stars:`—`}),(0,s.jsx)(`span`,{children:e(`estrelas`,`stars`)})]}),(0,s.jsxs)(`div`,{children:[(0,s.jsx)(`b`,{children:i?u.length:`—`}),(0,s.jsx)(`span`,{children:e(`linguagens principais`,`main languages`)})]}),(0,s.jsx)(`div`,{className:`gh-bar`,"aria-label":e(`Linguagem principal por repositório`,`Main language per repository`),children:g.map(([e,t,n])=>(0,s.jsx)(`i`,{className:n?`x`:``,title:`${e} · ${Math.round(t)}%`,style:{flex:t,background:f[e]||`#888`}},e))}),(0,s.jsx)(`ul`,{className:`gh-legend mono`,children:g.slice(0,7).map(([e,t])=>(0,s.jsxs)(`li`,{children:[(0,s.jsx)(`i`,{style:{background:f[e]||`#888`}}),e,` `,(0,s.jsxs)(`small`,{children:[Math.round(t),`%`]})]},e))}),(0,s.jsx)(`p`,{className:`gh-note mono`,children:e(`SQL: consultas Oracle no ERP Sankhya, código fora do GitHub (estimativa).`,`SQL: Oracle queries inside Sankhya ERP, code not on GitHub (estimate).`)})]}),(0,s.jsx)(`ol`,{className:`gh-feed`,children:(i?i.recent:Array.from({length:5},()=>null)).map((t,r)=>(0,s.jsx)(`li`,{className:t?``:`sk`,children:t?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(`span`,{className:`gh-when mono`,children:m(t.pushed,n)}),(0,s.jsx)(`a`,{href:`https://github.com/${c}/${t.name}`,target:`_blank`,rel:`noopener noreferrer`,children:(0,s.jsx)(`b`,{children:t.name})}),t.desc&&(0,s.jsx)(`span`,{className:`gh-desc`,children:t.desc}),(0,s.jsx)(`span`,{className:`gh-meta mono`,children:[t.lang&&(0,s.jsxs)(`span`,{children:[(0,s.jsx)(`i`,{style:{background:f[t.lang]||`#888`}}),t.lang]},`l`),t.stars>0&&(0,s.jsxs)(`span`,{children:[`★ `,t.stars]},`s`),t.home&&(0,s.jsxs)(`a`,{href:t.home,target:`_blank`,rel:`noopener noreferrer`,children:[e(`no ar`,`live`),` ↗`]},`h`)].filter(Boolean).reduce((e,t,n)=>n?[...e,` · `,t]:[t],[])})]}):(0,s.jsx)(`span`,{})},t?t.name:r))})]})]})}var g=[{id:`sankhya`,file:`executeQuery.js`,lang:`js`,cor:`#00E5FF`,origem:`Dashboards Sankhya (JSP) · padrão de consulta`,code:`var SERVICE_URL = "/mge/service.sbr?serviceName=DbExplorerSP.executeQuery&outputType=json";

function executeQuery(sql, ok, err, signal){
  var opts = {
    method:"POST", credentials:"include",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify({serviceName:"DbExplorerSP.executeQuery", requestBody:{sql:sql}})
  };
  if(signal) opts.signal = signal;
  fetch(SERVICE_URL, opts)
  .then(function(r){ return decodeResponse(r); })
  .then(function(j){
    var meta=j.responseBody.fieldsMetadata||[];
    var rows=j.responseBody.rows||[];
    var names=meta.map(function(m){return m.name;});
    // matriz posicional -> objeto por nome de coluna
    ok(rows.map(function(r){ var o={}; for(var i=0;i<names.length;i++){o[names[i]]=r[i];} return o; }));
  });
}

function dateLit(d){ return "TO_DATE('"+d+"','YYYY-MM-DD')"; }
function sqlStr(s){ return "'" + String(s==null?"":s).replace(/'/g,"''") + "'"; }`},{id:`opendoor`,file:`backend/server.js`,lang:`js`,cor:`#F7DF1E`,origem:`OPENDOOR · Node.js + WebSocket`,code:`const app    = express();
const server = http.createServer(app);
const wss    = new WebSocketServer({ server });

// WebSocket
function broadcast(tipo, dados) {
  const msg = JSON.stringify({ tipo, dados, ts: Date.now() });
  wss.clients.forEach(c => { if (c.readyState === 1) c.send(msg); });
}
global.broadcast = broadcast;

wss.on('connection', async ws => {
  const { query } = require('./db');
  const salas = await query('SELECT * FROM salas ORDER BY bloco, id');
  ws.send(JSON.stringify({ tipo: 'init', dados: { salas } }));
});

app.use('/api/auth',  require('./routes/auth'));
app.use('/api/salas', require('./routes/salas'));
app.use('/api/users', require('./routes/users'));
app.use('/api/logs',  require('./routes/logs'));`},{id:`esp32`,file:`firmware/TrancaRFID_v3.ino`,lang:`c`,cor:`#A8B9CC`,origem:`OPENDOOR · firmware ESP32`,code:`/*
 *  OpenDoor v3 — Firmware ESP32
 *  1. Liga -> conecta WiFi -> envia heartbeat -> aguarda leitura
 *  2. Cartão RFID ou PIN digitado -> POST /api/esp32/acesso
 *  3. true  -> abre tranca + LED verde + bip OK
 *     false -> mantém tranca + LED vermelho + bip ERRO
 *  4. A cada 30s -> POST /api/esp32/heartbeat
 */
#define PIN_RFID_SS   14
#define PIN_RFID_RST  27
#define PIN_LED_VERDE 26
#define PIN_LED_VERM  12
#define PIN_RELE      2
#define PIN_BUZZER    15

#define TRANCA_TEMPO  5000
#define HEARTBEAT_MS  30000

#include <SPI.h>
#include <MFRC522.h>`},{id:`csharp`,file:`Services/SalesRecordService.cs`,lang:`cs`,cor:`#3DDC84`,origem:`SalesWebMvc · ASP.NET Core + EF`,code:`public async Task<List<SalesRecord>> FindByDateAsync(DateTime? minDate, DateTime? maxDate)
{
    var result = from obj in _context.SalesRecord select obj;
    if (minDate.HasValue)
    {
        result = result.Where(x => x.Date >= minDate.Value);
    }
    if (maxDate.HasValue)
    {
        result = result.Where(x => x.Date <= maxDate.Value);
    }
    return await result
        .Include(x => x.Seller)
        .Include(x => x.Seller.Department)
        .OrderByDescending(x => x.Date)
        .ToListAsync();
}`},{id:`tetris`,file:`Tetris/main.js`,lang:`js`,cor:`#FF5500`,origem:`Tetris · lógica de linhas completas`,code:`findCompletedRows: function(piecePosition)
{
    // get the rows this piece occupies
    var rowsToCheck={};
    for (var index in piecePosition)
        rowsToCheck[piecePosition[index].y]=1;

    // iterate over those rows checking for a full set of states
    var removeRows={};
    for (var row in rowsToCheck)
    {
        var cellCount=0;
        for (var x=0; x<this.size.width; x++)
            cellCount+=this.cells[row][x].state;
        if (cellCount === this.size.width)
            removeRows[row]=1;
    }
    var score=Object.keys(removeRows).length * Object.keys(removeRows).length;
    this.score+=score;
    this.outputScore();`}],_=/\b(var|let|const|function|return|if|else|for|in|async|await|new|public|class|private|readonly|from|select|where|require|#define|#include|true|false|null|this)\b/g;function v(e){let t=[],n=e,r=n.match(/(\/\/.*|^\s*\/?\*.*|\/\*.*)$/),i=``;return r&&(i=r[0],n=n.slice(0,r.index)),n.split(/("[^"]*"|'[^']*'|`[^`]*`)/g).forEach((e,n)=>{n%2==1?t.push((0,s.jsx)(`span`,{className:`t-str`,children:e},`s${n}`)):e.split(_).forEach((e,r)=>{r%2==1?t.push((0,s.jsx)(`span`,{className:`t-kw`,children:e},`k${n}-${r}`)):t.push(e.split(/(\b\d+\b)/g).map((e,t)=>t%2?(0,s.jsx)(`span`,{className:`t-num`,children:e},`n${n}-${r}-${t}`):e))})}),i&&t.push((0,s.jsx)(`span`,{className:`t-com`,children:i},`c`)),t}function y({reduced:e}){let t=r(),[n,i]=(0,a.useState)(0),[o,c]=(0,a.useState)(0),[l,u]=(0,a.useState)(!1),d=(0,a.useRef)(null),f=g[n],p=(0,a.useMemo)(()=>f.code.split(`
`),[f]);(0,a.useEffect)(()=>{let e=new IntersectionObserver(([e])=>u(e.isIntersecting),{threshold:.25});return e.observe(d.current),()=>e.disconnect()},[]),(0,a.useEffect)(()=>{c(e?f.code.length:0)},[n,e,f.code.length]),(0,a.useEffect)(()=>{if(!l||o>=f.code.length)return;let e=setTimeout(()=>c(e=>Math.min(f.code.length,e+16)),16);return()=>clearTimeout(e)},[l,o,f.code.length]);let m=o;return(0,s.jsxs)(`section`,{id:`codigo`,className:`section code`,ref:d,children:[(0,s.jsxs)(`header`,{className:`chap-head`,children:[(0,s.jsx)(`span`,{className:`chap-n`,children:`V`}),(0,s.jsx)(`h2`,{className:`mega`,id:`h-codigo`,children:t(`Código`,`Code`)}),(0,s.jsx)(`p`,{className:`sub serif`,children:t(`trechos reais dos meus projetos, do SQL no ERP ao firmware do ESP32`,`real snippets from my projects, from ERP SQL to ESP32 firmware`)})]}),(0,s.jsxs)(`div`,{className:`editor`,style:{"--c":f.cor},children:[(0,s.jsxs)(`div`,{className:`ed-top`,children:[(0,s.jsxs)(`span`,{className:`ed-dots`,children:[(0,s.jsx)(`i`,{}),(0,s.jsx)(`i`,{}),(0,s.jsx)(`i`,{})]}),(0,s.jsx)(`div`,{className:`ed-tabs`,role:`tablist`,"aria-label":t(`Arquivos`,`Files`),children:g.map((e,t)=>(0,s.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":n===t,onClick:()=>i(t),className:`mono`,style:{"--c":e.cor},children:e.file.split(`/`).pop()},e.id))})]}),(0,s.jsx)(`div`,{className:`ed-body mono`,"aria-label":`Código: ${f.file}`,children:(0,s.jsx)(`pre`,{children:p.map((e,t)=>{if(m<=0)return null;let n=e.slice(0,m);return m-=e.length+1,(0,s.jsxs)(`div`,{className:`ln`,children:[(0,s.jsx)(`span`,{className:`ln-n`,children:t+1}),(0,s.jsxs)(`code`,{children:[v(n),m<=0&&(0,s.jsx)(`span`,{className:`caret`,children:`▍`})]})]},t)})})}),(0,s.jsxs)(`div`,{className:`ed-status mono`,children:[(0,s.jsx)(`span`,{children:f.file}),(0,s.jsx)(`span`,{children:f.origem})]})]}),(0,s.jsx)(h,{})]})}export{y as default};