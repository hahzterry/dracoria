import type {TarotCard as Card} from '../../lib/tarot';
import type {CSSProperties} from 'react';
export default function TarotCard({card,reversed=false,small=false}:{card:Card;reversed?:boolean;small?:boolean}){
 return <div className={'tarot-card'+(small?' small':'')+(reversed?' reverse':'')} style={{'--card-accent':card.color} as CSSProperties}>
  <div className="card-border"><div className="card-top"><span>HEAL / XYZ</span><span>{card.numeral}</span></div>
  <div className="card-ornament"><span className="ring r1"/><span className="ring r2"/><span className="ring r3"/><span className="card-symbol">{card.symbol}</span><i className="spark spark1">✦</i><i className="spark spark2">✦</i><i className="spark spark3">✧</i></div>
  <div className="card-bottom"><div className="card-suit">{card.suit}</div><strong>{card.name}</strong><span>{reversed?'REVERSED':'UPRIGHT'}</span></div></div>
 </div>;
}
