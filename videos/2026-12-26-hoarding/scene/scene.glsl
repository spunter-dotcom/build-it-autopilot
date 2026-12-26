// scene.glsl: castle curtain wall that gets a wooden hoarding. One world, one site.
// Curtain wall along x (|x|<11.5), z in [-1.2,1.2], wall walk at y=8, outer parapet z in [0.6,1.2] up to y=9.4.
// Square towers at x=+-11.5 (u_tower adds tower hoardings and cone roofs). Putlog holes at x=-8+2i (i=0..8),
// y=7.6 on the outer face z=1.2. Hoarding: beams out to z=3.2, floor top y=7.82, front wall z=3.08, roof
// sloping back over the parapet. u_stone swaps the wood for stone machicolations (corbels + projecting parapet).

float sdBox(vec3 p, vec3 b){ vec3 q=abs(p)-b; return length(max(q,0.0))+min(max(q.x,max(q.y,q.z)),0.0); }
float notch(float a, float y, float h){ float la=a-1.5*floor(a/1.5+0.5); return max(abs(la)-0.36, h-y); }

vec2 man(vec3 q, float pose, float seed){
  float b=length(q-vec3(0.0,0.72,0.0))-0.9;
  if(b>0.3) return vec2(b,0.0);
  return pPerson(q,pose,seed);
}

float cone(vec3 q, float r, float h){
  float d=(length(q.xz)-r*(1.0-q.y/h))*h/sqrt(h*h+r*r);
  return max(d,max(-q.y,q.y-h));
}

vec2 masonry(vec3 p){
  vec3 m=vec3(abs(p.x),p.y,p.z);
  float core=sdBox(p-vec3(0.0,4.0,0.0),vec3(11.5,4.0,1.2));
  float par=sdBox(p-vec3(0.0,8.7,0.9),vec3(11.5,0.7,0.3));
  par=max(par,-notch(p.x,p.y,8.85));
  float d=min(core,par);
  float tw=sdBox(m-vec3(11.5,6.5,0.6),vec3(2.3,6.5,2.3));
  tw=max(tw,-sdBox(m-vec3(11.5,13.0,0.6),vec3(1.9,0.75,1.9)));
  tw=max(tw,-max(min(abs(m.x-1.5*floor(m.x/1.5+0.5)),abs(m.z-1.5*floor(m.z/1.5+0.5)))-0.36,12.4-m.y));
  d=min(d,tw);
  d=max(d,p.y-13.5*clamp(u_walls,0.0,1.0)-2.0*step(0.99,u_walls));
  vec2 res=vec2(d,2.0);
  // putlog holes, revealed one by one, with a dark back
  if(u_holes>0.01 && abs(p.y-7.6)<0.8 && p.z>0.0){
    float n=count(u_holes,9.0);
    float i=clamp(floor((p.x+8.0)/2.0+0.5),0.0,8.0);
    float xi=-8.0+2.0*i;
    if(i<n){
      res.x=max(res.x,-sdBox(p-vec3(xi,7.6,1.2),vec3(0.16,0.16,0.7)));
      res=opU(res,vec2(sdBox(p-vec3(xi,7.6,0.55),vec3(0.16,0.16,0.05)),15.0));
    }
  }
  return res;
}

vec2 hoarding(vec3 p){
  vec2 res=vec2(1e3,3.0);
  float px=p.x-2.0*floor(p.x/2.0+0.5);           // local x around the beams (even x)
  float inX=abs(p.x)-8.1;
  // beams through the putlog holes
  if(u_beams>0.01){
    float L=1.2+2.0*clamp(u_beams,0.0,1.0);
    float b=sdBox(vec3(px,p.y-7.6,p.z-0.5*(0.6+L)),vec3(0.12,0.12,0.5*(L-0.6)));
    res=opU(res,vec2(max(b,inX),3.0));
  }
  // plank floor, laid bay by bay, with drop gaps near the outer edge
  if(u_floor>0.01){
    float nf=count(u_floor,8.0);
    float j=clamp(floor((p.x+8.0)/2.0),0.0,7.0);
    if(j<nf){
      float f=sdBox(p-vec3(-7.0+2.0*j,7.77,2.2),vec3(1.0,0.05,1.0));
      if(u_gaps>0.01) f=max(f,-sdBox(p-vec3(-7.0+2.0*j,7.77,2.65),vec3(0.42*clamp(u_gaps,0.0,1.0),0.2,0.17)));
      res=opU(res,vec2(f,3.0));
    }
  }
  // gallery: front wall with arrow slits, posts, side walls, sloping roof
  if(u_gal>0.01){
    float top=7.82+3.0*clamp(u_gal,0.0,1.0);
    float fw=sdBox(p-vec3(0.0,8.85,3.08),vec3(8.1,1.05,0.06));
    float lx=p.x-1.0-2.0*floor((p.x-1.0)/2.0+0.5);
    fw=max(fw,-max(abs(lx)-0.07,abs(p.y-8.95)-0.38));
    float po=max(sdBox(vec3(px,p.y-8.85,p.z-3.17),vec3(0.09,1.05,0.05)),inX);
    float sw;
    if(u_open<0.5) sw=sdBox(vec3(abs(p.x),p.y,p.z)-vec3(8.04,8.85,2.15),vec3(0.06,1.05,0.95));
    else sw=sdBox(p-vec3(-8.04,8.85,2.15),vec3(0.06,1.05,0.95));
    vec3 q=p-vec3(0.0,10.27,2.05); q.yz=rot(0.305)*q.yz;
    float rf=sdBox(q,vec3(8.2,0.07,1.5));
    float g=min(min(fw,po),sw);
    res=opU(res,vec2(max(g,p.y-top),3.0));
    res=opU(res,vec2(max(rf,p.y-top),6.0));
  }
  // stone machicolations: corbels and a projecting crenellated parapet
  if(u_stone>0.01){
    float top=6.4+3.3*clamp(u_stone,0.0,1.0);
    float co=max(sdBox(vec3(px,p.y-7.0,p.z-1.65),vec3(0.25,0.6,0.45)),inX);
    float pa=sdBox(p-vec3(0.0,8.6,1.85),vec3(8.3,1.0,0.25));
    pa=max(pa,-notch(p.x+0.75,p.y,9.0));
    res=opU(res,vec2(max(min(co,pa),p.y-top),2.0));
  }
  return res;
}

