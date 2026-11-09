import { useState, useEffect, type CSSProperties } from "react";
import { ArrowRight, Github, GraduationCap, Home, Search, ShieldCheck, Sparkles, Terminal } from "lucide-react";
import UnixLab from "./components/UnixLab";
import { CURRICULUM } from "./curriculum";
import { getToolProfile, getTrackCount, TOOL_PROFILES } from "./toolProfiles";
import { CURRICULUM_SUPPLEMENTS } from "./learningQuality";

const DS = {
  bg:"#070a12",surface:"#0d1322",card:"#0f172a",cardHi:"#162038",
  border:"rgba(148, 163, 184, 0.16)",borderHi:"rgba(16, 185, 129, 0.4)",borderCyan:"rgba(56, 189, 248, 0.4)",
  amber:"#f59e0b",blue:"#38bdf8",emerald:"#10b981",rose:"#f43f5e",
  violet:"#8b5cf6",cyan:"#38bdf8",
  text:"#f1f5f9",textMid:"#94a3b8",textDim:"#64748b",
  shadowSm:"0 2px 8px rgba(0,0,0,.6)",shadowMd:"0 10px 30px rgba(7,10,18,.8)",
};

const ACTIVE_USER_KEY = "curriculum_username";
const USERS_KEY = "curriculum_users";
const progressKey = (username: string) => `curriculum_progress_${username.toLowerCase()}`;

type AcademyUser = {
  username: string;
  level: string;
  goal: string;
  joined: number;
};

const readUsers = (): Record<string, AcademyUser> => {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "{}");
  } catch {
    return {};
  }
};

const readProgress = (username: string): Record<number, boolean> => {
  try {
    const saved = JSON.parse(localStorage.getItem(progressKey(username)) || "{}");
    return saved.doneDays || {};
  } catch {
    return {};
  }
};

const LEVELS=["Complete Beginner","Some Linux experience","Junior DevOps (≤1yr)","Mid-level DevOps (~3yr)","Senior pivoting to DevSecOps"];
const GOALS=["Land my first DevSecOps job","Upskill in current role","Pass CKS / CKA","Build an MLOps platform","Freelance/consulting"];

const css=`
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap');
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
  body,#root{background:${DS.bg};font-family:'Plus Jakarta Sans',sans-serif;color:${DS.text};min-height:100vh;}
  h1,h2,h3,h4{font-family:'Space Grotesk',sans-serif;}
  code,pre,.font-mono{font-family:'JetBrains Mono',monospace;}
  ::-webkit-scrollbar{width:5px;height:5px;}
  ::-webkit-scrollbar-track{background:${DS.bg};}
  ::-webkit-scrollbar-thumb{background:rgba(148,163,184,0.25);border-radius:4px;}
  ::-webkit-scrollbar-thumb:hover{background:${DS.emerald};}
`;

