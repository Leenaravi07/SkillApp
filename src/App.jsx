import {useState,useEffect,useMemo} from 'react'

const sections={
 'School Students':{desc:'Drawing, speaking, memory and sports talents',skills:{Drawing:['Pencil Sketch','Colouring','Painting','Cartoon'],Singing:['Carnatic','Western','Folk'],Dance:['Classical','Western','Folk'],Craft:['Paper Craft','Clay Model'],Quiz:['General Knowledge','Science','Maths'],Sports:['Cricket','Football','Chess','Athletics']}},
 'College Students':{desc:'Technical and communication skills for career',skills:{Coding:['Java','Python','C','C++','JavaScript','React','SQL'],'Web Development':['HTML/CSS','React','UI/UX','Figma'],'Excel / Data':['Excel','Power BI','SQL'],'Public Speaking':['Speech','Debate','Anchoring','Presentation'],Leadership:['Team Lead','Event Organizer','NSS / NCC']}},
 'Job Seekers':{desc:'Practical skills for freshers searching jobs',skills:{Excel:['Basic Excel','Advanced Excel','Pivot Table'],Tally:['Tally Prime','GST','Billing'],'Data Entry':['Typing','Excel Entry'],'Interview Skills':['Self Introduction','HR Questions'],Aptitude:['Maths','Reasoning','Verbal']}},
 'Freelancers':{desc:'Client-ready creative and digital services',skills:{'Logo Design':['Logo','Poster','Banner'],'Video Editing':['Reels','YouTube Video','Ads'],'Content Writing':['Blog','Script','SEO Writing'],Photography:['Portrait','Product','Event']}},
 'General Talents':{desc:'Talents anyone can learn and prove',skills:{Singing:['Carnatic','Western'],Drawing:['Sketch','Painting'],Dance:['Classical','Western'],Sports:['Cricket','Chess','Badminton'],Cooking:['South Indian','Baking'],Yoga:['Basic Yoga','Meditation']}}
}
const names=Object.keys(sections)
const badges=['Verified','Faculty Endorsed','Expert','Top Talent']
const seed=[
 {id:1,name:'Aarav Kumar',section:'College Students',skill:'Coding',sub:'Java',title:'Java Student Management System',desc:'Built complete Java project with login and records.',img:'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',status:'approved',badge:'Faculty Endorsed',verifiedBy:'Dr. Meena',comment:'Clean logic and confident explanation.',score:92,likes:24},
 {id:2,name:'Priya Sharma',section:'College Students',skill:'Public Speaking',sub:'Speech',title:'State Level Speech Winner',desc:'Delivered 7 minute speech on youth and technology.',img:'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800',status:'approved',badge:'Top Talent',verifiedBy:'Prof. Ravi',comment:'Excellent stage confidence.',score:95,likes:31},
 {id:3,name:'Anitha R',section:'School Students',skill:'Drawing',sub:'Painting',title:'District Level Painting',desc:'Water colour painting of village life.',img:'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800',status:'approved',badge:'Top Talent',verifiedBy:'Ms. Kavitha',comment:'Beautiful colour sense.',score:94,likes:28}
]
const seedTasks=[
 {id:1,title:'Build a Login Page',section:'College Students',skill:'Web Development',sub:'React',by:'TechNova',deadline:'3 Days',desc:'Responsive login page with validation.'},
 {id:2,title:'Draw Your School',section:'School Students',skill:'Drawing',sub:'Painting',by:'Ms. Kavitha',deadline:'5 Days',desc:'Draw and colour your school building.'},
 {id:3,title:'Clean Excel Data',section:'Job Seekers',skill:'Excel',sub:'Advanced Excel',by:'Dr. Meena',deadline:'2 Days',desc:'Remove duplicates and create pivot chart.'}
]
const seedOpps=[
 {id:1,title:'Web Development Internship',company:'TechNova',type:'Internship',section:'College Students',skill:'Coding',sub:'React',location:'Remote',desc:'For verified React students.'},
 {id:2,title:'Excel Data Project',company:'DataWorks',type:'Project',section:'Job Seekers',skill:'Excel',sub:'Advanced Excel',location:'Coimbatore',desc:'Monthly sales dashboard work.'},
 {id:3,title:'Drawing Competition',company:'Bright Arts',type:'Competition',section:'School Students',skill:'Drawing',sub:'Painting',location:'School Level',desc:'For verified school drawing talents.'}
]

