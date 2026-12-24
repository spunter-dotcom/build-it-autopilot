// scene.glsl: horse mill. One world, one site.
// Central oak post at the origin turns with angle A = u_a0 + u_turn (whole sweep: post, beam, great wheel, horse).
// Sweep beam at y 2.0 reaching r 4.6; horse walks at r 4.3, facing the direction of travel (+z in the turning frame).
// Great wheel: horizontal gear on the post at y 2.8, radius 1.9, teeth round the rim (u_wheel).
// Lantern pinion fixed at (2.25, 2.8, 0): vertical cage of 8 rods, spins 6.3x faster (u_pin), hung from a gantry
// (posts at z = +-5.6 outside the horse path, beam along z at y 3.75). Deck at y 3.9 with bedstone, runner and hopper (u_plat, u_hop),
// grain stream (u_feed), flour ring on the deck (u_flour), sacks (u_sacks).
// Hand querns at Q = (-6.5, 0, 4.5): saddle quern (u_saddle, rubbing with u_rub), rotary quern (u_quern, spin u_qspin, lift u_qlift).
// Worker at Q + (0.75, 0, 0.35) (u_man, pose u_work). House behind at (-5, 0, -10), three trees.

float sdBox(vec3 p, vec3 b){ vec3 q=abs(p)-b; return length(max(q,0.0))+min(max(q.x,max(q.y,q.z)),0.0); }

// pair of millstones, bedstone on y=0, radius r; runner turned by ang and lifted by lift
vec2 stones(vec3 p, float r, float ang, float lift, float hand){
  float h=0.32*r;
  float bb=sdBox(p-vec3(0.0,h+0.5*lift+0.2*r,0.0),vec3(r+0.1,h+0.5*lift+0.3*r,r+0.1));
  if(bb>0.2) return vec2(bb,0.0);
  float bed=sdCylinder(p-vec3(0.0,0.5*h,0.0),0.5*h,r);
  float m=2.0;
  // furrows on the bedstone face: dark radial grooves, shown when the runner is lifted
  if(p.y>h-0.02){
    float a=atan(p.z,p.x)+0.35*length(p.xz)/r;
    if(abs(fract(a*8.0/6.2832)-0.5)>0.38 && length(p.xz)>0.18*r) m=15.0;
    if(length(p.xz)<0.16*r) m=15.0;
  }
  vec2 res=vec2(bed,m);
  vec3 q=p-vec3(0.0,h+lift,0.0);
  q.xz=rot(ang)*q.xz;
  float run=sdCylinder(q-vec3(0.0,0.45*h,0.0),0.45*h,0.98*r);
  float eye=sdCylinder(q-vec3(0.0,0.45*h,0.0),h,0.16*r);
  run=max(run,-eye);
  res=opU(res,vec2(run,2.0));
  // handle peg near the rim, so the turning shows
  if(hand>0.5) res=opU(res,pLog(q,vec3(0.72*r,0.8*h,0.0),vec3(0.72*r,0.8*h+0.9*r,0.0),0.06*r));
  return res;
}

vec2 horse(vec3 p){
  float bb=sdBox(p-vec3(0.0,1.15,0.15),vec3(0.55,1.15,1.6));
  if(bb>0.4) return vec2(bb,0.0);
  float w=u_time*5.0*u_go;
  float d=sdEllipsoid(p-vec3(0.0,1.25,0.0),vec3(0.34,0.38,0.88));
  d=smin(d,sdCapsule(p,vec3(0.0,1.4,0.6),vec3(0.0,1.9,1.0),0.17),0.12);
  d=smin(d,sdEllipsoid(p-vec3(0.0,1.86,1.22)-vec3(0.0,-0.08,0.0),vec3(0.13,0.14,0.32)),0.07);
  d=min(d,sdCapsule(p,vec3(0.0,1.42,-0.82),vec3(0.0,0.85,-1.0),0.07));          // tail
  // legs, walking gait
  vec3 px=vec3(abs(p.x),p.y,p.z);
  float sgn=p.x>0.0 ? 1.0 : -1.0;
  for(int i=0;i<2;i++){
    float zf=i==0 ? 0.58 : -0.6;
    float ph=w+(i==0 ? 0.0 : 3.1416)+(sgn>0.0 ? 1.5708 : 0.0);
    float s=0.38*sin(ph);
    vec3 hip=vec3(0.2,1.1,zf);
    vec3 knee=hip+0.55*vec3(0.0,-cos(s),sin(s));
    vec3 foot=knee+0.52*vec3(0.0,-cos(s*0.3),sin(s*0.3));
    d=min(d,sdCapsule(px,hip,knee,0.08));
    d=min(d,sdCapsule(px,knee,foot,0.055));
  }
  return vec2(d,1.0);
}

