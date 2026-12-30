const filmic = `
vec3 aces(vec3 c) {
  return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
}
vec3 srgb(vec3 c) {
  return mix(12.92*c,1.055*pow(max(c,vec3(.00001)),vec3(1./2.4))-.055,step(vec3(.0031308),c));
}
vec3 displayColor(vec3 light) {
  return srgb(aces(light*.8));
}
const vec3 duskFog = vec3(.040,.032,.080);
vec3 dusk(vec3 direction) {
  float height=max(direction.y,0.);
  vec2 azimuth=normalize(direction.xz+vec2(.0001));
  float warm=pow(max(0.,dot(azimuth,vec2(-.45,-.893))),3.);
  vec3 horizon=mix(duskFog,vec3(.24,.086,.085),warm*.64+.07);
  vec3 upper=mix(vec3(.018,.019,.059),vec3(.006,.010,.030),smoothstep(.20,1.,height));
  return mix(horizon,upper,1.-exp(-height*6.0));
}`;

export const sceneVertex = `
attribute vec3 point, normal, tint;
attribute vec4 surface, instance;
attribute vec3 outfit;
attribute vec2 variation;
uniform vec3 eye, forward, right, up;
uniform float scale, aspect, pass, time, motion;
varying vec3 world, face, color;
varying vec4 material;
varying float depth;
vec3 shadowPosition(vec3 p) {
  return vec3((p.x - .6*p.y)/25., (p.z - .45*p.y)/20., (10.-p.y)/14.);
}
void main() {
  float c=cos(variation.x), s=sin(variation.x);
  vec3 local=vec3(c*point.x-s*point.z,point.y,s*point.x+c*point.z);
  if (variation.y>=0. && pass<1.5) {
    float sway=sin(time*1.45+variation.y)*.048*motion;
    local.xz+=vec2(sway,sway*.38)*point.y*point.y;
  }
  vec3 original = local * instance.w + instance.xyz;
  world = original;
  face = vec3(c*normal.x-s*normal.z,normal.y,s*normal.x+c*normal.z);
  material = surface;
  color = surface.w > 4.5 ? outfit : tint;
  if (pass > 1.5) {
    vec3 lightClip = shadowPosition(original);
    depth = lightClip.z;
    gl_Position = vec4(lightClip.xy, depth * 2. - 1., 1.);
  } else {
    vec3 p = original;
    if (pass > .5) p.y = -p.y;
    vec3 delta = p - eye;
    depth = dot(delta, forward);
    gl_Position = vec4(dot(delta, right)*scale/aspect, dot(delta, up)*scale, depth*1.002-.601, depth);
  }
}`;

export const shadowFragment = `
precision highp float;
varying float depth;
varying vec4 material;
void main() {
  if (material.w > 2.5 && material.w < 3.5) discard;
  if (material.w > 3.5 && material.w < 4.5) discard;
  float packedDepth = clamp(depth,0.,.99999)*255.;
  gl_FragColor = vec4(floor(packedDepth)/255.,fract(packedDepth),0.,1.);
}`;

