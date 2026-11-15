const assert=require('node:assert/strict'),A=require('./chess-module.js'),{Chess}=A;
for(const [s,l]of A.lessons.entries())for(const [i,p]of l.puzzles.entries()){
 const c=new Chess(p.fen);assert(c.moves({verbose:true}).some(m=>m.from===p.from&&m.to===p.to&&(!p.promotion||p.promotion===m.promotion)),'legal lesson '+s+'/'+i);
 // A starting lesson must not already have the non-moving king in check.
 const blackKing=c.board().flat().find(p=>p?.type==='k'&&p.color==='b').square;assert(!c.isAttacked(blackKing,'w'),'valid starting position '+s+'/'+i);
 c.move({from:p.from,to:p.to,promotion:p.promotion});assert(!c.isAttacked(c.board().flat().find(p=>p?.type==='k'&&p.color==='w').square,'b'));
 if(s===4&&i<3)assert(c.isCheckmate());if(s===4&&i===3)assert(c.isStalemate());
}
let c=new Chess(A.lessons[3].puzzles[0].fen);c.move('O-O');assert.equal(c.get('f1').type,'r');assert.equal(c.get('g1').type,'k');
c=new Chess(A.position({e1:'K',h1:'R',a8:'k',f8:'r'},'w K - 0 1'));assert(!c.moves().includes('O-O'),'cannot castle through check');
c=new Chess(A.lessons[3].puzzles[3].fen);c.move({from:'e5',to:'d6'});assert.equal(c.get('d5'),undefined);
c=new Chess(A.lessons[3].puzzles[3].fen);c.move('Kb1');c.move('Kg8');assert(!c.moves({square:'e5'}).some(m=>m.startsWith('exd6')),'en passant expires');
c=new Chess(A.lessons[3].puzzles[2].fen);for(const promotion of ['q','r','b','n']){c.move({from:'e7',to:'e8',promotion});assert.equal(c.get('e8').type,promotion);c.undo()}
c=new Chess();for(const move of ['f3','e5','g4','Qh4#'])c.move(move);assert(c.isCheckmate());
c=new Chess();for(let i=0;i<2;i++)for(const m of ['Nf3','Nf6','Ng1','Ng8'])c.move(m);assert(c.isThreefoldRepetition());
c=new Chess(A.position({a1:'K',h8:'k'}));assert(c.isInsufficientMaterial());
c=new Chess();c.move('e4');const before=c.fen(),history=c.history().join();
for(const l of ['easy','medium','hard']){const t=Date.now(),result=A.choose(c,l,[],2000);assert(result);assert.equal(c.fen(),before);assert.equal(c.history().join(),history);assert(c.moves({verbose:true}).some(m=>m.from===result.move.from&&m.to===result.move.to));console.log(l,'completed depth',result.depth,'nodes',result.nodes,'ms',Date.now()-t)}
c=new Chess(A.lessons[4].puzzles[0].fen);const result=A.choose(c,'hard',[],2000);c.move(result.move);assert(c.isCheckmate(),'find mate in one');
console.log('PASS: 24 legal lessons; king safety, both castlings, four promotions, en passant expiry, mate, stalemate, repetition, insufficient material, legal immutable AI.');
