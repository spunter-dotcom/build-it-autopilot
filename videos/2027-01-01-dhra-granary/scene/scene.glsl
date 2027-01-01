// scene.glsl: Dhra' granary (Jordan, about 11,300 years ago). One world, one site.
// Kept small on purpose: repeated things (huts, extra granaries, mice, people, containers) pick the
// nearest copy and evaluate ONE shape, so the compiled shader stays short and renders fast.
// Main granary G0 at the origin, 3 m across: 10 upright notched stones in 5 pairs (u_stones), notches
// (u_notch), 5 beams that grow across the pairs (u_beams), a mud floor (u_floor), a mud wall (u_wall),
// containers that grow up (u_cont); u_cut removes z > 0 of the wall. u_ring draws the marked circle,
// u_gp/u_rot a grain heap in it. Hut A holds a heap (u_hp, rots with u_rot), mice (u_mice) run to it.
// u_air puffs under the floor, u_mouse a mouse under it. u_many drops three more granaries, u_vill raises
// four far huts, u_rows turns the barley field (u_field) into rows. u_sea shows the Dead Sea.
// A person (u_px, u_pz, u_pose, u_sheaf), a grinder at a quern (u_grind), villagers (u_crowd).

float sdBox(vec3 p, vec3 b){ return sdRoundBox(p,b,0.0); }

// nearest of 4 centres in xz (park unused slots far away); id = 0..3
vec3 near4(vec3 p, vec3 a, vec3 b, vec3 c, vec3 d, out float id){
  float da=dot(p.xz-a.xz,p.xz-a.xz), db=dot(p.xz-b.xz,p.xz-b.xz), dc=dot(p.xz-c.xz,p.xz-c.xz), dd=dot(p.xz-d.xz,p.xz-d.xz);
  vec3 r=a; id=0.0; float m=da;
  if(db<m){ m=db; r=b; id=1.0; }
  if(dc<m){ m=dc; r=c; id=2.0; }
  if(dd<m){ r=d; id=3.0; }
  return r;
}

