import {getUser} from "@/lib/session";
import {db} from "@/db/client";
import {departments} from "@/db/schema";
import {eq} from "drizzle-orm";
import {redirect} from "next/navigation";
import {Nav} from "@/components/Nav";

export const dynamic="force-dynamic";

export default async function AppLayout({children}:{children:React.ReactNode}){
  const user=await getUser();
  if(!user)redirect("/login");
  if(user.forcePasswordChange)redirect("/change-password");

  const [department]=await db.select({name:departments.name})
    .from(departments).where(eq(departments.id,user.departmentId)).limit(1);
  const roleLabel=user.role==="HOD"?"Head of department":user.role==="ADMIN"?"Administrator":"Staff";

  return <div className="workspace-shell">
    <Nav role={user.role} email={user.email}/>
    <header className="workspace-header" aria-label="Department workspace">
      <div className="workspace-header-department">
        <strong>{department?.name??"Department"}</strong>
        <span aria-hidden="true">/</span>
        <span>Staff workspace</span>
      </div>
      <div className="workspace-header-account">
        <span className="workspace-header-role">{roleLabel}</span>
        <span className="workspace-avatar" aria-hidden="true">{user.email.charAt(0).toUpperCase()}</span>
      </div>
    </header>
    <main id="main" className="layout-main workspace-main p-4 sm:p-6 lg:p-9"><div className="max-w-[1240px] mx-auto">{children}</div></main>
  </div>;
}
