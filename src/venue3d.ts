import { postFragment, postVertex, sceneFragment, sceneVertex, shadowFragment } from "./venueLighting";

type Vector = [number, number, number];
type Material = [roughness: number, metallic: number, emission: number, type: number];
export type Camera = { yaw: number; pitch: number; distance: number };
export type Attendee = { x: number; y: number; size: number; shade: string };

export const defaultCamera: Camera = { yaw: -0.38, pitch: 0.36, distance: 35.5 };
export const venuePoint = (x: number, y: number, height = 0): Vector =>
  [(x / 720 - 0.5) * 40, height, (y / 405 - 0.5) * 30];

function cameraBasis(camera: Camera) {
  const { yaw, pitch, distance } = camera;
  const elevation = Math.min(1.4, Math.max(.22, pitch));
  const c = Math.cos(elevation), s = Math.sin(elevation), a = Math.sin(yaw), b = Math.cos(yaw);
  const forward: Vector = [-c * a, -s, -c * b];
  const right: Vector = [b, 0, -a];
  const up: Vector = [-s * a, c, -s * b];
  const eye: Vector = [-distance * forward[0], 0.65 - distance * forward[1], -distance * forward[2]];
  return { forward, right, up, eye };
}

const focal = 1 / Math.tan(Math.PI / 7);
const dot = (a: Vector, b: Vector) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export function project(point: Vector, camera: Camera, aspect: number) {
  const { forward, right, up, eye } = cameraBasis(camera);
  const relative: Vector = [point[0] - eye[0], point[1] - eye[1], point[2] - eye[2]];
  const depth = dot(relative, forward);
  return {
    x: 50 + (50 * focal * dot(relative, right)) / (aspect * depth),
    y: 50 - (50 * focal * dot(relative, up)) / depth,
    depth,
  };
}

const paint: Material = [.63, .05, 0, 0];
const steel: Material = [.35, .9, 0, 0];
const ground: Material = [.85, 0, 0, 1];
const led: Material = [.32, .12, 2.7, 2];
const net: Material = [.58, .3, 0, 4];
const outfit: Material = [.85, 0, 0, 5];
const facade: Material = [.74, .09, 0, 6];
const landscape: Material = [.94, 0, 0, 7];
const crowdWardrobe: Record<string, string> = {
  "#547799": "#78bbef", "#ca7a37": "#f09a4c", "#927399": "#c99feb",
  "#7c929d": "#dce5ef", "#456e82": "#64d3d2", "#e2b87c": "#f9d378",
  "#854538": "#e97c74", "#476461": "#80c9a4", "#7892ae": "#91a9f2",
};
const random = (seed: number) => {
  const value = Math.sin(seed*12.9898+18.433)*43758.5453;
  return value-Math.floor(value);
};
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

