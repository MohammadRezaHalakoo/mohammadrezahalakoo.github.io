import {createRoot} from 'react-dom/client';
import {RiskLab} from './RiskLab';
import {PromptLab} from './PromptLab';
export function mountLab(node:HTMLElement,id:string){const root=createRoot(node);root.render(id==='risk-lab'?<RiskLab/>:<PromptLab/>);}