export const sceneFragment = `
precision highp float;
uniform vec3 eye;
uniform float pass;
uniform vec2 resolution;
uniform float shadowTexel;
uniform sampler2D sky, detail, fenceMask, shadowMap, mirror;
varying vec3 world, face, color;
varying vec4 material;
varying float depth;
const vec3 lightDir = vec3(.480,.800,.360);
const float PI = 3.14159265;
${filmic}
vec3 environment(vec3 d) {
  vec2 uv = vec2(atan(d.z, d.x)/(2.*PI)+.5, asin(clamp(d.y,-1.,1.))/PI+.5);
  return texture2D(sky, uv).rgb;
}
float shadow(vec3 p, vec3 normal) {
  float ndotl = clamp(dot(normal,lightDir),0.,1.);
  p += normal*mix(.065,.026,ndotl);
  vec2 uv = vec2((p.x-.6*p.y)/25., (p.z-.45*p.y)/20.)*.5+.5;
  if (uv.x<.005 || uv.y<.005 || uv.x>.995 || uv.y>.995) return 1.;
  float depthLight = (10.-p.y)/14. - mix(.0052,.0022,ndotl);
  float visibility = 0.;
  for (int x=-1;x<=1;x++) for (int y=-1;y<=1;y++) {
    vec2 stored=texture2D(shadowMap,uv+vec2(float(x),float(y))*shadowTexel*2.3).rg;
    visibility += step(depthLight,stored.x+stored.y/255.);
  }
  float edge=smoothstep(.39,.49,max(abs(uv.x-.5),abs(uv.y-.5)));
  return mix(visibility/9.,1.,edge);
}
vec3 flood(vec3 p, vec3 N, vec3 origin) {
  vec3 delta=origin-p;
  float distance2=dot(delta,delta);
  vec3 L=delta*inversesqrt(max(.01,distance2));
  vec3 direction=normalize(vec3(-sign(origin.x)*.45,-.84,-sign(origin.z)*.43));
  float cone=smoothstep(.55,.86,dot(-L,direction));
  return vec3(1.,.57,.32)*cone*max(0.,dot(N,L))*26./(15.+distance2);
}
float groundHash(vec2 cell) {
  return fract(sin(dot(cell,vec2(12.73,49.97)))*12831.51);
}
float groundMottle(vec2 p) {
  vec2 cell=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(groundHash(cell),groundHash(cell+vec2(1.,0.)),f.x),
             mix(groundHash(cell+vec2(0.,1.)),groundHash(cell+vec2(1.,1.)),f.x),f.y);
}
vec3 stageSpot(vec3 p, vec3 N, vec3 origin, vec3 target) {
  vec3 delta=origin-p;
  float distance2=dot(delta,delta);
  vec3 L=delta*inversesqrt(max(.01,distance2));
  float cone=smoothstep(.72,.94,dot(-L,normalize(target-origin)));
  return vec3(.99,.83,.70)*cone*(.29+.71*max(0.,dot(N,L)))*122./(11.+distance2);
}
void main() {
  float type = material.w;
  bool concrete = type > .5 && type < 1.5;
  bool contact = type > 2.5 && type < 3.5;
  bool mesh = type > 3.5 && type < 4.5;
  bool landscape = type > 6.5;
  bool building = type > 5.5 && type < 6.5;
  if (pass > .5 && (concrete || contact || landscape || world.y < .035)) discard;
  vec3 rawNormal = normalize(face);
  vec3 tangent = abs(rawNormal.y)>.85 ? vec3(1.,0.,0.) : normalize(cross(vec3(0.,1.,0.),rawNormal));
  vec3 bitangent = normalize(cross(rawNormal,tangent));
  vec2 uv = vec2(dot(world,tangent),dot(world,bitangent));
  vec4 grain = texture2D(detail, uv*(concrete ? .48 : material.y>.7 ? 2.4 : 1.1));
  if (mesh && texture2D(fenceMask, uv*1.25).r < .5) discard;
  if (concrete || landscape) {
    float mottle=groundMottle(world.xz*.25)*.73+groundMottle(world.xz*.78)*.27;
    grain.b=mix(.5,mottle,.29)+(.10*(grain.b-.5))*(1.-smoothstep(20.,52.,depth));
  }
  vec3 N = normalize(rawNormal + (tangent*(grain.r-.5)+bitangent*(grain.g-.5))*(concrete ? .17 : landscape ? .035 : .10));
  vec3 V = normalize(eye-world);
  vec3 H = normalize(V+lightDir);
  float NL = max(dot(N,lightDir),0.), NV = max(dot(N,V),.02);
  float NH = max(dot(N,H),0.), VH = max(dot(V,H),0.);
  float rough = clamp(material.x + (grain.b-.5)*.28, .10, .98);
  vec2 pool=(world.xz-vec2(0.,-5.9))*vec2(.12,.41);
  float wet = (1.-smoothstep(.70,1.13,length(pool)+(grain.b-.5)*.29))*float(concrete);
  rough = mix(rough,.18,wet);
  float metal = material.y;
  vec3 base = pow(color,vec3(2.15)) * mix(.55,1.25,grain.b) * (1.-wet*.32);
  vec3 f0 = mix(vec3(.04),base,metal);
  vec3 F = f0 + (1.-f0)*pow(1.-VH,5.);
  float r2 = pow(rough,4.);
  float d = r2/(PI*pow(max(.002,NH*NH*(r2-1.)+1.),2.));
  float k = pow(rough+1.,2.)*.125;
  float g = NV/(NV*(1.-k)+k) * NL/max(.01,NL*(1.-k)+k);
  vec3 brdf = (1.-F)*base*(1.-metal)/PI + F*d*g/max(.08,4.*NV*NL);
  float occlusion = mix(.58,1.,smoothstep(0.,1.1,world.y+.12));
  if (concrete) occlusion = 1.;
  vec3 hemisphere=mix(vec3(.051,.040,.050),vec3(.112,.149,.246),N.y*.5+.5);
  vec3 ambient = base*(environment(N)*.50 + hemisphere)*occlusion;
  vec3 bounce = vec3(1.,.53,.30)*base*.46*exp(-length((world-vec3(0.,1.,-11.))*vec3(.14,.34,.10)));
  vec3 reflection = environment(mix(reflect(-V,N),N,rough*.65))*f0*(1.-rough*.63)*.48;
  vec3 result = brdf*NL*mix(.22,1.,shadow(world,rawNormal))*vec3(1.72,1.69,1.88)
              + ambient + bounce + reflection + base*material.z;
  if (abs(world.x)<39. && abs(world.z)<38.) {
    result+=base*(flood(world,N,vec3(-21.,7.42,-16.))+flood(world,N,vec3(21.,7.42,-16.))
      +flood(world,N,vec3(-21.,7.42,16.))+flood(world,N,vec3(21.,7.42,16.)));
    float wash=exp(-length((world-vec3(0.,.8,-5.))*vec3(.115,.26,.14)));
    result+=base*wash*mix(vec3(.60,.16,.31),vec3(.14,.42,.86),smoothstep(-7.,7.,world.x));
  }
  if (abs(world.x)<18. && world.z>-14. && world.z<14.) {
    result+=base*(stageSpot(world,N,vec3(-6.1,5.6,-8.4),vec3(-3.,.7,-1.))
                  +stageSpot(world,N,vec3(6.1,5.6,-8.4),vec3(4.,.7,1.)));
    // Front fill keeps faces and the screen readable from the entry-side camera.
    vec3 fillDelta=vec3(0.,7.,5.)-world;
    result+=base*vec3(.58,.68,1.)*(.32+.68*max(0.,dot(N,normalize(fillDelta))))
      *exp(-length((world-vec3(0.,1.2,-2.))*vec3(.095,.17,.08)))*.64;
  }
  if (building && abs(N.y)<.28 && world.y>.2) {
    vec2 grid=vec2(uv.x*.85,world.y*.76);
    vec2 cell=floor(grid);
    vec2 pane=abs(fract(grid)-.5);
    float lit=step(.58,fract(sin(dot(cell+floor(world.xz*.13),vec2(11.7,41.3)))*12471.34));
    float frame=(1.-smoothstep(.24,.30,pane.x))*(1.-smoothstep(.15,.23,pane.y));
    result+=frame*mix(vec3(.008,.015,.03),vec3(.55,.29,.15),lit)*.48;
  }
  if (wet>.015 && pass < .5) {
    vec2 screen = gl_FragCoord.xy/resolution;
    vec2 distortion = (grain.rg-.5)*.009;
    vec3 reflected = texture2D(mirror,screen+distortion).rgb;
    float fresnel = wet*(.26 + .36*pow(1.-NV,3.));
    result = mix(result, pow(reflected,vec3(2.05))*1.19, fresnel);
  }
  if (contact) result *= .28;
  float haze = 1.-exp(-max(0.,length(world-eye)-62.)*.011);
  vec3 fogColor=mix(duskFog,dusk(normalize(world-eye)),smoothstep(124.,245.,depth)*.80);
  result = mix(result,fogColor,haze);
  gl_FragColor = vec4(displayColor(result), clamp(depth/145.,0.,.994));
}`;

