'use client';
import {createContext,useContext,useSyncExternalStore,type ReactNode} from 'react';
import {EMPTY,sanitizeProgress,type Progress} from '../../lib/tarot';
const KEY='healxyz-progress-v1';
let cache:Progress=EMPTY;
let rawCache:string|null|undefined;
let memoryOnly=false;
const listeners=new Set<()=>void>();
function read():Progress {
 if(typeof window==='undefined')return EMPTY;
 if(memoryOnly)return cache;
 try{const raw=localStorage.getItem(KEY);if(raw!==rawCache){rawCache=raw;cache=raw?sanitizeProgress(JSON.parse(raw)):EMPTY;}return cache;}catch{return cache;}
}
function subscribe(cb:()=>void){listeners.add(cb);window.addEventListener('storage',cb);return()=>{listeners.delete(cb);window.removeEventListener('storage',cb);};}
function update(fn:(p:Progress)=>Progress){cache=fn(read());try{rawCache=JSON.stringify(cache);localStorage.setItem(KEY,rawCache);}catch{memoryOnly=true;}listeners.forEach(fn=>fn());}
const Context=createContext<{progress:Progress;update:typeof update}>({progress:EMPTY,update:()=>{}});
export default function ProgressProvider({children}:{children:ReactNode}){const progress=useSyncExternalStore(subscribe,read,()=>EMPTY);return <Context.Provider value={{progress,update}}>{children}</Context.Provider>;}
export const useProgress=()=>useContext(Context);
