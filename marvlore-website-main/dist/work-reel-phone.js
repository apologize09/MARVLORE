// Phone accordion tuning for the Work elastic reel.
// Keep the multi-slice dock, but show fewer / wider strips so covers stay readable.

export function phoneReelLimit(poolLength,desktopLimit){
 if(poolLength<=0)return 0;
 return Math.min(4,poolLength,desktopLimit);
}

export function phoneReelMetrics(width,limit,desktopGap=12){
 const count=Math.max(1,limit||1);
 const gap=Math.min(8,Math.max(6,width*.018),desktopGap);
 const bar=Math.max(56,(width-gap*(count-1))/count);
 return {gap,bar};
}

export function phoneReelClosedWidth(width,bar){
 return Math.min(Math.max(28,width*.07),Math.max(28,bar*.45),44);
}

export function phoneReelOpenNeighbors(pool,opened){
 if(!pool.length||opened<0)return [];
 const at=pool.indexOf(opened);
 if(at<0)return [opened];
 if(pool.length===1)return [opened];
 if(pool.length===2)return at===0? [pool[0],pool[1]]:[pool[0],pool[1]];
 const prev=pool[(at-1+pool.length)%pool.length];
 const next=pool[(at+1)%pool.length];
 return [prev,opened,next];
}

export function phoneReelSubtitle(){
 return '点按展开 · 左右切换';
}
