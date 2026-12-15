// scene.glsl: Onager. Machine at the origin, front toward +x, target wall at x=45.
// site 0: field with the target wall. site 1: machine on top of a stone wall (cracks as it kicks).
// site 2: a wild donkey kicking stones back at a hunter (no machine).

const vec3 PIV=vec3(-0.6,0.42,0.0);
const float ALEN=2.8;

float armTh(){ return mix(0.38,-1.45,clamp(u_cock,0.0,1.0)); }
vec3 armTip(){ float t=armTh(); return PIV+ALEN*vec3(sin(t),cos(t),0.0); }
vec3 slingEnd(){ vec3 T=armTip(); vec3 S=T+vec3(-0.15,-0.7,0.0); S.y=max(S.y,0.18); return S; }

vec2 machine(vec3 mp){
  vec2 res=vec2(1e3,0.0);
  // bound
  float bb=sdRoundBox(mp-vec3(-1.45,1.7,0.0),vec3(2.95,1.95,2.1),0.0);
  if(bb>0.5) return vec2(bb,0.0);
  if(u_frame>0.01){
    vec3 f=drop(mp,u_frame);
    vec3 fz=vec3(f.x,f.y,abs(f.z));
    res=opU(res,pBeam(fz-vec3(-0.9,0.22,0.85),vec3(2.2,0.2,0.14)));
    res=opU(res,pBeam(f-vec3(-3.0,0.22,0.0),vec3(0.14,0.18,0.85)));
    res=opU(res,pBeam(f-vec3(-1.7,0.22,0.0),vec3(0.14,0.18,0.85)));
    res=opU(res,pBeam(f-vec3(1.15,0.22,0.0),vec3(0.14,0.18,0.85)));
    // upright with the stop beam at the front
    res=opU(res,pBeam(fz-vec3(0.55,1.35,0.85),vec3(0.12,1.3,0.12)));
    res=opU(res,pBeam(f-vec3(0.55,2.55,0.0),vec3(0.15,0.15,0.98)));
    res=opU(res,pLog(fz,vec3(1.25,0.4,0.85),vec3(0.62,2.2,0.85),0.08));
  }
  if(u_rope>0.01){
    vec3 s=mp-vec3(PIV.x,PIV.y,0.0);
    float R=0.11+0.15*u_twist;
    float a=atan(s.y,s.x);
    float d=max(length(s.xy)-R,abs(s.z)-0.98*u_rope);
    d+=0.018*sin(a*8.0+s.z*(1.0+22.0*u_twist));
    res=opU(res,vec2(d*0.8,13.0));
    vec3 sz=vec3(s.x,s.y,abs(s.z));
    if(u_rope>0.95) res=opU(res,pBlock(sz-vec3(0.0,0.0,1.04),vec3(0.3,0.3,0.05),7.0));
    // twisting levers on the iron caps
    if(u_twist>0.01 && u_twist<0.99){
      float ta=u_twist*9.0;
      vec3 l=sz-vec3(0.0,0.0,1.14); l.xy=rot(ta)*l.xy;
      res=opU(res,pBeam(l,vec3(0.7,0.05,0.05)));
    }
  }
  float ab=sdCapsule(mp,PIV,armTip(),0.12)-1.0;
  if(u_arm>0.01 && ab>0.3) res=opU(res,vec2(ab,0.0));
  else if(u_arm>0.01){
    vec3 q=drop(mp,u_arm);
    float t=armTh(); vec3 d=vec3(sin(t),cos(t),0.0);
    res=opU(res,pLog(q,PIV-0.15*d,PIV+ALEN*d,0.12));
    if(u_sling>0.01){
      vec3 T=armTip(), S=slingEnd();
      vec3 Sm=mix(T,S,u_sling);
      res=opU(res,pRope(q,T,Sm));
      res=opU(res,vec2(sdEllipsoid(q-Sm,vec3(0.22,0.1,0.2)*u_sling),13.0));
      if(u_stone>0.5 && u_fly<0.01) res=opU(res,vec2(length(q-Sm-vec3(0.0,0.13,0.0))-0.17,2.0));
    }
  }
  if(u_cush>0.01) res=opU(res,vec2(sdEllipsoid(mp-vec3(0.36,2.55,0.0),vec3(0.2,0.3,0.55)*u_cush),13.0));
  float wb=sdRoundBox(mp-vec3(-2.6,0.75,0.0),vec3(0.75,0.75,1.4),0.0);
  if(u_wind>0.01 && wb>0.3) res=opU(res,vec2(min(wb,sdCapsule(mp,vec3(-2.6,0.94,0.0),armTip(),0.05)),0.0));
  else if(u_wind>0.01){
    vec3 w=drop(mp,u_wind);
    vec3 wz=vec3(w.x,w.y,abs(w.z));
    res=opU(res,pBeam(wz-vec3(-2.6,0.6,0.85),vec3(0.1,0.3,0.1)));
    vec3 dr=w-vec3(-2.6,0.8,0.0);
    res=opU(res,vec2(max(length(dr.xy)-0.14,abs(dr.z)-1.05),3.0));
    vec3 h=wz-vec3(-2.6,0.8,1.12); h.xy=rot(u_cock*14.0)*h.xy;
    res=opU(res,pBeam(h,vec3(0.55,0.04,0.04)));
    res=opU(res,pBeam(h,vec3(0.04,0.55,0.04)));
    float t=armTh();
    if(u_cock>0.02) res=opU(res,pRope(w,vec3(-2.6,0.94,0.0),PIV+2.2*vec3(sin(t),cos(t),0.0)));
  }
  if(u_pin>0.01) res=opU(res,vec2(sdCapsule(drop(mp,u_pin),vec3(-3.05,0.3,0.0),vec3(-3.05,1.0,0.0),0.05),7.0));
  if(u_crew>0.01){
    vec3 c=drop(vec3(mp.x,mp.y,abs(mp.z)),u_crew);
    float i=clamp(floor((c.x+3.9)/0.45+0.5),0.0,3.0);
    res=opU(res,pPerson(c-vec3(-3.9+0.45*i,0.0,1.55),0.6+0.4*sin(u_cock*20.0+i),0.2+0.17*i));
  }
  float gb=length(mp-vec3(-3.4,0.9,0.4))-1.3;
  if(u_gun>0.01 && gb>0.4) res=opU(res,vec2(gb,0.0));
  else if(u_gun>0.01){
    vec3 g=drop(mp-vec3(-3.55,0.0,0.55),u_gun);
    res=opU(res,pPerson(g,1.0,0.85));
    float sa=mix(-0.9,1.1,clamp(u_strike,0.0,1.0));
    vec3 hp=vec3(0.25,1.25,-0.3)+0.6*vec3(sin(sa),cos(sa),0.0);
    res=opU(res,pLog(g,vec3(0.25,1.25,-0.3),hp,0.035));
    res=opU(res,pBlock(g-hp,vec3(0.12,0.08,0.08),7.0));
  }
  return res;
}

