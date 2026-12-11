// scene.glsl: motte-and-bailey castle (Norman England, 1066).
// Motte (earth mound) centred at the origin with a ring ditch; bailey (yard) to +x with its own ditch.
// Site 0: the build. Site 1: the castle today, a grassy mound and ditches with no timber.

float sdBox(vec3 p, vec3 b){ return sdRoundBox(p,b,0.0); }

const float HM = 7.0;    // motte height
const float RT = 3.6;    // motte top radius
const float RB = 9.2;    // motte base radius
const float RD = 11.2;   // ring ditch centre radius
const float WD = 1.9;    // ditch half width
const float DD = 1.9;    // ditch depth
const float BX = 22.0;   // bailey centre x
const vec2  BP = vec2(8.5, 5.8);   // bailey palisade radii
const vec2  BD = vec2(10.3, 7.6);  // bailey ditch radii
const float PI = 3.14159265;

// 0..1 around a centre, starting at -x and going round; used to sweep things in
float sweepF(vec2 d){ return (atan(d.y,d.x)+PI)/(2.0*PI); }
float sweepOn(float f, float k){ return clamp((k*1.04-f)*25.0,0.0,1.0); }

float moundH(float r){ return HM*clamp(u_mound,0.0,1.0)*clamp((RB-r)/(RB-RT),0.0,1.0); }
// exact capped cone (iq): p centred at mid-height, half height h, bottom radius r1, top radius r2
float sdCone2(vec3 p, float h, float r1, float r2){
  vec2 q=vec2(length(p.xz),p.y);
  vec2 k1=vec2(r2,h), k2=vec2(r2-r1,2.0*h);
  vec2 ca=vec2(q.x-min(q.x,(q.y<0.0)?r1:r2),abs(q.y)-h);
  vec2 cb=q-k1+k2*clamp(dot(k1-q,k2)/dot(k2,k2),0.0,1.0);
  float s=(cb.x<0.0 && ca.y<0.0)?-1.0:1.0;
  return s*sqrt(min(dot(ca,ca),dot(cb,cb)));
}
float moundD(vec3 p){
  float k=clamp(u_mound,0.0,1.0);
  if(k<0.01) return 1e3;
  float hh=0.5*HM*k;
  return sdCone2(p-vec3(0.0,hh-0.3,0.0),hh,RB-0.3,RT-0.3+0.4*(1.0-k))-0.3;
}
// ditch voids as exact-ish SDFs (semicircular cross-section), so the ground can be marched at full step
float ditchSD(vec3 p){
  float dd=DD*(u_site>0.5 ? 0.6 : 1.0);   // today: ditches partly silted up
  float m=min(WD,dd);
  float res=1e3;
  if(u_ditch>0.001){
    float x=length(p.xz)-RD;
    float d=(length(vec2(x/WD,p.y/dd))-1.0)*m;
    if(u_ditch<0.999) d=max(d,(1.0-sweepF(p.xz)-u_ditch*1.04)*6.2832*RD);
    res=min(res,d);
  }
  if(u_bditch>0.001){
    vec2 b=p.xz-vec2(BX,0.0);
    float x=(length(b/BD)-1.0)*BD.y;
    float d=(length(vec2(x/WD,p.y/dd))-1.0)*m;
    if(u_bditch<0.999) d=max(d,(sweepF(vec2(b.x,-b.y))-u_bditch*1.04)*6.2832*BD.y);
    res=min(res,d);
  }
  return res;
}
// ground height in the ring ditch (for placing a person)
float groundH(vec2 xz){
  float x=(length(xz)-RD)/WD;
  return -DD*sqrt(max(1.0-x*x,0.0));
}

// sharpened-log fence on a ring (radius vector rr for an ellipse), centre c, base y0, height ht
float fence(vec3 p, vec2 c, vec2 rr, float y0, float ht, float k, float gap){
  vec2 d=p.xz-c;
  float e=length(d/rr);
  float m=min(rr.x,rr.y);
  float ring=abs((e-1.0)*m)-0.17;
  float a=atan(d.y,d.x);
  float tooth=abs(fract(a*m/0.6)-0.5);          // posts about 0.6 m wide, sharpened tops
  float top=y0+ht-0.9*tooth;
  float d0=max(ring,max(p.y-top,y0-1.0-p.y));
  float f=(a+PI)/(2.0*PI);
  d0=max(d0,(f-clamp(k,0.0,1.0)*1.02)*m*6.2832);       // grows round as k goes 0 -> 1
  if(gap>0.0) d0=max(d0,gap-abs(d.y));                      // gate gap where |z| < gap on the -x/+x side
  return d0*0.8;
}

