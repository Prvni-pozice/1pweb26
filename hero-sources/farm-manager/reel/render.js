const { chromium } = require('/data/bot/review-tools/node_modules/playwright-core');
const path=require('path');
(async()=>{
  const [,,mode,arg]=process.argv;
  const b=await chromium.launch({executablePath:'/home/admin/.cache/puppeteer/chrome-headless-shell/linux-148.0.7778.97/chrome-headless-shell-linux64/chrome-headless-shell',args:['--no-sandbox']});
  const p=await b.newPage({viewport:{width:1080,height:1350}});
  await p.goto('file://'+path.resolve('reel.html')); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(500);
  if(mode==='still'){ for(const t of arg.split(',')){ await p.evaluate(t=>render(+t),t); await p.screenshot({path:`still-${t}.png`}); } }
  else { const fps=30,n=30*fps; for(let i=0;i<n;i++){ await p.evaluate(t=>render(t),i/fps); await p.screenshot({path:`frames/${String(i).padStart(4,'0')}.png`}); } }
  await b.close();
})();
