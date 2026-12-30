import type {Metadata} from 'next';
import './globals.css';
import ProgressProvider from './components/ProgressProvider';
import SiteNav from './components/SiteNav';
export const metadata:Metadata={title:{default:'HealXYZ | Tarot Academy & Card Game',template:'%s | HealXYZ'},description:'Learn the 78 tarot cards, practice reflective readings, unlock levels and collect shareable achievement cards.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><ProgressProvider><SiteNav/><main>{children}</main><footer className="site-footer"><span>✦ HEALXYZ</span><p>Tarot is a symbolic learning and reflection practice, not a guarantee or professional advice.</p><span>Progress stays in this browser.</span></footer></ProgressProvider></body></html>;}
