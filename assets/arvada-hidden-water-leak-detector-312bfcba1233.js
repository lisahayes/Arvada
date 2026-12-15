
(function(){
  const get=(id)=>document.getElementById(id);
  let cubic=false;
  function choose(isCubic){ cubic=isCubic; for(const [id,on] of [['unitGal',!cubic],['unitCF',cubic]]){get(id).classList.toggle('active',on);get(id).setAttribute('aria-pressed',String(on));} }
  function calc(){
    const number=(id)=>get(id).value===''?null:get(id).valueAsNumber;
    const r1=number('r1'),r2=number('r2'),hrs=number('hrs')??0,mins=number('mins')??0,water=number('waterRate'),waste=number('wasteRate');
    const status=get('meterStatus'),box=get('leakResult'); box.classList.remove('visible'); status.textContent='';
    if(![r1,r2].every(Number.isFinite)||r1<0||r2<0||![hrs,mins].every(Number.isFinite)||hrs<0||mins<0||mins>=60||hrs+mins/60<=0){status.textContent='Enter two nonnegative readings and an elapsed time greater than zero.';return;}
    if(r2<r1){status.textContent='The second reading is lower. Check the units and the readings before calculating.';return;}
    if(r2===r1){status.textContent='No measurable flow during this test. An intermittent leak can still go undetected.';return;}
    if([water,waste].some(n=>n!==null&&(!Number.isFinite(n)||n<0))){status.textContent='Use nonnegative rates, or leave the rates blank.';return;}
    const perHour=(r2-r1)*(cubic?7.48052:1)/(hrs+mins/60), day=perHour*24;
    for(const [k,n,d] of [['gph',perHour,2],['gpd',day,1],['gpm',day*30,0],['gpb',day*60,0]])get(k).textContent=n.toFixed(d);
    const show=water!==null||waste!==null, rate=(water??0)+(waste??0); get('meterCost').hidden=!show;
    if(show){get('costMonth').textContent=(day*30*rate/1000).toFixed(2);get('costBimonth').textContent=(day*60*rate/1000).toFixed(2);}
    box.classList.add('visible');
  }
  get('calcBtn').addEventListener('click',calc);get('unitGal').addEventListener('click',()=>choose(false));get('unitCF').addEventListener('click',()=>choose(true));choose(false);
})();
