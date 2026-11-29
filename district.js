/* A single continuous miniature. All heights are in storeys of 2 world units. */
function showWorldFallback() {
    document.body.classList.remove('has-world');
    document.documentElement.classList.remove('world-loading');
    document.querySelector('#reading-mode').hidden = true;
}

function startDistrict() {
    if (!window.THREE) return showWorldFallback();
    const T = window.THREE;
    const canvas = document.querySelector('#district');
    let renderer;
    try {
        renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' });
    } catch {
        return showWorldFallback();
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
    const windowPerches=[];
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
            windowPerches[n]={};
            box(x, y - 0.85, z, width + 0.17, 0.14, depth + 0.18, 0x827777);
            for (let wx = x - width / 2 + 0.87; wx < x + width / 2 - 0.45; wx += 1.63) {
                box(wx, y, face, 1.21, 1.15, 0.14, 0x333846);
                box(wx, y, face + 0.09, 0.98, 0.92, 0.08, windowColors[Math.floor(random()*5)]);
                box(wx, y, face + 0.16, 0.07, 1, 0.07, 0x534d52);
                if (random() < 0.48) {
                    box(wx + 0.18, y - 0.61, face + 0.24, 0.88, 0.38, 0.49, 0xb1a99b);
                    windowPerches[n].ac=new T.Vector3(wx+.18,y-.61+.19,face+.34);
                    for (let k = 0; k < 3; k++) box(wx + 0.19, y - 0.71 + k * 0.09, face + 0.5, 0.63, 0.035, 0.02, 0x656767);
                } else {
                    box(wx, y - 0.55, face + 0.28, 1.45, 0.15, 0.65, 0x927b74);
                    box(wx, y - 0.14, face + 0.57, 1.42, 0.07, 0.07, 0x756863);
                    windowPerches[n].rail=new T.Vector3(wx,y-.14+.035,face+.57);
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
    const crossingX = -4.4;
    const crossingWidth = 1.5;
    const markingClearance = crossingWidth / 2 + 0.25;
    for (const z of [5.48, 5.69]) {
        for (const [start, end] of [[-120, crossingX - markingClearance], [crossingX + markingClearance, 120]]) {
            box((start + end) / 2, -0.113, z, end - start, 0.01, 0.07, 0xe2ae52);
        }
    }
    for (let x = -48; x <= 48; x += 3.4) {
        if (Math.abs(x - crossingX) > markingClearance + 0.85) {
            box(x, -0.11, 8.1, 1.7, 0.012, 0.11, 0xd0c7b6);
        }
    }
    const kerbStart = 5.25 + 0.16 / 2;
    const kerbEnd = 15.25 - 0.18 / 2;
    const stripeCount = 13;
    const stripePitch = (kerbEnd - kerbStart) / stripeCount;
    for (let i = 0; i < stripeCount; i++) {
        box(crossingX, -0.11, kerbStart + (i + 0.5) * stripePitch,
            crossingWidth, 0.012, stripePitch * 0.5, 0xd9cbb4);
    }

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
    const bus = new T.Group();
    const parkedX = 3.3;
    bus.position.set(parkedX, -0.12, 12.7);
    scene.add(bus);
    const busBlocks = [];
    const cabinWindows = [];
    // Each window reveals the same ceiling tube, interrupted by the bus pillars.
    const litPane=document.createElement('canvas');
    litPane.width=64;
    litPane.height=32;
    const paneBrush=litPane.getContext('2d');
    const lightFalloff=paneBrush.createLinearGradient(0,0,0,32);
    lightFalloff.addColorStop(0,'#ffedc9');
    lightFalloff.addColorStop(.30,'#fff2d7');
    lightFalloff.addColorStop(1,'#dfc49f');
    paneBrush.fillStyle=lightFalloff;
    paneBrush.fillRect(0,0,64,32);
    paneBrush.shadowColor='rgba(255,238,207,.25)';
    paneBrush.shadowBlur=3;
    paneBrush.fillStyle='#f6e7cb';
    paneBrush.fillRect(3,4,58,2);
    const cabinLightMap=new T.CanvasTexture(litPane);
    cabinLightMap.colorSpace=T.SRGBColorSpace;
    const cabinGlass=new T.MeshLambertMaterial({emissive:0xffffff,emissiveMap:cabinLightMap});
    function busWindow(x,y,z,w,h,d){
        cabinWindows.push({x,y,z,w,h,d,color:0xb3a99a});
    }
    function busPart(x, y, z, w, h, d, color) {
        busBlocks.push({x,y,z,w,h,d,color});
    }
    busPart(0, 0.012, 0, 2.63, 0.014, 0.83, 0x393b45);
    // Stack the panels edge to edge so their side faces do not flicker.
    busPart(0, 0.47, 0, 2.7, 0.53, 0.79, 0xae3835);
    busPart(0, 0.95, 0, 2.7, 0.43, 0.79, 0xf0dbab);
    busPart(0, 1.19, 0, 2.67, 0.05, 0.78, 0xe5cfa6);
    busPart(0, 1.235, 0, 2.57, 0.04, 0.73, 0xddc69b);
    const wheelMaterial = new T.MeshLambertMaterial({color: 0x292a32});
    const wheelRadius = 0.205;
    const tyreGeometry = new T.CylinderGeometry(wheelRadius, wheelRadius, 0.09, 10);
    const hubMaterial = new T.MeshLambertMaterial({color: 0xb7af9d});
    const wheels = [];
    function vehicleWheel(x, z, radius) {
        const wheel = new T.Group();
        wheel.position.set(x, radius, z);
        wheel.scale.setScalar(radius / wheelRadius);
        const tyre = new T.Mesh(tyreGeometry, wheelMaterial);
        tyre.rotation.x = Math.PI / 2;
        const hub = new T.Mesh(geometry, hubMaterial);
        hub.scale.set(0.22, 0.085, 0.025);
        hub.position.z = Math.sign(z) * 0.051;
        wheel.add(tyre, hub);
        return wheel;
    }
    for (const side of [-1, 1]) {
        for (let i = 0; i < 6; i++) {
            const x = -1.10 + i * 0.435;
            busWindow(x, 0.96, side * 0.399, 0.36, 0.29, 0.023);
            busWindow(x, 0.585, side * 0.399, 0.36, 0.235, 0.023);
        }
        for (const x of [-0.89, 0.90]) {
            const wheel = vehicleWheel(x, side * .385, wheelRadius);
            bus.add(wheel);
            wheels.push(wheel);
        }
    }
    const lensMaterial = new T.MeshBasicMaterial({color:0xffedb3});
    const beamMap = document.createElement('canvas');
    beamMap.width = 128;
    beamMap.height = 64;
    const brush = beamMap.getContext('2d');
    // Paint a soft pool that widens and fades away from each headlight.
    for(let x=0;x<beamMap.width;x++){
        const t=x/(beamMap.width-1);
        const radius=5+26*t;
        const fade=brush.createLinearGradient(0,32-radius,0,32+radius);
        fade.addColorStop(0,'transparent');
        fade.addColorStop(.5,'rgba(255,224,154,'+((1-t)**1.4)+')');
        fade.addColorStop(1,'transparent');
        brush.fillStyle=fade;
        brush.fillRect(x,0,1,64);
    }
    const beamMaterial=new T.MeshBasicMaterial({map:new T.CanvasTexture(beamMap),
        blending:T.AdditiveBlending,transparent:true,depthWrite:false});
    const beamGeometry=new T.PlaneGeometry(1,1);
    function addHeadlight(vehicle, x, y, z, lensSize, beamLength, beamWidth) {
        const lens = new T.Mesh(geometry, lensMaterial);
        lens.position.set(x, y, z);
        lens.scale.set(...lensSize);
        const beam = new T.Mesh(beamGeometry, beamMaterial);
        beam.rotation.x = -Math.PI / 2;
        beam.scale.set(beamLength, beamWidth, 1);
        beam.position.set(x + beamLength / 2, .035, z);
        vehicle.add(lens, beam);
    }
    for (const z of [-0.2, 0.2]) {
        busWindow(1.36, 0.96, z, 0.025, 0.27, 0.31);
        busWindow(1.36, 0.52, z, 0.025, 0.23, 0.31);
        addHeadlight(bus, 1.37, .32, z, [.05, .105, .16], 3.2, 1.15);
    }
    busPart(1.36, 0.73, 0, 0.035, 0.13, 0.59, 0x463e3b);
    busPart(1.38, 0.73, 0, 0.015, 0.035, 0.35, 0xffcb74);
    busPart(1.36, 0.235, 0, 0.08, 0.055, 0.74, 0x534d50);

    const taxi = new T.Group();
    taxi.position.set(0, -0.12, 7.05);
    taxi.rotation.y = Math.PI;
    taxi.visible = false;
    scene.add(taxi);
    const taxiBlocks = [];
    function taxiPart(x, y, z, w, h, d, color) {
        taxiBlocks.push({x, y, z, w, h, d, color});
    }
    taxiPart(0, .22, 0, 1.64, .24, .59, 0xbb3538);
    taxiPart(.55, .35, 0, .54, .05, .58, 0xcd4544);
    taxiPart(-.66, .35, 0, .32, .05, .58, 0xbe393b);
    const taxiBeamLength = 2.4;
    for (const side of [-1, 1]) {
        taxiPart(-.823, .27, side * .21, .02, .075, .13, 0xfa6251);
        addHeadlight(taxi, .823, .27, side * .21, [.03, .075, .13], taxiBeamLength, .85);
    }
    for (const end of [-1, 1]) taxiPart(end * .81, .155, 0, .065, .07, .61, 0x36363a);
    // Narrow the upper corners to give the saloon its sloping windscreens.
    const glassGeometry = new T.BoxGeometry(1, .25, .55);
    const corners = glassGeometry.attributes.position;
    for (let i = 0; i < corners.count; i++) {
        if (corners.getY(i) > 0) corners.setX(i, corners.getX(i) * .68 - .035);
    }
    glassGeometry.computeVertexNormals();
    const taxiGlass = new T.Mesh(glassGeometry, new T.MeshLambertMaterial({color: 0x526975}));
    taxiGlass.position.set(-.09, .465, 0);
    taxi.add(taxiGlass);
    taxiPart(-.125, .603, 0, .70, .035, .56, 0xd3d1c6);
    taxiPart(-.13, .672, 0, .30, .105, .14, 0xffedcb);
    const signCanvas = document.createElement('canvas');
    signCanvas.width = 128;
    signCanvas.height = 48;
    const signBrush = signCanvas.getContext('2d');
    signBrush.fillStyle = '#fff1d1';
    signBrush.fillRect(0, 0, 128, 48);
    signBrush.fillStyle = '#973431';
    signBrush.font = 'bold 42px sans-serif';
    signBrush.textAlign = 'center';
    signBrush.fillText('TAXI', 64, 40);
    const signMap = new T.CanvasTexture(signCanvas);
    signMap.colorSpace = T.SRGBColorSpace;
    const signFace = new T.MeshBasicMaterial({map: signMap});
    const signPlane = new T.PlaneGeometry(.30, .105);
    const taxiWheels = [];
    const taxiWheelRadius = .12;
    for (const side of [-1, 1]) {
        const label = new T.Mesh(signPlane, signFace);
        label.position.set(-.13, .672, side * .071);
        label.rotation.y = side === 1 ? 0 : Math.PI;
        taxi.add(label);
        taxiPart(-.14, .465, side * .277, .026, .25, .014, 0xcac7ba);
        taxiPart(0, .195, side * .296, 1.56, .022, .012, 0x493d40);
        for (const x of [-.53, .54]) {
            const wheel = vehicleWheel(x, side * .294, taxiWheelRadius);
            taxi.add(wheel);
            taxiWheels.push(wheel);
        }
    }
    taxi.add(batchBlocks(taxiBlocks));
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
    function cableMount(x, y, faceZ) {
        const tipZ = 3.18;
        box(x, y, faceZ, .18, .15, .08, 0x786d69);
        box(x, y, (faceZ + tipZ) / 2, .08, .08, tipZ - faceZ, 0x685f60);
        return new T.Vector3(x, y, tipZ - .04);
    }
    function cable(leftY, rightY, faceZ, mid) {
        const curve = new T.QuadraticBezierCurve3(
            cableMount(-3.87, leftY, faceZ), new T.Vector3(...mid), cableMount(3.87, rightY, faceZ)
        );
        const wire=new T.Mesh(new T.TubeGeometry(curve,24,.023,4,false),new T.MeshBasicMaterial({color:0x24212a}));
        scene.add(wire);
    }
    // Posts on the roof lip hold the sagging span above the studio sign.
    const roofPostZ = 2.54;
    const roofCableY = 17.05;
    for (const x of [-3.87, 3.87]) {
        box(x, (16 + roofCableY) / 2, roofPostZ, .14, roofCableY - 16 + .12, .14, 0x786d69);
    }
    cable(roofCableY, roofCableY, roofPostZ + .07, [-1, 16.55, 3.4]);
    cable(12.6, 11.6, 2.5, [-2, 10.3, 3.55]);
    cable(6.5, 6.3, 2.5, [-.8, 5.1, 3.7]);
    const panels=[];
    function sign(title,x,y,z,w,h,ink,subtitle='',detail='',mountZ=2.45) {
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
        const W=surface.width,H=surface.height;
        const size=Math.min(H*(subtitle ? .49 : .61),(W-64)/title.length);
        const baseline=H*(subtitle ? .40 : .50);
        const titleFont='900 '+size+'px "Microsoft JhengHei", sans-serif';
        const glyphs=surface.cloneNode();
        const pen=glyphs.getContext('2d');
        pen.font=titleFont;pen.textAlign='center';pen.textBaseline='middle';
        pen.fillStyle='white';pen.fillText(title,W/2,baseline);
        const mask=new T.CanvasTexture(glyphs);
        mask.colorSpace=T.SRGBColorSpace;
        const letters=new T.Group();
        const tint=new T.Color(ink);
        const depth=w/W*size*.075;
        for(let layer=1;layer<=4;layer++){
            const face=layer===4;
            const color=face ? tint.clone().lerp(new T.Color(0xffffff),.64) : tint.clone().multiplyScalar(.10+.09*layer);
            const mesh=new T.Mesh(plate.geometry,new T.MeshBasicMaterial({map:mask,color,transparent:true,alphaTest:.04,fog:false}));
            const offset=depth*layer/4;
            mesh.position.set(-offset*.55,offset*.7,offset);
            letters.add(mesh);
        }
        plate.add(letters);
        function paint() {
            letters.visible=!panel.open;
            ctx.fillStyle='#191623';ctx.fillRect(0,0,W,H);
            ctx.strokeStyle=ink;ctx.shadowColor=ink;ctx.shadowBlur=16;ctx.lineWidth=6;
            ctx.strokeRect(11,11,W-22,H-22);
            ctx.strokeStyle='#fff1e5';ctx.shadowBlur=0;ctx.lineWidth=2;ctx.strokeRect(11,11,W-22,H-22);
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
                ctx.font=titleFont;
                ctx.shadowBlur=size*.24;ctx.fillText(title,W/2,baseline);
                ctx.shadowBlur=size*.09;ctx.fillText(title,W/2,baseline);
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
        const casingDepth=.24;
        const casingBack=z-.02-casingDepth;
        box(x,y,casingBack+casingDepth/2,w+.12,h+.12,casingDepth,0x403742);
        for (const dx of [-.32,.32]) {
            box(x+w*dx,y,(mountZ+casingBack)/2,.11,.14,casingBack-mountZ,0x625763);
        }
        // Feathered additive light spilling beyond the casing.
        const haloCanvas=document.createElement('canvas');
        haloCanvas.width=haloCanvas.height=64;
        const brush=haloCanvas.getContext('2d');
        const wash=brush.createRadialGradient(32,32,0,32,32,32);
        wash.addColorStop(0,ink);wash.addColorStop(1,'transparent');
        brush.fillStyle=wash;brush.fillRect(0,0,64,64);
        const glow=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:new T.CanvasTexture(haloCanvas),blending:T.AdditiveBlending,transparent:true,opacity:.23,depthWrite:false}));
        glow.position.set(x,y,z-.012);glow.scale.set(w*1.9,h*2.9,1);scene.add(glow);
        panel.glow=glow;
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
    const arcadeSign=sign('電子遊戲',-3.38,11.98,3.72,3.1,1.1,'#ff619e','ARCADE  ·  3F');
    const minibusSign=sign('末班小巴',-.98,9.95,3.55,5.28,1.92,'#ff6c80','夜遊冒險  /  撳牌睇介紹',gameInfo[0]);
    const courierSign=sign('天台送信仔',1.12,6.95,3.62,5.4,1.95,'#69f4dc','像素解謎  /  撳牌睇介紹',gameInfo[1]);
    const shopSign=sign('地下貓檔',0,2.2,4.12,6.9,1.4,'#ffbf71','G/F  ·  撳貓認識成員');

    function animal(x,y,z,color,patch,isBird=false) {
        const pieces=[];
        function part(dx,dy,dz,w,h,d,color){
            if(isBird) pieces.push({x:dx,y:dy,z:dz,w,h,d,color});
            else box(x+dx,y+dy,z+dz,w,h,d,color);
        }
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
            return batchBlocks(pieces);
        } else {
            for(const side of [-1,1])part(side*.25,1.34,.18,.2,.25,.31,color);
            part(.42,.54,-.25,.21,.82,.23,patch);
            part(-.2,1.12,.525,.27,.23,.025,patch);
            part(0,.9,.53,.09,.07,.05,0xd99589);
        }
    }
    const doves=[];
    const wingMaterial=new T.MeshLambertMaterial({color:0x84736c});
    function signPerch(plate,offset){
        return new T.Vector3(plate.position.x+offset,
            plate.position.y+plate.geometry.parameters.height/2+.06,plate.position.z-.11);
    }
    const routes=[
        [-.85,2.05,signPerch(arcadeSign,-.65),signPerch(courierSign,-1.9),new T.Vector3(-3.95,1.85,5)],
        [-.12,1.72,windowPerches[6].ac,windowPerches[4].rail,signPerch(shopSign,-1.45)],
        [1.05,2.04,signPerch(minibusSign,.30),signPerch(courierSign,.6),signPerch(shopSign,.35)],
        [1.86,1.83,windowPerches[6].rail,windowPerches[4].ac,signPerch(shopSign,2.4)]
    ];
    for(const [x,z,...perches] of routes){
        const bird=new T.Group();
        bird.scale.setScalar(.46);
        bird.add(animal(0,0,0,0xc19d94,0x716a68,true));
        const wings=[];
        for(const side of [-1,1]){
            const shoulder=new T.Group();
            shoulder.position.set(side*.28,.65,-.04);
            const feathers=new T.Mesh(geometry,wingMaterial);
            feathers.position.x=side*.35;
            feathers.scale.set(.70,.11,.54);
            shoulder.add(feathers);
            bird.add(shoulder);
            wings.push(shoulder);
        }
        const stops=[new T.Vector3(x,16.14,z),...perches];
        const paths=perches.map((perch,i)=>{
            const start=stops[i];
            const front=Math.max(start.z,perch.z)+1.8;
            return new T.CubicBezierCurve3(start,new T.Vector3(start.x,start.y+1.8,front),
                new T.Vector3(perch.x,perch.y+1.5,front),perch);
        });
        scene.add(bird);
        doves.push({bird,wings,paths,phase:0});
    }
    let birdAudio, flapSound, cooSound;
    function enableBirdAudio(){
        const Audio=window.AudioContext || window.webkitAudioContext;
        if(!Audio) return;
        if(!birdAudio){
            birdAudio=new Audio();
            birdAudio.addEventListener('statechange',schedule);
            const rate=birdAudio.sampleRate;
            flapSound=birdAudio.createBuffer(1,Math.ceil(rate*.14),rate);
            const flap=flapSound.getChannelData(0);
            let rustle=0;
            for(let n=0;n<flap.length;n++){
                rustle=.83*rustle+.17*(Math.random()*2-1);
                flap[n]=rustle*.25*Math.sin(Math.PI*n/flap.length)**2;
            }
            cooSound=birdAudio.createBuffer(1,Math.ceil(rate*1.05),rate);
            const call=cooSound.getChannelData(0);
            for(const [start,length,pitch] of [[0,.22,475],[.28,.35,540],[.72,.29,450]]){
                let phase=0;
                for(let n=0;n<rate*length;n++){
                    const t=n/(rate*length);
                    phase+=2*Math.PI*(pitch+27*Math.sin(Math.PI*t)-42*t)/rate;
                    call[Math.round(start*rate)+n]=.11*Math.sin(Math.PI*t)**1.5*
                        (Math.sin(phase)+.12*Math.sin(2*phase));
                }
            }
        }
        if(birdAudio.state==='suspended') birdAudio.resume().catch(()=>{});
        schedule();
    }
    window.addEventListener('pointerup',enableBirdAudio);
    window.addEventListener('keydown',enableBirdAudio);
    window.addEventListener('touchend',enableBirdAudio,{passive:true});
    let previousScrollY=scrollY;
    function enableOnDescent(){
        if(scrollY>previousScrollY && !textMode && !document.hidden && !reducedMotion.matches){
            window.removeEventListener('scroll',enableOnDescent);
            enableBirdAudio();
        }
        previousScrollY=scrollY;
    }
    window.addEventListener('scroll',enableOnDescent,{passive:true});
    function playBirdSound(buffer){
        if(birdAudio?.state!=='running') return;
        const source=birdAudio.createBufferSource();
        source.buffer=buffer;
        source.connect(birdAudio.destination);
        source.start();
    }
    let lastDoveFrame=null, lastFlap=-Infinity, flockFlying=false;
    let perchTimer=null, perchCallDue=false;
    function resetPerchCall(){
        clearTimeout(perchTimer);
        perchTimer=null;
        perchCallDue=false;
    }
    function updatePerchCall(moving){
        if(moving || textMode || document.hidden || reducedMotion.matches || birdAudio?.state!=='running'){
            resetPerchCall();
            return;
        }
        if(perchCallDue){
            playBirdSound(cooSound);
            perchCallDue=false;
        }
        if(perchTimer===null){
            perchTimer=setTimeout(()=>{
                perchTimer=null;
                perchCallDue=true;
                schedule();
            },5000+Math.random()*9000);
        }
    }
    function updateDoves(progress){
        const now=performance.now();
        const dt=lastDoveFrame===null ? 0 : Math.min(.08,(now-lastDoveFrame)/1000);
        let moving=false, beat=false;
        doves.forEach((dove,i)=>{
            const {bird,wings,paths}=dove;
            const stagger=i*.025;
            const airborne=i===0 ? progress>0 : progress>=.035+stagger;
            const target=progress>=.69+stagger ? 3 : progress>=.34+stagger ? 2 : airborne ? 1 : 0;
            const previous=dove.phase;
            const delta=target-previous;
            if(reducedMotion.matches) dove.phase=target;
            else if(!textMode && !document.hidden)
                dove.phase+=Math.sign(delta)*Math.min(Math.abs(delta),dt/(1.8+i*.12));
            const leg=Math.min(Math.floor(dove.phase),paths.length-1);
            const path=paths[leg];
            const t=dove.phase-leg;
            const lift=Math.sin(Math.PI*t);
            path.getPoint(t*t*(3-2*t),bird.position);
            bird.rotation.y=lift*Math.atan2(path.v3.x-path.v0.x,2);
            const spread=Math.min(1,5*lift);
            const angle=-1.30+spread*(1.48+.65*Math.sin(t*12*Math.PI+i));
            wings[0].rotation.z=-angle;
            wings[1].rotation.z=angle;
            if(dove.phase!==target && !textMode && !document.hidden){
                moving=true;
                const stroke=phase=>Math.floor(phase*6+i/(2*Math.PI));
                if(stroke(previous)!==stroke(dove.phase)) beat=true;
            }
        });
        if(!textMode && !document.hidden && !reducedMotion.matches){
            if(moving && birdAudio?.state==='running' && (!flockFlying || lastFlap===-Infinity || beat) && now-lastFlap>115){
                playBirdSound(flapSound);
                lastFlap=now;
            }
            if(flockFlying && !moving) playBirdSound(cooSound);
        }
        flockFlying=moving;
        updatePerchCall(moving);
        lastDoveFrame=moving ? now : null;
        if(moving) schedule();
    }
    sign('咕咕咕～',1.4,17.85,2,2,.6,'#ffeabf','','',.65);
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

    function batchBlocks(parts,material=new T.MeshLambertMaterial()){
        const mesh=new T.InstancedMesh(geometry,material,parts.length);
        const transform=new T.Object3D();
        parts.forEach(({x,y,z,w,h,d,color},i)=>{
            transform.position.set(x,y,z); transform.scale.set(w,h,d); transform.updateMatrix();
            mesh.setMatrixAt(i,transform.matrix); mesh.setColorAt(i,new T.Color(color));
        });
        return mesh;
    }
    scene.add(batchBlocks(blocks));
    bus.add(batchBlocks(busBlocks),batchBlocks(cabinWindows,cabinGlass));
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
    let lastTrafficFrame=null;
    let taxiDelay=2+Math.random()*4;
    const laneOrigin=new T.Vector3(), laneUnit=new T.Vector3();
    function updateTraffic(progress){
        if(reducedMotion.matches) {
            bus.position.x=parkedX;
            taxi.visible=false;
        }
        if(textMode || document.hidden || reducedMotion.matches || progress<.45){
            lastTrafficFrame=null;
            return;
        }
        const now=performance.now();
        const elapsed=lastTrafficFrame===null ? 0 : Math.min(.1,(now-lastTrafficFrame)/1000);
        const busDistance=1.55*elapsed;
        bus.position.x+=busDistance;
        for(const wheel of wheels) wheel.rotation.z-=busDistance/wheelRadius;
        lastTrafficFrame=now;
        laneOrigin.set(0,bus.position.y,bus.position.z).project(camera);
        laneUnit.set(1,bus.position.y,bus.position.z).project(camera);
        const screenStep=laneUnit.x-laneOrigin.x;
        if(laneOrigin.x+bus.position.x*screenStep>1+2*screenStep){
            bus.position.x=(-1-laneOrigin.x)/screenStep-5;
        }
        laneOrigin.set(0,taxi.position.y,taxi.position.z).project(camera);
        if(taxi.visible){
            const distance=4.5*elapsed;
            taxi.position.x-=distance;
            for(const wheel of taxiWheels) wheel.rotation.z-=distance/taxiWheelRadius;
            if(laneOrigin.x+taxi.position.x*screenStep < -1-screenStep){
                taxi.visible=false;
                taxiDelay=3+Math.random()*8;
            }
        } else if((taxiDelay-=elapsed)<=0){
            taxi.position.x=(1-laneOrigin.x)/screenStep+1+taxiBeamLength;
            taxi.visible=true;
        }
        schedule();
    }
    let queued=false, firstFrame=true;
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
        updateDoves(progress);
        updateTraffic(progress);
        updateFlight();
        renderer.render(scene,camera);
        document.body.classList.toggle('has-world', !textMode);
        if (firstFrame && !textMode && !renderer.getContext().isContextLost()) {
            firstFrame=false;
            modeButton.hidden=false;
            document.documentElement.classList.remove('world-loading');
        }
    }
    let startupFailed=false;
    function schedule(){
        if(queued || startupFailed) return;
        queued=true;
        requestAnimationFrame(firstFrame ? drawFirstFrame : draw);
    }
    function drawFirstFrame(){
        try {
            draw();
        } catch (error) {
            startupFailed=true;
            showWorldFallback();
            console.error(error);
        }
    }
    function resize(){
        const scale=Math.min(1,900/innerWidth);
        renderer.setSize(Math.round(innerWidth*scale),Math.round(innerHeight*scale),false);
        schedule();
    }
    let textMode=false;
    const airliner = new T.Group();
    // Composite the model into the sky, behind both illustrated roof layers.
    const flightLayer=document.querySelector('.flight-layer');
    const flightBrush=flightLayer.getContext('2d');
    const flightScene=new T.Scene();
    const flightCamera=new T.OrthographicCamera(-3.3,3.3,1.65,-1.65,.1,20);
    flightCamera.position.z=8;
    const flightAmbient=ambient.clone(), flightSun=sun.clone();
    flightScene.add(airliner,flightAmbient,flightSun);
    const savedViewport=new T.Vector4();
    let repaintPlane=true;
    function paintPlane(){
        // Use the district's renderer before its normal draw to share one WebGL context.
        const width=Math.min(flightLayer.width,canvas.width,2*canvas.height);
        const height=Math.floor(width/2);
        if(height<1) return;
        renderer.getViewport(savedViewport);
        renderer.setViewport(0,0,width,height);
        renderer.render(flightScene,flightCamera);
        flightBrush.clearRect(0,0,flightLayer.width,flightLayer.height);
        flightBrush.drawImage(canvas,0,canvas.height-height,width,height,0,0,flightLayer.width,flightLayer.height);
        renderer.setViewport(savedViewport);
        repaintPlane=false;
    }
    function finish(color) {
        return new T.MeshLambertMaterial({color, flatShading:true});
    }
    const ivory = finish(0xf6f1e2), green = finish(0x09694e), metal = finish(0x919dad);
    const glass = finish(0x293b48);
    function part(shape, material, x, y, z) {
        const mesh = new T.Mesh(shape, material);
        mesh.position.set(x,y,z);
        airliner.add(mesh);
        return mesh;
    }
    // Eight-sided cross sections taper towards the nose and tail. Raised
    // forward sections form the upper deck above the green window stripe.
    const rings = [[-3,.035,.12],[-2.5,.22,.08],[-1.65,.36,0],
        [.55,.38,0],[.96,.38,.13],[1.95,.36,.14],[2.34,.29,.06],[2.7,.16,0],[2.82,.025,0]];
    const skin = new T.BufferGeometry(), vertices = [];
    function rim([x,r,h], angle) {
        const y = Math.sin(angle);
        return [x, r*y + Math.max(0,y)*h, r*Math.cos(angle)];
    }
    for(let i=1;i<rings.length;i++){
        for(let face=0;face<8;face++){
            const a=face*Math.PI/4, b=(face+1)*Math.PI/4;
            const p=rim(rings[i-1],a), q=rim(rings[i],a);
            const r=rim(rings[i],b), t=rim(rings[i-1],b);
            skin.addGroup(vertices.length/3,6,face===7 || face===4 ? 1 : face>=5 ? 2 : 0);
            vertices.push(...p,...q,...r,...p,...r,...t);
        }
    }
    skin.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
    skin.computeVertexNormals();
    part(skin,[ivory,green,metal],0,0,0);
    function fin(points, thickness, material) {
        const outline=new T.Shape();
        points.forEach(([x,y],i)=>i ? outline.lineTo(x,y) : outline.moveTo(x,y));
        outline.closePath();
        return part(new T.ExtrudeGeometry(outline,{depth:thickness,bevelEnabled:false}),material,0,0,0);
    }
    const tail=fin([[-2.7,.12],[-2.88,1.12],[-2.62,1.12],[-1.65,.15]],.09,green);
    tail.position.z=-.045;
    const stripe=fin([[-2.80,.67],[-2.78,.56],[-2.20,.56],[-2.31,.67]],.10,ivory);
    stripe.position.z=-.05;
    const engineShape=new T.CylinderGeometry(.145,.155,.65,8);
    const intake=new T.CircleGeometry(.109,8);
    function lamp(x,y,z,color,radius) {
        return part(new T.OctahedronGeometry(radius),new T.MeshBasicMaterial({color,fog:false}),x,y,z);
    }
    for(const side of [-1,1]){
        const wing=fin([[.68,.15],[-.98,2.57],[-1.26,2.57],[-.52,.15]],.075,metal);
        wing.rotation.x=side*Math.PI/2;
        const stabilizer=fin([[-2.12,.1],[-2.77,1.13],[-2.99,1.13],[-2.68,.1]],.055,metal);
        stabilizer.rotation.x=wing.rotation.x;
        stabilizer.position.y=.15;
        for(const [x,z] of [[.06,1.05],[-.50,1.86]]){
            part(engineShape,metal,x,-.16,side*z).rotation.z=-Math.PI/2;
            part(intake,glass,x+.326,-.16,side*z).rotation.y=Math.PI/2;
        }
        const cockpit=part(new T.BoxGeometry(.30,.09,.08),glass,2.12,.225,side*.255);
        cockpit.rotation.y=side*.20;
        lamp(-1.10,.03,side*2.57,side===1?0x49ff97:0xff413b,.104);
    }
    lamp(-2.9,.13,0,0xfff5d5,.09);
    const beacon=lamp(.65,.415,0,0xff4935,.10);
    const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
    let flight=null, flightTimer=null;
    function fly(firstPass){
        const delay=firstPass?1000+Math.random()*2000:12000+Math.random()*26000;
        flightTimer=setTimeout(()=>{
            flightTimer=null;
            flight={start:performance.now(),duration:12000+Math.random()*6000,
                direction:Math.random()<.5?1:-1,height:23+Math.random()*12};
            airliner.rotation.set(0,flight.direction===1 ? -.22 : Math.PI+.22,0);
            airliner.rotateX(.27);
            flightLayer.style.setProperty('--start',flight.height+'dvh');
            repaintPlane=true;
            schedule();
        },delay);
    }
    function updateFlight(){
        flightLayer.hidden=!flight;
        if(!flight) return;
        const elapsed=performance.now()-flight.start;
        const progress=elapsed/flight.duration;
        if(progress>=1){
            flightLayer.hidden=true;
            flight=null;
            fly(false);
            return;
        }
        const t=flight.direction===1 ? progress : 1-progress;
        flightLayer.style.transform=`translate(calc(${100*t}vw - ${100*(1-t)}%), -50%)`;
        const flash=elapsed%1500<200;
        if(repaintPlane || beacon.visible!==flash){
            beacon.visible=flash;
            paintPlane();
        }
        schedule();
    }
    function syncFlight(){
        if(textMode || document.hidden || reducedMotion.matches){
            resetPerchCall();
            clearTimeout(flightTimer);
            flightTimer=null;
            flight=null;
            schedule();
        }else if(!flight && flightTimer===null){
            fly(true);
        }
    }
    reducedMotion.addEventListener('change',syncFlight);
    document.addEventListener('visibilitychange',syncFlight);
    syncFlight();
    const modeButton=document.querySelector('#reading-mode');
    modeButton.addEventListener('click',()=>{
        textMode=!textMode;
        syncFlight();
        const progress=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight);
        document.body.classList.toggle('has-world',!textMode);
        modeButton.textContent=textMode?'返唐樓':'文字版';
        window.scrollTo({top:progress*(document.documentElement.scrollHeight-innerHeight),behavior:'instant'});
        schedule();
    });
    canvas.addEventListener('webglcontextlost',event=>{
        event.preventDefault();textMode=true;modeButton.hidden=true;
        document.documentElement.classList.remove('world-loading');
        syncFlight();
        document.body.classList.remove('has-world');
    });
    canvas.addEventListener('webglcontextrestored',()=>{
        textMode=false;modeButton.hidden=false;modeButton.textContent='文字版';resize();
        syncFlight();
    });
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',resize);
    new ResizeObserver(schedule).observe(document.querySelector('main'));
    function updateLighting() {
        const night = document.documentElement.dataset.theme === 'night';
        ambient.color.setHex(night ? 0xa4bbfa : 0xe0eaff);
        ambient.groundColor.setHex(night ? 0x87718b : 0xab91ac);
        ambient.intensity = night ? .72 : 1.18;
        for(const panel of panels)panel.glow.material.opacity=night ? .80 : .48;
        sun.color.setHex(night ? 0xb6caff : 0xffca98);
        sun.intensity = night ? .60 : 1.25;
        cabinGlass.emissiveIntensity=night ? .44 : .32;
        beamMaterial.opacity=night ? .90 : .32;
        flightAmbient.copy(ambient);
        flightSun.copy(sun);
        repaintPlane=true;
        scene.fog.color.setHex(night ? 0x17192e : 0x28263d);
        schedule();
    }
    document.addEventListener('themechange', updateLighting);
    document.body.classList.add('has-world');
    updateLighting();
    resize();
}

try {
    startDistrict();
} catch (error) {
    showWorldFallback();
    console.error(error);
}
