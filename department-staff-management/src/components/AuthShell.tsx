import Link from "next/link";
import type {ReactNode} from "react";
import {ArrowLeft} from "lucide-react";
import {BrigBrand} from "@/components/BrigLogo";

/** Public authentication screens use the same restrained institutional layout. */
export function AuthShell({title,description,children,wide=false}:{title:string,description:string,children:ReactNode,wide?:boolean}){
  return <main id="main" className="account-layout">
    <aside className="account-information" aria-label="Brig department portal">
      <div className="account-information-inner">
        <Link href="/" aria-label="Brig homepage" className="inline-flex"><BrigBrand inverse/></Link>
        <div className="account-information-content">
          <p className="account-kicker">Departmental staff portal</p>
          <h2>One system for the records that matter.</h2>
          <p>Staff information, course allocation and leave decisions, with access appropriate to each role.</p>
          <div className="account-information-rule"/>
          <p className="account-small">For staff, heads of department and administrators.</p>
        </div>
        <div className="account-information-footer">Brig · Department operations, organized.</div>
      </div>
    </aside>
    <section className="account-form-area">
      <div className={`account-form-content ${wide?"account-form-content-wide":""}`}>
        <Link href="/" className="account-back"><ArrowLeft size={17} aria-hidden="true"/> Back to Brig</Link>
        <div className="lg:hidden mt-8"><BrigBrand/></div>
        <header className="account-form-heading"><h1>{title}</h1><p>{description}</p></header>
        {children}
      </div>
    </section>
  </main>;
}