vec2 map(vec3 p){
  vec2 res=vec2(p.y,0.0);
  float cb=sdBox(p-vec3(0.0,8.0,0.6),vec3(14.5,10.5,3.5));
  if(cb>0.5) res=opU(res,vec2(cb,0.0));
  else {
    if(u_walls>0.01) res=opU(res,masonry(p));
    float hb=sdBox(p-vec3(0.0,8.6,2.2),vec3(8.7,2.6,1.6));
    if(hb<0.5) res=opU(res,hoarding(p));
    else res=opU(res,vec2(hb,0.0));
    // tower hoardings and cone roofs (Carcassonne look)
    if(u_tower>0.01){
      vec3 m=vec3(abs(p.x),p.y,p.z)-vec3(11.5,0.0,0.6);
      float tb=sdBox(m-vec3(0.0,15.5,0.0),vec3(3.8,3.6,3.8));
      if(tb<0.5){
        float ring=max(sdBox(m-vec3(0.0,13.2,0.0),vec3(3.0,1.0,3.0)),-sdBox(m-vec3(0.0,13.2,0.0),vec3(2.86,1.3,2.86)));
        float sl=m.x-0.8*floor(m.x/0.8+0.5), sz=m.z-0.8*floor(m.z/0.8+0.5);
        ring=max(ring,-max(min(abs(sl),abs(sz))-0.06,abs(m.y-13.3)-0.35));
        res=opU(res,vec2(ring,3.0));
        res=opU(res,vec2(cone(m-vec3(0.0,14.2,0.0),3.9,4.6),6.0));
      } else res=opU(res,vec2(tb,0.0));
    }
    // defender on the wall walk, leaning out through a crenel
    if(u_def>0.01){
      vec3 q=p-vec3(0.0,8.0,0.15+0.45*u_lean); q.yz=rot(0.55*u_lean)*q.yz;
      res=opU(res,man(q,u_lean,0.41));
    }
    // defender inside the hoarding
    if(u_in>0.01) res=opU(res,man(p-vec3(5.0,7.82,2.1),u_work,0.66));
    if(u_in>0.01) res=opU(res,man(p-vec3(1.0,7.82,2.0),1.0-u_work,0.18));
    // rocks dropped through the floor gaps
    if(u_rocks>0.01){
      for(int i=0;i<2;i++){
        float x=i==0?1.0:-1.0;
        float y=7.5-7.3*fract(u_time*0.75+0.5*float(i));
        res=opU(res,vec2(length(p-vec3(x,y,2.65))-0.2,2.0));
      }
    }
  }
  // archer below and the arrow
  if(u_arch>0.01){
    res=opU(res,man(p-vec3(2.0,0.0,8.0),1.0,0.27));
    if(u_arrow>0.01 && u_arrow<0.99){
      vec3 A=vec3(2.0,1.5,7.6), B=vec3(0.1,9.0,1.4);
      vec3 c=mix(A,B,u_arrow), dir=normalize(B-A);
      res=opU(res,vec2(sdCapsule(p,c-dir*0.8,c,0.035),3.0));
    }
  }
  // attackers at the foot of the wall: a digger and a man on a ladder
  if(u_att>0.01){
    float ab=sdBox(p-vec3(1.0,3.6,2.4),vec3(3.2,3.8,1.4));
    if(ab>0.5) res=opU(res,vec2(ab,0.0));
    else {
      res=opU(res,man(p-vec3(-1.0,0.0,1.9),u_work,0.33));
      res=opU(res,man(p-vec3(0.6,0.0,2.4),1.0-u_work,0.71));
      res=opU(res,pLog(p,vec3(2.6,0.0,3.4),vec3(2.6,7.1,1.35),0.06));
      res=opU(res,pLog(p,vec3(3.4,0.0,3.4),vec3(3.4,7.1,1.35),0.06));
      res=opU(res,man(p-vec3(3.0,2.2,2.75),1.0,0.52));
    }
  }
  // the dismantled hoarding, stacked for next time
  if(u_pile>0.01){
    vec3 q=drop(p-vec3(5.5,0.0,6.0),u_pile);
    float pl=sdBox(q-vec3(0.0,0.2,0.0),vec3(1.8,0.2,0.6));
    pl=max(pl,-max(abs(q.y-0.2-0.13*floor((q.y-0.2)/0.13+0.5))-0.012,-1.0));
    res=opU(res,vec2(pl,3.0));
    res=opU(res,pBeam(q-vec3(0.0,0.5,1.2),vec3(1.6,0.12,0.12)));
  }
  // fire on the wooden gallery
  if(u_fire>0.01){
    for(int i=0;i<3;i++){
      float x=-2.5+2.5*float(i);
      float fl=1.0+0.25*sin(u_time*9.0+float(i)*2.1);
      res=opU(res,vec2(sdEllipsoid(p-vec3(x,9.0+0.4*fl*u_fire,3.3),vec3(0.5,1.1*fl,0.35)*u_fire),14.0));
    }
  }
  return res;
}
