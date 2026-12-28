/**
 * React renders these controls to static HTML during Astro build.
 * Their tiny interaction does not justify shipping the React renderer.
 */
export default function Controls(){
  return <div className="controls gap-2">
    <button id="en" className="pill" aria-pressed="true" lang="en">EN</button>
    <button id="fa" className="pill" aria-pressed="false" lang="fa">فارسی</button>
    <button id="theme" className="pill" aria-label="Toggle display theme" aria-pressed="false">◐</button>
  </div>;
}
