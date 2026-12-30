'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useProgress} from './ProgressProvider';
import {level} from '../../lib/tarot';
const links=[['/','Home'],['/play','Play'],['/how-to-play','How to Play'],['/academy','Tarot Academy'],['/collection','Collection']];
export default function SiteNav(){const pathname=usePathname();const {progress}=useProgress();return <header className="site-header"><div className="nav-inner"><Link className="brand" href="/"><span className="brand-mark">✦</span> HEAL<span>XYZ</span></Link><nav aria-label="Main navigation">{links.map(([href,label])=><Link key={href} className={pathname===href?'active':''} href={href}>{label}</Link>)}</nav><Link className="level-pill" href="/academy"><span>✦</span> LV {level(progress)}</Link></div></header>;}
