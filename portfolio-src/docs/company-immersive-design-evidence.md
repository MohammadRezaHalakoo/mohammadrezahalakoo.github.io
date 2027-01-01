# My Company — immersive redesign / evidence contract

## User-provided visual direction
- Three supplied reference screenshots (2027-01-01): a dark radial agent network and two Paperclip/Hermes illustrations with color-coded, rounded robot characters, luminous eyes, and a central coordinating role. Reference only; artwork and UI are independently authored. No private source, screenshots, usernames, or image files are embedded in the site.
- Primary scene: a spatial office with specialist desks and activity-specific motions. Secondary view: organizational network, 15 department hubs with 45 specialist role nodes and a central coordinator. Both views use the same selected-department and role registry. The count is a conceptual role design, not a count of deployed agents.
- Public historical release receipts and demonstrated activity are intentionally distinct. No simulated movement represents verified live status. Live API integration remains unverified until a scoped real adapter is connected and tested.

## Primary technical sources
- Three.js upstream MIT license: https://github.com/mrdoob/three.js/blob/dev/LICENSE ; documentation: https://threejs.org/docs/ ; orthographic camera, instancing, renderer lifecycle and resizing.
- Paperclip official project (MIT) https://github.com/paperclipai/paperclip ; official Hermes adapter https://docs.paperclip.ing/reference/adapters/hermes/ . Architecture reference only, not a deployed connector.
- Hermes agent official project (MIT) https://github.com/NousResearch/hermes-agent/ . Architecture reference only, no execution or integration claimed.
- Registry metadata and tarball SHA512 verified by source research: exact three@0.188.0, MIT, https://registry.npmjs.org/three/-/three-0.188.0.tgz ; integrity sha512-GaivmqgAanchd5Jcw3qV2BY6HwWjkJsYDIuG7MHFNAiVFqrJJjgUtZR+wfCNNIfoWb7pFGcI5nywzfeyvCamYg== . Types @types/three@0.188.0 verified separately. Installation and runtime must also be verified on actual candidate.

## Acceptance
- Real WebGL2 renderer, not CSS faux 3D. Actual browser software renderer probe confirmed ANGLE Vulkan SwiftShader; real mobile GPU performance remains NOT_RUN.
- Motion loops automatically; actual position and role-task cues change; pause, reduced-motion and inactive page stop animation; no artificial live status. Avoid excessive glow, repeated flat cards and decorative clutter. Keep numerical budgets measured with device/renderer named.
- Network view selectable with keyboard and touch, no network requests off origin, same selected department as office. Both FA/EN and theme variants readable at 320/360/390/768/1280 widths. 44px semantic controls; SVG has equivalent visible department buttons.
- Keep existing nine public release receipts byte-identical; preserve the route, owner logo, root Work link, and existing portfolio routes. Stage review before merge if visual design changes materially.

## Candidate verification (2027-01-01)
- Root full `tsc`, Astro build, stage + verify 54 generated files and 42/42 static tests. Existing public events file SHA256 `6790290b601425c8a76b7b9ce960822d84556ea751098c96b05c05481f03d147` unchanged. The only generated route HTML mutation is `projects/my-company/index.html`; prior public assets remain available. Draft-only previous candidate unused bundles removed.
- Root native component-only network test: 10/10 language/width rows, 150 department clicks, keyboard, 44 px controls, continuous motion/pause, reduced motion; no external egress or page errors. Integrated independent native viewport matrix: 20/20 reduced-motion width/language/theme rows, no overflow or label overlap; 15 options and three roles per selected department. Actual independent active tests desktop, mobile, 768: four corridor courier positions and station sample move; pause freezes, resume advances; verified network↔office department selection, no-JS directory shows 15 departments/45 roles. Final first-frame renderer actual WebGL2; 768 software renderer: 161 instanced batches, 1,680 instanced objects, 220 draw calls and 126,944 triangles. Before optimization previous snapshot had ~1499–1731 draws per overview frame; hardware FPS and named mobile device acceptance NOT_RUN. New bundle three gzip 187,438 bytes. Actual npm audit: zero vulnerabilities at recorded check, not a guarantee of immunity.
- Public delivery gate remains GitHub CI and live HTTP readback; visual owner acceptance not assumed. No live event adapter or AI team affiliation is claimed.
