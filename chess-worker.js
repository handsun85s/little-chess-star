// Rule/strategy work stays off the UI thread so the child can still navigate.
importScripts('chess-rules.js','chess-module.js');
self.onmessage=event=>{
 try{
  const {fen,level,recent}=event.data;
  const {Chess,choose}=self.StarChessLearning;
  self.postMessage({result:choose(new Chess(fen),level,recent)});
 }catch(error){self.postMessage({error:String(error)})}
};
