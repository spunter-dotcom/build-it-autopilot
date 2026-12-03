// scene.glsl: Roman merchant ship, built shell-first with mortise-and-tenon planks.
// Ship lies along x (bow at +x), about 27 units long plus posts. Local y = 0 is about 0.6 above the keel bottom.
// Site 0: beach shipyard with a field of wine jars. Site 1: plank-joint close-up. Site 2: at sea.

// Hull: an elliptical cross-section (yz) whose half-beam narrows toward the ends and whose bottom rises
// a little toward bow and stern. 2D ellipse distance stays accurate (the 3D ellipsoid one did not).
float hullSolid(vec3 q){
  float t=clamp(q.x/13.6,-1.0,1.0);
  float w=max(3.4*sqrt(1.0-t*t),0.05);
  vec2 e=vec2(q.z,q.y-3.2-0.9*t*t);
  vec2 r=vec2(w,3.8);
  float k0=length(e/r), k1=length(e/(r*r));
  return max(0.8*k0*(k0-1.0)/k1, abs(q.x)-13.8);
}
float sheerY(float x){ return 2.8+0.9*x*x/182.25; }

vec2 ship(vec3 q, float keel, float stem, float planks, float ribs, float skin2, float lead,
          float mast, float sail, float rud, float load){
  float hb=sdRoundBox(q-vec3(0.0,1.8,0.0), vec3(14.6,3.0,4.0), 0.0);
  vec2 res=vec2(hb<0.6?1e3:hb,3.0);
  if(hb<0.6){
    float solid=hullSolid(q);
    float yy=q.y+0.6;
    float sh=sheerY(q.x);
    if(keel>0.01){
      float k=sdRoundBox(q-vec3(0.0,-0.55,0.0), vec3(13.2,0.25,0.16), 0.02);
      k=max(k, q.x-mix(-13.4,13.4,keel));
      res=opU(res,vec2(k,3.0));
    }
    if(planks>0.01){
      // flush (carvel) strakes, edge to edge, with a thin seam line every 0.31
      float top=-0.6+(sh+0.6)*count(planks,14.0)/14.0;
      float s=abs(solid)-0.07+0.012*step(fract(yy*3.2),0.1);
      s=max(s, q.y-top);
      res=opU(res,vec2(s*0.8,3.0));
    }
    if(ribs>0.01){
      float xr=q.x-0.9*clamp(floor(q.x/0.9+0.5),-13.0,13.0);
      float d=max(abs(xr)-0.09, abs(solid+0.17)-0.1);
      d=max(d, q.y-sh+0.15);
      d=max(d, q.x-mix(-13.0,13.0,ribs));
      res=opU(res,vec2(d*0.8,3.0));
    }
    if(skin2>0.01){
      float d=abs(solid-0.13)-0.05+0.01*step(fract((yy+0.15)*3.2),0.1);
      d=max(d, q.y-min(sh, mix(-0.9,sh,skin2)));
      res=opU(res,vec2(d*0.8,3.0));
    }
    if(lead>0.01){
      float d=abs(solid-0.2)-0.025;
      d=max(d, q.y-0.9);
      d=max(d, abs(q.x)-13.0);
      d=max(d, q.x-mix(-13.0,13.0,lead));
      res=opU(res,vec2(d*0.8,7.0));
    }
    if(load>0.01){
      // wine amphorae standing in the hold, three layers, filled stern to bow
      float n=clamp(load,0.0,1.0)*3.0;
      float base=-0.1, lh=0.62;
      float yl=q.y-base;
      float li=clamp(floor(yl/lh),0.0,2.0);
      float ix=clamp(floor(q.x/0.55+0.5),-18.0,18.0);
      float iz=clamp(floor(q.z/0.55+0.5),-4.0,4.0);
      vec3 c=vec3(q.x-ix*0.55, yl-li*lh-0.31, q.z-iz*0.55);
      float d=sdEllipsoid(c-vec3(0.0,-0.03,0.0), vec3(0.19,0.26,0.19));
      d=min(d, sdCapsule(c, vec3(0.0,0.15,0.0), vec3(0.0,0.29,0.0), 0.06));
      float fl=floor(n);
      float xmax=-10.2+0.55*floor(fract(n)*38.0);
      float vis=min(q.y-(base+fl*lh), max(q.x-xmax, q.y-(base+(fl+1.0)*lh)));
      d=max(d, vis);
      d=max(d, solid+0.3);
      res=opU(res,vec2(d,5.0));
    }
  }
  if(stem>0.01){
    float b=min(sdCapsule(q,vec3(13.0,-0.6,0.0),vec3(14.6,0.4,0.0),0.18), sdCapsule(q,vec3(14.6,0.4,0.0),vec3(13.9,4.2,0.0),0.16));
    float s=min(sdCapsule(q,vec3(-13.0,-0.6,0.0),vec3(-14.4,2.0,0.0),0.18), sdCapsule(q,vec3(-14.4,2.0,0.0),vec3(-14.0,5.0,0.0),0.15));
    s=min(s, sdCapsule(q,vec3(-14.0,5.0,0.0),vec3(-13.2,5.6,0.0),0.13));
    res=opU(res,vec2(max(min(b,s), q.y-mix(-0.8,5.8,stem)),3.0));
  }
  if(mast>0.01){
    float m=sdCapsule(q,vec3(0.5,-0.3,0.0),vec3(0.5,-0.3+12.5*mast,0.0),0.16);
    m=min(m, sdCapsule(q,vec3(11.0,2.0,0.0),mix(vec3(11.0,2.0,0.0),vec3(13.8,7.0,0.0),mast),0.1));
    res=opU(res,vec2(m,3.0));
  }
  if(sail>0.01){
    res=opU(res,vec2(sdCapsule(q,vec3(0.7,11.6,-5.2),vec3(0.7,11.6,5.2),0.08),3.0));   // yard
    float hgt=7.5*sail;
    float zz=clamp(q.z/5.0,-1.0,1.0);
    vec3 s=q-vec3(0.9+0.6*(1.0-zz*zz)*sail,11.5-0.5*hgt,0.0);
    res=opU(res,vec2(sdRoundBox(s,vec3(0.03,0.5*hgt,5.0),0.02)*0.85,9.0));
    float h2=2.2*sail;                                                                   // small foresail
    vec3 f=q-vec3(13.4,6.6-0.5*h2,0.0);
    res=opU(res,vec2(sdRoundBox(f,vec3(0.03,0.5*h2,1.6),0.02)*0.85,9.0));
  }
  if(rud>0.01){
    // two big steering oars, one each side of the stern
    vec3 r=drop(vec3(q.x,q.y,abs(q.z)),rud);
    float b=sdCapsule(r,vec3(-11.0,4.8,2.35),vec3(-12.2,-0.4,2.25),0.11);
    b=min(b, sdRoundBox(r-vec3(-12.1,-0.2,2.25),vec3(0.5,0.85,0.05),0.03));
    res=opU(res,vec2(b,3.0));
  }
  return res;
}

