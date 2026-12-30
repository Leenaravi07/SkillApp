import { useState, useEffect, useMemo } from 'react'

const sections = {
  'School Students': {
    desc:'Drawing, speaking, memory and sports talents from school life',
    skills:{Drawing:['Pencil Sketch','Colouring','Painting','Cartoon'],'Story Writing':['Short Story','Poem','Essay'],Singing:['Carnatic','Western','Folk'],Dance:['Classical','Western','Folk'],Craft:['Paper Craft','Clay Model','Best Out of Waste'],Quiz:['General Knowledge','Science','Maths'],'Mental Maths':['Addition','Multiplication','Speed Maths'],Handwriting:['English','Tamil','Calligraphy'],Sports:['Cricket','Football','Athletics','Chess','Kabaddi']}
  },
  'College Students': {
    desc:'Technical, communication and leadership skills for campus to career',
    skills:{Coding:['Java','Python','C','C++','JavaScript','React','SQL','Spring Boot'],'Web Development':['HTML/CSS','React','WordPress','UI/UX','Figma'],'Excel / Data':['Excel','Power BI','SQL','Google Sheets','Python Pandas'],'Public Speaking':['Speech','Debate','Anchoring','Seminar','Presentation'],Presentation:['PowerPoint','Canva','Seminar','Project Demo'],Leadership:['Class Representative','Club Lead','Event Organizer','Team Lead','NSS / NCC'],'UI Design':['Figma','Canva','Adobe XD'],'Video Editing':['Premiere Pro','CapCut','After Effects'],'Content Writing':['Blog','Script','Social Media','Report Writing'],Research:['Paper Presentation','Survey','Data Analysis']}
  },
  'Job Seekers': {
    desc:'Practical job skills for freshers and people searching for work',
    skills:{'MS Office':['Word','Excel','PowerPoint'],Excel:['Basic Excel','Advanced Excel','Pivot Table','VLOOKUP'],Tally:['Tally Prime','GST','Billing'],'Data Entry':['Typing','Excel Entry','Form Filling'],'Interview Skills':['Self Introduction','HR Questions','Group Discussion'],Aptitude:['Maths','Reasoning','Verbal'],'Customer Support':['Voice Process','Chat Support','Email Support'],Sales:['Telecalling','Field Sales','Retail Sales'],Typing:['English Typing','Tamil Typing']}
  },
  'Freelancers': {
    desc:'Client-ready creative and digital services',
    skills:{'Logo Design':['Logo','Poster','Banner','Brand Kit'],'Video Editing':['Reels','YouTube Video','Ads','Wedding Video'],'Content Writing':['Blog','Script','Caption','SEO Writing'],'Social Media':['Instagram Handling','Poster Design','Reels'],'Web Design':['Business Website','Portfolio','Landing Page'],Photography:['Portrait','Product','Event'],Translation:['Tamil to English','English to Tamil']}
  },
  'General Talents': {
    desc:'Common talents anyone can learn, prove and grow',
    skills:{Singing:['Carnatic','Western','Folk'],Drawing:['Sketch','Painting','Digital Art'],Dance:['Classical','Western','Folk'],Photography:['Mobile Photography','Portrait','Nature'],Sports:['Cricket','Football','Chess','Badminton','Athletics'],Cooking:['South Indian','Baking','Snacks'],Yoga:['Basic Yoga','Meditation'],Anchoring:['Stage Anchoring','Event Hosting'],Language:['Spoken English','Hindi','Tamil']}
  }
}
const sectionNames = Object.keys(sections)
const badges = ['Verified','Faculty Endorsed','Expert','Top Talent']

const seedPosts = [
  {id:1,name:'Aarav Kumar',section:'College Students',skill:'Coding',sub:'Java',title:'Java Student Management System',desc:'Built a complete Java project with login, student records and report generation.',img:'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',status:'approved',badge:'Faculty Endorsed',verifiedBy:'Dr. Meena',comment:'Clean logic and confident explanation.',score:92,likes:24},
  {id:2,name:'Priya Sharma',section:'College Students',skill:'Public Speaking',sub:'Speech',title:'State Level Speech Winner',desc:'Delivered a 7 minute speech on youth and technology.',img:'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800',status:'approved',badge:'Top Talent',verifiedBy:'Prof. Ravi',comment:'Excellent voice, structure and stage confidence.',score:95,likes:31},
  {id:3,name:'Kavin Raj',section:'Job Seekers',skill:'Excel',sub:'Advanced Excel',title:'Sales Dashboard in Excel',desc:'Created pivot tables, charts and monthly sales dashboard.',img:'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',status:'approved',badge:'Expert',verifiedBy:'Ms. Divya',comment:'Industry-ready Excel work.',score:89,likes:18},
]
const seedTasks = [
  {id:1,title:'Build a Login Page',section:'College Students',skill:'Web Development',sub:'React',by:'TechNova',role:'Company',deadline:'3 Days',desc:'Create a responsive login page with validation and show password option.'},
  {id:2,title:'Clean This Excel Data',section:'Job Seekers',skill:'Excel',sub:'Advanced Excel',by:'Dr. Meena',role:'Faculty',deadline:'2 Days',desc:'Remove duplicates, create pivot table and one chart from sales data.'},
  {id:3,title:'2 Minute Speech Challenge',section:'School Students',skill:'Public Speaking',sub:'Speech',by:'Prof. Ravi',role:'Faculty',deadline:'5 Days',desc:'Speak on My Dream for 2 minutes and upload proof.'},
]
const seedOpps = [
  {id:1,title:'Web Development Internship',company:'TechNova',type:'Internship',section:'College Students',skill:'Coding',sub:'React',location:'Remote',desc:'For verified React and JavaScript students.'},
  {id:2,title:'Excel Data Project',company:'DataWorks',type:'Project',section:'Job Seekers',skill:'Excel',sub:'Advanced Excel',location:'Coimbatore',desc:'Monthly sales report and dashboard work.'},
  {id:3,title:'Content Writing Freelance',company:'BrightMedia',type:'Freelance',section:'Freelancers',skill:'Content Writing',sub:'Blog',location:'Remote',desc:'Write 4 blogs per month for education website.'},
]

