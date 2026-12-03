import type {SVGProps} from "react";

/**
 * Brig's two sails double as the counters of a letter B.
 * The cobalt/sky-blue treatment is shared by the homepage, portal and favicon.
 */
export function BrigMark({className,...props}:SVGProps<SVGSVGElement>){
 return <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" {...props}>
  <rect width="64" height="64" rx="14" fill="#1648E5"/>
  <path d="M20 13V50" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round"/>
  <path d="M24 14C36 15 43 19 43 26C43 32 35 35 24 35V14Z" fill="#FFFFFF"/>
  <path d="M24 34C41 34 49 39 49 45C49 51 41 53 24 53V34Z" fill="#A5E4FF"/>
  <path d="M11 52H53C47 58 22 59 11 52Z" fill="#FFFFFF"/>
 </svg>;
}
export function BrigBrand({inverse=false,compact=false}:{inverse?:boolean;compact?:boolean}){
 return <span className={`brig-brand${inverse?" brig-brand--inverse":""}`}>
  <BrigMark className={compact?"brig-brand-icon brig-brand-icon--compact":"brig-brand-icon"}/>
  <span className="brig-wordmark">Brig</span>
 </span>;
}