export default function App(){
  const [user,setUser]=useState<AcademyUser | null>(null);
  const [loginMode,setLoginMode]=useState<"login"|"signup">("login");
  const [form,setForm]=useState({username:"",level:"",goal:""});
  const [loginErr,setLoginErr]=useState("");
  const [doneDays,setDoneDays]=useState<Record<number,boolean>>({});
  const [loading,setLoading]=useState(true);
  const [selectedDay,setSelectedDay]=useState<(typeof CURRICULUM)[number] | null>(null);
  const [selectedTrack,setSelectedTrack]=useState("all");
  const [selectedMonth,setSelectedMonth]=useState(1);
  const [search,setSearch]=useState("");

  useEffect(()=>{
    const loadUser = () => {
      const savedUsername = localStorage.getItem(ACTIVE_USER_KEY);
      if (savedUsername) {
        const savedUser = readUsers()[savedUsername.toLowerCase()];
        if (savedUser) {
          setUser(savedUser);
          setDoneDays(readProgress(savedUser.username));
        } else {
          localStorage.removeItem(ACTIVE_USER_KEY);
        }
      }
      setLoading(false);
    };
    loadUser();
  },[]);

  const saveProgress = (username: string, data: { doneDays: Record<number, boolean> }) => {
    localStorage.setItem(progressKey(username), JSON.stringify(data));
  };

  const doLogin=()=>{
    const username = form.username.trim();
    const userKey = username.toLowerCase();
    if(!username){setLoginErr("Username required.");return;}

    const users = readUsers();
    if(loginMode==="signup"){
      if(!form.level||!form.goal){setLoginErr("Select level and goal.");return;}
      if (users[userKey]) {
        setLoginErr("That username already exists. Sign in instead.");
        return;
      }
      const p: AcademyUser={username,level:form.level,goal:form.goal,joined:Date.now()};
      users[userKey] = p;
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
      localStorage.setItem(ACTIVE_USER_KEY, userKey);
      setLoginErr("");
      setDoneDays({});
      setUser(p);
    }else{
      const savedUser = users[userKey];
      if (!savedUser) {
        setLoginErr("No account found — create one.");
        return;
      }
      localStorage.setItem(ACTIVE_USER_KEY, userKey);
      setLoginErr("");
      setDoneDays(readProgress(savedUser.username));
      setUser(savedUser);
    }
  };

  const markDayDone = (day: number) => {
    const newDoneDays = {...doneDays, [day]: !doneDays[day]};
    setDoneDays(newDoneDays);
    if (user) {
      saveProgress(user.username, { doneDays: newDoneDays });
    }
  };

  const loginAsGuest = () => {
    const guestUser: AcademyUser = {
      username: "Guest Explorer",
      level: "Junior DevOps (≤1yr)",
      goal: "Land my first DevSecOps job",
      joined: Date.now(),
    };
    setUser(guestUser);
    setDoneDays(readProgress(guestUser.username));
  };

  const totalDone=Object.values(doneDays).filter(Boolean).length;
  const pct=Math.round((totalDone/168)*100);
  const nextDay=CURRICULUM.find(day=>!doneDays[day.d]) || CURRICULUM[CURRICULUM.length-1];
  const nextProfile=getToolProfile(nextDay);
  const filteredDays=CURRICULUM.filter(day=>{
    const matchesTrack=selectedTrack==="all" ? Math.ceil(day.d/28)===selectedMonth : getToolProfile(day).id===selectedTrack;
    const query=search.trim().toLowerCase();
    return matchesTrack&&(!query||`${day.t} ${day.p}`.toLowerCase().includes(query));
  });
  const openDay=(day:(typeof CURRICULUM)[number])=>{
    setSelectedDay(day);
    window.scrollTo({top:0,behavior:"smooth"});
  };

  if(loading)return(<div style={{minHeight:"100vh",background:DS.bg,display:"flex",alignItems:"center",justifyContent:"center"}}><style>{css}</style><div style={{color:DS.amber,fontSize:20}}>⚡ Loading DevSecOps Academy...</div></div>);
  
  if(!user)return(
    <div className="academy-login" style={{minHeight:"100vh",background:DS.bg,display:"flex"}}>
      <style>{css}</style>
      <div className="login-hero" style={{flex:1,position:"relative",overflow:"hidden",display:"flex",flexDirection:"column",justifyContent:"center",padding:"60px 56px",borderRight:`1px solid ${DS.border}`}}>
        <div style={{position:"absolute",inset:0,backgroundImage:`linear-gradient(${DS.borderHi} 1px,transparent 1px),linear-gradient(90deg,${DS.borderHi} 1px,transparent 1px)`,backgroundSize:"40px 40px",opacity:.25}}/>
        <div style={{position:"absolute",inset:0,background:`radial-gradient(ellipse 80% 60% at 30% 50%,${DS.emerald}0a,transparent)`}}/>
        <div style={{position:"relative",zIndex:1}}>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:32}}>
            <div style={{width:44,height:44,borderRadius:12,background:"#070a12",border:"1px solid rgba(16,185,129,0.5)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",boxShadow:"0 0 20px rgba(16,185,129,0.25)"}}>
              <span style={{fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,fontSize:13,color:"#f59e0b",lineHeight:1}}>HB-01</span>
              <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8,color:"#10b981",letterSpacing:"-0.05em",marginTop:2}}>Ver.Ka</span>
            </div>
            <div>
              <span style={{color:DS.text,fontWeight:800,fontSize:18,fontFamily:"'Space Grotesk',sans-serif",letterSpacing:"0.02em"}}>DEVSECOPS ACADEMY</span>
              <div style={{color:DS.textMid,fontSize:11,fontFamily:"'JetBrains Mono',monospace"}}>Curated by Hemant Bhadke · Cloud & DevOps Engineer</div>
            </div>
          </div>
          <div style={{color:DS.emerald,fontSize:11,fontFamily:"'JetBrains Mono',monospace",fontWeight:700,letterSpacing:"0.15em",textTransform:"uppercase",marginBottom:12}}>// EFSF-OPS 168-DAY INTENSIVE</div>
          <h1 style={{color:DS.text,fontSize:44,fontWeight:800,lineHeight:1.1,letterSpacing:"-.03em",marginBottom:16,fontFamily:"'Space Grotesk',sans-serif"}}>From Zero to<br/><span style={{color:DS.emerald}}>DevSecOps</span><br/>Engineer</h1>
          <p style={{color:DS.textMid,fontSize:14,lineHeight:1.65,maxWidth:400,marginBottom:24}}>168 daily missions, guided multi-tool labs, teacher rubrics, and evidence-based progress tracking.</p>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:28}}>
            <a href="https://hemantbhadke.github.io" style={{display:"inline-flex",alignItems:"center",gap:6,padding:"8px 16px",background:"rgba(56,189,248,0.1)",border:"1px solid rgba(56,189,248,0.35)",borderRadius:8,color:"#38bdf8",fontSize:12,fontWeight:700,fontFamily:"'JetBrains Mono',monospace",textDecoration:"none",transition:"all .15s"}}>
              <Home size={13}/>
              <span>← PORTFOLIO</span>
            </a>
            <a href="https://github.com/hemantbhadke/devops-lerning-site-opensource" target="_blank" rel="noreferrer" style={{display:"inline-flex",alignItems:"center",gap:6,padding:"8px 16px",background:DS.card,border:`1px solid ${DS.border}`,borderRadius:8,color:DS.textMid,fontSize:12,fontWeight:600,fontFamily:"'JetBrains Mono',monospace",textDecoration:"none"}}>
              <Github size={13}/>
              <span>GITHUB REPO</span>
            </a>
          </div>
          {[{icon:"📅",l:"168 days — task + micro-project every single day"},{icon:"🎯",l:"Real-world skills: Linux, Docker, K8s, AWS, security"},{icon:"🔬",l:"Hands-on labs with step-by-step tracking"},{icon:"⚡",l:"Build production-grade DevSecOps platform"}].map(f=>(<div key={f.l} style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}><div style={{width:28,height:28,borderRadius:6,background:DS.card,border:`1px solid ${DS.border}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,flexShrink:0}}>{f.icon}</div><span style={{color:DS.textMid,fontSize:13}}>{f.l}</span></div>))}
        </div>
      </div>
      <div className="login-form-panel" style={{width:460,display:"flex",alignItems:"center",justifyContent:"center",padding:"40px 44px"}}>
        <div style={{width:"100%"}}>
          <h2 style={{color:DS.text,fontSize:26,fontWeight:800,letterSpacing:"-.03em",marginBottom:6,fontFamily:"'Space Grotesk',sans-serif"}}>{loginMode==="login"?"Welcome back":"Create account"}</h2>
          <p style={{color:DS.textMid,fontSize:12,marginBottom:20}}>{loginMode==="login"?"Sign in to resume progress or explore as a guest":"Start your 168-day journey"}</p>
          
          <button type="button" onClick={loginAsGuest} style={{width:"100%",padding:"12px",background:`${DS.emerald}1a`,border:`1px solid ${DS.emerald}55`,borderRadius:8,color:DS.emerald,fontWeight:700,fontSize:13,fontFamily:"'JetBrains Mono',monospace",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginBottom:16,transition:"background .15s"}} onMouseEnter={e=>e.currentTarget.style.background=`${DS.emerald}2a`} onMouseLeave={e=>e.currentTarget.style.background=`${DS.emerald}1a`}>
            <Sparkles size={15}/> <span>Instant Access / Explore as Guest</span>
          </button>

          <div style={{display:"flex",alignItems:"center",gap:10,margin:"16px 0",color:DS.textDim,fontSize:11,fontFamily:"'JetBrains Mono',monospace"}}>
            <div style={{flex:1,height:1,background:DS.border}}/>
            <span>OR CONTINUE WITH USERNAME</span>
            <div style={{flex:1,height:1,background:DS.border}}/>
          </div>

          {loginErr&&<div style={{padding:"10px 14px",background:`${DS.rose}1a`,border:`1px solid ${DS.rose}33`,borderRadius:8,color:DS.rose,fontSize:12,marginBottom:16}}>{loginErr}</div>}
          <div style={{marginBottom:16}}>
            <label style={{color:DS.textMid,fontSize:12,marginBottom:6,display:"block",fontFamily:"'JetBrains Mono',monospace"}}>Username</label>
            <input value={form.username} onChange={e=>setForm({...form,username:e.target.value})} onKeyDown={e=>{if(e.key==="Enter")doLogin();}} style={{width:"100%",padding:"10px 12px",background:DS.surface,border:`1px solid ${DS.border}`,borderRadius:8,color:DS.text,fontSize:14}} placeholder="your-username"/>
          </div>
          {loginMode==="signup"&&(<><div style={{marginBottom:16}}><label style={{color:DS.textMid,fontSize:12,marginBottom:6,display:"block",fontFamily:"'JetBrains Mono',monospace"}}>Current Level</label><select value={form.level} onChange={e=>setForm({...form,level:e.target.value})} style={{width:"100%",padding:"10px 12px",background:DS.surface,border:`1px solid ${DS.border}`,borderRadius:8,color:DS.text,fontSize:14}}><option value="">Select your level</option>{LEVELS.map(l=><option key={l} value={l}>{l}</option>)}</select></div><div style={{marginBottom:24}}><label style={{color:DS.textMid,fontSize:12,marginBottom:6,display:"block",fontFamily:"'JetBrains Mono',monospace"}}>Goal</label><select value={form.goal} onChange={e=>setForm({...form,goal:e.target.value})} style={{width:"100%",padding:"10px 12px",background:DS.surface,border:`1px solid ${DS.border}`,borderRadius:8,color:DS.text,fontSize:14}}><option value="">Select your goal</option>{GOALS.map(g=><option key={g} value={g}>{g}</option>)}</select></div></>)}
          <button onClick={doLogin} style={{width:"100%",padding:"12px",background:`linear-gradient(135deg,${DS.amber},#ea580c)`,border:"none",borderRadius:8,color:"#070a12",fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,fontSize:14,cursor:"pointer",marginBottom:14,transition:"filter .15s"}} onMouseEnter={e=>e.currentTarget.style.filter="brightness(1.1)"} onMouseLeave={e=>e.currentTarget.style.filter="brightness(1)"}>{loginMode==="login"?"Sign In":"Create Account"}</button>
          <button onClick={()=>setLoginMode(loginMode==="login"?"signup":"login")} style={{width:"100%",padding:"10px",background:"transparent",border:`1px solid ${DS.border}`,borderRadius:8,color:DS.textMid,fontWeight:600,fontSize:13,cursor:"pointer"}}>{loginMode==="login"?"Need an account? Sign up":"Have an account? Sign in"}</button>
        </div>
      </div>
    </div>
  );

  return(
    <div style={{minHeight:"100vh",background:DS.bg}}>
      <style>{css}</style>
      
      {/* HEADER */}
      <div className="academy-header" style={{background:"rgba(13, 19, 34, 0.92)",backdropFilter:"blur(16px)",borderBottom:`1px solid ${DS.border}`,padding:"12px 24px",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:12,position:"sticky",top:0,zIndex:40}}>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <a href="https://hemantbhadke.github.io" title="Return to Hemant Bhadke Portfolio" style={{textDecoration:"none"}}>
            <div style={{width:36,height:36,borderRadius:10,background:"#070a12",border:"1px solid rgba(16,185,129,0.5)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",boxShadow:"0 0 16px rgba(16,185,129,0.25)"}}>
              <span style={{fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,fontSize:11,color:"#f59e0b",lineHeight:1}}>HB-01</span>
              <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8,color:"#10b981",letterSpacing:"-0.05em",marginTop:2}}>Ver.Ka</span>
            </div>
          </a>
          <div>
            <div style={{fontWeight:700,fontSize:15,color:DS.text,display:"flex",alignItems:"center",gap:8,fontFamily:"'Space Grotesk',sans-serif",letterSpacing:"0.02em"}}>
              <span>DEVSECOPS ACADEMY</span>
              <span style={{fontSize:9,padding:"2px 8px",borderRadius:999,background:"rgba(16,185,129,0.15)",border:"1px solid rgba(16,185,129,0.4)",color:"#10b981",fontFamily:"'JetBrains Mono',monospace",fontWeight:700}}>EFSF-OPS // 168-DAY</span>
            </div>
            <div style={{color:DS.textMid,fontSize:11,fontFamily:"'JetBrains Mono',monospace"}}>Curated by Hemant Bhadke · Cloud & DevOps Engineer</div>
          </div>
        </div>

        <div style={{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}>
          <a href="https://hemantbhadke.github.io" style={{display:"inline-flex",alignItems:"center",gap:6,padding:"6px 14px",background:"rgba(56,189,248,0.1)",border:"1px solid rgba(56,189,248,0.35)",borderRadius:8,color:"#38bdf8",fontSize:11,fontFamily:"'JetBrains Mono',monospace",fontWeight:700,textDecoration:"none",transition:"all .15s"}}>
            <Home size={12}/>
            <span>← PORTFOLIO</span>
          </a>
          <a href="https://github.com/hemantbhadke/devops-lerning-site-opensource" target="_blank" rel="noreferrer" style={{display:"inline-flex",alignItems:"center",gap:6,padding:"6px 14px",background:DS.card,border:`1px solid ${DS.border}`,borderRadius:8,color:DS.textMid,fontSize:11,fontFamily:"'JetBrains Mono',monospace",fontWeight:600,textDecoration:"none"}}>
            <Github size={12}/>
            <span>GITHUB</span>
          </a>
          <div style={{height:18,width:1,background:DS.border}}/>
          <div style={{fontSize:11,color:DS.textMid,fontFamily:"'JetBrains Mono',monospace"}}>PILOT: <span style={{color:DS.amber,fontWeight:700}}>{user.username}</span></div>
          <button onClick={()=>{setUser(null);localStorage.removeItem(ACTIVE_USER_KEY);}} style={{padding:"6px 12px",background:"transparent",border:`1px solid ${DS.border}`,borderRadius:7,color:DS.textMid,fontSize:11,fontFamily:"'JetBrains Mono',monospace",cursor:"pointer"}}>LOGOUT</button>
        </div>
      </div>

      {/* DASHBOARD */}
      <div className="academy-content" style={{padding:"22px",maxWidth:1200,margin:"0 auto"}}>
        {selectedDay&&(
          <UnixLab
            day={selectedDay}
            done={Boolean(doneDays[selectedDay.d])}
            onClose={()=>setSelectedDay(null)}
            onComplete={()=>markDayDone(selectedDay.d)}
          />
        )}
        <div style={{marginBottom:24}}>
          <h2 style={{fontSize:22,fontWeight:800,letterSpacing:"-.03em",marginBottom:4,color:DS.text}}>Your Progress</h2>
          <p style={{color:DS.textMid,fontSize:13}}>Level: {user.level} · Goal: {user.goal}</p>
        </div>

        <section className="continue-card" style={{"--track-color":nextProfile.color} as CSSProperties}>
          <div className="continue-copy">
            <span>CONTINUE LEARNING · DAY {nextDay.d}</span>
            <h3>{nextDay.t}</h3>
            <p>{nextProfile.label} · {nextProfile.environment}</p>
          </div>
          <button type="button" onClick={()=>openDay(nextDay)}>Open today’s lab <ArrowRight size={15}/></button>
        </section>

        {/* STATS */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:16,marginBottom:28}}>
          <div style={{background:DS.card,border:`1px solid ${DS.border}`,borderRadius:14,boxShadow:DS.shadowMd,padding:20}}>
            <div style={{fontSize:11,color:DS.textMid,marginBottom:8}}>Days Completed</div>
            <div style={{fontSize:32,fontWeight:900,color:DS.amber,marginBottom:4}}>{totalDone}<span style={{fontSize:16,color:DS.textMid,fontWeight:600}}>/168</span></div>
            <div style={{height:6,background:DS.border,borderRadius:6,overflow:"hidden",marginTop:10}}>
              <div style={{height:"100%",width:`${pct}%`,background:`linear-gradient(90deg,${DS.amber},#ea580c)`,borderRadius:6,transition:"width .5s"}}/>
            </div>
          </div>
          <div style={{background:DS.card,border:`1px solid ${DS.border}`,borderRadius:14,boxShadow:DS.shadowMd,padding:20}}>
            <div style={{fontSize:11,color:DS.textMid,marginBottom:8}}>Progress</div>
            <div style={{fontSize:32,fontWeight:900,color:DS.blue}}>{pct}%</div>
            <div style={{color:DS.textMid,fontSize:12,marginTop:6}}>{168-totalDone} days remaining</div>
          </div>
          <div style={{background:DS.card,border:`1px solid ${DS.border}`,borderRadius:14,boxShadow:DS.shadowMd,padding:20}}>
            <div style={{fontSize:11,color:DS.textMid,marginBottom:8}}>Current Focus</div>
            <div style={{fontSize:18,fontWeight:700,color:nextProfile.color,marginTop:6}}>Day {nextDay.d}: {nextProfile.shortLabel}</div>
            <div style={{color:DS.textMid,fontSize:12,marginTop:4}}>{nextProfile.environment}</div>
          </div>
        </div>

        <div style={{marginBottom:28}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"end",gap:16,marginBottom:12}}>
            <div>
              <h3 style={{fontSize:18,fontWeight:800,color:DS.text,marginBottom:4}}>Technology tracks</h3>
              <p style={{color:DS.textMid,fontSize:12}}>Choose a platform to see every related lesson and open its simulated command environment.</p>
            </div>
            <button onClick={()=>setSelectedTrack("all")} style={{padding:"7px 12px",background:selectedTrack==="all"?`${DS.amber}18`:DS.card,border:`1px solid ${selectedTrack==="all"?DS.amber:DS.border}`,borderRadius:7,color:selectedTrack==="all"?DS.amber:DS.textMid,fontSize:11,fontWeight:700,cursor:"pointer"}}>Monthly view</button>
          </div>
          <div className="tool-track-grid">
            {TOOL_PROFILES.map(profile=>{
              const count=getTrackCount(profile.id,CURRICULUM);
              const done=CURRICULUM.filter(day=>getToolProfile(day).id===profile.id&&doneDays[day.d]).length;
              const active=selectedTrack===profile.id;
              return <button key={profile.id} onClick={()=>setSelectedTrack(profile.id)} className={`tool-track-card ${active?"active":""}`} style={{"--track-color":profile.color} as CSSProperties}>
                <span className="track-dot"/>
                <strong>{profile.label}</strong>
                <span>{done}/{count} days</span>
              </button>;
            })}
          </div>
        </div>

        {/* CURRICULUM DAYS */}
        <div style={{marginBottom:20}}>
          <div className="curriculum-toolbar">
            <div>
              <h3 style={{fontSize:18,fontWeight:800,marginBottom:4,color:DS.text}}>{selectedTrack==="all"?`Month ${selectedMonth} curriculum`:TOOL_PROFILES.find(profile=>profile.id===selectedTrack)?.label}</h3>
              <span>{filteredDays.length} hands-on days shown</span>
            </div>
            <label className="curriculum-search"><Search size={14}/><input value={search} onChange={event=>setSearch(event.target.value)} placeholder="Search tools or topics"/></label>
          </div>
          {selectedTrack==="all"&&<div className="month-tabs">
            {["Foundations","Containers","K8s Production","DevSecOps","MLOps","Capstone"].map((label,index)=><button key={label} className={selectedMonth===index+1?"active":""} onClick={()=>setSelectedMonth(index+1)}>M{index+1} · {label}</button>)}
          </div>}
          <div style={{display:"grid",gap:12}}>
            {filteredDays.map(day=>{
              const profile=getToolProfile(day);
              return (<div key={day.d} role="button" tabIndex={0} aria-label={`Open day ${day.d}: ${day.t}`} onClick={()=>openDay(day)} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openDay(day);}}} style={{background:DS.card,border:`1px solid ${DS.border}`,borderLeft:`3px solid ${profile.color}`,borderRadius:14,boxShadow:DS.shadowMd,padding:16,display:"flex",gap:12,transition:"border-color .15s, transform .15s",cursor:"pointer"}} onMouseEnter={e=>{e.currentTarget.style.borderColor=DS.borderHi;e.currentTarget.style.transform="translateY(-2px)";}} onMouseLeave={e=>{e.currentTarget.style.borderColor=DS.border;e.currentTarget.style.borderLeftColor=profile.color;e.currentTarget.style.transform="translateY(0)";}}>
              <button type="button" aria-label={`${doneDays[day.d]?"Mark incomplete":"Mark complete"} day ${day.d}`} style={{width:40,height:40,borderRadius:8,background:doneDays[day.d]?`${DS.emerald}22`:DS.cardHi,border:`2px solid ${doneDays[day.d]?DS.emerald:DS.border}`,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:14,color:doneDays[day.d]?DS.emerald:DS.textMid,flexShrink:0,cursor:"pointer"}} onClick={e=>{e.stopPropagation();markDayDone(day.d);}}>{doneDays[day.d]?"✓":day.d}</button>
              <div style={{flex:1}}>
                <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:4}}><span style={{color:profile.color,fontSize:9,fontWeight:800,letterSpacing:".08em",textTransform:"uppercase"}}>{profile.shortLabel}</span><div style={{fontSize:13,fontWeight:700,color:DS.text}}>{day.t}</div></div>
                <div style={{fontSize:11,color:DS.textMid,lineHeight:1.5}}>Project: {day.p}</div>
              </div>
              <div style={{alignSelf:"center",display:"flex",alignItems:"center",gap:6,color:profile.color,fontSize:11,fontWeight:700,whiteSpace:"nowrap"}}><Terminal size={14}/> Open lab</div>
            </div>);
            })}
            {!filteredDays.length&&<div className="empty-curriculum">No curriculum days match this search.</div>}
          </div>
        </div>

        <section className="curriculum-review">
          <div className="review-heading">
            <div className="review-icon"><GraduationCap size={20}/></div>
            <div>
              <span>TEACHER CURRICULUM REVIEW</span>
              <h3>Strong core roadmap, with six recommended depth modules</h3>
              <p>The 168 days provide broad DevSecOps coverage. These additions address areas that need more repetition or production-level depth before job readiness.</p>
            </div>
          </div>
          <div className="supplement-grid">
            {CURRICULUM_SUPPLEMENTS.map((item,index)=>(
              <article key={item.title}>
                <div><span>{String(index+1).padStart(2,"0")}</span><small>{item.track}</small></div>
                <h4>{item.title}</h4>
                <p>{item.reason}</p>
                <strong><ShieldCheck size={13}/>{item.outcome}</strong>
              </article>
            ))}
          </div>
        </section>

        {/* INFO BOX */}
        <div style={{background:`${DS.blue}15`,border:`1px solid ${DS.blue}33`,borderRadius:12,padding:16,marginBottom:28}}>
          <div style={{color:DS.blue,fontWeight:700,fontSize:13,marginBottom:6}}>Full multi-tool curriculum connected</div>
          <div style={{color:DS.textMid,fontSize:12,lineHeight:1.6}}>All 168 days are available with browser-based practice for Linux, Git, Docker, Kubernetes, Helm, Istio, AWS, Azure, Terraform, DevSecOps security, SRE, MLOps, and platform engineering. These environments are safe simulations and never change real infrastructure.</div>
        </div>

        {/* FOOTER */}
        <footer style={{paddingTop:24,paddingBottom:24,borderTop:`1px solid ${DS.border}`,display:"flex",flexDirection:"column",gap:14,alignItems:"center",justifyContent:"center",textAlign:"center"}}>
          <div style={{display:"flex",alignItems:"center",gap:8,color:DS.amber,fontSize:13,fontWeight:700}}>
            <span>⚡ DevSecOps Academy</span>
            <span style={{color:DS.border}}>•</span>
            <span style={{color:DS.textMid,fontWeight:400}}>168-Day Open Source Platform</span>
          </div>
          <p style={{color:DS.textMid,fontSize:12,maxWidth:560,lineHeight:1.6,margin:0}}>
            Hands-on micro-projects, safe browser terminal sandboxes, multi-cloud GitOps workflows, and teacher rubrics. Curated and engineered by <strong style={{color:DS.text}}>Hemant Bhadke</strong>.
          </p>
          <div style={{display:"flex",gap:16,fontSize:12,flexWrap:"wrap",justifyContent:"center"}}>
            <a href="https://hemantbhadke.github.io" style={{color:DS.amber,textDecoration:"none",fontWeight:700}}>← Hemant Bhadke Portfolio</a>
            <span style={{color:DS.border}}>•</span>
            <a href="https://github.com/hemantbhadke/devops-lerning-site-opensource" target="_blank" rel="noreferrer" style={{color:DS.textMid,textDecoration:"none"}}>GitHub Repository</a>
            <span style={{color:DS.border}}>•</span>
            <a href="https://www.linkedin.com/in/hemantrbhadke" target="_blank" rel="noreferrer" style={{color:DS.textMid,textDecoration:"none"}}>LinkedIn</a>
          </div>
          <div style={{color:DS.textDim,fontSize:10,fontFamily:"'Fira Code',monospace"}}>
            © {new Date().getFullYear()} Hemant Bhadke · Open Source MIT License
          </div>
        </footer>
      </div>
    </div>
  );
}
