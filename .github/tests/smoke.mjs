import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {chromium} from 'playwright';

const index=await readFile('index.html');
const leafletJs=await readFile('node_modules/leaflet/dist/leaflet.js');
const leafletCss=await readFile('node_modules/leaflet/dist/leaflet.css');
const tile=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aNwAAAABJRU5ErkJggg==','base64');
const server=createServer((req,res)=>{
 if(req.url==='/'||req.url==='/index.html'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(index);}
 else{res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
try{
 browser=await chromium.launch({headless:true});
 const page=await browser.newPage({viewport:{width:1366,height:900}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.route('https://unpkg.com/leaflet@1.9.4/dist/**',async route=>{
  const url=route.request().url();
  if(url.endsWith('/leaflet.js'))await route.fulfill({contentType:'application/javascript',body:leafletJs});
  else if(url.endsWith('/leaflet.css'))await route.fulfill({contentType:'text/css',body:leafletCss});
  else await route.fulfill({contentType:'image/png',body:tile});
 });
 await page.route('https://service.pdok.nl/**',r=>r.fulfill({contentType:'image/png',body:tile}));
 let responseMode='ok',requests=0;
 const levels=[[1000,100],[975,300],[950,500],[925,800],[900,1000],[850,1500],[800,2000],[700,3000],[600,4200]];
 await page.route('https://*.open-meteo.com/v1/forecast?**',async r=>{
  requests++;
  if(responseMode==='failure'){await r.fulfill({status:503,body:'unavailable'});return;}
  const url=new URL(r.request().url());
  assert.equal(url.searchParams.get('models'),'icon_eu');
  const date=url.searchParams.get('start_date');
  const time=Array.from({length:24},(_,i)=>date+'T'+String(i).padStart(2,'0')+':00');
  const body={elevation:10,utc_offset_seconds:0,hourly:{time},hourly_units:{}};
  const add=(k,v,u)=>{body.hourly[k]=Array(24).fill(v);body.hourly_units[k]=u;};
  add('wind_speed_10m',5,'m/s');add('wind_direction_10m',270,'°');
  for(const [p,z] of levels){
   add('wind_speed_'+p+'hPa',5,'m/s');
   add('wind_direction_'+p+'hPa',270,'°');
   add('geopotential_height_'+p+'hPa',z+10,'m');
  }
  await r.fulfill({contentType:'application/json',body:JSON.stringify(body)});
 });
 await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const text=async id=>(await page.locator('#'+id).textContent()).trim();
 const count=async()=>Number(await text('visibleCount'));
 const layers=()=>page.evaluate(()=>windLayer.getLayers().length);
 const expectText=async(id,s)=>assert.equal(await text(id),String(s));
 await page.waitForFunction(()=>document.getElementById('visibleCount').textContent==='113');
 await expectText('visibleEvents',1327);assert.equal(await layers(),0);
 assert.equal(requests,0);
 for(const [id,n,e] of [['preset5',78,1197],['preset10',37,908],['presetAll',113,1327]]){
  await page.locator('#'+id).click();await expectText('visibleCount',n);await expectText('visibleEvents',e);
 }
 await page.locator('#advancedFilters summary').click();
 await page.locator('#clusterSearch').fill('12');assert.equal(await count(),1);
 await page.locator('#ranking button').first().click();
 assert.match(await text('selectedCluster'),/Cluster 12 geselecteerd/);
 await page.locator('#clusterSearch').fill('999');assert.equal(await count(),0);
 assert.equal(await page.locator('#selectedCluster').isVisible(),false);
 await page.locator('#reset').click();assert.equal(await count(),113);
 await page.locator('#preset10').click();
 await page.locator('#windPanel > summary').click();
 await page.locator('#windDisplay').selectOption('point');assert.equal(await layers(),74);
 assert.match(await text('windResult'),/2,22 km/);
 await page.locator('#windDisplay').selectOption('range');assert.equal(await layers(),185);
 assert.equal(await page.locator('#airRise').isDisabled(),true);
 assert.match(await text('windResult'),/1,48–4,44 km/);
 await page.locator('#windDiagnostics > summary').click();
 assert.equal(await page.locator('#sensitivityRows tr').count(),3);
 assert.equal(await page.locator('#speedChart').locator('circle').count(),4);
 await page.locator('#windSpeed').fill('0');assert.equal(await layers(),0);
 await page.locator('#resetWind').click();assert.equal(await layers(),0);
 assert.equal(await page.locator('#windDisplay').inputValue(),'off');
 assert.equal(await page.locator('#windMode').inputValue(),'manual');
 await page.locator('#windMode').selectOption('profile');
 await page.locator('#profileDate').fill('2025-07-12');
 await page.locator('#profileHour').selectOption('12');
 await page.locator('#windDisplay').selectOption('point');assert.equal(await layers(),0);
 await page.locator('#loadProfile').click();
 await page.waitForFunction(()=>document.getElementById('profileStatus').textContent.includes('historisch modelarchief'));
 assert.match(await text('windResult'),/2,00 km/);assert.equal(await layers(),74);
 await page.locator('#profileHour').selectOption('13');assert.equal(await layers(),0);
 responseMode='failure';await page.locator('#loadProfile').click();
 await page.waitForFunction(()=>document.getElementById('profileStatus').textContent.includes('HTTP 503'));
 assert.equal(await layers(),0);assert.equal(await page.locator('#profileTable').isVisible(),false);
 await page.locator('#resetWind').click();
 await page.setViewportSize({width:390,height:844});
 await page.locator('#advancedFilters summary').click();
 await page.locator('#windPanel > summary').click();
 assert.equal(await count(),37);
 await page.locator('#reset').click();assert.equal(await count(),113);
 assert.deepEqual(errors,[]);
 console.log('PASS: desktop/mobile viewport, presets, exact search, selection, manual points/range, calm, reset, mocked ICON-EU success/failure, stale-profile invalidation; no uncaught page errors.');
 console.log('Network responses for Leaflet tiles and Open-Meteo were mocked; no live weather or production browser validation.');
}finally{
 if(browser)await browser.close();
 await new Promise(r=>server.close(r));
}
