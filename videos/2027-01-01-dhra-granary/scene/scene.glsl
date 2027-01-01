// scene.glsl: Dhra' granary (Jordan, about 11,300 years ago). One world, one site.
// Main granary G0 at the origin, 3 m across: 10 upright notched stones in 5 pairs (u_stones), a notch cut
// in each (u_notch), 5 beams across the pairs (u_beams), a mud floor (u_floor), a mud wall (u_wall),
// containers (u_cont). u_cut removes z > 0 of the wall for inside views. u_ring draws the marked circle,
// u_gp/u_rot a grain heap on the dirt in the circle. Hut A holds a heap (u_hp, rots with u_rot) that
// mice (u_mice) run to. u_air blows puffs under the floor, u_mouse puts a mouse under the floor.
// u_many drops three more granaries between the huts, u_vill adds far huts, u_rows turns the barley
// field into rows. A person (u_px, u_pz, u_pose, u_sheaf) and a grinder at a quern (u_grind).

float sdBox(vec3 p, vec3 b){ return sdRoundBox(p,b,0.0); }
float anim(float k){ return (k>0.01 && k<0.99) ? 1.0 : 0.0; }

// One granary at p. st/no/bm/fl/wl/ct: 0..1 build params. cut: remove z > 0 of the wall.
vec2 gran(vec3 p, float st, float no, float bm, float fl, float wl, float ct, float cut){
  vec2 res=vec2(1e3,0.0);
  float R=1.3;
  // stones and beams in 5 rows along z (spacing 0.55)
  float k=clamp(floor(p.z/0.55+0.5),-2.0,2.0);
  float zk=0.55*k, xk=sqrt(R*R-zk*zk);
  float idx=k+2.0;
  if(st>0.01){
    float vis=step(idx+0.5,st*5.0+0.001);
    vec3 q=vec3(abs(p.x)-xk,p.y,p.z-zk);
    float g=clamp(st*5.0-idx,0.0,1.0);
    float s=sdRoundBox(q-vec3(0.0,0.27,0.0),vec3(0.13,0.27,0.13),0.04);
    s=rise(s,q,g,0.58);
    if(no>0.01) s=max(s,-sdBox(q-vec3(0.0,0.56,0.0),vec3(0.2,0.09*no,0.08)));
    if(vis>0.5) res=opU(res,vec2(s,2.0));
    if(bm>0.01){
      float gb=clamp(bm*5.0-idx,0.0,1.0);
      if(gb>0.01){
        float L=(xk+0.12)*gb;
        res=opU(res,vec2(sdCapsule(p-vec3(0.0,0.5,zk),vec3(-L,0.0,0.0),vec3(L,0.0,0.0),0.07),3.0));
      }
    }
  }
  float r=length(p.xz);
  if(fl>0.01){
    float f=max(r-1.45*fl,abs(p.y-0.6)-0.05);
    res=opU(res,vec2(f-0.01,1.0));
  }
  if(wl>0.01){
    float w=max(abs(r-1.44)-0.08,abs(p.y-(0.6+0.7*wl))-0.7*wl);
    w=max(w,p.z-mix(30.0,0.0,cut));
    res=opU(res,vec2(w,1.0));
  }
  if(ct>0.01){
    for(int i=0;i<5;i++){
      float fi=float(i);
      float gc=clamp(ct*5.0-fi,0.0,1.0);
      if(gc>0.01){
        float a=fi*1.2566+0.4;
        vec2 o=(i==4)?vec2(0.0):0.78*vec2(cos(a),sin(a));
        vec3 c=drop(p-vec3(o.x,0.65,o.y),gc);
        float hh=0.28+0.06*fract(fi*0.37);
        res=opU(res,vec2(sdCylinder(c-vec3(0.0,hh,0.0),hh,0.27)-0.02,13.0));
      }
    }
  }
  return res;
}

// Finished granary, cheap: stones (one row per point), floor, wall, optional containers.
vec2 granLite(vec3 p, float ct){
  float k=clamp(floor(p.z/0.55+0.5),-2.0,2.0);
  float zk=0.55*k, xk=sqrt(1.69-zk*zk);
  vec3 q=vec3(abs(p.x)-xk,p.y,p.z-zk);
  float d=sdBox(q-vec3(0.0,0.27,0.0),vec3(0.13,0.27,0.13));
  vec2 res=vec2(d,2.0);
  float r=length(p.xz);
  float w=max(r-1.52,abs(p.y-1.3)-0.75);
  w=max(w,min(1.36-r,0.65-p.y));
  res=opU(res,vec2(w,1.0));
  if(ct>0.5){
    float a=atan(p.z,p.x);
    float sid=floor(a/1.5708+0.5);
    vec2 c2=rot(-sid*1.5708)*p.xz;
    float c=sdCylinder(vec3(c2.x-0.8,p.y-0.95,c2.y),0.3,0.26);
    c=min(c,sdCylinder(p-vec3(0.0,0.99,0.0),0.34,0.28));
    res=opU(res,vec2(c,13.0));
  }
  return res;
}

