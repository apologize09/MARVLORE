// 接近本段顶部才开始；离开足够远后允许下次重新入场。
// 手机提前触发，避免滚到很深才看到环入场。
export function shouldShowEntry({top,bottom},height,wasEntered){
 const mobile=typeof matchMedia==='function'&&matchMedia('(max-width:760px)').matches;
 if(wasEntered)return top<height*.9&&bottom>0;
 if(mobile)return top<=height*.55&&bottom>height*.28;
 return top<=height*.12&&bottom>height*.6;
}
