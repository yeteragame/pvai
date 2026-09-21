const tournaments=[
{game:"BGMI",name:"YE TERA KHEL — Squad Clash",mode:"Squad",fee:49,prize:5000,slots:25,filled:18,time:"Today • 8:30 PM"},
{game:"Free Fire",name:"Booyah Night",mode:"Squad",fee:29,prize:3000,slots:48,filled:31,time:"Today • 9:00 PM"},
{game:"Ludo",name:"Ludo Kings — 1v1",mode:"Solo",fee:10,prize:150,slots:16,filled:9,time:"Tomorrow • 6:00 PM"},
{game:"Carrom",name:"Carrom Open — 1v1",mode:"Solo",fee:20,prize:300,slots:16,filled:6,time:"Tomorrow • 7:30 PM"},
{game:"BGMI",name:"Rookie Rush — Solo",mode:"Solo",fee:0,prize:1000,slots:100,filled:62,time:"Sun • 5:00 PM"},
{game:"Free Fire",name:"Free Fire Duo Cup",mode:"Duo",fee:19,prize:2000,slots:32,filled:20,time:"Sun • 8:00 PM"}];
let selectedGame="All";
function renderTournaments(){
 const fee=document.getElementById("feeFilter").value;
 const list=tournaments.filter(t=>(selectedGame==="All"||t.game===selectedGame)&&(fee==="all"||(fee==="free"?t.fee===0:t.fee>0)));
 document.getElementById("tournamentGrid").innerHTML=list.map(t=>`<article class="t-card"><div class="t-top"><span class="tag">${t.game} • ${t.mode}</span><span class="tag">${t.time}</span></div><h3>${t.name}</h3><p>${t.filled}/${t.slots} slots filled</p><div class="prize">₹${t.prize.toLocaleString("en-IN")}</div><div class="t-info"><div><small>ENTRY</small><b>${t.fee?"₹"+t.fee:"FREE"}</b></div><div><small>PLAYERS</small><b>${t.mode}</b></div><div><small>SLOTS</small><b>${t.slots}</b></div><div><small>START</small><b>${t.time.split("•")[1]||t.time}</b></div></div><button class="primary" onclick="showTournament('${t.name.replaceAll("'","")}')">View & Join →</button></article>`).join("");
}
function filterGame(game,el){selectedGame=game;document.querySelectorAll(".game").forEach(x=>x.classList.remove("active"));el.classList.add("active");renderTournaments();document.querySelector("#tournaments").scrollIntoView({behavior:"smooth"});}
function showTournament(name){const t=tournaments.find(x=>x.name===name)||tournaments[0];document.getElementById("modalContent").innerHTML=`<div class="eyebrow">${t.game} • ${t.mode}</div><h2>${t.name}</h2><p style="color:#9aa2b1">Tournament details</p><div class="t-info"><div><small>ENTRY FEE</small><b>${t.fee?"₹"+t.fee:"FREE"}</b></div><div><small>PRIZE POOL</small><b>₹${t.prize.toLocaleString("en-IN")}</b></div><div><small>SLOTS</small><b>${t.filled}/${t.slots}</b></div><div><small>START</small><b>${t.time}</b></div></div><p style="color:#858c9b">Rules, scoring system, room details and result information will be shown here in the full tournament flow.</p><button class="primary" onclick="openLogin()">Login to Join</button>`;document.getElementById("modal").classList.remove("hidden");}
function openLogin(){document.getElementById("modalContent").innerHTML=`<div class="eyebrow">ACCOUNT</div><h2>Login / Sign up</h2><p style="color:#858c9b">Use your mobile number or email. OTP authentication will be connected in the production version.</p><input placeholder="Mobile number or email"><button class="primary">Send OTP</button>`;document.getElementById("modal").classList.remove("hidden");}
function closeModal(){document.getElementById("modal").classList.add("hidden")}
renderTournaments();