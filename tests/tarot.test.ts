import {test} from 'node:test';
import assert from 'node:assert/strict';
import {DECK,LESSONS,EMPTY,scoreQuiz,isUnlocked,awardLesson,level,xp,dailyCard,drawCards,challengeReward,remember,sanitizeProgress} from '../src/lib/tarot';
const correct=(id:string)=>LESSONS.find(l=>l.id===id)!.questions.map(q=>q.correct);
test('standard deck includes 78 unique cards and all four 14-card suits',()=>{
 assert.equal(DECK.length,78);assert.equal(new Set(DECK.map(c=>c.id)).size,78);assert.equal(DECK.filter(c=>c.suit==='Major Arcana').length,22);
 for(const suit of ['Wands','Cups','Swords','Pentacles'])assert.equal(DECK.filter(c=>c.suit===suit).length,14);
});
test('every class contains five questions and valid answers, 80% is four out of five',()=>{
 for(const l of LESSONS){assert.equal(l.questions.length,5);assert.ok(l.questions.every(q=>q.correct>=0&&q.correct<q.options.length));const a=correct(l.id);a[0]=(a[0]+1)%4;assert.equal(scoreQuiz(l,a),80);}
});
test('academy refuses locked classes and failing/incomplete quizzes',()=>{
 assert.equal(isUnlocked(EMPTY,'foundations'),true);assert.equal(isUnlocked(EMPTY,'major'),false);
 assert.equal(awardLesson(EMPTY,'major',correct('major')),EMPTY);
 assert.equal(awardLesson(EMPTY,'foundations',[0]),EMPTY);
 assert.equal(awardLesson(EMPTY,'foundations',correct('foundations').map(a=>(a+1)%4)),EMPTY);
});
test('one pass grants each award, level and XP exactly once',()=>{
 let p=EMPTY;for(const lesson of LESSONS){assert.ok(isUnlocked(p,lesson.id));const answers=correct(lesson.id);p=awardLesson(p,lesson.id,answers);assert.equal(awardLesson(p,lesson.id,answers),p);}
 assert.equal(p.awards.length,10);assert.equal(level(p),11);assert.equal(xp(p),1000);
});
test('daily challenge is stable, earns only once per date and does not change Academy level',()=>{
 assert.equal(dailyCard('2026-12-30').id,dailyCard('2026-12-30').id);
 const p=challengeReward(EMPTY,'2026-12-30');assert.equal(xp(p),25);assert.equal(level(p),1);assert.equal(challengeReward(p,'2026-12-30'),p);assert.equal(xp(challengeReward(p,'2026-12-31')),50);
});
test('spread draws unique cards and collection only remembers actual deck IDs',()=>{
 const drawn=drawCards(3,()=>.3);assert.equal(new Set(drawn.map(c=>c.id)).size,3);
 assert.equal(remember(EMPTY,[drawn[0].id,drawn[0].id,'fake']).seen.length,1);
});
test('saved progress is normalized; duplicate and out-of-sequence rewards are rejected',()=>{
 const p=awardLesson(EMPTY,'foundations',correct('foundations'));const restored=sanitizeProgress({...p,awards:[...p.awards,...p.awards,{lessonId:'mastery',score:100,earnedAt:new Date().toISOString()}],challengeDates:['2026-12-30','2026-12-30'],challengeXp:9999});
 assert.equal(restored.awards.length,1);assert.equal(restored.challengeXp,25);assert.equal(level(restored),2);
});
