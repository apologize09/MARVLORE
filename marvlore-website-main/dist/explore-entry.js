import {matchPhone} from './breakpoints.js?v=7ad8e9e2a8';

// Trim only the invisible lead-in. Keep the first sheet's unfolding and the
// following sheets' staggered release instead of starting with a full field.
export const FLIGHT_PREROLL=1.2;

// Let the background arrive while the section enters the viewport. Keep this
// separate from the title reveal and reversible for upward scrolling.
// Phone: start earlier so floating sheets + copy feel present as soon as Explore pins.
export function exploreBackgroundVisibility(distance,mobile=matchPhone()){
 const lead=mobile?.72:.48;
 const span=mobile?.38:.54;
 const t=Math.max(0,Math.min(1,(distance+lead)/span));
 return t*t*(3-2*t);
}

/** Intro scrub window: when progress maps section.top → introTime. */
export function exploreIntroScrollWindow(viewportHeight,sceneHeight,mobile=matchPhone()){
 if(mobile)return {start:viewportHeight*.82,end:sceneHeight*.18};
 return {start:viewportHeight*.45,end:sceneHeight*.5};
}

/** Opacity ramp for the centre copy while the section enters / pins. */
export function exploreCopyEntry(distance,mobile=matchPhone()){
 const lead=mobile?.58:.30;
 const span=mobile?.26:.55;
 const entry=Math.max(0,Math.min(1,(distance+lead)/span));
 return entry*entry*(3-2*entry);
}
