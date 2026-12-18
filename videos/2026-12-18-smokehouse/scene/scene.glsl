// scene.glsl: colonial smokehouse. One world, one site (u_site unused), kept light.
// Smokehouse at the origin: 3.6 m square (about 12 ft), plank walls 2.4 m high, steep pyramid roof to 4.4 m.
// Door on the +x wall. u_cut removes the front (+z) wall for inside views.
// Yard props on +x: butcher table at (5,0,3), salt tub at (5.5,0,0.5). Farmhouse far back at (-9,0,-7).

float sdBox(vec3 p, vec3 b){ return sdRoundBox(p,b,0.0); }
const float HW=1.8, WH=2.4, RH=2.0, RB=2.1;

// ham hanging (y up) or lying (along x); material: red raw, green patches when rotting, brown when smoked
float hamShape(vec3 q){ return min(sdEllipsoid(q,vec3(0.15,0.27,0.13)), sdCapsule(q,vec3(0.0,0.2,0.0),vec3(0.0,0.36,0.0),0.035)); }
float hamId(vec3 q, float rotK, float darkK){
  float n=noise2(q.xy*7.0+q.z*3.0);
  if(n<darkK*1.1) return 3.0;
  if(n<rotK*0.55) return 11.0;
  return 9.05;
}

vec2 house(vec3 p){
  vec2 res=vec2(1e3,3.0);
  float b=sdBox(p-vec3(0.0,2.3,0.0),vec3(2.6,2.4,2.6));
  if(b>0.4) return vec2(b,3.0);
  // plank walls, rising with u_walls
  if(u_walls>0.01){
    float w=max(sdBox(p-vec3(0.0,WH*0.5,0.0),vec3(HW,WH*0.5,HW)), -sdBox(p-vec3(0.0,WH*0.5,0.0),vec3(HW-0.08,WH,HW-0.08)));
    vec2 a=abs(p.xz);
    float t=a.x>a.y ? p.z : p.x, n=max(a.x,a.y);
    float g=abs(fract(t/0.28)-0.5)*0.28-0.012;
    w=max(w,-max(g,n-(HW-0.025)));                       // board seams
    w=rise(w,p,u_walls,WH);
    if(u_cut>0.5) w=max(w,p.z-1.3);
    res=vec2(w,3.0);
    // door with hasp on the +x wall
    float dr=sdBox(p-vec3(HW+0.02,0.95,0.0),vec3(0.03,0.95,0.42));
    dr=rise(dr,p,u_walls,WH);
    res=opU(res,vec2(dr,3.0));
  }
  // steep pyramid roof
  if(u_roof>0.01){
    vec3 q=drop(p,u_roof)-vec3(0.0,WH,0.0);
    float L=sqrt(RH*RH+RB*RB);
    float r=max(max(abs(q.x),abs(q.z))*RH/L+q.y*RB/L-RH*RB/L,-q.y);
    r=max(r,-(q.y-0.0)-0.12);
    if(u_cut>0.5) r=max(r,p.z-1.3);
    res=opU(res,vec2(r,3.0));
  }
  // rafter poles across the inside, and hams on hooks
  if(u_hang>0.01){
    float iz=clamp(floor(p.z/0.9+0.5),-1.0,1.0);
    res=opU(res,vec2(sdCapsule(p,vec3(-HW,2.3,iz*0.9),vec3(HW,2.3,iz*0.9),0.05),3.0));
    float ix=clamp(floor(p.x/0.9+0.5),-1.0,1.0);
    vec3 q=p-vec3(ix*0.9,1.75,iz*0.9);
    float k=(iz+1.0)*3.0+(1.0-ix);
    if(k<count(u_hang,9.0)-0.5){
      float sw=0.08*sin(u_time*1.3+k);
      q.xy=rot(sw)*q.xy;
      res=opU(res,vec2(hamShape(q),hamId(q,0.0,u_dark)));
      res=opU(res,vec2(sdCapsule(q,vec3(0.0,0.36,0.0),vec3(0.0,0.55,0.0),0.012),13.0));
    } else res=opU(res,vec2(0.3,3.0));
  }
  // paired studs along the back wall
  if(u_studs>0.01){
    vec3 q=drop(p,u_studs);
    float ix=clamp(floor(q.x/0.6+0.5),-2.0,2.0);
    vec3 s=vec3(abs(q.x-ix*0.6)-0.07,q.y-1.2,q.z+HW-0.14);
    res=opU(res,vec2(sdBox(s,vec3(0.04,1.2,0.05)),3.0));
  }
  // padlock on the door hasp
  if(u_lock>0.01){
    vec3 q=drop(p,u_lock)-vec3(HW+0.1,1.05,0.32);
    res=opU(res,vec2(sdRoundBox(q,vec3(0.04,0.07,0.06),0.01),14.0));
    res=opU(res,vec2(sdTorus(vec3(q.y-0.09,q.x,q.z),vec2(0.045,0.012)),7.0));
  }
  // fire on the dirt floor: two crossed logs and flickering flames
  if(u_fire>0.01){
    res=opU(res,vec2(sdCapsule(p,vec3(-0.35,0.08,-0.15),vec3(0.35,0.08,0.15),0.07),3.0));
    res=opU(res,vec2(sdCapsule(p,vec3(-0.3,0.12,0.2),vec3(0.3,0.12,-0.2),0.07),3.0));
    float fx=clamp(floor(p.x/0.18+0.5),-1.0,1.0);
    vec3 q=p-vec3(fx*0.18,0.15,0.0);
    float hh=u_fire*(0.22+0.08*sin(u_time*11.0+fx*2.1));
    q.x+=0.03*sin(u_time*9.0+q.y*8.0);
    res=opU(res,vec2(sdEllipsoid(q-vec3(0.0,hh,0.0),vec3(0.06,hh,0.06)),14.0));
  }
  return res;
}

