"use client";
import { useEffect, useRef, useState } from "react";
import { Enquiry } from "./enquiry";

export function ContactDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [request, setRequest] = useState<{ initial: string; subject: string }>();
  useEffect(() => {
    function open(event: MouseEvent) {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey ||
          event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
      const a = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!a || a.target || a.origin !== location.origin || a.pathname !== "/contact" ||
          !dialog.current?.showModal) return;
      event.preventDefault();
      const params = new URL(a.href).searchParams;
      const type = params.get("type") || "";
      setRequest({ initial: ["candidate","hiring","terms"].includes(type) ? type : "contact",
        subject: (params.get("role") || "").slice(0,200) });
    }
    document.addEventListener("click",open,true);
    return () => document.removeEventListener("click",open,true);
  }, []);
  useEffect(() => {
    if (request) {
      dialog.current?.showModal();
      dialog.current?.querySelector<HTMLInputElement>('input[name="name"]')?.focus({preventScroll:true});
      if (dialog.current) dialog.current.scrollTop=0;
    }
  },[request]);
  return <dialog ref={dialog} className="callback" aria-labelledby="callback-title"
    onClose={()=>setRequest(undefined)} onClick={e=>{if(e.target===e.currentTarget) dialog.current?.close()}}>
    <div className="contact">
      <button type="button" className="dismiss" aria-label="Close" onClick={()=>dialog.current?.close()}>
        <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><path stroke="currentColor" strokeWidth="1.6" d="m4 4 12 12M16 4 4 16"/></svg>
      </button>
      {request && <Enquiry {...request} close={()=>dialog.current?.close()}/>}
    </div>
  </dialog>;
}
