import {createRoot,type Root} from 'react-dom/client';
import {flushSync} from 'react-dom';
import {Dashboard,Gallery,Deck,type DashboardProps,type ArtProps,type DeckProps} from './VisualViews';
const roots=new WeakMap<Element,Root>();let revision=0;
function root(el:Element){let r=roots.get(el);if(!r){r=createRoot(el);roots.set(el,r);(el as HTMLElement).dataset.reactMounted='true'}return r}
export const views={
 dashboard:(el:Element,p:DashboardProps)=>flushSync(()=>root(el).render(<Dashboard {...p}/>)),
 gallery:(el:Element,items:ArtProps[])=>flushSync(()=>root(el).render(<Gallery items={items}/>)),
 deck:(el:Element,p:DeckProps)=>flushSync(()=>root(el).render(<Deck key={++revision} {...p}/>))
}
