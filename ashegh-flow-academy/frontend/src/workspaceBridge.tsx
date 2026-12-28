import {createRoot,type Root} from 'react-dom/client';
import {flushSync} from 'react-dom';
import {Workspace,type WorkspaceProps} from './Workspace';
let root:Root|null=null;
export function renderWorkspace(el:HTMLElement,p:WorkspaceProps){
 // Each domain transaction builds a new view. The proven historical/chart/study
 // modules continue to enhance bounded child nodes after the React commit.
 // Never reconcile a subtree that an adapter may have rearranged.
 if(root){flushSync(()=>root!.unmount());root=null}
 el.replaceChildren();
 root=createRoot(el);
 flushSync(()=>root!.render(<Workspace {...p}/>));
 el.dataset.reactMounted='true';
}
