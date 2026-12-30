export type TarotCard = { id: string; name: string; suit: string; numeral: string; meaning: string; reversed: string; symbol: string; color: string };
const majorData = [
 ['The Fool','new beginnings and openness','recklessness or hesitation','✦'],
 ['The Magician','skill, intention and resourcefulness','scattered focus or unused skills','☿'],
 ['The High Priestess','intuition and inner knowledge','ignoring intuition or hidden confusion','☾'],
 ['The Empress','nurture, abundance and creativity','overgiving or creative blocks','❀'],
 ['The Emperor','structure, responsibility and boundaries','rigidity or control','♜'],
 ['The Hierophant','tradition, teaching and shared values','questioning conventions','✧'],
 ['The Lovers','alignment, relationships and meaningful choices','misalignment or indecision','♡'],
 ['The Chariot','direction, determination and discipline','loss of direction or rushing','➶'],
 ['Strength','courage, patience and compassion','self-doubt or forcing a situation','☀'],
 ['The Hermit','reflection, solitude and insight','isolation or avoidance','✷'],
 ['Wheel of Fortune','cycles, change and opportunity','resistance to change or setbacks','◎'],
 ['Justice','fairness, accountability and balance','bias or avoiding responsibility','⚖'],
 ['The Hanged Man','pause, surrender and a new perspective','stagnation or resistance','◇'],
 ['Death','endings, transition and renewal','clinging to what has ended','✿'],
 ['Temperance','moderation, integration and patience','imbalance or extremes','∞'],
 ['The Devil','attachments, temptation and constraints','recognizing or releasing limiting patterns','⛓'],
 ['The Tower','disruption, revelation and rebuilding','delaying necessary change','ϟ'],
 ['The Star','hope, inspiration and renewal','discouragement or loss of faith','✶'],
 ['The Moon','uncertainty, dreams and the subconscious','clarity emerging or confusion','☽'],
 ['The Sun','joy, vitality and clarity','temporary doubt or muted joy','☀'],
 ['Judgement','reflection, awakening and accountability','harsh self-judgment or avoidance','✸'],
 ['The World','completion, integration and achievement','unfinished business or delayed closure','◉'],
] as const;
const ranks = ['Ace','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Page','Knight','Queen','King'];
const minorData = [
 {name:'Wands',symbol:'✴',color:'#eea36a',meanings:['inspiration and creative spark','planning and future vision','expansion and foresight','celebration and community','competition and tension','recognition and success','standing your ground','movement and momentum','resilience and persistence','responsibility and burdens','curiosity and enthusiasm','action and adventure','confidence and warmth','visionary leadership']},
 {name:'Cups',symbol:'☾',color:'#75dbcf',meanings:['emotional openness','connection and partnership','friendship and celebration','contemplation and apathy','grief and disappointment','nostalgia and kindness','imagination and choices','leaving what no longer serves','contentment and gratitude','harmony and belonging','emotional messages and curiosity','romance and idealism','empathy and emotional wisdom','emotional balance and compassion']},
 {name:'Swords',symbol:'†',color:'#a8c4ff',meanings:['clarity and a new idea','difficult decisions','heartache and truth','rest and recovery','conflict and its cost','transition toward calmer waters','strategy and discretion','feeling restricted','worry and mental strain','painful endings','curiosity and communication','determined action','discernment and honesty','reason and intellectual authority']},
 {name:'Pentacles',symbol:'✧',color:'#e7c96d',meanings:['a practical opportunity','balancing responsibilities','teamwork and craftsmanship','security and holding on','hardship and exclusion','generosity and reciprocity','patience and investment of effort','practice and mastery','independence and comfort','legacy and stability','study and practical ambition','reliability and steady effort','resourcefulness and care','stability and responsible leadership']},
] as const;
const roman = ['0','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI'];
export const DECK: TarotCard[] = [
 ...majorData.map(([name,meaning,reversed,symbol],i)=>({id:'major-'+i,name,meaning,reversed,symbol,suit:'Major Arcana',numeral:roman[i],color:'#d9b8ff'})),
 ...minorData.flatMap(suit=>ranks.map((rank,i)=>({id:suit.name.toLowerCase()+'-'+(i+1),name:rank+' of '+suit.name,suit:suit.name,numeral:String(i+1),meaning:suit.meanings[i],reversed:'a block, excess or inward expression of '+suit.meanings[i],symbol:suit.symbol,color:suit.color})))
];
export type Question = { prompt:string; options:string[]; correct:number; explanation:string };
export type Lesson = {id:string; title:string; award:string; focus:string; symbol:string; color:string; sections:{title:string; text:string}[]; questions:Question[]};
const q=(prompt:string, options:string[],correct:number,explanation:string):Question=>({prompt,options,correct,explanation});
const s=(title:string,text:string)=>({title,text});
export const LESSONS: Lesson[] = [
 {id:'foundations',title:'Tarot Foundations',award:'The Initiate',focus:'Understand the deck and read symbols with confidence.',symbol:'✦',color:'#eacc8c',sections:[
 s('The language of tarot','A standard tarot deck has 78 cards: 22 Major Arcana and 56 Minor Arcana. Tarot can be used as symbolic reflection, a creative practice or storytelling. Interpretations are traditions, not objective predictions.'),
 s('See before you interpret','Notice imagery, symbols, numbers and colors. Ask an open-ended question, such as “What perspective might help me today?” The card is a prompt, not an instruction.'),
 s('Read in context','A card meaning changes with the question and its position. Start with one card, record your interpretation, and consider alternatives without assuming certainty.')
 ],questions:[
 q('How many cards are in a standard tarot deck?',['52','78','22','100'],1,'There are 22 Major and 56 Minor Arcana cards.'),
 q('What is the Major Arcana usually associated with?',['Shopping lists','Exact predictions','Broad life themes','Only money'],2,'Major Arcana often represents broad themes and archetypes.'),
 q('Which is an open-ended reflection question?',['What perspective could help me?','What exact date will I become rich?','Will everyone obey me?','What is guaranteed?'],0,'Open questions support exploration without promising certainty.'),
 q('What should you notice before interpreting?',['Only the card name','Only the last card','Nothing','Symbols, imagery and context'],3,'Observation helps ground an interpretation.'),
 q('A tarot card is best treated as…',['A medical diagnosis','A reflection prompt','A guaranteed prediction','A legal decision'],1,'Cards can support reflection, not replace evidence or professional advice.')
 ]},
 {id:'major',title:'Major Arcana',award:'The Archetype Keeper',focus:'Explore the 22 archetypes and the Fool’s journey.',symbol:'☀',color:'#eac57e',sections:[
 s('The Fool’s journey','The 22 Major Arcana describe symbolic experiences, from the openness of the Fool (0) to the integration of the World (XXI).'),
 s('Change and reflection','The Hermit represents introspection, the Tower disruption, Death transition and the Star renewed hope. These are metaphors, not literal events.'),
 s('Agency and choices','The Magician suggests using available skills; Justice suggests fairness and accountability; Strength suggests patient courage.')
 ],questions:[
 q('Which card begins the Major Arcana?',['The World','Justice','The Fool','The Star'],2,'The Fool is numbered 0.'),
 q('What does Death commonly symbolize?',['A literal prediction','Transition and renewal','Guaranteed danger','Financial profit'],1,'Death commonly symbolizes endings and change.'),
 q('Which card emphasizes inward reflection?',['The Hermit','The Chariot','The Sun','The Tower'],0,'The Hermit evokes solitude and insight.'),
 q('Which card is often linked to disruption?',['The Empress','The Lovers','Temperance','The Tower'],3,'The Tower represents upheaval and revelation.'),
 q('Which card completes the sequence?',['The Moon','The World','Strength','The Fool'],1,'The World (XXI) symbolizes integration and completion.')
 ]},
 {id:'wands',title:'Wands & Creativity',award:'The Flame Weaver',focus:'Learn fire, motivation, creative energy and action.',symbol:'✴',color:'#f2a46c',sections:[
 s('The suit of fire','Wands generally relates to inspiration, ambition, action and creative energy. Ace of Wands represents a creative spark.'),
 s('Action and challenge','Two of Wands suggests planning. Five of Wands suggests competition. Eight of Wands suggests momentum. Ten of Wands suggests burdens.'),
 s('Court cards','Page suggests curiosity, Knight action, Queen confidence and King vision. Court cards may represent attitudes, roles or people, not necessarily gender.')
 ],questions:[
 q('Wands generally corresponds to…',['Water','Earth','Air','Fire'],3,'Wands is commonly linked to fire and action.'),
 q('Which signifies a creative spark?',['Ace of Wands','Ten of Wands','Five of Wands','King of Wands'],0,'The Ace represents beginnings and inspiration.'),
 q('Five of Wands often suggests…',['Completion','Competition','Rest','Financial security'],1,'The Five can symbolize creative tension.'),
 q('Which suggests movement and momentum?',['Four of Wands','Page of Wands','Eight of Wands','Two of Wands'],2,'Eight of Wands is often associated with swift progress.'),
 q('Ten of Wands often represents…',['A new spark','A romantic union','Rest','Burdens'],3,'Ten of Wands highlights responsibility and carrying too much.')
 ]},
 {id:'cups',title:'Cups & Emotion',award:'The Tide Reader',focus:'Interpret water, connection, intuition and feelings.',symbol:'☾',color:'#7bdbc9',sections:[
 s('The suit of water','Cups relates to feelings, relationships, intuition and emotional experience. Ace of Cups represents openness; Two of Cups suggests connection.'),
 s('Feelings in motion','Three of Cups celebrates friendship; Five of Cups explores grief; Eight of Cups is about leaving what no longer serves.'),
 s('Emotional maturity','Queen of Cups suggests empathy and King of Cups suggests emotional balance. Tarot cannot reveal another person’s private thoughts with certainty.')
 ],questions:[
 q('Cups commonly corresponds to…',['Water','Fire','Earth','Air'],0,'Water is associated with emotion.'),
 q('Which may symbolize partnership?',['Ten of Wands','Two of Cups','Five of Swords','Ace of Pentacles'],1,'Two of Cups is associated with connection.'),
 q('Three of Cups commonly represents…',['Avoidance','Conflict','Friendship and celebration','Rigid control'],2,'Three of Cups often symbolizes community and joy.'),
 q('What can Eight of Cups suggest?',['Guaranteed betrayal','A medical condition','Exact timing','Leaving what no longer serves'],3,'Eight of Cups can prompt reflection on what to leave behind.'),
 q('King of Cups can represent…',['Emotional balance','Unavoidable grief','Literal royalty','Financial investment'],0,'The King suggests emotional maturity.')
 ]},
 {id:'swords',title:'Swords & Clarity',award:'The Blade of Insight',focus:'Study air, decisions, truth and communication.',symbol:'†',color:'#b0c5ff',sections:[
 s('The suit of air','Swords relates to thought, communication, truth and conflict. Ace of Swords suggests clarity or a new idea.'),
 s('Choices and rest','Two of Swords represents a difficult choice; Four of Swords suggests rest; Six of Swords suggests transition.'),
 s('Mental narratives','Nine of Swords can symbolize worry. A reading can invite reflection, but is not a diagnosis or a replacement for mental health support.')
 ],questions:[
 q('Which element is associated with Swords?',['Earth','Air','Water','Fire'],1,'Swords is associated with air and thought.'),
 q('The Ace of Swords often suggests…',['Abundance','Warmth','Clarity','Celebration'],2,'The Ace symbolizes a new idea or clarity.'),
 q('Which commonly suggests rest?',['Two of Swords','Eight of Swords','Nine of Swords','Four of Swords'],3,'The Four suggests pausing or recovering.'),
 q('Two of Swords is associated with…',['A difficult decision','Emotional fulfillment','A new relationship','Completion'],0,'The Two reflects indecision or weighing options.'),
 q('Nine of Swords may represent…',['A guaranteed disaster','Worry','Good financial returns','A diagnosis'],1,'Nine of Swords commonly evokes anxiety or worry, not diagnosis.')
 ]},
 {id:'pentacles',title:'Pentacles & Grounding',award:'The Earth Alchemist',focus:'Explore earth, work, resources and everyday practice.',symbol:'✧',color:'#b8d98d',sections:[
 s('The suit of earth','Pentacles relates to practical matters, resources, work and stability. Ace of Pentacles is a practical opportunity.'),
 s('Craft and patience','Three of Pentacles suggests collaboration; Seven of Pentacles suggests patience; Eight of Pentacles suggests skill through practice.'),
 s('Security and stewardship','Nine of Pentacles can signify independence, Ten of Pentacles legacy and King of Pentacles responsibility. No card guarantees financial outcomes.')
 ],questions:[
 q('Pentacles corresponds to…',['Air','Fire','Earth','Water'],2,'Earth symbolizes practical, grounded matters.'),
 q('Which card represents practical opportunity?',['Eight of Cups','Two of Swords','Five of Wands','Ace of Pentacles'],3,'The Ace suggests a practical new beginning.'),
 q('Three of Pentacles is usually associated with…',['Collaboration','Isolation','Rushing','Disruption'],0,'The Three often represents teamwork and craft.'),
 q('Which commonly evokes practice and mastery?',['Nine of Pentacles','Eight of Pentacles','Four of Pentacles','Page of Cups'],1,'Eight of Pentacles suggests learning through repeated effort.'),
 q('Does a Pentacles card guarantee financial returns?',['Yes','Only reversed','No','Only if drawn twice'],2,'Tarot symbolism cannot guarantee real financial outcomes.')
 ]},
 {id:'reversals',title:'Reversals & Nuance',award:'The Shadow Interpreter',focus:'Read inverted cards without rigid good-versus-bad rules.',symbol:'◐',color:'#c2a0ff',sections:[
 s('What is a reversal?','A reversed card appears upside down. Some readers use reversals; others read upright cards only. Neither approach is mandatory.'),
 s('Multiple interpretations','A reversal may symbolize blocked energy, excess, delay or a more inward expression of an upright theme. It is not automatically the opposite or negative.'),
 s('Context first','Use card position, question and adjacent symbols to choose a reasonable reflective interpretation. State uncertainty and leave room for multiple readings.')
 ],questions:[
 q('A reversed card is…',['Always evil','Always literal','Always a prediction','Upside down'],3,'Orientation, not a guaranteed outcome, defines a reversal.'),
 q('Do all tarot readers have to use reversals?',['No','Yes','Only experts do','Only beginners do'],0,'Reversals are an optional technique.'),
 q('A reversal can suggest…',['Only the exact opposite','Blocked or inward energy','A guaranteed outcome','A diagnosis'],1,'Reversals can suggest different expressions of a theme.'),
 q('What helps decide between interpretations?',['The price of the deck','The weather','Question, position and context','The card owner’s age'],2,'Context is central to nuanced readings.'),
 q('A responsible reader should…',['Insist on one certain outcome','Ignore the question','Make a frightening prediction','Allow uncertainty'],3,'Interpretations are flexible, not certainty.')
 ]},
 {id:'spreads',title:'Reading Tarot Spreads',award:'The Constellation Reader',focus:'Use one-card and three-card layouts to tell a coherent story.',symbol:'✶',color:'#a7b8ff',sections:[
 s('One-card reading','Ask an open question and select one card. Interpret its theme in relation to the question. Record a short reflection.'),
 s('Three-card spread','A simple layout is situation, challenge, next step. Each position has a job; interpret the card through that lens.'),
 s('Synthesis','Connect recurring themes and contrast different cards. Offer possibilities and a grounded action rather than a fixed future.')
 ],questions:[
 q('A spread is…',['A defined arrangement of card positions','A deck type','A guaranteed prophecy','A shuffling error'],0,'Each position provides a context for interpreting its card.'),
 q('Which is a useful three-card structure?',['Yes, yes, yes','Situation, challenge, next step','Money, money, money','Dates only'],1,'This layout encourages reflection and action.'),
 q('What matters when combining cards?',['The brand','Their price','Themes and each position','Only their colors'],2,'Synthesis combines symbolism and context.'),
 q('What is a useful one-card prompt?',['Tell me an exact diagnosis','Predict my lottery numbers','Guarantee success','What could I reflect on today?'],3,'Reflective questions are appropriately open-ended.'),
 q('A reading should end with…',['A possible grounded next step','A guarantee','A threat','A compulsory purchase'],0,'Practical reflection preserves agency.')
 ]},
 {id:'ethics',title:'Ethical Reader',award:'The Guardian of Choice',focus:'Practice empowering, consent-based interpretations.',symbol:'♡',color:'#f1a7c2',sections:[
 s('Consent and privacy','Ask permission before reading for someone. Do not publish their question or journal without consent. Let people decline to answer.'),
 s('Respect agency','Use language like “one possible interpretation.” Avoid fear, coercion, fixed predictions or claims to know another person’s private thoughts.'),
 s('Know the boundaries','Tarot does not diagnose, treat illness or replace licensed financial, legal or health advice. Encourage qualified help for important decisions.')
 ],questions:[
 q('Before reading for somebody else, you should…',['Charge immediately','Ask permission','Predict their future','Publish their details'],1,'Consent gives the other person control.'),
 q('Which phrasing respects agency?',['You must do this','This is guaranteed','One possible interpretation is…','You have no choice'],2,'Tentative language makes room for judgment.'),
 q('Should tarot replace professional medical advice?',['Yes','Only with three cards','If the reader is confident','No'],3,'Tarot is not a diagnostic or medical tool.'),
 q('What should you do with someone’s private reading?',['Protect it and get consent before sharing','Publish it','Sell it','Send it to strangers'],0,'Privacy and consent matter.'),
 q('When a card seems alarming, a reader should…',['Create fear','Discuss symbolism without claiming doom','Guarantee harm','Demand payment for protection'],1,'Avoid fear-based claims and coercion.')
 ]},
 {id:'mastery',title:'Tarot Integration',award:'The Arcana Mentor',focus:'Demonstrate combined knowledge and responsible interpretation.',symbol:'✺',color:'#f6d68d',sections:[
 s('Combine the systems','Major Arcana offers broad themes; Minor Arcana offers everyday lenses. Card positions and question shape meaning.'),
 s('Practice scenario','If the situation is The Hermit, challenge Five of Wands, and next step Temperance, reflect on solitude, tension and moderation. More than one interpretation may fit.'),
 s('Keep learning','A class achievement marks learning progress, not an accredited qualification. Continue journaling, observing symbols and practicing empathetic readings.')
 ],questions:[
 q('How many Minor Arcana cards are in the standard deck?',['22','78','56','12'],2,'Four suits of 14 cards total 56.'),
 q('Which card suggests moderation?',['The Tower','The Devil','The Moon','Temperance'],3,'Temperance symbolizes balance and integration.'),
 q('The Hermit plus Five of Wands might invite reflection on…',['Solitude and tension','Guaranteed fame','Literal injury','A fixed date'],0,'The combination supports reflection on contrast.'),
 q('Which suit is connected to practical matters?',['Wands','Pentacles','Cups','Swords'],1,'Pentacles is the earth/practical suit.'),
 q('What is the best sign of a thoughtful reader?',['Certainty about all futures','Never allowing questions','Nuance, respect and ongoing practice','Making frightening claims'],2,'Tarot literacy includes humility and ethical practice.')
 ]}
];
export type Award = { lessonId: string; score: number; earnedAt: string };
export type JournalEntry = {id:string; date:string; cards:string[]; prompt:string; reflection:string};
export type Progress = {version:1; name:string; awards:Award[]; seen:string[]; journal:JournalEntry[]; challengeDates:string[]; challengeXp:number};
export const EMPTY:Progress = {version:1,name:'',awards:[],seen:[],journal:[],challengeDates:[],challengeXp:0};
export const PASS_SCORE = 80;
export function scoreQuiz(lesson:Lesson,answers:number[]):number {return Math.round(100*lesson.questions.filter((question,i)=>answers[i]===question.correct).length/lesson.questions.length);}
export function isUnlocked(progress:Progress,id:string):boolean { const index=LESSONS.findIndex(l=>l.id===id);return index>=0&&LESSONS.slice(0,index).every(l=>progress.awards.some(a=>a.lessonId===l.id)); }
export function awardLesson(progress:Progress,lessonId:string,answers:number[],now=new Date()):Progress {
 const lesson=LESSONS.find(l=>l.id===lessonId);if(!lesson||!isUnlocked(progress,lessonId)||progress.awards.some(a=>a.lessonId===lessonId)||answers.length!==lesson.questions.length)return progress;
 if(!answers.every((a,i)=>Number.isInteger(a)&&a>=0&&a<lesson.questions[i].options.length))return progress;
 const score=scoreQuiz(lesson,answers);if(score<PASS_SCORE)return progress;
 return {...progress,awards:[...progress.awards,{lessonId,score,earnedAt:now.toISOString()}]};
}
export function level(progress:Progress):number {return 1+LESSONS.filter(l=>progress.awards.some(a=>a.lessonId===l.id)).length;}
export function xp(progress:Progress):number {return (level(progress)-1)*100+progress.challengeXp;}
export function localDay(now=new Date()):string {return [now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');}
function hash(s:string){let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;}
export function dailyCard(day:string):TarotCard {return DECK[hash(day)%DECK.length];}
export function drawCards(count:number,random:()=>number=Math.random):TarotCard[]{const cards=[...DECK];for(let i=cards.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[cards[i],cards[j]]=[cards[j],cards[i]];}return cards.slice(0,Math.max(0,Math.min(count,cards.length)));}
export function remember(progress:Progress,cards:string[]):Progress {return {...progress,seen:[...new Set([...progress.seen,...cards.filter(id=>DECK.some(c=>c.id===id))])]};}
export function challengeReward(progress:Progress,day:string):Progress {if(progress.challengeDates.includes(day))return progress;return {...progress,challengeXp:progress.challengeXp+25,challengeDates:[...progress.challengeDates,day]};}
export function sanitizeProgress(value:unknown):Progress {
 if(!value||typeof value!=='object')return {...EMPTY};const raw=value as Partial<Progress>;
 const awards:Award[]=[];for(const lesson of LESSONS){const a=Array.isArray(raw.awards)?raw.awards.find(x=>x&&x.lessonId===lesson.id&&typeof x.score==='number'&&x.score>=80&&x.score<=100&&typeof x.earnedAt==='string'&&!Number.isNaN(Date.parse(x.earnedAt))):undefined;if(!a)break;awards.push({lessonId:lesson.id,score:a.score,earnedAt:a.earnedAt});}
 const dates=Array.isArray(raw.challengeDates)?[...new Set(raw.challengeDates.filter(x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)))].slice(-10000):[];
 const journal=Array.isArray(raw.journal)?raw.journal.filter(j=>j&&typeof j.id==='string'&&typeof j.date==='string'&&typeof j.prompt==='string'&&typeof j.reflection==='string'&&Array.isArray(j.cards)&&j.cards.every(id=>DECK.some(c=>c.id===id))).slice(-100).map(j=>({...j,prompt:j.prompt.slice(0,180),reflection:j.reflection.slice(0,1500)})):[];
 return {...EMPTY,name:typeof raw.name==='string'?raw.name.slice(0,40):'',awards,seen:Array.isArray(raw.seen)?[...new Set(raw.seen.filter(id=>DECK.some(c=>c.id===id)))]:[],journal,challengeDates:dates,challengeXp:dates.length*25};
}
