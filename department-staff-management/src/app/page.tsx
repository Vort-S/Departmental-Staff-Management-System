export const dynamic = "force-dynamic";
import Link from "next/link";
import type {Metadata} from "next";
import {ArrowRight,ArrowUpRight} from "lucide-react";
import {BrigBrand} from "@/components/BrigLogo";
import {CampusPhoto} from "@/components/CampusPhoto";

export const metadata:Metadata={
  title:"Brig — Department staff portal",
  description:"Manage departmental staff records, teaching assignments and leave requests in Brig.",
  alternates:{canonical:"/"}
};

const services=[
  {number:"01",title:"Staff records",description:"Find staff profiles, maintain appointments and keep contact and departmental details up to date.",href:"/login"},
  {number:"02",title:"Teaching assignments",description:"Keep a record of courses, lecturers and teaching workloads for each academic session.",href:"/login"},
  {number:"03",title:"Leave and attendance",description:"Submit leave requests, record decisions and review attendance across the department.",href:"/login"},
  {number:"04",title:"Department records",description:"Share announcements, maintain documents and review reports when your role permits.",href:"/login"}
];
const roles=[
  {title:"Staff",description:"View your profile, teaching assignments and leave history."},
  {title:"Head of department",description:"Review leave requests and coordinate academic work."},
  {title:"Administrator",description:"Maintain staff records, approve accounts and oversee access."}
];

export default function Home(){
  return <div className="portal-site">
    <header className="portal-header">
      <div className="portal-container portal-header-inner">
        <Link href="/" aria-label="Brig home" className="portal-brand-link"><BrigBrand/></Link>
        <nav aria-label="Main navigation" className="portal-header-nav">
          <a className="portal-text-link hidden sm:inline-flex" href="#services">What Brig does</a>
          <a className="portal-text-link hidden sm:inline-flex" href="#access">Account access</a>
          <Link href="/login" className="btn portal-header-cta">Sign in <ArrowRight size={16} aria-hidden="true"/></Link>
        </nav>
      </div>
    </header>
    <main id="main">
      <section className="portal-intro" aria-labelledby="portal-title">
        <div className="portal-container portal-intro-grid">
          <div className="portal-intro-copy">
            <p className="portal-eyebrow">Departmental staff portal</p>
            <h1 id="portal-title">A clear record of departmental work.</h1>
            <p className="portal-lead">Brig helps academic departments maintain staff information, allocate teaching, process leave requests and keep administrative records together.</p>
            <div className="portal-actions">
              <Link href="/login" className="btn">Sign in to Brig <ArrowRight size={17} aria-hidden="true"/></Link>
              <Link href="/register" className="btn btn-outline">Request staff access</Link>
            </div>
            <p className="portal-small-note">Access is limited to verified and approved departmental accounts.</p>
          </div>
          <div className="portal-intro-visual">
            <CampusPhoto kind="campus" className="relative h-full w-full" priority sizes="(max-width: 900px) 100vw, 44vw"/>
            <div className="portal-photo-label">For the people behind the department</div>
          </div>
        </div>
      </section>
      <section id="services" className="portal-section" aria-labelledby="services-heading">
        <div className="portal-container portal-section-grid">
          <div>
            <p className="portal-eyebrow">Inside the workspace</p>
            <h2 id="services-heading" className="portal-section-heading">The everyday work, properly accounted for.</h2>
            <p className="portal-section-description">One place to keep records current and decisions traceable, without switching between separate files.</p>
          </div>
          <div className="portal-services-list">
            {services.map(item=><div className="portal-service-row" key={item.number}>
              <span className="portal-service-number">{item.number}</span>
              <div><h3>{item.title}</h3><p>{item.description}</p></div>
            </div>)}
          </div>
        </div>
      </section>
      <section id="access" className="portal-access" aria-labelledby="access-heading">
        <div className="portal-container">
          <div className="portal-access-heading">
            <div>
              <p className="portal-eyebrow">Who uses Brig</p>
              <h2 id="access-heading" className="portal-section-heading">Different responsibilities. Appropriate access.</h2>
            </div>
            <p>Each account has permissions for the work its holder needs to do.</p>
          </div>
          <div className="portal-role-grid">
            {roles.map((item,i)=><article className="portal-role" key={item.title}>
              <span className="portal-role-index">0{i+1}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>)}
          </div>
        </div>
      </section>
      <section className="portal-entry" aria-labelledby="entry-heading">
        <div className="portal-container portal-entry-inner">
          <div>
            <p className="portal-eyebrow portal-eyebrow-light">Staff account access</p>
            <h2 id="entry-heading">New to Brig?</h2>
            <p>Register with your institutional email and staff ID. Verify your email, then wait for your department administrator to approve access.</p>
          </div>
          <Link href="/register" className="portal-entry-link">Request access <ArrowUpRight size={19} aria-hidden="true"/></Link>
        </div>
      </section>
    </main>
    <footer className="portal-footer">
      <div className="portal-container portal-footer-inner">
        <div><strong>Brig</strong><span>Department operations, organized.</span></div>
        <nav aria-label="Footer links"><Link href="/login">Sign in</Link><Link href="/security">Security</Link></nav>
      </div>
    </footer>
  </div>;
}
