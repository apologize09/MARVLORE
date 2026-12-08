// 以整段文案的实际中心为基准，在居中前完成，并为 scrub 缓动预留距离。
// 手机文案层常拉满一屏，用更短有效高度，让字更早显完。
export function copyRevealRange(index,count,copyTop,viewportHeight,copyHeight=440){
 const mobile=typeof matchMedia==='function'&&matchMedia('(max-width:760px)').matches;
 const effectiveHeight=mobile?Math.min(copyHeight,viewportHeight*.48):copyHeight;
 const finish=copyTop+effectiveHeight/2-viewportHeight*(mobile?.72:.58);
 const total=viewportHeight*(mobile?.38:.60);
 const fade=count>1?total*.46:total;
 const step=count>1?total*.54/(count-1):0;
 const start=Math.max(0,finish-total+index*step);
 return {start,end:Math.max(start+1,finish-total+index*step+fade)};
}
