"use client";
import { useMemo } from "react";
import katex from "katex";

// Inline TeX: \(...\), $...$; display TeX: \[...\], $$...$$.
// Plain Unicode math is displayed unchanged. KaTeX never trusts user HTML.
const MATH = /(\\\[[\s\S]*?\\\]|\$\$[\s\S]*?\$\$|\\\([\s\S]*?\\\)|(?<!\$)\$[^\n$]+?\$(?!\$))/g;
export function MathText({text,className=""}:{text:unknown;className?:string}) {
  const parts=useMemo(()=>{
    const s=String(text??'');const result:{raw:string;math:boolean;display:boolean}[]=[];
    let end=0;
    for(const match of s.matchAll(MATH)) {
      const at=match.index??0;if(at>end)result.push({raw:s.slice(end,at),math:false,display:false});
      const raw=match[0];const display=raw.startsWith('$$')||raw.startsWith('\\[');
      const tex=raw.slice(display?2:raw.startsWith('$')?1:2,-(display?2:raw.startsWith('$')?1:2));
      result.push({raw:tex,math:true,display});end=at+raw.length;
    }
    if(end<s.length)result.push({raw:s.slice(end),math:false,display:false});
    return result;
  },[text]);
  return <span className={`whitespace-pre-wrap break-words ${className}`}>
    {parts.map((p,i)=>{if(!p.math)return <span key={i}>{p.raw}</span>;
      try {const html=katex.renderToString(p.raw,{displayMode:p.display,throwOnError:true,strict:'warn',trust:false,maxExpand:1000});
        return <span key={i} className={p.display?'block my-2 overflow-x-auto max-w-full':'inline-block max-w-full align-middle'} dangerouslySetInnerHTML={{__html:html}}/>;
      }catch{return <span key={i} className="text-rose-700" title="Công thức LaTeX chưa được hỗ trợ">{p.raw}</span>;}
    })}
  </span>;
}