// smoke: puffs rising inside from the fire, and wisps seeping out of the cracks and the roof
float smoke(vec3 p){
  float d=1e3;
  if(u_smoke<0.01) return d;
  float b=sdBox(p-vec3(0.0,3.4,0.0),vec3(3.2,3.6,3.2));
  if(b>0.5) return b;
  // inside column
  for(int i=0;i<3;i++){
    float f=fract(u_time*0.35+float(i)/3.0);
    d=smin(d,sdSphere(p-vec3(0.15*sin(f*6.0+float(i)),0.4+1.8*f,0.0),(0.15+0.35*f)*u_smoke),0.25);
  }
  // wisps out of the wall cracks (folded onto the +x wall): two puffs per crack, merged into a curl
  vec3 q=vec3(abs(p.x),p.y,abs(p.z));
  if(q.z>q.x) q.xz=q.zx;
  float iz=clamp(floor(q.z/0.9),0.0,1.0);
  for(int j=0;j<2;j++){
    float f=fract(u_time*0.45+iz*0.37+float(j)*0.5);
    d=smin(d,sdSphere(q-vec3(HW+0.05+0.6*f,1.3+0.9*iz+1.4*f,0.45+0.9*iz),(0.08+0.3*f)*u_smoke),0.3);
  }
  // plume from the roof peak
  for(int j=0;j<3;j++){
    float g=fract(u_time*0.3+float(j)/3.0);
    d=smin(d,sdSphere(p-vec3(0.5*g,WH+RH-0.1+1.8*g,0.2*g),(0.15+0.45*g)*u_smoke),0.35);
  }
  d+=0.04*noise2(p.xy*5.0+p.z*2.0+u_time*0.5);
  return d;
}