// Oval mud hut, door facing +z. cut removes z > 0.
vec2 hut(vec3 p, float cut){
  float d=abs((length(p/vec3(2.0,1.7,1.6))-1.0)*1.5)-0.09;
  d=max(d,-p.y);
  d=max(d,-sdBox(p-vec3(0.0,0.6,1.5),vec3(0.35,0.6,0.4)));
  d=max(d,p.z-mix(30.0,0.0,cut));
  return vec2(d,12.0);
}

vec2 mouse(vec3 p){
  float d=sdEllipsoid(p-vec3(0.0,0.05,0.0),vec3(0.05,0.045,0.09));
  d=min(d,sdSphere(p-vec3(0.0,0.06,0.09),0.03));
  d=min(d,sdCapsule(p,vec3(0.0,0.02,-0.08),vec3(0.0,0.01,-0.22),0.008));
  return vec2(d,1.0);
}

vec2 heap(vec3 p, float k, float rot){
  float g=max(sdEllipsoid(p,vec3(0.7,0.45*k,0.55)),-p.y);
  float m=(p.y<0.5*rot*(0.6+0.4*noise2(p.xz*4.0)))?15.0:13.0;
  return vec2(g,m);
}

vec2 village(vec3 p){
  vec2 res=vec2(1e3,0.0);
  // ---- main granary G0 ----
  if(u_stones+u_floor+u_wall>0.01){
    float hb=sdBox(p-vec3(0.0,1.0+2.0*anim(u_cont),0.0),vec3(1.8,1.2+2.0*anim(u_cont),1.8));
    if(hb>0.3) res=opU(res,vec2(hb,0.0)); else res=opU(res,gran(p,u_stones,u_notch,u_beams,u_floor,u_wall,u_cont,u_cut));
  }
  // marked circle on the dirt
  if(u_ring>0.01){
    float a=atan(p.z,p.x)+3.14159;
    float t=sdTorus(p,vec2(1.45,0.035));
    if(a>u_ring*6.2832) t=1e3;
    res=opU(res,vec2(t,15.0));
  }
  if(u_gp>0.01) res=opU(res,heap(p-vec3(0.0,0.0,0.0),u_gp,u_rot));
  // ---- three more granaries between the huts ----
  if(u_many>0.01){
    for(int i=0;i<3;i++){
      float fi=float(i);
      vec3 c=(i==0)?vec3(-2.3,0.0,-5.0):((i==1)?vec3(3.2,0.0,-6.2):vec3(-6.6,0.0,-6.0));
      float g=clamp(u_many*3.0-fi,0.0,1.0);
      if(g>0.01){
        vec3 q=drop(p-c,g);
        float b=sdBox(q-vec3(0.0,1.0,0.0),vec3(1.8,1.2,1.8));
        if(b>0.3) res=opU(res,vec2(b,0.0)); else res=opU(res,granLite(q,u_bcont));
      }
    }
  }
  // ---- huts ----
  vec3 ha=p-vec3(-5.2,0.0,-1.2);
  float hbA=sdBox(ha-vec3(0.0,0.9,0.0),vec3(2.2,1.0,1.9));
  if(hbA>0.3) res=opU(res,vec2(hbA,0.0)); else res=opU(res,hut(ha,u_hcut));
  if(u_hp>0.01) res=opU(res,heap(ha-vec3(0.3,0.0,-0.2),u_hp,u_rot));
  vec3 hbp=p-vec3(5.6,0.0,-2.2);
  float hbB=sdBox(hbp-vec3(0.0,0.9,0.0),vec3(2.2,1.0,2.2));
  if(hbB>0.3) res=opU(res,vec2(hbB,0.0)); else { hbp.xz=rot(-0.5)*hbp.xz; res=opU(res,hut(hbp,0.0)); }
  vec3 hc=p-vec3(0.2,0.0,-10.0);
  float hbC=sdBox(hc-vec3(0.0,0.9,0.0),vec3(2.2,1.0,1.9));
  if(hbC>0.3) res=opU(res,vec2(hbC,0.0)); else res=opU(res,hut(hc,0.0));
  if(u_vill>0.01){
    for(int i=0;i<4;i++){
      float fi=float(i);
      float g=clamp(u_vill*4.0-fi,0.0,1.0);
      if(g>0.01){
        vec3 c=vec3(-14.0+9.0*fi,0.0,-17.0+3.0*fract(fi*0.61));
        vec3 q=drop(p-c,g);
        float b=sdBox(q-vec3(0.0,0.9,0.0),vec3(2.2,1.0,1.9));
        if(b>0.3) res=opU(res,vec2(b,0.0)); else res=opU(res,hut(q,0.0));
      }
    }
  }
  // ---- mice running to the hut heap ----
  float mb=sdBox(p-vec3(-3.8,0.2,1.0),vec3(1.6,0.4,2.2));
  if(u_mice>0.01 && mb>0.3) res=opU(res,vec2(mb,0.0));
  if(u_mice>0.01 && mb<=0.3){
    for(int i=0;i<3;i++){
      float fi=float(i);
      float t=clamp(u_mice-0.15*fi,0.0,1.0);
      vec3 s=mix(vec3(-3.0+0.5*fi,0.0,2.6+0.3*fi),vec3(-4.6+0.35*fi,0.0,-0.6+0.25*fi),t);
      res=opU(res,mouse(p-s));
    }
  }
  // ---- mouse under the floor of G0 (blocked) ----
  if(u_mouse>0.01){
    vec3 s=p-vec3(0.2+0.3*sin(u_time*2.0),0.0,0.35);
    res=opU(res,mouse(s));
  }
  // ---- air puffs under G0's floor ----
  if(u_air>0.01){
    float b=sdBox(p-vec3(0.0,0.28,0.0),vec3(2.6,0.3,1.4));
    if(b>0.3) res=opU(res,vec2(b,0.0));
    else {
      float kz=clamp(floor(p.z/0.55+0.5),-2.0,2.0);
      vec3 a=vec3(mod(p.x+u_time*2.2+0.4*kz,1.3)-0.65,p.y-0.3,p.z-0.55*kz-0.27);
      float d=sdCapsule(a,vec3(-0.22,0.0,0.0),vec3(0.22,0.0,0.0),0.03*u_air);
      res=opU(res,vec2(max(d,b),12.0));
    }
  }
  return res;
}