vec2 donkey(vec3 p){
  float bb=sdRoundBox(p-vec3(0.0,1.0,0.0),vec3(2.2,1.2,0.8),0.0);
  if(bb>0.5) return vec2(bb,0.0);
  float d=sdEllipsoid(p-vec3(0.0,1.15,0.0),vec3(0.75,0.36,0.3));
  d=smin(d,sdCapsule(p,vec3(0.55,1.25,0.0),vec3(0.95,1.7,0.0),0.15),0.1);
  d=smin(d,sdEllipsoid(p-vec3(1.15,1.62,0.0),vec3(0.3,0.14,0.13)),0.06);
  vec3 pz=vec3(p.x,p.y,abs(p.z));
  d=min(d,sdCapsule(pz,vec3(0.95,1.78,0.06),vec3(0.85,2.12,0.1),0.04));
  d=min(d,sdCapsule(pz,vec3(0.45,1.0,0.14),vec3(0.45,0.0,0.14),0.06));
  float k=1.4*u_dkick;
  vec3 hip=vec3(-0.5,1.05,0.14), foot=hip+0.98*vec3(-sin(k),-cos(k),0.0);
  d=min(d,sdCapsule(pz,hip,foot,0.065));
  d=min(d,sdCapsule(p,vec3(-0.72,1.25,0.0),vec3(-0.95,0.75,0.0),0.03));
  vec2 res=vec2(d,1.0);
  // stones kicked back
  if(u_spray>0.01 && u_spray<0.99){
    for(int i=0;i<3;i++){
      float fi=float(i);
      vec3 sp=vec3(-1.2-5.0*u_spray*(1.0+0.15*fi),0.3+3.0*u_spray*(1.0-u_spray)*(1.2-0.2*fi),-0.4+0.4*fi);
      res=opU(res,vec2(length(p-sp)-0.12,2.0));
    }
  }
  return res;
}

