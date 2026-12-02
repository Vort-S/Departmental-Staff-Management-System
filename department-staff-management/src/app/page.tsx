export const dynamic="force-dynamic";
import type {Metadata} from "next";
import Link from "next/link";
import {ArrowRight,ArrowUpRight,BookOpen,CalendarDays,Check,CheckCircle2,ChevronRight,ClipboardCheck,FileText,Search,ShieldCheck,Users} from "lucide-react";
import {BrigBrand} from "@/components/BrigLogo";

export const metadata:Metadata={
 title:"Brig — Staff management for academic departments",
 description:"Bring staff records, course allocation and leave approvals together with Brig.",
 alternates:{canonical:"/"}
};

function WorkspaceIllustration(){
 return <div className="zp-product-scene" aria-label="Illustration of Brig's department overview">
   <div className="zp-scene-glow zp-scene-glow-a"/><div className="zp-scene-glow zp-scene-glow-b"/>
   <div className="zp-workspace-window">
     <div className="zp-window-top"><div className="zp-browser-dots" aria-hidden="true"><i/><i/><i/></div><span>Brig / Department overview</span><span className="zp-window-top-right">Workspace</span></div>
     <div className="zp-workspace-inner">
       <div className="zp-mini-nav" aria-hidden="true"><strong>Brig<span>.</span></strong><span className="zp-mini-active">Overview</span><span>Staff</span><span>Courses</span><span>Leave</span><span>Reports</span></div>
       <div className="zp-mini-content">
         <div className="zp-mini-top"><div><small>DEPARTMENT WORKSPACE</small><h3>Good morning</h3></div><span className="zp-mini-profile">CS</span></div>
         <div className="zp-mini-stats"><div><small>Staff records</small><strong><Users size={17}/> Directory</strong></div><div><small>Academic work</small><strong><BookOpen size={17}/> Courses</strong></div><div><small>Requests</small><strong><CalendarDays size={17}/> Leave</strong></div></div>
         <div className="zp-mini-request"><h4>Needs attention</h4><div><span className="zp-mini-req-icon"><ClipboardCheck size={16}/></span><span>Staff account approvals</span><ChevronRight size={15}/></div><div><span className="zp-mini-req-icon"><CalendarDays size={16}/></span><span>Leave decisions</span><ChevronRight size={15}/></div></div>
       </div>
     </div>
   </div>
   <div className="zp-floating-panel zp-floating-leave"><div className="zp-float-icon"><CheckCircle2 size={18}/></div><div><strong>Leave requests</strong><span>Submit · Review · Record</span></div></div>
   <div className="zp-floating-panel zp-floating-record"><div className="zp-float-icon zp-float-icon-blue"><FileText size={18}/></div><div><strong>Staff profiles</strong><span>Organized by department</span></div></div>
 </div>;
}
function StaffArtwork(){
 return <div className="zp-art-panel zp-art-staff" role="img" aria-label="Illustration of a searchable staff directory">
   <div className="zp-art-window">
     <div className="zp-art-window-heading"><div><span>PEOPLE</span><strong>Staff directory</strong></div><span className="zp-art-pill">Department</span></div>
     <div className="zp-art-search"><Search size={16}/><span>Search by name, rank or staff ID</span></div>
     <div className="zp-art-table"><div className="zp-art-table-head"><span>STAFF MEMBER</span><span>RANK</span><span>STATUS</span></div>
       {["Lecturer I","Senior Lecturer","Technologist"].map((rank,i)=><div className="zp-art-table-row" key={rank}>
         <div className="zp-art-person"><span className={`zp-art-avatar zp-art-avatar-${i}`}/><span className="zp-art-skeleton"><i/><small/></span></div>
         <span>{rank}</span><span className="zp-art-status">Active</span>
       </div>)}
     </div>
   </div>
 </div>;
}
function LeaveArtwork(){
 return <div className="zp-art-panel zp-art-leave" role="img" aria-label="Illustration of leave request and approval steps">
   <div className="zp-art-window">
     <div className="zp-art-window-heading"><div><span>OPERATIONS</span><strong>Leave requests</strong></div><span className="zp-art-pill">2026</span></div>
     <div className="zp-leave-intro"><CalendarDays size={20}/><strong>Review a leave request</strong><p>Follow the decision from submission to completion.</p></div>
     <div className="zp-leave-steps">{[{step:"01",title:"Request submitted",status:"Recorded"},{step:"02",title:"HOD review",status:"For decision"},{step:"03",title:"Outcome recorded",status:"Next step"}].map((item,i)=><div className="zp-leave-step" key={item.step}><span>{item.step}</span><div><strong>{item.title}</strong><small>{item.status}</small></div>{i===0?<Check size={15}/>:<span className="zp-leave-dot"/>}</div>)}</div>
   </div>
 </div>;
}
function CourseArtwork(){
 const courses=[["CSC 201","Data Structures","3"],["CSC 301","Database Systems","3"],["CSC 402","Software Engineering","3"]];
 return <div className="zp-art-panel zp-art-course" role="img" aria-label="Illustration of course allocation records">
   <div className="zp-art-window">
     <div className="zp-art-window-heading"><div><span>ACADEMICS</span><strong>Course allocation</strong></div><span className="zp-art-pill">2026/2027</span></div>
     <div className="zp-course-label"><BookOpen size={17}/><span>Teaching assignments</span></div>
     <div className="zp-course-table"><div><span>CODE</span><span>COURSE</span><span>UNITS</span></div>{courses.map(([code,title,units])=><div key={code}><strong>{code}</strong><span>{title}</span><span>{units}</span></div>)}</div>
   </div>
 </div>;
}
const features=[
 {eyebrow:"Employee information",title:"Know your department, at a glance.",body:"Keep staff profiles, employment details and departmental records easy to find and maintain.",items:["Searchable staff directory","Controlled access to private details","Administrative account approvals"],Artwork:StaffArtwork},
 {eyebrow:"Leave management",title:"Make every approval easier to follow.",body:"Requests move from staff to the head of department, with decisions and history recorded in one place.",items:["Online leave requests","Clear review responsibilities","Decision and status history"],Artwork:LeaveArtwork},
 {eyebrow:"Academic coordination",title:"Keep teaching allocations in order.",body:"Manage courses, assign teaching responsibilities and maintain a consistent record for each session.",items:["Course and lecturer assignments","Teaching workload oversight","Reports and departmental updates"],Artwork:CourseArtwork}
];

