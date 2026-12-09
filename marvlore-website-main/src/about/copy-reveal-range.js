// 以整段文案的实际中心为基准，在居中前完成，并为 scrub 缓动预留距离。
// 手机环心数字要尽早读完，再提前 finish、缩短 scrub 行程。
import {matchPhone} from '../../dist/breakpoints.js';
export function copyRevealRange(index,count,copyTop,viewportHeight,copyHeight=440,mobile=matchPhone()){
 const effectiveHeight=mobile?Math.min(copyHeight,viewportHeight*.42):copyHeight;
 const finish=copyTop+effectiveHeight/2-viewportHeight*(mobile?.86:.58);
 const total=viewportHeight*(mobile?.26:.60);
 const fade=count>1?total*(mobile?.5:.46):total;
 const step=count>1?total*(mobile?.5:.54)/(count-1):0;
 const start=Math.max(0,finish-total+index*step);
 return {start,end:Math.max(start+1,finish-total+index*step+fade)};
}
