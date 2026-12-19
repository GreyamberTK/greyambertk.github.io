const $=s=>document.querySelector(s), eras=[...new Set(events.map(e=>e.era))],map=$('#map'),world=$('#world')
const X=x=>(x-55)*10,Y=y=>(70-y)*12,paths=key=>geo[key].map(r=>'<path d="'+r[1]+'"/>').join('')
$('#landpath').setAttribute('d',geo.land[0][1])
$('#rivers').innerHTML=paths('river')
$('#lakes').innerHTML=paths('lake')
function ridge(seed){
 let rnd=()=>((seed=seed*16807%2147483647)/2147483647)
 let marks=''
 for(let p=0;p<5;p++){
 const cx=(p-2)*17+7*rnd(),height=13+(3-Math.abs(p-2))*rnd()*14
 let left=[],right=[],lines=''
 for(let j=0;j<=16;j++){
 const a=j/16, x=cx+Math.sin(a*5+p)*4+3*rnd(), y=6-a*height
 const w=(1-a)**.72*(14+6*rnd())
 left.push([x-w,y]);right.push([x+w,y])
 }
 for(let n=0;n<21;n++){
 const a=rnd(),end=7+Math.floor(10*rnd())
 let d=''
 for(let j=0;j<end;j++){
 const [x,y]=left[j]
 d+=(j?'L':'M')+(x+(right[j][0]-x)*a+2*rnd()).toFixed(1)+' '+y.toFixed(1)
 }
 lines+='<path d="'+d+'" fill="none" stroke="'+(a<.4?'#f6dfab':'#204e42')+'" opacity=".38" stroke-width=".5"/>'
 }
 marks+='<path d="M'+left.concat(right.reverse()).map(([x,y])=>x.toFixed(1)+' '+y.toFixed(1)).join('L')+'" fill="url(#wash)" stroke="#355a4c" stroke-opacity=".48" stroke-width=".65"/>'+lines
 }
 return marks
}
world.querySelector('defs').insertAdjacentHTML('beforeend','<linearGradient id="wash" x2="0" y2="1"><stop stop-color="#264f48"/><stop offset=".36" stop-color="#53978a"/><stop offset=".78" stop-color="#a0b388"/><stop offset="1" stop-color="#f5e0b2" stop-opacity=".26"/></linearGradient>')
const ranges=[[76,38],[81,42],[84,36],[89,35],[94,32],[99,31],[102,29],[78,33],[83,30],[87,28],[92,28],[97,29],[102,38],[106,34],[112,37],[117,41],[123,48],[128,45],[101,25],[110,26],[116,27],[91,49],[97,46],[134,50],[106,52]]
$('#hills').innerHTML=ranges.map(([x,y],i)=>`<g transform="translate(${X(x)} ${Y(y)}) scale(${.57+i%4*.13})">${ridge(271+i*113)}</g>`).join('')
function scene(k){
 return '<div class="painting" style="background-position:'+k%2*100+'% '+Math.floor(k/2)*20+'%"></div>'
}
let idx=events.findIndex(e=>e.date==='1820年'), timer, camera=[108,36,82,52],frame,drag, currentKey,labels=[]
const colors=['#ab8453','#916747','#8b6645','#ad7038','#8b6052','#bb5c32','#698963','#986048','#d29b3b','#a77f53','#59808b','#bd5840']
const names={'Jin Empire':'南齐',Parhae:'渤海',Silia:'新罗',Silla:'新罗',Yamato:'倭',Goryeo:'高丽','Shogun Japan (Kamakura)':'日本','Oirat Confederation':'瓦剌','Qing Empire':'大清','Manchu Empire':'大清','Ming Chinese Empire':'大明','Great Khanate':'大元','Han Empire':'西汉',Han:'东汉','Sui Empire':'隋','Tang Empire':'唐','Song Empire':'北宋',Jin:'晋','Toba Wei':'北魏','Sixteen Kingdoms':'十六国','Zhou states':'周王畿及诸侯',Qin:'秦国',Liao:'辽',Xixia:'西夏','Tibetan Empire':'吐蕃','Nan Chao':'南诏',Xiongnu:'匈奴',Korea:'朝鲜',Japan:'日本','Imperial Japan':'日本','Tokugawa shogunate':'日本','Russian Empire':'俄国','Tsardom of Muscovy':'俄国',Burma:'缅甸','Đại Việt':'大越',Koguryo:'高句丽',Uyghurs:'回鹘',Ruanruan:'柔然','Göktürks':'突厥',Balhae:'渤海',Khitans:'契丹',Tibet:'西藏'}
const custom={"秦": [["秦", "M486,416.4 500,409.2 512,390 514.5,363.6 533,349.2 557,345.6 580,351.6 604,354 624,345.6 645,340.8 660,334.8 687,341.28 700,354.24 690,370.8 680,408 660,427.2 664,445.2 680,465.6 671,504 640,552 600,582 552,594 531,588 514,570.48 519,541.2 537,525.6 530.5,509.4 511,501.6 494.7,505.2 484,496.2 479,474 485,453 497,442.8 486,416.4Z", 110, 34, 300]], "三国": [["魏", "M496,441.6 486,429.6 469,417.6 455,403.2 420,376.8 392,362.4 399,351.6 440,354 473,364.8 500,386.4 516,373.2 540,375.6 560,363.6 580,349.2 602,354 621,344.4 641,355.2 651,368.4 655,386.4 687,392.4 681,410.4 660,427.2 664,445.2 646,451.92 634,453.12 625,461.16 612,457.8 605,460.2 593,462 584,457.2 574,459.6 566,463.2 554,459.6 546.7,452.88 535.2,447.6 538,436.8 523.5,432.48 514.5,430.32 507,436.8 496,441.6Z", 114, 37, 200], ["蜀", "M496,441.6 507,436.8 514.5,430.32 523.5,432.48 538,436.8 535.2,447.6 546.7,452.88 554,459.6 553.1,468.24 545.7,471.6 542.6,485.52 531,495.6 534,511.2 526,519.6 512.5,532.44 503.5,545.52 507,556.2 495,570 484,568.56 476.3,559.2 463.7,568.8 452,564 431.8,541.68 433.3,522.96 452.8,508.44 465.4,495.12 471.2,478.32 479,462.48 486.1,450 496,441.6Z", 105, 30, 150], ["吴", "M554,459.6 566,463.2 574,459.6 584,457.2 593,462 605,460.2 612,457.8 625,461.16 634,453.12 646,451.92 664,445.2 680,465.6 671,504 640,552 600,582 552,594 520,595.2 518,616.8 508,628.32 498.5,606 490,585.6 495,570 507,556.2 503.5,545.52 512.5,532.44 526,519.6 534,511.2 531,495.6 542.6,485.52 545.7,471.6 553.1,468.24 554,459.6Z", 116, 28, 160]]}
Object.assign(custom,periods)
function drawAreas(e,k){
 const recent=e.recent!=null&&!e.mYear?recentLayer(e,$('#neighbor').checked):null
 const key=(recent&&recent.area?e.seq+'-':'')+e.map+Boolean(qhRoads(e))+$('#neighbor').checked+$('#modern').checked+k
 let html='', rows=custom[e.map]||geo[e.map]||[]
 labels=[]
 const near=$('#neighbor').checked,modern=$('#modern').checked
 for(let [rowIndex,[n,d,x,y,a]] of rows.entries()){
 let main=custom[e.map]||n==="Jin Empire"||n==="Liao"||n==="Xixia"||n==="Nan Chao"||/^(Qing Empire|Manchu Empire|Ming Chinese Empire|Great Khanate|Han Empire|Han|Sui Empire|Tang Empire|Song Empire|Jin|Toba Wei|Zhou states|Qin)$/.test(n)
 if(n==='Ruanruan'){if(near)labels.push(['柔然',103,46,'foreign']);continue}
 if(e.map==='900'&&['Tibetan Empire','Uyghurs'].includes(n))continue
 if(!near&&!main||!names[n]&&!custom[e.map])continue
 if(e.sphase!=null&&stNeighbors.has(n)){if(!near)continue;main=false}
 let color=atlasColors[n]||({魏:'#7298b1',蜀:'#94ae64',吴:'#db835e',Qin:'#678679'})[n]|| (main?colors[k]:'#9ea98c')
 const [area,line]=coastData[e.map]?.[rowIndex]||[d,d]
 if(!area&&!line)continue
 if(e.oPhase!=null){
  html+=originPaint(e,rowIndex,area,line)
  continue
 }
 const approximate=!outline[e.map]
 html+=`<path d="${area}" fill="${color}" fill-opacity="${main?.37:.16}" fill-rule="nonzero"/><path d="${line}" fill="none" stroke="${main?'#98472b':'#746c52'}" stroke-width="${main?1.55:.95}" stroke-dasharray="${approximate?'6 5':'none'}" stroke-linejoin="round" stroke-linecap="round"/>`
 if(e.map==='官渡'&&n==='曹操')[x,y]=[117.75,34.85]
 if(e.map==='三国'&&n==='蜀')[x,y]=[104,29]
 if(n==='Qing Empire')[x,y]=[105,38]
 if(n==='Japan'||n==='Imperial Japan'||n==='Tokugawa shogunate')[x,y]=[138,36]
 if(n==='Russian Empire')[x,y]=[103,55]
 if(n==='Korea')[x,y]=[127.6,38]
 const dynasticName=({ '300:Jin':'西晋','400:Jin':'东晋','1000:Xixia':'党项','1000:Korea':'高丽','1000:Nan Chao':'大理','800:Uyghurs':'回鹘','900:Uyghurs':'回鹘诸部','1100:Nan Chao':'大理','-500:Zhou states':'周及诸侯','-300:Zhou states':'东方诸侯' })[e.map+':'+n]
 if(n==='Jin Empire')[x,y]=[113,29]
 if(fronts[e.map]&&labels.some(l=>l[0]===n))continue
 if(e.mYear&&main&&(n.length>=3||['明夏','燕军','北元','大顺'].includes(n))){labels.push([n,x,y,'minorRealm']);continue}
 if(e.syPhase!=null&&main&&(n.length>=3||['北汉','吴越','南平','湖南','漳泉','淮西'].includes(n))){labels.push([n,x,y,'minorRealm']);continue}
 if(e.sphase!=null&&main&&((n.length>2&&n!=='归义军')||['闽地','北汉','南平','晋国','吴越','南唐'].includes(n))){
 labels.push([n,x,y,'minorRealm']);continue
 }
 if(a>9)labels.push([dynasticName||names[n]||n,x,y,e.stage<4&&['王畿','蔡','卫','陈','随','郑','曹','莒','鲁','徐','中山','韩','魏'].includes(n)?'minorRealm':main?'realm':'foreign'])
 }
 if(outline[e.map]){
 const early=e.map==='1820'
 html+='<path d="'+outline[e.map+'extra']+'" fill="url(#pending)" stroke="#835631" stroke-dasharray="3 2"/>'
 if(early)labels.unshift(['待议地区',133,54,'place'])
 if(near)labels.push(['俄国',105,55,'foreign'],['日本',138,36,'foreign'])
 }
 if(!recent&&focus[e.title])labels.unshift([...focus[e.title],'impact'])
 if(e.map==='今')html+=`<g fill="#dcb062" fill-opacity=".4" stroke="#9f694b" stroke-width=".42">${paths('cn')}</g>`
 if(key!==currentKey&&fronts[e.map]?.length)html=shadeFronts(html,fronts[e.map])
 html+=qhRoads(e)
 if(recent)html+=recent.area
 $('#stRoutes').innerHTML=recent?recent.routes:e.mYear?mingRoutes(e):e.syPhase!=null?syRoutes(e):e.sphase!=null?stRoutes(e):''
 if(key!==currentKey){
 while($('#areas').children.length>1)$('#areas').firstElementChild.remove()
 const old=$('#areas').lastElementChild
 $('#areas').insertAdjacentHTML('beforeend','<g>'+html+'</g>')
 if(old){
 const fresh=$('#areas').lastElementChild
 fresh.animate([{opacity:0},{opacity:1}],1050)
 if(e.oPhase==null&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 for(const line of fresh.querySelectorAll('path[fill="none"]')){
 if(!line.getAttribute('d'))continue
 const trace=line.cloneNode()
 trace.setAttribute('stroke','#9c3a1e')
 trace.setAttribute('stroke-width','2.6')
 trace.setAttribute('stroke-dasharray','8 6')
 line.parentNode.append(trace)
 trace.animate([{opacity:.1,strokeDashoffset:60},{opacity:1,offset:.45},{opacity:0,strokeDashoffset:0}],1800).onfinish=()=>trace.remove()
 }
 }
 }
 if(old)old.animate([{opacity:1},{opacity:0}],1350).onfinish=()=>old.remove()
 currentKey=key
 }
 $('#provinces').innerHTML=modern?'<g fill="#dfae59" fill-opacity=".15">'+paths('cn')+'</g>':''
 if(modern)for(let [n,,x,y] of geo.cn)if(n&&n!=='台湾省')labels.push([n,x,y,'place'])
 if(recent)labels.unshift(...recent.labels)
 if(recent&&!modern)labels.unshift([e.tw,121,23.6,'place'])
 else if(e.map==='今'||modern)labels.unshift(['中国台湾省',121.1,23.7,'place'])
 else if(e.map==='1911')labels.unshift(['台湾（日占）',121,23.6,'place'])
 else if(k===8||k===9)labels.unshift([idx>=events.findIndex(x=>x.date==='1885年')?'台湾省':idx>=events.findIndex(x=>x.date==='1684年')?'台湾府':'台湾',121,23.6,'place'])
 if(!recent&&e.title==='台湾光复'&&!modern)labels.unshift(['台湾省',121,23.6,'place'])
 if(e.oPhase!=null)labels.push(...originLabels(e))
 else if(e.mYear)labels.push(...mingLabels(e,near))
 else if(e.syPhase!=null)labels.push(...syLabels(e,near))
 else if(e.sphase!=null)labels.push(...stLabels(e,near))
 else if(wjSeats[e.map])labels.push(...wjLabels(e,near))
 else if(e.qphase!=null)labels.push(...qhLabels(e,near))
 else if(e.stage<4)labels.push(...eastMarks(e))
 else labels.push(...periodLabels(e))
 if(e.era!=="民国"&&e.qphase==null&&!periods[e.map])addCities(e,k,near,modern)
 if(e.title==='秦统一六国')labels.unshift(['临淄 · 齐',118.3,36.8,'taken'])
 const conquest=e.stage===5?conquests.filter(t=>events.find(v=>v.title===t).year>e.year).length:-1
 if(conquest>=0)for(const title of conquests.slice(0,conquest)){
 const at=events.find(v=>v.title===title)
 labels.unshift([at.place+' · '+at.date,at.x,at.y,'taken'])
 }
 updateComparison(e)
 if(modern)for(let v of [['西安',108.9,34.3],['成都',104,30.65],['南京',118.78,32.06],['广州',113.27,23.13],['杭州',120.15,30.27],['武汉',114.3,30.6],['台北',121.51,25.04],['拉萨',91.1,29.65],['乌鲁木齐',87.6,43.8]])labels.push([...v,'place'])
 $('#labels').innerHTML=[[e.recent===23?e.place.slice(0,2):e.place,e.x,e.y,'pin'],...labels].map(([n,x,y,c])=>`<div class="${c}" data-x="${X(x)}" data-y="${Y(y)}">${c==='pin'?'<b>'+n+'</b>':n}</div>`).join('')
 const sailing=!!e.mYear&&mingLayer(e)==='航海'
 $('#standardKey').hidden=sailing||e.oPhase!=null||!!recent
 $('#originKey').hidden=e.oPhase==null&&!recent
 if(recent)$('#originKey').innerHTML=recent.legend
 if(e.oPhase!=null)originLegend(e)
 $('#voyageKey').hidden=!sailing
 const contested=!!fronts[e.map]?.length
 $('#standardKey em').classList.toggle('contested',contested)
 $('#legend').textContent=contested?'争夺地带　┄ 约界':e.map==='今'?'现代参照':e.map==='0'?'地点示意':outline[e.map]?'清代参考范围':'虚线 · 约略范围'
 $('#stamp').textContent=recent?recent.stamp:e.oPhase!=null?originMaps[e.map].title:e.era+'　·　'+(e.map==='今'?'现代地理参照':outline[e.map]?'CHGIS · '+e.map+' 年参考图':guides[e.map]?guides[e.map][0]+'示意':e.map==='0'?'地点示意':custom[e.map]?'手绘示意 · 非逐年疆界':e.map.replace('-','前')+' 年参考疆域')
}
let unit,view,autoView=true
const clamp=(value,min,max)=>Math.max(min,Math.min(value,max))
// The relief and land clip cover x=0..1100 and y=0..840. Keep the crop stroke outside the viewport.
function bounds(target,focus){
 const [x,y,w,h]=target,W=map.clientWidth,H=map.clientHeight
 const min=Math.max(W/1094,H/834),max=Math.max(min,Math.min(W,H)/12)
 const scale=clamp(Math.min(W/(w*10),H/(h*12)),min,max)
 const width=W/scale,height=H/scale
 let l=X(x)-width/2,t=Y(y)-height/2
 if(focus){
  const dx=Math.min(65,W*.2)/scale,dy=Math.min(72,H*.24)/scale
  l=clamp(l,X(focus.x)-width+dx,X(focus.x)-dx)
  t=clamp(t,Y(focus.y)-height+dy,Y(focus.y)-dy)
 }
 l=clamp(l,3,1097-width)
 t=clamp(t,3,837-height)
 return {l,t,width,height,min,max,scale,center:[55+(l+width/2)/10,70-(t+height/2)/12,width/10,height/12]}
}
function render(){
 const W=map.clientWidth,H=map.clientHeight
 if(!W||!H)return
 view=bounds(camera)
 const {l,t,width,height,min,max,scale}=view
 unit=scale
 $('#minus').disabled=scale<=min+1e-6
 $('#plus').disabled=scale>=max-1e-6
 $('#hills').style.display=width<160?'none':''
 world.setAttribute('viewBox',[l,t,width,height].join(' '))
 let occupied=[]
 const nodes=[...$('#labels').children]
 if($('#labels').classList.contains('picked')){
  const selected=nodes.findIndex(el=>el.classList.contains('chosen'))
  if(selected>1)nodes.splice(1,0,...nodes.splice(selected,1))
 }
 for(let el of nodes){
 let a=(el.dataset.x-l)*unit,b=(el.dataset.y-t)*unit,pin=el.className==='pin',r=(el.textContent.length* (el.className==='realm'?28:15))/2+6
 if(el.className==='capital'||el.className==='city')r+=5
 if(el.classList.contains('originName'))r=el.textContent.length*(W<600?7:10)+5
 if(el.className==='returnPort')r=17
 if(el.className==='portLeft'){a+=r+5;b-=12}
 const overlaps=()=>a<r||a>W-r||b<12||b>H-12||occupied.some(([u,v,s])=>Math.abs(a-u)<r+s&&Math.abs(b-v)<25)
 let blocked=!pin&&overlaps()
 if(blocked&&el.classList.contains('originName')){
  const y=b
  for(const shift of [26,-26,42,-45,55]){
   b=y+shift
   if(!overlaps()&&(Math.abs(shift)<=26||el.classList.contains('chosen'))){blocked=false;break}
  }
 }
 if(blocked&&(el.className==='realm'||el.className==='minorRealm')){
  for(const [lon,lat] of wjAnchors[events[idx].map]?.[el.textContent]||[]){
   a=(X(lon)-l)*unit;b=(Y(lat)-t)*unit
   if(!overlaps()){blocked=false;break}
  }
 }
 el.style.left=a+'px';el.style.top=b+'px'
 el.style.visibility=blocked?'hidden':'visible'
 if(!blocked)occupied.push([a,b,r])
 if(pin)occupied.push([a,b-35,r])
 }
}
function move(target,instant=false){
 cancelAnimationFrame(frame)
 const from=view?.center||camera,start=performance.now()
 function step(t){let p=instant?1:Math.min(1,(t-start)/700);p=p*p*(3-2*p);camera=from.map((v,i)=>v+(target[i]-v)*p);render();if(p<1)frame=requestAnimationFrame(step)}
 step(start)
}
function home(instant=false){
 let e=events[idx],k=eras.indexOf(e.era)
 autoView=true
 const preset=e.recent!=null&&!e.mYear?recentView(e):e.oPhase!=null?originMaps[e.map].view:e.mYear?mingView(e):e.syPhase!=null?syView(e):e.sphase!=null?stView(e):wjSeats[e.map]?[110,31,38,27]:fronts[e.map]?(e.qyear<189?[112,33,28,21]:[112,33,30,23]):e.qphase!=null?(e.qyear>=-138&&e.qyear<=183?[102,34,65,37]:e.qphase===1?[113,34,37,26]:[112,33,44,34]):e.title==='鉴真抵达奈良'?[121,35,46,30]:e.title==='设奴儿干都司'?[120,37,58,42]:e.stage===5?[115,35,28,21]:e.map==='七雄'?[113,34,28,21]:e.stage<4?[114,35,23,16]:e.map==='宋金'?[116,35,55,40]:e.map==='后周'?[111,31,32,24]:e.map==='初唐'?[105,35,56,33]:k===8||k===9?[108,33,86,56]:k===11&&idx>=events.length-2?[113.9,22.4,8,5]:k===11?[104,29,76,59]:k===0?[113,33,33,23]:k===1||k===2?[112,34,26,18]:[Math.min(111,(e.x+110)/2),35,k===6||e.x<90?80:60,44]
 const fitRoute=e.mYear&&mingLayer(e)==='航海'
 move(bounds(preset,fitRoute?null:e).center,instant)
}
function drawEvent(i,stay=false){
 clearOriginFocus()
 idx=i;let e=events[i],k=eras.indexOf(e.era)
 chapterTheme(k)
 $('#volume').textContent='一二三四五六七八九十'[k]||['十一','十二'][k-10]
 $('#scene').innerHTML=scene(k)
 $('article').innerHTML=`<small>${e.era}　／　${e.date}</small><h1>${e.title}</h1><p>${e.body}</p>${e.note&&(!e.page||$('#study').checked)?'<details open><summary>'+(e.page?'七上知识点':'读图提示')+'</summary>'+e.note+'</details>':''}`
 if(e.qphase!=null){
 if(e.map==='0')$('article').insertAdjacentHTML('beforeend','<small>本期政局变化频繁，图中仅标主要据点。</small>')
 $('article').insertAdjacentHTML('beforeend',qhPanel(e))
 if(qhRoads(e))$('article').insertAdjacentHTML('beforeend','<small>棕色点线 · 丝路交通示意，非逐次出使路线</small>')
 }
 if(e.oPhase!=null)$('article').insertAdjacentHTML('beforeend',originPanel(e))
 if(e.mPhase!=null)$('article').insertAdjacentHTML('beforeend',mingPanel(e))
 if(e.syPhase!=null)$('article').insertAdjacentHTML('beforeend',syPanel(e))
 if(e.sphase!=null)$('article').insertAdjacentHTML('beforeend',stPanel(e))
 if(e.wphase!=null)$('article').insertAdjacentHTML('beforeend',wjPanel(e))
 if(e.stage!=null)$('article').insertAdjacentHTML('beforeend',easternPanel(e))
 if(e.recent!=null)$('article').insertAdjacentHTML('beforeend',recentPanel(e))
 if(guides[e.map]){
 const [name,guide]=guides[e.map]
 $('article').insertAdjacentHTML('beforeend','<div class="studyMap"><b>'+name+'</b><p>'+guide+'</p>'+(fronts[e.map]?.length?'<strong>橙色渐变 · '+fronts[e.map].map(b=>b[0]).join('、')+'一带的争夺范围</strong>':'')+(e.stage===5?'<strong>已攻取城市按年份标出，底色保留兼并前格局。</strong>':'')+'</div>')
 }
 if(checkedPlaces[e.title])$('article').insertAdjacentHTML('beforeend','<details><summary>当年政区 · '+checkedPlaces[e.title]+'</summary>按图中标记坐标与 '+e.date+' 的 CHGIS 府州图层匹配。仅作地理参照，不能据此确定古城或战场的精确位置。</details>')
 $('aside').scrollTop=0
 drawAreas(e,k)
 if(!stay&&$('#follow').checked)home(!unit);else render()
 $('nav').innerHTML=eras.map((a,j)=>`<button class="${j===k?'active':''}" onclick="jump(${events.findIndex(v=>v.era===a)})">${a}</button>`).join('')
 let items=events.filter(v=>v.era===e.era&&v.recent===e.recent&&v.oPhase===e.oPhase&&v.mPhase===e.mPhase&&v.syPhase===e.syPhase&&v.sphase===e.sphase&&v.wphase===e.wphase&&v.qphase===e.qphase&&(e.stage==null||v.stage===e.stage))
 $('#track').innerHTML=`<div class="rail" style="min-width:${items.length*146}px">${items.map((v,j)=>`<button class="tick ${v===e?'on':''}" style="left:${(j+.5)*100/items.length}%" onclick="jump(${events.indexOf(v)})"><span>${v.title}</span><small>${v.date}</small></button>`).join('')}</div>`
 for(let s of ['nav .active','.tick.on']){let el=$(s),box=el.closest('nav,#track');box.scrollLeft+=el.getBoundingClientRect().left-box.getBoundingClientRect().left-box.clientWidth/2+el.offsetWidth/2}
 $('#backTime').disabled=$('#prev').disabled=!idx;$('#forwardTime').disabled=$('#next').disabled=i===events.length-1
}
function stop(){clearInterval(timer);timer=null;$('#play').textContent='▶'}
function jump(i){stop();show(i);$('dialog').close()}
function play(){stop();if(idx===events.length-1)show(0);$('#play').textContent='Ⅱ';timer=setInterval(()=>{show(idx+1);if(idx===events.length-1)stop()},+$('#speed').value*1000)}
$('#play').onclick=()=>timer?stop():play()
$('#speed').onchange=()=>{if(timer)play()}
function stepTime(delta){
 const target=idx+delta
 if(events[target])jump(target)
}
$('#backTime').onclick=$('#prev').onclick=()=>stepTime(-1)
$('#forwardTime').onclick=$('#next').onclick=()=>stepTime(1)
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||$('dialog').open||e.target.closest('input,select,textarea,[contenteditable]'))return
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault()
  stepTime(e.key==='ArrowLeft'?-1:1)
 }
})
const track=$('#track')
let gesture=null
track.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return
 stop()
 const rail=track.querySelector('.rail'), nodes=[...rail.children]
 const width=rail.getBoundingClientRect().width/nodes.length
 const local=nodes.indexOf(rail.querySelector('.on'))
 const pos=(e.clientX-rail.getBoundingClientRect().left)/width
 gesture={id:e.pointerId,x:e.clientX,offset:track.scrollLeft,width,first:idx-local,count:nodes.length,local,pos,moved:false,selected:Math.floor(pos)}
 track.setPointerCapture(e.pointerId)
}
track.onpointermove=e=>{
 const g=gesture
 if(!g||g.id!==e.pointerId)return
 const dx=e.clientX-g.x
 if(!g.moved&&Math.abs(dx)<5)return
 if(!g.moved){
  g.moved=true
  // A drag starting on the selected marker scrubs it. The rest pans the rail.
  g.scrub=Math.abs(g.pos-g.local-.5)<.18
  track.classList.add('dragging')
 }
 const limit=n=>Math.max(0,Math.min(g.count-1,n))
 if(g.scrub){
  const rect=track.getBoundingClientRect()
  if(e.clientX>rect.right-20)track.scrollLeft+=12
  if(e.clientX<rect.left+20)track.scrollLeft-=12
  g.selected=limit(Math.floor((e.clientX-rect.left+track.scrollLeft)/g.width))
 }else{
  track.scrollLeft=g.offset-dx
  g.selected=limit(g.local+Math.round(-dx/g.width))
 }
 track.querySelectorAll('.tick').forEach((n,j)=>n.classList.toggle('preview',j===g.selected))
}
function finishTime(e){
 const g=gesture
 if(!g||g.id!==e.pointerId)return
 gesture=null
 track.classList.remove('dragging')
 if(e.type==='pointerup')jump(g.first+Math.max(0,Math.min(g.count-1,g.selected)))
 else{
  track.scrollLeft=g.offset
  track.querySelector('.preview')?.classList.remove('preview')
 }
}
track.onpointerup=track.onpointercancel=track.onlostpointercapture=finishTime
track.onwheel=e=>{
 if(Math.abs(e.deltaX)>=Math.abs(e.deltaY)||e.ctrlKey||track.scrollWidth<=track.clientWidth)return
 e.preventDefault()
 stop()
 track.scrollLeft+=e.deltaY*(e.deltaMode===1?18:1)
}
function style(on){document.body.classList.toggle('paint',on);$('#real').classList.toggle('active',!on);$('#art').classList.toggle('active',on);localStorage.setItem('shj.art.v2',+on)}
$('#real').onclick=()=>style(false);$('#art').onclick=()=>style(true)
$('#layers').onclick=()=>$('.panel').hidden=!$('.panel').hidden
for(let el of document.querySelectorAll('input'))el.onchange=()=>show(idx,el.id!=='follow')
$('#reset').onclick=()=>home()
function zoom(f,px=map.clientWidth/2,py=map.clientHeight/2){
 const next=clamp(unit/f,view.min,view.max)
 if(Math.abs(next-unit)<1e-7)return
 autoView=false
 const [x,y]=view.center
 const shift=1/unit-1/next
 move([x+(px-map.clientWidth/2)*shift/10,y-(py-map.clientHeight/2)*shift/12,map.clientWidth/next/10,map.clientHeight/next/12],true)
}
$('#plus').onclick=()=>zoom(.75);$('#minus').onclick=()=>zoom(4/3)
map.onwheel=e=>{
 if(e.target.closest('.panel')||!e.deltaY)return
 e.preventDefault()
 const r=map.getBoundingClientRect()
 zoom(e.deltaY>0?1.13:1/1.13,e.clientX-r.left,e.clientY-r.top)
}
map.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0||e.target.closest('button,.panel'))return
 $('.panel').hidden=true;cancelAnimationFrame(frame)
 drag=[e.clientX,e.clientY,...view.center];map.setPointerCapture(e.pointerId)
}
map.onpointermove=e=>{
 if(!drag||!e.isPrimary)return
 autoView=false
 const [a,b,x,y,w,h]=drag
 move([x-(e.clientX-a)/unit/10,y+(e.clientY-b)/unit/12,w,h],true)
}
map.onpointerup=map.onpointercancel=map.onlostpointercapture=()=>drag=null
function dialog(s){stop();$('#content').innerHTML=s;$('dialog').showModal();$('dialog').scrollTop=0}
function atlasYear(year){jump(events.findIndex(e=>e.title===(year===1820?'嘉庆末年疆域':'清末九月疆域')));home()}
function compareQing(){
 atlasYear(1911)
 clearTimeout(comparisonTimer)
 if($('#diffkey').hidden)$('#compare').click()
}
$('#catalog').onclick=catalog
$('#info').onclick=()=>dialog(`<h2>读图说明</h2><p>清初以嘉庆底图为地理参照，虚线近似表示经略范围。晚清界务图叠合 1820、1911 年两幅图，斜纹合并展示阶段差异，不能用来量算条约割地。民国色块表示主要活动区，虚线表示行进方向。新中国采用现代省界参照，港澳轮廓为小比例尺概括。</p><p>专题参考　<a href="https://iqh.ruc.edu.cn/old/zglsdlyj/lsdl_xsdt/ztsp/9ad52dc4eb374653bf00ee92e5acd9dd.htm">清代历史地理</a> · <a href="https://www.neac.gov.cn/seac/ztzl/hskz/lsyg.shtml">西北界务</a> · <a href="https://www.saac.gov.cn/zt/2014-09/01/content_64885_3.htm">抗战档案</a> · <a href="https://www.ccdi.gov.cn/yaowen/201909/t20190927_201391.html">共和国大事记</a> · <a href="https://www.stats.gov.cn/zt_18555/ztfx/yjsld/202303/t20230301_1920318.html">对外开放</a></p><p>史前与夏商周按代表性遗址和流域手绘。化石点按时代并列，渐淡色块示文化集中区，虚线示王朝、方国和封国的大致活动区。色块在边缘相叠只说明归属难以划清。上古传说按后世文献与地方传统定位。底图沿用现代河道、海岸线。</p><p>考古参考　<a href="https://www.neac.gov.cn/seac/c103391/202302/1160984.shtml">文明探源与石峁</a> · <a href="https://www.nopss.gov.cn/n1/2024/0520/c219544-40239443.html">长江中游史前文化</a> · <a href="https://wwj.zhengzhou.gov.cn/country/3175818.jhtml">王城岗</a> · <a href="https://wlt.hubei.gov.cn/bmdt/xydt/202505/t20250523_5660385.shtml">盘龙城</a> · <a href="https://www.bjfsh.gov.cn/zhxw/fsdt/202507/t20250725_40091097_fs.shtml">燕国琉璃河</a> · <a href="https://wlt.hubei.gov.cn/bmdt/mtjj/202601/t20260131_5867511.shtml">曾国叶家山</a></p><p>明代参考<a href="https://history-map.osgeo.cn/">《中国历史地图集》第七册</a>。实色概括主要控制区。<a href="https://dfz.jl.gov.cn/zsjl/201104/t20110413_5216368.html">奴儿干都司</a>与<a href="https://www.zhangye.gov.cn/szb/dzdt/gjzy/202510/t20251031_1471736.html">关西诸卫</a>以驻地和文字说明，羁縻关系从简。<a href="https://www.neac.gov.cn/seac/c103391/202211/1159645.shtml">郑和航线</a>只画图幅内的主要航段。另见<a href="https://v.ccdi.gov.cn/2020/10/23/VIDEQSQwLtB4EipdIPQ2eryO201023.shtml">辽东战事</a>。</p><p>宋元参考<a href="https://history-map.osgeo.cn/">《中国历史地图集》第六、七册</a>，辅以<a href="https://www.zhangye.gov.cn/szb/dzdt/gjzy/202510/t20251031_1471736.html">河西建制</a>、<a href="https://dfz.cq.gov.cn/zqlswh/rwby_417819/202607/t20260710_15815910.html">四川山城</a>和<a href="https://tzsz.zjtz.gov.cn/art/2013/6/19/art_1229142720_54040627.html">元末浙东</a>地方史料。底色概括主要控制区，边疆、盟属和短期争夺从简。蒙古时期聚焦东亚，不展开西征诸汗国。左上为参考图年份，右栏为事件年份。</p><p>隋唐与五代十国按主要控制区分期手绘，参考<a href="https://history-map.osgeo.cn/">《中国历史地图集》第五册</a>。左上为形势参考年，右栏为事件年。设治、驻军与交通线分开表现，西域羁縻府州不逐一着色。藩镇色块概括地方军政势力。<a href="https://zx.huaian.gov.cn/col/14169_262675/art/16908192/1691657173249WiSDTG6q.html">大运河</a> · <a href="https://ydyl.gansu.gov.cn/gsydyl/gjjl/whsl/202404/t20240418_18551.html">安西与北庭</a> · <a href="https://www.zhangye.gov.cn/szb/dzdt/gjzy/202608/t20260821_1577496.html">归义军</a></p><p>魏晋南北朝参考 <a href="https://history-map.osgeo.cn/">《中国历史地图集》第三、四册目录与地图</a>、<a href="https://hzdqw.hanzhong.gov.cn/hzdfz/zjsy/202510/14359785ed764233a5a5224a786c3497.shtml">汉中地方志</a>、<a href="https://news.pku.edu.cn/xwzh/129-300836.htm">北京大学魏晋南北朝史讲座</a>。地图按主要区域手绘，左上角为形势参考年份，右栏为事件年代。虚线示意约界，渐变表示争夺地带。十六国时期只选绘主要政权，边地与短期割据有省略。</p><p>秦汉分期图按主要郡县、交通和政权中心手绘，图题注明所示阶段。楚汉以荥阳对峙为参考，汉末以官渡战前、赤壁战前为参考。西域用绿洲与机构标注，丝路为示意。秦末、新末和汉末以不同底色概括主要控制区或活动区，虚线表示约略边界。橙色渐变表示争夺地带，宽度不代表实测距离。留白不表示无人治理。</p><p>分期参考　<a href="https://lishi.lnnu.edu.cn/__local/D/1A/DE/8FB4FFEB78CD3C74C6FA9CC8A56_2AC6E548_51124A.pdf?e=.pdf#page=16">秦末农民战争</a> · <a href="https://www.dodobook.cc/novel/zhong-guo-tong-shi/40467">东汉统一</a> · <a href="https://jwc.cupl.edu.cn/__local/4/F8/A7/8A3EB6E83B6B26C1C0AED895708_A3A4659A_2BD4B1.pdf#page=96">汉末割据</a> · <a href="https://chiculture.org.hk/sites/mainsite/files/2021-11/0104_zhugeliang_pdf_cn.pdf#page=14">三国鼎立</a></p><p>秦汉参考　<a href="https://www.nywmuseum.org.cn/Exhibition/BDetails/jbcl?nid=7695&sid=ztjl">南越王博物院</a> · <a href="https://www.cngsda.net/gsjy/33430.jhtml">甘肃省档案馆</a> · <a href="https://xbbjb.ucass.edu.cn/__local/A/4B/0C/5E4D795B1A9E7DC97FB86259D99_E3263FA8_136D4A.pdf">西汉经营西域研究</a> · <a href="https://courses.edx.org/asset-v1%3APekingX%2B02132750x%2B2015T1%2Btype%40asset%2Bblock/5%E4%BB%8E%E7%BB%9F%E4%B8%80%E5%88%B0%E5%88%86%E8%A3%82-1.pdf#page=14">汉末形势</a></p><p>春秋战国按前475年分界。分期是检索索引，春秋色块只表示主要诸侯活动核心，不代表每年的精确边界。孔子讲学无单一年份，按春秋晚期排序。兼并阶段保留七雄底图并逐城标注。</p><p><a href="https://gjgy.com/culture/history/ch05.html">春秋战国年表</a> · <a href="https://szzy.7lue.cn/read/7360623786e3fc4d198edb6afceacaab/f8d8d1d5ac3cfbbb4318a09f300d85ae.md">《简明中国古代史》大国争霸</a> · <a href="https://mirror1.dsedj.gov.mo/tplan/2022/plan/C115.pdf#page=35">秦统一六国</a></p><p>战国七雄、初唐、后周时期、宋金对峙和明初是手绘教学示意。小国、飞地及边地控制关系未完整表现。按图题所列时期阅读，不能用作事件当日的精确界线。</p><p>对读资料　<a href="https://chiculture.org.hk/sites/mainsite/files/2021-04/0105_qinshihuang_yuanwen_cn_4.pdf#page=15">七雄分布</a> · <a href="https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets_document/d5b610a4-f7ff-4212-9749-6bebac05ee0f.pkg/pdf.pdf#page=30">后周时期形势图</a> · <a href="https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets_document/d5b610a4-f7ff-4212-9749-6bebac05ee0f.pkg/pdf.pdf#page=44">宋金形势图</a></p><p>海岸统一采用 Natural Earth 1:1000 万现代陆地轮廓。沿岸填色做了贴岸处理，不表示古海岸复原。虚线为概略势力范围，曲线只用于阅读，不能据此定位关隘或精确分界。</p><p><a href="https://doi.org/10.7910/DVN/I0Q7SM">CHGIS 历代府州</a>用于核对有覆盖的事件点。各年代资料分布不均，空白不表示无人治理。可参考<a href="https://yugong.fudan.edu.cn/info/1361/15131.htm">复旦数据说明</a>与<a href="https://github.com/heyyybingo/china-historical-atlas">历代政权示意图集</a>。</p><p>清代采用 <a href="https://doi.org/10.7910/DVN/ST5KKM">1820</a> 与 <a href="https://doi.org/10.7910/DVN/HHVVHX">1911</a> 两期行政区划，转换坐标、合并区域并以约1.6公里容差简化外轮廓。待议地区和日占台湾另绘。行政范围不能等同于逐年实控。岛屿、海岸、未定界地段不作精确判读。供个人非商业教学研究，不得再分发数据。</p><p>“CHGIS Version 6.” (c) Fairbank Center for Chinese Studies and the Institute for Chinese Historical Geography at Fudan University, Dec 2016.</p><p>参考 <a href="https://www.dpm.org.cn/court/event/160317.html">故宫博物院·平定三藩</a>、<a href="https://www.gov.cn/gongbao/shuju/1992/gwyb199226.pdf#page=45">西藏地方治理史料</a>。</p><p>离线试读版 · 事件按先后等距排列。选择朝代或打开事件目录跳转，拖动平移，滚轮缩放。右栏建筑与山水纹样为装饰。</p><p>地图左上角是参考年代，右栏是事件年代。疆域对照显示两期参考图的差异，包括制图误差。虚线为前期边界，实线为后期边界。动画不代表扩张方向或逐年控制范围。秦与三国为手绘示意。无合适快照时仅标地点。古代水系与海岸暂以现代地形参照。</p><p>地形、海岸及河湖取自 <a href="https://www.naturalearthdata.com/">Natural Earth</a>。部分政权取自 André Ourednik 的 <a href="https://github.com/aourednik/historical-basemaps">Historical Basemaps</a>，经裁剪、筛选和简化，原始资料仍有误差。现代叠图取自 <a href="https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json">DataV</a>，与底图可能有偏移。仅供学习试阅，未经地图审核，不宜公开发布。</p><p>七上提示据《七上历史笔记完整版》摘编。禄丰化石参考<a href="https://www.cas.cn/zj/ys1/bn/200909/t20090928_2529242.shtml">中国科学院记录</a>。其余事件为学习提要，尚未逐项校勘。</p>`)
$('#close').onclick=()=>$('dialog').close()
const cities={
 洛阳:[112.45,34.65],长安:[108.9,34.3],镐京:[108.72,34.22],咸阳:[108.7,34.33],成都:[104.06,30.66],建业:[118.78,32.06],建康:[118.78,32.06],南京:[118.78,32.06],江宁:[118.78,32.06],北京:[116.4,39.9],大都:[116.4,39.9],平城:[113.3,40.1],开封:[114.3,34.8],临安:[120.15,30.27],泉州:[118.6,24.9],广州:[113.27,23.13],上海:[121.47,31.22],武汉:[114.3,30.6],西安:[108.9,34.3],盛京:[123.43,41.8],拉萨:[91.12,29.65],汉城:[126.98,37.57],江户:[139.7,35.68],京都:[135.77,35.01],东京:[139.7,35.68],平壤:[125.75,39.03],开京:[126.55,37.97],上京:[119.38,43.98],兴庆府:[106.27,38.47],大理:[100.2,25.6],敦煌:[94.66,40.14],殷:[114.3,36.12],临淄:[118.3,36.8],邯郸:[114.48,36.6],大梁:[114.3,34.8],重庆:[106.55,29.56],首尔:[126.98,37.57],西京:[108.9,34.3]}