vec2 yard(vec3 p){
  vec2 res=vec2(1e3,3.0);
  float b=sdBox(p-vec3(5.2,0.9,1.9),vec3(1.4,1.2,2.2));
  if(b>0.4) return vec2(b,3.0);
  // butcher table with hams lying in a row
  float tb=sdBox(p-vec3(5.0,0.83,3.0),vec3(0.75,0.04,0.38));
  tb=min(tb,sdBox(vec3(abs(p.x-5.0)-0.65,p.y-0.4,p.z-3.0),vec3(0.05,0.4,0.32)));
  res=opU(res,vec2(tb,3.0));
  if(u_meat>0.01){
    float ix=clamp(floor((p.x-5.0)/0.32+0.5),-2.0,2.0);
    vec3 q=p-vec3(5.0+ix*0.32,1.0,3.0);
    q=vec3(q.z,q.x,q.y);                       // lying along z
    if(ix+2.0<count(u_meat,5.0)-0.5) res=opU(res,vec2(hamShape(q),hamId(q,u_rot,0.0)));
    else res=opU(res,vec2(0.2,3.0));
  }
  // salt tub on two stones, hams packed in, brine dripping into a puddle
  if(u_tub>0.01){
    vec3 q=drop(p-vec3(5.5,0.0,0.5),u_tub);
    float t=sdCylinder(q-vec3(0.0,0.75,0.0),0.42,0.45);
    t=max(t,-sdCylinder(q-vec3(0.0,0.85,0.0),0.42,0.4));
    res=opU(res,vec2(t,3.0));
    res=opU(res,vec2(sdBox(vec3(abs(q.x)-0.32,q.y-0.16,q.z),vec3(0.1,0.16,0.3)),2.0));
    if(u_salt>0.01){
      float s=sdCylinder(q-vec3(0.0,0.4+0.3*u_salt,0.0),0.3*u_salt,0.41)-0.015*noise2(q.xz*30.0);
      res=opU(res,vec2(s,12.0));
      vec3 h=q-vec3(0.12,0.95,0.05);
      res=opU(res,vec2(hamShape(h),9.05));
    }
    if(u_brine>0.01){
      float hx=clamp(floor(q.x/0.3+0.5),-0.5,0.5);
      float f=fract(u_time*1.6+hx*0.5);
      res=opU(res,vec2(sdSphere(q-vec3(0.15*sign(q.x),0.32-0.3*f,0.0),0.03),8.0));
      res=opU(res,vec2(max(length(q.xz)-0.6*u_brine,abs(q.y)-0.01),8.0));
    }
  }
  return res;
}

vec2 map(vec3 p){
  vec2 res=vec2(p.y,0.0);
  res=opU(res,house(p));
  res=opU(res,yard(p));
  float sm=smoke(p);
  res=opU(res,vec2(sm,12.0));
  // stone barrier around the base
  if(u_stone>0.01){
    float s=max(sdBox(p-vec3(0.0,0.0,0.0),vec3(HW+0.2,0.3,HW+0.2)),-sdBox(p,vec3(HW+0.02,1.0,HW+0.02)));
    s=rise(s+0.02*noise2(p.xz*9.0+p.y*4.0),p,u_stone,0.28);
    if(u_cut>0.5) s=max(s,p.z-1.3);
    res=opU(res,vec2(s,2.0));
  }
  // rats running at the front wall (u_rats) and fleeing from the stones (u_flee), with dirt mounds
  if(u_rats>0.01){
    float ix=clamp(floor(p.x/1.0+0.5),-1.0,1.0);
    float z=HW+0.25+1.6*(1.0-u_rats)+3.5*u_flee;
    vec3 q=p-vec3(ix*1.0+0.2*sin(ix*3.0),0.07,z+0.3*hash2(vec2(ix,1.0)));
    if(u_flee>0.01) q.xz=-q.xz;
    float r=sdEllipsoid(q,vec3(0.07,0.07,0.15));
    r=min(r,sdSphere(q-vec3(0.0,0.03,-0.15),0.05));
    r=min(r,sdCapsule(q,vec3(0.0,0.0,0.14),vec3(0.05*sin(u_time*8.0),-0.05,0.4),0.012));
    res=opU(res,vec2(r,7.0));
    if(u_flee<0.5) res=opU(res,vec2(sdEllipsoid(p-vec3(ix*1.0,0.0,HW+0.18),vec3(0.25,0.12*u_rats,0.18)),1.0));
  }
  // people: butcher at the table, thief creeping to the door (nearest one is evaluated)
  vec3 a=vec3(4.0,0.0,3.0);
  vec3 c=vec3(HW+0.9+6.0*(1.0-u_thief),0.0,1.0);
  if(u_thief<0.01) c=vec3(0.0,-50.0,0.0);
  vec3 o=a; float ps=u_work, sd=0.3;
  if(length(p-c)<length(p-o)){ o=c; ps=0.0; sd=0.85; }
  res=opU(res,pPerson(p-o,ps,sd));
  // farmhouse and two trees far back
  vec3 f=p-vec3(-9.0,0.0,-7.0);
  float fb=sdBox(f-vec3(0.0,1.4,0.0),vec3(3.0,1.4,2.2));
  if(fb<1.5){ res=opU(res,vec2(fb,12.0)); res=opU(res,pRoof(f-vec3(0.0,2.8,0.0),3.3,2.5,1.8,6.0)); }
  else res=opU(res,vec2(fb,12.0));
  res=opU(res,pTree(p-vec3(9.0,0.0,-8.0),6.0));
  res=opU(res,pTree(p-vec3(-4.5,0.0,-12.0),7.0));
  return res;
}
