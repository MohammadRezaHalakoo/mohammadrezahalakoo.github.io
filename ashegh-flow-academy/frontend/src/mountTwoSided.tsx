import {createRoot} from 'react-dom/client';
import {TwoSidedLab} from './TwoSidedLab';
export const mount=(node:HTMLElement)=>createRoot(node).render(<TwoSidedLab/>);