vec2 tower(vec3 p){
  vec3 q=p-vec3(0.0,HM,0.0);
  float bb=sdBox(q-vec3(0.0,3.5,0.0),vec3(2.2,4.3,2.2));
  if(bb>0.6) return vec2(bb,3.0);
  float H=5.6*clamp(u_tower,0.0,1.0);
  vec2 r=vec2(1e3,3.0);
  // plank walls with corner posts
  float w=sdBox(q-vec3(0.0,2.8,0.0),vec3(1.5,2.8,1.5));
  float posts=sdBox(vec3(abs(q.x)-1.5,q.y-3.1,abs(q.z)-1.5),vec3(0.18,3.1,0.18));
  float par=max(sdBox(q-vec3(0.0,5.9,0.0),vec3(1.7,0.35,1.7)),-sdBox(q-vec3(0.0,6.1,0.0),vec3(1.5,0.6,1.5)));
  float plat=sdBox(q-vec3(0.0,5.55,0.0),vec3(1.7,0.08,1.7));
  float t=min(min(w,posts),min(par,plat));
  if(u_tower<0.999) t=max(t,q.y-H);
  // hides cover the walls from the top down
  float cov=step(6.4-6.6*clamp(u_hide,0.0,1.0),q.y)*step(0.01,u_hide);
  r=opU(r,vec2(t-0.04*cov,mix(3.0,9.6,cov)));
  // door facing the bridge (+x)
  r=opU(r,vec2(sdBox(q-vec3(1.52,0.75,0.0),vec3(0.05,0.75,0.45)),15.0));
  // lookout on the platform
  if(u_look>0.5 && u_tower>0.99) r=opU(r,pPerson(q-vec3(0.6,5.6,0.6),0.0,0.4));
  // flames on the bare walls, dying as the hides go on
  if(u_fire>0.01){
    float k=clamp(u_fire,0.0,1.0)*(1.0-clamp(u_hide*1.3,0.0,1.0));
    if(k>0.01){
      vec3 f=q; f.xz=abs(f.xz);
      f-=vec3(1.6,4.2,0.6);
      float hh=(0.6+0.9*k)*(0.8+0.2*sin(u_time*11.0+q.x*3.0+q.z*2.0));
      f.x+=0.08*sin(u_time*9.0+q.y*5.0);
      r=opU(r,vec2(sdEllipsoid(f-vec3(0.0,0.5*hh,0.0),vec3(0.25*k+0.08,0.5*hh,0.3*k+0.08)),14.0));
      vec3 g=q-vec3(0.0,5.8,0.0);
      r=opU(r,vec2(sdEllipsoid(g-vec3(0.0,0.6*hh,0.0),vec3(0.9*k,0.7*hh,0.9*k)),14.0));
    }
  }
  return r;
}

vec2 bridge(vec3 p){
  // timber bridge from inside the bailey gate (x=13.2, y=0.3) up to the tower door (x=3.2, y=HM)
  vec3 a=vec3(13.4,0.25,0.0), b=vec3(3.0,HM+0.05,0.0);
  float bb=sdBox(p-vec3(8.2,3.0,0.0),vec3(5.8,5.0,1.4));
  if(bb>0.6) return vec2(bb,3.0);
  vec3 ab=b-a; float L=length(ab);
  float s=clamp(dot(p-a,ab)/(L*L),0.0,1.0);
  float shown=clamp(u_bridge,0.0,1.0);
  vec2 r=vec2(1e3,3.0);
  float u=dot(p-a,ab)/L;
  float deck=max(max(abs(p.y-(a.y+ab.y*s))-0.09,abs(p.z)-0.75),max(u-L*shown,-u));
  r=opU(r,vec2(deck*0.7,3.0));
  // rails
  vec3 rp=p; rp.z=abs(rp.z)-0.72;
  r=opU(r,vec2(max(sdCapsule(rp,a+vec3(0.0,0.9,0.0),a+ab*shown+vec3(0.0,0.9,0.0),0.06),-1.0),3.0));
  // posts every 1.3 m along x
  float px=p.x-3.6;
  float k=clamp(floor(px/1.3+0.5),0.0,7.0);
  float x0=3.6+k*1.3;
  float sk=(x0-a.x)/(b.x-a.x);
  if(sk<=shown){
    float ytop=a.y+ab.y*sk;
    vec3 pp=vec3(p.x-x0,p.y,abs(p.z)-0.6);
    r=opU(r,vec2(sdBox(pp-vec3(0.0,0.5*(ytop-2.0),0.0),vec3(0.13,0.5*(ytop+2.0),0.13)),3.0));
  }
  return r;
}