vec2 map(vec3 p){
  vec2 res=vec2(p.y,0.0);
  float s1=step(0.5,u_site)*(1.0-step(1.5,u_site)), s2=step(1.5,u_site), s0=1.0-s1-s2;
  // the machine (raised onto the wall in site 1, sent far away in site 2)
  vec3 mp=p-vec3(0.0,4.0*s1,500.0*s2);
  mp-=vec3(1.3,0.0,0.0); mp.xy=rot(-0.16*u_kick)*mp.xy; mp+=vec3(1.3,0.0,0.0);
  res=opU(res,machine(mp));
  // site 0: flying stone, target wall with a hole, debris, trees
  vec3 q=p-vec3(0.0,0.0,500.0*(1.0-s0));
  if(u_fly>0.01 && u_fly<0.99){
    vec3 sp=mix(vec3(0.3,3.2,0.0),vec3(43.8,3.6,0.0),u_fly)+vec3(0.0,56.0*u_fly*(1.0-u_fly),0.0);
    res=opU(res,vec2(length(q-sp)-0.2,2.0));
  }
  vec3 w=q-vec3(45.0,0.0,0.0);
  float wd=sdRoundBox(w-vec3(0.0,4.0,0.0),vec3(1.2,4.0,14.0),0.02);
  wd=max(wd,-(length(w-vec3(-1.2,3.6,0.0))-1.6*u_hit));
  res=opU(res,vec2(wd,2.0));
  if(u_hit>0.01){
    vec3 db=q-vec3(41.6,0.25,0.1);
    float i=clamp(floor(-db.x/0.9+0.5),0.0,3.0);
    res=opU(res,pBlock(db+vec3(0.9*i,0.0,0.9-0.6*i),vec3(0.35,0.25,0.3)*u_hit,2.0));
  }
  float t1=length(q.xz-vec2(-8.0,-9.0))-2.5, t2=length(q.xz-vec2(14.0,-12.0))-2.5;
  res=opU(res, t1>0.5 ? vec2(t1,0.0) : pTree(q-vec3(-8.0,0.0,-9.0),5.5));
  res=opU(res, t2>0.5 ? vec2(t2,0.0) : pTree(q-vec3(14.0,0.0,-12.0),6.0));
  // site 1: stone wall under the machine, cracking
  {
    vec3 v=p-vec3(-1.4,0.0,500.0*(1.0-s1));
    float vd=sdRoundBox(v-vec3(0.0,2.0,0.0),vec3(4.2,2.0,3.0),0.03);
    float id=2.0;
    float cr=abs(v.y-2.0+0.9*sin(v.z*1.7)+0.5*sin(v.z*4.3));
    float cr2=abs(v.z-0.5+0.6*sin(v.y*2.3));
    if(min(cr,cr2)<0.035*u_crack && vd<0.02) id=15.0;
    res=opU(res,vec2(vd,id));
    res=opU(res,pWall(v-vec3(0.0,4.0,2.9),vec3(4.2,0.5,0.12),2.0));
  }
  // site 2: wild donkey, hunter, rocks
  {
    vec3 d=p-vec3(0.0,0.0,500.0*(1.0-s2));
    res=opU(res,donkey(d));
    vec3 h=d-vec3(-4.2,0.0,-1.2);
    float hb=length(h-vec3(0.6,0.9,0.0))-1.4;
    if(hb>0.4) res=opU(res,vec2(hb,0.0));
    else { res=opU(res,pPerson(h,1.0,0.3)); res=opU(res,pLog(h,vec3(0.3,1.3,0.0),vec3(1.4,1.6,0.0),0.025)); }
    float rb=length(d-vec3(2.5,0.0,-2.0))-0.8;
    res=opU(res, rb>0.3 ? vec2(rb,0.0) : pRock(d-vec3(2.5,0.0,-2.0),0.6));
  }
  return res;
}
