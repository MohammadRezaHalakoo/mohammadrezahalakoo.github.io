import {createRoot} from 'react-dom/client';
import {MotionLab} from './MotionLab';
import type {Lang} from './motionManifest';
export function mount(container:HTMLElement,chapter:number,sub:number,lang:Lang){const root=createRoot(container);root.render(<MotionLab chapter={chapter} sub={sub} lang={lang}/>);return()=>root.unmount()}
