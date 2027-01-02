// scene.glsl: stockfish drying racks (Lofoten, Norway). Two sites, kept light.
// Site 0 (shore, snow): two rack rows along x at z=0 and z=-3 (posts u_poles, beams u_beams, fish pairs
// u_fish revealed row by row, dried with u_dry, frozen look u_frost, swinging with u_wind), wind streaks
// (u_wind), a gutting table at x=8 z=4 (one fish: u_gut opens the belly, u_head slides the head off,
// u_tie brings a second fish in and ties the tails), a fish heap at x=8 z=-1 (u_heap grows, u_rot darkens),
// bundles of stockfish at x=-9 z=3 (u_take), a worker (u_px, u_pz, u_pose), three huts, sea beyond z=-12,
// snowy mountains across the water.
// Site 1 (open sea): a boat moving with u_sail, fish heap in it (u_catch), dried bundles (u_cargo),
// square sail (u_mast), cod leaping round it (u_leap). Mountains behind.
// Repeated things pick the nearest copy and evaluate ONE shape.

float sdBox(vec3 p, vec3 b){ return sdRoundBox(p,b,0.0); }

// Headless cod hanging tail-up from y=0 (length about 0.8). th: thickness scale, hd: 1 = head still on.
float cod(vec3 p, float th, float hd){
  float b=sdEllipsoid(p-vec3(0.0,-0.42,0.0),vec3(0.075*th,0.36,0.13));
  b=min(b,sdEllipsoid(p-vec3(0.0,-0.05,0.0),vec3(0.02,0.08,0.12)));
  if(hd>0.5) b=min(b,sdEllipsoid(p-vec3(0.0,-0.84,0.02),vec3(0.08,0.14,0.11)));
  return b;
}

// Rack row along x (|x|<=6) with beam top at y=2.6. Returns wood + fish. row: 0 or 1.
vec2 rack(vec3 p, float row){
  vec2 res=vec2(1e3,0.0);
  // posts every 3 m, nearest one only
  float px=clamp(floor(p.x/3.0+0.5),-2.0,2.0)*3.0;
  float post=sdCapsule(p-vec3(px,0.0,0.0),vec3(0.0,-0.2,0.0),vec3(0.0,2.75,0.0),0.09);
  post=rise(post,p,u_poles,2.8);
  if(u_poles<0.01) post=1e3;
  res=opU(res,vec2(post,3.0));
  if(u_beams>0.01){
    vec3 q=drop(p,u_beams);
    float bm=sdCapsule(q,vec3(-6.3,2.6,0.0),vec3(6.3,2.6,0.0),0.07);
    float ls=sdTorus(vec3(q.x-px,q.y-2.6,q.z).yxz,vec2(0.1,0.025));
    res=opU(res,vec2(bm,3.0));
    res=opU(res,vec2(ls,13.0));
  }
  if(u_fish>0.01){
    float i=clamp(floor(p.x/0.42+0.5),-13.0,13.0);
    float k=row*27.0+i+13.0;
    float vis=step(k+0.5,u_fish*54.0);
    vec3 q=p-vec3(i*0.42,2.62,0.0);
    float sw=u_wind*0.12*sin(u_time*2.3+i*0.7+row);
    q.yz=rot(sw)*q.yz;
    float th=mix(1.0,0.55,u_dry);
    float f=cod(vec3(q.x,q.y,abs(q.z)-0.11),th,0.0);
    float tie=sdCapsule(q,vec3(0.0,0.02,-0.12),vec3(0.0,0.02,0.12),0.025);
    if(vis<0.5){ f=0.2; tie=0.2; }
    float id=u_frost>0.5?4.0:(u_dry>0.5?13.0:12.0);
    res=opU(res,vec2(f,id));
    res=opU(res,vec2(tie,13.0));
  }
  return res;
}

vec2 hut(vec3 p){
  vec2 r=pWall(p,vec3(1.6,1.1,1.3),5.0);
  r=opU(r,pRoof(p-vec3(0.0,2.2,0.0),3.6,1.6,1.1,6.0));
  r=opU(r,vec2(sdBox(p-vec3(0.0,0.7,1.32),vec3(0.35,0.7,0.03)),15.0));
  return r;
}

