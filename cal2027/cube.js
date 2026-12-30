'use strict'
const $ = id => document.getElementById(id)
const canvas = document.createElement('canvas')
const preview = document.querySelector('canvas')
const sheetFooter = '12-month dodecahedron · 3 themes · Gumroad $0.99  >'
const productUrl = 'https://weiming74.gumroad.com/l/2027-3d-desk-calendar'
const pt = 72 / 25.4
const num = x => +x.toFixed(5)
const rgb = hex => hex.slice(1).match(/../g).map(c => num(parseInt(c,16)/255)).join(' ')
const fontBytes = Uint8Array.from(atob(cube.font), c => c.charCodeAt(0))

// All artwork uses millimeters, including line widths and type sizes.
function render() {
  const [w,h] = $('paper').selectedIndex ? [215.9,279.4] : [210,297]
  const [accent,ink,bg] = [
    ['#a34229','#293f40','#fff6e9'],
    ['#244679','#112744','#edf4ff'],
    ['#191919','#191919','#ffffff']
  ][$('theme').selectedIndex]
  const lineArt = $('theme').selectedIndex === 2
  const mon = !$('week').selectedIndex
  const name = $('name').value.replace(/[^ -~·]/g,'').trim() || $('name').defaultValue
  const x0 = w/2, y0 = h/2-31
  canvas.width = Math.round(w*300/25.4)
  canvas.height = Math.round(h*300/25.4)
  const ctx = canvas.getContext('2d')
  ctx.scale(canvas.width/w,canvas.height/h)
  ctx.fillStyle = 'white'
  ctx.fillRect(0,0,w,h)
  ctx.fontKerning = 'none'
  $('sheet').textContent = '@page{size:'+w+'mm '+h+'mm;margin:0}'
  $('size').textContent = $('paper').value+'  /  '+canvas.width+' × '+canvas.height+' px'
  const ops = [num(pt)+' 0 0 -'+num(pt)+' 0 '+num(h*pt)+' cm']
  function box(x,y,a,b,c) {
    ctx.fillStyle=c
    ctx.fillRect(x,y,a,b)
    ops.push(rgb(c)+' rg',x,y,a,b,'re f')
  }
  function line(x,y,u,v,dash=false,c=ink,t=.23) {
    ctx.strokeStyle=c
    ctx.lineWidth=t
    ctx.setLineDash(dash?[1.5,1]:[])
    ctx.beginPath()
    ctx.moveTo(x,y)
    ctx.lineTo(u,v)
    ctx.stroke()
    ops.push(rgb(c)+' RG',t,'w',dash?'[1.5 1]':'[]','0 d',x,y,'m',u,v,'l S')
  }
  function label(text,x,y,size,c=ink,max=180) {
    const str=String(text)
    const units=Array.from(str).reduce((a,b)=>a+cube.widths[b.charCodeAt(0)],0)/1000
    const s=num(Math.min(size,max/units))
    const left=num(x-units*s/2), base=num(y+s*.35)
    ctx.fillStyle=c
    ctx.font=s*10+'px Lato'
    ctx.save()
    ctx.scale(.1,.1)
    ctx.fillText(str,left*10,base*10)
    ctx.restore()
    const hex=Array.from(str,ch=>ch.charCodeAt(0).toString(16).padStart(2,'0')).join('')
    ops.push(rgb(c)+' rg BT /F',s,'Tf 1 0 0 -1',left,base,'Tm <'+hex+'> Tj ET')
  }
  label('F O L D F L E E T     /     Q1 2027     ·     Digital Preview',x0,13,4,accent)
  label('Print at 100%   ·   Cut solid lines   ·   Fold dashes   ·   Glue matching numbers inside',x0,20,3.2)
  cube.centers.forEach(([dx,dy],i)=>{
    const x=x0+dx, y=y0+dy
    const dark=i===3 && !lineArt
    box(x-26,y-26,52,52,dark?accent:bg)
    if(i<3) {
      label(['January','February','March'][i]+'   2027',x,y-19,4.7,accent)
      const col=j=>x+(j-3)*6.35
      Array.from(mon?'MTWTFSS':'SMTWTFS').forEach((d,j)=>label(d,col(j),y-11.5,2.9))
      line(x-22,y-8,x+22,y-8,false,accent)
      cube.weeks[+mon][i].forEach((row,r)=>row.forEach((d,j)=>{
        if(d) label(d,col(j),y-4+r*4.9,3.4,(j+Number(mon))%7===0?accent:ink)
      }))
    } else if(i===3) {
      const fg=dark?'#ffffff':ink
      label(name,x,y-15,4,fg,44)
      label('2027',x,y,14,fg)
      label('JAN   /   FEB   /   MAR',x,y+15,3.2,fg)
    } else {
      label(i===4?'Top 3 goals':'Notes',x,y-17,5,accent)
      for(let j=0;j<3;j++) {
        if(i===4) label(j+1,x-19,y-6+j*10,3)
        line(x-(i===4?15:20),y-4+j*10,x+20,y-4+j*10,false,accent)
      }
    }
  })
  for(const [[a,b],[c,d],fold] of cube.lines) {
    line(x0+a,y0+b,x0+c,y0+d,false,'#ffffff',.55)
    line(x0+a,y0+b,x0+c,y0+d,fold,'#181818')
  }
  for(const [[x,y],n] of cube.pairs) {
    box(x0+x-1.4,y0+y-1.4,2.8,2.8,'#ffffff')
    label(n,x0+x,y0+y,2.1,'#171717')
  }
  for(const length of [30,50]) {
    const x=x0+(length===30?-37:30),y=h-28
    line(x-length/2,y,x+length/2,y)
    for(let j=0;j<=length;j+=5) line(x-length/2+j,y,x-length/2+j,y-(j%10?1.5:3))
    label(length+' mm',x,y+4,3)
  }
  label(sheetFooter,x0,h-15,3.4,accent)
  label('Personal use only   ·   No resale or redistribution',x0,h-10,2.5)
  $('status').textContent=name===$('name').value.trim() || !$('name').value.trim()
    ? 'Ready  ·  One page  ·  Vector PDF or 300 DPI PNG'
    : 'Use English letters, numbers and punctuation. Unsupported characters omitted.'
  // Downsample explicitly so thin cut lines survive the small screen preview.
  preview.width = Math.round(preview.clientWidth * devicePixelRatio) || 450
  preview.height = Math.round(preview.width*h/w)
  const screen = preview.getContext('2d')
  screen.imageSmoothingQuality = 'high'
  screen.drawImage(canvas,0,0,preview.width,preview.height)
  return {w,h,content:ops.join(' ')}
}

