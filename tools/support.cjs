// Illustrate support connectivity in a simplified elevation, separate from UE captures.
// A filled cell has four possible neighbours in this 2D section. Ground cells are fixed.
function elevation(cut) {
  const cells = new Set(), anchored = new Set(), pending = [], cols = 23, rows = 13;
  for(let y=0;y<rows;y++) for(let x=0;x<cols;x++) {
    const posts = x>=2 && x<=3 || x>=19 && x<=20;
    const upper = y>=2 && y<=5 && x>=2 && x<=20;
    const hole = (x-11)**2+(y-3.5)**2<4.4;
    const mid = y===6 && x>0 && x<22;
    const broken = y>=9 && y<=10 && (x<10 ? cut>=1 : cut>=2);
    if(y===0 || y===1 && x>0 && x<22 || upper && !hole || mid || y>6 && posts && !broken || y===12){
      const id = y*cols+x;
      cells.add(id);
      if(y===12){pending.push(id);anchored.add(id)}
    }
  }
  for(const id of pending){
    const x=id%cols;
    for(const other of [id-cols,id+cols,x>0?id-1:-1,x+1<cols?id+1:-1]){
      if(!cells.has(other)||anchored.has(other))continue;
      pending.push(other);anchored.add(other)
    }
  }
  const attached=anchored.has(11);
  if(attached !== (cut<2)) throw Error("Invalid connectivity diagram");
  let markup='<svg viewBox="0 0 620 348" aria-hidden="true" focusable="false">';
  // One path per fill to keep the inline diagrams small.
  const fills={};
  for(const id of cells){
    const y=Math.floor(id/cols),x=id%cols;
    const color=y===12?'#68829e':anchored.has(id)?(y<=1||y===6?'#267c91':'#185363'):(y<=1||y===6?'#c16c35':'#874932');
    fills[color]=(fills[color]||'')+'M'+(35+x*24)+' '+(19+y*24)+'h22v22h-22Z';
  }
  for(const [fill,d] of Object.entries(fills))markup+='<path fill="'+fill+'" d="'+d+'"/>';
  for(const [i,x] of [106,514].entries()){
    const broken=cut>i;
    const stroke=broken?'#ffbb67':'#65eeeb';
    if(broken) markup+='<path d="M'+(x-10)+' 255l20 20m0-20l-20 20" fill="none" stroke="#ffbb67" stroke-width="5" stroke-linecap="round"/>';
    else {
      markup+='<path d="M'+x+' 316V42H310" stroke="'+stroke+'" stroke-width="5" stroke-linejoin="round" fill="none"/>';
      for(const y of [316,174,42])markup+='<circle cx="'+x+'" cy="'+y+'" r="8" fill="#0b1a2c" stroke="'+stroke+'" stroke-width="4"/>';
    }
  }
  if(!attached)markup+='<path d="M310 211V279m-22-22 22 22 22-22" stroke="#ffbb67" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
  return markup+'</svg>';
}
const steps=[
 [['二楼开洞','Wall opening'],['墙上开了洞，楼板和两边的立柱仍然相连。沿任意一条青色路径，都能回到地基。','An opening in the wall leaves both columns intact. Either cyan path connects the upper floor to the foundation.']],
 [['切断左柱','Cut left post'],['左柱断开后，楼板仍能通过右柱连到地基。开洞的位置和剩下的连接决定了哪些部分会掉落。','The left post is severed. The floor still reaches the foundation through the right post, so the upper structure stays in place.']],
 [['切断双柱','Cut both posts'],['两条路径都断了。橙色部分内部仍然相连，却已脱离地基，可以作为一整块下落。','Both paths are broken. The orange section is still connected internally, so it can fall as a single piece.']]
];
module.exports = duo=>`<div class="support-demo" id="support">
 <div class="support-intro">
  ${duo(['支撑路径示意','Support paths'],'h3')}
  ${duo(['简化剖面，展示切口位置对支撑的影响。','A simplified cross-section shows how the location of a cut affects support.'],'p','class="support-deck"')}
  <div class="support-options" role="group" aria-label="切换结构状态" data-label="Structural state">${steps.map(([label],i)=>`<button type="button" data-cut="${i}" aria-controls="support-result" aria-pressed="${i===1}">${duo(label)}</button>`).join('')}</div>
 </div>
 <div class="support-draw" aria-hidden="true">${steps.map((step,i)=>`<div data-frame="${i}"${i===1?'':' hidden'}>${elevation(i)}</div>`).join('')}</div>
 <div id="support-result" aria-live="polite" aria-atomic="true">${steps.map(([,copy],i)=>duo(copy,'p','data-frame="'+i+'"'+(i===1?'':' hidden'))).join('')}</div>
</div>`;