// a person with a cheap bounding sphere first
vec2 personB(vec3 q, float pose, float seed){
  float b=length(q-vec3(0.0,0.75,0.0))-0.95;
  if(b>0.3) return vec2(b,9.0);
  return pPerson(q,pose,seed);
}

vec2 hut(vec3 q, vec3 hs, float rh, float id){
  float hb=sdBox(q-vec3(0.0,hs.y+0.5*rh,0.0),vec3(hs.x+0.6,hs.y+0.5*rh+0.1,hs.z+0.6));
  if(hb>0.4) return vec2(hb,3.0);
  vec2 r=vec2(sdBox(q-vec3(0.0,hs.y,0.0),hs),3.0);
  r=opU(r,pRoof(q-vec3(0.0,2.0*hs.y,0.0),2.0*hs.x+0.5,hs.z+0.4,rh,id));
  r=opU(r,vec2(sdBox(q-vec3(0.0,0.6,hs.z),vec3(0.35,0.6,0.04)),15.0));
  return r;
}

vec2 bailey(vec3 p){
  vec2 r=vec2(1e3,3.0);
  vec3 q=p-vec3(BX,0.0,0.0);
  float bb=sdBox(q-vec3(0.0,1.8,0.0),vec3(BP.x+0.6,2.6,BP.y+0.6));
  if(bb>0.6) return vec2(bb,3.0);
  float fb=max(abs(length(q.xz/BP)-1.0)*BP.y-0.8,p.y-3.0);
  if(u_bpal>0.01) r=opU(r,fb>0.4 ? vec2(fb,3.0) : vec2(fence(p,vec2(BX,0.0),BP,0.0,2.4,u_bpal,1.0),3.0));
  float n=count(u_bld,3.0);
  if(n>0.5) r=opU(r,hut(drop(q-vec3(1.5,0.0,-2.4),clamp(u_bld*3.0,0.0,1.0)),vec3(3.0,1.3,1.5),1.7,13.0));   // hall
  if(n>1.5) r=opU(r,hut(drop(q-vec3(-3.0,0.0,2.8),clamp(u_bld*3.0-1.0,0.0,1.0)),vec3(2.2,0.9,1.1),1.1,13.0)); // stables
  if(n>2.5) r=opU(r,hut(drop(q-vec3(4.4,0.0,2.8),clamp(u_bld*3.0-2.0,0.0,1.0)),vec3(1.2,1.0,1.1),1.2,13.0)); // kitchen
  return r;
}