export default function App(){
  const [user,setUser]=useState(()=>JSON.parse(localStorage.getItem('tv_user')||'null'))
  const [users,setUsers]=useState(()=>JSON.parse(localStorage.getItem('tv_users')||'[]'))
  const [posts,setPosts]=useState(()=>JSON.parse(localStorage.getItem('tv_posts')||JSON.stringify(seedPosts)))
  const [tasks,setTasks]=useState(()=>JSON.parse(localStorage.getItem('tv_tasks')||JSON.stringify(seedTasks)))
  const [opps,setOpps]=useState(()=>JSON.parse(localStorage.getItem('tv_opps')||JSON.stringify(seedOpps)))
  const [view,setView]=useState('home')
  const [authMode,setAuthMode]=useState('home')
  const [role,setRole]=useState('learner')
  const [dark,setDark]=useState(()=>localStorage.getItem('tv_dark')==='true')
  const [loading,setLoading]=useState(true)
  const [online,setOnline]=useState(navigator.onLine)
  const [errors,setErrors]=useState({})
  const [showPassword,setShowPassword]=useState(false)
  const [search,setSearch]=useState('')
  const [sectionFilter,setSectionFilter]=useState('All')
  const [skillFilter,setSkillFilter]=useState('All')
  const [facultyTab,setFacultyTab]=useState('pending')
  const [facultySection,setFacultySection]=useState('All')
  const [approvedBy,setApprovedBy]=useState('All')
  const [auth,setAuth]=useState({name:'',email:'',password:'',section:'College Students',institution:'',subject:'',company:''})
  const [reset,setReset]=useState({email:'',password:''})
  const [form,setForm]=useState({section:'College Students',skill:'Coding',sub:'Java',title:'',desc:'',img:''})
  const [taskForm,setTaskForm]=useState({title:'',section:'College Students',skill:'Coding',sub:'Java',deadline:'3 Days',desc:''})
  const [oppForm,setOppForm]=useState({title:'',type:'Internship',section:'College Students',skill:'Coding',sub:'Java',location:'Remote',desc:''})
  const [verifyData,setVerifyData]=useState({})

  useEffect(()=>localStorage.setItem('tv_user',JSON.stringify(user)),[user])
  useEffect(()=>localStorage.setItem('tv_users',JSON.stringify(users)),[users])
  useEffect(()=>localStorage.setItem('tv_posts',JSON.stringify(posts)),[posts])
  useEffect(()=>localStorage.setItem('tv_tasks',JSON.stringify(tasks)),[tasks])
  useEffect(()=>localStorage.setItem('tv_opps',JSON.stringify(opps)),[opps])
  useEffect(()=>localStorage.setItem('tv_dark',dark),[dark])
  useEffect(()=>{
    const t=setTimeout(()=>setLoading(false),800)
    const on=()=>setOnline(true), off=()=>setOnline(false)
    window.addEventListener('online',on)
    window.addEventListener('offline',off)
    return()=>{clearTimeout(t);window.removeEventListener('online',on);window.removeEventListener('offline',off)}
  },[])

  const glass={background:dark?'rgba(255,255,255,.82)':'rgba(255,255,255,.58)',backdropFilter:'blur(18px)',WebkitBackdropFilter:'blur(18px)',border:'1px solid rgba(255,255,255,.75)',boxShadow:'0 18px 45px rgba(30,64,175,.14)',borderRadius:22}
  const btn={padding:'11px 20px',borderRadius:12,background:'linear-gradient(135deg,#1d4ed8,#0f766e)',color:'white',fontWeight:700,border:'none',cursor:'pointer'}
  const ghost={...btn,background:'rgba(255,255,255,.65)',color:'#0f2a5c',border:'1px solid rgba(255,255,255,.8)'}
  const input={width:'100%',padding:13,borderRadius:12,background:'rgba(255,255,255,.78)',color:'#0f2a5c',border:'1px solid rgba(148,163,184,.45)',marginBottom:12,boxSizing:'border-box',outline:'none'}
  const chip=a=>({padding:'8px 15px',borderRadius:999,background:a?'#1d4ed8':'rgba(255,255,255,.65)',color:a?'white':'#0f2a5c',border:'1px solid rgba(255,255,255,.8)',cursor:'pointer',fontWeight:600})
  const tag={background:'rgba(219,234,254,.85)',color:'#1e40af',padding:'4px 10px',borderRadius:999,fontSize:12,fontWeight:700}
  const heading={color:dark?'white':'#0f2a5c'}
  const subText={color:dark?'#e2e8f0':'#475569'}
  const ErrorText=({field})=>errors[field]?<p style={{color:'#dc2626',fontSize:13,fontWeight:600,margin:'-6px 0 12px'}}>{errors[field]}</p>:null
  const validEmail=email=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  const approved=useMemo(()=>posts.filter(p=>p.status==='approved'),[posts])
  const pending=useMemo(()=>posts.filter(p=>p.status==='pending'),[posts])
  const explore=approved.filter(p=>(sectionFilter==='All'||p.section===sectionFilter)&&(skillFilter==='All'||p.skill===skillFilter)&&(p.name+p.title+p.skill+p.sub+p.section).toLowerCase().includes(search.toLowerCase()))
  const facultyNames=['All',...new Set(approved.filter(p=>p.verifiedBy).map(p=>p.verifiedBy))]
  const facultyList=posts.filter(p=>p.status===facultyTab&&(facultySection==='All'||p.section===facultySection)&&(facultyTab!=='approved'||approvedBy==='All'||p.verifiedBy===approvedBy))
  const skillsOf=s=>Object.keys(sections[s].skills)
  const subsOf=(s,sk)=>sections[s].skills[sk]||[]

  function changeSection(s,setter,obj){const sk=skillsOf(s)[0];setter({...obj,section:s,skill:sk,sub:subsOf(s,sk)[0]})}
  function changeSkill(sk,setter,obj){setter({...obj,skill:sk,sub:subsOf(obj.section,sk)[0]})}

  function register(e){
    e.preventDefault()
    const err={}
    if(!auth.name.trim())err.name='Name is required'
    if(!validEmail(auth.email))err.email='Invalid email address'
    if(auth.password.length<8)err.password='Password must be at least 8 characters'
    setErrors(err)
    if(Object.keys(err).length)return
    if(users.find(u=>u.email===auth.email))return setErrors({email:'This email is already registered. Please login.'})
    const u={...auth,role,id:Date.now()};setUsers([...users,u]);setUser(u);setAuthMode('home');setErrors({})
    setView(role==='faculty'?'faculty':role==='company'?'company':'profile');alert('Welcome '+u.name)
  }
  function login(e){
    e.preventDefault()
    const err={}
    if(!validEmail(auth.email))err.email='Invalid email address'
    if(!auth.password)err.password='Password is required'
    setErrors(err)
    if(Object.keys(err).length)return
    const u=users.find(x=>x.email===auth.email&&x.password===auth.password)
    if(!u)return setErrors({password:'Invalid email or password'})
    setUser(u);setAuthMode('home');setErrors({});setView(u.role==='faculty'?'faculty':u.role==='company'?'company':'home')
  }
  function forgot(e){
    e.preventDefault()
    const err={}
    if(!validEmail(reset.email))err.email='Invalid email address'
    else if(!users.find(u=>u.email===reset.email))err.email='This email is not registered'
    if(reset.password.length<8)err.password='Password must be at least 8 characters'
    setErrors(err)
    if(Object.keys(err).length)return
    setUsers(users.map(u=>u.email===reset.email?{...u,password:reset.password}:u))
    alert('Password changed. Please login.');setErrors({});setAuthMode('login')
  }
  function photo(e){const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>setForm(x=>({...x,img:r.result}));r.readAsDataURL(f)}
  function upload(e){
    e.preventDefault();if(!form.title||!form.desc)return alert('Title and description required.')
    setPosts([{id:Date.now(),name:user.name,...form,img:form.img||'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800',status:'pending',badge:'',verifiedBy:'',comment:'',score:0,likes:0},...posts])
    alert('Uploaded. Waiting for faculty verification.');setView('profile')
  }
  function approve(p){
    const d=verifyData[p.id]||{}
    setPosts(posts.map(x=>x.id===p.id?{...x,status:'approved',badge:d.badge||badges[1],comment:d.comment||'Verified practical skill.',verifiedBy:user.name,score:Number(d.score||85)}:x))
    alert('Approved by '+user.name)
  }
  function addTask(e){e.preventDefault();setTasks([{id:Date.now(),...taskForm,by:user.role==='company'?user.company||user.name:user.name,role:user.role},...tasks]);alert('Practical task published.')}
  function addOpp(e){e.preventDefault();setOpps([{id:Date.now(),...oppForm,company:user.company||user.name},...opps]);alert('Opportunity published.')}

  const SkillSelectors=({obj,setter})=>(
    <>
      <label>Section</label>
      <select style={input} value={obj.section} onChange={e=>changeSection(e.target.value,setter,obj)}>{sectionNames.map(s=><option key={s}>{s}</option>)}</select>
      <label>Skill</label>
      <select style={input} value={obj.skill} onChange={e=>changeSkill(e.target.value,setter,obj)}>{skillsOf(obj.section).map(s=><option key={s}>{s}</option>)}</select>
      <label>Sub-category</label>
      <select style={input} value={obj.sub} onChange={e=>setter({...obj,sub:e.target.value})}>{subsOf(obj.section,obj.skill).map(s=><option key={s}>{s}</option>)}</select>
    </>
  )

  const TalentCard=({p})=>(
    <div style={{...glass,overflow:'hidden'}}>
      <img src={p.img} style={{width:'100%',height:200,objectFit:'cover'}}/>
      <div style={{padding:18}}>
        <div style={{display:'flex',gap:7,flexWrap:'wrap'}}><span style={tag}>{p.section}</span><span style={tag}>{p.skill}</span><span style={tag}>{p.sub}</span></div>
        <h3 style={{margin:'12px 0 4px',color:'#0f2a5c'}}>{p.title}</h3>
        <p style={{color:'#475569',fontSize:14}}>{p.name}</p>
        <p style={{margin:'9px 0',fontSize:14,color:'#334155'}}>{p.desc}</p>
        <div style={{background:'rgba(220,252,231,.8)',padding:11,borderRadius:12,fontSize:14}}>Verified by <b>{p.verifiedBy}</b><br/><span style={{color:'#166534',fontWeight:700}}>{p.badge} • Score {p.score}/100</span></div>
        <p style={{fontSize:13,color:'#475569',marginTop:9}}>{p.comment}</p>
        <button style={{background:'none',border:'none',color:'#dc2626',fontWeight:700,marginTop:8,cursor:'pointer'}} onClick={()=>setPosts(posts.map(x=>x.id===p.id?{...x,likes:x.likes+1}:x))}>Like ({p.likes})</button>
      </div>
    </div>
  )

  return(
    <div style={{minHeight:'100vh',color:'#0f2a5c',fontFamily:'Poppins,sans-serif',transition:'background .35s',background:dark?'radial-gradient(circle at 8% 5%,rgba(20,184,166,.45),transparent 34%),radial-gradient(circle at 92% 8%,rgba(99,102,241,.5),transparent 36%),radial-gradient(circle at 55% 95%,rgba(37,99,235,.4),transparent 42%),linear-gradient(135deg,#020617,#0f172a 52%,#042f2e)':'radial-gradient(circle at 8% 5%,rgba(45,212,191,.55),transparent 34%),radial-gradient(circle at 92% 8%,rgba(129,140,248,.55),transparent 36%),radial-gradient(circle at 55% 95%,rgba(96,165,250,.45),transparent 42%),linear-gradient(135deg,#e0f2fe,#eef2ff 48%,#ccfbf1)',backgroundAttachment:'fixed'}}>
      <header style={{...glass,margin:16,padding:'14px 20px',display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:12,position:'sticky',top:12,zIndex:20}}>
        <h2 style={{margin:0}}>Talent<span style={{color:'#0f766e'}}>Verify</span></h2>
        <nav style={{display:'flex',gap:8,flexWrap:'wrap',alignItems:'center'}}>
          <button style={ghost} onClick={()=>setView('home')}>Home</button>
          <button style={ghost} onClick={()=>setView('explore')}>Explore Talents</button>
          <button style={ghost} onClick={()=>setView('tasks')}>Practical Tasks</button>
          {user?.role!=='faculty'&&user?.role!=='company'&&<button style={ghost} onClick={()=>setView('learn')}>Learn Skills</button>}
          <button style={ghost} onClick={()=>setView('opportunities')}>Opportunities</button>
          {user?.role==='learner'&&<button style={btn} onClick={()=>setView('profile')}>My Profile</button>}
          {user?.role==='faculty'&&<button style={btn} onClick={()=>setView('faculty')}>Verify ({pending.length})</button>}
          {user?.role==='company'&&<button style={btn} onClick={()=>setView('company')}>Company Dashboard</button>}
          {!user&&<><button style={ghost} onClick={()=>{setErrors({});setAuthMode('login')}}>Login</button><button style={btn} onClick={()=>{setErrors({});setAuthMode('register')}}>Register</button></>}
          {user&&<><b>{user.name}</b><button style={{...btn,background:'#dc2626'}} onClick={()=>{setUser(null);setView('home')}}>Logout</button></>}
        </nav>
      </header>

      <div style={{position:'fixed',top:98,right:22,zIndex:50,display:'flex',padding:4,borderRadius:999,background:dark?'rgba(15,23,42,.72)':'rgba(255,255,255,.62)',backdropFilter:'blur(18px) saturate(160%)',WebkitBackdropFilter:'blur(18px) saturate(160%)',border:'1px solid rgba(255,255,255,.75)',boxShadow:'0 16px 38px rgba(15,42,92,.22)'}}>
        <button onClick={()=>setDark(false)} style={{border:'none',cursor:'pointer',padding:'8px 17px',borderRadius:999,fontWeight:700,fontSize:13,background:!dark?'#0f2a5c':'transparent',color:!dark?'white':dark?'#e5e7eb':'#374151',transition:'all .25s'}}>Light</button>
        <button onClick={()=>setDark(true)} style={{border:'none',cursor:'pointer',padding:'8px 17px',borderRadius:999,fontWeight:700,fontSize:13,background:dark?'white':'transparent',color:dark?'#111827':'#374151',transition:'all .25s'}}>Dark</button>
      </div>

      {loading&&(
        <div style={{position:'fixed',inset:0,zIndex:100,display:'flex',alignItems:'center',justifyContent:'center',background:dark?'rgba(2,6,23,.72)':'rgba(224,242,254,.72)',backdropFilter:'blur(10px)'}}>
          <div style={{...glass,padding:'34px 46px',textAlign:'center'}}>
            <div className="tv-spin" style={{fontSize:44}}>🔄</div>
            <h3 style={{marginTop:12}}>Loading TalentVerify</h3>
            <p style={{color:'#475569',marginTop:6,fontSize:14}}>Please wait a moment</p>
          </div>
        </div>
      )}
      {!online&&(
        <div style={{position:'fixed',left:'50%',bottom:24,transform:'translateX(-50%)',zIndex:100,...glass,padding:'16px 26px',textAlign:'center',background:'rgba(254,226,226,.94)'}}>
          <span style={{fontSize:25}}>📡</span>
          <b style={{color:'#991b1b',marginLeft:8}}>No Internet Connection</b>
          <p style={{color:'#7f1d1d',fontSize:14,marginTop:4}}>Please check your network and try again.</p>
        </div>
      )}

      {!user&&authMode!=='home'&&(
        <main style={{maxWidth:540,margin:'28px auto',padding:18}}>
          <form style={{...glass,padding:28}} onSubmit={authMode==='register'?register:authMode==='forgot'?forgot:login} noValidate>
            <h2 style={{textAlign:'center'}}>{authMode==='register'?'Create Account':authMode==='forgot'?'Forgot Password':'Welcome Back'}</h2>
            {authMode==='forgot'?<>
              <input style={{...input,border:errors.email?'2px solid #dc2626':input.border}} placeholder="Registered Email" onChange={e=>setReset({...reset,email:e.target.value})}/>
              <ErrorText field="email"/>
              <div style={{position:'relative'}}><input style={{...input,paddingRight:58,border:errors.password?'2px solid #dc2626':input.border}} type={showPassword?'text':'password'} placeholder="New Password (minimum 8 characters)" onChange={e=>setReset({...reset,password:e.target.value})}/><button type="button" style={{position:'absolute',right:12,top:11,background:'none',border:'none',cursor:'pointer',fontWeight:700}} onClick={()=>setShowPassword(!showPassword)}>{showPassword?'Hide':'Show'}</button></div>
              <ErrorText field="password"/>
              <button style={{...btn,width:'100%'}}>Change Password</button>
              <p style={{textAlign:'center',marginTop:14}}><span style={{color:'#1d4ed8',cursor:'pointer'}} onClick={()=>{setErrors({});setAuthMode('login')}}>Back to Login</span></p>
            </>:<>
              <div style={{display:'flex',gap:8,margin:'18px 0',flexWrap:'wrap'}}>
                {[['learner','Student / Learner'],['faculty','Faculty'],['company','Company']].map(([r,l])=><button type="button" key={r} style={{...ghost,flex:1,background:role===r?'#1d4ed8':'rgba(255,255,255,.65)',color:role===r?'white':'#0f2a5c'}} onClick={()=>setRole(r)}>{l}</button>)}
              </div>
              {authMode==='register'&&<>
                <input style={{...input,border:errors.name?'2px solid #dc2626':input.border}} placeholder="Full Name" onChange={e=>setAuth({...auth,name:e.target.value})}/>
                <ErrorText field="name"/>
                {role==='learner'&&<><label>Your Section</label><select style={input} value={auth.section} onChange={e=>setAuth({...auth,section:e.target.value})}>{sectionNames.map(s=><option key={s}>{s}</option>)}</select><input style={input} placeholder="School / College / Institution" onChange={e=>setAuth({...auth,institution:e.target.value})}/></>}
                {role==='faculty'&&<><input style={input} placeholder="Subject / Department" onChange={e=>setAuth({...auth,subject:e.target.value})}/><input style={input} placeholder="School / College" onChange={e=>setAuth({...auth,institution:e.target.value})}/></>}
                {role==='company'&&<input style={input} placeholder="Company Name" onChange={e=>setAuth({...auth,company:e.target.value})}/>}
              </>}
              <input style={{...input,border:errors.email?'2px solid #dc2626':input.border}} placeholder="Email" onChange={e=>setAuth({...auth,email:e.target.value})}/>
              <ErrorText field="email"/>
              <div style={{position:'relative'}}><input style={{...input,paddingRight:58,border:errors.password?'2px solid #dc2626':input.border}} type={showPassword?'text':'password'} placeholder="Password (minimum 8 characters)" onChange={e=>setAuth({...auth,password:e.target.value})}/><button type="button" style={{position:'absolute',right:12,top:11,background:'none',border:'none',cursor:'pointer',fontWeight:700}} onClick={()=>setShowPassword(!showPassword)}>{showPassword?'Hide':'Show'}</button></div>
              <ErrorText field="password"/>
              {authMode==='login'&&<p style={{textAlign:'right',margin:'-4px 0 12px'}}><span style={{color:'#1d4ed8',cursor:'pointer'}} onClick={()=>{setErrors({});setAuthMode('forgot')}}>Forgot Password?</span></p>}
              <button style={{...btn,width:'100%'}}>{authMode==='register'?'Register':'Login'}</button>
              <p style={{textAlign:'center',marginTop:14}}>{authMode==='register'?'Already registered? ':'New user? '}<span style={{color:'#1d4ed8',cursor:'pointer',fontWeight:700}} onClick={()=>{setErrors({});setAuthMode(authMode==='register'?'login':'register')}}>{authMode==='register'?'Login':'Register'}</span></p>
            </>}
          </form>
        </main>
      )}

      {view==='home'&&<main style={{maxWidth:1220,margin:'auto',padding:20}}>
        <section style={{...glass,padding:'52px 34px',textAlign:'center'}}>
          <span style={tag}>VERIFIED SKILLS • REAL OPPORTUNITIES</span>
          <h1 style={{fontSize:48,lineHeight:1.12,margin:'20px auto',maxWidth:850}}>Your skill deserves to be seen, verified, and hired.</h1>
          <p style={{color:'#475569',fontSize:18,maxWidth:760,margin:'auto'}}>Marks show memory. TalentVerify shows practical capability through proof, faculty verification, real tasks and opportunities.</p>
          <div style={{display:'flex',gap:10,maxWidth:680,margin:'28px auto 0',flexWrap:'wrap'}}>
            <input style={{...input,flex:1,margin:0}} placeholder="Search Java, Excel, Public Speaking..." value={search} onChange={e=>setSearch(e.target.value)}/>
            <button style={btn} onClick={()=>setView('explore')}>Explore Talents</button>
          </div>
          <p style={{marginTop:22,color:'#334155',fontWeight:700}}>{approved.length} Verified Talents • {pending.length} Waiting • {tasks.length} Practical Tasks • {opps.length} Opportunities</p>
        </section>
        <h2 style={{...heading,margin:'34px 0 16px'}}>Choose Your Section</h2>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(205px,1fr))',gap:16}}>
          {sectionNames.map(s=><div key={s} style={{...glass,padding:22,cursor:'pointer'}} onClick={()=>{setSectionFilter(s);setSkillFilter('All');setView('explore')}}>
            <h3>{s}</h3><p style={{color:'#475569',fontSize:14,margin:'9px 0'}}>{sections[s].desc}</p>
            <p style={{fontSize:13,color:'#1d4ed8',fontWeight:700}}>{skillsOf(s).slice(0,4).join(' • ')}</p>
          </div>)}
        </div>
        <h2 style={{...heading,margin:'36px 0 16px'}}>Top Verified Talents</h2>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(310px,1fr))',gap:20}}>{approved.slice(0,3).map(p=><TalentCard key={p.id} p={p}/>)}</div>
        <h2 style={{...heading,margin:'36px 0 16px'}}>Live Opportunities</h2>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))',gap:18}}>
          {opps.slice(0,3).map(o=><div key={o.id} style={{...glass,padding:22}}><span style={tag}>{o.type}</span><h3 style={{margin:'12px 0 5px'}}>{o.title}</h3><p style={{color:'#475569'}}>{o.company} • {o.location}</p><p style={{marginTop:9}}>{o.skill} / {o.sub}</p></div>)}
        </div>
      </main>}

      {view==='explore'&&<main style={{maxWidth:1220,margin:'auto',padding:20}}>
        <h1 style={heading}>Explore Verified Talents</h1>
        <input style={{...input,maxWidth:560,marginTop:18}} placeholder="Search name, skill, sub-category..." value={search} onChange={e=>setSearch(e.target.value)}/>
        <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:14}}>{['All',...sectionNames].map(s=><button key={s} style={chip(sectionFilter===s)} onClick={()=>{setSectionFilter(s);setSkillFilter('All')}}>{s}</button>)}</div>
        {sectionFilter!=='All'&&<div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:22}}>{['All',...skillsOf(sectionFilter)].map(s=><button key={s} style={chip(skillFilter===s)} onClick={()=>setSkillFilter(s)}>{s}</button>)}</div>}
        {explore.length===0&&<div style={{...glass,padding:36,textAlign:'center'}}>No verified talents in this selection yet.</div>}
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(310px,1fr))',gap:20}}>{explore.map(p=><TalentCard key={p.id} p={p}/>)}</div>
      </main>}

      {view==='learn'&&<main style={{maxWidth:1220,margin:'auto',padding:20}}>
        <h1 style={heading}>Learn Skills</h1><p style={{...subText,margin:'8px 0 24px'}}>Section select panni, skill kathukko, practice pannu, proof upload pannu.</p>
        {sectionNames.map(s=><section key={s} style={{marginBottom:30}}><h2 style={heading}>{s}</h2>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(270px,1fr))',gap:16,marginTop:14}}>
            {skillsOf(s).map(sk=><div key={sk} style={{...glass,padding:20}}><h3>{sk}</h3><p style={{color:'#475569',fontSize:14,margin:'8px 0'}}>{subsOf(s,sk).join(' • ')}</p>
              <p style={{fontSize:14}}>1. Basics learn pannu<br/>2. Daily practice pannu<br/>3. Small project / proof ready pannu<br/>4. Faculty verification vaangu</p>
              <div style={{display:'flex',gap:8,marginTop:15,flexWrap:'wrap'}}><a style={{...btn,background:'#dc2626',textDecoration:'none'}} target="_blank" rel="noreferrer" href={`https://www.youtube.com/results?search_query=${encodeURIComponent(sk+' tutorial for beginners')}`}>Practice Videos</a>
              <button style={ghost} onClick={()=>{if(!user||user.role!=='learner'){setAuthMode('login');return alert('Login as learner to upload.')}setForm({...form,section:s,skill:sk,sub:subsOf(s,sk)[0]});setView('upload')}}>Upload Skill</button></div>
            </div>)}
          </div></section>)}
      </main>}

      {view==='profile'&&user?.role==='learner'&&<main style={{maxWidth:1000,margin:'auto',padding:20}}>
        <div style={{...glass,padding:34,textAlign:'center'}}><h1>{user.name}</h1><p style={{color:'#475569',margin:'9px 0 20px'}}>{user.section} • {user.institution}</p>
          <button style={btn} onClick={()=>setView('upload')}>Upload and Save Skill</button>
          <button style={{...ghost,marginLeft:8}} onClick={()=>setView('learn')}>Learn Skills</button>
        </div>
        <h2 style={{...heading,margin:'28px 0 14px'}}>My Skill Passport</h2>
        {posts.filter(p=>p.name===user.name).length===0&&<div style={{...glass,padding:24}}>No uploads yet.</div>}
        {posts.filter(p=>p.name===user.name).map(p=><div key={p.id} style={{...glass,padding:18,marginBottom:12,display:'flex',gap:16,flexWrap:'wrap',alignItems:'center'}}><img src={p.img} style={{width:120,height:84,objectFit:'cover',borderRadius:14}}/><div style={{flex:1}}><h3>{p.title}</h3><p style={{color:'#475569'}}>{p.section} • {p.skill} / {p.sub}</p>{p.status==='approved'&&<p style={{color:'#166534',fontWeight:700}}>Approved by {p.verifiedBy} • {p.badge} • Score {p.score}/100</p>}</div><b style={{color:p.status==='approved'?'#15803d':'#b45309'}}>{p.status==='approved'?'Verified':'Pending'}</b></div>)}
      </main>}

      {view==='upload'&&user?.role==='learner'&&<main style={{maxWidth:760,margin:'auto',padding:20}}>
        <button style={{...ghost,marginBottom:14}} onClick={()=>setView('profile')}>Back to Profile</button>
        <form style={{...glass,padding:28}} onSubmit={upload}><h2 style={{marginBottom:18}}>Upload Your Skill Proof</h2>
          <SkillSelectors obj={form} setter={setForm}/>
          <input style={input} placeholder="Project / Talent Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/>
          <textarea style={{...input,height:115}} placeholder="What did you do? Explain your practical work." value={form.desc} onChange={e=>setForm({...form,desc:e.target.value})}/>
          <label style={{display:'block',padding:24,textAlign:'center',border:'2px dashed #94a3b8',borderRadius:16,background:'rgba(255,255,255,.5)',cursor:'pointer',marginBottom:12}}>Upload Proof Photo<input type="file" accept="image/*" hidden onChange={photo}/></label>
          {form.img&&<img src={form.img} style={{width:'100%',height:250,objectFit:'cover',borderRadius:16,marginBottom:12}}/>}
          <button style={{...btn,width:'100%'}}>Upload and Save</button>
        </form>
      </main>}

      {view==='tasks'&&<main style={{maxWidth:1150,margin:'auto',padding:20}}>
        <h1 style={heading}>Practical Tasks</h1><p style={{...subText,margin:'8px 0 24px'}}>Faculty and companies give real tasks. Complete it, upload proof, get verified score.</p>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(320px,1fr))',gap:18}}>
          {tasks.map(t=><div key={t.id} style={{...glass,padding:24}}><span style={tag}>{t.section}</span><h3 style={{margin:'13px 0 6px'}}>{t.title}</h3><p style={{color:'#475569'}}>{t.skill} / {t.sub} • Deadline {t.deadline}</p><p style={{margin:'11px 0'}}>{t.desc}</p><p style={{fontSize:14}}>Given by <b>{t.by}</b> ({t.role})</p>
            <button style={{...btn,marginTop:15}} onClick={()=>{if(!user||user.role!=='learner'){setAuthMode('login');return alert('Login as learner to submit.')}setForm({...form,section:t.section,skill:t.skill,sub:t.sub,title:t.title+' - Submission'});setView('upload')}}>Submit Proof</button></div>)}
        </div>
      </main>}

      {view==='opportunities'&&<main style={{maxWidth:1150,margin:'auto',padding:20}}>
        <h1 style={heading}>Opportunities</h1><p style={{...subText,margin:'8px 0 24px'}}>Internships, projects, freelance work and jobs connected to verified skills.</p>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(320px,1fr))',gap:18}}>
          {opps.map(o=><div key={o.id} style={{...glass,padding:24}}><span style={tag}>{o.type}</span><h3 style={{margin:'13px 0 6px'}}>{o.title}</h3><p style={{color:'#475569'}}>{o.company} • {o.location}</p><p style={{margin:'10px 0'}}>{o.section} • {o.skill} / {o.sub}</p><p>{o.desc}</p><button style={{...btn,marginTop:15}} onClick={()=>alert(user?'Application submitted with your verified profile.':'Please login to apply.')}>Apply with Verified Profile</button></div>)}
        </div>
      </main>}

      {view==='faculty'&&user?.role==='faculty'&&<main style={{maxWidth:1100,margin:'auto',padding:20}}>
        <h1 style={heading}>Faculty Dashboard</h1><p style={{...subText,marginTop:7}}>{user.name} • {user.subject} • {user.institution}</p>
        <div style={{display:'flex',gap:10,margin:'22px 0',flexWrap:'wrap'}}>
          <button style={{...btn,flex:1,background:facultyTab==='pending'?'#b45309':'rgba(255,255,255,.75)',color:facultyTab==='pending'?'white':'#0f2a5c'}} onClick={()=>setFacultyTab('pending')}>Pending ({pending.length})</button>
          <button style={{...btn,flex:1,background:facultyTab==='approved'?'#15803d':'rgba(255,255,255,.75)',color:facultyTab==='approved'?'white':'#0f2a5c'}} onClick={()=>setFacultyTab('approved')}>Approved ({approved.length})</button>
        </div>
        <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:16}}>{['All',...sectionNames].map(s=><button key={s} style={chip(facultySection===s)} onClick={()=>setFacultySection(s)}>{s}</button>)}</div>
        {facultyTab==='approved'&&<select style={{...input,maxWidth:360}} value={approvedBy} onChange={e=>setApprovedBy(e.target.value)}>{facultyNames.map(n=><option key={n} value={n}>{n==='All'?'All Faculty':n}</option>)}</select>}
        {facultyList.length===0&&<div style={{...glass,padding:28}}>No {facultyTab} talents in this selection.</div>}
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(330px,1fr))',gap:18}}>
          {facultyList.map(p=><div key={p.id} style={{...glass,overflow:'hidden'}}><img src={p.img} style={{width:'100%',height:210,objectFit:'cover'}}/><div style={{padding:18}}>
            <span style={tag}>{p.section}</span><h3 style={{margin:'12px 0 5px'}}>{p.title}</h3><p style={{color:'#475569'}}>{p.name} • {p.skill} / {p.sub}</p><p style={{margin:'10px 0'}}>{p.desc}</p>
            {p.status==='approved'?<div style={{background:'rgba(220,252,231,.9)',padding:12,borderRadius:12}}>Approved by <b>{p.verifiedBy}</b><br/>{p.badge} • Score {p.score}/100<br/>{p.comment}</div>:<>
              <select style={input} onChange={e=>setVerifyData({...verifyData,[p.id]:{...verifyData[p.id],badge:e.target.value}})}>{badges.map(b=><option key={b}>{b}</option>)}</select>
              <input style={input} type="number" min="0" max="100" placeholder="Skill Score /100" onChange={e=>setVerifyData({...verifyData,[p.id]:{...verifyData[p.id],score:e.target.value}})}/>
              <input style={input} placeholder="Faculty Comment" onChange={e=>setVerifyData({...verifyData,[p.id]:{...verifyData[p.id],comment:e.target.value}})}/>
              <div style={{display:'flex',gap:8}}><button style={{...btn,background:'#15803d',flex:1}} onClick={()=>approve(p)}>Approve as {user.name}</button><button style={{...btn,background:'#dc2626'}} onClick={()=>setPosts(posts.filter(x=>x.id!==p.id))}>Reject</button></div>
            </>}
          </div></div>)}
        </div>
        <form style={{...glass,padding:26,marginTop:28}} onSubmit={addTask}><h2 style={{marginBottom:16}}>Create Practical Task</h2><SkillSelectors obj={taskForm} setter={setTaskForm}/>
          <input style={input} placeholder="Task Title" onChange={e=>setTaskForm({...taskForm,title:e.target.value})}/>
          <input style={input} placeholder="Deadline - Eg: 3 Days" onChange={e=>setTaskForm({...taskForm,deadline:e.target.value})}/>
          <textarea style={{...input,height:95}} placeholder="Task Description" onChange={e=>setTaskForm({...taskForm,desc:e.target.value})}/>
          <button style={btn}>Publish Task</button></form>
      </main>}

      {view==='company'&&user?.role==='company'&&<main style={{maxWidth:1000,margin:'auto',padding:20}}>
        <h1 style={heading}>Company Dashboard</h1><p style={{...subText,marginTop:7}}>{user.company||user.name}</p>
        <form style={{...glass,padding:26,marginTop:24}} onSubmit={addTask}><h2 style={{marginBottom:16}}>Create Practical Task</h2><SkillSelectors obj={taskForm} setter={setTaskForm}/>
          <input style={input} placeholder="Task Title" onChange={e=>setTaskForm({...taskForm,title:e.target.value})}/>
          <input style={input} placeholder="Deadline - Eg: 3 Days" onChange={e=>setTaskForm({...taskForm,deadline:e.target.value})}/>
          <textarea style={{...input,height:95}} placeholder="Task Description" onChange={e=>setTaskForm({...taskForm,desc:e.target.value})}/>
          <button style={btn}>Publish Task</button></form>
        <form style={{...glass,padding:26,marginTop:20}} onSubmit={addOpp}><h2 style={{marginBottom:16}}>Post Opportunity</h2><SkillSelectors obj={oppForm} setter={setOppForm}/>
          <select style={input} value={oppForm.type} onChange={e=>setOppForm({...oppForm,type:e.target.value})}><option>Internship</option><option>Project</option><option>Freelance</option><option>Part-time Job</option><option>Full-time Job</option></select>
          <input style={input} placeholder="Opportunity Title" onChange={e=>setOppForm({...oppForm,title:e.target.value})}/>
          <input style={input} placeholder="Location" onChange={e=>setOppForm({...oppForm,location:e.target.value})}/>
          <textarea style={{...input,height:95}} placeholder="Description" onChange={e=>setOppForm({...oppForm,desc:e.target.value})}/>
          <button style={btn}>Publish Opportunity</button></form>
        <h2 style={{...heading,margin:'30px 0 15px'}}>Verified Talents for Hiring</h2>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(310px,1fr))',gap:18}}>{approved.map(p=><TalentCard key={p.id} p={p}/>)}</div>
      </main>}
    </div>
  )
}