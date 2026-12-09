// Resolve which service row shows its preview.
// Mobile freezes the last autoplay index off-screen so document height
// does not collapse and shove About when scrolling past Services.
export function resolveServiceActiveIndex({
 hovered=null,
 focused=null,
 autoIndex=null,
 canAutoplay=false,
 pageVisible=true,
 freezeOffscreen=false,
}={}){
 if(hovered!==null)return hovered;
 if(focused!==null)return focused;
 if(autoIndex===null)return null;
 if(canAutoplay&&pageVisible)return autoIndex;
 if(freezeOffscreen)return autoIndex;
 return null;
}

export function shouldClearAutoIndex(canAutoplay,freezeOffscreen){
 return !canAutoplay&&!freezeOffscreen;
}
