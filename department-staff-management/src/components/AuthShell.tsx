import Link from "next/link";
import type {ReactNode} from "react";
import {ArrowLeft,CheckCircle2,BookOpen,Users,CalendarDays} from "lucide-react";
import {BrigBrand} from "@/components/BrigLogo";

/** A focused account form with original, functional product visuals. */
export function AuthShell({title,description,children,wide=false}:{title:string,description:string,children:ReactNode,wide?:boolean}){
 return <main id="main" className="account-layout zp-account-layout">
   <aside className="account-information zp-account-side" aria-label="About Brig">
     <div className="account-information-inner">
       <Link href="/" aria-label="Brig homepage" className="inline-flex"><BrigBrand inverse/></Link>
       <div className="account-information-content zp-account-intro">
         <p className="account-kicker">DEPARTMENT WORKSPACE</p>
         <h2>Less paperwork.<br/>More time for the work that matters.</h2>
         <p>Staff records, course coordination and approvals — organized in one place.</p>
         <div className="zp-account-tiles">
           <span><Users size={19}/> Staff records <CheckCircle2 size={16}/></span>
           <span><BookOpen size={19}/> Course allocations <CheckCircle2 size={16}/></span>
           <span><CalendarDays size={19}/> Leave management <CheckCircle2 size={16}/></span>
         </div>
       </div>
       <p className="account-information-footer">Brig · Department operations, organized.</p>
     </div>
   </aside>
   <section className="account-form-area zp-account-form">
     <div className={`account-form-content ${wide?"account-form-content-wide":""}`}>
       <Link href="/" className="account-back"><ArrowLeft size={17} aria-hidden="true"/> Back to Brig</Link>
       <div className="lg:hidden mt-8"><BrigBrand/></div>
       <header className="account-form-heading"><h1>{title}</h1><p>{description}</p></header>
       {children}
     </div>
   </section>
 </main>;
}