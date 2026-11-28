/* A single continuous miniature. All heights are in storeys of 2 world units. */
(() => {
    if (!window.THREE) return;
    const T = window.THREE;
    const canvas = document.querySelector('#district');
    let renderer;
    try {
        renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' });
    } catch {
        return; // The illustrated floors and their accessible controls still work.
    }

    const scene = new T.Scene();
    renderer.setClearColor(0, 0);
    scene.fog = new T.Fog(0x28263d, 105, 220);
    const camera = new T.OrthographicCamera(-10, 10, 10, -10, 0.1, 160);
    const ambient = new T.HemisphereLight(0xe0eaff, 0xab91ac, 1.18);
    scene.add(ambient);
    const sun = new T.DirectionalLight(0xffca98, 1.25);
    sun.position.set(-12, 28, 16);
    scene.add(sun);

    const geometry = new T.BoxGeometry();
    const blocks = [];
    const hits = [];
    let seed = 239;
    function random() {
        seed = (1664525 * seed + 1013904223) >>> 0;
        return seed / 4294967296;
    }
    function box(x, y, z, w, h, d, color) {
        blocks.push({ x, y, z, w, h, d, color });
    }
    const windowColors = [0xffc776, 0xef995c, 0x90c1ad, 0x536269, 0x383e48];
    function tower(x, z, width, depth, levels, color) {
        const roof = levels * 2;
        const face = z + depth / 2;
        box(x, roof / 2, z, width, roof, depth, color);
        box(x, roof, z, width + 0.3, 0.25, depth + 0.3, 0xab9181);
        box(x - width * 0.22, roof + 0.65, z - 0.4, width * 0.37, 1.3, 2.2, 0x73717a);
        const tank = x + width * 0.22;
        box(tank, roof + 1.1, z, 1.35, 1.8, 1.35, 0x847873);
        for (const dy of [0.42, 1.25, 1.95]) box(tank, roof + dy, z, 1.43, 0.1, 1.43, 0xc3aba0);
        box(x, roof + 1.8, z - 1, 0.07, 3.6, 0.07, 0xb8aa98);
        for (const dy of [2.9, 3.45]) box(x, roof + dy, z - 1, 1.45, 0.055, 0.055, 0xc0aa9b);
        for (let n = 0; n < levels; n++) {
            const y = n * 2 + 1;
            box(x, y - 0.85, z, width + 0.17, 0.14, depth + 0.18, 0x827777);
            for (let wx = x - width / 2 + 0.87; wx < x + width / 2 - 0.45; wx += 1.63) {
                box(wx, y, face, 1.21, 1.15, 0.14, 0x333846);
                box(wx, y, face + 0.09, 0.98, 0.92, 0.08, windowColors[Math.floor(random()*5)]);
                box(wx, y, face + 0.16, 0.07, 1, 0.07, 0x534d52);
                if (random() < 0.48) {
                    box(wx + 0.18, y - 0.61, face + 0.24, 0.88, 0.38, 0.49, 0xb1a99b);
                    for (let k = 0; k < 3; k++) box(wx + 0.19, y - 0.71 + k * 0.09, face + 0.5, 0.63, 0.035, 0.02, 0x656767);
                } else {
                    box(wx, y - 0.55, face + 0.28, 1.45, 0.15, 0.65, 0x927b74);
                    box(wx, y - 0.14, face + 0.57, 1.42, 0.07, 0.07, 0x756863);
                    for (const dx of [-0.59, 0, 0.59]) box(wx+dx,y-0.34,face+0.57,0.05,0.43,0.05,0x73675f);
                }
            }
            for (let wz = z-depth/2+1; wz<face; wz+=1.6)
                box(x+width/2,y,wz,0.12,0.98,0.8,windowColors[Math.floor(random()*5)]);
        }
        box(x+width/2-0.25,roof/2,face+0.12,0.15,roof,0.18,0xb19b89);
    }

    tower(0, 0, 8, 5, 8, 0x71656c);
    // The pavement meets the shop threshold and the road runs beyond the frame.
    box(0, -0.22, 55, 260, 0.20, 118, 0x505563);
    box(0, -0.03, 0.95, 260, 0.30, 8.6, 0x998880);
    for (let x = -32; x <= 32; x += 1.2) {
        box(x, 0.008, 5.25, 1.18, 0.21, 0.16, 0xbfafa0);
        box(x, 0.122, 3.9, 0.016, 0.005, 2.5, 0x847771);
    }
    for (const z of [5.48, 5.69]) box(0, -0.113, z, 240, 0.01, 0.07, 0xe2ae52);
    for (let x = -48; x <= 48; x += 3.4) box(x, -0.11, 8.1, 1.7, 0.012, 0.11, 0xd0c7b6);
    for (let i = 0; i < 7; i++) box(-4.4, -0.11, 6.3 + i * 0.76, 1.5, 0.012, 0.36, 0xd9cbb4);

    // Opposite kerb and paving carry the street through the bottom of tall screens.
    box(0, -0.04, 65.25, 260, 0.16, 100, 0x817778);
    box(0, 0.04, 15.25, 260, 0.08, 0.18, 0xb5a399);
    for (let row = 0; row < 42; row++) {
        const z = 15.45 + row * 1.85;
        box(0, 0.043, z, 160, 0.005, 0.028, 0x70686c);
        for (let x = -16; x < 48; x += 3.6) {
            box(x + (row % 2) * 1.8, 0.043, z + 0.925, 0.024, 0.005, 1.85, 0x70686c);
        }
    }
    // A miniature cream-and-red double-decker in the lane across from the cats.
    const busX = 3.3, busZ = 12.7;
    const roadY = -0.12;
    function busPart(x, y, z, w, h, d, color) {
        box(busX + x, roadY + y, busZ + z, w, h, d, color);
    }
    busPart(0, 0.012, 0, 2.63, 0.014, 0.83, 0x393b45);
    busPart(0, 0.48, 0, 2.7, 0.55, 0.79, 0xb9433e);
    busPart(0, 0.90, 0, 2.7, 0.58, 0.79, 0xf0dbab);
    busPart(0, 1.21, 0, 2.6, 0.09, 0.78, 0xe6d0a4);
    const wheelMaterial = new T.MeshLambertMaterial({color: 0x292a32});
    for (const side of [-1, 1]) {
        for (let i = 0; i < 6; i++) {
            const x = -1.10 + i * 0.435;
            busPart(x, 0.97, side * 0.399, 0.35, 0.28, 0.023, 0x425968);
            busPart(x, 0.58, side * 0.399, 0.35, 0.23, 0.023, 0x526976);
        }
        for (const x of [-0.89, 0.90]) {
            const tyre = new T.Mesh(new T.CylinderGeometry(0.205, 0.205, 0.09, 10), wheelMaterial);
            tyre.rotation.x = Math.PI / 2;
            tyre.position.set(busX + x, roadY + 0.205, busZ + side * 0.385);
            scene.add(tyre);
            busPart(x, 0.205, side * 0.436, 0.14, 0.14, 0.025, 0xa29b8b);
        }
    }
    for (const z of [-0.2, 0.2]) {
        busPart(1.36, 0.96, z, 0.025, 0.27, 0.31, 0x415867);
        busPart(1.36, 0.52, z, 0.025, 0.23, 0.31, 0x415867);
        busPart(1.37, 0.32, z, 0.035, 0.07, 0.08, 0xffe5a2);
    }
    busPart(1.36, 0.73, 0, 0.035, 0.13, 0.59, 0x463e3b);
    busPart(1.38, 0.73, 0, 0.015, 0.035, 0.35, 0xffcb74);
    box(-3.95, 0.84, 5.0, 0.055, 1.45, 0.055, 0x665d5a);
    box(-3.95, 1.68, 5.0, 0.34, 0.34, 0.08, 0xab413f);
    box(-3.95, 1.69, 5.05, 0.25, 0.09, 0.02, 0xf0d6aa);
    for (let i=0;i<12;i++) box(-3.7+i*0.67,2.85,3.17,0.68,0.18,1.48,i%2?0xb96960:0xd6bda0);
    for (const x of [-3.75,3.75]) box(x,1.45,3.72,.13,2.9,.13,0x867268);

    // Visible side elevation: drainpipes, a ladder, drying laundry and cables.
    for (const z of [-1.95,-1.69]) box(4.15,7.9,z,.11,15.8,.11,0xad8878);
    for (const z of [.9,1.54]) box(4.29,8.8,z,.065,14.4,.065,0x99969a);
    for (let i=0;i<38;i++) box(4.29,1.72+i*.38,1.22,.07,.055,.7,0x9b9691);
    for (const y of [5,11,13]) {
        box(4.58,y,.1,1.16,.07,.07,0xbdac91);
        for (let i=0;i<3;i++) box(4.55+i*.2,y-.27,.1,.17,.53,.05,[0xb8ada5,0x869eac,0xc17f74][i]);
    }
    function cable(start, mid, end) {
        const curve=new T.QuadraticBezierCurve3(...[start,mid,end].map(p=>new T.Vector3(...p)));
        const wire=new T.Mesh(new T.TubeGeometry(curve,24,.023,4,false),new T.MeshBasicMaterial({color:0x24212a}));
        scene.add(wire);
    }
    cable([-3.9,16.8,2.65],[-1,14.9,3.4],[3.9,16.25,2.75]);
    cable([-4,12.6,3],[-2,10.3,3.55],[3.8,11.6,2.9]);
    cable([-4,6.5,3],[-.8,5.1,3.7],[4,6.3,2.83]);
    const panels=[];
    function sign(title,x,y,z,w,h,ink,subtitle='',detail='') {
        const surface=document.createElement('canvas');
        surface.width=768;
        surface.height=Math.round(768*h/w);
        const ctx=surface.getContext('2d');
        const map=new T.CanvasTexture(surface);
        map.colorSpace=T.SRGBColorSpace;
        const plate=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,fog:false}));
        plate.position.set(x,y,z);
        scene.add(plate);
        const panel={open:false};
        function paint() {
            const W=surface.width,H=surface.height;
            ctx.fillStyle='#191623';ctx.fillRect(0,0,W,H);
            ctx.strokeStyle=ink;ctx.shadowColor=ink;ctx.shadowBlur=10;ctx.lineWidth=4;
            ctx.strokeRect(11,11,W-22,H-22);
            ctx.strokeStyle='#766573';ctx.lineWidth=1;ctx.strokeRect(20,20,W-40,H-40);
            ctx.fillStyle=ink;ctx.textAlign='center';ctx.textBaseline='middle';
            if(panel.open){
                const chars=Array.from(detail);
                let font=Math.min(64,Math.floor((H-40)/2));
                while(font>12 && Math.ceil(chars.length/Math.floor((W-72)/font))*font*1.27>H-34) font--;
                ctx.font='bold '+font+'px "Microsoft JhengHei", sans-serif';
                ctx.shadowBlur=2;
                const count=Math.max(1,Math.floor((W-72)/font));
                const rows=Math.ceil(chars.length/count);
                for(let i=0;i<rows;i++)ctx.fillText(chars.slice(i*count,(i+1)*count).join(''),W/2,H/2+(i-(rows-1)/2)*font*1.27);
            }else{
                const size=Math.min(H*(subtitle ? 0.49 : 0.61),(W-64)/title.length);
                ctx.font='900 '+size+'px "Microsoft JhengHei", sans-serif';
                ctx.shadowBlur=14;ctx.fillText(title,W/2,H*(subtitle ? 0.40 : 0.50));
                if(subtitle){
                    ctx.shadowBlur=2;
                    ctx.font='bold '+Math.min(H*.164,(W-75)/subtitle.length)+'px Consolas, "Microsoft JhengHei", monospace';
                    ctx.fillText(subtitle,W/2,H*.77);
                }
            }
            ctx.shadowBlur=0;
            map.needsUpdate=true;
        }
        paint();
        box(x,y,z-.14,w+.12,h+.12,.24,0x403742);
        for (const dx of [-.32,.32]) box(x+w*dx,y,(z+2.45)/2,.11,.14,Math.max(.25,z-2.45),0x625763);
        // Feathered additive light spilling beyond the casing.
        const haloCanvas=document.createElement('canvas');
        haloCanvas.width=haloCanvas.height=64;
        const brush=haloCanvas.getContext('2d');
        const wash=brush.createRadialGradient(32,32,0,32,32,32);
        wash.addColorStop(0,ink);wash.addColorStop(1,'transparent');
        brush.fillStyle=wash;brush.fillRect(0,0,64,64);
        const glow=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:new T.CanvasTexture(haloCanvas),blending:T.AdditiveBlending,transparent:true,opacity:.23,depthWrite:false}));
        glow.position.set(x,y,z+.04);glow.scale.set(w*1.62,h*2.4,1);scene.add(glow);
        plate.userData.showMessage=message=>{detail=message;panel.open=true;paint();schedule();};
        panel.paint=paint;panels.push(panel);
        if(detail){
            plate.userData.activate=()=>{
                const opening=!panel.open;
                for(const other of panels){if(other.open){other.open=false;other.paint();}}
                panel.open=opening;paint();schedule();
            };
            hits.push(plate);
        }
        return plate;
    }
    const teamText=document.querySelector('.desc').innerText.replace(/\s+/g,'');
    const gameInfo=[...document.querySelectorAll('.games details')].map(el=>el.querySelector('p').textContent);
    const crewInfo=[...document.querySelectorAll('.cats details')].map(el=>el.querySelector('p').textContent);
    sign('天台工作室',0,15.12,3.28,7.25,2.05,'#ffaf6a','PIXELFORGE  /  獨立遊戲團隊',teamText);
    sign('電子遊戲',-3.38,11.98,3.72,3.1,1.1,'#ff619e','ARCADE  ·  3F');
    sign('末班小巴',-.98,9.95,3.55,5.28,1.92,'#ff6c80','夜遊冒險  /  撳牌睇介紹',gameInfo[0]);
    sign('天台送信仔',1.12,6.95,3.62,5.4,1.95,'#69f4dc','像素解謎  /  撳牌睇介紹',gameInfo[1]);
    const shopSign=sign('地下貓檔',0,2.2,4.12,6.9,1.4,'#ffbf71','G/F  ·  撳貓認識成員');

    function animal(x,y,z,color,patch,isBird=false) {
        const size=isBird?0.85:1;
        function part(dx,dy,dz,w,h,d,c){box(x+dx*size,y+dy*size,z+dz*size,w*size,h*size,d*size,c);}
        part(0,.49,0,.71,.79,.69,color);
        part(0,.99,.22,.72,.59,.58,color);
        for (const side of [-1,1]){
            part(side*.19,.12,.23,.21,.23,.36,isBird?0xb68576:patch);
            part(side*.17,1.04,.526,.079,.1,.055,0x252532);
        }
        if (isBird){
            part(0,.97,.61,.18,.13,.25,0x5d5559);
            part(0,.78,.21,.73,.19,.53,0x3c3845);
            for(const side of [-1,1])for(const dz of [0,.2,.36])part(side*.37,.8,dz,.03,.07,.06,0xf8e5db);
            part(0,.36,-.56,.42,.16,.65,0x84736c);
        } else {
            for(const side of [-1,1])part(side*.25,1.34,.18,.2,.25,.31,color);
            part(.42,.54,-.25,.21,.82,.23,patch);
            part(-.2,1.12,.525,.27,.23,.025,patch);
            part(0,.9,.53,.09,.07,.05,0xd99589);
        }
    }
    animal(1,16.14,2,0xc19d94,0x716a68,true);
    sign('咕咕咕～',1.4,17.85,2,2,.6,'#ffeabf');
    for (const [i,c,p] of [[0,0xe99d56,0xffcc92],[1,0x414555,0xe9ddd0],[2,0xe2c7a4,0xa05f47]]){
        const x=-2.4+i*2.4;
        animal(x,.16,4.12,c,p);
        const roles=['遊戲策劃','程式開發','像素美術'];
        const badge=sign(['阿柑','墨汁','花卷'][i],x,.48,4.88,2.22,.87,['#ffd092','#9ce4f6','#ffa3bd'][i],roles[i]);
        badge.userData.activate=()=>shopSign.userData.showMessage(['阿柑','墨汁','花卷'][i]+' · '+crewInfo[i]);
        hits.push(badge);
        const hit=new T.Mesh(new T.BoxGeometry(.97,1.55,.98),new T.MeshBasicMaterial({visible:false}));
        hit.position.set(x,.93,4.12);hit.userData.activate=badge.userData.activate;hits.push(hit);scene.add(hit);
    }

    const buildings=new T.InstancedMesh(geometry,new T.MeshLambertMaterial(),blocks.length);
    const transform=new T.Object3D();
    blocks.forEach(({x,y,z,w,h,d,color},i)=>{
        transform.position.set(x,y,z); transform.scale.set(w,h,d); transform.updateMatrix();
        buildings.setMatrixAt(i,transform.matrix); buildings.setColorAt(i,new T.Color(color));
    });
    scene.add(buildings);
    const ray=new T.Raycaster();
    function pick(event){
        const pos=new T.Vector2(event.clientX/innerWidth*2-1,1-event.clientY/innerHeight*2);
        ray.setFromCamera(pos,camera);
        return ray.intersectObjects(hits,false)[0]?.object;
    }
    canvas.addEventListener('click',event=>pick(event)?.userData.activate());
    canvas.addEventListener('pointermove',event=>canvas.style.cursor=pick(event)?'pointer':'default');

    const roofAnchor = new T.Vector3();
    const streetAnchor = new T.Vector3();
    let queued=false;
    function draw(){
        queued=false;
        const maxScroll=Math.max(1,document.documentElement.scrollHeight-innerHeight);
        const progress=T.MathUtils.clamp(scrollY/maxScroll,0,1);
        const aspect=innerWidth/innerHeight;
        // Follow the opposing brackets of the two games, then settle at cat height.
        const stops=[
            [0,0,15.8,8,6.8,6],
            [.36,-.8,10.05,5.8,3.9,4.75],
            [.59,.85,7.05,3.8,2.8,4.6],
            [1,0,1.5,4.3,2.3,4.35]
        ];
        const end=stops.findIndex(stop=>stop[0]>=progress);
        const a=stops[Math.max(0,end-1)], b=stops[end];
        const t=b===a?0:(progress-a[0])/(b[0]-a[0]);
        const mix=i=>T.MathUtils.lerp(a[i],b[i],t);
        const aimX = mix(1);
        const aimY = mix(2);
        const half=Math.max(mix(5),4.95/aspect);
        camera.left=-half*aspect;camera.right=half*aspect;camera.top=half;camera.bottom=-half;
        camera.updateProjectionMatrix();
        camera.position.set(aimX+mix(3),aimY+mix(4),22);
        camera.lookAt(aimX,aimY,2.7);
        // Back up along the same orthographic sightline so the near plane includes the road.
        camera.translateZ(90);
        camera.updateMatrixWorld();
        // The initial rooftop focus starts at screen centre. Its projected
        // displacement includes the camera's pitch, horizontal pan and zoom.
        roofAnchor.set(stops[0][1], stops[0][2], 2.7).project(camera);
        const style = document.documentElement.style;
        style.setProperty('--track-x', `${roofAnchor.x * innerWidth / 2}px`);
        style.setProperty('--track-y', `${-roofAnchor.y * 50}dvh`);
        // Frame the middle block from its pavement at the final camera stop.
        // Projecting that stop also accounts for the wider view on tall phones.
        const street = stops[stops.length - 1];
        streetAnchor.set(street[1], street[2], 2.7).project(camera);
        style.setProperty('--street-track-y', `${-streetAnchor.y * 50}dvh`);
        renderer.render(scene,camera);
        document.body.classList.toggle('has-world', !textMode);
    }
    function schedule(){if(!queued){queued=true;requestAnimationFrame(draw);}}
    function resize(){
        const scale=Math.min(1,900/innerWidth);
        renderer.setSize(Math.round(innerWidth*scale),Math.round(innerHeight*scale),false);
        schedule();
    }
    let textMode=false;
    const modeButton=document.querySelector('#reading-mode');
    modeButton.hidden=false;
    modeButton.addEventListener('click',()=>{
        textMode=!textMode;
        const progress=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight);
        document.body.classList.toggle('has-world',!textMode);
        modeButton.textContent=textMode?'返唐樓':'文字版';
        window.scrollTo({top:progress*(document.documentElement.scrollHeight-innerHeight),behavior:'instant'});
        schedule();
    });
    canvas.addEventListener('webglcontextlost',event=>{
        event.preventDefault();textMode=true;modeButton.hidden=true;
        document.body.classList.remove('has-world');
    });
    canvas.addEventListener('webglcontextrestored',()=>{
        textMode=false;modeButton.hidden=false;modeButton.textContent='文字版';resize();
    });
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',resize);
    new ResizeObserver(schedule).observe(document.querySelector('main'));
    function updateLighting() {
        const night = document.documentElement.dataset.theme === 'night';
        ambient.color.setHex(night ? 0xa4bbfa : 0xe0eaff);
        ambient.groundColor.setHex(night ? 0x87718b : 0xab91ac);
        ambient.intensity = night ? .72 : 1.18;
        sun.color.setHex(night ? 0xb6caff : 0xffca98);
        sun.intensity = night ? .60 : 1.25;
        scene.fog.color.setHex(night ? 0x17192e : 0x28263d);
        schedule();
    }
    document.addEventListener('themechange', updateLighting);
    updateLighting();
    resize();
})();