export const postVertex = `
attribute vec2 corner;
varying vec2 uv;
void main() { uv=corner*.5+.5; gl_Position=vec4(corner,0.,1.); }`;

export const postFragment = `
precision highp float;
uniform sampler2D scene;
uniform vec2 pixel;
uniform vec3 eye, forward, right, up;
uniform float aspect, scale, focus, quality;
varying vec2 uv;
${filmic}
vec3 bright(vec3 c) { return c*smoothstep(.90,1.,max(c.r,max(c.g,c.b))); }
float stars(vec3 ray) {
  if (ray.y<.17) return 0.;
  vec2 cell=vec2(atan(ray.z,ray.x),asin(clamp(ray.y,-1.,1.)))*vec2(25.,34.);
  float id=fract(sin(dot(floor(cell),vec2(13.82,67.18)))*22194.45);
  vec2 at=vec2(.22+id*.49,.25+fract(id*239.4)*.46);
  return step(.986,id)*(1.-smoothstep(.035,.10,length(fract(cell)-at)))*smoothstep(.17,.37,ray.y);
}
float beam(vec3 p, vec3 source, vec3 axis) {
  vec3 q = p-source;
  float travel = dot(q,axis);
  float radius = length(q-axis*travel);
  return (1.-smoothstep(.06 + travel*.095,.21 + travel*.16,radius))
    * smoothstep(0.,.45,travel) * (1.-smoothstep(5.,10.,travel));
}
void main() {
  vec4 center = texture2D(scene,uv);
  vec2 ndc=uv*2.-1.;
  vec3 ray=normalize(forward+right*ndc.x*aspect/scale+up*ndc.y/scale);
  float edge=1.-smoothstep(.29,.92,length(ndc*vec2(.68,.53)))*.17;
  if (center.a>.998) {
    gl_FragColor=vec4(displayColor(dusk(ray)+stars(ray)*vec3(.83,.83,1.))*edge,1.);
    return;
  }
  float depth = center.a*145.;
  float blur = mix(1.45,4.,quality)*smoothstep(9.,41.,abs(depth-focus));
  vec3 color = center.rgb*.52;
  vec3 glow = bright(center.rgb)*.16;
  float ao=0.;
  for (int i=0;i<6;i++) {
    if (quality<.5 && i>=4) break;
    float angle = float(i)*mix(1.5708,1.0472,quality);
    vec2 offset=vec2(cos(angle),sin(angle))*pixel;
    vec4 sampleColor = texture2D(scene,uv+offset*blur);
    color += mix(center.rgb,sampleColor.rgb,1.-smoothstep(.045,.15,abs(sampleColor.a-center.a)))*mix(.12,.08,quality);
    glow += bright(texture2D(scene, uv+offset*5.).rgb)*.088;
    if (quality>.5) glow += bright(texture2D(scene, uv+offset*12.).rgb)*.045;
    float gap=depth-texture2D(scene,uv+offset*clamp(230./max(12.,depth),3.,9.)).a*145.;
    ao += smoothstep(.37,1.5,gap)*(1.-smoothstep(2.2,6.5,gap));
  }
  vec3 shafts=vec3(0.);
  for (int i=0;i<8;i++) {
    if (quality<.5 && i>=4) break;
    float y = (float(i)+.45)*mix(1.38,.69,quality);
    float t = (y-eye.y)/min(-.0001,ray.y);
    vec3 p = eye+ray*t;
    if (ray.y<0. && t>0. && t*dot(ray,forward)<depth+.5 && abs(p.x)<13. && p.z<3. && p.z>-14.) {
      shafts += vec3(1.,.65,.31)*beam(p,vec3(-5.8,5.55,-8.45),normalize(vec3(.49,-.58,.76)))*.046;
      shafts += vec3(.38,.63,1.)*beam(p,vec3(5.8,5.55,-8.45),normalize(vec3(-.49,-.61,.78)))*.052;
      shafts += vec3(1.,.48,.25)*beam(p,vec3(0.,5.55,-8.45),normalize(vec3(.03,-.47,.86)))*.038;
    }
  }
  float occlusion=1.-ao*mix(.035,.042,quality)*(1.-smoothstep(29.,84.,depth));
  gl_FragColor=vec4((color*occlusion+glow*.56+shafts*mix(1.42,1.,quality))*edge,1.);
}`;