vec2 map(vec3 p){
  vec2 res=vec2(p.y,0.0);
  // ---- Dead Sea and hills far behind (cheap big shapes) ----
  if(u_sea>0.5) res=opU(res,vec2(sdBox(p-vec3(0.0,-0.05,-70.0),vec3(140.0,0.08,28.0)),8.0));
  // ---- everything in the village, inside one bound (tall while things drop in) ----
  float tv=max(anim(u_many),max(anim(u_cont),anim(u_vill)));
  float vb=sdBox(p-vec3(-0.5,1.2+2.0*tv,-6.5),vec3(16.5,1.4+2.0*tv,11.5));
  if(vb>0.3) res=opU(res,vec2(vb,0.0)); else res=opU(res,village(p));
  // ---- barley field ----
  vec3 fp=p-vec3(-11.0,0.0,4.0);
  float fb=sdBox(fp,vec3(4.0,0.9,3.2));
  if(u_field<0.5) {}
  else if(fb>0.3) res=opU(res,vec2(fb,0.0));
  else {
    float top=0.75+0.12*noise2(fp.xz*3.0)-u_rows*0.5*smoothstep(0.2,0.8,abs(sin(fp.z*4.0)));
    float f=max(sdBox(fp-vec3(0.0,0.4,0.0),vec3(3.8,0.4,3.0)),fp.y-top);
    res=opU(res,vec2(f*0.7,13.0));
  }
  // ---- the person (gatherer / builder), sheaf at the hands ----
  vec3 ps=p-vec3(u_px,0.0,u_pz);
  float pb=sdBox(ps-vec3(0.0,0.8,0.0),vec3(0.5,0.9,0.5));
  if(u_px>30.0) {}
  else if(pb>0.3) res=opU(res,vec2(pb,0.0));
  else {
    res=opU(res,pPerson(ps,u_pose,0.3));
    if(u_sheaf>0.01) res=opU(res,vec2(sdEllipsoid(ps-vec3(0.0,1.0,0.25),vec3(0.18,0.32,0.14)),13.0));
  }
  // ---- grinder at a quern beside hut B ----
  vec3 gq=p-vec3(3.2,0.0,-1.0);
  float gb=sdBox(gq-vec3(0.0,0.8,0.3),vec3(0.6,0.9,0.8));
  if(gb>0.3) res=opU(res,vec2(gb,0.0));
  else {
    res=opU(res,vec2(sdRoundBox(gq-vec3(0.0,0.12,0.0),vec3(0.45,0.12,0.3),0.06),2.0));
    res=opU(res,vec2(sdEllipsoid(gq-vec3(0.25*sin(u_time*3.0*u_grind),0.3,0.0),vec3(0.16,0.08,0.12)),2.0));
    res=opU(res,pPerson(gq-vec3(0.0,0.0,0.7),u_grind,0.7));
  }
  // ---- villagers who stay (u_crowd) ----
  if(u_crowd>0.01){
    float cb=sdBox(p-vec3(0.0,0.8,3.0),vec3(4.5,0.9,1.0));
    if(cb>0.3) res=opU(res,vec2(cb,0.0));
    else {
      res=opU(res,pPerson(p-vec3(-2.6,0.0,3.0),0.0,0.1));
      res=opU(res,pPerson(p-vec3(2.4,0.0,3.3),0.0,0.5));
      res=opU(res,pPerson(p-vec3(-0.4,0.0,3.6),1.0,0.9));
    }
  }
  return res;
}