export default function Home(){
 return <div className="zp-site">
   <header className="zp-header"><div className="zp-container zp-header-inner">
     <Link href="/" aria-label="Brig homepage" className="zp-brand"><BrigBrand/></Link>
     <nav aria-label="Main navigation" className="zp-nav">
       <a href="#features" className="hidden sm:inline-flex">Features</a><a href="#how-it-works" className="hidden md:inline-flex">How it works</a>
       <Link href="/login" className="zp-signin">Sign in</Link><Link href="/register" className="zp-header-action">Request access <ArrowUpRight size={15} aria-hidden="true"/></Link>
     </nav>
   </div></header>
   <main id="main">
     <section className="zp-hero"><div className="zp-container">
       <div className="zp-hero-copy">
         <span className="zp-eyebrow">STAFF MANAGEMENT FOR ACADEMIC DEPARTMENTS</span>
         <h1>Everything your department needs to <span>work in sync.</span></h1>
         <p>Organize staff records, teaching allocations and leave approvals in one easy-to-use departmental workspace.</p>
         <div className="zp-hero-actions"><Link href="/login" className="zp-primary-cta">Open Brig <ArrowRight size={17}/></Link><Link href="/register" className="zp-secondary-cta">Request staff access</Link></div>
       </div>
       <WorkspaceIllustration/>
     </div></section>
     <section className="zp-trust-strip"><div className="zp-container zp-trust-inner"><span>ONE WORKSPACE FOR</span><div><span><Users size={17}/> Staff management</span><span><BookOpen size={17}/> Teaching coordination</span><span><CalendarDays size={17}/> Leave decisions</span><span><ShieldCheck size={17}/> Controlled access</span></div></div></section>
     <section className="zp-overview" id="features" aria-labelledby="zp-overview-heading"><div className="zp-container">
       <span className="zp-eyebrow">WHAT YOU CAN DO WITH BRIG</span><h2 id="zp-overview-heading">Better organized staff records.<br/>Less administrative follow-up.</h2>
       <p>Built around the daily work of academic departments — from keeping employee information current to recording decisions.</p>
     </div></section>
     <div className="zp-features">{features.map(({eyebrow,title,body,items,Artwork},i)=><section key={eyebrow} className={`zp-feature zp-feature-${i+1}`} aria-labelledby={`zp-feature-title-${i}`}><div className="zp-container zp-feature-grid">
       <div className="zp-feature-copy"><span className="zp-eyebrow">{eyebrow}</span><h2 id={`zp-feature-title-${i}`}>{title}</h2><p>{body}</p><ul>{items.map(item=><li key={item}><CheckCircle2 size={17} aria-hidden="true"/>{item}</li>)}</ul></div>
       <Artwork/>
     </div></section>)}</div>
     <section className="zp-workflows" id="how-it-works" aria-labelledby="zp-workflows-heading"><div className="zp-container">
       <div className="zp-workflows-intro"><span className="zp-eyebrow">ACCESS THAT FITS THE ROLE</span><h2 id="zp-workflows-heading">A clear view for every member of staff.</h2><p>Brig is designed for three different responsibilities. Users see the records and actions appropriate to their role.</p></div>
       <div className="zp-role-list">{[{name:"Department staff",detail:"Maintain profiles, submit leave requests and view course assignments.",number:"01"},{name:"Heads of department",detail:"Review leave requests, appraisals and academic workload.",number:"02"},{name:"Administrators",detail:"Approve accounts, maintain staff records and view departmental reports.",number:"03"}].map(item=><div className="zp-role-row" key={item.number}><span>{item.number}</span><strong>{item.name}</strong><p>{item.detail}</p></div>)}</div>
     </div></section>
     <section className="zp-bottom-cta"><div className="zp-container zp-bottom-inner"><div><span>READY TO GET STARTED?</span><h2>Your department work, in one place.</h2><p>Sign in with your existing account or request access from your department administrator.</p></div><div className="zp-bottom-actions"><Link href="/login">Sign in <ArrowRight size={17}/></Link><Link href="/register">Request access</Link></div></div></section>
   </main>
   <footer className="zp-footer"><div className="zp-container"><div><strong>Brig</strong><span>Department operations, organized.</span></div><nav aria-label="Footer"><Link href="/security">Security</Link><Link href="/login">Sign in</Link></nav></div></footer>
 </div>;
}