// Granary at p. st/no/bm/fl/wl/ct: 0..1 build params (revealed row by row). cut: remove z > 0 of the wall.
vec2 gran(vec3 p, float st, float no, float bm, float fl, float wl, float ct, float cut){
  vec2 res=vec2(1e3,0.0);
  float k=clamp(floor(p.z/0.55+0.5),-2.0,2.0);
  float zk=0.55*k, xk=sqrt(1.69-zk*zk), idx=k+2.0;
  if(st>0.01){
  float g=clamp(st*5.0-idx,0.0,1.0);
  vec3 q=vec3(abs(p.x)-xk,p.y,p.z-zk);
  float s=sdBox(q-vec3(0.0,0.27,0.0),vec3(0.13,0.27,0.13));
  s=max(s,q.y-0.54*g);
  s=max(s,-sdBox(q-vec3(0.0,0.56,0.0),vec3(0.2,0.09*no,0.08)));
  if(g<0.01) s=1e3;
  // neighbouring rows sit at other x: never step across a row boundary near the stones (march only)
  if(g_bound>0.5 && p.y<0.75) s=min(s,max(0.275-abs(p.z-zk),0.03));
  res=opU(res,vec2(s,2.0));
  }
  if(bm>0.01){
  float gb=clamp(bm*5.0-idx,0.0,1.0);
  float L=(xk+0.12)*gb;
  float b=sdCapsule(p-vec3(0.0,0.5,zk),vec3(-L,0.0,0.0),vec3(L,0.0,0.0),0.07);
  if(gb<0.01) b=1e3;
  res=opU(res,vec2(b,3.0));
  }
  float r=length(p.xz);
  float f=max(r-1.45*fl,abs(p.y-0.6)-0.05);
  if(fl<0.01) f=1e3;
  float w=max(abs(r-1.44)-0.08,abs(p.y-(0.6+0.7*wl))-0.7*wl);
  w=max(w,p.z-mix(30.0,0.0,cut));
  if(wl<0.01) w=1e3;
  res=opU(res,vec2(min(f,w),1.0));
  if(ct>0.01){
  // containers: one in the centre, four around it (sector repetition), growing up from the floor
  float a=atan(p.z,p.x);
  float sid=floor(a/1.5708+0.5);
  vec2 c2=rot(-sid*1.5708)*p.xz;
  float gi=clamp(ct*5.0-1.0-mod(sid+4.0,4.0),0.0,1.0);
  float hh=0.3*gi;
  float c=sdCylinder(vec3(c2.x-0.8,p.y-0.65-hh,c2.y),hh,0.26);
  if(gi<0.01) c=1e3;
  float g0=clamp(ct*5.0,0.0,1.0);
  float c0=sdCylinder(vec3(p.x,p.y-0.65-0.34*g0,p.z),0.34*g0,0.28);
  if(g0<0.01) c0=1e3;
  res=opU(res,vec2(min(c,c0)-0.02,13.0));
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
  return vec2(d,1.0);
}

vec2 heap(vec3 p, float k, float rot){
  float g=max(sdEllipsoid(p,vec3(0.7,0.45*k,0.55)),-p.y);
  float m=(p.y<0.5*rot*(0.6+0.4*noise2(p.xz*4.0)))?15.0:13.0;
  return vec2(g,m);
}

vec2 map(vec3 p){
  vec2 res=vec2(p.y,0.0);
  float id;
  if(u_sea>0.5) res=opU(res,vec2(sdBox(p-vec3(0.0,-0.05,-70.0),vec3(140.0,0.08,28.0)),8.0));
  // ---- main granary G0 ----
  if(u_stones+u_floor+u_wall>0.01){
    float hb=sdBox(p-vec3(0.0,1.0,0.0),vec3(1.8,1.2,1.8));
    if(hb>0.3) res=opU(res,vec2(hb,0.0)); else res=opU(res,gran(p,u_stones,u_notch,u_beams,u_floor,u_wall,u_cont,u_cut));
  }
  if(u_ring>0.01){
    float a=atan(p.z,p.x)+3.14159;
    float t=sdTorus(p,vec2(1.45,0.035));
    if(a>u_ring*6.2832) t=1e3;
    res=opU(res,vec2(t,15.0));
  }
  if(u_gp>0.01) res=opU(res,heap(p,u_gp,u_rot));
  // ---- three more granaries (nearest one only), each drops in ----
  if(u_many>0.01){
    vec3 c=near4(p,vec3(-2.3,0.0,-5.0),vec3(3.2,0.0,-6.2),vec3(-6.6,0.0,-6.0),vec3(0.0,0.0,900.0),id);
    float g=clamp(u_many*3.0-id,0.0,1.0);
    vec3 q=drop(p-c,g);
    float b=sdBox(q-vec3(0.0,1.0,0.0),vec3(1.8,1.2,1.8));
    if(g<0.01) b=max(b,1.0);
    if(b>0.3) res=opU(res,vec2(b,0.0)); else res=opU(res,gran(q,1.0,1.0,1.0,1.0,1.0,u_bcont,0.0));
  }
  // ---- huts: A (can be cut open), B, C, and 4 far huts that rise with u_vill (nearest one only) ----
  {
    vec3 c=near4(p,vec3(-5.2,0.0,-1.2),vec3(5.6,0.0,-2.2),vec3(0.2,0.0,-10.0),vec3(0.0,0.0,900.0),id);
    float cut=(id<0.5)?u_hcut:0.0;
    float gv=1.0;
    if(u_vill>0.01){
      float idv;
      vec3 v=near4(p,vec3(-14.0,0.0,-17.0),vec3(-5.0,0.0,-15.2),vec3(4.0,0.0,-16.4),vec3(13.0,0.0,-14.9),idv);
      if(dot(p.xz-v.xz,p.xz-v.xz)<dot(p.xz-c.xz,p.xz-c.xz)){ c=v; cut=0.0; gv=clamp(u_vill*4.0-idv,0.0,1.0); }
    }
    vec3 q=p-c;
    float sy=max(gv,0.05);
    q.y/=sy;
    float b=sdBox(q-vec3(0.0,0.9,0.0),vec3(2.2,1.0,1.9));
    vec2 h=vec2(b,0.0);
    if(b<=0.3) h=hut(q,cut);
    h.x*=sy;
    if(gv<0.01) h.x=max(b*sy,0.5);
    res=opU(res,h);
  }
  if(u_hp>0.01) res=opU(res,heap(p-vec3(-4.9,0.0,-1.4),u_hp,u_rot));
  // ---- mice running to the hut heap (nearest of three) ----
  if(u_mice>0.01){
    vec3 m0=mix(vec3(-3.0,0.0,2.6),vec3(-4.6,0.0,-0.6),clamp(u_mice,0.0,1.0));
    vec3 m1=mix(vec3(-2.5,0.0,2.9),vec3(-4.25,0.0,-0.35),clamp(u_mice-0.15,0.0,1.0));
    vec3 m2=mix(vec3(-2.0,0.0,3.2),vec3(-3.9,0.0,-0.1),clamp(u_mice-0.3,0.0,1.0));
    res=opU(res,mouse(p-near4(p,m0,m1,m2,vec3(0.0,0.0,900.0),id)));
  }
  if(u_mouse>0.01) res=opU(res,mouse(p-vec3(0.2+0.3*sin(u_time*2.0),0.0,0.35)));
  // ---- air puffs under G0's floor ----
  if(u_air>0.01){
    float kz=clamp(floor(p.z/0.55+0.5),-2.0,2.0);
    vec3 a=vec3(mod(p.x+u_time*2.2+0.4*kz,1.3)-0.65,p.y-0.3,p.z-0.55*kz-0.27);
    float d=sdCapsule(a,vec3(-0.22,0.0,0.0),vec3(0.22,0.0,0.0),0.03*u_air);
    res=opU(res,vec2(max(d,sdBox(p-vec3(0.0,0.28,0.0),vec3(2.6,0.3,1.4))),12.0));
  }
  // ---- barley field ----
  if(u_field>0.5){
    vec3 fp=p-vec3(-11.0,0.0,4.0);
    float top=0.75+0.12*noise2(fp.xz*3.0)-u_rows*0.5*smoothstep(0.2,0.8,abs(sin(fp.z*4.0)));
    float f=max(sdBox(fp-vec3(0.0,0.4,0.0),vec3(3.8,0.4,3.0)),fp.y-top);
    res=opU(res,vec2(f*0.7,13.0));
  }
  // ---- people: the main person, the grinder, two villagers (nearest one only) ----
  {
    vec3 far=vec3(0.0,0.0,900.0);
    vec3 c=near4(p,vec3(u_px,0.0,u_pz),vec3(3.2,0.0,-0.3),
      (u_crowd>0.5)?vec3(-2.6,0.0,3.0):far,(u_crowd>0.5)?vec3(2.4,0.0,3.3):far,id);
    float pose=(id<0.5)?u_pose:((id<1.5)?u_grind:0.0);
    res=opU(res,pPerson(p-c,pose,0.3+0.2*id));
    if(u_sheaf>0.01 && id<0.5) res=opU(res,vec2(sdEllipsoid(p-c-vec3(0.0,1.0,0.25),vec3(0.18,0.32,0.14)),13.0));
  }
  // quern and its grinding stone
  vec3 gq=p-vec3(3.2,0.0,-1.0);
  res=opU(res,vec2(sdBox(gq-vec3(0.0,0.12,0.0),vec3(0.45,0.12,0.3)),2.0));
  res=opU(res,vec2(sdEllipsoid(gq-vec3(0.25*sin(u_time*3.0*u_grind),0.3,0.0),vec3(0.16,0.08,0.12)),2.0));
  return res;
}