function meshBuilder() {
  const vertices: number[] = [];
  function box(x: number, y: number, z: number, width: number, height: number, depth: number, hex: string, mat = paint, bevel = 0) {
    const b = Math.min(bevel, width*.22, height*.34, depth*.22);
    const shade = rgb(hex);
    const center: Vector = [x,y+height/2,z];
    function face(poly: Vector[]) {
      const [a,c,d] = poly;
      const u = c.map((v,i) => v-a[i]), v = d.map((n,i) => n-a[i]);
      const normal = [u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
      const len = Math.hypot(...normal);
      if (len < 1e-7) return;
      const sign = normal.reduce((sum,value,i) => sum+value*(a[i]-center[i]),0) >= 0 ? 1 : -1;
      const n = normal.map((value) => value*sign/len);
      for (let i=1; i<poly.length-1; i++) {
        for (const point of [poly[0],poly[i],poly[i+1]]) vertices.push(...point,...n,...shade,...mat);
      }
    }
    function ring(h: number, inset: number): Vector[] {
      const w = width/2-inset, d = depth/2-inset, cut = b*.8;
      return (b ? [[-w+cut,-d],[w-cut,-d],[w,-d+cut],[w,d-cut],[w-cut,d],[-w+cut,d],[-w,d-cut],[-w,-d+cut]]
        : [[-w,-d],[w,-d],[w,d],[-w,d]]).map(([a,c]) => [x+a,y+h,z+c]);
    }
    const rings = b ? [ring(0,b*.65),ring(b,0),ring(height-b,0),ring(height,b*.65)] : [ring(0,0),ring(height,0)];
    face(rings[0]);
    face(rings[rings.length-1]);
    for (let r=0; r<rings.length-1; r++) {
      const a = rings[r], c = rings[r+1];
      for (let i=0; i<a.length; i++) {
        const j = (i+1)%a.length;
        face([a[i],a[j],c[j],c[i]]);
      }
    }
  }
  return { box, vertices };
}

function attendeeMesh() {
  const { box, vertices } = meshBuilder();
  box(-.11,.03,0,.16,.50,.23,"#293449",paint,.035);
  box(.11,.03,0,.16,.50,.23,"#293449",paint,.035);
  box(0,.48,0,.44,.46,.32,"#ffffff",outfit,.071);
  box(-.255,.49,.015,.12,.36,.18,"#676f7b",paint,.026);
  box(.255,.49,.015,.12,.36,.18,"#676f7b",paint,.026);
  box(0,.92,0,.275,.27,.25,"#b68d76",paint,.069);
  box(0,1.13,-.018,.285,.095,.25,"#393235",paint,.032);
  return vertices;
}

function treeMesh() {
  const { box, vertices } = meshBuilder();
  box(0,0,0,.24,2.29,.24,"#64503b",paint,.05);
  box(0,1.4,0,2.0,1.6,1.88,"#ffffff",outfit,.34);
  box(.25,2.28,.13,1.38,1.45,1.27,"#ffffff",outfit,.34);
  box(-.63,1.68,.25,.98,1.48,1.08,"#ffffff",outfit,.24);
  return vertices;
}

function geometry(stage: number, people: Attendee[], mannequin: number[], tree: number[], instancing: boolean) {
  const { box, vertices } = meshBuilder();
  const instances: number[] = [];
  const trees: number[] = [];
  function place(dest: number[], mesh: number[], x: number, y: number, z: number, scale: number, shade: string, angle: number, phase = -1) {
    const tint = rgb(shade);
    if (instancing) {
      dest.push(x,y,z,scale,...tint,angle,phase);
    } else {
      const cos = Math.cos(angle), sin = Math.sin(angle);
      for (let i=0; i<mesh.length; i+=13) {
        const [a,b,c,nx,ny,nz,r,g,b2,rough,metal,emission,type] = mesh.slice(i,i+13);
        vertices.push((a*cos-c*sin)*scale+x,b*scale+y,(a*sin+c*cos)*scale+z,
          nx*cos-nz*sin,ny,nx*sin+nz*cos,...(type === 5 ? tint : [r,g,b2]),rough,metal,emission,0);
      }
    }
  }

  // Larger than the camera's usable view; haze joins the distant ground to the sky.
  box(0,-1.35,0,520,.40,520,"#253d34",landscape);
  box(0,-.95,0,51,.17,37,"#404b5b",landscape,.085);
  for (const side of [-1,1]) {
    // The north/south road sections meet the cross roads at their edges; no coplanar slabs.
    box(0,-.91,side*26,520,.075,6.8,"#343d4a",landscape);
    box(side*31,-.91,0,7.1,.075,45.2,"#343d4a",landscape);
    box(side*31,-.91,side*144.7,7.1,.075,230.6,"#343d4a",landscape);
  }
  // City blocks on all sides, with shader-generated office windows.
  for (let side=0;side<4;side++) {
    for (let i=0;i<12;i++) {
      const id=side*31+i+1, along=(i-5.5)*8.1;
      const reach=52+random(id+500)*24;
      const x=side % 2 ? reach*(side===1 ? 1 : -1) : along;
      const z=side % 2 ? along : reach*(side===2 ? 1 : -1);
      const h=4.8+random(id+30)*17.4;
      const w=3.7+random(id+80)*3.4, d=4.7+random(id+120)*4;
      const colors=["#34344b","#42404d","#474758","#3b4e61"];
      box(x,-.95,z,w,h,d,colors[id%4],facade,.25);
      box(x,h-1.01,z,w+.27,.32,d+.26,"#526175",steel,.12);
      if (i%3===0) box(x,h-.7,z,w*.58,1.37,d*.61,colors[(id+1)%4],facade,.21);
      if (i%4===0) box(x,h+.76,z,.12,1.6,.12,"#a26b70",steel,.025);
    }
  }
  for (let i=0;i<60;i++) {
    const side=i%4, along=(Math.floor(i/4)-7)*4.0 + (random(i+2)-.5)*1.4;
    const reach=(side%2 ? 36.5 : 32.9)+random(i+21)*7;
    const x=side%2 ? reach*(side===1 ? 1 : -1) : along;
    const z=side%2 ? along : reach*(side===2 ? 1 : -1);
    place(trees,tree,x,-.94,z,.65+random(i+971)*.71,["#315143","#3c604e","#2d493e","#445b4f"][i%4],random(i+86)*6.28);
  }
  for (let i=0;i<4;i++) {
    const z=-14+i*5.7, x=-23.0;
    const tint=["#b85448","#428080","#cc944e","#7c5690"][i];
    box(x,-.93,z,3.5,2.62,3.55,"#58616d",paint,.09);
    box(x+.22,1.58,z,4.05,.28,3.83,tint,paint,.12);
    box(x+1.77,.07,z,.08,1.24,2.66,"#665748",paint,.035);
    box(x+1.83,.13,z,.13,.89,2.27,"#de9a55",[.45,.05,.64,2],.028);
    box(x+1.47,.05,z,1.03,.19,3.07,"#a18773",paint,.049);
    for (let j=0;j<7;j++) box(x+2.03,1.31,z+(j-3)*.51,.82,.25,.48,j%2 ? tint : "#d1bd9a",paint,.04);
  }
  box(23.8,-.78,3.4,5.4,.045,22,"#3b4554",landscape,.035);
  for (let i=0;i<6;i++) {
    const x=23.4,z=-5+i*3.35;
    if (i===2) continue;
    const tint=["#626f86","#75424c","#505969","#a77754","#5b7273","#bfc5b9"][i];
    box(x,-.67,z,3.67,.58,1.53,tint,[.37,.55,0,0],.16);
    box(x-.24,-.13,z,2.22,.58,1.41,"#243b50",steel,.22);
    for (const ax of [-1.12,1.13]) for (const az of [-.76,.76]) {
      box(x+ax,-.91,z+az,.62,.47,.25,"#272d37",paint,.086);
    }
    for (const az of [-.48,.48]) {
      box(x+1.84,-.29,z+az,.06,.16,.28,"#dcdfb8",[.45,.1,.85,2],.018);
      box(x-1.84,-.29,z+az,.06,.16,.23,"#a44a4e",[.45,.1,.52,2],.018);
    }
  }
  for (const x of [-21,21]) for (const z of [-16,16]) {
    box(x,-.95,z,1.55,.32,1.55,"#747a83",paint,.12);
    box(x,-.68,z,.34,8.1,.34,"#9e9f9c",steel,.062);
    box(x,7.15,z,1.66,.45,.65,"#4b535c",steel,.09);
    for (let j=-1;j<=1;j++) box(x+j*.51,7.10,z-Math.sign(z)*.33,.36,.24,.13,"#ffcd84",led,.037);
  }

  box(0, -.8, 0, 41, .8, 31, "#3d4b5a", ground, .12);
  box(0, 0, -10.9, 16, .85, 5.2, "#394656", steel, .13);
  box(0, .85, -10.9, 15.7, .08, 4.9, "#283944", paint, .03);
  box(0, .55, -7.92, 15.7, .10, .21, "#ef9632", led, .02);
  box(0, .85, -13.04, 14.6, 5, .34, "#253349", paint, .1);
  box(0, 2.0, -12.8, 10.4, 2.75, .25, "#1b3349", steel, .045);
  for (let i = -8; i <= 8; i++) {
    const h = .25 + 1.62 * Math.pow(Math.cos(i*.37),2);
    box(i*.58, 3.37-h*.5, -12.63, .34, h, .1, i % 3 ? "#67dbf9" : "#f2a64c", led, .03);
  }
  box(0, 6.05, -11, 17, .34, 5.2, "#273b51", steel, .12);
  box(0, 5.76, -8.55, 17, .27, .27, "#708ea1", steel, .05);
  for (const x of [-8.4, 8.4]) {
    for (const z of [-13.35, -8.55]) {
      box(x, 0, z, .38, 6.1, .42, "#8397ab", steel, .065);
      for (let y=.45; y<6; y+=.46) box(x,y,z,.58,.11,.61,"#58768d",steel,.03);
    }
    for (const y of [1.02, 2.08, 3.14]) {
      const sx = x - Math.sign(x)*1.05;
      box(sx, y, -9, .94, .97, .82, "#182634", paint, .072);
      box(sx, y+.10, -8.55, .76, .76, .08, "#354455",net,.033);
    }
    for (let j=0;j<4;j++) box(x*.43,.19*j,-7.05-.24*j,1.4,.21*(j+1),.52,"#4f5d68",steel,.04);
  }
  for (const x of [-5.8, -3, 0, 3, 5.8]) {
    box(x, 5.40, -8.46, .61, .42, .54, "#304453", steel, .075);
    box(x, 5.49, -8.15, .37, .23, .08, x > 0 ? "#70cfff" : "#ffb461", led, .034);
  }
  function fence(x: number, z: number, count: number, alongX: boolean) {
    const length = count * 1.35;
    for (let i = 0; i <= count; i++) {
      box(x + (alongX ? i * 1.35 - length / 2 : 0), 0, z + (alongX ? 0 : i * 1.35 - length / 2), .16, .96, .16, "#acbfbd", steel, .025);
    }
    for (const y of [.26, .80]) box(x, y, z, alongX ? length : .12, .10, alongX ? .12 : length, "#92a9ab", steel,.02);
    box(x,.34,z,alongX ? length : .05,.46,alongX ? .05 : length,"#74828b",net);
  }
  fence(-18.5, 0, 20, false);
  fence(18.5, 5.4, 13, false);
  fence(18.5, -10.6, 4, false);
  fence(-10.7, 8.2, 12, true);
  fence(10.7, 8.2, 12, true);
  fence(-2.55, 11.3, 4, false);
  fence(2.55, 11.3, 4, false);
  box(18.5, .018, -6.3, 3.8, .035, 2.8, "#306d5f");
  for (const z of [-7.8, -4.8]) box(18.5, 0, z, .2, 2.7, .24, "#66cfaa",steel,.04);
  box(18.5, 2.34, -6.3, .38, .36, 3.3, "#54e5b3", led, .07);
  for (const x of [-2.4, 2.4]) box(x, 0, 10.0, .21, 2.75, .24, "#859db0",steel,.04);
  box(0, 2.43, 10, 5.0, .35, .34, "#d9903b", led, .05);
  const area = stage >= 2 ? venuePoint(355, 312) : venuePoint(354, 155);
  if (stage > 0) {
    const width = stage >= 2 ? 4.7 : 14;
    box(area[0], .012, area[2], width, .013, 6, stage >= 2 ? "#67434a" : "#675644");
  }
  people.forEach(({ x, y, shade, size },i) => {
    const [px,, pz] = venuePoint(x, y);
    const scale = 1.4*(.70+size*.27+random(i+5)*.31);
    place(instances,mannequin,px,0,pz,scale,crowdWardrobe[shade] ?? shade,Math.PI+(random(i+20)-.5)*1.45,random(i+446)*6.28);
  });
  return { world: new Float32Array(vertices), instances: new Float32Array(instances), trees: new Float32Array(trees) };
}

export function createVenueRenderer(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("webgl", { alpha: false, antialias: false });
  if (!context) throw new Error("WebGL unavailable");
  const gl = context;
  const instancing = gl.getExtension("ANGLE_instanced_arrays");
  const disposers: (() => void)[] = [];
  function needed<T>(value: T | null, dispose: (item: T) => void): T {
    if (value === null) throw new Error("Graphics allocation failed");
    disposers.push(() => dispose(value));
    return value;
  }
  const dispose = () => disposers.splice(0).reverse().forEach((cleanup) => cleanup());
  function shader(kind: number, source: string) {
    const value = gl.createShader(kind);
    if (!value) throw new Error("No shader slot");
    gl.shaderSource(value, source);
    gl.compileShader(value);
    if (!gl.getShaderParameter(value, gl.COMPILE_STATUS)) {
      const message = gl.getShaderInfoLog(value);
      gl.deleteShader(value);
      throw new Error(message || "Could not compile venue shader");
    }
    return value;
  }
  function program(vertexSource: string, fragmentSource: string) {
    const value = needed(gl.createProgram(), (p) => gl.deleteProgram(p));
    const vertex = shader(gl.VERTEX_SHADER, vertexSource);
    try {
      const fragment = shader(gl.FRAGMENT_SHADER, fragmentSource);
      gl.attachShader(value, vertex);
      gl.attachShader(value, fragment);
      gl.linkProgram(value);
      gl.deleteShader(fragment);
      if (!gl.getProgramParameter(value, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(value) || "Could not link venue renderer");
      }
    } finally {
      gl.deleteShader(vertex);
    }
    const uniforms = Object.fromEntries([
      "eye","forward","right","up","scale","aspect","pass","resolution","sky","detail","fenceMask","shadowMap","mirror","scene","pixel","focus","shadowTexel","time","motion","quality",
    ].map((name) => [name, gl.getUniformLocation(value,name)]));
    const attributes = Object.fromEntries(
      ["point","normal","tint","surface","instance","outfit","variation","corner"].map((name) => [name,gl.getAttribLocation(value,name)]),
    );
    return { value, uniforms, attributes };
  }
  function makeBuffer(data?: Float32Array) {
    const buffer = needed(gl.createBuffer(), (b) => gl.deleteBuffer(b));
    if (data) upload(buffer,data);
    return buffer;
  }
  function upload(buffer: WebGLBuffer, data: Float32Array) {
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
  }
  function texture(width: number, height: number, pixels: Uint8Array | null, wrap = false, nearest = false) {
    const value = needed(gl.createTexture(), (t) => gl.deleteTexture(t));
    gl.bindTexture(gl.TEXTURE_2D,value);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,width,height,0,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,nearest ? gl.NEAREST : gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,nearest ? gl.NEAREST : gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,wrap ? gl.REPEAT : gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,wrap ? gl.REPEAT : gl.CLAMP_TO_EDGE);
    return value;
  }
  function target(nearest = false) {
    const image = texture(1,1,null,false,nearest);
    const fb = needed(gl.createFramebuffer(), (f) => gl.deleteFramebuffer(f));
    const depth = needed(gl.createRenderbuffer(), (r) => gl.deleteRenderbuffer(r));
    let width = 0, height = 0;
    function bind(w: number,h: number) {
      gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
      if (w !== width || h !== height) {
        width=w; height=h;
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D,image);
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
        gl.bindRenderbuffer(gl.RENDERBUFFER,depth);
        gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,w,h);
        gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,image,0);
        gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,depth);
        if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error("Incomplete venue render target");
      }
      gl.viewport(0,0,w,h);
    }
    return { image, bind };
  }
  function makeMaps() {
    const sky = new Uint8Array(128*64*4);
    for (let y=0;y<64;y++) for (let x=0;x<128;x++) {
      const height = Math.sin((y/63-.5)*Math.PI);
      const horizon = Math.exp(-Math.abs(height)*3.8);
      const sunset = (.5+.5*Math.cos((x/128-.30)*Math.PI*2))*horizon;
      const upper = Math.max(0,height);
      // Broad cool and warm studio panels illuminate glossy surfaces from opposing sides.
      const cool = Math.exp(-Math.pow((x/128-.62)/.10,4)-Math.pow((y/64-.75)/.18,4));
      const gold = Math.exp(-Math.pow((x/128-.29)/.13,4)-Math.pow((y/64-.63)/.11,4));
      sky.set([24+50*sunset+25*upper+85*gold+26*cool,30+36*horizon+36*upper+44*gold+72*cool,
        59+40*horizon+67*upper+14*gold+75*cool,255],(y*128+x)*4);
    }
    const size=128;
    const data = new Uint8Array(size*size*4);
    const mask = new Uint8Array(size*size*4);
    function canvasMap(channelData: Uint8Array) {
      const source=document.createElement("canvas");
      source.width=source.height=size;
      const ctx=source.getContext("2d");
      if (!ctx) return texture(size,size,channelData,true);
      const image=ctx.createImageData(size,size);
      image.data.set(channelData);
      ctx.putImageData(image,0,0);
      const imageTexture=texture(size,size,null,true);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,source);
      return imageTexture;
    }
    const grain = (x: number,y: number) => {
      const a=x*Math.PI/64, b=y*Math.PI/64;
      const stain=.43*Math.sin(a*2.0+Math.sin(b*3.))*Math.cos(b*2.);
      const grit=(random((x+128)%128+((y+128)%128)*128)-.5)*.21;
      const scratch=.20*Math.pow(.5+.5*Math.cos(a*21.+b*3.),18)*Math.pow(.5+.5*Math.sin(b*4.),2);
      return stain + .24*Math.cos((a+b)*6.) + grit + scratch;
    };
    for (let y=0;y<size;y++) for (let x=0;x<size;x++) {
      const value=grain(x,y);
      const lattice=(x+y+256)%16<3 || (x-y+256)%16<3;
      const opacity=lattice ? 255 : 0, index=(y*size+x)*4;
      data.set([128+125*(grain(x+1,y)-value),128+125*(grain(x,y+1)-value),128+124*value,255],index);
      mask.set([opacity,opacity,opacity,255],index);
    }
    return { sky: texture(128,64,sky), details: canvasMap(data), fence: canvasMap(mask) };
  }
  try {
    const lit = program(sceneVertex, sceneFragment);
    const shadow = program(sceneVertex, shadowFragment);
    const post = program(postVertex, postFragment);
    const stageBuffer = makeBuffer();
    const mannequin = attendeeMesh();
    const tree = treeMesh();
    const peopleBuffer = makeBuffer(new Float32Array(mannequin));
    const treeBuffer = makeBuffer(new Float32Array(tree));
    const placements = makeBuffer();
    const treePlacements = makeBuffer();
    const screen = makeBuffer(new Float32Array([-1,-1,3,-1,-1,3]));
    const maps = makeMaps();
    const shadeTarget = target(true);
    const reflectTarget = target();
    const sceneTarget = target();
    let loadedStage = -1, count = 0, crowdCount = 0, treeCount = 0, shadowSize=0;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const compact = matchMedia("(pointer: coarse)");
    let frameId=0, lastFrame=0, visible=true;
    let current: { stage: number; people: Attendee[]; camera: Camera } | undefined;
    const visibility = new IntersectionObserver(([entry]) => {
      visible=entry.isIntersecting;
      if (visible) {
        if (current) draw(current.stage,current.people,current.camera,performance.now(),true);
        schedule();
      }
    });
    visibility.observe(canvas);
    disposers.push(() => visibility.disconnect());
    disposers.push(() => cancelAnimationFrame(frameId));
    const active = new Set<number>();
    function clearAttributes() {
      for (const slot of active) {
        instancing?.vertexAttribDivisorANGLE(slot,0);
        gl.disableVertexAttribArray(slot);
      }
      active.clear();
    }
    function attribute(slot: number, size: number, stride: number, offset: number, divisor = 0) {
      if (slot < 0) return;
      gl.enableVertexAttribArray(slot);
      gl.vertexAttribPointer(slot,size,gl.FLOAT,false,stride,offset);
      instancing?.vertexAttribDivisorANGLE(slot,divisor);
      active.add(slot);
    }
    function sampler(uniform: WebGLUniformLocation | null, unit: number, image: WebGLTexture) {
      gl.activeTexture(gl.TEXTURE0+unit);
      gl.bindTexture(gl.TEXTURE_2D,image);
      gl.uniform1i(uniform,unit);
    }
    function view(uniforms: ReturnType<typeof program>["uniforms"], camera: Camera, aspect: number) {
      const basis = cameraBasis(camera);
      for (const name of ["eye", "forward", "right", "up"] as const) {
        gl.uniform3fv(uniforms[name], basis[name]);
      }
      gl.uniform1f(uniforms.scale,focal);
      gl.uniform1f(uniforms.aspect,aspect);
    }
    function drawWorld(pipeline: ReturnType<typeof program>) {
      const a = pipeline.attributes;
      function mesh(buffer: WebGLBuffer) {
        gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
        attribute(a.point,3,52,0);
        attribute(a.normal,3,52,12);
        attribute(a.tint,3,52,24);
        attribute(a.surface,4,52,36);
      }
      clearAttributes();
      if (a.instance >= 0) gl.vertexAttrib4f(a.instance,0,0,0,1);
      if (a.outfit >= 0) gl.vertexAttrib3f(a.outfit,1,1,1);
      if (a.variation >= 0) gl.vertexAttrib2f(a.variation,0,-1);
      mesh(stageBuffer);
      gl.drawArrays(gl.TRIANGLES,0,count);
      if (instancing) {
        for (const [buffer,offsets,count,size] of [[treeBuffer,treePlacements,treeCount,tree.length/13],[peopleBuffer,placements,crowdCount,mannequin.length/13]] as const) {
          if (!count) continue;
          mesh(buffer);
          gl.bindBuffer(gl.ARRAY_BUFFER,offsets);
          attribute(a.instance,4,36,0,1);
          attribute(a.outfit,3,36,16,1);
          attribute(a.variation,2,36,28,1);
          instancing.drawArraysInstancedANGLE(gl.TRIANGLES,0,size,count);
        }
      }
      clearAttributes();
    }
    function draw(stage: number, people: Attendee[], camera: Camera, now: number, refresh: boolean) {
        if (gl.isContextLost()) return;
        const mobile = compact.matches || canvas.clientWidth < 490;
        const ratio = Math.min(mobile ? 1.15 : 1.5, window.devicePixelRatio || 1,(mobile ? 850 : 1280)/Math.max(1,canvas.clientWidth));
        const width = Math.round(canvas.clientWidth*ratio), height = Math.round(canvas.clientHeight*ratio);
        if (!width || !height) return;
        if (canvas.width !== width || canvas.height !== height) { canvas.width=width; canvas.height=height; refresh=true; }
        gl.enable(gl.DEPTH_TEST);
        const stageChanged=loadedStage!==stage;
        const shadowResolution=mobile ? 1024 : 2048;
        if (stageChanged) {
          const mesh = geometry(stage,people,mannequin,tree,!!instancing);
          upload(stageBuffer,mesh.world);
          upload(placements,mesh.instances);
          upload(treePlacements,mesh.trees);
          count=mesh.world.length/13;
          crowdCount=mesh.instances.length/9;
          treeCount=mesh.trees.length/9;
          loadedStage=stage;
        }
        if (stageChanged || shadowSize!==shadowResolution) {
          shadowSize=shadowResolution;
          shadeTarget.bind(shadowSize,shadowSize);
          gl.clearColor(1,1,1,1);
          gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
          gl.useProgram(shadow.value);
          gl.uniform1f(shadow.uniforms.pass,2);
          gl.enable(gl.POLYGON_OFFSET_FILL);
          gl.polygonOffset(1.1, 1.2);
          drawWorld(shadow);
          gl.disable(gl.POLYGON_OFFSET_FILL);
        }
        gl.useProgram(lit.value);
        function litPass(pass: number,w: number,h: number) {
          gl.clearColor(.079,.123,.190,1);
          gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
          view(lit.uniforms,camera,width/height);
          gl.uniform1f(lit.uniforms.pass,pass);
          gl.uniform1f(lit.uniforms.time,(now % 400000)*.001);
          gl.uniform1f(lit.uniforms.motion,reducedMotion.matches ? 0 : 1);
          gl.uniform1f(lit.uniforms.shadowTexel,1/shadowSize);
          gl.uniform2f(lit.uniforms.resolution,w,h);
          sampler(lit.uniforms.sky,0,maps.sky);
          sampler(lit.uniforms.detail,1,maps.details);
          sampler(lit.uniforms.shadowMap,2,shadeTarget.image);
          sampler(lit.uniforms.mirror,3,pass ? maps.sky : reflectTarget.image);
          sampler(lit.uniforms.fenceMask,4,maps.fence);
          drawWorld(lit);
        }
        if (refresh) {
          const reduction=mobile ? 3 : 2;
          const halfWidth=Math.max(1,Math.round(width/reduction)), halfHeight=Math.max(1,Math.round(height/reduction));
          reflectTarget.bind(halfWidth,halfHeight);
          litPass(1,halfWidth,halfHeight);
        }
        sceneTarget.bind(width,height);
        litPass(0,width,height);
        gl.bindFramebuffer(gl.FRAMEBUFFER,null);
        gl.viewport(0,0,width,height);
        gl.disable(gl.DEPTH_TEST);
        gl.useProgram(post.value);
        view(post.uniforms,camera,width/height);
        gl.uniform2f(post.uniforms.pixel,1/width,1/height);
        gl.uniform1f(post.uniforms.focus,camera.distance);
        gl.uniform1f(post.uniforms.quality,mobile ? 0 : 1);
        sampler(post.uniforms.scene,0,sceneTarget.image);
        gl.bindBuffer(gl.ARRAY_BUFFER,screen);
        attribute(post.attributes.corner,2,0,0);
        gl.drawArrays(gl.TRIANGLES,0,3);
        clearAttributes();
    }
    function schedule() {
      if (frameId || !current || !visible || reducedMotion.matches || gl.isContextLost()) return;
      frameId=requestAnimationFrame((now) => {
        frameId=0;
        if (!visible || reducedMotion.matches || !current || gl.isContextLost()) return;
        const frameBudget=compact.matches || canvas.clientWidth<490 ? 54 : 33;
        if (now-lastFrame>=frameBudget) {
          lastFrame=now;
          draw(current.stage,current.people,current.camera,now,false);
        }
        schedule();
      });
    }
    const motionChanged = () => {
      if (current) draw(current.stage,current.people,current.camera,performance.now(),true);
      schedule();
    };
    reducedMotion.addEventListener("change",motionChanged);
    disposers.push(() => reducedMotion.removeEventListener("change",motionChanged));
    return {
      draw(stage: number, people: Attendee[], camera: Camera) {
        current={stage,people,camera};
        draw(stage,people,camera,performance.now(),true);
        schedule();
      },
      dispose,
    };
  } catch (error) {
    dispose();
    throw error;
  }
}
