const chapterTheme=(()=>{
 const $=selector=>document.querySelector(selector)
 const preset='丙甲乙定定丙丙甲甲丙甲甲'
 let param=''
 try{param=decodeURIComponent(location.hash.slice(1))}catch{}
 const picks=/^[甲乙丙]{3}定定[甲乙丙]{7}$/.test(param)?param:preset
 let current=-1
 const box=document.createElement('section')
 box.id='marginArt'
 box.setAttribute('aria-hidden','true')
 box.innerHTML='<div class="mountains"></div><div class="vignette"></div><span></span>'
 $('main').prepend(box)
 const caption=document.createElement('span')
 caption.id='editionLabel'
 $('.brand').append(caption)
 return k=>{
  if(current===k)return
  current=k
  const m='甲乙丙'.indexOf(picks[k]),row=k>4?k-2:k
  const [name,face,,hue,tone,sea,id]=chapterEditions[k]?.[m]||['梅枝关楼','楷体','','淡墨','833522','a7c4bd',9]
  const ornament='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="18"><path d="'+motifs[id]+'" fill="none" stroke="#'+tone+'" stroke-width="1.3"/></svg>'
  const css=document.body.style
  css.setProperty('--orn','url("data:image/svg+xml,'+encodeURIComponent(ornament)+'")')
  css.setProperty('--tone','#'+tone)
  css.setProperty('--water','#'+sea)
  css.setProperty('--brush','"'+fonts[face]+'","Kaiti SC",serif')
  css.setProperty('--mount',k%4*100/3+'% '+Math.floor(k/4)*50+'%')
  css.setProperty('--front',m<0?'0% 65%':row%5*25+'% '+Math.floor(row/5)*100+'%')
  const art=webArt[k]
  art.edge=art.edges[Math.max(0,m)]
  for(const prop of ['sky','scene','edge'])css.setProperty('--web-'+prop,'url("'+art[prop]+'")')
  box.dataset.image=m+1
  caption.textContent=eras[k]+' · '+name
  $('#marginArt span').textContent=eras[k]
  $('#art').title=name+' · '+face+' · '+hue
 }
})()