// people: diggers beside the ring ditch, carriers on the mound, a crowd in the yard, the lord and his men.
// No loops: each group picks its nearest member (clamped repetition), so only one figure is evaluated.
vec2 people(vec3 p){
  vec2 r=vec2(1e3,9.0);
  if(u_dig+u_carry+u_crowd+u_army+u_cross<0.01) return r;
  float bd=max(abs(length(p.xz)-RD-2.4)-1.2,p.y-2.2);
  if(u_dig>0.5 && bd>0.6) r.x=min(r.x,bd);
  else if(u_dig>0.5){
    float a0=atan(p.z,p.x);
    float d=u_wa-a0; d-=6.2832*floor(d/6.2832+0.5);
    float k=clamp(floor(d/0.8+0.5),0.0,2.0);
    float a=u_wa-0.8*k;
    vec3 q=p-vec3(cos(a),0.0,sin(a))*(RD+2.4); q.xz=rot(-a)*q.xz;
    float ph=fract(0.37*k+0.1);
    float s=0.5+0.5*sin(u_time*7.0+6.0*ph);
    r=opU(r,personB(q,s,ph));
    r=opU(r,pLog(q,vec3(0.25,0.9,0.15),vec3(-0.6-0.3*s,0.1+0.6*s,0.1),0.04));    // wooden shovel
  }
  float bc=max(abs(length(p.xz)-6.2)-1.2,abs(p.y-moundH(6.2)-1.0)-1.6);
  if(u_carry>0.5 && u_mound>0.01 && bc>0.6) r.x=min(r.x,bc);
  else if(u_carry>0.5 && u_mound>0.01){
    float st=1.2+0.15*u_time;
    float a0=atan(p.z,p.x);
    float d=a0-st; d=d-6.2832*floor(d/6.2832);
    float k=mod(floor(d/2.0944+0.5),3.0);
    float a=st+2.0944*k;
    vec3 q=p-vec3(cos(a)*6.2,moundH(6.2)-0.05,sin(a)*6.2); q.xz=rot(-a)*q.xz;
    r=opU(r,personB(q,0.6,0.2+0.2*k));
    r=opU(r,vec2(sdBox(q-vec3(0.0,1.45,0.0),vec3(0.3,0.12,0.25)),1.0));   // basket of earth
  }
  if(u_crowd>0.01){
    vec3 q=p-vec3(BX,0.0,0.0);
    float n=count(u_crowd,5.0);
    float bw=sdBox(q-vec3(0.0,0.8,0.0),vec3(5.0,1.0,1.6));
    if(bw>0.6) r.x=min(r.x,bw);
    else if(n>0.5){
      float k=clamp(floor((q.x+4.0)/2.0+0.5),0.0,n-1.0);
      vec3 c=vec3(-4.0+2.0*k+0.6*hash2(vec2(k,1.3)),0.0,hash2(vec2(k,5.7))*1.5-0.6);
      r=opU(r,personB(q-c,0.0,0.3+0.06*k));
    }
  }
  if(u_cross>0.01){
    vec2 c=vec2(-15.5+8.0*clamp(u_cross,0.0,1.0),1.0);
    vec3 q=p-vec3(c.x,groundH(c),c.y); q.xz=rot(1.5708)*q.xz;
    r=opU(r,personB(q,0.3*(0.5+0.5*sin(u_time*7.0)),0.55));
  }
  if(u_army>0.5){
    vec3 q=p-vec3(0.0,0.0,2.0);
    float ba=sdBox(q-vec3(0.0,1.2,-0.4),vec3(2.4,1.4,1.4));
    if(ba>0.6){ r.x=min(r.x,ba); return r; }
    r=opU(r,personB(q,u_work,0.15));                                           // the lord
    r=opU(r,vec2(sdCapsule(q,vec3(0.3,0.0,0.4),vec3(0.3,2.4,0.4),0.04),3.0));  // banner pole
    r=opU(r,vec2(sdBox(q-vec3(0.62,2.1,0.4),vec3(0.3,0.25,0.02)),9.2));        // banner
    vec3 m=vec3(abs(q.x)-1.4,q.y,q.z+1.2);
    r=opU(r,personB(m,0.0,0.75));                                              // two soldiers
  }
  return r;
}

vec2 map(vec3 p){
  // ground: a height field with the mound and ditches
  float r=length(p.xz);
  float dg=max(p.y,-ditchSD(p));
  float md=moundD(p);
  dg=smin(dg,md,0.8);
  float id=0.0;
  if(u_site<0.5){
    if(p.y<-0.25) id=1.0;
    if(r<RB+0.3 && u_mound>0.01 && md<0.05 && p.y>0.08){
      id=u_turf>0.5 ? 0.0 : 1.0;
      if(u_band>0.5){ float k=mod(floor(p.y/0.7),3.0); id=k<0.5?1.0:(k<1.5?12.0:11.0); }
    }
  }
  vec2 res=vec2(dg,id);
  // forest behind
  res=opU(res,pForest(p-vec3(8.0,0.0,0.0),7.0,28.0,-35.0,-28.0));
  if(u_site<0.5){
    // a rough outcrop: no time to cut stone
    res=opU(res,pRock(p-vec3(-16.0,0.0,9.0),1.6));
    res=opU(res,pBlock(p-vec3(-14.0,0.3,10.6),vec3(0.5,0.3,0.35),2.0));
    // a house for scale
    if(u_house>0.5) res=opU(res,hut(p-vec3(-8.5,0.0,14.5),vec3(1.8,1.3,1.5),1.6,13.0));
    // motte-top palisade with a gate facing the bridge
    if(u_pal>0.01){
      float fb=sdBox(p-vec3(0.0,HM+1.0,0.0),vec3(RT+0.3,1.6,RT+0.3));
      res=opU(res,fb>0.5 ? vec2(fb,3.0) : vec2(fence(p,vec2(0.0),vec2(RT-0.45),HM-0.05,2.0,u_pal,0.9),3.0));
    }
    if(u_tower>0.01) res=opU(res,tower(p));
    if(u_bridge>0.01) res=opU(res,bridge(p));
    res=opU(res,bailey(p));
    res=opU(res,people(p));
  }
  return res;
}
