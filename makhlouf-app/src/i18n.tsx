import React,{createContext,useContext,useState,useMemo,useEffect} from 'react';
import {load,save} from './storage';
import {T} from './translations';
type Lang='fr'|'en'|'ar';
const Ctx=createContext<any>(null);
export function I18nProvider({children}:{children:React.ReactNode}){
  const [lang,setLang]=useState<Lang>('fr');
  useEffect(()=>{load('lang').then(l=>{if(l==='fr'||l==='en'||l==='ar')setLang(l)})},[]);
  const v=useMemo(()=>({lang,setLang:(l:Lang)=>{setLang(l);save('lang',l)},rtl:lang==='ar',t:(k:string):string=>T[lang][k]??T.fr[k]??k}),[lang]);
  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;
}
export const useI18n=()=>useContext(Ctx);