vec2 mountains(vec3 p){
  vec3 q=p-vec3(0.0,-6.0,-48.0);
  float i=clamp(floor(q.x/26.0+0.5),-2.0,2.0);
  q.x-=i*26.0; float sc=1.0+0.25*sin(i*2.3+1.0);
  float m=sdEllipsoid(q,vec3(8.5,20.0*sc,7.0));
  float c=sdEllipsoid(q-vec3(0.0,1.5*sc,0.0),vec3(8.2,19.5*sc,7.0));
  return opU(vec2(m,2.0),vec2(max(c,-(q.y-15.0*sc)),0.0));
}

vec2 person(vec3 p){ return pPerson(p,u_pose,0.35); }

vec2 boat(vec3 p){
  vec2 res=vec2(1e3,0.0);
  float h=sdEllipsoid(p-vec3(0.0,0.3,0.0),vec3(3.6,0.9,1.1));
  h=max(abs(h)-0.06,p.y-0.75);
  res=opU(res,vec2(h,3.0));
  // stem and stern posts
  float st=sdCapsule(vec3(abs(p.x),p.y,p.z),vec3(3.4,0.6,0.0),vec3(3.8,1.6,0.0),0.08);
  res=opU(res,vec2(st,3.0));
  if(u_catch>0.01) res=opU(res,vec2(sdEllipsoid(p-vec3(0.0,0.4,0.0),vec3(2.0,0.35*u_catch+0.02,0.7)),12.0));
  if(u_cargo>0.01){
    vec3 q=p; float i=clamp(floor(q.x/0.9+0.5),-2.0,2.0); q.x-=i*0.9;
    float b=sdRoundBox(q-vec3(0.0,0.55,0.0),vec3(0.35,0.3*u_cargo,0.45),0.08);
    if(abs(i)>count(u_cargo,5.0)) b=max(b,0.3);
    res=opU(res,vec2(b,13.0));
  }
  if(u_mast>0.01){
    res=opU(res,vec2(sdCapsule(p,vec3(0.0,0.2,0.0),vec3(0.0,5.2*u_mast,0.0),0.08),3.0));
    float sl=sdBox(p-vec3(0.0,3.3,0.0),vec3(0.04,1.5*u_mast,1.6*u_mast));
    res=opU(res,vec2(sl,9.2));
  }
  return res;
}

