import {Slot} from '@radix-ui/react-slot';
import type {ButtonHTMLAttributes} from 'react';
// Local source-owned, shadcn-style primitive: native button semantics by default;
// Radix Slot permits a semantic alternative without nesting interactive elements.
export function Button({className='',asChild=false,...props}:ButtonHTMLAttributes<HTMLButtonElement>&{asChild?:boolean}){
 const Component=asChild?Slot:'button';
 return <Component className={'af-button focus-visible:outline-2 focus-visible:outline-offset-2 '+className} {...props}/>;
}