// A field of wine jars on the beach (site 0 only; hidden when k = 0).
float jars(vec3 p, float k){
  vec3 c=p-vec3(-22.0,0.0,0.0);
  float ix=clamp(floor(c.x/0.6+0.5),-7.0,7.0), iz=clamp(floor(c.z/0.6+0.5),-5.0,5.0);
  vec3 r=c-vec3(ix*0.6,0.0,iz*0.6);
  float d=sdEllipsoid(r-vec3(0.0,0.3,0.0),vec3(0.2,0.28,0.2));
  d=min(d, sdCapsule(r,vec3(0.0,0.45,0.0),vec3(0.0,0.68,0.0),0.06));
  d=max(d, c.x-(-4.5+0.6*count(k,15.0)));
  return d;
}

vec2 map(vec3 p){
  vec2 res=vec2(p.y,0.0);
  vec3 qa=p-vec3(1e4,0.0,0.0);
  float k=1.0, st=1.0, pl=1.0, rb=1.0, s2=1.0, ld=1.0, ma=1.0, sa=1.0, ru=1.0, lo=1.0;
  float jk=0.0;
  if(u_site<0.5){
    // Site 0: sandy shipyard, sea behind (z < -10), keel blocks, workers.
    res=opU(res,vec2(max(p.y-0.05, p.z+10.0),8.0));
    vec3 b=vec3(p.x-3.0*clamp(floor(p.x/3.0+0.5),-4.0,4.0),p.y,p.z);
    res=opU(res,pBlock(b-vec3(0.0,0.3,0.0),vec3(0.3,0.3,0.7),3.0));
    res=opU(res,pPerson(p-vec3(-4.0,0.0,4.6),1.0,0.3));
    res=opU(res,pPerson(p-vec3(5.0,0.0,4.2),u_work,0.6));
    res=opU(res,pPerson(p-vec3(-16.0,0.0,2.5),0.0,0.8));
    res=opU(res,pPlank(p-vec3(4.0,0.12,6.5),vec3(2.6,0.1,0.45)));
    res=opU(res,pTree(p-vec3(-16.0,0.0,26.0),5.0));
    res=opU(res,pTree(p-vec3(18.0,0.0,28.0),5.5));
    if(u_planks>0.95) res=opU(res,pPerson(p-vec3(2.0,0.95,0.8),1.0,0.5));   // shipwright inside the finished shell
    qa=p-vec3(0.0,1.4,0.0);
    k=u_keel; st=u_stem; pl=u_planks; rb=u_ribs; s2=u_skin2; ld=u_lead; ma=u_mast; sa=u_sail; ru=u_rud; lo=u_load;
    jk=u_jars;
  } else if(u_site<1.5){
    // Site 1: two planks on trestles, close up. Slots, tenons, the next plank, pegs, then a cutaway.
    res=opU(res,pBlock(p-vec3(-1.0,0.45,0.0),vec3(0.12,0.45,0.25),3.0));
    res=opU(res,pBlock(p-vec3(1.0,0.45,0.0),vec3(0.12,0.45,0.25),3.0));
    res=opU(res,pPlank(p-vec3(0.0,0.1,-1.4),vec3(1.6,0.08,0.22)));
    res=opU(res,pPlank(p-vec3(0.0,0.26,-1.4),vec3(1.6,0.08,0.22)));
    res=opU(res,pPerson(p-vec3(2.0,0.0,0.7),u_work,0.4));
    res=opU(res,pTree(p-vec3(-4.0,0.0,-5.0),5.0));
    float cutR=max(-p.z, p.x-mix(-1.7,1.7,u_cut));      // region removed for the cutaway (front half)
    float A=sdRoundBox(p-vec3(0.0,1.05,0.0),vec3(1.5,0.15,0.05),0.01);
    if(u_cut>0.01) A=max(A,-cutR);
    res=opU(res,vec2(A,3.0));
    float i=clamp(floor(p.x/0.6+2.0),0.0,3.0);
    float cx=(i-1.5)*0.6;
    vec3 r=p-vec3(cx,0.0,0.0);
    if(i<count(u_slots,4.0)) res=opU(res,vec2(sdRoundBox(r-vec3(0.0,1.2,0.0),vec3(0.07,0.012,0.03),0.0),15.0));
    if(i<count(u_ten,4.0)) res=opU(res,vec2(sdRoundBox(r-vec3(0.0,1.2,0.0),vec3(0.06,0.13,0.022),0.005),13.0));
    if(u_pb>0.01){
      vec3 bp=drop(p,u_pb);
      float B=sdRoundBox(bp-vec3(0.0,1.35,0.0),vec3(1.5,0.15,0.05),0.01);
      if(u_cut>0.01) B=max(B,-cutR);
      res=opU(res,vec2(B,3.0));
    }
    float np=count(u_pegs,8.0);
    if(2.0*i<np) res=opU(res,vec2(sdCylinder((r-vec3(0.0,1.12,0.0)).xzy,0.07,0.025),13.0));
    if(2.0*i+1.0<np) res=opU(res,vec2(sdCylinder((r-vec3(0.0,1.28,0.0)).xzy,0.07,0.025),13.0));
  } else {
    // Site 2: open sea, a coast far off. The ship sails along +x with u_go.
    res=opU(res,pWater(p,0.05));
    res=opU(res,vec2(sdEllipsoid(p-vec3(70.0,-4.0,-40.0),vec3(35.0,7.0,45.0)),0.0));
    qa=p-vec3(u_go,-1.0,0.0);
  }
  res=opU(res,vec2(jars(p,jk),5.0));
  return opU(res,ship(qa,k,st,pl,rb,s2,ld,ma,sa,ru,lo));
}
