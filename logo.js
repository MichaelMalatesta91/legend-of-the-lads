function drawLadsLogo(heading,reduced){
   // Original seven-column display alphabet. The small capitals sit between two wings.
 const letters={
 L:[120,48,48,48,48,48,49,51,127],E:[127,49,48,50,62,50,48,49,127],
 G:[30,51,97,96,111,99,99,51,29],N:[99,115,115,123,107,111,103,103,99],
 D:[124,54,51,51,51,51,51,54,124],A:[8,28,54,54,99,127,99,99,99],
 S:[62,99,97,112,62,7,67,99,62],O:[62,99,99,99,99,99,99,99,62],
 F:[127,49,48,50,62,50,48,48,120],T:[127,73,8,8,8,8,8,8,28],H:[99,99,99,99,127,99,99,99,99]
 }
 const mark=document.createElement('canvas')
 mark.width=128;mark.height=66
 heading.setAttribute('aria-label','Legend of the Lads')
 heading.replaceChildren(mark)
 const pen=mark.getContext('2d'),pixels=[]
 function spell(word,x,y,k){
  for(const ch of word){
   if(ch===' '){x+=4;continue}
   letters[ch].forEach((row,j)=>{
    for(let i=0;i<7;i++)if(row&(64>>i))pixels.push([x+i*k,y+j*k,k,j])
   })
   x+=8*k
  }
 }
 spell('LEGEND',17,3,2);spell('OF THE',43,25,1);spell('LADS',17,36,3)
 for(const side of [-1,1]){
  for(let i=0;i<3;i++)for(let j=0;j<26-i*6;j++)pixels.push([64+side*(26+j),27+i*3-Math.floor(j/13),1,2+i*2])
  for(let y=-7;y<=7;y++)for(let x=-4;x<=4;x++)if(Math.abs(x)*2+Math.abs(y)<5||!x||!y)pixels.push([64+side*55+x,48+y,1,Math.abs(y)])
 }
 for(const [pad,dy,col] of [[2,2,'#170f25'],[2,0,'#24102a'],[1,1,'#8c372c'],[1,0,'#522033']]){
  pen.fillStyle=col
  for(const [x,y,k] of pixels)pen.fillRect(x-pad,y+dy-pad,k+2*pad,k+2*pad)
 }
 const palette=['#fffde1','#fff3b7','#ffe090','#ffce6c','#ffb447','#df702c','#fb9338','#ffbd55','#ffe289']
 for(const [x,y,k,j] of pixels){
  pen.fillStyle=k===1?'#ffe6a4':palette[j];pen.fillRect(x,y,k,k)
 }
 const base=pen.getImageData(0,0,128,66)
 function sheen(t){
  pen.putImageData(base,0,0)
  if(reduced.matches||t%7>1.65)return
  const edge=Math.floor(t%7*112)-16
  pen.fillStyle='#fffde575'
  for(const [x,y,k] of pixels){
   const d=x+Math.floor(y/2)-edge
   if(d>=0&&d<8)pen.fillRect(x,y,k,k)
  }
 }
 return sheen
}
