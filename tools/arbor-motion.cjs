// Build the synchronized WebP sequences from the original Focus frames.
// Usage: node tools/arbor-motion.cjs <ArborDynamics root>  (requires sharp).
// The published site needs only the images and the generated static markup.
const fs=require('node:fs'), path=require('node:path'), sharp=require('sharp');
const base=path.resolve(__dirname,'..'), folder='assets/study/arbor/', output=path.join(base,folder,'pairs');
const root=path.resolve(process.argv[2]), load=f=>JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,''));
const shots=load(path.join(root,'dist/Focus/Data/Motion.json')), diagrams=load(path.join(root,'dist/Focus/Data/Breakdown.json')).filter(x=>x.kind==='chart');
const sizefile=path.join(__dirname,'dimensions.json'),sizes=load(sizefile);
const config={ // key, chart, crop x/y/width, render width, quality, paired poster F
 Crown:['canopy','crown',5,111,960,800,68,103],
 Vine:['vine','sway',24,111,954,896,78,244],
 Flight:['leaf','flight',32,122,912,896,77,174],
 Treads:['steps','treads',29,106,948,800,73,244],
 Sole:['foot','sole',43,153,900,960,78,141],
 Oak:['barrel','oak',28,153,900,896,73,204],
 Snap:['snap','trajectory',10,96,969,960,57,330]
};
sharp.cache(false);sharp.concurrency(3);
const manifest={},per=7;
const assert=(x,msg)=>{if(!x)throw Error(msg)};
async function build(shot){
 const source=shot.source[0].split('\\')[3], [key,diagram,left,top,crop,w,quality,poster]=config[source];
 const chart=diagrams.find(x=>x.chapter===shot.chapter);
 const get=s=>Number(s.match(/(\d+)\.jpg$/)[1]);
 const first=get(shot.source[0]),last=get(shot.source[2]);
 const ticks=shot.last-shot.first+1, step=ticks===last-first+1?2:1, count=Math.ceil(ticks/2);
 assert(get(chart.source[0])===first&&get(chart.source[2])===last&&chart.source[0].includes('\\'+source+'\\'),'range '+source);
 assert((step===2||ticks===2*(last-first)+1)&&Math.abs((shot.end-shot.start)*24-ticks)<.0001,'speed '+source);
 const h=w*9/16,gw=Math.min(768,Math.floor(h/4)*6),gh=gw*2/3,width=w+gw;
 const cropRect={left,top,width:crop,height:crop*2/3};
 let total=0;
 for(let i=0;i<count;i+=per){
  const m=Math.min(count-i,per),images=[];
  for(let j=0;j<m;j++){
   const frame=first+(i+j)*step;
   const render=path.join(root,'work/focus/render',source,'P'+String(frame).padStart(4,'0')+'.jpg');
   const graph=path.join(root,'work/focus/diag',source,'F'+String(frame).padStart(3,'0')+'.jpg');
   if(poster===frame){
    await sharp(render).resize(1600,900).webp({quality:92}).toFile(path.join(base,folder,key+'.webp'));
    await sharp(graph).extract(cropRect).resize(1152,768).webp({quality:93}).toFile(path.join(base,folder,diagram+'.webp'));
    sizes[folder+key+'.webp']=[1600,900,1];sizes[folder+diagram+'.webp']=[1152,768,1];
   }
   const spec=(input,left,W,H)=>({input,raw:{width:W,height:H,channels:3},left,top:j*h});
   images.push(spec(await sharp(render).resize(w,h).removeAlpha().raw().toBuffer(),0,w,h));
   images.push(spec(await sharp(graph).extract(cropRect).resize(gw,gh).removeAlpha().raw().toBuffer(),w,gw,gh));
  }
  const info=await sharp({create:{width,height:h*m,channels:3,background:'#0b1a22'}}).composite(images)
    .webp({quality,effort:3,smartSubsample:true}).toFile(path.join(output,key+'-'+i/per+'.webp'));
  total+=info.size;
 }
 assert((poster-first)%step===0,'poster');
 manifest[key]={diagram,first,step,ticks,count,per,w,h,gw,gh,poster};
 console.log(key,first,first+step*(count-1),count,Math.round(ticks*1000/24),total);
}
(async()=>{
 fs.mkdirSync(output,{recursive:true});
 for(const s of shots)await build(s);
 assert(Object.values(manifest).reduce((sum,s)=>sum+s.count,0)===462,'frame count');
 fs.writeFileSync(path.join(__dirname,'arbor-pairs.json'),JSON.stringify(manifest,null,2)+'\n');
 for(const [key,c] of Object.entries(manifest)){
  delete sizes[folder+c.diagram+'-play.webp'];
  if(key!=='foot')delete sizes[folder+key+'-play.webp'];
 }
 fs.writeFileSync(sizefile,JSON.stringify(sizes,null,1)+'\n');
})().catch(e=>{console.error(e);process.exitCode=1});

