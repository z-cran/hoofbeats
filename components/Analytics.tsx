"use client";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef, useState } from "react";

type Hit = { path: string; title: string; referrer: string };
declare global {
  interface Window { goatcounter?: { count(hit: Hit): void; get_data(hit: Hit): Record<string, unknown> } }
}

const CODE = process.env.NEXT_PUBLIC_GOATCOUNTER_CODE;

/** Counts page views with GoatCounter. Sends the page's path but never its query, which can hold a challenge score. */
function Counter({ code }: { code: string }) {
  const path = usePathname(), [ready, setReady] = useState(false), arrived = useRef(false);
  const start = () => {
    const gc = window.goatcounter;
    if (!gc?.get_data) return;
    // The script adds the query as `q` whatever path it is given.
    const data = gc.get_data;
    gc.get_data = hit => ({ ...data(hit), q: "" });
    setReady(true);
  };
  useEffect(() => {
    if (!ready) return;
    // Only the first page has a referrer worth knowing, and only if it is another site.
    const from = arrived.current || document.referrer.startsWith(`${location.origin}/`) ? "" : document.referrer;
    arrived.current = true;
    // No title: it can still be the previous page's at this point.
    try { window.goatcounter?.count({ path, title: "", referrer: from }); } catch { /* storage blocked: not counted */ }
  }, [ready, path]);
  return <Script src="https://gc.zgo.at/count.js" data-goatcounter={`https://${code}.goatcounter.com/count`} data-goatcounter-settings='{"no_onload":true}' onReady={start} />;
}

/** Off unless the build sets a site code, so local and test builds are never counted. */
export default function Analytics() {
  return CODE ? <Counter code={CODE} /> : null;
}
