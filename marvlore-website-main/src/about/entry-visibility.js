// 接近本段顶部才开始；离开足够远后允许下次重新入场。
// 手机提前触发，避免滚到很深才看到环入场。
// 手机离场滞回加宽，减少进出边界时入场被打断重播。
import {matchPhone} from '../../dist/breakpoints.js';
export function shouldShowEntry({top,bottom},height,wasEntered,mobile=matchPhone()){
 if(wasEntered){
  if(mobile)return top<height*1.05&&bottom>-height*.2;
  return top<height*.9&&bottom>0;
 }
 if(mobile)return top<=height*.55&&bottom>height*.28;
 return top<=height*.12&&bottom>height*.6;
}