vec2 map(vec3 p){
  vec2 res=vec2(p.y,0.0);
  float A=u_a0+u_turn;

  // ---- turning sweep ----
  vec3 q=p; q.xz=rot(A)*q.xz;
  float sweepB=max(length(p.xz)-5.0,abs(p.y-2.0)-2.1);
  if(sweepB>0.3) res=opU(res,vec2(sweepB,0.0));
  else {
  if(u_post>0.01){
    float post=sdCylinder(q-vec3(0.0,1.8,0.0),1.8,0.22);
    res=opU(res,vec2(rise(post,q,u_post,3.6),3.0));
  }
  if(u_beam>0.01){
    vec3 b=drop(q,u_beam);
    res=opU(res,pBeam(b-vec3(2.35,2.0,0.0),vec3(2.3,0.1,0.1)));
    res=opU(res,pLog(b,vec3(0.25,2.6,0.0),vec3(1.6,2.08,0.0),0.06));                 // brace
    res=opU(res,pLog(b,vec3(4.5,1.95,0.0),vec3(4.3,1.6,0.6),0.05));                 // pull pole to the collar
  }
  if(u_wheel>0.01){
    vec3 g=drop(q,u_wheel)-vec3(0.0,2.8,0.0);
    vec3 gg=vec3(g.x,g.z,g.y);
    float gb=sdCylinder(g,0.2,2.2);
    if(gb<0.3){
      res=opU(res,pWheel(gg,1.78,0.08,0.18,6.0,3.0));
      res=opU(res,pGear(gg,1.86,40.0,0.16,0.14,3.0));
    } else res=opU(res,vec2(gb,0.0));
  }
  if(u_horse>0.01){
    res=opU(res,horse(drop(q,u_horse)-vec3(4.3,0.0,0.0)));
  }
  }

  // ---- fixed gantry, lantern pinion, platform ----
  vec3 P=p-vec3(2.25,0.0,0.0);
  float gB=sdBox(P-vec3(0.0,3.0,0.0),vec3(1.1,3.0,5.8));
  if(gB>0.3) res=opU(res,vec2(gB,0.0));
  else {
  if(u_pin>0.01){
    vec3 g=drop(P,u_pin);
    vec3 gz=vec3(g.x,g.y,abs(g.z));
    res=opU(res,pBeam(gz-vec3(0.0,1.875,5.6),vec3(0.14,1.875,0.14)));            // posts
    res=opU(res,pBeam(g-vec3(0.0,3.78,0.0),vec3(0.14,0.1,5.74)));                  // cross beam
    vec3 c=g-vec3(0.0,2.8,0.0); c.xz=rot(-A*6.3)*c.xz;
    float cb=sdCylinder(c,0.3,0.4);
    if(cb<0.2){
      float dk=sdCylinder(vec3(c.x,abs(c.y)-0.17,c.z),0.025,0.32);
      float a=atan(c.z,c.x); float sec=6.2832/8.0; a=mod(a+0.5*sec,sec)-0.5*sec;
      vec2 rr=length(c.xz)*vec2(cos(a),sin(a));
      float rod=max(length(vec2(rr.x-0.27,rr.y))-0.035,abs(c.y)-0.17);
      res=opU(res,vec2(min(dk,rod),3.0));
      res=opU(res,pLog(c,vec3(0.0,-0.25,0.0),vec3(0.0,0.95,0.0),0.05));             // spindle up to the stones
    } else res=opU(res,vec2(cb,0.0));
  }
  if(u_plat>0.01){
    vec3 g=drop(P,u_plat);
    res=opU(res,pPlank(g-vec3(0.0,3.94,0.0),vec3(1.0,0.06,1.0)));
    vec3 s=g-vec3(0.0,4.0,0.0);
    if(u_flour>0.01){
      float ring=sdTorus(s-vec3(0.0,0.0,0.0),vec2(0.72,0.14*u_flour));
      res=opU(res,vec2(max(ring,-s.y),12.0));
    }
  }
  if(u_hop>0.01){
    vec3 h=drop(P,u_hop)-vec3(0.0,4.95,0.0);
    float o=sdBox(h,vec3(0.42-0.25*clamp(0.5-h.y/0.7,0.0,1.0),0.3,0.42-0.25*clamp(0.5-h.y/0.7,0.0,1.0)));
    res=opU(res,vec2(o*0.8,3.0));
    res=opU(res,pBeam(vec3(abs(h.x)-0.75,h.y+0.5,h.z),vec3(0.04,0.53,0.04)));
    res=opU(res,vec2(sdBox(h-vec3(0.0,0.27,0.0),vec3(0.36,0.04,0.36)),13.0));          // grain in the hopper
  }
  if(u_feed>0.01){
    res=opU(res,vec2(sdCapsule(P,vec3(0.0,4.65,0.0),vec3(0.0,4.25,0.0),0.04*u_feed),13.0));
  }
  }
  if(u_sacks>0.01){
    vec3 s=drop(p,u_sacks)-vec3(3.9,0.0,-6.6);
    s.x=s.x-0.7*clamp(floor(s.x/0.7+0.5),-1.0,1.0);
    res=opU(res,vec2(sdEllipsoid(s-vec3(0.0,0.4,0.0),vec3(0.28,0.42,0.24)),12.0));
  }

  // ---- hand querns and worker ----
  vec3 Q=p-vec3(-6.5,0.0,4.5);
  float qb=sdBox(Q-vec3(0.2,0.8,0.0),vec3(1.4,0.9,1.2));
  if(qb<0.3){
    if(u_saddle>0.01){
      res=opU(res,vec2(sdRoundBox(Q-vec3(0.0,0.12,0.0),vec3(0.55,0.1,0.28),0.06),2.0));
      res=opU(res,vec2(sdEllipsoid(Q-vec3(0.3*sin(u_time*4.0*u_rub),0.27,0.0),vec3(0.14,0.07,0.24)),2.0));
      res=opU(res,vec2(sdEllipsoid(Q-vec3(-0.6,0.0,-0.55),vec3(0.35,0.4,0.3)),13.0));   // heap of wheat
    }
    if(u_quern>0.01){
      if(u_qflour>0.01) res=opU(res,vec2(max(sdTorus(Q,vec2(0.42,0.08*u_qflour)),-Q.y),12.0));
    }
    if(u_man>0.01){
      vec3 m=Q-vec3(0.75,0.0,0.35); m.xz=rot(1.1)*m.xz;
      res=opU(res,pPerson(m,u_work,0.3));
    }
  } else res=opU(res,vec2(qb,0.0));

  // ---- one pair of millstones: on the platform once it is built, else the hand quern ----
  if(u_plat>0.01 || u_quern>0.01){
    bool up=u_plat>0.01;
    vec3 sp=up ? drop(P,u_plat)-vec3(0.0,4.0,0.0) : drop(Q,u_quern);
    res=opU(res,stones(sp,up ? 0.62 : 0.34,up ? -A*6.3 : u_time*4.0*u_qspin,up ? 0.0 : 0.35*u_qlift,up ? 0.0 : 1.0));
  }

  // ---- yard ----
  res=opU(res,pWall(p-vec3(-5.0,0.0,-10.0),vec3(3.0,1.4,2.0),12.0));
  res=opU(res,pRoof(p-vec3(-5.0,2.8,-10.0),6.6,2.3,1.6,6.0));
  res=opU(res,pBlock(p-vec3(-5.0,0.95,-7.98),vec3(0.5,0.95,0.03),15.0));
  res=opU(res,pTree(p-vec3(-11.0,0.0,-6.0),4.0));
  res=opU(res,pTree(p-vec3(7.5,0.0,-11.0),4.6));
  res=opU(res,pTree(p-vec3(10.0,0.0,3.0),3.6));
  return res;
}
