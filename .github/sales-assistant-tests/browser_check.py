import json,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).parent
p=root.parent.parent/'projects'/'sales-assistant'/'index.html'
widths=[320,360,390,700,701,767,768,769,1280,1440]
checks=[]; failures=[]
with sync_playwright() as pw:
    browser=pw.chromium.launch(args=['--no-sandbox','--disable-dev-shm-usage'])
    for w in widths:
        page=browser.new_page(viewport={'width':w,'height':900},reduced_motion='reduce')
        e=[]; network=[]; page.on('pageerror',lambda err:e.append(str(err)));page.on('request',lambda request:network.append(request.url) if not request.url.startswith('file:') else None)
        page.goto(p.as_uri());page.wait_for_selector('#orderBody tr')
        def chk(name,cond):
            checks.append((w,name,bool(cond)))
            if not cond: failures.append((w,name))
        chk('no page overflow',page.evaluate('document.documentElement.scrollWidth===innerWidth'))
        spacing=page.locator('.card-grid').evaluate("(g)=>{const a=g.children[0].getBoundingClientRect(),b=g.children[1].getBoundingClientRect(),n=g.nextElementSibling.getBoundingClientRect();const d=document.querySelector('#weeklyFrom').parentElement.getBoundingClientRect(),e=document.querySelector('#weeklyTo').parentElement.getBoundingClientRect();const gap=(x,y)=>y.top>x.top+1?y.top-x.bottom:Math.max(x.left-y.right,y.left-x.right);return {cards:gap(a,b),after:n.top-Math.max(a.bottom,b.bottom),dates:gap(d,e)}}")
        chk('one grid card gap',abs(spacing['cards']-14)<1 and abs(spacing['after']-14)<1)
        chk('weekly date pair spacing unchanged',abs(spacing['dates']-14)<1)
        g=page.locator('main').evaluate('(el)=>parseFloat(getComputedStyle(el).paddingLeft)');chk('gutter',g==(12 if w<=768 else 24))
        chk('targets',page.locator('button,input,textarea,summary').evaluate_all('(es)=>es.every(e=>e.getBoundingClientRect().height>=44&&e.getBoundingClientRect().width>=44)'))
        chk('weekly baseline',page.locator('#weeklyTotal').inner_text()=='۱۷۷٬۰۰۰ تومان' and page.locator('#weeklyValid').inner_text()=='۳' and page.locator('#weeklyIssues li').count()==1 and page.locator('#weeklyStatus').get_attribute('data-report-state')=='partial' and 'ناقص' in page.locator('#weeklyStatus').inner_text())
        chk('CSV download initially enabled',page.locator('#weeklyDownload').is_enabled())
        with page.expect_download() as downloaded: page.locator('#weeklyDownload').click()
        item=downloaded.value; body=Path(item.path()).read_text(encoding='utf-8-sig')
        chk('CSV actual bytes',item.suggested_filename=='sales-report-2026-12-26-2027-01-01.csv' and '"sales_total_toman","177000"' in body and '"profit","unknown"' in body and '"report_state","partial"' in body and '"sales_total_toman","177000","","partial subtotal: invalid rows excluded"' in body)
        page.locator('#weeklyInput').fill('bad');chk('edited report invalidated',page.locator('#weeklyDownload').is_disabled() and page.locator('#weeklyTotal').inner_text()=='—')
        page.locator('#weeklyGo').click();chk('weekly error clears',page.locator('#weeklyTotal').inner_text()=='—' and 'خطا' in page.locator('#weeklyStatus').inner_text());chk('bad report export disabled',page.locator('#weeklyDownload').is_disabled());page.locator('#weeklySample').click();chk('weekly reset',page.locator('#weeklyTotal').inner_text()=='۱۷۷٬۰۰۰ تومان')
        header='date,sku,qty,unit_price,status\n'
        def weekly_fixture(rows):
            page.locator('#weeklyInput').fill(header+rows);page.locator('#weeklyGo').click()
        weekly_fixture('1405-10-05,P01,2,35000,completed\n۱۴۰۵-۱۰-۰۶,P02,1,100,completed')
        chk('invalid-only is unknown not zero',page.locator('#weeklyStatus').get_attribute('data-report-state')=='no_valid_rows' and page.locator('#weeklyTotal').inner_text()=='—' and page.locator('#weeklyIssues li').count()==2 and page.locator('#weeklyDownload').is_disabled())
        weekly_fixture('2026-12-26,P01,1,35000,cancelled\n2027-01-02,P02,1,100,completed')
        chk('complete zero and export enabled',page.locator('#weeklyStatus').get_attribute('data-report-state')=='ready' and page.locator('#weeklyTotal').inner_text()=='۰ تومان' and 'کامل' in page.locator('#weeklyStatus').inner_text() and page.locator('#weeklyDownload').is_enabled())
        with page.expect_download() as downloaded: page.locator('#weeklyDownload').click()
        body=Path(downloaded.value.path()).read_text(encoding='utf-8-sig');chk('complete zero CSV','"report_state","ready"' in body and '"sales_total_toman","0"' in body)
        weekly_fixture('2026-12-26,P01,1,35000,cancelled\n1405-10-06,P02,1,100,completed')
        chk('partial zero not definitive',page.locator('#weeklyStatus').get_attribute('data-report-state')=='partial' and page.locator('#weeklyTotal').inner_text()=='۰ تومان' and 'ناقص' in page.locator('#weeklyStatus').inner_text() and page.locator('#weeklyDownload').is_enabled())
        with page.expect_download() as downloaded: page.locator('#weeklyDownload').click()
        body=Path(downloaded.value.path()).read_text(encoding='utf-8-sig');chk('partial zero CSV','"report_state","partial"' in body and '"sales_total_toman","0","","partial subtotal: invalid rows excluded"' in body)
        page.locator('#weeklySample').click()
        chk('RTL + stock baseline',page.locator('html').get_attribute('dir')=='rtl' and page.locator('#stockBody tr').count()==10)
        page.locator('#orderInput').fill('sku,qty\nP01,2\nP02,4');page.locator('#orderGo').click()
        chk('known totals',page.locator('#total').inner_text()=='۱۴۲٬۰۰۰ تومان' and page.locator('#orderBody tr').count()==2)
        chk('shortage', 'خودکار' in page.locator('#warning').inner_text())
        page.locator('#orderInput').fill('sku,qty\nP99,3');page.locator('#orderGo').click();chk('invalid preserves', 'آخرین ورودی معتبر' in page.locator('#status').inner_text() and page.locator('#total').inner_text()=='۱۴۲٬۰۰۰ تومان')
        page.locator('#stockInput').fill('sku,stock\nP02,5');page.locator('#stockGo').click();chk('valid stock clears', 'موفقیت' in page.locator('#status').inner_text() and 'ثبت نشده' in page.locator('#warning').inner_text())
        page.locator('#question').fill('زمان ارسال چقدر است؟');page.locator('#ask').click();chk('FAQ', 'FAQ-01' in page.locator('#answer').inner_text())
        page.locator('#question').fill('کیفیت رنگ نامعلوم');page.locator('#ask').click();chk('escalate', 'همکار انسانی' in page.locator('#answer').inner_text())
        page.locator('#reset').click();chk('reset',page.locator('#stockBody tr').count()==10 and page.locator('#answer').inner_text()=='')
        if page.locator('#themeToggle').count():
            page.locator('#themeToggle').click();chk('dark',page.locator('html').get_attribute('data-theme')=='dark' and page.locator('#themeToggle').get_attribute('aria-pressed')=='true')
            page.locator('#themeToggle').click();chk('light',page.locator('html').get_attribute('data-theme')=='light' and page.locator('#themeToggle').get_attribute('aria-pressed')=='false')
        chk('no JS errors or external egress',not e and not network)
        if w in [390,1440]:page.screenshot(path=str(root/f'preview_{w}.png'),full_page=True)
        page.close()
    browser.close()
print(json.dumps({'checks':len(checks),'pass':sum(x[2] for x in checks),'fail':failures},ensure_ascii=False))
sys.exit(1 if failures else 0)
