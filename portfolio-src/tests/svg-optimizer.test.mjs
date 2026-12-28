import test from 'node:test';
import assert from 'node:assert/strict';
import {optimize} from 'svgo';

// Bounded normal SVG, not an adversarial payload: ensure scoped transitive
// security upgrades preserve SVGO's actual selector and style integration.
test('patched SVG optimizer preserves applied styles and path',()=>{
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><style>.test { fill: #f00; } #node > path {stroke:#00f}</style><g id="node"><path class="test" d="M1 1L4 4"/></g></svg>';
 const result=optimize(svg,{multipass:true});
 assert.match(result.data,/<svg\b/);
 assert.match(result.data,/<path\b/);
 assert.match(result.data,/red|#f00/);
 assert.match(result.data,/blue|#00f/);
});
