/* URBANLOCK product illustrations. Geometry is intended for comparison and consultation. */
const URBAN_CALC_VISUALS = (() => {
  const {colors}=URBAN_CALCULATOR;
  const surface='#141c20';
  const accent='#daef9f';
  const aluminium='#a8b6b5';

  function stroke(ctx,points,color=aluminium,width=3) {
    ctx.strokeStyle=color;
    ctx.lineWidth=width;
    ctx.lineJoin='round';
    ctx.lineCap='round';
    ctx.beginPath();
    points.forEach(([x,y],index)=>index?ctx.lineTo(x,y):ctx.moveTo(x,y));
    ctx.stroke();
  }

  function round(ctx,x,y,w,h,r,fill) {
    ctx.fillStyle=fill;
    ctx.beginPath();
    ctx.roundRect(x,y,w,h,r);
    ctx.fill();
  }

  function background(c,w,h) {
    const tone=c.createLinearGradient(0,0,w,h);
    tone.addColorStop(0,'#263437');
    tone.addColorStop(.7,surface);
    tone.addColorStop(1,'#101719');
    c.fillStyle=tone;
    c.fillRect(0,0,w,h);
    c.lineWidth=1;
    c.strokeStyle='#bdd0d00e';
    c.beginPath();
    for (let x=0;x<w;x+=28) {c.moveTo(x,0);c.lineTo(x,h);}
    for (let y=0;y<h;y+=28) {c.moveTo(0,y);c.lineTo(w,y);}
    c.stroke();
  }

  function sideView(c,w,h,shape,mount,control,highlight='') {
    const key=String(mount);
    const floor=h*.78;
    const high=/high|vert/.test(key);
    const vertical=/vert/.test(key);
    const low=/low/.test(key);
    const rolling=shape==='rolling';
    const entry=shape==='sliding'||shape==='swing';
    const start=w*.29, rear=w*.81, top=h*(high ? .16 : low ? .39 : .31);
    const frame='#58666a';
    const selected=highlight?accent:'#bad0c9';
    stroke(c,[[w*.14,floor],[w*.88,floor]],frame,h*.014);
    stroke(c,[[start,floor],[start,top-h*.06],[rear,top-h*.06]],frame,h*.025);
    if (rolling) {
      const pos=key==='ins'?start+h*.055:key==='hidden'?start+h*.08:start-h*.025;
      round(c,pos-h*.07,top-h*.03,h*.14,h*.14,h*.023,'#816e46');
      const axis=top+h*.04;
      c.beginPath();c.arc(pos,axis,h*.035,0,Math.PI*2);
      c.fillStyle=selected;c.fill();
      stroke(c,[[pos,axis+h*.06],[pos,floor-h*.02]],aluminium,h*.038);
    } else if (entry) {
      if (shape==='sliding') {
        stroke(c,[[start,floor-h*.06],[rear,floor-h*.06]],selected,h*.019);
        for (let i=0;i<2;i++) round(c,start+i*w*.35,floor-h*.07,h*.06,h*.075,h*.018,'#849197');
        stroke(c,[[start,top+h*.025],[start,floor-h*.09]],selected,h*.032);
      } else {
        stroke(c,[[start,floor-h*.015],[start+w*.4,top+h*.07]],selected,h*.03);
        c.beginPath();c.arc(start,floor-h*.025,w*.31,Math.PI*1.64,Math.PI*2);
        c.strokeStyle='#7b9369';c.lineWidth=h*.018;c.stroke();
      }
    } else {
      const run=low?h*.072:h*.11;
      c.beginPath();
      c.moveTo(start+h*.05,floor-h*.02);
      c.lineTo(start+h*.05,vertical?top-h*.033:top+run);
      if (!vertical) c.quadraticCurveTo(start+h*.05,top,rear,top);
      c.strokeStyle=selected;c.lineWidth=h*.025;c.stroke();
      if (!vertical) stroke(c,[[rear-h*.12,top],[rear-h*.12,top-h*.05]],frame,h*.019);
      if (key.includes('stnd_stnd')) {
        stroke(c,[[start+h*.095,floor-h*.035],[start+h*.095,top+run]],accent,h*.021);
      } else {
        c.fillStyle=accent;c.beginPath();c.arc(start+h*.055,top,h*.027,0,Math.PI*2);c.fill();
      }
    }
    if (control && control!=='manual' && !rolling) {
      const pos=vertical?start+h*.11:rear-h*.12;
      round(c,pos,top-h*.035,h*.13,h*.07,h*.018,accent);
      round(c,pos+h*.025,top-h*.012,h*.038,h*.021,h*.009,'#4b6634');
    }
  }

  function material(c,x,y,w,h,color,state,shape) {
    c.fillStyle=color;
    c.fillRect(x,y,w,h);
    const shine=c.createLinearGradient(x,y,x+w,y+h);
    shine.addColorStop(0,'#ffffff45');
    shine.addColorStop(.46,'#ffffff02');
    shine.addColorStop(1,'#0000003e');
    c.fillStyle=shine;c.fillRect(x,y,w,h);
    const vertical=state.direction==='vertical'&&['sliding','swing'].includes(shape);
    const stipple=state.panel==='micro'||state.panel==='micro_alu'||shape==='rolling'||state.infill==='roll';
    const panelStep=stipple?10:state.panel?.startsWith('s')?21:state.panel?.startsWith('m')?28:49;
    let grain=Boolean(state.panel&&!state.panel.includes('smooth'))||/gouk|douk|oak/.test(state.color);
    if (shape==='rolling') grain=false;
    if (grain) {
      c.lineWidth=.7;
      for (let i=0;i<h;i+=4) {
        c.strokeStyle=i%3?'#0709091f':'#ffffff29';
        c.beginPath();c.moveTo(x,y+i);c.bezierCurveTo(x+w*.33,y+i+4,x+w*.65,y+i-3,x+w,y+i+1);c.stroke();
      }
    }
    for (let k=panelStep;k<(vertical?w:h);k+=panelStep) {
      const a=vertical?[[x+k,y],[x+k,y+h]]:[[x,y+k],[x+w,y+k]];
      stroke(c,a,'#0b0c0e76',1.4);
      stroke(c,a.map(([px,py])=>[px+(vertical?1:0),py+(vertical?0:1)]),'#ffffff39',.9);
    }
    if (state.panel==='fill') {
      c.strokeStyle='#20252580';
      c.lineWidth=2;
      for (let px=x+15;px<x+w-44;px+=90) for(let py=y+8;py<y+h-38;py+=49) c.strokeRect(px,py,69,32);
    }
  }

  function front(c,w,h,config) {
    const {shape,state,side,highlight}=config;
    const inside=side==='inside';
    const ratio=Math.min(3.6,Math.max(.56,(Number(state.width)||2700)/(Number(state.height)||2400)));
    const gateW=Math.min(w*.63,h*.59*ratio);
    const gateH=gateW/ratio;
    const x=(w-gateW)/2,y=h*.425-gateH/2;
    const tint=colors[inside?state.inside || state.color:state.color]?.[1]||'#adb4ae';
    const rolling=shape==='rolling';
    const sectional=shape==='sectional'||shape==='panoramic';
    const glass=shape==='panoramic'||Boolean(state.panoramic_window);
    c.save();
    c.shadowColor='#0009';c.shadowBlur=24;c.shadowOffsetY=15;
    round(c,x-27,y-22,gateW+54,gateH+45,8,'#3b494a');
    c.restore();
    const frame=c.createLinearGradient(x-11,y,x+gateW+11,y+gateH);
    frame.addColorStop(0,'#c5d2cd');
    frame.addColorStop(.48,'#798987');
    frame.addColorStop(1,'#b0b9b3');
    round(c,x-10,y-10,gateW+20,gateH+20,2,frame);
    c.save();
    c.beginPath();c.rect(x,y,gateW,gateH);c.clip();
    if(state.infill==='no_fill'){
      c.fillStyle='#233032';c.fillRect(x,y,gateW,gateH);
      c.strokeStyle=tint;c.lineWidth=9;c.strokeRect(x+5,y+5,gateW-10,gateH-10);
      stroke(c,[[x,y+gateH],[x+gateW,y]],tint,8);
    } else material(c,x,y,gateW,gateH,tint,state,shape);
    if(glass){
      const glassHeight=shape==='panoramic'?(state.panel==='no_panel'?gateH:gateH*.73):gateH*.21;
      const top=y+(shape==='panoramic'?0:gateH*.16);
      const shine=c.createLinearGradient(x,top,x+gateW,top+glassHeight);
      shine.addColorStop(0,'#88a6aa');shine.addColorStop(.5,'#3c606d');shine.addColorStop(1,'#263a40');
      c.fillStyle=shine;c.fillRect(x+5,top+4,gateW-10,glassHeight-8);
      for(let col=1;col<=2;col++){
        const movement=x+gateW*col/3;
        stroke(c,[[movement,top+3],[movement,top+glassHeight-4]],tint,5);
      }
      for(let line=top+42;line<top+glassHeight-9;line+=43) stroke(c,[[x+5,line],[x+gateW-5,line]],tint,4);
      c.fillStyle='#d1e7eb24';
      c.beginPath();c.moveTo(x+15,top+7);c.lineTo(x+gateW*.6,top+7);c.lineTo(x+gateW*.42,top+glassHeight-7);c.lineTo(x+10,top+glassHeight-7);c.fill();
    }
    if(shape==='swing') stroke(c,[[x+gateW/2,y],[x+gateW/2,y+gateH]],'#141b1c',5);
    if(state.wicket){
      c.strokeStyle='#1f2929';c.lineWidth=4;c.strokeRect(x+gateW*.58,y+gateH*.12,gateW*.25,gateH*.88);
      round(c,x+gateW*.77,y+gateH*.56,17,6,2,frame);
    }
    if(state.window){
      const count=Math.min(4,Number(state.windowQty||1));
      for(let i=1;i<=count;i++){
        const pos=x+i*gateW/(count+1);
        round(c,pos-18,y+gateH*.27,36,22,3,'#28333a');
        round(c,pos-15,y+gateH*.27+3,30,16,2,'#839fa8');
      }
    }
    if(state.grates){
      const center=x+gateW*.2;
      round(c,center,y+gateH*.73,36,18,2,'#24292a');
      for (let i=0;i<4;i++) stroke(c,[[center+3,y+gateH*.73+4+i*3],[center+33,y+gateH*.73+4+i*3]],'#7f8580',1);
    }
    if(state.handle) round(c,x+gateW*.42,y+gateH*.76,36,6,2,'#323838');
    c.restore();
    if(rolling) {
      const box=colors[state.boxColor]?.[1]||'#b4bbb3';
      round(c,x-10,y-29,gateW+20,37,state.box==='45'?4:16,box);
      stroke(c,[[x,y-7],[x+gateW,y-7]],'#42464780',2);
    }
    if(inside&&sectional) {
      for(const rail of [x-9,x+gateW+9]) {
        round(c,rail-3,y-12,6,gateH+22,3,'#8fa4a5');
        for(let i=22;i<gateH;i+=67) round(c,rail-1.5,y+i,3,3,1,'#343f42');
      }
      if (state.mount!=='stnd_stnd') stroke(c,[[x+8,y-18],[x+gateW-8,y-18]],'#b1c0bd',7);
      if (state.control&&state.control!=='manual') {
        round(c,x+gateW/2-23,y-23,46,18,4,'#232f35');
        round(c,x+gateW/2-8,y-19,16,5,2,accent);
      }
    }
    if(highlight) {
      const marks={panel:[x+gateW*.28,y+gateH*.42],mount:[x+gateW+8,y+gateH*.23],
        control:[x+gateW*.5,y-14],box:[x+gateW*.47,y-17],wicket:[x+gateW*.75,y+gateH*.63],
        glazing:[x+gateW*.62,y+gateH*.24]};
      const p=marks[highlight];
      if(p) {
        c.beginPath();c.arc(...p,12,0,Math.PI*2);c.fillStyle='#1d2a27';c.fill();
        c.beginPath();c.arc(...p,7,0,Math.PI*2);c.fillStyle=accent;c.fill();
      }
    }
    const floor=y+gateH+36;
    const left=x-39;
    stroke(c,[[x,floor],[x+gateW,floor]],accent,1.3);
    stroke(c,[[left,y],[left,y+gateH]],accent,1.3);
    for(const px of [x,x+gateW]) stroke(c,[[px,floor-6],[px,floor+6]],accent,1.3);
    for(const py of [y,y+gateH]) stroke(c,[[left-6,py],[left+6,py]],accent,1.3);
    c.font='600 20px system-ui';c.textAlign='center';c.fillStyle=accent;
    c.fillText((state.width||'—')+' мм',x+gateW/2,floor+24);
    c.save();c.translate(left-13,y+gateH/2);c.rotate(-Math.PI/2);c.fillText((state.height||'—')+' мм',0,0);c.restore();
  }

  function draw(canvas,config) {
    const context=canvas.getContext('2d');
    const {width,height}=canvas;
    background(context,width,height);
    if(config.side==='mount') sideView(context,width,height,config.shape,config.state.mount,config.state.control,config.highlight);
    else front(context,width,height,config);
  }

  function tile(key,value,shape,state) {
    const canvas=document.createElement('canvas');
    canvas.className='uc-component';
    canvas.width=288;
    canvas.height=112;
    canvas.setAttribute('aria-hidden','true');
    const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
    background(c,w,h);
    if(key==='mount') sideView(c,w,h,shape,value,state.control);
    if(key==='panel' || key==='infill') {
      const glass=String(value).includes('alu')||value==='no_panel';
      if (value==='no_fill') {
        stroke(c,[[65,93],[222,19]],'#a7b4b0',4);
      } else {
        material(c,63,16,161,80,glass?'#73939a':'#a7b4b0',{...state,[key]:value},shape);
        if (glass) stroke(c,[[143,18],[143,86]],'#c3d0cf',3);
      }
      c.strokeStyle='#dde6dd';c.lineWidth=3;c.strokeRect(63,16,161,80);
    }
    if(key==='control') {
      if(value==='manual') {
        round(c,104,27,79,57,13,'#7d8f90');
        round(c,122,46,43,14,5,accent);
      } else if (shape==='rolling') {
        round(c,78,43,124,27,12,'#a3aca6');
        round(c,99,40,65,32,7,'#415159');
        round(c,175,42,11,29,4,accent);
      } else {
        stroke(c,[[101,80],[214,31]],'#98a7a5',10);
        round(c,75,54,79,32,10,'#232e32');
        round(c,93,63,27,7,3,accent);
      }
    }
    if(key==='box') round(c,78,27,130,58,value==='45'?3:value==='round'?30:19,'#a9b2ac');
    if(key==='remote') {
      round(c,113,15,58,80,12,'#3b484b');
      round(c,123,31,38,14,5,accent);round(c,123,52,38,14,5,'#a8b5ad');
    }
    if(key==='wicket') {
      stroke(c,[[102,91],[102,21],[179,21],[179,91]],aluminium,4);
      round(c,112,29,58,64,4,'#677875');round(c,151,55,13,5,2,accent);
    }
    if(key==='panoramic_window'||key==='window'){
      round(c,82,29,124,52,4,'#779ca5');
      stroke(c,[[142,29],[142,81]],'#cadbd6',4);
    }
    return canvas;
  }

  return {draw,tile};
})();
