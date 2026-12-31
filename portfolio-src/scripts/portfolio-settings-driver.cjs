// Exercise the real responsive trigger. On historical baselines and secondary routes, controls remain directly available.
async function openSettings(page) {
 const trigger=page.locator('.settings-trigger');
 if(await trigger.isVisible() && await trigger.getAttribute('aria-expanded')==='false'){
  await trigger.click();
  if(await trigger.getAttribute('aria-expanded')!=='true')throw Error('Settings disclosure did not open');
 }
}
async function control(page,selector){await openSettings(page);return page.locator(selector);}
module.exports={openSettings,control};
