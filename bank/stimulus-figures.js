/* JHS LS2 Science stimuli v4.3.2. Original classroom facsimiles, never live messages.
   Draw in the common 320-unit coordinate space used by SVG and the study PDF. */
globalThis.ls2ScienceFigures = (() => {
  const figures=new Map();
  const navy='#153456', teal='#076963', rust='#9C3827', gold='#FFCF60', white='#FFFFFF',
        sky='#E5F2FC', mint='#DDF4EC', cream='#FFF2CE', ink='#172E42', skin='#CA8154';
  const add=(n,height,description,draw)=>figures.set('LS2-JHS-'+String(n).padStart(3,'0'),{width:320,height,description,draw});
  const line=(g,points,stroke=navy,weight=2)=>g.path(points,{stroke,weight});
  const shape=(g,points,fill)=>g.path(points,{fill,closed:true});
  const dot=(g,x,y,r,color)=>shape(g,Array.from({length:24},(_,i)=>[x+r*Math.cos(i*Math.PI/12),y+r*Math.sin(i*Math.PI/12)]),color);
  function person(g,x,y,c=teal){
    g.box(x-12,y+13,24,27,c);
    dot(g,x,y,13,ink);dot(g,x,y+4,11,skin);
    g.box(x-10,y-6,20,4,ink);
    dot(g,x+5,y+3,1.6,ink);
    line(g,[[x+3,y+10],[x+8,y+9]],ink,1);
  }
  // Approximate Arial advances also leave room for the PDF's Helvetica.
  function wrap(value,size,bold){
    const span=s=>[...s].reduce((sum,c)=>sum+(' ilI.,:;!\'|'.includes(c)?.29:'ftjr()/-'.includes(c)?.37:'MWmw%@'.includes(c)?.91:/[A-Z]/.test(c)?.7:bold?.6:.55),0)*size;
    const rows=[''];
    for(const word of value.split(' ')){
      const next=(rows.at(-1)+' '+word).trim();
      if(span(next)>280)rows.push(word);
      else rows[rows.length-1]=next;
    }
    return rows;
  }
  function banner(g,title,c){
    g.box(0,0,320,36,c);
    g.label(title,14,24,16,true,white);
    g.box(282,9,22,3,gold);g.box(282,16,22,3,gold);g.box(282,23,15,3,gold);
  }
  // Each row is a paragraph, a labeled strip (#), a headline (*) or small print (~).
  function sheet(n,title,rows,color=navy,art,alt=''){
    let y=42+(art?82:0);
    const blocks=rows.map(row=>{
      const head=row.startsWith('#'),big=row.startsWith('*'),small=row.startsWith('~');
      const size=head?14:big?21:small?13:16, bold=head||big;
      const lines=wrap(head||big||small?row.slice(1):row,size,bold);
      const top=y;
      y+=lines.length*(size+5)+10;
      return {head,big,lines,top,size,bold};
    });
    add(n,y+4,[title,alt,...rows.map(s=>s.replace(/^[#*~]/,''))].filter(Boolean).join('. '),g=>{
      g.box(0,0,320,y+4,white);
      banner(g,title,color);
      if(art){g.box(0,36,320,82,sky);art(g)}
      for(const {head,big,lines,top,size,bold} of blocks){
        if(head)g.box(5,top,310,lines.length*(size+5)+7,color===rust?cream:mint);
        lines.forEach((s,i)=>g.label(s,15,top+size+2+i*(size+5),size,bold,bold?color:ink));
      }
      g.box(0,y,320,4,color);
    });
  }

  const sea='#80C9E5', blue='#146196', stone='#526782', earth='#915435',leaf='#458336',lime='#91C95C';
  const pts=s=>s.split(' ').map(p=>p.split(',').map(Number));
  function diagram(n,title,alt,caption,draw,h=165){
    const rows=caption?wrap(caption,15,false):[];
    add(n,h+44+rows.length*20,[title,alt,caption].filter(Boolean).join('. '),g=>{
      banner(g,title,navy);
      g.box(0,36,320,h,sky);
      const box=(x,y,w,d,c)=>g.box(x,y+36,w,d,c);
      const txt=(s,x,y,size=15,c=ink,b=true)=>g.label(s,x,y+36,size,b,c);
      const path=(p,c=ink,w=2,fill)=>g.path((typeof p==='string'?pts(p):p).map(([x,y])=>[x,y+36]),fill?{fill,closed:true}:{stroke:c,weight:w});
      const poly=(p,c)=>path(p,null,0,c);
      const oval=(x,y,a,b,c,s)=>g.path(Array.from({length:36},(_,i)=>[x+a*Math.cos(i*Math.PI/18),y+36+b*Math.sin(i*Math.PI/18)]),{...(c?{fill:c}:{}),...(s?{stroke:s,weight:2}:{}),closed:true});
      const disc=(x,y,r,c)=>oval(x,y,r,r,c);
      const arrow=(x,y,u,v,c=navy,w=3)=>{
        const t=Math.atan2(v-y,u-x),a=Math.cos(t),b=Math.sin(t),k=w+6;
        path([[x,y],[u-k*a/2,v-k*b/2]],c,w);
        poly([[u,v],[u-k*a+k*b*.65,v-k*b-k*a*.65],[u-k*a-k*b*.65,v-k*b+k*a*.65]],c);
      };
      const glass=(x,y,w,d,fluid=sea,level=.6)=>{
        box(x,y,w,d,white);box(x,y+d*(1-level),w,d*level,fluid);
        path([[x,y],[x,y+d],[x+w,y+d],[x+w,y]],navy,3);
      };
      const sun=(x,y)=>{disc(x,y,16,gold);for(let i=0;i<8;i++){let a=Math.cos(i*.7854),b=Math.sin(i*.7854);path([[x+20*a,y+20*b],[x+25*a,y+25*b]],earth,2)}};
      const plant=(x,y,s=1,droop=false)=>{
        path([[x,y],[x,y-64*s]],leaf,4);
        for(let j of [-1,1]){
          for(let i=0;i<2;i++){
            let a=y-(22+i*24)*s,b=x+j*31*s,t=droop?1:-1;
            poly([[x,a],[b-j*15*s,a+t*19*s],[b,a+t*20*s],[b-j*6*s,a+t*5*s]],i?teal:leaf);
            path([[x,a],[b,a+t*20*s]],lime,1);
          }
          for(let i=0;i<3;i++)path([[x,y],[x+j*(i+1)*4*s,y+10*s],[x+j*i*10*s,y+(35-i*5)*s]],earth,2);
        }
      };
      const personAt=(x,y,c)=>person(g,x,y+36,c);
      draw({box,txt,path,poly,oval,disc,arrow,glass,sun,plant,personAt});
      rows.forEach((s,i)=>g.label(s,12,h+55+i*20,15,false,ink));
    });
  }
  function table(n,title,heads,rows,foot=''){
    const h=38*(rows.length+1)+6;
    diagram(n,title,[heads,...rows].map(r=>r.join(', ')).join('. '),foot,({box,txt})=>{
      [heads,...rows].forEach(([a,b],i)=>{
        box(0,3+i*38,320,37,i?(i%2?white:sky):teal);
        txt(a,10,27+i*38,15,i?ink:white,!i);txt(b,169,27+i*38,15,i?ink:white,!i);
      });
    },h);
  }
  // Materials
  diagram(1,'Dissolving sugar','Three identical cups with equal water levels and three matching portions of sugar','Test how water temperature affects dissolving time. Use equal amounts of sugar and water.',({glass,txt,box})=>{
    [28,128,228].forEach((x,i)=>{
      glass(x,54,64,72);box(x+21,14,22,22,white);box(x+19,36,26,3,stone);txt('Cup '+(i+1),x+10,150);
    });
  });
  diagram(2,'Sealed container','Widely spaced particles with short arrows pointing in different directions','Arrows show particle motion.',({box,disc,arrow})=>{
    box(24,12,272,143,navy);box(28,18,264,133,white);
    for(let [x,y,a,b] of [[56,49,21,-14],[131,39,-13,19],[205,47,18,14],[262,32,-2,25],[91,86,21,6],[179,91,14,-19],[241,108,-25,1],[54,130,0,-25],[145,125,-23,8],[272,129,-6,-23]]){
      disc(x,y,6,teal);arrow(x,y,x+a,y+b,blue,2);
    }
  });
  function pot({box,disc,arrow,txt,path},lid){
    box(55,47,210,100,stone);box(62,47,196,93,white);box(62,lid?93:51,196,lid?47:89,sea);
    box(27,54,29,10,navy);box(264,54,29,10,navy);box(91,149,138,8,rust);
    if(lid){
      box(49,38,222,9,stone);box(143,27,34,11,navy);txt('Cooler lid',123,20);
      for(let x of [80,148,215]){disc(x,52,5,blue);arrow(x+22,89,x+22,55,teal);disc(x,117,6,white);disc(x+20,101,4,white)}
      txt('Boiling water',111,135);
    }else{
      arrow(112,129,112,66,rust,5);arrow(212,66,212,129,blue,5);
      txt('Hotter',85,36,16,rust);txt('Cooler',185,36,16,blue);
    }
  }
  diagram(3,'Covered pot','Vapor rises from boiling water. Drops form under the cooler lid','',p=>pot(p,true));
  function tiles(n,title,tiles,alt){
    diagram(n,title,alt,'',({box,txt})=>tiles.forEach(([x,y,s,name])=>{
      box(x,y,82,68,teal);box(x+3,y+3,76,62,white);txt(s,x+26-(s.length-1)*5,y+35,24);if(name)txt(name,x+(82-name.length*7)/2,y+55,13,navy);
    }),Math.max(...tiles.map(r=>r[1]))+78);
  }
  diagram(4,'Periodic table excerpt','Sodium above potassium in one vertical column','',({box,txt})=>{
    ['Sodium','Potassium'].forEach((s,i)=>{
      box(86,10+70*i,148,66,teal);box(89,13+70*i,142,60,white);
      txt(s,i?111:124,49+70*i,19);
    });
  });
  table(5,'Two atoms',['Nucleus','Particle counts'],[['Atom A','6 p, 6 n'],['Atom B','6 p, 8 n']],'p = protons     n = neutrons');
  diagram(6,'Sodium atom','One electron leaving a neutral sodium atom','What remains after one electron leaves?',({disc,oval,txt,arrow})=>{
    for(let r of [23,43,63])oval(111,82,r,r,null,stone);
    disc(111,82,17,navy);txt('Na',100,88,16,white);
    for(let i=0;i<8;i++)disc(111+43*Math.cos(i*.7854),82+43*Math.sin(i*.7854),5,blue);
    for(let x of [88,134,174])disc(x,82,5,blue);
    arrow(181,82,275,82,rust);txt('Electron',198,68);
  });
  diagram(7,'Compare these compounds','Water, H2O. Sodium chloride, NaCl.','',({txt,box})=>{
    box(12,15,140,106,white);box(168,15,140,106,white);
    txt('H',50,66,32);txt('2',74,74,20);txt('O',88,66,32);txt('Water',60,97);
    txt('NaCl',202,66,32);txt('Sodium chloride',178,97);
  },136);
  diagram(8,'Cooking pan','Stainless steel pan with a long insulated grip','',({poly,box,txt,path})=>{
    poly('14,70 179,70 155,118 38,118',stone);box(170,70,118,10,stone);box(208,64,97,22,navy);
    txt('Insulated grip',195,32);path('247,40 247,62');txt('Stainless steel',39,144);path('91,121 91,130');
  });
  diagram(9,'Salt and water','Salt crystals remain at the bottom after thorough stirring','Salt was added until some remained undissolved after thorough stirring.',({glass,box,path,txt})=>{
    glass(27,16,129,128);path('48,116 130,5',stone,6);
    for(let i=0;i<16;i++)box(32+i*7.3,131+i%3*2,6,6,white);
    txt('Salt crystals',195,119);path('190,121 161,135 122,135');
  });
  function litmus(n,title,before,after){
    diagram(n,title,before+' litmus turns '+after.toLowerCase(),'Litmus paper before and after contact with the sample.',({box,txt,arrow})=>{
      for(let [x,color,stage] of [[40,before,'Before'],[218,after,'After']]){
        txt(stage,x+5,25);box(x+10,37,36,88,color==='Red'?'#BF2833':blue);txt(color,x+10,148);
      }
      arrow(110,80,198,80);
    });
  }
  litmus(10,'Soap solution','Red','Blue');
  function green(n,title,alt,caption,extras){
    diagram(n,title,alt,caption,p=>{
      p.box(0,116,320,49,'#E2BF96');p.plant(157,116,1.23,n===98);extras(p);
    });
  }
  function exchange({sun,arrow,txt},full){
    sun(46,33);arrow(69,46,114,64,earth);arrow(18,99,116,80,blue);
    txt('Carbon dioxide',5,112,13);
    if(full){arrow(61,144,129,137,blue);txt('Water',13,149)}
  }
  green(11,'A plant in sunlight','Light, carbon dioxide and water enter the plant. Sugars are produced.','',p=>{exchange(p,true);p.txt('Sugars',235,62);p.arrow(193,62,228,57,teal)});
  diagram(12,'Levels of organization','Unordered examples: organ, organism, cell, organ system and tissue','',({disc,oval,txt,path,personAt})=>{
    oval(56,40,14,23,rust);oval(64,42,7,10,sky);txt('Organ',31,86);
    personAt(158,26);txt('Organism',121,86);
    oval(261,43,27,20,mint,teal);disc(264,43,7,teal);txt('Cell',246,86);
    for(let x of [67,103]){oval(x,118,10,15,rust);path([[x,129],[85,147]])}
    disc(85,149,9,earth);path('85,155 85,164');txt('Organ system',32,185);
    for(let x of [200,224,248])for(let y of [119,140]){oval(x,y,12,10,mint,teal);disc(x,y,4,teal)}
    txt('Tissue',203,185);
  },196);
  diagram(13,'Bacterium under a microscope','One rod-shaped bacterium in a magnified circular field','',({disc,oval,path})=>{
    disc(160,82,76,navy);disc(160,82,70,white);oval(147,80,42,19,mint,teal);path('189,80 199,91 208,85 215,96',teal);
    path('123,79 139,88 145,72 160,87 168,79 137,74',blue);
  });
  diagram(14,'Family traits','A parent and child with similar hair','A parent and child share inherited characteristics.',({personAt,disc})=>{
    for(let [x,y,c] of [[111,35,teal],[192,65,rust]]){
      personAt(x,y,c);
      for(let j=-2;j<=2;j++)disc(x+5*j,y-8+Math.abs(j)*2,4,ink);
    }
  },120);
  function digestive({path,txt,oval,poly},n){
    path('129,11 129,51 139,63',earth,10);
    poly('133,58 149,57 160,45 178,44 191,56 192,77 178,94 150,95 138,85 116,86 110,73 133,74',rust);
    path('114,79 103,90 116,121 166,121 166,133 117,133 117,146 169,146 169,159 112,159 112,171 89,171',earth,7);
    path('89,179 89,106 199,106 199,179 146,179 146,197',teal,12);
    path('133,26 166,26');txt('Esophagus',170,31,14);
    if(n===15){txt('?',157,78,23,white);return}

    txt('Small',12,133,13);txt('intestine',12,150,13);path('71,142 123,142');
    txt('Large',221,135,13);txt('intestine',221,151,13);path('201,142 218,142');
  }
  for(const [n,caption] of [[15,'Trace the path of swallowed food from the esophagus.'],[55,'Where are most nutrients absorbed?'],[96,'Student claim: Most nutrients enter the blood in the large intestine.']]){
    diagram(n,'Digestive tract',n===15?'Esophagus leads to an unnamed pouch above the intestines':'Esophagus, pouch, coiled small intestine and surrounding large intestine',caption,p=>digestive(p,n),207);
  }
  table(16,'Two body systems',['System','Role'],[['Digestive','Breaks food down'],['Urinary','Removes wastes']],'Digestion supplies nutrients. The urinary system removes dissolved wastes from blood.');
  green(17,'Water uptake','Roots take up water from the soil. Water moves up the stem.','',({txt,arrow})=>{txt('Soil water',10,146);arrow(90,142,130,135,blue);arrow(165,114,165,62,blue);txt('Stem',205,94)});
  table(18,'Pea plant model',['Allele','Trait'],[['T (dominant)','Tall'],['t (recessive)','Short']],'Plant under study: Tt');
  diagram(19,'Ultraviolet exposure','UV rays reach the outer layers of skin.','Repeated exposure to intense ultraviolet light can damage DNA in skin cells.',({sun,arrow,box,disc,txt})=>{
    sun(49,32);txt('UV rays',128,39);
    for(let j=0;j<3;j++)arrow(74+13*j,49,117+13*j,95,rust);
    box(0,96,320,69,cream);
    for(let j=0;j<2;j++)for(let i=0;i<10;i++){box(2+32*i,98+33*j,29,30,skin);disc(16+32*i,113+33*j,6,earth)}
    txt('Skin cells',228,88);
  });
  diagram(20,'Available energy','Largest tier at the bottom for producers, smaller tiers for consumers above','',({poly,txt})=>{
    poly('12,150 308,150 261,106 59,106',teal);poly('65,101 255,101 211,59 109,59',blue);poly('115,54 205,54 160,9',rust);
    txt('Producers',120,134,16,white);txt('Consumers',118,85,15,white);txt('Top',146,47,13,white);
  });
  diagram(21,'Classification models','One system has three domains. The older system has six kingdoms.','The symbols represent groups in separate systems.',({box,txt,disc})=>{
    txt('Three domains',98,23);txt('Six kingdoms',104,103);
    for(let j=0;j<3;j++)box(50+j*77,35,65,28,teal);
    for(let j=0;j<6;j++)disc(52+j*43,132,15,navy);
  });
  green(22,'Covered leaves','Sunlight and water are available. A cover prevents carbon dioxide reaching leaves.','The farmer waters the plant regularly. The cover blocks carbon dioxide from reaching the leaves.',({sun,path,txt})=>{
    sun(39,36);path('105,113 105,18 210,18 210,113',stone,3);txt('Cover',220,40);
  });
  // Keep the original caption for saved trials with the earlier question.
  const previousSeedling=figures.get('LS2-JHS-022');
  green(22,'Covered leaves','','The seedling has water and sunlight. The clear cover keeps fresh air from reaching the leaves.',({sun,path,txt})=>{
    sun(39,36);path('105,121 105,18 210,18 210,121',stone,3);txt('Clear cover',216,40);
  });
  figures.get('LS2-JHS-022').previous={stimulus:"A farmer places a seedling in sunlight and waters it regularly, but leaves are covered so that carbon dioxide cannot reach them.",figure:previousSeedling};
  function grove({box,path,disc,sun,txt},n){
    box(0,93,320,72,sea);box(0,144,320,21,earth);if(n!==105)sun(278,30);
    for(let x of (n===105?[45]:[48,133,218])){
      box(x-5,44,10,57,earth);
      for(let i of [-1,1]){path([[x,82],[x+25*i,109],[x+32*i,149]],earth,4);path([[x,88],[x+7*i,147]],earth,3)}
      for(let i of [-1,1,0])disc(x+i*18,i?45:27,23,i?leaf:teal);
    }
  }
  function fish({oval,poly,disc},x,y){
    oval(x,y,14,7,blue);poly([[x-10,y],[x-23,y-8],[x-23,y+8]],blue);disc(x+7,y-1,2,white);
  }
  diagram(23,'Forest habitat','Earlier breeding forest and a smaller remaining patch','A native forest animal is threatened as its breeding habitat shrinks.',({box,disc,txt})=>{
    for(let j=0;j<2;j++){let x=j*157+9;box(x,13,144,109,cream);for(let i=0;i<(j?3:12);i++)disc(x+21+i%4*33,35+Math.floor(i/4)*32,15,leaf);txt(j?'Now':'Earlier',x+41,147)}
  });
  function pond(p,crowded){
    p.box(0,0,320,165,sea);p.box(0,146,320,19,earth);
    for(let i=0;i<(crowded?24:6);i++)fish(p,36+i%6*50,49+Math.floor(i/6)*28);
    for(let i=0;i<4;i++)p.oval(61+i*18,18+i%2*7,4,4,white);
    p.txt('Dissolved oxygen',154,25);
  }
  diagram(24,'Pond resources','Fish in a pond with limited food and oxygen','Limited food and dissolved oxygen restrict how many fish the pond can support.',p=>pond(p,false));
  diagram(25,'Community proposal','A jar of vegetables for preservation','The community plans to preserve vegetables by fermentation with proper food-safety controls.',({glass,box,oval})=>{
    glass(100,40,120,106,cream,.91);box(96,25,128,20,navy);
    for(let i=0;i<4;i++){box(113+26*i,59+7*(i%2),14,67,rust);oval(130+i*23,94+i%2*23,10,19,leaf)}
  });

  function cart({box,disc,path},x,y){
    box(x-43,y-32,86,32,stone);path([[x-42,y],[x-51,y-44],[x-62,y-44]],navy,4);
    for(const dx of [-29,29]){disc(x+dx,y+9,10,navy);disc(x+dx,y+9,4,white)}
  }
  diagram(26,'Cabinet at rest','Two students pushing inward with equal force','',({box,txt,personAt,arrow,path})=>{
    box(119,44,82,103,earth);box(159,44,2,103,cream);
    for(let x of [55,265]){personAt(x,80);path([[x-13,146],[x,113],[x+13,146]],navy,7);txt('Equal push',x-40,24)}
    path('56,104 80,111 118,98',skin,7);path('265,104 237,111 203,98',skin,7);
    arrow(38,53,115,53,rust,5);arrow(282,53,205,53,rust,5);
  });
  function vehicle({box,disc,personAt,path,arrow,txt},bus){
    box(24,38,265,82,teal);box(33,44,247,58,white);box(133,47,5,55,teal);
    for(let x of [83,230])disc(x,122,15,navy);
    personAt(85,60,rust);personAt(192,60);
    if(bus){arrow(102,63,128,63,rust);arrow(211,63,253,63,rust);txt('Passengers move forward',55,24)}
    else path('169,60 204,99',navy,5);
  }
  diagram(27,'Passenger claim','Passenger wearing a belt in a car','"Seat belts are unnecessary. The car and everyone in it stop together in a crash."',p=>vehicle(p,false));
  diagram(28,'Walking route','From home straight north to the store, 200 m','',({txt,box,poly,arrow})=>{
    for(let y of [21,125]){box(59,y,44,30,teal);poly([[51,y],[81,y-18],[111,y]],rust)}
    txt('Store',119,43);txt('Home',119,145);arrow(82,105,82,55);txt('200 m',110,88);arrow(261,114,261,55);txt('N',255,43);
  });
  function bike({disc,oval,path,arrow,txt},hill){
    path(hill?'0,149 320,72':'0,136 320,136',stone,5);
    for(let i of [0,1]){
      let x=i?206:35,y=hill?(i?80:121):111;
      for(let dx of [0,72])oval(x+dx,y-(hill?dx*.24:0),21,21,null,navy);
      path([[x,y],[x+24,y-30],[x+39,y-7],[x,y],[x+39,y-7],[x+60,y-42],[x+72,y-(hill?17:0)]],teal,hill?4:8);
      path([[x+57,y-41],[x+52,y-53],[x+64,y-53]],navy,3);
      path([[x+13,y-32],[x+33,y-32]],navy,5);if(!hill){disc(x+29,y-17,13,teal);txt(i?'15 m/s':'5 m/s',x,30);txt(i?'After 5 s':'Start',x,157)}
    }
    arrow(124,72,183,hill?56:72);
  }
  diagram(29,'Motorcycle on a straight road','Initial speed 5 m/s and final speed 15 m/s after 5 seconds in the same direction','',p=>bike(p,false));
  diagram(30,'Coasting uphill','A bicycle rolling up a slope','The bicycle slows as it climbs without pedaling.',p=>bike(p,true));
  diagram(31,'Stationary wall','A student pushes horizontally against a wall that does not move','',({box,path,personAt,arrow,txt})=>{
    box(212,0,76,165,earth);for(let i=0;i<8;i++)box(212,20*i,76,2,cream);
    personAt(131,57);path('130,79 175,85 210,68',skin,8);path('129,97 91,150 77,150',navy,9);path('132,97 152,150 166,150',navy,9);
    arrow(150,45,207,45,rust);txt('Push',154,31);
  });
  diagram(32,'Hydroelectric plant','Elevated water flows down a pipe to a turbine connected to a generator','',({box,poly,txt,path,arrow,disc})=>{
    box(0,44,111,120,sea);poly('105,21 130,21 173,165 105,165',stone);box(173,138,147,27,sea);
    path('76,71 112,71 180,137 245,137',blue,13);arrow(119,78,166,124,white);txt('Water',21,64);txt('Dam',86,16);
    path('220,60 220,137',navy,6);box(165,26,110,37,teal);txt('Generator',183,50,15,white);
    disc(220,135,22,navy);for(let i=0;i<5;i++)path([[220,135],[220+17*Math.cos(i*1.26),135+17*Math.sin(i*1.26)]],gold,5);
    txt('Turbine',244,125,14);
  });
  table(33,'Refrigerator comparison',['Feature','First / Second'],[['Purchase price','Lower / Higher'],['Annual energy use','Higher / Lower']]);
  function houses({box,poly},x,y){
    box(x-20,y-27,40,27,cream);poly([[x-25,y-27],[x,y-49],[x+25,y-27]],rust);box(x-6,y-20,12,20,earth);
  }
  diagram(34,'Barangay broadcast','A local station broadcasts news to FM receivers in nearby homes.','',p=>{
    p.path('21,141 55,35 89,141 33,104 77,104 21,141',navy,4);p.disc(55,35,8,rust);
    for(let j=1;j<=3;j++)p.path([[56+24*j,16],[63+24*j,38],[56+24*j,60]],blue,4);
    for(let x of [186,244,296])houses(p,x,137);
    p.txt('FM station',10,159);p.txt('Homes',214,159);
  });
  function plates({box,poly,arrow,path,txt},apart){
    box(0,83,320,82,'#DFAB79');
    if(apart){
      poly('0,48 140,48 154,94 0,94',stone);poly('180,48 320,48 320,94 166,94',teal);
      poly('133,165 160,44 185,165',rust);arrow(160,143,160,67,white);
      arrow(134,32,39,32);arrow(186,32,281,32);txt('Magma',189,142);
    }else{
      poly('119,48 320,48 320,92 159,92',teal);
      poly('0,48 119,48 243,165 182,165 106,94 0,94',stone);
      arrow(28,28,108,28);arrow(271,28,191,28);arrow(131,89,191,147,white,4);
    }
  }
  diagram(35,'Plate cross section','Plates moving toward each other. The left plate descends beneath the right.','',p=>plates(p,false));
  diagram(36,'Philippines  /  Map layers','Two map keys for comparison. A triangle represents volcanoes. A line represents plate boundaries.','Compare maps of Philippine volcanic chains and plate boundaries. Predict the pattern that would support plate tectonics.',({poly,box,txt,path})=>{
    for(const x of [9,166]){
      box(x,12,145,99,white);
      for(const k of [1,2,3]){box(x+k*36,13,1,97,sky);box(x,12+k*24,145,1,sky)}
    }
    poly('56,80 81,36 106,80',rust);path('67,59 80,63 91,56',white,3);
    path('189,87 211,57 246,64 281,32',navy,4);
    txt('Volcano symbol',19,133);txt('Boundary symbol',176,133);
  },148);
  diagram(37,'Fault cross section','Inclined fault dipping right. The hanging wall has dropped relative to the footwall.','',({poly,path,txt,arrow})=>{
    poly('0,16 113,16 203,165 0,165',stone);poly('142,58 320,58 320,165 207,165',earth);
    poly('0,53 135,53 142,65 0,65',gold);poly('164,96 320,96 320,108 171,108',gold);
    path('113,16 204,165',navy,3);arrow(112,130,81,78,white,4);arrow(201,85,234,140,white,4);
    txt('Footwall',12,41,15,white);txt('Hanging wall',196,49);
  });
  diagram(38,'Classroom during shaking','A learner beside a desk, far from the exit','Strong shaking is still in progress.',p=>{
    p.box(245,32,60,118,teal);p.txt('EXIT',257,57,15,white);p.disc(292,94,4,gold);
    p.personAt(44,73);p.path('32,149 44,113 56,149',navy,7);
    p.box(70,83,106,10,earth);for(let x of [79,159])p.box(x,93,8,56,earth);
    p.path('20,40 42,33 32,23 57,16',rust,3);p.path('120,42 142,35 132,25 157,18',rust,3);
  });
  function cloud({disc,path},x,y,rain){
    for(let i of [-1,1,0])disc(x+i*17,y+(i?7:0),17,stone);
    if(rain)for(let j=-2;j<=2;j++)path([[x+j*12,y+29],[x+j*12-7,y+45]],blue,3);
  }
  diagram(39,'Climate bulletin  /  Sample','Sun, cloud and rain symbols','El Niño conditions may influence rainfall patterns in the Philippines.',p=>{
    p.sun(131,37);cloud(p,167,50,true);
  },106);
  diagram(40,'Cyclone track','A cyclone moves from warm ocean water across a mountainous island','',p=>{
    p.box(0,106,320,59,sea);p.poly('102,119 179,45 213,86 252,55 318,119',leaf);
    p.path(Array.from({length:60},(_,i)=>[48+i*.5*Math.cos(i*.2),61+i*.5*Math.sin(i*.2)]),navy,4);
    p.arrow(78,50,282,21,rust);p.txt('Warm ocean',9,146);p.txt('Island',204,146);
  });

  // Set B
  table(41,'Sugar dissolving times',['Water','Time (seconds)'],[['Cold','90'],['Room temperature','55'],['Warm','22']],'Equal amounts of sugar and equal stirring in all cups.');
  diagram(42,'Blocked syringes','Equal initial volumes of air and water. Both openings are blocked and each plunger is pushed inward.','Both plungers are pushed gently.',({box,txt,arrow})=>{
    for(let i=0;i<2;i++){
      const y=27+i*78;box(92,y,161,40,navy);box(105,y+3,145,34,i?sea:white);box(249,y+14,33,12,stone);box(277,y+8,10,24,rust);
      box(50,y+15,47,10,stone);box(47,y-3,7,46,stone);arrow(5,y+20,44,y+20);
      txt(i?'Water':'Air',150,y+26);for(let j=0;j<9;j++)box(114+j*15,y,2,9,navy);
    }
  });
  diagram(43,'Plate at room temperature','Ice on a plate becomes a pool of liquid water.','',({oval,poly,arrow,txt})=>{
    for(let x of [72,245])oval(x,96,64,24,white,stone);
    poly('46,54 88,54 88,99 46,99',sea);poly('46,54 62,40 104,40 88,54',white);poly('88,54 104,40 104,84 88,99',blue);
    arrow(131,75,179,75);oval(245,95,48,14,sea);txt('Ice',60,144);txt('Liquid water',201,144);
  });
  tiles(44,'Periodic table symbol',[[119,8,'K','']],'Symbol K');
  diagram(45,'Model of an atom','Two electrons around a small central nucleus. The contents of the nucleus are not named.','Schematic view, not to scale.',({oval,disc,path,txt})=>{
    oval(137,83,64,64,null,stone);disc(73,83,7,blue);disc(201,83,7,blue);
    for(let i=0;i<4;i++)disc(130+i%2*14,76+Math.floor(i/2)*14,7,i%3?rust:earth);
    txt('Nucleus',223,46);path('150,73 211,41 220,41');txt('Electron',8,124);path('72,93 55,109');
  });
  sheet(46,'Student claim',['"In a sodium chloride crystal, sodium and chlorine atoms share electrons equally."']);
  diagram(47,'Molecular model','One carbon atom between two oxygen atoms','One carbon atom and two oxygen atoms.',({disc,txt,box})=>{
    box(65,72,190,10,stone);
    for(let x of [65,160,255]){disc(x,77,34,x===160?navy:rust);txt(x===160?'Carbon':'Oxygen',x-27,82,14,white)}
  });
  table(48,'Sample observations',['Test','Observation'],[['Handling','Brittle'],['Melting point','Relatively high'],['Solid','No conduction'],['Dissolved in water','Conducts']],'Both conductivity tests measure electrical conduction.');
  table(49,'Sugar at saturation',['Sample','Sugar dissolved'],[['Cooler water','Less'],['Warmer water','More']],'Sugar was added and stirred until no more dissolved in each sample.');
  diagram(50,'Indicator results','Three household liquids with readings of pH 3, pH 7 and pH 10, in that order.','Readings from a validated pH indicator.',({glass,txt})=>{
    [3,7,10].forEach((v,i)=>{let x=28+i*102;glass(x,36,58,86);txt('Liquid '+(i+1),x,23);txt('pH '+v,x+6,147)});
  });
  diagram(51,'Mixing two clear solutions','Two clear liquids form a white solid when mixed.','',({glass,txt,arrow,disc})=>{
    glass(14,32,51,86);glass(97,32,51,86);txt('+',73,84,22);arrow(160,80,202,80);
    glass(214,24,90,95,blue);
    for(let i=0;i<28;i++)disc(221+(i%9)*9,110-i%4*6,4,white);
    txt('Clear liquids',30,146);txt('White solid',217,146);
  });
  diagram(52,'Coastal mangroves','Several mangrove trees with stilt roots on the same shore','Many individual trees of the same species grow in this coastal area.',p=>grove(p,52));
  function cell({box,oval,txt,path},remove){
    box(15,22,182,123,teal);box(21,28,170,111,mint);oval(102,85,52,32,white,sea);oval(166,90,16,19,stone);
    for(let i=0;i<8;i++){
      const x=45+i%4*39,y=i<4?42:124;oval(x,y,13,7,leaf);
      for(let d of [-5,0,5])path([[x+d,y-3],[x+d,y+3]],lime);
    }
    path('178,42 206,42 215,52');txt('Chloroplast',219,57,15);
    if(!remove){path('194,113 214,113');txt('Cell wall',219,118)}
  }
  diagram(53,'Magnified cell','A cell with a thick cell wall and several green chloroplasts','',p=>cell(p,false));
  table(54,'Human chromosome counts',['Cell type','Chromosomes'],[['Typical body cell','46'],['Reproductive cell','23']],'A reproductive cell has half the usual number.');
  diagram(56,'Water intake','Glasses of water followed by a lighter urine sample','After drinking a lot of water, a healthy person often produces more dilute urine.',({glass,txt,arrow})=>{
    glass(22,40,45,65);glass(83,40,45,65);arrow(143,71,205,71);glass(225,42,62,65,'#FDEBA3');txt('Water',49,136);txt('Urine',236,136);
  });
  green(57,'Sugar transport','Leaves produce sugar. Growing roots receive sugar.','',({txt,path})=>{txt('Sugar made',12,37);txt('in leaves',12,54);path('91,51 123,45');txt('Growing roots',191,145);path('175,140 187,140')});
  function cross(n,parents,top,left,caption){
    diagram(n,'Genetic cross',parents+'. Empty four-square grid. Top alleles '+top.join(', ')+'. Side alleles '+left.join(', '),caption,({box,txt})=>{
      txt(parents,10,27);box(137,43,146,110,navy);
      for(let i of [0,1]){
        txt(top[i],166+72*i,34,20);txt(left[i],110,78+i*54,20);
        for(let j of [0,1])box(140+72*i,46+54*j,68,50,white);
      }
    });
  }
  cross(58,'TT x tt',['T','T'],['t','t'],'Fill in the offspring genotypes.');
  diagram(60,'Rice-field food web','Arrows from rice to two prey species, and from prey to predators. One predator declines and prey rise.','One predator declines. Prey populations rise sharply and the food web becomes less stable.',({box,arrow,txt})=>{
    for(let x of [15,181]){
      box(x,13,123,33,navy);box(x,71,123,33,teal);
      txt(x===15?'Predator A':'Predator B',x+20,35,15,white);txt(x===15?'Prey A':'Prey B',x+34,93,15,white);arrow(x+60,70,x+60,47);
    }
    arrow(200,70,129,47);arrow(132,128,82,106);arrow(187,128,235,106);box(105,130,109,30,leaf);txt('Rice',144,151,15,white);
  });
  green(62,'Water movement','Rain enters soil, roots take up water and water leaves the leaves for the air.','',p=>{
    cloud(p,49,26,true);p.arrow(50,78,50,134,blue);p.arrow(58,138,134,138,blue);p.arrow(157,114,157,60,blue);p.arrow(200,54,259,18,blue);p.txt('Air',269,23);p.txt('Soil',266,145);
  });
  sheet(63,'Posts about a Philippine species',['#Post A','"This species is endangered."','#Post B','"The same species is not endangered."']);
  diagram(64,'Wetland observations','Native plants become crowded as the invasive plant spreads.','An invasive plant spreads rapidly in the wetland.',({box,txt,oval,path})=>{
    for(let i of [0,1]){
      const x=6+156*i;box(x,31,150,94,sea);txt(i?'Later':'Earlier',x+41,22);
      for(let k=0;k<6;k++){
        const u=x+16+k*23,invader=k<(i?5:1);
        path([[u,116],[u,74]],leaf,4);oval(u,70,10,invader?31:14,invader?rust:teal);
      }
    }
    box(32,139,17,17,teal);txt('Native',55,153);box(159,139,17,17,rust);txt('Invasive',182,153);
  });
  diagram(65,'Growing lettuce','Three lettuce plants with bare roots in nutrient water and no soil','The grower supplies nutrients through carefully managed water without soil.',({box,plant,oval,txt})=>{
    box(15,86,290,71,navy);box(19,94,282,59,sea);
    for(let x of [65,160,252]){plant(x,86,1.12);for(let i of [-1,1])oval(x+i*12,54,19,24,leaf);oval(x,49,13,29,lime)}
    txt('Nutrient solution',92,148);
  });
  diagram(66,'Box moving steadily','A box pushed to the right along a level floor at constant velocity','',p=>{
    p.box(0,133,320,32,stone);p.box(113,64,95,69,earth);p.personAt(43,60);p.path('42,100 24,130',navy,8);p.path('42,100 67,130',navy,8);p.path('49,84 111,84',skin,7);
    p.arrow(115,42,273,42);p.txt('Constant velocity',131,26);
  });
  diagram(67,'The bus stops suddenly','Passengers tend to move forward as the bus stops.','',p=>vehicle(p,true));
  diagram(68,'Tricycle route','3 km east from the start, then 3 km west to the start','',({txt,arrow,disc})=>{
    disc(31,81,10,navy);disc(288,81,10,navy);arrow(31,62,288,62,teal,4);arrow(288,100,31,100,rust,4);
    txt('1. East, 3 km',109,44);txt('2. West, 3 km',108,126);txt('Start / finish',8,152);
  });
  diagram(69,'Two empty carts','Equal rightward net forces on a lighter and a heavier empty cart','',p=>{
    for(let x of [80,237]){cart(p,x,109);p.arrow(x-48,42,x+48,42,rust,4);p.txt('Same force',x-41,25);p.txt(x===80?'Less mass':'More mass',x-40,151)}
  });
  diagram(70,'Water in a heated pot','Hotter water rises while cooler water sinks.','',p=>pot(p,false));
  diagram(71,'Box on a level floor','20 N horizontal push and 3 m displacement, both to the right','The worker applies a constant force.',({box,arrow,txt})=>{
    box(0,106,320,5,stone);box(38,39,69,67,earth);box(232,39,69,67,earth);
    txt('Start',54,27);txt('End',252,27);
    arrow(108,66,216,66,rust,5);txt('20 N',144,48);arrow(72,129,266,129);txt('3 m',154,152);
  });
  diagram(72,'Damaged extension cord','The outer covering is split, exposing metal conductors.','',({path,box,txt})=>{
    path('5,40 40,80 118,80',navy,26);path('198,80 266,80 314,113',navy,26);
    path('118,73 145,65 175,74 199,74',earth,6);path('118,86 140,91 186,85 199,86',rust,6);
    txt('Exposed wires',110,143);path('163,95 163,123');
  });
  diagram(74,'X-ray image  /  Schematic','Light forearm bones against darker soft tissue on a dark background','A hospital checks for a possible fracture.',({box,poly,path,disc})=>{
    box(0,0,320,165,navy);poly('94,0 224,0 191,140 200,165 108,165 114,140',stone);
    for(let x of [133,178]){path([[x,0],[x+(x===133?7:-7),122]],white,14);disc(x,118,12,white);disc(x,11,14,white)}
    for(let x of [128,150,172])disc(x,146,9,sky);
  });
  diagram(75,'New crust forms','Two plates move apart. Magma rises between them.','',p=>plates(p,true));
  function map(p,n){
    const {poly,path,txt,disc,box}=p;
    box(0,0,320,165,sea);
    if(n===116){
      path('56,5 91,54 103,99 86,159',navy,7);
      for(let [x,y] of [[134,23],[168,60],[180,101],[167,142]]){
        p.oval(x,y,22,16,leaf);poly([[x-11,y+6],[x,y-10],[x+11,y+6]],rust);
      }
      txt('Deep',9,77);txt('trench',9,96);txt('Active',220,58);txt('volcanoes',215,76);txt('Island arc',216,124);return;
    }
    poly('0,0 222,0 251,40 230,75 269,107 219,165 0,165',cream);
    path('99,0 143,53 130,96 180,165',rust,4);txt('Active fault',9,25,14);
    if(n===76){
      path('265,0 287,50 279,110 296,165',navy,4);
      for(let [x,y] of [[99,8],[118,17],[115,32],[144,42],[136,57],[145,71],[122,85],[132,95],[151,107],[148,122],[164,131],[181,151],[273,8],[274,25],[292,51],[273,76],[285,86],[281,107],[282,120],[299,144]])disc(x,y,4,blue);
      disc(15,146,4,blue);txt('Epicenter',26,151,14);txt('Plate',198,28,13);txt('boundary',198,45,13);path('259,41 280,42');
    }else{
      for(let x of [39,92])houses(p,x,105);txt('Community',17,131);
    }
  }
  diagram(76,'Earthquake map  /  Model','Epicenter dots near an active fault and a plate boundary.','Classroom map only. Locations are illustrative.',p=>map(p,76));
  function lateral({box,arrow,path,txt}){
    box(13,11,146,143,teal);box(162,11,145,143,stone);
    path('13,64 158,64',gold,8);path('163,104 307,104',gold,8);
    arrow(109,131,109,31,white,5);arrow(210,31,210,131,white,5);txt('A',29,40,16,white);txt('B',273,40,16,white);
  }
  diagram(77,'Fault viewed from above','Two blocks slide horizontally in opposite directions parallel to the fault.','',lateral);
  diagram(78,'Layers below the surface','Rigid lithosphere above slowly deforming asthenosphere','Deformation happens over long periods.',({box,txt,path})=>{
    box(0,8,320,54,stone);txt('Rigid lithosphere',92,42,16,white);
    box(0,62,320,99,cream);txt('Asthenosphere',98,92,16);txt('Slow deformation',92,116);
    path('0,140 48,131 118,142 195,132 242,143 320,134',earth,3);
  });
  diagram(79,'New moon alignment','Sun, Moon and Earth approximately in line, with the Moon between Sun and Earth','Not to scale.',({box,disc,txt,poly})=>{
    box(0,0,320,165,navy);disc(54,74,38,gold);disc(166,74,10,white);disc(264,74,26,sea);
    poly('247,56 265,54 273,64 266,75 278,82 268,96 257,83 258,72 244,70',leaf);
    txt('Sun',39,139,16,white);txt('Moon',145,139,16,white);txt('Earth',243,139,16,white);
  });
  sheet(80,'Coastal town planning',['#Goal 1','Reduce the town’s contribution to global warming.','#Goal 2','Adapt to possible flooding.']);

  // Set C
  table(81,'Table length in meters',['Group','Readings (m)'],[['A','1.20 repeatedly'],['B','1.10, 1.20, 1.30']],'Both report 1.20 m. Verified reference length: 1.25 m.');
  diagram(82,'Transfer without spilling','Liquid from a tall glass in a wide bowl. No liquid is lost.','',({glass,txt,poly,arrow,path})=>{
    glass(23,13,56,105,sea,.7);arrow(92,72,147,72);
    poly('153,72 308,72 281,122 180,122',white);
    poly('161,87 300,87 281,122 180,122',sea);
    path('153,72 180,122 281,122 308,72',navy,3);txt('Tall glass',18,146);txt('Wide bowl',190,146);
  });
  diagram(83,'Cold drinking glass','Droplets on the outside of a cold glass without leaks','The glass does not leak.',({glass,disc,path,txt})=>{
    glass(67,12,101,135);
    for(let [x,y] of [[62,72],[62,116],[174,86],[174,57],[174,125]])disc(x,y,5,blue);
    path('180,86 210,86');txt('Outside',219,79);txt('droplets',219,98);
  });
  tiles(84,'One period  /  Excerpt',[[31,9,'B','5'],[119,9,'C','6'],[207,9,'N','7']],'Atomic numbers increase from boron 5 through carbon 6 to nitrogen 7');
  table(85,'Neutral atom',['Particle','Count'],[['Protons','8'],['Electrons','?']]);
  diagram(86,'Ion symbols','Magnesium ion with charge plus two and chloride ion with charge minus one','Symbols only. Determine the ratio needed for a neutral compound.',({box,txt})=>{
    box(12,12,141,107,white);box(166,12,141,107,white);txt('Mg',48,68,32);txt('2+',97,46,19);txt('Cl',213,68,32);txt('-',248,46,24);txt('Magnesium',40,101);txt('Chloride',206,101);
  },132);
  diagram(87,'Water molecule','One oxygen bonded to two hydrogen atoms. Electron arrangement not shown.','',({path,disc,txt})=>{
    path('84,114 160,55 236,114',stone,12);disc(160,55,38,rust);txt('O',150,64,25,white);
    for(let x of [84,236]){disc(x,114,25,navy);txt('H',x-9,122,22,white)}
  });
  diagram(88,'Electrical wire','Copper strands inside an insulating cover','',({box,path,txt})=>{
    box(9,57,169,44,blue);for(let i=0;i<5;i++)path([[178,63+i*8],[221,63+i*8],[294,50+i*14]],earth,6);
    txt('Cover',55,34);path('81,39 81,54');txt('Copper',222,143);path('245,115 245,126');
  });
  diagram(89,'Mixing sugar and water','Sugar added to water dissolves. No solid remains.','',({glass,txt,box,arrow})=>{
    glass(90,26,69,98);glass(220,26,69,98);box(23,64,31,30,white);box(23,94,31,3,stone);
    txt('Sugar',18,149);txt('+',61,85,20);txt('Water',102,149);arrow(170,80,209,80);txt('Dissolved',217,149);
  });
  litmus(90,'Calamansi juice','Blue','Red');
  diagram(91,'Baking soda and vinegar','Many bubbles appear as the substances react','',({glass,oval})=>{
    glass(94,34,132,117,sea,.73);
    for(let i=0;i<22;i++)oval(107+i*41%105,15+i*23%120,4+i%5,4+i%5,white,blue);
  });
  diagram(92,'Paper burning in air','A sheet of paper burning, giving off heat and light','',({poly,txt,path})=>{
    poly('34,67 176,67 210,138 68,138',white);for(let i=0;i<4;i++)path([[62+i*6,81+i*13],[134+i*6,81+i*13]],stone);
    poly('159,133 130,81 158,98 156,41 180,69 201,15 224,86 243,67 228,132',rust);
    poly('174,133 161,107 183,111 202,63 214,133',gold);txt('Heat',241,34);txt('Light',257,84);
  });
  diagram(93,'Coastal forest','Mangrove trees with roots, fish, crab, soil, water and sunlight together','',p=>{
    grove(p,93);fish(p,104,119);fish(p,182,100);
    p.oval(276,137,14,8,rust);for(let k of [-1,1]){
      for(let j of [0,1,2])p.path([[276+k*10,136+j*3],[276+k*(23-j*2),140+j*4]],rust,2);
      p.path([[276+k*9,133],[276+k*20,117]],rust,3);p.disc(276+k*20,117,6,rust);
    }
    p.txt('Soil',14,160,14,white);p.txt('Water',256,92,14);
  });
  diagram(94,'Leaf cell  /  Before removal','Intact leaf cell with chloroplasts around the edge','Thought experiment: remove the chloroplasts from a healthy leaf cell.',p=>cell(p,true));
  diagram(95,'Skin repair','A gap in the skin closes as cells divide and replace damaged cells.','Cells divide to replace damaged cells.',({box,disc,txt,arrow})=>{
    for(let i of [0,1]){
      for(let j=0;j<3;j++)for(let k=0;k<5;k++){
        if(!i&&j<2&&k===2)continue;
        let x=9+183*i+24*k,y=44+j*24;box(x,y,22,22,skin);disc(x+11,y+11,5,earth);
      }
      txt(i?'Later':'Cut',54+i*178,141);
    }
    arrow(134,77,186,77);
  });
  diagram(97,'Urinary system','Two kidneys connect by ureters to the bladder, with the urethra below.','',({oval,path,txt,poly})=>{
    for(let k of [-1,1]){
      let x=132+k*55;
      oval(x,43,23,33,rust);oval(x-k*19,46,10,14,sky);
      path([[x-k*14,48],[x-k*23,63],[132+k*27,118],[132+k*16,139]],earth,4);
    }
    oval(132,148,33,25,skin,earth);path('132,171 132,197',earth,6);
    txt('Kidneys',225,31);path('205,25 221,25');txt('Ureters',224,93);path('162,88 220,88');
    txt('Bladder',221,151);path('166,145 217,145');txt('Urethra',218,194);path('137,188 213,188');
  },208);
  green(98,'Hot afternoon','A young plant with intact but drooping leaves in sunlight','The leaves are intact, but the young plant wilts.',({sun})=>sun(52,38));
  cross(99,'Tt x Tt',['T','t'],['T','t'],'Complete dominance. Short plants have genotype tt.');
  table(100,'DNA comparison',['Cells','DNA change'],[['Skin cell','Present'],['Reproductive cells','Absent']]);
  diagram(101,'Rice field','Grass to grasshopper to frog. Arrows point to the eater.','Arrows point to the eater.',({path,oval,poly,txt,disc,arrow})=>{
    for(let x of [25,40,55])poly([[x,107],[x-10,46],[x+3,75],[x+16,35],[x+6,107]],leaf);
    arrow(72,80,114,80);arrow(198,80,233,80);
    oval(152,80,26,10,teal);disc(176,74,11,leaf);disc(180,71,2,navy);path('154,84 139,58 121,102 134,102',teal,4);path('167,82 175,100 185,100',teal,3);
    oval(270,87,25,20,leaf);oval(282,71,21,14,teal);disc(288,59,6,white);disc(289,58,3,navy);path('257,83 242,99 261,107 279,107',teal,6);
    txt('Grass',19,139);txt('Grasshopper',106,139);txt('Frog',258,139);
  });
  for(const n of [103,104])green(n,n===103?'Leaf exchange in daylight':'Plant inputs and products',n===103?'Carbon dioxide enters the leaves. Oxygen leaves.':'Light, carbon dioxide and water enter. Glucose and oxygen are products.','',p=>{
    exchange(p,n===104);p.arrow(194,53,266,34,teal);p.txt('Oxygen',230,23);
    if(n===104){p.arrow(197,83,267,93,teal);p.txt('Glucose',222,113)}
  });
  diagram(105,'Coastal change','Most mangroves have been cut to extend a parking area.','The community cleared most of its mangroves to widen the parking area.',p=>{
    grove(p,105);p.box(100,10,215,94,stone);
    for(let x of [116,176,236,296])p.box(x,31,3,63,white);
    p.txt('Parking',173,27,15,white);for(let x of [139,213])p.box(x,107,13,36,earth);
  });
  diagram(106,'Pond observation','A crowded fish pond. Oxygen levels fall and fish begin to die.','After too many fish were added, oxygen levels fell and fish began dying.',p=>pond(p,true));
  diagram(107,'Horizontal forces','A cart with a forward push of 50 N and backward friction of 20 N. Arrow lengths are proportional.','',p=>{
    cart(p,144,98);p.arrow(188,70,308,70,teal,4);p.arrow(99,101,51,101,rust,4);
    p.txt('Push: 50 N',215,49);p.txt('Friction: 20 N',10,137);p.txt('Forward',203,117);p.arrow(209,132,284,132);
  });
  diagram(108,'A kick','A resting soccer ball begins rolling after contact with a foot.','',({box,disc,poly,txt,arrow})=>{
    box(0,122,320,43,leaf);poly('32,35 57,29 73,84 109,98 108,117 46,117',navy);
    for(let x of [137,264]){disc(x,95,28,white);poly([[x,81],[x+13,91],[x+8,106],[x-8,106],[x-13,91]],navy)}
    arrow(175,95,227,95);txt('At rest',112,48);txt('Rolling',240,48);
  });
  diagram(109,'One full lap','A circular track with start and finish at the same line. One lap is 400 m.','',({disc,path,arrow,txt})=>{
    disc(126,83,78,earth);disc(126,83,57,mint);path('126,7 126,26',white,4);arrow(153,19,189,19);txt('Start and',210,28);txt('finish',210,46);txt('400 m',102,89,16);
  });
  diagram(110,'Trolley in motion','A 4 kg trolley moving in the direction of a constant net force of 12 N.','The constant net force acts along the motion.',p=>{
    cart(p,94,109);p.txt('4 kg',79,99,16,white);p.arrow(141,92,292,92,teal,5);p.txt('Net force: 12 N',157,71);
  });
  diagram(111,'Hot soup','A metal spoon rests in hot soup. Its handle becomes hot.','The metal handle gets hot after one end stays in the soup.',({oval,path,poly,txt})=>{
    poly('23,84 218,84 185,147 59,147',teal);oval(120,84,98,20,white);oval(120,85,92,16,gold);
    path('122,85 272,23',stone,10);oval(121,86,24,9,stone);txt('Metal spoon',210,120);path('240,101 240,46');
  });
  diagram(112,'Stretched rubber band','Two hands hold the band stretched and still.','The band is held still before release.',({oval,box,path})=>{
    for(let x of [44,276]){oval(x,99,29,23,skin);oval(x,68,10,34,skin)}
    path('44,54 276,54 276,71 44,71 44,54',rust,4);
  });
  diagram(113,'Before cleaning','A blender connected to a wall outlet. Cleaning is about to begin.','The owner is about to clean the blades while the blender is still plugged in.',({box,path,poly,txt,disc})=>{
    box(32,107,100,42,teal);disc(82,128,9,white);poly('31,24 133,24 113,105 51,105',sea);
    box(26,15,112,11,stone);path('59,87 82,100 105,87',navy,4);box(240,24,53,67,white);
    box(249,46,33,23,navy);path('131,132 196,132 226,58 262,58',navy,5);txt('Plug',252,111);
  });
  diagram(114,'Electric power network','Power plant connected by lines through a substation to homes.','',p=>{
    p.box(8,81,64,46,stone);p.box(17,41,16,43,stone);p.box(45,53,17,39,stone);
    p.box(137,77,55,50,teal);p.path('69,86 104,49 149,84 177,84 224,47 278,86',navy);
    for(let x of [104,224]){p.box(x-2,47,4,80,earth);p.box(x-12,48,24,4,earth)}
    houses(p,279,127);p.txt('Power plant',4,149,14);p.txt('Substation',125,149,14);p.txt('Homes',253,149,14);
  });
  diagram(115,'Plates viewed from above','Two plates slide horizontally past each other.','',lateral);
  diagram(116,'Coastal map  /  Model','A curved line of volcanic islands runs beside a deep ocean trench.','Schematic view, not to scale.',p=>map(p,116));
  diagram(117,'Geological map  /  Model','Community close to a mapped active fault.','Classroom illustration of an official map scenario. Do not use for site planning.',p=>map(p,117));
  diagram(118,'Same earthquake','Buildings in two towns show different degrees of damage.','One town experienced more damage than the other.',p=>{
    for(let x of [28,83,204,265])houses(p,x,109);
    p.path('204,61 198,80 212,86 205,107',navy,3);p.path('254,74 265,86 260,99 269,109',navy,3);
    p.txt('Town A',35,141);p.txt('Town B',207,141);
  });
  diagram(119,'Tide observations','Two high tides and two low tides over approximately one day. No heights were recorded in the question.','About one day. Event order only, without measured times or heights.',({box,txt,arrow})=>{
    for(let i=0;i<4;i++){
      let x=7+i*79;box(x,38,65,60,i%2?navy:teal);txt(i%2?'Low':'High',x+15,64,15,white);txt('tide',x+18,83,15,white);
    }
    arrow(10,122,307,122);
  },140);
  diagram(120,'Weather advisory  /  Sample','Southwest monsoon carries moist air and heavy rain to parts of the Philippines.','The southwest monsoon is bringing moist air and heavy rain to parts of the Philippines.',p=>{
    cloud(p,204,42,true);cloud(p,257,59,true);houses(p,230,151);p.arrow(21,143,142,31,teal,5);p.txt('SW',9,111);p.txt('Moist air',68,135);
  });
  // Keep the old stimulus available for saved attempts.
  const previous=figures.get('LS2-JHS-119');
  add(119,196,"In one lunar day, a village records two high tides of nearly equal height and two low tides of nearly equal height.",g=>{
    const text=(value,x,y,bold=false)=>g.label(value,x,y,14,bold,navy);
    const heading=(g,title)=>{
      g.box(0,0,320,196,'#eef6fb');
      g.box(0,0,320,34,navy);
      g.label(title,12,23,16,true,white);
    };
    heading(g,'Tides over one lunar day');
    const wave=[];
    // Four alternating half-waves. Heights are relative, not measurements.
    for(let i=0;i<=96;i++){
      const t=(i%24)/24, part=Math.floor(i/24);
      const start=part===0?10:83+(part-1)*76;
      wave.push([start+(part===0?73:76)*t,92+(part%2?1:-1)*152*t*(1-t)]);
    }
    shape(g,[...wave,[311,144],[10,144]],'#bcdfef');
    line(g,wave,'#14628b',3);
    text('High',30,49);text('High',180,49);
    text('Low',105,120);text('Low',257,120);
    text('The two highs are nearly equal.',12,164);
    text('The two lows are nearly equal.',12,184);
  });
  figures.get('LS2-JHS-119').previous={stimulus:"A coastal village records two high tides and two low tides over approximately one day.",figure:previous};
  return figures;
})();

// Set D, items 121–160. Other items use the bank stimulus directly.
(function(){
const navy='#143653',teal='#087263',sky='#eaf4fa',gold='#ffcc66',rust='#aa4626',mint='#d4f0e6',white='#ffffff',slate='#4c6272'
function draw(n,g,v,ht){
 const B=(x,y,w,h,c=white)=>g.box(x,y,w,h,c)
 const T=(s,x,y,z=14,b=false,c=navy)=>g.label(s,x,y,z,b,c)
 const L=(p,c=navy,w=2)=>g.path(p,{stroke:c,weight:w})
 const F=(p,c)=>g.path(p,{fill:c,closed:true})
 const O=(x,y,r,c,w=r)=>F(Array.from({length:30},(_,i)=>[x+w*Math.cos(i*Math.PI/15),y+r*Math.sin(i*Math.PI/15)]),c)
 const A=(x,y,a,b,c=teal,w=3)=>{let t=Math.atan2(b-y,a-x);L([[x,y],[a-6*Math.cos(t),b-6*Math.sin(t)]],c,w);F([[a,b],...[.52,-.52].map(d=>[a-10*Math.cos(t+d),b-10*Math.sin(t+d)])],c)}
 const title=(s,h)=>{B(0,0,320,h,sky);B(0,0,320,34,navy);T(s,12,23,16,true,white)}
 if(n===2){
 title('Carbon flow in a pasture',239)
 B(46,45,228,36,white);T('Carbon dioxide in the air',65,68,15,true)
 A(91,85,63,143);A(104,172,196,172);A(246,131,217,85)
 ;[[60,104],[151,148],[256,99]].forEach(([x,y],i)=>{O(x,y,12,navy);T(String(i+1),x-4,y+5,14,true,white)})
 B(20,192,82,6,'#855434')
 for(let x=26;x<96;x+=10){F([[x,192],[x-7,149+x%13],[x+3,170],[x+11,146+x%12],[x+5,192]],x%3?teal:'#508539')}
 const fur='#99502f'
 for(let x of [216,223,257,265])L([[x,166],[x-3,194]],fur,5)
 O(239,163,18,fur,34);L([[261,166],[273,142]],fur,14)
 L([[211,160],[202,148]],fur,5);L([[274,139],[264,124]],navy,3);L([[282,140],[277,124]],navy,3)
 O(280,144,12,fur,15);F([[273,140],[256,132],[264,143]],fur);O(285,141,2,navy);O(291,150,5,'#eab386',8)
 T('Grass',40,220,16,true);T('Goat',231,220,16,true)
 }
 if(n===3){
 title('Philippine species records',235)
 ;[['Philippine eagle','Pithecophaga jefferyi','DENR • 2019','CR'],['Almaciga tree','Agathis philippinensis','Bulacan plan • DENR 2017','VU']].forEach(([a,b,c,d],i)=>{
 let y=44+i*75;B(10,y,300,68);T(a,20,y+20,16,true);T(b,20,y+40,14);T(c,20,y+57,13,false,slate);B(246,y+13,50,40,mint);T(d,257,y+39,18,true,teal)})
 T('CR   Critically Endangered',16,206,14,true);T('VU   Vulnerable',16,225,14,true)
 }
 if(n===4){
 title('Thermoelectric generator',267)
 B(10,44,300,67);T('Science digest  /  NASA',18,64,14,true)
 T('A temperature difference across the',18,84);T('joined materials produces a voltage.',18,101)
 B(16,125,135,48,rust);B(169,125,135,48,teal)
 T('Hot side',45,155,16,true,white);T('Cooler side',192,155,16,true,white)
 T('These are the two sides of a generator',14,201,14)
 T('made of different materials. A lamp is',14,222,14)
 T('connected to the generator.',14,243,14)
 }
 if(n===5){
 title('Volunteer tasks • Same box',264)
 ;['Stuck box','Held still','Lifted up','Carried level'].forEach((s,i)=>{
 let x=9+153*(i%2),y=43+109*Math.floor(i/2)
 B(x,y,148,103);T(s,x+12,y+19,14,true)
 B(x+31,y+45,38,30,'#c88748');B(x+46,y+45,8,30,'#ffdda0')
 if(i===0){B(x+69,y+34,6,50,slate);A(x+5,y+59,x+30,y+59,rust)}
 else A(x+50,y+81,x+50,y+36,rust)
 if(i<2)T('At rest',x+80,y+63,13)
 if(i===2)A(x+108,y+78,x+108,y+34)
 if(i===3)A(x+84,y+60,x+135,y+60)
 T('Force',x+27,y+96,12,true,rust);if(i>=2)T('Motion',x+85,y+96,12,true,teal)})
 }
 if(n===6){
 title('Community water service',239)
 L([[16,209],[303,209]],slate,3)
 B(10,50,71,34);T('Grid',30,72,15,true)
 L([[47,84],[47,174]],navy,3)
 L([[46,110],[37,126],[53,126],[44,143]],rust,3)
 B(20,172,56,27,teal);O(63,185,15,'#31628a');O(63,185,7,sky)
 L([[63,205],[63,199]],'#2877a6',6);T('Well',9,228,13);T('Pump',73,193,14,true)
 L([[78,178],[95,178],[95,60],[137,60]],'#2877a6',5);A(95,147,95,109,navy)
 B(137,54,83,66,navy);B(141,58,75,57,white);B(141,72,75,43,'#99d6ed');T('Tank',160,97,16,true)
 for(let x of [143,207])B(x,120,6,89,slate)
 L([[220,99],[263,99],[263,146],[283,146],[283,155]],'#2877a6',5);A(263,108,263,136,navy)
 T('Tap',273,133,13,true);F([[266,175],[299,175],[294,207],[271,207]],teal)
 T('Gravity flow',226,81,13);T('Bucket',260,227,13)
 }
 if(n<=8)return
 const card=(s,x,y,w,c=white)=>{B(x,y,w,35,c);T(s,x+7,y+23,14,true)}
 const row=(s,y)=>{let x=8;for(let [t,w] of s){card(t,x,y,w);x+=w+20;if(x<295)A(x-18,y+18,x-2,y+18)}}
 if(!v.startsWith('@')){
  const [caption,...lines]=v.split(';')
  title(caption,ht)
  const rows=lines.map(l=>l.split(','))
  const widths=rows[0].map((_,j)=>Math.max(...rows.map(r=>r[j].length))+3)
  const sum=widths.reduce((x,y)=>x+y)
  rows.forEach((r,k)=>{
   let x=5
   r.forEach((val,j)=>{
    let w=310*widths[j]/sum
    B(x,40+37*k,w-1,36,k===0?teal:k%2?white:mint)
    T(val,x+5,63+37*k,Math.min(14,(w-9)/(.57*val.length)),k===0||!j,k?navy:white)
    x+=w
   })
  })
  return
 }
 switch(n){
 case 10:
 title('Sealed pouch of oil • No air inside',ht)
 for(const [x,y,w,h,t] of [[14,112,141,36,'Lying flat'],[202,65,59,92,'Hanging']]){
 let points=[[x+9,y],[x+w-9,y],[x+w,y+h-10],[x+w-9,y+h],[x+9,y+h],[x,y+h-10]]
 F(points,'#ffd375');L([...points,points[0]],navy,2)
 L([[x+10,y+5],[x+w-10,y+5]],navy,2)
 T(t,x+1,180,14,true)
 }
 T('Same amount and volume of oil',37,206,15)
 break
 case 22:
 title('Food pathway',ht)
 row([['Mouth',76],['Esophagus',105],['Stomach',81]],53)
 A(266,91,266,132);card('X',238,135,55,mint);A(235,153,180,153);card('Large intestine',30,135,146)
 break
 case 26:
 title('Garden • Arrows point to eaters',ht)
 card('Plants',8,99,62);card('Aphids',89,53,100);card('Caterpillars',89,139,100)
 card('Ladybugs',225,53,88);card('Birds',225,139,88)
 A(71,108,88,71);A(71,123,88,155);A(190,71,223,71)
 A(190,157,223,157);A(183,90,229,137)
 T('Shrubs where birds nested were cleared.',10,204,14)
 break
 case 31:
 title('Crate on a level floor',ht)
 B(135,92,57,53,'#daac6e');L([[12,146],[308,146]],slate,3)
 A(134,118,16,118);A(193,118,233,118,rust)
 T('Pull 45 N',28,97,15,true);T('Friction 15 N',200,97,15,true)
 T('Only horizontal forces are shown.',21,185,15)
 break
 case 35:
 title('Ocean floor • Cross section',ht)
 B(0,35,320,100,'#b6e0ee')
 F([[0,110],[109,110],[157,78],[157,150],[0,150]],'#b78354')
 F([[163,78],[211,110],[320,110],[320,150],[163,150]],'#b78354')
 A(120,129,22,129,white,4);A(200,129,298,129,white,4)
 T('Ridge',139,58,14,true);L([[160,61],[160,76]],navy)
 T('Oceanic plate',17,174,14,true);T('Oceanic plate',207,174,14,true)
 T('Arrows show plate motion.',62,204,14)
 break
 case 36:
 title('Earthquake records • Model map',ht)
 B(10,44,300,130,white)
 L([[57,166],[135,96],[265,51]],navy,3)
 for(let [x,y] of [[62,148],[94,142],[104,113],[142,106],[172,75],[196,86],[243,52],[281,144]])O(x,y,5,rust)
 A(30,86,30,63,navy);T('N',24,60,13,true)
 L([[19,195],[50,195]],navy,3);T('Fault',59,200,14,true)
 O(162,195,5,rust);T('Epicenter',176,200,14,true)
 break
 case 38:
 title('View from above • Not to scale',ht)
 L([[42,102],[280,102]],slate,2)
 O(46,102,32,gold);O(183,102,22,teal);O(280,102,11,slate)
 T('Sun',32,162,16,true);T('Earth',164,162,16,true);T('Moon',260,162,16,true)
 break
 default:throw Error(n)
 }
}
const illustrations = {
  "2": {
    "height": 239,
    "description": "Carbon flow. Arrow 1 goes from carbon dioxide in the air to grass. Arrow 2 goes from grass to a goat that eats it. Arrow 3 goes from the goat back to carbon dioxide in the air."
  },
  "3": {
    "height": 235,
    "description": "Classroom digest of Philippine records. Philippine eagle (Pithecophaga jefferyi) — CR, DENR 2019. Almaciga (Agathis philippinensis) — VU, Bulacan plan citing DENR 2017. CR means Critically Endangered. VU means Vulnerable."
  },
  "4": {
    "height": 267,
    "description": "Science digest adapted from NASA. A thermoelectric generator has junctions between different materials. A temperature difference across the joined materials produces a voltage. The device is connected to a lamp."
  },
  "5": {
    "height": 264,
    "description": "At the learning center, four volunteers handle a box. One pushes against a stuck box. One holds it still. One lifts it. One supports it from below while walking on level ground at a constant height."
  },
  "6": {
    "height": 239,
    "description": "A diagram connects the grid to a pump, a well to the pump and the pump to a raised tank. Gravity carries water down from the tank to a tap above a bucket."
  },
  "10": {
    "height": 222,
    "description": "A sealed pouch holds cooking oil without air bubbles. It lies flat on a table and bulges at the bottom when hung up. The amount and volume of oil stay the same."
  },
  "13": {
    "height": 194,
    "description": "Two neutral atoms. Particle count Protons, Atom R 8, Atom S 8. Particle count Neutrons, Atom R 8, Atom S 10. Particle count Electrons, Atom R 8, Atom S 8.",
    "table": "Two neutral atoms;Particle count,Atom R,Atom S;Protons,8,8;Neutrons,8,10;Electrons,8,8"
  },
  "20": {
    "height": 231,
    "description": "Microscope observations. Structure Nucleus, Sample P Present, Sample Q Present. Structure Cell membrane, Sample P Present, Sample Q Present. Structure Cytoplasm, Sample P Present, Sample Q Present. Structure Chloroplasts, Sample P Present, Sample Q Absent.",
    "table": "Microscope observations;Structure,Sample P,Sample Q;Nucleus,Present,Present;Cell membrane,Present,Present;Cytoplasm,Present,Present;Chloroplasts,Present,Absent"
  },
  "22": {
    "height": 222,
    "description": "Food moves from the mouth to the esophagus, then to the stomach, through X and into the large intestine."
  },
  "26": {
    "height": 222,
    "description": "Garden vegetables feed aphids and caterpillars. Small birds eat both insects. Ladybugs also eat aphids. Birds decline after nesting shrubs are cleared."
  },
  "31": {
    "height": 222,
    "description": "On a level floor, a crate experiences a 45 N pull to the left and 15 N of friction to the right. These are the only horizontal forces."
  },
  "35": {
    "height": 222,
    "description": "A model shows a ridge between two oceanic plates. The arrow on the left plate points left and the arrow on the right plate points right."
  },
  "36": {
    "height": 222,
    "description": "A fault crosses a model map from southwest to northeast. Seven dots form a band along that diagonal. One dot lies far to the east. Each dot marks an earthquake epicenter."
  },
  "37": {
    "height": 231,
    "description": "Same earthquake. Observation Distance to fault, Site K 8 km, Site L 8 km. Observation Ground, Site K Rock, Site L Soft soil. Observation Building type, Site K Same, Site L Same. Observation Damage, Site K Minor, Site L Major.",
    "table": "Same earthquake;Observation,Site K,Site L;Distance to fault,8 km,8 km;Ground,Rock,Soft soil;Building type,Same,Same;Damage,Minor,Major"
  },
  "38": {
    "height": 222,
    "description": "In a model viewed from above, the Sun, Earth and Moon are in a straight line with Earth between the Sun and Moon."
  },
  "39": {
    "height": 194,
    "description": "June rainfall during El Niño. Town P, Usual June 200 mm, This June 120 mm. Town Q, Usual June 100 mm, This June 90 mm. Town R, Usual June 150 mm, This June 150 mm.",
    "table": "June rainfall during El Niño;Town,Usual June,This June;P,200 mm,120 mm;Q,100 mm,90 mm;R,150 mm,150 mm"
  }
};
for(const [position,figure] of Object.entries(illustrations)){
 const n=Number(position);
 const {height,description,table='@'}=figure;
 globalThis.ls2ScienceFigures.set('LS2-JHS-'+(120+n),{
  width:320,height,description,draw:g=>draw(n,g,table,height)
 });
}
})();
