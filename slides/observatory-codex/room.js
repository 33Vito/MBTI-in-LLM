// Pixel diorama. Coordinates are in room space. The four glass faces also anchor HTML controls.
const stations = [[18,132],[18,61],[61,18],[132,18]];
function project(x,y,z) {return [200+x-y,152+(x+y)*.44-z]}
function drawRoom(/** @type {HTMLCanvasElement} */ canvas) {
  const c = canvas.getContext('2d');
  let seed=133;
  const rand=()=>(seed=seed*16807%2147483647)/2147483647;
  const ink='#100e28', shadow='#211939';
  function poly(fill,...pts){
    c.fillStyle=fill;
    c.beginPath();
    pts.forEach(([x,y])=>c.lineTo(Math.round(x),Math.round(y)));
    c.closePath();c.fill();
  }
  const p=project;
  function plane(x,y,z,w,h,a){poly(a,p(x,y,z),p(x+w,y,z),p(x+w,y+h,z),p(x,y+h,z))}
  function box(x,y,z,w,h,t,top,l=shadow,r=ink){
    poly(l,p(x,y+h,z),p(x+w,y+h,z),p(x+w,y+h,z+t),p(x,y+h,z+t));
    poly(r,p(x+w,y,z),p(x+w,y+h,z),p(x+w,y+h,z+t),p(x+w,y,z+t));
    plane(x,y,z+t,w,h,top);
  }
  function face(left,u,v,z,w,h,a){
    const pt=(x,y)=>left?p(v,x,y):p(x,v,y);
    poly(a,pt(u,z),pt(u+w,z),pt(u+w,z+h),pt(u,z+h))
  }
  function light(x,y,r,color) {
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);g.addColorStop(1,'transparent');
    c.save();c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore()
  }
  function rect(x,y,w,h,a){c.fillStyle=a;c.fillRect(Math.round(x),Math.round(y),w,h)}
  function sprite(x,y,rows,cols,s=1){
    rows.forEach((row,i)=>[...row].forEach((ch,j)=>{if(cols[ch])rect(x+j*s,y+i*s,s,s,cols[ch])}))
  }
  // Thick bevel with a narrow strip of reflected light.
  box(-4,-4,-16,190,190,14,ink,'#2a2048','#14132d');
  box(-4,-4,-8,190,190,2,ink,'#513565','#353766');
  box(-4,-4,-3,190,190,3,'#58354e','#c37d72','#795673');
  for(let i=0;i<18;i++){
    plane(0,10*i,0,180,9.6,['#8c5060','#a25e61','#955462','#76475d'][i%4]);
    for(let j=0;j<8;j++)plane(rand()*154,10*i+rand()*8,0,rand()*25,1,'#f4ac782d');
    plane((i*31)%132,i*10,0,1,10,'#653355')
  }
  box(-7,0,0,7,187,144,'#8673ad','#3d3058','#433462');
  box(0,-7,0,187,7,144,'#b791ba','#725174','#342647');
  for(let i=1;i<18;i++) face(true,10*i,0,0,1,139,'#36264b');
  for(let side of [true,false]){
    face(side,0,0,137,184,4,'#231c3c');
    face(side,0,1,136,184,1,'#ffa965');
    face(side,180,1,0,6,143,'#231938');
    face(side,178,1,0,2,140,'#8b5d71');
    face(side,0,2,1,180,9,'#33223d');
    face(side,0,3,9,180,1,'#b46865');
    face(side,0,1,0,5,142,'#331f3b')
  }
  // Deep blue city window with a lavender horizon and a pixel moon.
  const win=(u,z,w,h,a)=>face(true,u,2,z,w,h,a);
  win(36,66,111,67,ink);
  for(let i=0;i<55;i++){
    const t=i/55;
    win(41,73+i,101,1.4,'hsl('+(282-t*52)+' 64% '+(70-t*47)+'%)')
  }
  for(let i=0;i<55;i++)win(42+rand()*98,89+rand()*37,1,1,'#ffe7ff');
  sprite(81,79,['..aaaa...','.aaaa....','aaaa.....','aaaa.....','aaaa....a','.aaaaa.aa','..aaaaaa.','...aaaa..'],{a:'#ffebb2'},2);
  for(let j=0;j<2;j++)for(let i=42;i<138;i+=7){
    let h=rand()*16+7-j*6;
    win(i,73,7,h,j?'#242052':'#4c4292');
    for(let k=1;k<h-2;k+=3)if(rand()>.48)win(i+2,73+k,2,1,'#ffca88')
  }
  for(let x of [72,106])win(x,72,3,57,ink);
  win(40,106,102,2,ink);
  box(0,32,65,9,118,4,'#c89aa1','#593a56','#432640');
  // Hanging plant
  for(let [x,y] of [[33,86],[187,20],[353,83]]){
    for(let i=0;i<6;i++){
      let l=rand()*27+7,dx=x+i*4,dy=y-i*1.3;
      rect(dx,dy,1,l,'#172539');
      for(let j=0;j<l;j+=4){
        const k=rand()>.5?1:-1;
        rect(dx+(k>0?0:-4),dy+j,5,3,'#193e46');rect(dx+k*2,dy+j,3,2,rand()>.6?'#63af78':'#388d70')
      }
    }
  }
  // Floating book shelf, colorful spines, framed pixel print
  for(let i=0;i<2;i++){
    box(26,1,85+i*24,61,11,3,'#ffb37f','#9f5350','#552b40');
    for(let j=0;j<10;j++){
      let x=29+j*5;
      box(x,3,88+i*24,4,7,rand()*9+8,'#ffc08a',['#c65062','#313153','#5c9985','#ef9256','#9d5b69'][Math.floor(rand()*5)]);
      face(false,x,10,92+i*24,4,1,'#ffe6a9')
    }
  }
  face(false,102,2,83,51,47,ink);face(false,105,2,86,45,41,'#f7c89c');face(false,108,2,89,39,35,'#353054');
  ['...a...','.b.a.b.','..bab..','aaacaaa','..bab..','.b.a.b.','...a...'].forEach((s,i)=>[...s].forEach((v,j)=>{
    if(v!=='.')face(false,110+j*5,3,122-i*4.8,5,5,v==='a'?'#ffbc5d':v==='b'?'#ed7567':'#fff2b7')
  }));
  light(294,127,91,'#a8442052');
  // Rug
  for(const [pad,hue] of /** @type {[number,string][]} */ ([[0,'#472540'],[2,'#f4976f'],[4,'#923b52'],[9,'#f9ab71'],[10,'#a94350']])){
    plane(64+pad,64+pad,.4,102-pad*2,102-pad*2,hue)
  }
  for(let i=0;i<15;i++)for(let j=0;j<4;j++){
    const d=6*i+73;
    plane(.../** @type {[number,number]} */([[d,77],[d,151],[77,d],[151,d]][j]),1,2,2,'#ffc482')
  }
  // The desk wraps around the corner.
  for(let [x,y] of [[8,154],[44,154],[154,8],[154,44],[7,8],[47,47]])box(x,y,0,5,5,37,'#fe9160','#60344a',ink);
  box(7,113,1,34,34,34,'#9b695b','#714059','#412743');
  for(let j=0;j<3;j++){
    face(true,114,42,3+10*j,32,9,'#694259');face(true,125,43,7+10*j,9,2,'#ed9764')
  }
  for(let [w,h] of [[56,166],[166,56]]){
    box(2,2,34,w,h,5,'#e58c57','#c5684a','#914157');
    box(2,2,38,w,h,1,'#ffb569','#ffcc80','#ff9563')
  }
  for(let i=0;i<105;i++){
    const a=rand()*133+4,b=rand()*53+3;
    plane(a,b,39,rand()*27,1,'#ae4d343a');plane(b,a,39,1,rand()*27,'#ae4d343a')
  }
  light(203,165,118,'#b251232e');
  // LCD bezels, weighted bases, power lamps
  stations.forEach(([x,y],i)=>{
    let left=i<2,u=left?y:x;
    const block=(dt,dd,z,w,h,t,a,l,r)=>left?box(x+dd,y+dt,z,h,w,t,a,l,r):box(x+dt,y+dd,z,w,h,t,a,l,r);
    block(-13,-4,39,26,15,2,'#53354a',ink,ink);
    block(-3,-2,40,6,5,19,'#624964',ink,ink);
    block(-32,-3,50,64,4,48,'#ab86a3','#171631','#15132a');
    const pane=(pad,color)=>face(left,u-32+pad,20,50+pad,64-2*pad,48-2*pad,color);
    pane(2,'#05071d');pane(3,['#24334f','#4c2533','#252456','#14383c'][i]);
    for(let j=0;j<42;j+=3)face(left,u-29,20,53+j,58,1,'#07082242');
    face(left,u+25,20,51,3,1,'#74ffd0');
    let [cx,cy]=p(left?21:x,left?y:21,74);
    light(cx,cy,41,['#4479e837','#ff572848','#6952ff66','#39ffbd33'][i])
  });
  function keyboard(x,y,left){
    const key=(a,b,w,h,z,col)=>left?box(x+b,y+a,z,h,w,1,col,ink,ink):box(x+a,y+b,z,w,h,1,col,ink,ink);
    key(0,0,48,15,39,'#322036');
    for(let i=0;i<11;i++)for(let j=0;j<3;j++)key(2+i*4,2+j*4,3,3,40,['#a78fc8','#8b83c6','#da8b92'][j]);
    key(15,11,17,2,41,'#ecd6db')
  }
  keyboard(36,82,true);keyboard(80,36,false);
  box(133,36,39,17,14,1,'#613a51');box(138,39,40,6,8,3,'#edd0cc','#b26471','#80486b');
  // Ceramic coffee cup
  box(32,146,39,10,10,12,'#fff1b1','#ffc278','#e78959');plane(33,147,51,8,8,'#60313c');
  rect(77,184,5,2,'#ffe2a4');rect(76,184,2,6,'#ffe2a4');rect(77,190,4,1,'#ffe2a4');
  // Brass pendant
  rect(200,9,2,53,ink);rect(197,57,8,8,'#78394a');
  for(let i=0;i<14;i++)rect(195-i,62+i,12+2*i,1,i<11?'#a64436':'#fe8b39');
  rect(182,76,38,3,'#ffd671');rect(191,79,20,3,'#fff6a3');
  light(201,81,57,'#ff8721b8'); light(201,102,97,'#f9792335');
  // Swivel chair
  for(let i=0;i<5;i++){
    let a=i*Math.PI*.4;
    let x=183+Math.cos(a)*32,y=238+Math.sin(a)*15;
    poly(ink,[180,232],[185,232],[x+4,y],[x+3,y+4],[x-3,y+4],[x-3,y]);
    rect(x-3,y,7,7,ink)
  }
  rect(178,204,10,33,ink);rect(180,211,3,21,'#665078');
  box(64,81,27,42,40,7,'#6d5496','#453566','#2f2651');
  for(let i=0;i<6;i++)box(97+i,82,31+i*9,8,39,10,i===5?'#a48cbc':'#57457c','#392554','#3c305a');
  face(true,86,111,43,31,36,'#59487b');face(true,88,112,48,27,27,'#473868');
  box(101,89,80,10,28,11,'#aa8abd','#705482','#4d3b68');
  for(let y of [80,120]){box(85,y,28,4,3,18,'#655386',shadow,ink);box(72,y,46,25,4,3,'#876e9b','#463252',ink)}
  // Large potted monstera
  function plant(x,y,z){
    box(x,y,z,18,18,18,'#632f43','#df6e48','#9e4640');
    box(x-1,y-1,z+15,20,20,5,'#ffaf62','#ff9a5a','#b45340');plane(x+1,y+1,z+20,16,16,ink);
    let [u,v]=p(x+9,y+9,z+20);
    for(let i=0;i<13;i++){
      let a=rand()*36-18,h=rand()*34+10;
      poly('#25645a',[u-1,v],[u+a-1,v-h],[u+a+1,v-h],[u+1,v]);
      let col=['#38936f','#78b763','#397e68','#30545c'][i%4];
      rect(u+a-4,v-h-6,9,12,col);rect(u+a-7,v-h-3,14,7,col);rect(u+a-4,v-h-6,6,2,'#afcf6d')
    }
  }
  plant(148,64,1);plant(63,147,1);
  // Sleeping ginger cat
  const cat=['............dd...........','.......dddddooddd...d...d','.....ddooooooffood.dooodd','...ddooooofooooooddoooood','..doooofoooooofoodowwowod','.doofoooooofooooowwdwwdwd','.doooooooooooooowwwwwwwwd','doooooffffoooooowwwwwwwwd','doooffooofffoooowwwwwwwd','.dddddddddddddddddddddd..'];
  sprite(197,251,cat,{d:'#512b43',o:'#f29951',w:'#fff0be',f:'#bc5d45'},2);
  light(231,258,47,'#fe5a132a')
}

