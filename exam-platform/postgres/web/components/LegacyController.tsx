'use client';
import {useEffect} from 'react';
// The static React DOM is mounted before attaching the existing JS controller.
// Do not run the legacy script twice on StrictMode or HMR. Full reload on navigation.
export default function LegacyController(){
 useEffect(()=>{
  if(document.getElementById('legacy-exam-controller'))return;
  const script=document.createElement('script');script.id='legacy-exam-controller';script.type='module';script.src='/app.js';
  document.body.append(script);
 },[]);
 return null;
}