// A single vector page with an embedded unmodified Lato font and a URI annotation.
function pdfBlob({w,h,content}) {
  const parts=[], offsets=[0]
  let bytes=0
  function add(part) {
    parts.push(part)
    bytes+=typeof part==='string'?part.length:part.byteLength
  }
  function obj(body,stream) {
    offsets.push(bytes)
    add((offsets.length-1)+' 0 obj\n<< '+body)
    if(stream) {
      add(' /Length '+stream.length+' >>\nstream\n')
      add(stream)
      add('\nendstream')
    } else add(' >>')
    add('\nendobj\n')
  }
  add('%PDF-1.4\n')
  obj('/Type /Catalog /Pages 2 0 R')
  obj('/Type /Pages /Count 1 /Kids [3 0 R]')
  obj('/Type /Page /Parent 2 0 R /MediaBox [0 0 '+w*pt+' '+h*pt+'] /Resources << /Font << /F 4 0 R >> >> /Contents 7 0 R /Annots [8 0 R]')
  obj('/Type /Font /Subtype /TrueType /BaseFont /Lato-Bold /Encoding /WinAnsiEncoding /FirstChar 32 /LastChar 255 /Widths ['+cube.widths.slice(32).join(' ')+'] /FontDescriptor 5 0 R')
  obj('/Type /FontDescriptor /FontName /Lato-Bold /Flags 32 /FontBBox [-600 -300 1600 1200] /ItalicAngle 0 /Ascent 987 /Descent -213 /CapHeight 723 /StemV 120 /FontFile2 6 0 R')
  obj('/Length1 '+fontBytes.length,fontBytes)
  obj('',content)
  obj('/Type /Annot /Subtype /Link /Rect [40 34 '+(w*pt-40)+' 51] /Border [0 0 0] /A << /S /URI /URI ('+productUrl.replaceAll('(','%28').replaceAll(')','%29')+') >>')
  const start=bytes
  add('xref\n0 '+offsets.length+'\n0000000000 65535 f \n')
  offsets.slice(1).forEach(n=>add(String(n).padStart(10,'0')+' 00000 n \n'))
  add('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF')
  return new Blob(parts,{type:'application/pdf'})
}

// Canvas encoders often default to 96 dpi. Replace pHYs before the IDAT chunks.
async function pngBlob() {
  const raw=await new Promise(resolve=>canvas.toBlob(resolve))
  const data=new Uint8Array(await raw.arrayBuffer())
  const view=new DataView(data.buffer)
  const chunk=new Uint8Array(21)
  const counts=new DataView(chunk.buffer)
  counts.setUint32(0,9)
  counts.setUint32(4,0x70485973)
  counts.setUint32(8,11811)
  counts.setUint32(12,11811)
  chunk[16]=1
  let crc=-1
  for(const byte of chunk.slice(4,17)) {
    crc^=byte
    for(let i=0;i<8;i++) crc=(crc>>>1)^((crc&1)?0xedb88320:0)
  }
  counts.setUint32(17,~crc)
  const parts=[data.slice(0,33),chunk]
  for(let i=33;i<data.length;) {
    const end=i+12+view.getUint32(i)
    if(view.getUint32(i+4)!==0x70485973) parts.push(data.slice(i,end))
    i=end
  }
  return new Blob(parts,{type:'image/png'})
}

async function init() {
  document.fonts.add(await new FontFace('Lato',fontBytes).load())
  render()
  document.querySelector('main').oninput=render
  window.addEventListener('resize',render)
  let lastDownload
  $('close').onclick=()=>{
    $('next').hidden=true
    lastDownload.focus({preventScroll:true})
  }
  for(const ext of ['pdf','png']) {
    $(ext).disabled=false
    $(ext).onclick=async()=>{
      const a=document.createElement('a')
      const paper=$('paper').value
      a.download='FoldFleet-Q1-2027-'+paper.replace(' ','-')+'.'+ext
      const blob=ext==='pdf'?pdfBlob(render()):await pngBlob()
      a.href=URL.createObjectURL(blob)
      a.click()
      lastDownload=$(ext)
      $('next').hidden=false
      $('ready').textContent=`Free Q1 2027 cube ready · ${paper} ${ext.toUpperCase()}`
      $('next').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
      setTimeout(()=>URL.revokeObjectURL(a.href),60000)
    }
  }
}
init().catch(()=>{$('status').textContent='Could not load the sheet. Keep all files together and reopen index.html.'})
