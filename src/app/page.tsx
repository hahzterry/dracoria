'use client';
import Link from 'next/link';
import TarotCard from './components/TarotCard';
import {useProgress} from './components/ProgressProvider';
import {DECK,LESSONS,level,xp} from '../lib/tarot';
export default function Home(){const {progress}=useProgress();const next=LESSONS.find(l=>!progress.awards.some(a=>a.lessonId===l.id));return <div className="shell">
 <section className="hero">
 <div className="hero-copy"><div className="eyebrow"><span className="dot"/> A NEW WAY TO LEARN TAROT</div><h1>Find your <em>next arcana.</em></h1><p>Learn the cards. Read the symbols. Level up through the Tarot Academy and collect a card for every class you pass.</p><div className="actions"><Link href="/play" className="button primary">Start playing <span>→</span></Link><Link className="button secondary" href="/academy">Enter the Academy</Link></div><div className="hero-meta"><span>78 cards</span><span>10 classes</span><span>Free to play</span></div></div>
 <div className="hero-art" aria-label="Illustrated tarot cards"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="hero-deck"><div className="fan-left"><TarotCard card={DECK[18]}/></div><div className="fan-right"><TarotCard card={DECK[19]}/></div><div className="fan-front"><TarotCard card={DECK[17]}/></div></div><span className="hero-star one">✦</span><span className="hero-star two">✧</span></div>
 </section>
 <div className="dashboard"><div><span className="muted">ACADEMY LEVEL</span><strong>{String(level(progress)).padStart(2,'0')}</strong></div><div><span className="muted">TOTAL XP</span><strong>{xp(progress)}</strong></div><div><span className="muted">CLASSES PASSED</span><strong>{progress.awards.length}<small> / 10</small></strong></div><div><span className="muted">CARDS DISCOVERED</span><strong>{progress.seen.length}<small> / 78</small></strong></div></div>
 <section className="section"><div className="section-title"><div><div className="eyebrow">CHOOSE YOUR PATH</div><h2>Make every draw count.</h2></div></div><div className="path-grid">
 <Link href="/play" className="path-card"><div className="path-icon">☾</div><span className="tag">PLAY</span><h3>Daily Arcana</h3><p>Draw a daily card, reveal its meaning and complete a quick challenge for XP.</p><span className="arrow">Play now →</span></Link>
 <Link href="/academy" className="path-card"><div className="path-icon">✺</div><span className="tag">LEARN</span><h3>{next?next.title:'Academy complete'}</h3><p>{next?next.focus:'Revisit your courses and download your achievement cards.'}</p><span className="arrow">Continue learning →</span></Link>
 <Link href="/collection" className="path-card"><div className="path-icon">✧</div><span className="tag">COLLECT</span><h3>Your Arcana Vault</h3><p>Explore the entire tarot deck and collect your earned vertical class cards.</p><span className="arrow">View collection →</span></Link>
 </div></section><section className="callout"><div><h2>Never drawn a card?</h2><p>Start here for the rules, reading layouts, XP and level progression.</p></div><Link className="button secondary" href="/how-to-play">How to play →</Link></section>
 </div>;}