vec2 map(vec3 p){
  vec2 res;
  if(u_site<0.5){
    // ground with the shore dropping into the sea beyond z=-12
    float g=p.y+1.2*smoothstep(-11.0,-14.0,p.z);
    res=vec2(g*0.9,0.0);
    res=opU(res,pWater(p,-0.3));
    res=opU(res,mountains(p));
    // two rack rows (nearest row only)
    float rz=p.z>-1.5?0.0:-3.0;
    res=opU(res,rack(p-vec3(0.0,0.0,rz),rz<-1.0?1.0:0.0));
    // wind streaks
    if(u_wind>0.01){
      vec3 w=p-vec3(0.0,0.0,0.0);
      float wz=clamp(floor(w.y/0.7+0.5),2.0,4.0);
      float wx=mod(w.x-u_time*6.0+wz*1.7,5.0)-2.5;
      float s=sdCapsule(vec3(wx,w.y-wz*0.7,w.z+1.5-0.8*sin(wz*3.1)),vec3(-0.9,0.0,0.0),vec3(0.9,0.0,0.0),0.022);
      s=max(s,abs(p.x)-7.0);
      res=opU(res,vec2(s,12.0));
    }
    // table and heap area (x 5..11, z -3..6): evaluated only near it, else a box bound
    float ab=sdBox(p-vec3(8.0,1.0,1.5),vec3(2.6,1.2,4.2));
    if(ab<0.3){
    // gutting table with one fish lying on it (fish along x)
      vec3 t=p-vec3(8.0,0.0,4.0);
      res=opU(res,pBlock(t-vec3(0.0,0.85,0.0),vec3(1.0,0.05,0.5),3.0));
      res=opU(res,vec2(sdCapsule(vec3(abs(t.x)-0.85,t.y,abs(t.z)-0.35),vec3(0.0,0.0,0.0),vec3(0.0,0.82,0.0),0.05),3.0));
      vec3 fq=vec3(-(t.x-0.5),t.z-0.12,t.y-0.98); // fish space: tail at t.x=0.5, body toward -x; y across, z up
      float c1=cod(vec3(fq.z,-fq.x,fq.y),1.0,0.0);
      float cg=sdEllipsoid(vec3(fq.z,-fq.x,fq.y)-vec3(0.06,-0.55,0.0),vec3(0.03,0.2*u_gut+0.01,0.03));
      vec3 hp=vec3(fq.z,-fq.x,fq.y)-vec3(0.0,-0.86-0.5*u_head,0.02);
      float hd=sdEllipsoid(hp,vec3(0.08,0.14,0.11));
      res=opU(res,vec2(c1,12.0));
      if(u_gut>0.01) res=opU(res,vec2(cg,15.0));
      res=opU(res,vec2(hd,12.0));
      if(u_tie>0.01){
        vec3 f2=vec3(fq.z,-fq.x,fq.y-0.6*(1.0-u_tie)-0.18);
        res=opU(res,vec2(cod(f2,1.0,0.0),12.0));
        if(u_tie>0.95) res=opU(res,vec2(sdCapsule(vec3(fq.z,-fq.x,fq.y),vec3(0.0,0.0,-0.02),vec3(0.0,0.0,0.2),0.02),13.0));
      }
      // fish heap on the ground: a low mound with lying fish on top (nearest fish only)
      if(u_heap>0.01){
        vec3 h=p-vec3(8.0,0.0,-1.0);
        float hid=u_rot>0.5?1.0:12.0;
        res=opU(res,vec2(sdEllipsoid(h,vec3(1.3,0.3*u_heap,1.0)),hid));
        float ix=clamp(floor(h.x/0.55+0.5),-2.0,2.0), iz=clamp(floor(h.z/0.32+0.5),-2.0,2.0);
        vec2 cc=vec2(ix*0.55+0.1*sin(iz*3.0),iz*0.32);
        float yy=0.3*u_heap*sqrt(max(1.0-(cc.x*cc.x)/1.69-(cc.y*cc.y),0.0));
        vec3 fq=h-vec3(cc.x,yy+0.02,cc.y);
        fq.xz=rot(0.5*sin(ix*1.7+iz))*fq.xz;
        float fd=sdEllipsoid(fq,vec3(0.42,0.07,0.13));
        res=opU(res,vec2(fd,hid));
      }
    } else res=opU(res,vec2(ab+0.1,0.0));
    // bundles of stockfish (nearest of 6 on a 3x2 grid)
    if(u_take>0.01){
      vec3 b=p-vec3(-9.0,0.0,3.0);
      float ix=clamp(floor(b.x/1.0+0.5),-1.0,1.0), iz=clamp(floor(b.z/1.0+0.5),0.0,1.0);
      vec3 bq=b-vec3(ix*1.0,0.0,iz*1.0);
      float n=ix+1.0+iz*3.0;
      float bd=sdRoundBox(bq-vec3(0.0,0.35,0.0),vec3(0.4,0.32,0.4),0.1);
      if(n>count(u_take,6.0)-0.5) bd=max(bd,0.3);
      res=opU(res,vec2(bd,13.0));
    }
    // huts on the shore (nearest of 3)
    vec3 hq=p-vec3(14.0,0.0,-9.0);
    float hi=clamp(floor(hq.x/5.0+0.5),0.0,2.0);
    res=opU(res,hut(hq-vec3(hi*5.0,0.0,0.0)));
    res=opU(res,person(p-vec3(u_px,0.0,u_pz)));
  } else {
    res=vec2(p.y+3.0,0.0);
    res=opU(res,pWater(p,0.0));
    res=opU(res,mountains(p));
    vec3 q=p-vec3(u_sail,0.0,0.0);
    res=opU(res,boat(q));
    res=opU(res,pPerson(q-vec3(-2.2,0.35,0.0),1.0,0.6));
    if(u_leap>0.01){
      float i=clamp(floor((q.x+4.0)/1.6+0.5),0.0,6.0);
      float ph=fract(u_time*0.7+i*0.37);
      float hy=2.4*ph*(1.0-ph)*4.0*0.5-0.35;
      vec3 l=q-vec3(-4.0+i*1.6,hy,2.6+0.6*sin(i*2.1));
      l.xy=rot((ph-0.5)*1.6)*l.xy;
      l*=0.7;
      res=opU(res,vec2(cod(vec3(l.z,l.x+0.4,l.y),1.0,1.0)/0.7,12.0));
    }
  }
  return res;
}
