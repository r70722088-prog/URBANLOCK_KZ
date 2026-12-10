/* Live, dimension-scaled equipment illustrations for the URBANLOCK configurator. */
const URBAN_CALC_VISUALS = (() => {
  const {colors,groups,gateOptions}=URBAN_CALCULATOR;
  const rates=URBAN_RATES;
  const aluminium='#b9c4bf';
  const accent='#b9dfaa';
  const logicalSize=new WeakMap();
  const lastFrame=new WeakMap();
  const activeFrames=new WeakMap();
  const familyScale={sectional:.112,industrial:.055,panoramic:.082,sliding:.11,swing:.11,rolling:.11,fire:.066,fast:.11};

  function prepare(canvas) {
    if(!canvas.dataset.logicalWidth)canvas.dataset.logicalWidth=canvas.getAttribute('width')||'840';
    if(!canvas.dataset.logicalHeight)canvas.dataset.logicalHeight=canvas.getAttribute('height')||'540';
    const w=Number(canvas.dataset.logicalWidth)||840;
    const h=Number(canvas.dataset.logicalHeight)||540;
    const dpr=Math.max(1,Math.min(3,window.devicePixelRatio||1));
    const pixelWidth=Math.round(w*dpr),pixelHeight=Math.round(h*dpr);
    if(canvas.width!==pixelWidth||canvas.height!==pixelHeight){canvas.width=pixelWidth;canvas.height=pixelHeight;}
    const ctx=canvas.getContext('2d');
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.imageSmoothingEnabled=true;
    ctx.imageSmoothingQuality='high';
    logicalSize.set(canvas,{w,h,dpr});
    return {ctx,w,h,dpr};
  }

  function stroke(ctx,points,color=aluminium,width=2) {
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineJoin='round';ctx.lineCap='round';ctx.beginPath();
    points.forEach(([x,y],index)=>index?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
  }
  function round(ctx,x,y,w,h,r,fill) {
    if(w<=0||h<=0)return;
    ctx.fillStyle=fill;ctx.beginPath();ctx.roundRect(x,y,w,h,Math.max(0,Math.min(r,w/2,h/2)));ctx.fill();
  }
  function gradient(ctx,x1,y1,x2,y2,stops) {
    const result=ctx.createLinearGradient(x1,y1,x2,y2);
    stops.forEach(([at,color])=>result.addColorStop(at,color));return result;
  }
  function colorFor(state,key='color') {
    const raw=String(state[key+'Code']||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
    if(raw){const match=Object.keys(colors).find(code=>code.toUpperCase().replace(/[^A-Z0-9]/g,'')===raw);if(match)return colors[match][1];}
    return colors[state[key]]?.[1]||'#b9c1bc';
  }
  function scene(ctx,w,h) {
    const wall=gradient(ctx,0,0,w,h,[[0,'#47544d'],[.32,'#303c36'],[.74,'#25312c'],[1,'#1c2723']]);
    ctx.fillStyle=wall;ctx.fillRect(0,0,w,h);
    const glow=ctx.createRadialGradient(w*.48,h*.47,5,w*.48,h*.47,w*.56);
    glow.addColorStop(0,'#f4d7a41b');glow.addColorStop(.55,'#a8ccb00a');glow.addColorStop(1,'#10181500');
    ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
    for(let x=20;x<w;x+=104){ctx.fillStyle='#d5e2d40a';ctx.fillRect(x,0,1,h*.79);}
    const floorY=h*.81;
    ctx.fillStyle=gradient(ctx,0,floorY,0,h,[[0,'#46514a'],[.13,'#303a34'],[1,'#222c27']]);
    ctx.fillRect(0,floorY,w,h-floorY);
    stroke(ctx,[[0,floorY],[w,floorY]],'#dbe1d334',1.2);
    for(let i=-4;i<=4;i++)stroke(ctx,[[w*.5+i*8,floorY+2],[w*.5+i*76,h]],'#dbe1d20a',1);
    for(let y=floorY+50;y<h;y+=55)stroke(ctx,[[0,y],[w,y]],'#e0e6dd08',1);
    return floorY;
  }

  function dimLine(ctx,x1,y1,x2,y2,label,vertical=false,active=false) {
    const col=active?'#e0f8be':'#d3e6d29a';stroke(ctx,[[x1,y1],[x2,y2]],col,active?2.4:1.2);
    const a=vertical?Math.sign(y2-y1):Math.sign(x2-x1),b=vertical?Math.sign(x2-x1):Math.sign(y2-y1);
    if(vertical){
      stroke(ctx,[[x1-4,y1+7*a],[x1,y1],[x1+4,y1+7*a]],col,1.2);
      stroke(ctx,[[x2-4,y2-7*a],[x2,y2],[x2+4,y2-7*a]],col,1.2);
    }else{
      stroke(ctx,[[x1+7*a,y1-4],[x1,y1],[x1+7*a,y1+4]],col,1.2);
      stroke(ctx,[[x2-7*a,y2-4],[x2,y2],[x2-7*a,y2+4]],col,1.2);
    }
    ctx.font='600 18px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.lineWidth=5;ctx.strokeStyle='#1c2723';ctx.strokeText(label,vertical?x1-22:(x1+x2)/2,vertical?(y1+y2)/2-2:y1+20);
    ctx.fillStyle='#e5eee3';ctx.fillText(label,vertical?x1-22:(x1+x2)/2,vertical?(y1+y2)/2-2:y1+20);
  }

  function optionEntries(family,state) {
    const keys=groups[family]?.options||[];
    return keys.filter(key=>state[key]).map(key=>({key,value:String(state[key]),meta:rates.gateOptions?.[state[key]]||rates.entryOptions?.[state[key]]||null}));
  }
  function paintMaterial(ctx,x,y,w,h,fill,state,shape,scale=.12) {
    ctx.fillStyle=fill;ctx.fillRect(x,y,w,h);
    ctx.fillStyle=gradient(ctx,x,y,x+w,y+h,[[0,'#ffffff4a'],[.34,'#ffffff05'],[.78,'#0000000c'],[1,'#00000045']]);ctx.fillRect(x,y,w,h);
    const vertical=state.direction==='vertical'&&['sliding','swing'].includes(shape);
    const panel=String(state.panel||'');
    const count=Math.max(1,Math.min(14,Math.round((Number(state.height)||2400)/500)));
    const isMicro=panel==='micro'||panel==='micro_alu'||shape==='rolling'||state.infill==='roll';
    const isSmooth=panel.includes('smooth');
    const wood=/gouk|douk|oak|nut|spruce/i.test(String(state.color));
    if(wood&&shape!=='rolling'){
      for(let i=3;i<h;i+=5){ctx.strokeStyle=i%4?'#21170f22':'#ffe0b733';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(x,y+i);ctx.bezierCurveTo(x+w*.28,y+i-3,x+w*.7,y+i+3,x+w,y+i-1);ctx.stroke();}
    }
    const ribs=isMicro?Math.max(5,Math.round(h/8)):count;
    for(let i=1;i<ribs;i++){
      const offset=(vertical?w:h)*i/ribs;
      const p=vertical?[[x+offset,y],[x+offset,y+h]]:[[x,y+offset],[x+w,y+offset]];
      stroke(ctx,p,'#10161475',isMicro?1:1.7);
      stroke(ctx,p.map(([px,py])=>[px+(vertical?1:0),py+(vertical?0:-1)]),'#ffffff48',isMicro?.8:1.15);
      if(!isMicro&&!isSmooth)stroke(ctx,p.map(([px,py])=>[px,py+2]),'#00000023',.7);
    }
    if(['sliding','swing'].includes(shape)){
      const infill=state.infill;
      if(infill==='alu'||infill==='combi'){
        const orientation=state.direction==='vertical';
        const start=orientation?x:y,end=orientation?x+w:y+h,step=Math.max(9,scale*145);
        for(let pos=start+step/2;pos<end;pos+=step){
          const lines=orientation?[[pos,y+3],[pos,y+h-3]]:[[x+3,pos],[x+w-3,pos]];
          stroke(ctx,lines,'#0b1410',Math.max(2,scale*34));
          stroke(ctx,lines.map(([px,py])=>[px+(orientation?2:0),py+(orientation?0:-2)]),'#ffffff4b',Math.max(1,scale*12));
        }
      }else if(infill==='blinds'){
        for(let py=y+9;py<y+h-6;py+=Math.max(13,scale*155)){
          stroke(ctx,[[x+4,py+5],[x+w-4,py-5]],'#141d19',Math.max(3,scale*62));
          stroke(ctx,[[x+4,py+3],[x+w-4,py-7]],'#ffffff45',Math.max(1,scale*14));
        }
      }
      if(infill==='combi'){
        stroke(ctx,[[x,y+h*.5],[x+w,y+h*.5]],'#e4ece34d',Math.max(3,scale*35));
        ctx.save();ctx.beginPath();ctx.rect(x,y+h*.5,w,h*.5);ctx.clip();
        const step=Math.max(9,scale*145);
        for(let px=x+step/2;px<x+w;px+=step){stroke(ctx,[[px,y+h*.5+3],[px,y+h-3]],'#101814',Math.max(2,scale*34));}
        ctx.restore();
      }
    }
    if(panel==='fill'){
      const rows=Math.max(2,count),cellW=w/Math.max(2,Math.floor(w/100));
      for(let row=0;row<rows;row++)for(let col=0;col<Math.floor(w/cellW);col++){
        const cx=x+col*cellW+cellW*.12,cy=y+row*h/rows+h/rows*.14;
        ctx.strokeStyle='#161d1a55';ctx.lineWidth=1.4;ctx.strokeRect(cx,cy,cellW*.76,h/rows*.66);
      }
    }
    if(state.scratch_resistant){ctx.fillStyle='#ffffff0a';ctx.fillRect(x+2,y+2,w-4,2);}
  }

  function optionMarker(ctx,key,x,y,state) {
    const dim=4;
    const mark=(label,color=accent)=>{
      ctx.beginPath();ctx.arc(x,y,9,0,Math.PI*2);ctx.fillStyle='#14211b';ctx.fill();
      ctx.beginPath();ctx.arc(x,y,5,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();
      ctx.font='700 9px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#07100a';ctx.fillText(label.slice(0,2).toUpperCase(),x,y+.5);
    };
    if(key==='wicket'||key==='emergency'||key==='lock'||key==='system_lock'||key==='painting_profiles'||key==='handle')mark('К');
    else if(key==='hangers')mark('П');
    else if(key==='window'||key==='panoramic_window'||key==='glazing_1'||key==='glazing_3'||key==='tintedGlazing')mark('О','#a9d8e3');
    else if(key==='grates')mark('В','#d8c899');
    else if(key==='reduce'||key==='lifting'||key==='unlock')mark('М','#e4c77f');
    else if(key==='wet_rooms'||key==='scratch_resistant'||key==='circuit')mark('З','#b0d2a6');
    else if(key==='decorative')mark('Д','#dec7a4');
    else mark('✓');
    if(state.highlight===key){ctx.beginPath();ctx.arc(x,y,dim+11,0,Math.PI*2);ctx.strokeStyle=accent;ctx.lineWidth=2;ctx.stroke();}
  }

  function front(ctx,w,h,config) {
    const {shape,state,side,highlight,family,controlLabel=''}=config;
    const inside=side==='inside';
    const widthMm=Math.max(1,Number(state.width)||groups[family]?.size?.[0]||2700);
    const heightMm=Math.max(1,Number(state.height)||groups[family]?.size?.[1]||2400);
    const scale=familyScale[family]||.12;
    const leafExtra=family==='sectional'?{width:30,height:15}:{width:0,height:0};
    const leafWidthMm=widthMm+leafExtra.width,leafHeightMm=heightMm+leafExtra.height;
    const gateW=leafWidthMm*scale,gateH=leafHeightMm*scale;
    const floorY=h*.81;
    const x=(w-gateW)/2;
    const y=floorY-gateH;
    const baseTint=colorFor(state,inside?'inside':'color');
    const extras=optionEntries(family,state);
    const has=id=>extras.some(item=>item.key===id);
    const frameTint=has('painting_frame')||has('painting_profiles')?baseTint:'#9eaaa4';
    const frameDepth=Math.max(9,Math.min(17,scale*120));
    const profileMm=state.frame==='auto'?68:Number(state.frame)||68;
    const tintName=String(rates.gateOptions?.[state.tintedGlazing]?.name||'').toLowerCase();
    const glassColor=/gray|сер/.test(tintName)?'#62727a':/opal|бел/.test(tintName)?'#c3d0cd':'#769eaa';
    const panoramic=shape==='panoramic';
    const glassName=String(rates.gateOptions?.[state.panoramic_window]?.name||state.panoramic_window||'');
    const fullGlass=state.panel==='no_panel'||/one-piece|цельное/i.test(glassName);
    const hasGlass=panoramic||Boolean(state.panoramic_window);
    const drive=state.control&&state.control!=='manual';

    const wall=gradient(ctx,0,0,w,floorY,[[0,'#536057'],[.35,'#455149'],[1,'#313d36']]);
    ctx.fillStyle=wall;ctx.fillRect(0,0,w,floorY);
    const sun=ctx.createRadialGradient(w*.55,h*.2,4,w*.55,h*.2,w*.55);
    sun.addColorStop(0,'#f7e6c01b');sun.addColorStop(.52,'#d0d8be08');sun.addColorStop(1,'#18221c00');ctx.fillStyle=sun;ctx.fillRect(0,0,w,floorY);
    for(let px=14;px<w;px+=104){stroke(ctx,[[px,0],[px,floorY]],'#edf1e80b',1);}
    ctx.fillStyle=gradient(ctx,0,floorY,0,h,[[0,'#57625b'],[.15,'#39433d'],[1,'#222c27']]);ctx.fillRect(0,floorY,w,h-floorY);
    stroke(ctx,[[0,floorY],[w,floorY]],'#f0f4eb40',1.2);
    for(let i=-4;i<=4;i++)stroke(ctx,[[w*.5+i*7,floorY+2],[w*.5+i*72,h]],'#f1f0dd0b',1);
    for(let py=floorY+48;py<h;py+=56)stroke(ctx,[[0,py],[w,py]],'#f1f0dd09',1);

    ctx.save();ctx.shadowColor='#050807a8';ctx.shadowBlur=32;ctx.shadowOffsetY=17;
    round(ctx,x-frameDepth-13,y-frameDepth,gateW+2*frameDepth+26,gateH+frameDepth+12,4,'#26312b');ctx.restore();
    round(ctx,x-frameDepth,y-frameDepth,gateW+frameDepth*2,gateH+frameDepth,3,gradient(ctx,x-frameDepth,y-frameDepth,x+gateW+frameDepth,y+gateH,[[0,'#d0d9cf'],[.36,frameTint],[.72,'#596760'],[1,'#bdc8be']]));
    round(ctx,x-3,y-3,gateW+6,gateH+6,2,'#18211d');
    ctx.save();ctx.beginPath();ctx.rect(x,y,gateW,gateH);ctx.clip();
    if(state.infill==='no_fill'){
      ctx.fillStyle='#17231e';ctx.fillRect(x,y,gateW,gateH);
      ctx.strokeStyle=baseTint;ctx.lineWidth=frameDepth*.72;ctx.strokeRect(x+frameDepth,y+frameDepth,gateW-2*frameDepth,gateH-2*frameDepth);
      stroke(ctx,[[x,y+gateH],[x+gateW,y]],baseTint,frameDepth*.58);
    }else paintMaterial(ctx,x,y,gateW,gateH,baseTint,state,shape,scale);

    if(hasGlass){
      const glassHeight=fullGlass?gateH*.96:panoramic?gateH*.70:gateH*(state.panel==='no_panel'?.94:.24);
      const glassTop=panoramic&&!fullGlass?y+gateH*.04:y+gateH*.16;
      const glassBottom=glassTop+glassHeight;
      round(ctx,x+4,glassTop,gateW-8,glassHeight,2,gradient(ctx,x,glassTop,x+gateW,glassBottom,[[0,glassColor],[.45,'#35525a'],[1,'#202e32']]));
      const count=state.glazing_3?3:1;
      for(let layer=0;layer<count;layer++)stroke(ctx,[[x+6,glassTop+4+layer*2],[x+gateW-6,glassTop+4+layer*2]],'#e1eff077',1.4);
      const verticalDivisions=panoramic?(fullGlass?Math.max(1,Math.ceil(widthMm/3000)):Math.max(2,Math.min(6,Math.round(widthMm/1000)))):1;
      for(let col=1;col<verticalDivisions;col++)stroke(ctx,[[x+gateW*col/verticalDivisions,glassTop+3],[x+gateW*col/verticalDivisions,glassBottom-3]],'#d6e4e1b0',Math.max(3,scale*38));
      for(let line=glassTop+glassHeight*.46;line<glassBottom-8;line+=Math.max(36,scale*520))stroke(ctx,[[x+5,line],[x+gateW-5,line]],'#d6e4e188',Math.max(2,scale*22));
      const reflection=ctx.createLinearGradient(x,glassTop,x+gateW*.72,glassBottom);
      reflection.addColorStop(0,'#e5f2ee48');reflection.addColorStop(.42,'#d9f2f00a');reflection.addColorStop(1,'#0710152c');
      ctx.fillStyle=reflection;ctx.fillRect(x+5,glassTop+4,gateW-10,glassHeight-8);
      if(state.glazing_3){stroke(ctx,[[x+7,glassTop+glassHeight*.17],[x+gateW-7,glassTop+glassHeight*.17]],'#f5ffff52',1);}
    }

    if(shape==='swing'){
      const rail=Math.max(4,Math.min(gateW*.045,scale*profileMm));
      ctx.strokeStyle=baseTint;ctx.lineWidth=rail;ctx.strokeRect(x+rail/2,y+rail/2,gateW-rail,gateH-rail);
      stroke(ctx,[[x+gateW/2,y],[x+gateW/2,y+gateH]],'#111a16',Math.max(3,scale*40));
      for(const hingeX of [x+8,x+gateW/2-5,x+gateW-8])round(ctx,hingeX,y+gateH*.24,5,15,2,'#d5dbd1');
    }
    if(shape==='sliding'){
      const rail=Math.max(4,Math.min(gateW*.045,scale*profileMm));
      ctx.strokeStyle=baseTint;ctx.lineWidth=rail;ctx.strokeRect(x+rail/2,y+rail/2,gateW-rail,gateH-rail);
      const railY=floorY+Math.max(8,scale*85);round(ctx,x-12,railY,gateW+24,Math.max(5,scale*55),3,'#66716c');
      for(const px of [x+gateW*.2,x+gateW*.8])round(ctx,px,railY-5,Math.max(7,scale*80),Math.max(11,scale*120),3,'#89948c');
      if(has('support_frame'))stroke(ctx,[[x+gateW*.08,y+gateH*.08],[x+gateW*.92,y+gateH*.92]],'#d1d9ce',Math.max(4,scale*50));
      if(has('split'))stroke(ctx,[[x+gateW*.1,y+gateH*.9],[x+gateW*.9,y+gateH*.1]],'#77837b',Math.max(4,scale*38));
      if(has('holding_post')||has('chambers'))round(ctx,x+gateW-3,y-10,Math.max(10,scale*115),gateH+30,4,'#76837a');
      if(state.direction==='horizontal')stroke(ctx,[[x+gateW*.08,y+gateH*.5],[x+gateW*.92,y+gateH*.5]],'#f2f3e844',Math.max(2,scale*20));
    }

    if(state.wicket){
      const doorW=Math.min(gateW*.3,Math.max(70,scale*920));
      const doorX=x+gateW*.59,doorY=y+gateH*.08,doorH=gateH*.90;
      ctx.strokeStyle=has('painting_profiles')?baseTint:'#18231e';ctx.lineWidth=Math.max(3,scale*48);ctx.strokeRect(doorX,doorY,doorW,doorH);
      round(ctx,doorX+doorW*.76,doorY+doorH*.54,Math.max(7,scale*78),Math.max(3,scale*25),3,'#202a25');
      for(const hY of [doorY+doorH*.2,doorY+doorH*.72])round(ctx,doorX-3,hY,5,Math.max(8,scale*100),2,'#c0c9c1');
      if(state.emergency&&inside){round(ctx,doorX+doorW*.12,doorY+doorH*.39,doorW*.72,Math.max(6,scale*54),3,'#d6ded4');}
    }
    if(state.window){
      const option=String(rates.gateOptions?.[state.window]?.name||'');
      const dims=option.match(/(\d{3,4})\s*[хx×]\s*(\d{2,4})/i);
      const winW=Math.max(22,Math.min(gateW*.22,(Number(dims?.[1])||522)*scale));
      const winH=Math.max(16,Math.min(gateH*.2,(Number(dims?.[2])||322)*scale));
      const count=Math.min(4,Number(state.windowQty||1));
      const wicketCenter=widthMm*.59+Math.min(widthMm*.3,900)/2;
      const allowedCenters=[.12,.28,.44,.56,.72,.88].map(position=>widthMm*position).filter(center=>
        center>=250+(Number(dims?.[1])||322)/2&&widthMm-center>=250+(Number(dims?.[1])||322)/2&&
        (!state.wicket||Math.abs(center-wicketCenter)>=735+(Number(dims?.[1])||322)/2));
      const selectedCenters=Array.from({length:Math.min(count,allowedCenters.length)},(_,index)=>allowedCenters[Math.round(index*(allowedCenters.length-1)/Math.max(1,Math.min(count,allowedCenters.length)-1))]);
      for(const centerMm of new Set(selectedCenters)){
        const cx=x+centerMm*scale,cy=y+gateH*.3;
        round(ctx,cx-winW/2,cy-winH/2,winW,winH,3,'#e1e5df');
        round(ctx,cx-winW/2+3,cy-winH/2+3,winW-6,winH-6,2,gradient(ctx,cx-winW/2,cy-winH/2,cx+winW/2,cy+winH/2,[[0,glassColor],[1,'#25383d']]));
        stroke(ctx,[[cx,cy-winH/2+3],[cx,cy+winH/2-3]],'#dce7df8b',1.2);
      }
    }
    if(state.grates){
      const gx=x+gateW*.18,gy=y+gateH*.72,gw=Math.min(gateW*.18,scale*380),gh=Math.min(gateH*.12,scale*180);
      round(ctx,gx,gy,gw,gh,2,'#202a25');for(let line=1;line<=4;line++)stroke(ctx,[[gx+3,gy+line*gh/5],[gx+gw-3,gy+line*gh/5]],'#a6b0a9',1.2);
    }
    if(state.decorative){
      const cx=x+gateW*.5,cy=y+gateH*.48,r=Math.min(gateW,gateH)*.085;
      const decorativeName=String(rates.gateOptions?.[state.decorative]?.name||state.decorative);
      if(/sunrise/i.test(decorativeName)){for(let ray=-2;ray<=2;ray++)stroke(ctx,[[cx+ray*r*.24,cy+r*.2],[cx+ray*r*.24,cy-r*.75]],'#f2e8ceaa',Math.max(2,scale*24));}
      else{stroke(ctx,[[cx-r,cy-r],[cx+r,cy+r]],'#f2e8ceaa',Math.max(2,scale*26));stroke(ctx,[[cx+r,cy-r],[cx-r,cy+r]],'#f2e8ceaa',Math.max(2,scale*26));}
    }
    if(state.handle||state.lock){
      const hx=x+gateW*.46,hy=y+gateH*.76;
      round(ctx,hx,hy,Math.max(14,scale*125),Math.max(5,scale*43),3,'#1b2520');
      round(ctx,hx+Math.max(5,scale*36),hy+Math.max(5,scale*34),Math.max(6,scale*24),Math.max(10,scale*80),3,'#c4cdc3');
      if(state.lock)round(ctx,hx+Math.max(28,scale*75),hy+Math.max(4,scale*27),Math.max(9,scale*52),Math.max(4,scale*30),2,'#d2b77d');
    }
    if(state.system_lock&&inside){
      const bx=x+gateW*.16;stroke(ctx,[[bx,y+gateH*.36],[bx,y+gateH*.67]],'#e3c476',Math.max(3,scale*38));
      round(ctx,bx-Math.max(5,scale*45),y+gateH*.47,Math.max(10,scale*90),Math.max(10,scale*90),4,'#253128');
    }
    if(inside&&(state.reduce||state.lifting)){
      const cx=x+gateW*.86,cy=y+gateH*.34;
      round(ctx,cx-Math.max(14,scale*155),cy-Math.max(11,scale*100),Math.max(28,scale*310),Math.max(22,scale*200),5,'#303c35');
      if(state.reduce){stroke(ctx,[[cx+Math.max(13,scale*120),cy],[cx+Math.max(13,scale*120),floorY-4]],'#c9b273',Math.max(2,scale*19));for(let yy=cy+18;yy<floorY-8;yy+=12)round(ctx,cx+Math.max(10,scale*110),yy,8,3,1,'#c9b273');}
    }
    if(inside&&state.hangers){
      const hangX=x+gateW*.5;
      for(let offset=-1;offset<=1;offset++){
        const hx=hangX+offset*gateW*.2;
        stroke(ctx,[[hx,y-26],[hx,y+gateH*.12]],'#d6dfd3',Math.max(3,scale*34));
        stroke(ctx,[[hx-8,y-26],[hx+8,y-26]],'#9eaaa0',Math.max(2,scale*22));
      }
    }
    if(state.unlock){round(ctx,x+gateW-14,y+gateH*.52,10,Math.max(16,scale*125),3,'#ddc78c');round(ctx,x+gateW-16,y+gateH*.54,14,7,3,'#29352d');}
    if(state.handle)round(ctx,x+gateW*.38,y+gateH*.79,Math.max(15,scale*125),Math.max(4,scale*29),2,'#d7ded5');
    if(state.circuit&&inside){ctx.strokeStyle='#181f1b';ctx.lineWidth=Math.max(3,scale*32);ctx.strokeRect(x+2,y+2,gateW-4,gateH-4);ctx.strokeStyle='#b9dfaa';ctx.lineWidth=Math.max(1,scale*10);ctx.strokeRect(x+6,y+6,gateW-12,gateH-12);}
    if(state.wet_rooms&&inside){round(ctx,x+gateW*.04,y+gateH*.05,gateW*.14,Math.max(18,scale*150),4,'#1f3328');}
    ctx.restore();

    if(shape==='rolling'){
      const boxColor=colorFor(state,'boxColor');
      round(ctx,x-frameDepth,y-frameDepth-Math.max(18,scale*160),gateW+frameDepth*2,Math.max(23,scale*190),state.box==='45'?4:14,gradient(ctx,x,y-40,x,y,[[0,'#eef1e5'],[.42,boxColor],[1,'#4d5a53']]));
      if(highlight==='box'||highlight==='boxColor'){ctx.strokeStyle=accent;ctx.lineWidth=2.5;ctx.strokeRect(x-frameDepth,y-frameDepth-Math.max(18,scale*160),gateW+frameDepth*2,Math.max(23,scale*190));}
      stroke(ctx,[[x,y-frameDepth-5],[x+gateW,y-frameDepth-5]],'#202a25aa',2);
    }
    if(shape==='sectional'||panoramic){
      const railColor=inside?'#d5ded5':'#a3ada6';
      for(const railX of [x-frameDepth*.55,x+gateW+frameDepth*.2]){
        round(ctx,railX,y-10,Math.max(4,scale*55),gateH+18,2,railColor);
        const sections=Math.max(2,Math.min(10,Math.round(heightMm/500)));
        for(let index=1;index<sections;index++){
          const yy=y+gateH*index/sections;
          round(ctx,railX+1,yy-2,Math.max(2,scale*24),Math.max(3,scale*32),2,'#3b4941');
          if(inside){
            const rollerX=railX+(railX<x+gateW/2?Math.max(5,scale*45):Math.max(0,-scale*20));
            ctx.beginPath();ctx.arc(rollerX,yy,Math.max(3,scale*38),0,Math.PI*2);ctx.fillStyle='#9eaaa0';ctx.fill();
            if(state.series==='prestige'){
              ctx.beginPath();ctx.arc(rollerX+(railX<x+gateW/2?scale*55:-scale*55),yy,Math.max(3,scale*38),0,Math.PI*2);ctx.fillStyle='#cbd5c9';ctx.fill();
            }
          }
        }
      }
      if(inside){
        const springY=y-Math.max(14,scale*145);
        stroke(ctx,[[x+gateW*.12,springY],[x+gateW*.88,springY]],'#68746d',Math.max(4,scale*50));
        for(let sx=x+gateW*.2;sx<x+gateW*.8;sx+=Math.max(36,gateW*.18)){
          for(let turn=0;turn<7;turn++)stroke(ctx,[[sx+turn*4,springY-5],[sx+turn*4+2,springY+5]],'#bec7bd',1);
        }
      }
      if(drive&&inside){
        const motorX=x+gateW*.5,motorY=y-Math.max(27,scale*240);
        round(ctx,motorX-Math.max(24,scale*260),motorY,Math.max(48,scale*520),Math.max(19,scale*190),5,gradient(ctx,motorX,motorY,motorX,motorY+30,[[0,'#7f9185'],[1,'#26342b']]));
        round(ctx,motorX-Math.max(10,scale*90),motorY+Math.max(5,scale*42),Math.max(20,scale*180),Math.max(6,scale*48),3,'#d0dbbf');
        const railTop=motorY+Math.max(18,scale*150),railBottom=y+gateH*.06;
        const chain=/цепн/i.test(controlLabel),belt=/ременн/i.test(controlLabel);
        stroke(ctx,[[motorX,railTop],[motorX,railBottom]],chain?'#d8c184':belt?'#b8e5a6':'#9eaaa1',chain?Math.max(3,scale*31):Math.max(2,scale*25));
        if(chain){for(let yy=railTop+4;yy<railBottom;yy+=8){ctx.beginPath();ctx.arc(motorX,yy,Math.max(1.5,scale*12),0,Math.PI*2);ctx.strokeStyle='#f0d89d';ctx.lineWidth=1.2;ctx.stroke();}}
        if(w>=400){
          const driveName=String(controlLabel||'Электропривод');
          const railName=chain?'цепная рейка':belt?'ременная рейка':'рейка привода';
          ctx.font='600 10px system-ui';ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.fillStyle='#dce8d9';
          ctx.fillText(`${driveName} · ${railName}`,motorX,motorY-7,Math.min(260,gateW*.8));
        }
      }
    }
    if(drive&&['sliding','swing'].includes(shape)){
      const motorX=shape==='sliding'?x+gateW*.12:x+gateW*.42,motorY=floorY-Math.max(25,scale*210);
      round(ctx,motorX,motorY,Math.max(32,scale*360),Math.max(22,scale*210),5,'#3e4e44');
      round(ctx,motorX+5,motorY+5,Math.max(15,scale*245),Math.max(8,scale*65),3,'#a8b6a3');
      if(shape==='swing')stroke(ctx,[[motorX+8,motorY+8],[motorX+gateW*.18,motorY-Math.max(9,scale*88)]],'#d0d8c8',Math.max(3,scale*35));
    }
    if(drive&&shape==='rolling'&&inside){
      const motorX=x+gateW*.78,motorY=y-Math.max(18,scale*170);
      round(ctx,motorX,motorY,Math.max(30,scale*330),Math.max(19,scale*205),5,'#3e4e44');
      round(ctx,motorX+5,motorY+5,Math.max(14,scale*220),Math.max(7,scale*58),3,'#a8b6a3');
      stroke(ctx,[[motorX+8,motorY+18],[x+gateW*.96,y+gateH*.1]],'#d0d8c8',Math.max(3,scale*27));
    }
    if(state.remote){
      const remoteX=w*.72,remoteY=h*.09,remoteW=Math.min(220,w*.25);
      round(ctx,remoteX,remoteY,remoteW,34,9,'#17251dde');
      if(highlight==='remote'){ctx.strokeStyle=accent;ctx.lineWidth=2;ctx.strokeRect(remoteX,remoteY,remoteW,34);}
      round(ctx,w*.735,h*.105,19,24,5,'#526158');round(ctx,w*.741,h*.117,7,5,2,'#c9dbbf');
      ctx.font='600 10px system-ui';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillStyle='#dfe9dc';ctx.fillText('Пульт '+state.remote,w*.765,h*.135,Math.min(126,w*.14));
    }

    if(state.series){
      const seriesLabel=URBAN_CALCULATOR.series[state.series]||state.series;
      const thickness=({trend:'40 мм',prestige:'45 мм',proTrend:'40 мм',proPlus:'45 мм'})[state.series];
      const text=seriesLabel+(thickness?' · панель '+thickness:'');
      const badgeW=Math.min(w*.47,Math.max(154,text.length*7.2+24));
      round(ctx,w-badgeW-18,16,badgeW,30,15,'#102018d9');
      if(highlight==='series'){ctx.strokeStyle=accent;ctx.lineWidth=2;ctx.strokeRect(w-badgeW-18,16,badgeW,30);}
      ctx.font='600 12px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#e4eee1';ctx.fillText(text,w-badgeW/2-18,31,badgeW-12);
    }
    if(state.cycles){
      const cycleText='Ресурс '+Number(state.cycles).toLocaleString('ru-RU')+' циклов';
      const badgeW=Math.min(w*.4,cycleText.length*6.8+22);
      round(ctx,18,16,badgeW,28,14,'#17251dde');
      if(highlight==='cycles'){ctx.strokeStyle=accent;ctx.lineWidth=2;ctx.strokeRect(18,16,badgeW,28);}
      ctx.font='600 11px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#d4e1d1';ctx.fillText(cycleText,18+badgeW/2,30,badgeW-8);
    }
    const openingText='Проём '+Math.round(widthMm)+' × '+Math.round(heightMm)+' мм';
    round(ctx,w*.5-91,16,182,28,14,'#17251dde');
    if(highlight==='size'){ctx.strokeStyle=accent;ctx.lineWidth=2;ctx.strokeRect(w*.5-91,16,182,28);}
    ctx.font='600 11px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#e4eee1';ctx.fillText(openingText,w*.5,30,172);
    if(Number(state.quantity)>1){
      const quantityText='Комплектов: '+state.quantity;
      round(ctx,18,50,Math.min(w*.38,quantityText.length*7+24),26,13,'#17251dde');
      if(highlight==='quantity'){ctx.strokeStyle=accent;ctx.lineWidth=2;ctx.strokeRect(18,50,Math.min(w*.38,quantityText.length*7+24),26);}
      ctx.font='600 10px system-ui';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillStyle='#d4e1d1';ctx.fillText(quantityText,29,63,Math.min(w*.36,quantityText.length*7));
    }

    const selected=optionEntries(family,state);
    const anchors={panel:[x+gateW*.24,y+gateH*.5],mount:[x+gateW+frameDepth+10,y+gateH*.25],control:[x+gateW*.52,y-25],box:[x+gateW*.5,y-frameDepth-18],wicket:[x+gateW*.72,y+gateH*.55],glazing:[x+gateW*.65,y+gateH*.23],color:[x+gateW*.2,y+gateH*.15],inside:[x+gateW*.8,y+gateH*.8]};
    if(highlight&&anchors[highlight]){const [hx,hy]=anchors[highlight];ctx.beginPath();ctx.arc(hx,hy,15,0,Math.PI*2);ctx.fillStyle='#102017cc';ctx.fill();ctx.beginPath();ctx.arc(hx,hy,9,0,Math.PI*2);ctx.fillStyle=accent;ctx.fill();ctx.strokeStyle='#f1f6ea';ctx.lineWidth=1.5;ctx.stroke();}
    if(highlight==='frame'||highlight==='infill'||highlight==='direction'){
      ctx.strokeStyle=accent;ctx.lineWidth=3;ctx.strokeRect(x+3,y+3,gateW-6,gateH-6);
      if(highlight==='direction'&&['sliding','swing'].includes(shape)){
        const arrowX=x+gateW*.5,arrowY=y+gateH*.5;stroke(ctx,[[arrowX-20,arrowY],[arrowX+20,arrowY]],accent,3);
        stroke(ctx,[[arrowX+12,arrowY-8],[arrowX+20,arrowY],[arrowX+12,arrowY+8]],accent,3);
      }
    }
    const repeatedPoints=new Map();
    selected.forEach((item,index)=>{
      const positions={wicket:[x+gateW*.73,y+gateH*.58],window:[x+gateW*.5,y+gateH*.3],panoramic_window:[x+gateW*.65,y+gateH*.2],grates:[x+gateW*.2,y+gateH*.76],decorative:[x+gateW*.5,y+gateH*.48],lock:[x+gateW*.48,y+gateH*.77],system_lock:[x+gateW*.16,y+gateH*.5],emergency:[x+gateW*.68,y+gateH*.48],reduce:[x+gateW*.86,y+gateH*.35],lifting:[x+gateW*.85,y+gateH*.31],hangers:[x+gateW*.5,y+gateH*.08],unlock:[x+gateW*.95,y+gateH*.55],circuit:[x+gateW*.94,y+gateH*.1],tintedGlazing:[x+gateW*.58,y+gateH*.21],glazing_1:[x+gateW*.64,y+gateH*.22],glazing_3:[x+gateW*.64,y+gateH*.22],wet_rooms:[x+gateW*.08,y+gateH*.07],scratch_resistant:[x+gateW*.3,y+gateH*.08]};
      const point=positions[item.key]||[x+gateW*.09,y+gateH*(.18+(index%5)*.12)];
      const bucket=point.map(value=>Math.round(value/20)).join(':');
      const duplicate=repeatedPoints.get(bucket)||0;repeatedPoints.set(bucket,duplicate+1);
      const offset=duplicate?[(duplicate%2?1:-1)*Math.ceil(duplicate/2)*12,Math.floor((duplicate+1)/2)*12]:[0,0];
      optionMarker(ctx,item.key,point[0]+offset[0],point[1]+offset[1],{highlight});
    });

    const bottom=Math.min(h-21,floorY+34),left=Math.max(43,x-28),right=Math.min(w-18,x+gateW+28);
    stroke(ctx,[[x,bottom],[x+gateW,bottom]],'#b9dfaaa8',1.2);
    stroke(ctx,[[x,bottom-5],[x,bottom+5]],'#b9dfaaa8',1.2);stroke(ctx,[[x+gateW,bottom-5],[x+gateW,bottom+5]],'#b9dfaaa8',1.2);
    dimLine(ctx,x,bottom,x+gateW,bottom,(leafExtra.width?'Полотно ':'')+Math.round(leafWidthMm)+' мм',false,highlight==='size');
    const vertX=Math.max(25,x-24);stroke(ctx,[[vertX,y],[vertX,floorY]],'#b9dfaaa8',1.2);
    stroke(ctx,[[vertX-4,y],[vertX+4,y]],'#b9dfaaa8',1.2);stroke(ctx,[[vertX-4,floorY],[vertX+4,floorY]],'#b9dfaaa8',1.2);
    ctx.save();ctx.translate(vertX-14,(y+floorY)/2);ctx.rotate(-Math.PI/2);
    ctx.font='600 18px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=5;ctx.strokeStyle='#1c2723';ctx.strokeText((leafExtra.height?'Полотно ':'')+Math.round(leafHeightMm)+' мм',0,0);ctx.fillStyle=highlight==='size'?'#e0f8be':'#e5eee3';ctx.fillText((leafExtra.height?'Полотно ':'')+Math.round(leafHeightMm)+' мм',0,0);ctx.restore();
  }

  function sideView(ctx,w,h,config) {
    const {shape,state,highlight,family,controlLabel=''}=config;
    const compact=w<400,scale=familyScale[family]||.12;
    const floor=h*(compact?.86:.8),roofY=h*(compact?.12:.2),clearance=floor-roofY;
    const heightMm=Number(state.height)||2400;
    const openingH=compact?Math.min(clearance*.82,clearance*.70*(heightMm/2400)):Math.min(clearance*.9,Math.max(80,heightMm*scale));
    const wallX=w*.28,depth=compact?w*.42:Math.max(220,w*.46);
    const top=Math.max(roofY,floor-openingH),end=wallX+depth;
    ctx.fillStyle=gradient(ctx,0,0,w,h,[[0,'#536057'],[.5,'#303d36'],[1,'#1d2923']]);ctx.fillRect(0,0,w,h);
    ctx.fillStyle='#242f29';ctx.fillRect(wallX-16,roofY,32,floor-roofY);
    stroke(ctx,[[0,floor],[w,floor]],'#d0d8cd',3);stroke(ctx,[[wallX,roofY],[end,roofY]],'#9faea4',8);
    stroke(ctx,[[wallX,top],[wallX,floor]],'#d7ded4',5);
    if(shape==='rolling'){
      const boxColor=colorFor(state,'boxColor'),mount=state.mount||'out';
      const boxX=mount==='out'?wallX-30:mount==='hidden'?wallX+5:wallX+18;
      const boxY=mount==='hidden'?roofY+5:top-25;
      if(mount==='hidden'){ctx.save();ctx.setLineDash([6,4]);ctx.strokeStyle='#b9dfaa';ctx.lineWidth=2;ctx.strokeRect(wallX-8,roofY-1,64,38);ctx.restore();}
      round(ctx,boxX,boxY,44,34,state.box==='45'?2:12,gradient(ctx,boxX,boxY,boxX+44,boxY+34,[[0,'#f0f2e6'],[.45,boxColor],[1,'#4a564e']]));
      stroke(ctx,[[wallX+2,top+8],[wallX+2,floor]],colorFor(state),Math.max(7,scale*90));
      stroke(ctx,[[wallX+18,top-4],[wallX+18,floor]],'#b1beb4',2);
      ctx.font=`600 ${compact?9:13}px system-ui`;ctx.textAlign='left';ctx.textBaseline='alphabetic';ctx.fillStyle='#e5eee3';
      if(mount==='out')ctx.fillText('Накладной',w*.58,h*.83);else if(mount==='ins')ctx.fillText('В проёме',w*.58,h*.83);else ctx.fillText('Скрытый короб',w*.58,h*.83);
    }else if(shape==='sliding'){
      stroke(ctx,[[wallX,top],[end,top]],colorFor(state),Math.max(7,scale*92));
      stroke(ctx,[[wallX,floor-6],[end,floor-6]],'#aab6ae',8);
      if(state.holding_post||state.chambers)round(ctx,end-5,top-8,22,floor-top+16,3,'#819087');
    }else if(shape==='swing'){
      stroke(ctx,[[wallX,top],[end,floor]],colorFor(state),Math.max(7,scale*92));
      ctx.beginPath();ctx.arc(wallX,floor,depth*.85,Math.PI*1.5,Math.PI*2);ctx.strokeStyle='#b9dfaa';ctx.lineWidth=2;ctx.stroke();
    }else{
      const mount=String(state.mount||'stnd_cls'),tension=mount==='stnd_stnd',low=mount.includes('low'),high=mount.includes('high'),vertical=mount.includes('vert'),sloped=mount.includes('nakl');
      const shaftY=tension?top-12:high?(mount.includes('high_low')||mount.includes('high_low_p')?top-42:roofY+14):low?top-7:top-23;
      const trackY=high?Math.min(roofY+25,shaftY+10):low?top+12:top-15;
      const trackEndY=sloped?Math.min(roofY+48,trackY+38):trackY;
      const railColor=highlight==='mount'?'#b9dfaa':colorFor(state);
      const railWidth=Math.max(7,scale*92);
      stroke(ctx,[[wallX+5,floor-5],[wallX+5,top+14],[wallX+10,top+3],[wallX+22,trackY],[end,trackEndY]],railColor,railWidth);
      stroke(ctx,[[wallX+20,floor-6],[wallX+20,top+14]],'#c4cec5',3);
      if(!vertical)stroke(ctx,[[end,trackEndY],[end,floor]],'#c4cec5',3);
      if(tension){
        stroke(ctx,[[wallX+34,top+30],[wallX+34,floor-34]],'#d4c087',3);
        for(let yy=top+34;yy<floor-38;yy+=10)stroke(ctx,[[wallX+28,yy],[wallX+40,yy+5],[wallX+28,yy+10]],'#d4c087',2);
      }else{
        stroke(ctx,[[wallX+7,shaftY],[wallX+Math.max(85,depth*.5),shaftY]],'#bdc7bd',5);
        for(let coil=wallX+28;coil<wallX+Math.max(70,depth*.35);coil+=20){ctx.beginPath();ctx.arc(coil,shaftY,5,0,Math.PI*2);ctx.strokeStyle='#d6c493';ctx.lineWidth=2;ctx.stroke();}
      }
      if(high||vertical){stroke(ctx,[[wallX+5,top],[wallX+5,roofY+10]],'#c5d1c6',2);}
      if(sloped)stroke(ctx,[[wallX+22,trackY],[end,trackEndY]],'#eef3e8',1.5);
      if(state.control&&state.control!=='manual'){
        const motorX=wallX+depth*.46,motorY=shaftY-24;
        round(ctx,motorX,motorY,Math.max(44,depth*.24),22,5,'#8e9c90');
        stroke(ctx,[[motorX+Math.max(15,depth*.12),motorY+22],[motorX+Math.max(15,depth*.12),trackY]],'#b9c8bb',3);
        const label=String(controlLabel||'Электропривод'),chain=/цепн/i.test(label),belt=/ременн/i.test(label);
        const lineX=motorX+Math.max(15,depth*.12),lineTop=motorY+22,lineBottom=trackY;
        stroke(ctx,[[lineX,lineTop],[lineX,lineBottom]],chain?'#d8c184':belt?'#b8e5a6':'#b9c8bb',chain?3:2);
        if(chain&&!compact){for(let yy=lineTop+3;yy<lineBottom;yy+=7){ctx.beginPath();ctx.arc(lineX,yy,1.7,0,Math.PI*2);ctx.strokeStyle='#f0d89d';ctx.lineWidth=1;ctx.stroke();}}
        if(!compact){
          const badge=`Привод · ${label}`;const badgeW=Math.min(w*.54,Math.max(156,badge.length*6.4+18));
          round(ctx,14,12,badgeW,24,8,'#17241ddd');ctx.font='600 10px system-ui';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillStyle='#e4eee1';ctx.fillText(badge,23,24,badgeW-18);
        }
      }
      const factsLabel=mount==='stnd_stnd'?'Пружины сбоку':mount.includes('nakl')?'Потолок под наклоном':mount.includes('vert')?'Вертикальный подъём':high?'Высокий вал':low?'Низкий вал':'Стандартный вал';
      if(!compact){ctx.font='600 13px system-ui';ctx.textAlign='right';ctx.textBaseline='alphabetic';ctx.fillStyle='#e5eee3';ctx.fillText(factsLabel,w-14,h-14,w*.45);}
      if(!compact){
        const lintelMm=Number(config.lintelMeasure)||0;
        const hLabel=lintelMm?`H ${lintelMm} мм`:'H · перемычка';
        stroke(ctx,[[wallX-22,roofY+4],[wallX-22,top-3]],'#b9dfaa',1.5);stroke(ctx,[[wallX-27,roofY+4],[wallX-17,roofY+4]],'#b9dfaa',1.5);stroke(ctx,[[wallX-27,top-3],[wallX-17,top-3]],'#b9dfaa',1.5);
        ctx.font='600 10px system-ui';ctx.textAlign='center';ctx.fillStyle='#e3eee2';ctx.fillText(hLabel,wallX-26,(roofY+top)/2,80);
        dimLine(ctx,wallX+30,floor+5,end,floor+5,'ET · глубина помещения');
      }
    }
    if(highlight==='mount'||highlight==='control'){ctx.beginPath();ctx.arc(wallX+depth*.55,top+14,18,0,Math.PI*2);ctx.strokeStyle=accent;ctx.lineWidth=3;ctx.stroke();}
    if(highlight==='wicket'&&state.wicket){round(ctx,wallX+depth*.28,top+openingH*.47,26,42,3,'#d8e0d4');}
    const selected=optionEntries(family,state);
    if(selected.length){round(ctx,w*.58,h*.09,w*.33,34,8,'#17241d');ctx.font='600 13px system-ui';ctx.textAlign='center';ctx.fillStyle='#e3eee2';ctx.fillText(selected[0].meta?.name||gateOptions[selected[0].key]||selected[0].key,w*.745,h*.135);}
    if(!compact){
      if(!['sectional','industrial','panoramic'].includes(family))dimLine(ctx,wallX,floor+9,end,floor+9,Math.round(Number(state.width)||3000)+' мм');
      ctx.save();ctx.translate(wallX-29,(top+floor)/2);ctx.rotate(-Math.PI/2);ctx.font='600 15px system-ui';ctx.textAlign='center';ctx.fillStyle='#e5eee3';ctx.fillText('RM · '+Math.round(heightMm)+' мм',0,0);ctx.restore();
    }
  }

  function drawScene(ctx,w,h,config) {
    ctx.clearRect(0,0,w,h);
    if(config.side==='mount')sideView(ctx,w,h,config);else front(ctx,w,h,config);
  }

  function draw(canvas,config) {
    const {ctx,w,h}=prepare(canvas);
    const prior=lastFrame.get(canvas);
    if(activeFrames.has(canvas)){cancelAnimationFrame(activeFrames.get(canvas));activeFrames.delete(canvas);}
    const previousWidth=Number(prior?.state?.width),previousHeight=Number(prior?.state?.height);
    const nextWidth=Number(config.state?.width),nextHeight=Number(config.state?.height);
    const sizeChanged=Number.isFinite(previousWidth)&&Number.isFinite(previousHeight)&&Number.isFinite(nextWidth)&&Number.isFinite(nextHeight)&&
      (previousWidth!==nextWidth||previousHeight!==nextHeight)&&config.side!=='photo';
    lastFrame.set(canvas,{...config,state:{...config.state}});
    if(!sizeChanged||window.matchMedia('(prefers-reduced-motion: reduce)').matches){drawScene(ctx,w,h,config);return;}
    const started=performance.now(),duration=260;
    const frame=now=>{
      const raw=Math.min(1,(now-started)/duration),t=1-Math.pow(1-raw,3);
      const frameState={...config.state,
        width:String(Math.round(previousWidth+(nextWidth-previousWidth)*t)),
        height:String(Math.round(previousHeight+(nextHeight-previousHeight)*t))};
      drawScene(ctx,w,h,{...config,state:frameState});
      if(raw<1)activeFrames.set(canvas,requestAnimationFrame(frame));else activeFrames.delete(canvas);
    };
    activeFrames.set(canvas,requestAnimationFrame(frame));
  }

  function tile(key,value,shape,state,family=shape) {
    const canvas=document.createElement('canvas');canvas.className='uc-component';canvas.width=288;canvas.height=key==='mount'?136:112;
    canvas.setAttribute('aria-hidden','true');
    const {ctx:c,w,h}=prepare(canvas);c.clearRect(0,0,w,h);
    c.fillStyle=gradient(c,0,0,w,h,[[0,'#293731'],[.72,'#18231d'],[1,'#111915']]);c.fillRect(0,0,w,h);
    if(key==='mount')sideView(c,w,h,{family,shape,state:{...state,mount:value},highlight:'mount'});
    else if(key==='panel'||key==='infill'){
      if(value==='no_fill'){
        stroke(c,[[63,101],[225,13]],'#a7b4b0',5);stroke(c,[[62,14],[224,102]],'#80918a',5);
      }else{
        paintMaterial(c,56,13,176,86,colorFor({...state,[key]:value}),{...state,[key]:value},shape,.12);
        if(String(value).includes('alu')||value==='no_panel')stroke(c,[[143,15],[143,98]],'#c3d0cf',3);
      }
      c.strokeStyle='#dce7dc';c.lineWidth=3;c.strokeRect(56,13,176,86);
    }else if(key==='control'){
      if(value==='manual'){
        round(c,44,33,44,50,10,'#718077');round(c,67,45,15,6,3,accent);stroke(c,[[87,58],[201,58]],'#9eaaa0',5);
        c.font='700 10px system-ui';c.textAlign='left';c.fillStyle='#dfe9dc';c.fillText('РУЧНОЕ ОТКРЫВАНИЕ',113,39,150);
      }else{
        round(c,35,47,63,39,8,'#29372f');round(c,44,54,45,8,4,'#a8b6a3');round(c,93,57,22,18,5,'#89978c');
        stroke(c,[[115,66],[250,66]],'#c3d0c6',4);
        const label=rates.drives?.[groups[family]?.kind]?.[value]?.label||String(value);
        if(/цепн/i.test(label)){for(let x=126;x<239;x+=10){c.beginPath();c.arc(x,66,2.1,0,Math.PI*2);c.strokeStyle='#d8c184';c.lineWidth=1.4;c.stroke();}}
        else if(/ременн/i.test(label))stroke(c,[[126,66],[239,66]],'#b8e5a6',2.8);
        c.font='650 9px system-ui';c.textAlign='left';c.fillStyle='#dfe9dc';c.fillText(label,35,103,220);
      }
    }else if(key==='box'){
      round(c,67,28,154,56,value==='45'?3:value==='round'?27:16,'#a9b5aa');
      c.strokeStyle='#26342b88';c.lineWidth=3;c.beginPath();c.arc(144,56,19,Math.PI,Math.PI*2);c.stroke();
    }else if(key==='remote'){
      round(c,111,12,64,88,14,'#3b4842');round(c,121,31,43,16,5,accent);round(c,121,56,43,16,5,'#a8b5ad');round(c,139,80,8,5,2,'#627268');
    }else if(key==='wicket'){
      stroke(c,[[99,100],[99,13],[186,13],[186,100]],aluminium,5);round(c,110,22,65,77,4,'#53665a');round(c,157,55,13,5,2,accent);
    }else if(key==='window'||key==='panoramic_window'){
      round(c,74,21,140,70,5,'#d4dfd8');round(c,79,26,130,60,3,'#51717a');stroke(c,[[144,26],[144,86]],'#e0ebe4',4);
    }else{
      const icon={wicket:'К',emergency:'А',lock:'З',system_lock:'RC',lifting:'↕',reduce:'Ц',unlock:'↗',grates:'В',decorative:'✦',handle:'Р',hangers:'П',wet_rooms:'ВЛ',scratch_resistant:'З',tintedGlazing:'Т',glazing_1:'1',glazing_3:'3',circuit:'У',support_frame:'У',holding_post:'С',split:'╱',chambers:'С'}[key]||'✓';
      if(['painting_frame','painting_profiles'].includes(key)||String(value).startsWith('RAL-')||String(value).startsWith('DB-')){
        const tint=colorFor({...state,color:value});c.strokeStyle=tint;c.lineWidth=12;c.strokeRect(67,22,154,68);
      }else if(['grates','circuit','hangers','support_frame','holding_post','split','chambers'].includes(key)){
        c.strokeStyle='#d8e2d8';c.lineWidth=5;
        if(key==='grates'){for(let y=36;y<86;y+=12)stroke(c,[[62,y],[224,y]],'#c9d7ca',4);}
        else if(key==='circuit')c.strokeRect(67,23,154,68);
        else if(key==='hangers'){for(let x=90;x<220;x+=55)stroke(c,[[x,25],[x,89],[x-9,89]],'#c9d7ca',4);}
        else if(key==='split')stroke(c,[[70,88],[216,25]],'#c9d7ca',6);
        else if(key==='support_frame')stroke(c,[[70,88],[216,25],[216,88]],'#c9d7ca',6);
        else{stroke(c,[[189,20],[189,96]],'#c9d7ca',8);stroke(c,[[172,27],[206,27]],'#c9d7ca',5);}
      }else if(['lock','system_lock','emergency','unlock','lifting','reduce','handle'].includes(key)){
        round(c,85,36,110,53,9,'#64746a');round(c,112,28,57,40,18,'#b4c3b4');
        if(key==='reduce'){for(let y=42;y<91;y+=10)round(c,180,y,10,5,2,'#d7c18d');}
        if(key==='emergency')round(c,119,57,95,10,5,'#d78771');
        if(key==='system_lock')stroke(c,[[140,53],[127,64],[140,75],[153,64],[140,53]],'#d7c18d',3);
        if(key==='unlock')stroke(c,[[161,48],[177,64],[161,80]],'#d7c18d',4);
      }else if(['wet_rooms','scratch_resistant','tintedGlazing','glazing_1','glazing_3'].includes(key)){
        round(c,73,22,142,68,6,key==='tintedGlazing'?'#395d6a':'#5b7779');
        if(key==='glazing_3')for(let n=0;n<3;n++)stroke(c,[[82,35+n*18],[207,35+n*18]],'#dbeae4a0',2);
        else if(key==='glazing_1')stroke(c,[[145,25],[145,88]],'#e1efea',4);
        else if(key==='wet_rooms'){for(let x=105;x<190;x+=32){c.beginPath();c.arc(x,54,5,0,Math.PI*2);c.fillStyle='#b6dded';c.fill();}}
        else if(key==='scratch_resistant')stroke(c,[[86,75],[126,34],[172,74]],'#d5e3d4',4);
        else stroke(c,[[84,31],[198,31]],'#c8e4ea66',8);
      }else if(key==='decorative'){
        stroke(c,[[76,78],[144,31],[212,78]],'#d6c7a4',5);stroke(c,[[90,80],[90,57],[144,80],[198,57],[198,80]],'#d6c7a4',3);
      }else{c.beginPath();c.arc(144,56,31,0,Math.PI*2);c.fillStyle='#516358';c.fill();c.font='700 21px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillStyle=accent;c.fillText(icon,144,56);}
      const itemName=rates.gateOptions?.[value]?.name||rates.entryOptions?.[value]?.label||'';
      if(itemName){c.font='600 8px system-ui';c.textAlign='left';c.textBaseline='alphabetic';c.fillStyle='#dfe9dc';c.fillText(itemName,14,106,260);}
    }
    return canvas;
  }

  function scaleFor(family,width,height,w=840,h=540) {
    const mmW=Math.max(1,Number(width)||groups[family]?.size?.[0]||2700);
    const mmH=Math.max(1,Number(height)||groups[family]?.size?.[1]||2400);
    return familyScale[family]||.12;
  }
  return {draw,tile,scaleFor,optionEntries};
})();
