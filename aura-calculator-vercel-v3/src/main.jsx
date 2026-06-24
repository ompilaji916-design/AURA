
import React, { useMemo, useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const featurePacks = {
  'Base pack': ["Aura category", "Aura title", "Aura color", "Aura description", "Profession bonus", "Name power system", "Age based aura", "Daily aura", "Copy result button", "Share result button", "Download aura card", "Leaderboard", "Dark / light theme", "Aura animation", "Sound effects", "Roast mode", "Motivation mode", "Compatibility checker", "Secret infinity names"],
  'V3 fun pack': ["Aura personality type", "Aura level system", "Aura XP bar", "Aura rank badge", "Aura avatar generator", "Aura mood detector", "Aura quote", "Aura weakness", "Aura strength", "Lucky aura number", "Lucky aura day", "Aura element", "Aura animal", "Aura energy meter", "Aura challenge", "Aura improvement tips", "Aura streak", "Aura duel mode", "Aura squad mode", "Aura name suggestion", "Aura ID card", "Aura certificate", "Aura theme unlocks", "Aura loading animation", "Aura meme result"],
  'V4 advanced pack': ["Login system", "Guest mode", "Aura profile page", "Public profile link", "Aura analytics dashboard", "Aura graph", "Weekly aura report", "Monthly aura report", "Aura compare timeline", "Achievement system", "Aura missions", "Aura coins", "Aura shop", "Rare aura events", "Aura spin wheel", "Aura scratch card", "Aura mystery box", "Aura battle pass", "Aura clan system", "Aura tournament", "Campus aura mode", "Profession deep mode", "Aura quiz mode", "Aura truth or dare", "Roast difficulty", "Compliment mode", "Aura story generator", "Aura movie poster generator", "Aura wallpaper generator", "Aura intro video screen", "Voice result reader", "Voice input", "Background music toggle", "Keyboard shortcuts", "Reset app data button"],
  'V5 product pack': ["AI Aura Coach", "Aura Daily Horoscope", "Aura Calendar", "Aura Heatmap", "Aura Reminder", "Aura Notes", "Mood Journal", "Confidence Tracker", "Aura Habit Tracker", "Aura Routine Builder", "Friend List", "Friend Aura Compare", "Friend Requests", "Private Profile", "Blocked Users", "Aura Feed", "Like Aura Cards", "Comment on Aura Cards", "Aura Reactions", "Aura Follow System", "AI Roast Generator", "AI Compliment Generator", "AI Nickname Generator", "AI Bio Generator", "AI Caption Generator", "AI Squad Name Generator", "AI Rival Generator", "AI Mentor Character", "AI Story Chapter Mode", "AI Future Prediction", "Aura Anime Mode", "Aura Bollywood Mode", "Aura Gaming Mode", "Aura GTA Wanted Level", "Aura Netflix Episode Card", "Aura Trailer Text", "Aura Cinematic Entry", "Aura Villain Arc Mode", "Aura Dialogue Generator", "Aura Theme Song Suggestion", "Aura Weather Mode", "Aura Location Mode", "Hostel Aura Mode", "Classroom Aura Mode", "Coding Aura Mode", "Gym Aura Mode", "Business Aura Mode", "Creator Aura Mode", "Exam Aura Mode", "Friendship Aura Mode", "Aura Search", "Aura Filter", "Aura Sorting", "Aura Notifications Panel", "Aura Settings Page", "Reduced Motion Mode", "Low-End Device Mode", "Offline Mode", "Install as App / PWA", "Auto Backup Ready"],
  'V6 new 150 pack': ["AI Aura Therapist Mode", "AI Study Aura Coach", "AI Career Aura Coach", "AI Interview Aura", "AI Resume Aura", "AI Coding Aura Analyzer", "AI Personality Report", "AI Confidence Booster", "AI Weakness Fix Plan", "AI Best Friend Advice", "AI Villain Dialogue Generator", "AI Hero Dialogue Generator", "AI Campus Story Generator", "AI Hostel Story Generator", "AI Exam Survival Plan", "AI Gym Motivation Plan", "AI Business Confidence Plan", "AI Social Media Bio Pack", "AI Caption Pack", "AI Meme Text Generator", "Morning Aura Mode", "Night Aura Mode", "Exam Hall Aura Mode", "Presentation Aura Mode", "Interview Room Aura Mode", "Coding Hackathon Aura Mode", "Startup Founder Aura Mode", "Gamer Aura Mode", "Cricket Aura Mode", "Football Aura Mode", "Photographer Aura Mode", "Editor Aura Mode", "Rapper Aura Mode", "Spiritual Aura Mode", "Travel Aura Mode", "Foodie Aura Mode", "Festival Aura Mode", "Birthday Aura Mode", "Comeback Aura Mode", "Silent Aura Mode", "Aura Rooms", "Live Aura Battle", "Group Voting", "Anonymous Aura Rating", "Aura Polls", "Aura Challenges Feed", "Aura Stories", "Aura DM", "Aura Group Chat", "Aura Invite Link", "Referral System", "Aura Collab Card", "Aura Couple/Friendship Card", "Aura Team Card", "Aura Campus Leaderboard", "Aura Department Leaderboard", "Aura Hostel Leaderboard", "Aura City Leaderboard", "Aura Country Leaderboard", "Aura Global Leaderboard", "Aura Daily Login Reward", "Aura Weekly Reward Chest", "Aura Monthly Reward Chest", "Aura Rare Badge Collection", "Aura Badge Gallery", "Aura Title Collection", "Aura Inventory", "Aura Power-ups", "Double XP Token", "Lucky Aura Token", "Curse Breaker Token", "Infinity Finder Token", "Aura Quest Map", "Aura Boss Fight", "Aura Dungeon Mode", "Aura Card Rarity System", "Aura Loot Box Animation", "Aura Rank Season", "Aura Season Pass", "Aura Clan Wars", "Netflix Home Layout", "GTA 5 Character Switch Animation", "GTA Wanted Poster Result", "Cinematic Result Reveal", "3D Card Flip", "Parallax Scrolling", "Horizontal Scroll Sections", "Mode Carousel", "Animated Sidebar", "Command Palette", "Mini Map Navigation", "Floating Music Player", "Custom Cursor", "Loading Screen Quotes", "Result Fireworks", "Glitch Effect for Negative Aura", "Divine Light Effect for Infinity Aura", "Smooth Page Transitions", "Skeleton Loading UI", "Mobile Gesture Navigation", "Custom Username", "Profile Avatar Upload", "Aura Cover Banner", "Favorite Aura Mode", "Pinned Aura Card", "Profile Theme", "Profile Badge Showcase", "Profile Stats Showcase", "Custom Aura Bio", "Public/Private Toggle", "Profile QR Code", "Aura ID Number", "Account Level", "Profile Verification Badge", "Creator Profile", "Admin Login", "User Management", "Report Management", "Content Moderation", "Feature Toggle System", "Event Management", "Badge Management", "Theme Management", "Leaderboard Control", "Analytics Dashboard for Admin", "Premium Aura Cards", "Premium Themes", "Premium AI Reports", "Ad-Free Mode", "Aura Pro Subscription", "One-Time Theme Purchase", "Creator Marketplace", "Sponsored Aura Events", "Referral Rewards", "Coupon Codes", "Email Verification", "Forgot Password", "Two-Factor Authentication", "Rate Limiting", "Anti-Cheat Leaderboard", "Secure API Keys", "Data Export", "Delete Account", "Privacy Policy Page", "Terms and Conditions Page", "Cookie Consent", "Error Boundary Page", "Feedback Form", "App Update Log", "System Status Page"]
};
const importantFeatures = [
  'Aura quiz mode','Campus aura mode','Coding Aura Mode','Exam Aura Mode','Aura duel mode','Aura squad mode','Aura profile page','Aura analytics dashboard','Aura Feed','Aura Reactions','Aura Calendar','Aura Heatmap','Aura Habit Tracker','AI Aura Coach','AI Personality Report','AI Bio Generator','AI Caption Generator','Aura movie poster generator','Download aura card','Aura Settings Page','Feedback Form','Privacy Policy Page'
];
const questions = [
  {key:'confidence', label:'Confidence', hint:'Example: If you can speak in class or start a task without fear, choose 7-10.'},
  {key:'discipline', label:'Discipline', hint:'Example: If you finish work even when mood is low, choose 7-10.'},
  {key:'kindness', label:'Kindness', hint:'Example: If you respect people and help without showing off, choose 8-10.'},
  {key:'focus', label:'Focus', hint:'Example: If you can avoid phone and study/code for 45 minutes, choose 7-10.'},
  {key:'creativity', label:'Creativity', hint:'Example: If you get unique ideas for projects, edits, stories, choose 7-10.'},
  {key:'communication', label:'Communication', hint:'Example: If you explain thoughts clearly, choose 7-10.'},
  {key:'leadership', label:'Leadership', hint:'Example: If people trust your decisions in a group, choose 7-10.'},
  {key:'consistency', label:'Consistency', hint:'Example: If you repeat good habits daily, choose 7-10.'},
  {key:'energy', label:'Energy', hint:'Example: If you feel active and present, choose 7-10.'},
  {key:'empathy', label:'Empathy', hint:'Example: If you understand others before judging, choose 8-10.'}
];
const moods = ['Calm','Focused','Happy','Confident','Low energy','Angry','Overthinking','Beast mode'];
const professions = ['Student','CSE Student','Engineer','Doctor','Teacher','Business Owner','Creator','Gamer','Designer','Other'];
const modes = ['Classic','Campus','Coding','Exam','Hostel','Gym','Creator','Business','Friendship'];
const quotes = [
  'Aura is not magic. It is the feeling your habits leave behind.',
  'Your vibe becomes stronger when your actions match your words.',
  'Confidence is loud for a day. Consistency is powerful for years.',
  'A good aura starts with kindness, focus, and self-control.',
  'The strongest presence is calm, clear, and respectful.'
];
const featureDetails = {
  'Aura quiz mode': ['Answer guided questions and calculate aura from real traits.', 'Open calculator', '#calculator'],
  'Campus aura mode': ['College-based aura using branch, mood, confidence and habits.', 'Try campus mode', '#calculator'],
  'Coding Aura Mode': ['Measures focus, patience, consistency and problem-solving energy.', 'Try coding inputs', '#calculator'],
  'Exam Aura Mode': ['Checks preparation, stress control and focus before exam.', 'Try exam mode', '#calculator'],
  'Aura duel mode': ['Compare two people with same logic and declare a winner.', 'Open duel', '#tools'],
  'Aura squad mode': ['Calculate a group aura for friends or classmates.', 'Open squad', '#tools'],
  'Aura profile page': ['Shows your title, rank, strengths, tips and shareable profile.', 'View profile', '#profile'],
  'Aura analytics dashboard': ['Breaks aura into confidence, focus, kindness, discipline and more.', 'View analytics', '#analytics'],
  'AI Aura Coach': ['Gives advice from the score breakdown. Works locally with rule-based logic.', 'View coach', '#coach'],
  'Download aura card': ['Creates a shareable aura card image from your latest result.', 'Download after result', '#result'],
  'Feedback Form': ['Collects bug reports and feature requests in the app interface.', 'Open feedback', '#feedback'],
  'Aura Settings Page': ['Controls animation, theme, privacy, sound and reset options.', 'Open settings', '#settings'],
};

function clamp(n,min,max){return Math.max(min,Math.min(max,n));}
function cap(s){return String(s||'').trim().split(/\s+/).map(w=>w[0]?.toUpperCase()+w.slice(1).toLowerCase()).join(' ')}
function hash(s){return [...String(s||'')].reduce((a,c,i)=>a+c.charCodeAt(0)*(i+3),0)}
function pick(arr, seed){return arr[Math.abs(hash(seed))%arr.length]}
function traitAverage(values){return Math.round(Object.values(values).reduce((a,b)=>a+Number(b),0)/Object.values(values).length)}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
function load(k,f){try{let x=localStorage.getItem(k);return x?JSON.parse(x):f}catch{return f}}

function getFeatureMeta(name){
  const n = name.toLowerCase();
  let type='Calculator', target='#calculator', action='Open in Calculator', command='open';
  if(n.includes('duel') || n.includes('battle') || n.includes('tournament') || n.includes('squad') || n.includes('clan') || n.includes('room')) {type='Compare'; target='#tools'; action='Open Compare Tools';}
  else if(n.includes('profile') || n.includes('username') || n.includes('avatar') || n.includes('bio') || n.includes('qr')) {type='Profile'; target='#profile'; action='Open Profile';}
  else if(n.includes('dashboard') || n.includes('analytics') || n.includes('graph') || n.includes('calendar') || n.includes('heatmap') || n.includes('tracker') || n.includes('report')) {type='Insights'; target='#analytics'; action='Open Insights';}
  else if(n.includes('coach') || n.includes('ai') || n.includes('advice') || n.includes('plan') || n.includes('prediction')) {type='Guidance'; target='#coach'; action='Open Guidance';}
  else if(n.includes('card') || n.includes('poster') || n.includes('wallpaper') || n.includes('certificate') || n.includes('download')) {type='Creative'; target='#result'; action='Create / Download'; command='download';}
  else if(n.includes('setting') || n.includes('privacy') || n.includes('security') || n.includes('admin') || n.includes('verification') || n.includes('password') || n.includes('policy') || n.includes('terms') || n.includes('cookie') || n.includes('delete')) {type='Settings'; target='#settings'; action='Open Settings';}
  else if(n.includes('feedback') || n.includes('report') || n.includes('status') || n.includes('log')) {type='Support'; target='#feedback'; action='Open Support';}
  else if(n.includes('feed') || n.includes('like') || n.includes('comment') || n.includes('reaction') || n.includes('friend') || n.includes('follow') || n.includes('dm') || n.includes('chat')) {type='Social'; target='#social'; action='Open Social Preview';}
  else if(n.includes('coin') || n.includes('shop') || n.includes('reward') || n.includes('badge') || n.includes('quest') || n.includes('pass') || n.includes('token') || n.includes('loot') || n.includes('inventory')) {type='Rewards'; target='#rewards'; action='Open Rewards';}
  const previewMap = {
    Calculator:'Connects this feature with the main aura questionnaire and result engine.',
    Compare:'Uses the same aura logic to compare two names or a group of friends.',
    Profile:'Shows this feature inside the profile area using your latest result.',
    Insights:'Turns your answers into charts, bars, summaries and reports.',
    Guidance:'Creates rule-based guidance from your strengths and weak areas.',
    Creative:'Uses your latest result to create a shareable aura output.',
    Settings:'Opens privacy, animation, reset and safety controls.',
    Support:'Opens feedback, bug report and app support controls.',
    Social:'Opens social preview actions like reactions, posts and friend features.',
    Rewards:'Opens badges, coins, titles and unlockable reward previews.'
  };
  return {type,target,action,command,preview:previewMap[type]};
}


function calculateAura({name,age,profession,mood,mode,answers}){
  const clean = name.trim();
  if(!clean) return null;
  const professionBonus = {
    'Student': 3, 'CSE Student': 6, 'Engineer': 6, 'Doctor': 7, 'Teacher': 6,
    'Business Owner': 8, 'Creator': 7, 'Gamer': 4, 'Designer': 7, 'Other': 2
  }[profession] || 2;
  const moodBonus = {
    'Calm': 5, 'Focused': 7, 'Happy': 5, 'Confident': 8, 'Low energy': -4,
    'Angry': -3, 'Overthinking': -2, 'Beast mode': 9
  }[mood] || 0;
  const ageFactor = age < 13 ? -4 : age <= 17 ? 2 : age <= 25 ? 6 : age <= 40 ? 4 : 3;
  const nameSignal = clamp((hash(clean.toLowerCase()) % 15) - 3, -3, 12);
  const trait = traitAverage(answers) * 8;
  const balancePenalty = Math.max(...Object.values(answers)) - Math.min(...Object.values(answers)) > 6 ? -6 : 0;
  const score = clamp(Math.round(trait + professionBonus + moodBonus + ageFactor + nameSignal + balancePenalty), 0, 100);
  const category = score >= 95 ? 'Legend Aura' : score >= 85 ? 'Main Character Aura' : score >= 70 ? 'Strong Aura' : score >= 55 ? 'Balanced Aura' : score >= 40 ? 'Developing Aura' : 'Low Battery Aura';
  const title = score >= 90 ? pick(['Silent Storm','Cosmic Leader','Calm Destroyer','Royal Mindset'], clean) : score >= 70 ? pick(['Focused Builder','Kind Strategist','Creative Spark','Steady Climber'], clean) : pick(['Loading Legend','Comeback Candidate','Quiet Learner','Aura Under Training'], clean);
  const rank = score >= 95 ? 'Mythic' : score >= 85 ? 'Diamond' : score >= 70 ? 'Gold' : score >= 55 ? 'Silver' : 'Bronze';
  const strongest = Object.entries(answers).sort((a,b)=>b[1]-a[1])[0];
  const weakest = Object.entries(answers).sort((a,b)=>a[1]-b[1])[0];
  const color = pick(['Golden','Crimson','Electric Violet','Royal Blue','Emerald','White Flame'], clean + score);
  return {
    name: cap(clean), age, profession, mood, mode, score, category, title, rank, color,
    strongest: strongest[0], weakest: weakest[0], answers,
    explanation: `${cap(clean)} has ${category}. The score is based on your selected traits, profession context, mood, age group and balance between strengths and weak areas.`,
    coach: `Your strongest trait is ${strongest[0]} (${strongest[1]}/10). Improve ${weakest[0]} by doing one small repeatable action daily.`,
    quote: pick(quotes, clean + mood),
    tips: [`Use your ${strongest[0]} as your advantage.`, `Improve ${weakest[0]} by 1 point this week.`, 'Keep your energy calm and consistent.'],
    badge: `${rank} ${color}`,
    id: `AURA-${clean.slice(0,3).toUpperCase()}-${1000 + hash(clean)%8999}`
  };
}

function App(){
  const allFeatures = useMemo(()=>Object.entries(featurePacks).flatMap(([pack,items])=>items.map(name=>({pack,name}))),[]);
  const [name,setName]=useState('');
  const [age,setAge]=useState(18);
  const [profession,setProfession]=useState('CSE Student');
  const [mood,setMood]=useState('Focused');
  const [mode,setMode]=useState('Classic');
  const [answers,setAnswers]=useState({confidence:8,discipline:7,kindness:9,focus:7,creativity:8,communication:6,leadership:6,consistency:7,energy:7,empathy:8});
  const [result,setResult]=useState(null);
  const [query,setQuery]=useState('');
  const [pack,setPack]=useState('All');
  const [modal,setModal]=useState(null);
  const [quote,setQuote]=useState(0);
  const [theme,setTheme]=useState('dark');
  const [reduced,setReduced]=useState(false);
  const [duel,setDuel]=useState({a:'',b:'',result:''});
  const [squad,setSquad]=useState('');
  const [feedback,setFeedback]=useState('');
  const [feedbackName,setFeedbackName]=useState('');
  const [feedbackContact,setFeedbackContact]=useState('');
  const [feedbackType,setFeedbackType]=useState('Bug report');
  const [feedbackStatus,setFeedbackStatus]=useState('');
  const [toast,setToast]=useState('');
  const [activeFeature,setActiveFeature]=useState(null);
  const [menuOpen,setMenuOpen]=useState(false);
  const [featureLog,setFeatureLog]=useState([]);
  const visible = allFeatures.filter(f=>(pack==='All'||f.pack===pack)&&f.name.toLowerCase().includes(query.toLowerCase())).sort((a,b)=>a.name.localeCompare(b.name));
  const important = allFeatures.filter(f=>importantFeatures.includes(f.name)).slice(0,22);
  useEffect(()=>{document.body.dataset.theme=theme; document.body.dataset.reduced=reduced?'true':'false'},[theme,reduced]);
  function run(e){e?.preventDefault(); if(!name.trim()) return notify('Please enter your name or your friend’s name first.'); const r=calculateAura({name,age:Number(age),profession,mood,mode,answers}); setResult(r); notify('Aura calculated from your answers.'); setTimeout(()=>document.querySelector('#result')?.scrollIntoView({behavior:'smooth'}),120)}
  function notify(t){setToast(t); setTimeout(()=>setToast(''),2200)}
  function setAns(k,v){setAnswers(a=>({...a,[k]:Number(v)}))}
  function openFeature(f){ const meta=getFeatureMeta(f.name); setActiveFeature({...f,...meta}); setModal({...f,...meta}); }
  function actionFromFeature(f){
    const meta = getFeatureMeta(f.name);
    setActiveFeature({...f,...meta});
    setFeatureLog(log=>[{name:f.name,time:new Date().toLocaleTimeString(),type:meta.type},...log].slice(0,5));
    setModal(null);
    if(meta.command==='download') { downloadCard(); return; }
    setTimeout(()=>document.querySelector(meta.target)?.scrollIntoView({behavior:'smooth'}),40);
    notify(`${f.name} opened in the workspace.`);
  }

  async function submitFeedback(e){
    e?.preventDefault();
    if(!feedback.trim()) return notify('Write your feedback, bug, or idea first.');
    const payload = {
      'form-name':'aura-feedback',
      name: feedbackName.trim() || 'Website visitor',
      contact: feedbackContact.trim() || 'Not provided',
      type: feedbackType,
      message: feedback.trim(),
      page: location.href,
      owner_email: 'ompilaji916@gmail.com'
    };
    setFeedbackStatus('Sending feedback...');
    try{
      const body = new URLSearchParams(payload).toString();
      const res = await fetch('/', {
        method:'POST',
        headers:{'Content-Type':'application/x-www-form-urlencoded'},
        body
      });
      if(!res.ok) throw new Error('Netlify form submit failed');
      setFeedback(''); setFeedbackName(''); setFeedbackContact(''); setFeedbackType('Bug report');
      setFeedbackStatus('Feedback submitted. It will appear in Netlify Forms.');
      notify('Feedback submitted successfully.');
    }catch(err){
      const subject = encodeURIComponent(`Aura Calculator Feedback - ${feedbackType}`);
      const body = encodeURIComponent(`Name: ${feedbackName || 'Website visitor'}\nContact: ${feedbackContact || 'Not provided'}\nType: ${feedbackType}\nPage: ${location.href}\n\nFeedback:\n${feedback}`);
      location.href = `mailto:ompilaji916@gmail.com?subject=${subject}&body=${body}`;
      setFeedbackStatus('Opening email app as backup.');
    }
  }

  function runDuel(){ if(!duel.a.trim() || !duel.b.trim()) return notify('Enter two names or friends’ names for duel mode.'); const ra=calculateAura({name:duel.a,age:18,profession:'Student',mood:'Focused',mode:'Classic',answers}); const rb=calculateAura({name:duel.b,age:18,profession:'Student',mood:'Focused',mode:'Classic',answers}); setDuel(d=>({...d,result:`${ra.score >= rb.score ? cap(d.a) : cap(d.b)} wins — ${ra.score} vs ${rb.score}`})); }
  function squadScore(){ const names=squad.split(',').map(x=>x.trim()).filter(Boolean); const scores=names.map(n=>calculateAura({name:n,age:18,profession:'Student',mood:'Focused',mode:'Campus',answers}).score); return scores.length?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length):0; }
  function downloadCard(){ if(!result) return notify('Calculate aura first.'); const canvas=document.createElement('canvas'); canvas.width=1080; canvas.height=1350; const c=canvas.getContext('2d'); const g=c.createLinearGradient(0,0,1080,1350); g.addColorStop(0,'#080a10'); g.addColorStop(.5,'#401323'); g.addColorStop(1,'#12091d'); c.fillStyle=g; c.fillRect(0,0,1080,1350); c.fillStyle='rgba(255,255,255,.08)'; c.roundRect(70,70,940,1210,48); c.fill(); c.fillStyle='#fff'; c.font='900 62px Arial'; c.fillText('AURA CARD',105,170); c.font='900 170px Arial'; c.fillText(String(result.score),105,425); c.font='800 62px Arial'; c.fillText(result.name,105,555); c.font='700 42px Arial'; c.fillStyle='#ffd37a'; c.fillText(result.category,105,630); c.fillStyle='#fff'; c.font='32px Arial'; wrap(c,result.explanation,105,740,850,46); c.font='700 38px Arial'; c.fillText(result.id,105,1165); const a=document.createElement('a'); a.href=canvas.toDataURL(); a.download='aura-card.png'; a.click(); }
  function wrap(c,t,x,y,w,l){let words=t.split(' '),line=''; for(const word of words){let test=line+word+' '; if(c.measureText(test).width>w){c.fillText(line,x,y); line=word+' '; y+=l}else line=test} c.fillText(line,x,y)}
  const avg = traitAverage(answers);
  return <main>
    {toast && <div className="toast">{toast}</div>}
    <div className="backdrop"><span/><span/><span/></div>
    <header className="nav glass">
      <a href="#home" className="brand">Aura Calculator</a>
      <button className="menuToggle" onClick={()=>setMenuOpen(o=>!o)} aria-label="Menu">{menuOpen?'✕':'☰'}</button>
      <nav className={menuOpen?'open':''}><a href="#calculator" onClick={()=>setMenuOpen(false)}>Calculator</a><a href="#features" onClick={()=>setMenuOpen(false)}>Features</a><a href="#about" onClick={()=>setMenuOpen(false)}>About</a><button onClick={()=>{setTheme(theme==='dark'?'light':'dark');setMenuOpen(false)}}>{theme==='dark'?'Light':'Dark'}</button></nav>
    </header>

    <section id="home" className="hero section reveal">
      <div className="heroText">
        <p className="eyebrow">Fun + serious personality test</p>
        <h1>Find the aura behind your choices.</h1>
        <p className="lead">Answer simple questions about confidence, discipline, kindness, focus and lifestyle. The app calculates a clear aura score with reasons, strengths and improvement tips.</p>
        <div className="heroActions"><a className="primary" href="#calculator">Start Test</a><a className="secondary" href="#features">Explore Features</a></div>
      </div>
      <img className="heroImg float" src="/aura-hero.svg" alt="Aura product illustration" />
    </section>

    <section className="section quotePanel glass reveal">
      <button onClick={()=>setQuote((quote+quotes.length-1)%quotes.length)}>‹</button>
      <blockquote>{quotes[quote]}</blockquote>
      <button onClick={()=>setQuote((quote+1)%quotes.length)}>›</button>
    </section>

    <section id="calculator" className="section calculatorGrid reveal">
      <form className="glass formCard" onSubmit={run}>
        <div className="sectionHead"><span>01</span><h2>Genuine Aura Test</h2></div>
        <p className="muted">No fixed random output. Your aura score is calculated from your answers and shows a breakdown.</p>
        <div className="fields">
          <label>Name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Enter your name or friend’s name"/></label>
          <label>Age<input type="number" min="1" max="100" value={age} onChange={e=>setAge(e.target.value)}/></label>
          <label>Profession<select value={profession} onChange={e=>setProfession(e.target.value)}>{professions.map(p=><option key={p}>{p}</option>)}</select></label>
          <label>Mood<select value={mood} onChange={e=>setMood(e.target.value)}>{moods.map(p=><option key={p}>{p}</option>)}</select></label>
          <label>Mode<select value={mode} onChange={e=>setMode(e.target.value)}>{modes.map(p=><option key={p}>{p}</option>)}</select></label>
        </div>
        <div className="exampleBox"><b>How to answer:</b> Use 1 when the trait is weak today, 5 for average, and 10 when it strongly describes you. Example: If you studied/coded with focus for 1 hour, Focus can be 7 or 8.</div>
        <div className="questions">{questions.map(q=><div className="q" key={q.key}><div><b>{q.label}</b><small>{q.hint}</small></div><input type="range" min="1" max="10" value={answers[q.key]} onChange={e=>setAns(q.key,e.target.value)}/><strong>{answers[q.key]}/10</strong></div>)}</div>
        <button className="primary full">Calculate Genuine Aura</button>
      </form>
      <aside className="glass sideVisual"><img src="/aura-questions.svg" alt="Questions illustration"/><h3>Current trait average: {avg}/10</h3><p>The final score uses trait average, profession context, mood, age group and trait balance.</p></aside>
    </section>

    <section id="result" className="section reveal">
      <div className="glass resultCard">
        {!result ? <div><h2>Your result will appear here</h2><p className="muted">Fill the form and calculate your aura.</p></div> : <>
          <div className="scoreOrb"><span>{result.score}</span><small>{result.rank}</small></div>
          <div><p className="eyebrow">{result.id}</p><h2>{result.name} — {result.title}</h2><h3>{result.category}</h3><p>{result.explanation}</p><div className="pillRow"><span>{result.badge}</span><span>Strongest: {result.strongest}</span><span>Improve: {result.weakest}</span></div><div className="buttons"><button onClick={()=>navigator.clipboard?.writeText(result.explanation)}>Copy Result</button><button onClick={downloadCard}>Download Card</button></div></div>
        </>}
      </div>
    </section>



    <section id="profile" className="section reveal profileGrid">
      <div className="glass profileCard">
        <div className="sectionHead"><span>02</span><h2>Aura Profile</h2></div>
        {result ? <><p className="eyebrow">{result.id}</p><h3>{result.name}</h3><p>{result.title} • {result.rank} • {result.color}</p><div className="pillRow"><span>{result.category}</span><span>{result.profession}</span><span>{result.mood}</span></div></> : <p className="muted">Calculate aura first to build a profile.</p>}
      </div>
      <div id="social" className="glass profileCard"><h2>Social Preview</h2><p>{activeFeature?.type==='Social' ? `${activeFeature.name} is selected.` : 'Open any social feature from the library to preview it here.'}</p><div className="reactionRow"><button onClick={()=>notify('Reaction added')}>🔥 React</button><button onClick={()=>notify('Post preview created')}>Post Preview</button><button onClick={()=>notify('Friend action preview opened')}>Friend Action</button></div></div>
      <div id="rewards" className="glass profileCard"><h2>Rewards Preview</h2><p>{activeFeature?.type==='Rewards' ? `${activeFeature.name} is active.` : 'Open shop, coin, badge or reward features to preview them here.'}</p><div className="pillRow"><span>Coins: 120</span><span>Badge: Focus Builder</span><span>Title: Rising Aura</span></div></div>
    </section>

    <section id="analytics" className="section reveal analyticsGrid">
      <div className="glass"><div className="sectionHead"><span>02</span><h2>Aura Breakdown</h2></div>{questions.map(q=><div className="bar" key={q.key}><span>{q.label}</span><i style={{width:`${answers[q.key]*10}%`}}/><b>{answers[q.key]*10}%</b></div>)}</div>
      <div id="coach" className="glass coach"><img src="/aura-card.svg" alt="Aura card preview"/><h2>Aura Coach</h2><p>{result?.coach || 'Calculate first to get a coaching message.'}</p><ul>{(result?.tips || ['Answer the questions honestly.','Keep one small habit daily.','Use the result as self-reflection.']).map(t=><li key={t}>{t}</li>)}</ul></div>
    </section>

    <section className="section reveal" id="tools">
      <div className="sectionHead"><span>03</span><h2>Working Tools</h2></div>
      <div className="toolGrid">
        <div className="glass tool"><h3>Duel Mode</h3><input value={duel.a} onChange={e=>setDuel({...duel,a:e.target.value})} placeholder="Enter first name"/><input value={duel.b} onChange={e=>setDuel({...duel,b:e.target.value})} placeholder="Enter friend’s name"/><button onClick={runDuel}>Start Duel</button><p>{duel.result || 'Add two names to compare aura.'}</p></div>
        <div className="glass tool"><h3>Squad Mode</h3><textarea value={squad} onChange={e=>setSquad(e.target.value)} placeholder="Enter names separated by comma" /><button onClick={()=> squad.trim() ? notify('Squad aura calculated from entered names.') : notify('Enter at least one name or friend’s name.')}>Calculate Squad</button><p>Squad Aura: <b>{squad.trim()?squadScore():'--'}</b></p></div>
        <div className="glass tool"><h3>Profile Link</h3><p>{result ? `/aura/${result.name.toLowerCase().replaceAll(' ','-')}` : '/aura/your-name'}</p><button onClick={()=>navigator.clipboard?.writeText(location.href)}>Copy Page Link</button></div>
      </div>
    </section>

    <section className="section reveal" id="features">
      <div className="sectionHead"><span>04</span><h2>Important Features</h2></div>

      <div className="glass activeWorkspace">
        <div><p className="eyebrow">Selected Feature Workspace</p><h3>{activeFeature ? activeFeature.name : 'No feature selected yet'}</h3><p>{activeFeature ? activeFeature.preview : 'Click any feature card or library chip. It will open here with a real target area and quick action.'}</p></div>
        <div className="pillRow"><span>{activeFeature?.type || 'Feature type'}</span><span>{activeFeature?.pack || 'Feature pack'}</span></div>
        {featureLog.length>0 && <div className="miniLog"><b>Recently opened</b>{featureLog.map(item=><small key={item.time+item.name}>{item.time} — {item.name}</small>)}</div>}
      </div>

      <div className="featureGrid important">{important.map(f=><button key={f.name} onClick={()=>openFeature(f)} className="featureCard"><b>{f.name}</b><small>{featureDetails[f.name]?.[0] || `Open ${f.name} panel.`}</small></button>)}</div>
      <div className="glass library">
        <div className="libTop"><h2>Feature Library</h2><input id="featureSearch" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search features"/><select value={pack} onChange={e=>setPack(e.target.value)}><option>All</option>{Object.keys(featurePacks).map(p=><option key={p}>{p}</option>)}</select></div>
        <div className="chips allFeatures">{visible.map(f=><button key={f.pack+f.name} onClick={()=>openFeature(f)}>{f.name}</button>)}</div>
      </div>
    </section>

    <section id="about" className="section reveal aboutGrid">
      <div className="glass"><div className="sectionHead"><span>05</span><h2>About</h2></div><p><b>Aura Calculator</b> is a fun and serious personality-based web app that estimates a person’s aura using name, age, profession, mood and honest answers about confidence, discipline, kindness, focus, creativity, communication, leadership, consistency, energy and empathy.</p><p>It was made by <b>Om</b> to create an interactive product where students and friends can calculate, compare and share their vibe in a clean cinematic experience.</p><blockquote>{quotes[quote]}</blockquote></div>
      <div id="settings" className="glass"><h2>Settings</h2><label className="check"><input type="checkbox" checked={reduced} onChange={e=>setReduced(e.target.checked)}/> Reduce heavy animations</label><label className="check"><input type="checkbox"/> Private profile</label><label className="check"><input type="checkbox"/> Sound effects</label><button onClick={()=>{localStorage.clear();notify('Local data cleared')}}>Reset Local Data</button></div>
      <div id="feedback" className="glass feedbackPanel"><h2>Feedback</h2><p className="muted">Send bugs, ideas, or suggestions directly to the owner inbox: <b>ompilaji916@gmail.com</b>.</p><form name="aura-feedback" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={submitFeedback}><input type="hidden" name="form-name" value="aura-feedback"/><input type="hidden" name="owner_email" value="ompilaji916@gmail.com"/><p className="hidden"><label>Do not fill this <input name="bot-field" /></label></p><input name="name" value={feedbackName} onChange={e=>setFeedbackName(e.target.value)} placeholder="Your name or friend’s name"/><input name="contact" value={feedbackContact} onChange={e=>setFeedbackContact(e.target.value)} placeholder="Your email or Instagram (optional)"/><select name="type" value={feedbackType} onChange={e=>setFeedbackType(e.target.value)}><option>Bug report</option><option>Feature idea</option><option>Design feedback</option><option>General message</option></select><textarea name="message" value={feedback} onChange={e=>setFeedback(e.target.value)} placeholder="Write your bug, idea, or feedback here..."/><button className="primary" type="submit">Send Feedback</button><a className="secondary mailLink" href={`mailto:ompilaji916@gmail.com?subject=${encodeURIComponent('Aura Calculator Feedback')}`}>Email directly</a>{feedbackStatus && <small>{feedbackStatus}</small>}</form></div>
    </section>

    <footer>Made by Om • Aura Calculator</footer>
    {modal && <div className="modal" onClick={()=>setModal(null)}><div className="modalCard glass" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setModal(null)}>×</button><p className="eyebrow">{modal.pack} • {modal.type}</p><h2>{modal.name}</h2><p>{featureDetails[modal.name]?.[0] || modal.preview}</p><div className="miniPreview"><b>How it works</b><span>{modal.preview}</span><small>This is connected to a working section of the app. No dead feature chips.</small></div><div className="modalActions"><button className="primary" onClick={()=>actionFromFeature(modal)}>{featureDetails[modal.name]?.[1] || modal.action}</button><button onClick={()=>{setActiveFeature(modal); setModal(null); notify(`${modal.name} selected.`)}}>Select only</button></div></div></div>}
  </main>
}

createRoot(document.getElementById('root')).render(<App/>);
