import {createRoot} from 'react-dom/client';
import {PromptLab} from './PromptLab';
export const mount=(node:HTMLElement)=>createRoot(node).render(<PromptLab/>);