// Layered skyline stays still while the room floats.
function drawSky(/** @type {HTMLCanvasElement} */ canvas) {
  const w=canvas.width=Math.round(innerWidth/2),h=canvas.height=Math.round(innerHeight/2);
  const c=canvas.getContext('2d');
  let n=817;
  const r=()=> (n=n*48271%2147483647)/2147483647;
  for(let i=0;i<w*h/820;i++){
    const x=Math.floor(r()*w),y=Math.floor(r()*h*.88);
    c.fillStyle=['#aea5f4','#655588','#fac688','#9282b9'][i%4];
    c.globalAlpha=.22+r()*.64;c.fillRect(x,y,1,1);
    if(i%21===0){c.fillRect(x-1,y,3,1);c.fillRect(x,y-2,1,5)}
  }
  c.globalAlpha=1;
  for(let j=0;j<3;j++){
    const color=['#2b2552','#1e1c3e','#0e1027'][j];
    for(let x=-3;x<w;){
      const width=7+Math.floor(r()*22);
      const y=Math.round(h*(.82+.052*j-.14*r()));
      c.fillStyle=color;c.fillRect(x,y,width,h-y);
      if(r()>.4)c.fillRect(x+3,y-4,width-6,5);
      if(r()>.72){c.fillRect(x+6,y-15,1,15);c.fillStyle='#fa8c91';c.fillRect(x+6,y-15,1,1)}
      for(let a=x+2;a<x+width-2;a+=4)for(let b=y+3;b<h;b+=5)if(r()>.68){
        c.fillStyle=r()>.69?'#ffb86a66':'#aca1ff42';c.fillRect(a,b,2,2)
      }
      x+=width+Math.floor(r()*4)
    }
  }
}
