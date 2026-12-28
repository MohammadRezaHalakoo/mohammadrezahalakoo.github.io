import {createRoot} from 'react-dom/client';
import {RiskLab} from './RiskLab';
export const mount=(node:HTMLElement)=>createRoot(node).render(<RiskLab/>);