function addCities(e,k,near,modern){
 const i=idx,at=date=>i>=events.findIndex(v=>v.date===date)
 const caps=['',at('前1046年')?'镐京':at('约前14世纪')?'殷':'','洛阳',at('25年')?'洛阳':at('前202年')?'长安':'咸阳',at('494年')?'洛阳 建康':at('317年')?'建康':at('280年')?'洛阳':at('229年')?'洛阳 成都 建业':at('221年')?'洛阳 成都':'洛阳',e.date==='690年'?'洛阳':e.date==='907年'?'开封':'长安',at('1271年')?'大都':at('1127年')?'临安':'开封',at('1421年')?'北京':'南京','北京','北京',at('1937年')?'重庆':at('1931年')||e.date==='1912年'?'南京':'北京','北京']
 const major=['','','临淄 邯郸 大梁','成都 长安 洛阳','长安 成都','洛阳 广州 成都 敦煌','泉州 广州 成都','南京 北京 泉州 广州','盛京 西安 成都 广州 江宁 拉萨','广州 盛京 西安 成都 江宁 拉萨 上海','上海 广州 武汉 成都','上海 广州 武汉 成都 西安']
 const other=['','','','',at('494年')?'平壤':'',at('755年')?'拉萨':'',at('1271年')?'开京 京都':at('1127年')?'开京 京都':'上京 兴庆府 开京 京都 大理','汉城 京都','汉城 京都',at('1884年')?'汉城 东京':'汉城 京都','东京','东京 平壤']
 const occupied=new Set()
 function group(str,c){
 for(const n of str.split(' ').filter(Boolean)){
 const [x,y]=cities[n],key=x+','+y
 if(occupied.has(key)||Math.hypot(x-e.x,y-e.y)<.45)continue
 occupied.add(key);labels.push([n,x,y,c])
 }}
 group(e.title==='三家分晋'||e.title==='平王东迁'?'洛阳':e.title==='王莽建立新朝'?'长安':e.title==='契丹建国'?'':k===8&&parseInt(e.date)<1644?'盛京':k===10&&parseInt(e.date)>=1945?'南京':caps[k],'capital')
 if(near&&e.map!=='0')group(k===9&&parseInt(e.date)>=1910?'东京':k===9&&parseInt(e.date)>=1869?'汉城 东京':other[k],'capital')
 if(!modern&&e.map!=='0')group(major[k],'city')
 if(near&&(k===8||k===9&&parseInt(e.date)<1869))group('江户','city')
}
const pairs={...syPairs,秦末:['秦初','秦','秦'],朔方:['汉初','西汉','西汉'],河西:['朔方','西汉','西汉'],岭南:['河西','西汉','西汉'],汉盛:['岭南','西汉','西汉'],南下:['官渡','曹操','曹操'],宋金:[1100,'Song Empire','南宋'],600:[500,'Toba Wei','Sui Empire'],100:[-100,'Han Empire','Han'],200:[100,'Han','Han'],400:[300,'Jin','Jin'],800:[600,'Sui Empire','Tang Empire'],900:[800,'Tang Empire','Tang Empire'],1100:[1000,'Song Empire','Song Empire'],1300:[1279,'Great Khanate','Great Khanate'],1500:[1300,'Great Khanate','Ming Chinese Empire'],1600:[1500,'Ming Chinese Empire','Ming Chinese Empire'],1911:[1820,'Qing Empire','Qing Empire']}
let comparisonTimer,lastMap
function comparisonDate(id){
 return ({'明代1368春':'1368年初','明代1368':'1368年秋','明代1644春':'大顺东进时','明代1644':'北京失守后','明代1644关':'清军入关后'})[id]||id.slice(2)+' 年'
}
function updateComparison(e){
 const pair=pairs[e.map],btn=$('#compare')
 clearTimeout(comparisonTimer)
 $('#difference').innerHTML=''
 $('#diffkey').hidden=true
 btn.hidden=!pair
 btn.textContent='疆域对照'
 if(pair){
 const [before,oldName,newName]=pair
 const extract=(year,n,part=0)=>(custom[year]||geo[year]).flatMap((r,i)=>r[0]===n?[coastData[year]?.[i]?.[part]??r[1]]:[])
 const a=extract(before,oldName),b=extract(e.map,newName)
 if(!a.length||!b.length||a.join()===b.join()){btn.hidden=true;lastMap=e.map;return}
 const outlines=ds=>ds.map(d=>'<path fill-rule="evenodd" d="'+d+'"/>').join('')
 const mask=(id,ds)=>'<mask id="'+id+'" maskUnits="userSpaceOnUse" x="0" y="0" width="1100" height="840"><rect width="1100" height="840" fill="white"/><g fill="black" stroke="none">'+outlines(ds)+'</g></mask>'
 function toggle(auto=false){
 clearTimeout(comparisonTimer)
 const open=$('#diffkey').hidden
 $('#diffkey').hidden=!open
 btn.textContent=open?'收起对照':'疆域对照'
 $('#diffkey').innerHTML='<b>仅 '+(syPairs[e.map]?comparisonDate(before):custom[before]?before:String(before).replace('-','前')+' 年')+'</b>　<strong>仅 '+(syPairs[e.map]?comparisonDate(e.map):e.qphase!=null?e.map:custom[e.map]?'1142 年':e.map+' 年')+'</strong><br><small>参考图差异含制图误差</small>'
 $('#difference').innerHTML=open?mask('past',a)+mask('present',b)+'<g fill="#bd4424" mask="url(#present)">'+outlines(a)+'</g><g fill="#118777" mask="url(#past)">'+outlines(b)+'</g><g fill="none" stroke="#8a301b" stroke-dasharray="5 3" stroke-width="1.7">'+outlines(extract(before,oldName,1))+'</g><g class="trace" fill="none" stroke="#075b51" stroke-width="2.1">'+outlines(extract(e.map,newName,1))+'</g>':''
 if(open&&auto)comparisonTimer=setTimeout(()=>toggle(),3400)
 }
 btn.onclick=()=>{stop();toggle()}
 if(!syPairs[e.map]&&String(lastMap)===String(before)&&lastMap!==e.map&&lastMap&&e.map!=='1911'&&!matchMedia('(prefers-reduced-motion: reduce)').matches)toggle(true)
 }
 lastMap=e.map
}
// The initial view and the two Qing comparison outlines ship in the core.
const webAtlas=(()=>{
 const loading=new Map(),notice=document.createElement('button')
 notice.className='loadingAtlas'
 notice.hidden=true
 document.body.append(notice)
 let ticket=0,delay,preload
 function load(url){
  if(!loading.has(url)){
   loading.set(url,new Promise((resolve,reject)=>{
    const script=document.createElement('script')
    script.src=url
    script.onload=resolve
    script.onerror=()=>{loading.delete(url);script.remove();reject(new Error(url))}
    document.head.append(script)
   }))
  }
  return loading.get(url)
 }
 function needs(e){
  return [...new Set([e.map,pairs[e.map]?.[0]].filter(key=>webChunks[key]&&!coastData[key]).map(key=>webChunks[key]))]
 }
 function showWeb(i,stay=false){
  const id=++ticket,e=events[i],files=needs(e)
  clearTimeout(delay);clearTimeout(preload);notice.hidden=true
  function draw(){
   if(id!==ticket)return
   clearTimeout(delay);notice.hidden=true
   drawEvent(i,stay)
   if(!navigator.connection?.saveData)preload=setTimeout(()=>{
    for(const j of [i-1,i+1]){
     const next=events[j]
     if(!next||next.era===e.era)continue
     needs(next).forEach(url=>load(url).catch(()=>{}))
     const k=eras.indexOf(next.era)
     for(const key of ['scene','edge','sky']){
      const src=webArt[k][key]
      if(src&&(key==='scene'||document.body.classList.contains('paint')))new Image().src=src
     }
    }
   },450)
  }
  if(!files.length)return draw()
  delay=setTimeout(()=>{notice.textContent='正在载入'+e.era+'地图…';notice.disabled=true;notice.hidden=false},160)
  return Promise.all(files.map(load)).then(draw,()=>{
   if(id!==ticket)return
   stop();clearTimeout(delay);notice.disabled=false;notice.hidden=false
   notice.textContent=e.era+'地图加载失败，点此重试'
   notice.onclick=()=>showWeb(i,stay)
  })
 }
 return showWeb
})()

function show(i,stay){return webAtlas(i,stay)}
style(!!location.hash||localStorage.getItem('shj.art.v2')!=='0');show(idx);new ResizeObserver(()=>{if(map.clientWidth&&map.clientHeight){drag=null;if(autoView&&$('#follow').checked)home(true);else render()}}).observe(map)