export default function App(){
 const [user,setUser]=useState(()=>JSON.parse(localStorage.getItem('tv2_user')||'null'))
 const [users,setUsers]=useState(()=>JSON.parse(localStorage.getItem('tv2_users')||'[]'))
 const [posts,setPosts]=useState(()=>JSON.parse(localStorage.getItem('tv2_posts')||JSON.stringify(seed)))
 const [tasks,setTasks]=useState(()=>JSON.parse(localStorage.getItem('tv2_tasks')||JSON.stringify(seedTasks)))
 const [view,setView]=useState('home'),[authMode,setAuthMode]=useState('home'),[role,setRole]=useState('learner')
 const [dark,setDark]=useState(false),[loading,setLoading]=useState(true),[online,setOnline]=useState(navigator.onLine)
 const [errors,setErrors]=useState({}),[show,setShow]=useState(false),[search,setSearch]=useState('')
 const [secF,setSecF]=useState('All'),[skillF,setSkillF]=useState('All'),[tab,setTab]=useState('pending'),[facSec,setFacSec]=useState('All'),[approvedBy,setApprovedBy]=useState('All')
 const [auth,setAuth]=useState({name:'',email:'',password:'',section:'College Students',institution:'',subject:'',company:''})
 const [reset,setReset]=useState({email:'',password:''})
 const [form,setForm]=useState({section:'College Students',skill:'Coding',sub:'Java',title:'',desc:'',img:''})
 const [taskForm,setTaskForm]=useState({title:'',section:'College Students',skill:'Coding',sub:'Java',deadline:'3 Days',desc:''})
 const [verify,setVerify]=useState({})
 useEffect(()=>localStorage.setItem('tv2_user',JSON.stringify(user)),[user])
 useEffect(()=>localStorage.setItem('tv2_users',JSON.stringify(users)),[users])
 useEffect(()=>localStorage.setItem('tv2_posts',JSON.stringify(posts)),[posts])
 useEffect(()=>localStorage.setItem('tv2_tasks',JSON.stringify(tasks)),[tasks])
 useEffect(()=>{const t=setTimeout(()=>setLoading(false),800);const on=()=>setOnline(true),off=()=>setOnline(false);window.addEventListener('online',on);window.addEventListener('offline',off);return()=>{clearTimeout(t);window.removeEventListener('online',on);window.removeEventListener('offline',off)}},[])

 const glass={background:dark?'rgba(255,255,255,.85)':'rgba(255,255,255,.58)',backdropFilter:'blur(18px)',WebkitBackdropFilter:'blur(18px)',border:'1px solid rgba(255,255,255,.75)',boxShadow:'0 18px 45px rgba(30,64,175,.15)',borderRadius:22}
 const btn={padding:'9px 14px',fontSize:13,borderRadius:12,background:'linear-gradient(135deg,#1d4ed8,#0f766e)',color:'#fff',fontWeight:700,border:'none',cursor:'pointer',whiteSpace:'nowrap'}
 const ghost={...btn,background:'rgba(255,255,255,.68)',color:'#0f2a5c',border:'1px solid rgba(255,255,255,.85)'}
 const uploadBtn={...btn,background:'linear-gradient(135deg,#dc2626,#ea580c)',padding:'10px 16px',fontSize:14,boxShadow:'0 10px 25px rgba(220,38,38,.35)'}
 const input={width:'100%',padding:13,borderRadius:12,background:'rgba(255,255,255,.82)',color:'#0f2a5c',border:'1px solid rgba(148,163,184,.5)',marginBottom:12,outline:'none',boxSizing:'border-box'}
 const chip=a=>({padding:'8px 15px',borderRadius:999,background:a?'#1d4ed8':'rgba(255,255,255,.68)',color:a?'#fff':'#0f2a5c',border:'1px solid rgba(255,255,255,.85)',cursor:'pointer',fontWeight:600})
 const tag={background:'rgba(219,234,254,.9)',color:'#1e40af',padding:'4px 10px',borderRadius:999,fontSize:12,fontWeight:700}
 const head={color:dark?'#fff':'#0f2a5c'},sub={color:dark?'#e2e8f0':'#475569'}
 const Err=({f})=>errors[f]?<p style={{color:'#dc2626',fontSize:13,fontWeight:600,margin:'-6px 0 12px'}}>{errors[f]}</p>:null
 const valid=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)
 const skillsOf=s=>Object.keys(sections[s].skills),subsOf=(s,k)=>sections[s].skills[k]||[]
 const isLearner=user?.role==='learner'
 const mySection=isLearner?user.section:null
 const visibleSections=isLearner?[mySection]:names
 const approved=useMemo(()=>posts.filter(p=>p.status==='approved'),[posts]),pending=posts.filter(p=>p.status==='pending')
 const myApproved=isLearner?approved.filter(p=>p.section===mySection):approved
 const myOpps=isLearner?seedOpps.filter(o=>o.section===mySection):seedOpps
 const myTasks=isLearner?tasks.filter(t=>t.section===mySection):tasks
 const exploreSection=isLearner?mySection:secF
 const explore=approved.filter(p=>(exploreSection==='All'||p.section===exploreSection)&&(skillF==='All'||p.skill===skillF)&&(p.name+p.title+p.skill+p.sub+p.section).toLowerCase().includes(search.toLowerCase()))
 const facultyNames=['All',...new Set(approved.map(p=>p.verifiedBy))]
 const facList=posts.filter(p=>p.status===tab&&(facSec==='All'||p.section===facSec)&&(tab!=='approved'||approvedBy==='All'||p.verifiedBy===approvedBy))
 const changeSec=(s,setter,obj)=>{const k=skillsOf(s)[0];setter({...obj,section:s,skill:k,sub:subsOf(s,k)[0]})}
 const changeSkill=(k,setter,obj)=>setter({...obj,skill:k,sub:subsOf(obj.section,k)[0]})
 const openUpload=(section,skill)=>{const k=skill||skillsOf(section)[0];setForm(f=>({...f,section:section,skill:k,sub:subsOf(section,k)[0]}));setView('upload')}

 function register(e){e.preventDefault();const er={};if(!auth.name.trim())er.name='Name is required';if(!valid(auth.email))er.email='Invalid email address';if(auth.password.length<8)er.password='Password must be at least 8 characters';setErrors(er);if(Object.keys(er).length)return;if(users.find(u=>u.email===auth.email))return setErrors({email:'Already registered. Please login.'});const u={...auth,role:role,id:Date.now()};setUsers([...users,u]);setUser(u);setAuthMode('home');setSkillF('All');setView(role==='faculty'?'faculty':role==='company'?'company':'home');alert('Welcome '+u.name)}
 function login(e){e.preventDefault();const er={};if(!valid(auth.email))er.email='Invalid email address';if(!auth.password)er.password='Password is required';setErrors(er);if(Object.keys(er).length)return;const u=users.find(x=>x.email===auth.email&&x.password===auth.password);if(!u)return setErrors({password:'Invalid email or password'});setUser(u);setAuthMode('home');setSkillF('All');setView(u.role==='faculty'?'faculty':u.role==='company'?'company':'home')}
 function forgot(e){e.preventDefault();const er={};if(!valid(reset.email))er.email='Invalid email';else if(!users.find(u=>u.email===reset.email))er.email='Email not registered';if(reset.password.length<8)er.password='Min 8 characters';setErrors(er);if(Object.keys(er).length)return;setUsers(users.map(u=>u.email===reset.email?{...u,password:reset.password}:u));alert('Password changed');setAuthMode('login')}
 function upload(e){e.preventDefault();if(!form.title||!form.desc)return alert('Title and description required');const k=skillsOf(mySection).includes(form.skill)?form.skill:skillsOf(mySection)[0];setPosts([{id:Date.now(),name:user.name,...form,section:mySection,skill:k,sub:subsOf(mySection,k).includes(form.sub)?form.sub:subsOf(mySection,k)[0],img:form.img||'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800',status:'pending',badge:'',verifiedBy:'',comment:'',score:0,likes:0},...posts]);alert('Uploaded and Saved. Waiting for faculty verification.');setForm({section:mySection,skill:k,sub:subsOf(mySection,k)[0],title:'',desc:'',img:''});setView('profile')}
 function photo(e){const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>setForm(x=>({...x,img:r.result}));r.readAsDataURL(f)}

 function Selectors({obj,setter,lock}){
  return (
   <div>
    <label>Section</label>
    {lock?<div style={{...input,fontWeight:700}}>{obj.section}</div>:<select style={input} value={obj.section} onChange={e=>changeSec(e.target.value,setter,obj)}>{names.map(s=><option key={s}>{s}</option>)}</select>}
    <label>Skill</label>
    <select style={input} value={obj.skill} onChange={e=>changeSkill(e.target.value,setter,obj)}>{skillsOf(obj.section).map(s=><option key={s}>{s}</option>)}</select>
    <label>Sub-category</label>
    <select style={input} value={obj.sub} onChange={e=>setter({...obj,sub:e.target.value})}>{subsOf(obj.section,obj.skill).map(s=><option key={s}>{s}</option>)}</select>
   </div>
  )
 }
 function Card({p}){
  return (
   <div style={{...glass,overflow:'hidden'}}>
    <img src={p.img} style={{width:'100%',height:200,objectFit:'cover'}}/>
    <div style={{padding:18}}>
     <div style={{display:'flex',gap:7,flexWrap:'wrap'}}><span style={tag}>{p.section}</span><span style={tag}>{p.skill}</span><span style={tag}>{p.sub}</span></div>
     <h3 style={{margin:'12px 0 4px'}}>{p.title}</h3><p style={{color:'#475569',fontSize:14}}>{p.name}</p><p style={{margin:'9px 0',fontSize:14}}>{p.desc}</p>
     <div style={{background:'rgba(220,252,231,.9)',padding:11,borderRadius:12,fontSize:14}}>Verified by <b>{p.verifiedBy}</b><br/><b style={{color:'#166534'}}>{p.badge} • Score {p.score}/100</b></div>
     <p style={{fontSize:13,color:'#475569',marginTop:9}}>{p.comment}</p>
     <button style={{background:'none',border:'none',color:'#dc2626',fontWeight:700,marginTop:8,cursor:'pointer'}} onClick={()=>setPosts(posts.map(x=>x.id===p.id?{...x,likes:x.likes+1}:x))}>Like ({p.likes})</button>
    </div>
   </div>
  )
 }
 const MySectionOnly=(
  <div>
   <h2 style={{...head,margin:'36px 0 16px'}}>Top Verified Talents - {mySection}</h2>
   {myApproved.length===0?<div style={{...glass,padding:24}}>No verified talents in {mySection} yet.</div>:<div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(310px,1fr))',gap:20}}>{myApproved.slice(0,3).map(p=><Card key={p.id} p={p}/>)}</div>}
   <h2 style={{...head,margin:'36px 0 16px'}}>Internships and Opportunities - {mySection}</h2>
   {myOpps.length===0?<div style={{...glass,padding:24}}>No opportunities for {mySection} yet.</div>:<div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))',gap:18}}>{myOpps.map(o=><div key={o.id} style={{...glass,padding:22}}><span style={tag}>{o.type}</span><h3 style={{margin:'12px 0 5px'}}>{o.title}</h3><p style={{color:'#475569'}}>{o.company} • {o.location}</p><p style={{marginTop:9}}>{o.section} • {o.skill} / {o.sub}</p><p style={{marginTop:8}}>{o.desc}</p></div>)}</div>}
  </div>
 )

 return (
  <div style={{minHeight:'100vh',color:'#0f2a5c',background:dark?'radial-gradient(circle at 8% 5%,rgba(20,184,166,.5),transparent 34%),radial-gradient(circle at 92% 8%,rgba(99,102,241,.55),transparent 36%),radial-gradient(circle at 55% 95%,rgba(37,99,235,.45),transparent 42%),linear-gradient(135deg,#020617,#0f172a 52%,#042f2e)':'radial-gradient(circle at 8% 5%,rgba(45,212,191,.6),transparent 34%),radial-gradient(circle at 92% 8%,rgba(129,140,248,.6),transparent 36%),radial-gradient(circle at 55% 95%,rgba(96,165,250,.5),transparent 42%),linear-gradient(135deg,#e0f2fe,#eef2ff 48%,#ccfbf1)',backgroundAttachment:'fixed'}}>
   <header style={{...glass,margin:12,padding:'12px 16px',display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:10,position:'sticky',top:10,zIndex:20}}>
    <h2 style={{margin:0,fontSize:22}}>Talent<span style={{color:'#0f766e'}}>Verify</span></h2>
    <nav style={{display:'flex',gap:7,flexWrap:'wrap',alignItems:'center'}}>
     <button style={ghost} onClick={()=>setView('home')}>Home</button>
     <button style={ghost} onClick={()=>setView('explore')}>Explore Talents</button>
     <button style={ghost} onClick={()=>setView('learn')}>Learn Skills</button>
     <button style={ghost} onClick={()=>setView('tasks')}>Practical Tasks</button>
     <button style={ghost} onClick={()=>setView('opps')}>Internships</button>
     {isLearner&&<button style={uploadBtn} onClick={()=>openUpload(mySection)}>Upload Skill</button>}
     {isLearner&&<button style={btn} onClick={()=>setView('profile')}>My Profile</button>}
     {user?.role==='faculty'&&<button style={btn} onClick={()=>setView('faculty')}>Verify ({pending.length})</button>}
     {user?.role==='company'&&<button style={btn} onClick={()=>setView('company')}>Company</button>}
     {!user&&<span><button style={ghost} onClick={()=>{setErrors({});setAuthMode('login')}}>Login</button> <button style={btn} onClick={()=>{setErrors({});setAuthMode('register')}}>Sign Up</button></span>}
     {user&&<span><b>{user.name}{mySection?' • '+mySection:''}</b> <button style={{...btn,background:'#dc2626'}} onClick={()=>{setUser(null);setView('home');setSecF('All');setSkillF('All')}}>Logout</button></span>}
    </nav>
   </header>

   {isLearner&&view!=='upload'&&<button style={{position:'fixed',right:22,bottom:24,zIndex:60,...uploadBtn,padding:'15px 22px',borderRadius:999,fontSize:15}} onClick={()=>openUpload(mySection)}>+ Upload Skill</button>}

   <div style={{position:'fixed',top:86,right:18,zIndex:50,display:'flex',padding:4,borderRadius:999,background:'rgba(255,255,255,.65)',backdropFilter:'blur(18px)',border:'1px solid rgba(255,255,255,.8)'}}>
    <button onClick={()=>setDark(false)} style={{border:'none',cursor:'pointer',padding:'7px 15px',borderRadius:999,fontWeight:700,fontSize:13,background:!dark?'#0f2a5c':'transparent',color:!dark?'#fff':'#374151'}}>Light</button>
    <button onClick={()=>setDark(true)} style={{border:'none',cursor:'pointer',padding:'7px 15px',borderRadius:999,fontWeight:700,fontSize:13,background:dark?'#fff':'transparent'}}>Dark</button>
   </div>

   {loading&&<div style={{position:'fixed',inset:0,zIndex:100,display:'flex',alignItems:'center',justifyContent:'center',background:'rgba(224,242,254,.72)',backdropFilter:'blur(10px)'}}><div style={{...glass,padding:'34px 46px',textAlign:'center'}}><div style={{fontSize:44}}>🔄</div><h3>Loading TalentVerify</h3></div></div>}
   {!online&&<div style={{position:'fixed',left:'50%',bottom:24,transform:'translateX(-50%)',zIndex:100,...glass,padding:'16px 26px',background:'rgba(254,226,226,.95)'}}><b style={{color:'#991b1b'}}>📡 No Internet Connection</b></div>}

   {!user&&authMode!=='home'&&<main style={{maxWidth:540,margin:'28px auto',padding:18}}><form style={{...glass,padding:28}} onSubmit={authMode==='register'?register:authMode==='forgot'?forgot:login} noValidate>
    <h2 style={{textAlign:'center'}}>{authMode==='register'?'Create Account':authMode==='forgot'?'Forgot Password':'Welcome Back'}</h2>
    {authMode==='forgot'?<div><input style={input} placeholder="Registered Email" onChange={e=>setReset({...reset,email:e.target.value})}/><Err f="email"/><input style={input} type={show?'text':'password'} placeholder="New Password" onChange={e=>setReset({...reset,password:e.target.value})}/><Err f="password"/><button style={{...btn,width:'100%',padding:12}}>Change Password</button></div>:<div>
    <div style={{display:'flex',gap:8,margin:'18px 0',flexWrap:'wrap'}}>{[['learner','Student'],['faculty','Faculty'],['company','Company']].map(([r,l])=><button type="button" key={r} style={{...ghost,flex:1,background:role===r?'#1d4ed8':'rgba(255,255,255,.68)',color:role===r?'#fff':'#0f2a5c'}} onClick={()=>setRole(r)}>{l}</button>)}</div>
    {authMode==='register'&&<div><input style={input} placeholder="Full Name" onChange={e=>setAuth({...auth,name:e.target.value})}/><Err f="name"/>
    {role==='learner'&&<div><label>Your Section</label><select style={input} value={auth.section} onChange={e=>setAuth({...auth,section:e.target.value})}>{names.map(s=><option key={s}>{s}</option>)}</select><input style={input} placeholder="School / College Name" onChange={e=>setAuth({...auth,institution:e.target.value})}/></div>}
    {role==='faculty'&&<input style={input} placeholder="Subject / Department" onChange={e=>setAuth({...auth,subject:e.target.value})}/>}
    {role==='company'&&<input style={input} placeholder="Company Name" onChange={e=>setAuth({...auth,company:e.target.value})}/>}</div>}
    <input style={input} placeholder="Email" onChange={e=>setAuth({...auth,email:e.target.value})}/><Err f="email"/>
    <div style={{position:'relative'}}><input style={{...input,paddingRight:58}} type={show?'text':'password'} placeholder="Password (min 8)" onChange={e=>setAuth({...auth,password:e.target.value})}/><button type="button" style={{position:'absolute',right:12,top:11,background:'none',border:'none',fontWeight:700,cursor:'pointer'}} onClick={()=>setShow(!show)}>{show?'Hide':'Show'}</button></div><Err f="password"/>
    {authMode==='login'&&<p style={{textAlign:'right'}}><span style={{color:'#1d4ed8',cursor:'pointer'}} onClick={()=>setAuthMode('forgot')}>Forgot Password?</span></p>}
    <button style={{...btn,width:'100%',padding:12}}>{authMode==='register'?'Sign Up':'Login'}</button>
    <p style={{textAlign:'center',marginTop:14}}><span style={{color:'#1d4ed8',cursor:'pointer',fontWeight:700}} onClick={()=>setAuthMode(authMode==='register'?'login':'register')}>{authMode==='register'?'Login':'Sign Up'}</span></p></div>}
   </form></main>}

   {view==='home'&&<main style={{maxWidth:1220,margin:'auto',padding:20}}>
    <section style={{...glass,padding:'52px 34px',textAlign:'center'}}><span style={tag}>VERIFIED SKILLS • REAL OPPORTUNITIES</span>
    <h1 style={{fontSize:48,lineHeight:1.12,margin:'20px auto',maxWidth:850}}>Your skill deserves to be seen, verified, and hired.</h1>
    <p style={{color:'#475569',fontSize:18,maxWidth:760,margin:'auto'}}>{isLearner?'Welcome '+user.name+'. Showing only '+mySection+' details for you.':'School drawing to college coding, TalentVerify shows practical skill through proof, faculty verification and internships.'}</p>
    {isLearner&&<div style={{marginTop:26,display:'flex',gap:10,justifyContent:'center',flexWrap:'wrap'}}><button style={{...uploadBtn,padding:'14px 26px',fontSize:15}} onClick={()=>openUpload(mySection)}>Upload Your Skill</button><button style={{...ghost,padding:'14px 22px'}} onClick={()=>setView('profile')}>My Profile</button></div>}
    <div style={{display:'flex',gap:10,maxWidth:680,margin:'28px auto 0',flexWrap:'wrap'}}><input style={{...input,flex:1,margin:0}} placeholder="Search skill..." value={search} onChange={e=>setSearch(e.target.value)}/><button style={{...btn,padding:'11px 20px'}} onClick={()=>setView('explore')}>Explore Talents</button></div>
    <p style={{marginTop:22,fontWeight:700}}>{myApproved.length} Verified • {pending.length} Waiting • {myTasks.length} Tasks • {myOpps.length} Internships</p></section>
    <h2 style={{...head,margin:'34px 0 16px'}}>{isLearner?'Your Section':'Choose Your Section'}</h2>
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(205px,1fr))',gap:16}}>{visibleSections.map(s=><div key={s} style={{...glass,padding:22,cursor:'pointer'}} onClick={()=>{setSecF(s);setSkillF('All');setView('explore')}}><h3>{s}</h3><p style={{color:'#475569',fontSize:14,margin:'9px 0'}}>{sections[s].desc}</p><p style={{fontSize:13,color:'#1d4ed8',fontWeight:700}}>{skillsOf(s).slice(0,4).join(' • ')}</p></div>)}</div>
    {isLearner&&MySectionOnly}
   </main>}

   {view==='explore'&&<main style={{maxWidth:1220,margin:'auto',padding:20}}><h1 style={head}>Explore Talents{isLearner?' - '+mySection:''}</h1><input style={{...input,maxWidth:560,marginTop:18}} placeholder="Search..." value={search} onChange={e=>setSearch(e.target.value)}/>
    {!isLearner&&<div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:14}}>{['All',...names].map(s=><button key={s} style={chip(secF===s)} onClick={()=>{setSecF(s);setSkillF('All')}}>{s}</button>)}</div>}
    {exploreSection!=='All'&&<div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:22}}>{['All',...skillsOf(exploreSection)].map(s=><button key={s} style={chip(skillF===s)} onClick={()=>setSkillF(s)}>{s}</button>)}</div>}
    {explore.length===0&&<div style={{...glass,padding:24}}>No talents here yet.</div>}
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(310px,1fr))',gap:20}}>{explore.map(p=><Card key={p.id} p={p}/>)}</div></main>}

   {view==='learn'&&<main style={{maxWidth:1220,margin:'auto',padding:20}}><h1 style={head}>Learn Skills{isLearner?' - '+mySection:''}</h1>
    {visibleSections.map(s=><section key={s} style={{marginBottom:30}}><h2 style={{...head,marginTop:24}}>{s}</h2><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(270px,1fr))',gap:16,marginTop:14}}>
    {skillsOf(s).map(k=><div key={k} style={{...glass,padding:20}}><h3>{k}</h3><p style={{color:'#475569',fontSize:14,margin:'8px 0'}}>{subsOf(s,k).join(' • ')}</p>
    <div style={{display:'flex',gap:8,flexWrap:'wrap'}}><a style={{...btn,background:'#dc2626',textDecoration:'none'}} target="_blank" rel="noreferrer" href={'https://www.youtube.com/results?search_query='+encodeURIComponent(k+' tutorial')}>Practice Videos</a>
    <button style={uploadBtn} onClick={()=>{if(!isLearner){setAuthMode('login');return alert('Login as student')}openUpload(mySection,k)}}>Upload Skill</button></div></div>)}
    </div></section>)}</main>}

   {view==='tasks'&&<main style={{maxWidth:1150,margin:'auto',padding:20}}><h1 style={head}>Practical Tasks{isLearner?' - '+mySection:''}</h1>
    {myTasks.length===0&&<div style={{...glass,padding:24,marginTop:20}}>No tasks for your section yet.</div>}
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(320px,1fr))',gap:18,marginTop:22}}>
    {myTasks.map(t=><div key={t.id} style={{...glass,padding:24}}><span style={tag}>{t.section}</span><h3 style={{margin:'13px 0 6px'}}>{t.title}</h3><p style={{color:'#475569'}}>{t.skill} / {t.sub} • {t.deadline}</p><p style={{margin:'11px 0'}}>{t.desc}</p><p>By <b>{t.by}</b></p><button style={{...uploadBtn,marginTop:15}} onClick={()=>{if(!isLearner){setAuthMode('login');return alert('Login as student')}setForm(f=>({...f,section:mySection,skill:t.skill,sub:t.sub,title:t.title+' - Submission'}));setView('upload')}}>Upload and Submit Proof</button></div>)}</div></main>}

   {view==='opps'&&<main style={{maxWidth:1150,margin:'auto',padding:20}}><h1 style={head}>Internships{isLearner?' - '+mySection:''}</h1>
    {myOpps.length===0&&<div style={{...glass,padding:24,marginTop:20}}>No internships for your section yet.</div>}
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(320px,1fr))',gap:18,marginTop:22}}>
    {myOpps.map(o=><div key={o.id} style={{...glass,padding:24}}><span style={tag}>{o.type}</span><h3 style={{margin:'13px 0 6px'}}>{o.title}</h3><p style={{color:'#475569'}}>{o.company} • {o.location}</p><p style={{margin:'10px 0'}}>{o.section} • {o.skill} / {o.sub}</p><p>{o.desc}</p><button style={{...btn,marginTop:15}} onClick={()=>alert(user?'Applied':'Login to apply')}>Apply</button></div>)}</div></main>}

   {view==='profile'&&isLearner&&<main style={{maxWidth:1220,margin:'auto',padding:20}}><div style={{...glass,padding:34,textAlign:'center'}}><h1>{user.name}</h1><p style={{color:'#475569',margin:'9px 0 20px'}}>{user.section} • {user.institution}</p><button style={{...uploadBtn,padding:'14px 26px',fontSize:15}} onClick={()=>openUpload(mySection)}>Upload Skill - {mySection}</button></div>
    <h2 style={{...head,margin:'28px 0 14px'}}>My Skill Passport</h2>
    {posts.filter(p=>p.name===user.name).length===0&&<div style={{...glass,padding:24}}>No uploads yet. Upload Skill button click pannu.</div>}
    {posts.filter(p=>p.name===user.name).map(p=><div key={p.id} style={{...glass,padding:18,marginBottom:12,display:'flex',gap:16,flexWrap:'wrap',alignItems:'center'}}><img src={p.img} style={{width:120,height:84,objectFit:'cover',borderRadius:14}}/><div style={{flex:1}}><h3>{p.title}</h3><p>{p.section} • {p.skill} / {p.sub}</p><p style={{color:'#475569',fontSize:14}}>{p.desc}</p>{p.status==='approved'&&<p style={{color:'#166534',fontWeight:700}}>Approved by {p.verifiedBy} • {p.score}/100</p>}</div><b style={{color:p.status==='approved'?'#15803d':'#b45309'}}>{p.status==='approved'?'Verified':'Pending'}</b></div>)}
    {MySectionOnly}
   </main>}

   {view==='upload'&&isLearner&&<main style={{maxWidth:760,margin:'auto',padding:20}}>
    <button style={{...ghost,marginBottom:14}} onClick={()=>setView('profile')}>Back to My Profile</button>
    <form style={{...glass,padding:28}} onSubmit={upload}>
     <h2 style={{marginBottom:6}}>Upload Your Skill - {mySection}</h2>
     <p style={{color:'#475569',marginBottom:18}}>Skill select pannu, title, description, photo podu, apram keela irukura Upload and Save click pannu.</p>
     <Selectors obj={{...form,section:mySection,skill:skillsOf(mySection).includes(form.skill)?form.skill:skillsOf(mySection)[0],sub:subsOf(mySection,skillsOf(mySection).includes(form.skill)?form.skill:skillsOf(mySection)[0]).includes(form.sub)?form.sub:subsOf(mySection,skillsOf(mySection).includes(form.skill)?form.skill:skillsOf(mySection)[0])[0]}} setter={setForm} lock={true}/>
     <label>Title</label>
     <input style={input} placeholder="Eg: My Java Project / My Drawing" value={form.title} onChange={e=>setForm({...form,section:mySection,title:e.target.value})}/>
     <label>Description</label>
     <textarea style={{...input,height:110}} placeholder="Explain your work" value={form.desc} onChange={e=>setForm({...form,section:mySection,desc:e.target.value})}/>
     <label>Proof Photo</label>
     <label style={{display:'block',padding:24,textAlign:'center',border:'2px dashed #dc2626',borderRadius:16,cursor:'pointer',marginBottom:12,background:'rgba(255,255,255,.55)',fontWeight:700}}>Click to Upload Proof Photo<input type="file" accept="image/*" hidden onChange={photo}/></label>
     {form.img&&<img src={form.img} style={{width:'100%',height:250,objectFit:'cover',borderRadius:16,marginBottom:12}}/>}
     <button type="submit" style={{...uploadBtn,width:'100%',padding:16,fontSize:16,borderRadius:14}}>Upload and Save</button>
     <button type="button" style={{...ghost,width:'100%',padding:13,marginTop:10}} onClick={()=>setView('profile')}>Cancel</button>
    </form>
   </main>}

   {view==='faculty'&&user?.role==='faculty'&&<main style={{maxWidth:1100,margin:'auto',padding:20}}><h1 style={head}>Faculty Dashboard</h1>
    <div style={{display:'flex',gap:10,margin:'22px 0'}}><button style={{...btn,flex:1,padding:12,background:tab==='pending'?'#b45309':'#fff',color:tab==='pending'?'#fff':'#0f2a5c'}} onClick={()=>setTab('pending')}>Pending ({pending.length})</button><button style={{...btn,flex:1,padding:12,background:tab==='approved'?'#15803d':'#fff',color:tab==='approved'?'#fff':'#0f2a5c'}} onClick={()=>setTab('approved')}>Approved ({approved.length})</button></div>
    <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:16}}>{['All',...names].map(s=><button key={s} style={chip(facSec===s)} onClick={()=>setFacSec(s)}>{s}</button>)}</div>
    {tab==='approved'&&<select style={{...input,maxWidth:360}} value={approvedBy} onChange={e=>setApprovedBy(e.target.value)}>{facultyNames.map(n=><option key={n}>{n}</option>)}</select>}
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(330px,1fr))',gap:18}}>{facList.map(p=><div key={p.id} style={{...glass,overflow:'hidden'}}><img src={p.img} style={{width:'100%',height:210,objectFit:'cover'}}/><div style={{padding:18}}><h3>{p.title}</h3><p>{p.name} • {p.section} • {p.skill}</p>
    {p.status==='approved'?<p style={{color:'#166534',fontWeight:700}}>Approved by {p.verifiedBy} • {p.score}/100</p>:<div><select style={input} onChange={e=>setVerify({...verify,[p.id]:{...verify[p.id],badge:e.target.value}})}>{badges.map(b=><option key={b}>{b}</option>)}</select><input style={input} type="number" placeholder="Score" onChange={e=>setVerify({...verify,[p.id]:{...verify[p.id],score:e.target.value}})}/><button style={{...btn,background:'#15803d'}} onClick={()=>{const d=verify[p.id]||{};setPosts(posts.map(x=>x.id===p.id?{...x,status:'approved',badge:d.badge||'Faculty Endorsed',score:Number(d.score||85),verifiedBy:user.name,comment:'Verified skill'}:x))}}>Approve</button></div>}
    </div></div>)}</div>
    <form style={{...glass,padding:26,marginTop:28}} onSubmit={e=>{e.preventDefault();setTasks([{id:Date.now(),...taskForm,by:user.name},...tasks]);alert('Task published')}}><h2 style={{marginBottom:16}}>Create Practical Task</h2><Selectors obj={taskForm} setter={setTaskForm}/><input style={input} placeholder="Task Title" onChange={e=>setTaskForm({...taskForm,title:e.target.value})}/><textarea style={{...input,height:90}} placeholder="Description" onChange={e=>setTaskForm({...taskForm,desc:e.target.value})}/><button style={btn}>Publish Task</button></form>
   </main>}

   {view==='company'&&user?.role==='company'&&<main style={{maxWidth:1100,margin:'auto',padding:20}}><h1 style={head}>Company Dashboard</h1><p style={sub}>{user.company||user.name}</p>
    <form style={{...glass,padding:26,marginTop:24}} onSubmit={e=>{e.preventDefault();setTasks([{id:Date.now(),...taskForm,by:user.company||user.name},...tasks]);alert('Task published')}}><h2 style={{marginBottom:16}}>Create Practical Task</h2><Selectors obj={taskForm} setter={setTaskForm}/><input style={input} placeholder="Task Title" onChange={e=>setTaskForm({...taskForm,title:e.target.value})}/><textarea style={{...input,height:90}} placeholder="Description" onChange={e=>setTaskForm({...taskForm,desc:e.target.value})}/><button style={btn}>Publish Task</button></form>
    <h2 style={{...head,margin:'30px 0 15px'}}>Verified Talents for Internship</h2><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(310px,1fr))',gap:18}}>{approved.map(p=><Card key={p.id} p={p}/>)}</div></main>}
  </div>
 )
}