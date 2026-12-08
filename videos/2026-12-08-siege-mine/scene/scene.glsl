// scene.glsl: siege mine. One world, dirt ground. Castle at -z, army camp at +z.
// Curtain wall: front face z=-20, back face z=-23, 8 m tall. Great tower centred (-2,-21), 6 x 6 m, 14 m tall.
// u_cut=1 removes everything at x>0 (earth down to y=-7) so the camera on +x sees a section through the mine.
// Mine: shaft at z=-8 (x -2..0) down to y=-4.5, tunnel toward -z to the chamber under the tower corner.
// Countermine: shaft inside the castle at z=-32, tunnel toward +z.
float sdBoxK(vec3 p, vec3 b){ vec3 q=abs(p)-b; return length(max(q,0.0))+min(max(q.x,max(q.y,q.z)),0.0); }

float tunEnd(){ return mix(-9.0,-17.5,clamp(u_dig,0.0,1.0)); }
float cmEnd(){ return mix(-31.0,-24.6,clamp(u_cm,0.0,1.0)); }

// empty space dug out of the earth
float voids(vec3 p){
  float v=1e3;
  if(u_shaft>0.01){
    float b=-4.5*clamp(u_shaft,0.0,1.0);
    v=min(v,sdBoxK(p-vec3(-0.6,0.5*b+0.1,-8.0),vec3(1.4,-0.5*b+0.1,1.0)));
  }
  if(u_dig>0.01){
    float z0=tunEnd();
    v=min(v,sdBoxK(p-vec3(-0.6,-3.5,0.5*(z0-7.0)),vec3(1.4,1.0,0.5*(-7.0-z0))));
  }
  if(u_room>0.01){
    float k=clamp(u_room,0.0,1.0);
    float top=mix(-2.5,-1.6,k)-2.9*clamp(u_fall,0.0,1.0);
    float bot=-5.0;
    if(top>bot+0.05){
      vec3 c=vec3(mix(-0.6,-1.6,k),0.5*(top+bot),-20.25);
      v=min(v,sdBoxK(p-c,vec3(mix(1.4,2.4,k),0.5*(top-bot),mix(1.0,2.75,k))));
    }
  }
  if(u_cm>0.01){
    v=min(v,sdBoxK(p-vec3(-0.6,-2.0,-32.0),vec3(1.4,2.2,1.0)));
    float z1=cmEnd();
    v=min(v,sdBoxK(p-vec3(-0.6,-3.2,0.5*(z1-31.0)),vec3(1.4,1.0,0.5*(z1+31.0))));
  }
  return v;
}

vec2 earth(vec3 p){
  float g=p.y;
  if(u_cut>0.5){
    g=max(g,-sdBoxK(p-vec3(15.0,-3.0,-16.0),vec3(15.0,4.0,20.0)));
    g=max(g,-voids(p));
  }
  if(u_fall>0.01){
    float f=clamp(u_fall,0.0,1.0);
    g=max(g,-sdBoxK(p-vec3(-1.75,0.25-1.3*f,-20.25),vec3(2.25,0.25+1.3*f,2.75)));
  }
  return vec2(g,p.y<-0.08 ? 1.0 : 0.0);
}

vec2 castle(vec3 p){
  float bb=sdBoxK(p-vec3(0.0,7.0,-21.5),vec3(17.0,8.0,4.0));
  if(bb>1.0) return vec2(bb,2.0);
  // curtain wall with merlons
  float w=sdBoxK(p-vec3(0.0,4.0,-21.5),vec3(16.0,4.0,1.5));
  vec3 m=p-vec3(0.0,8.4,-20.3); m.x-=1.4*clamp(floor(m.x/1.4+0.5),-11.0,11.0);
  w=min(w,sdBoxK(m,vec3(0.4,0.45,0.25)));
  // great tower minus its front corner
  vec3 t=p-vec3(-2.0,7.0,-21.0);
  float tw=sdBoxK(t,vec3(3.0,7.0,3.0));
  vec3 tm=vec3(abs(t.x)-2.4,t.y-7.45,abs(t.z)-2.4);
  tw=min(tw,sdBoxK(tm,vec3(0.5,0.5,0.5)));
  float cr=sdBoxK(p-vec3(-1.0,7.5,-20.0),vec3(2.0,8.0,2.0));
  w=min(w,max(tw,-cr));
  vec2 r=vec2(w,2.0);
  // the corner: sinks and tips forward when the mine collapses
  vec3 c=p;
  float f=clamp(u_fall,0.0,1.0);
  c-=vec3(0.0,-2.6*f,0.0);
  c-=vec3(-1.0,0.0,-18.0); c.yz=rot(0.45*f*f)*c.yz; c+=vec3(-1.0,0.0,-18.0);
  float piece=max(sdBoxK(c-vec3(-2.0,7.0,-21.0),vec3(3.0,7.0,3.0)),sdBoxK(c-vec3(-1.0,7.5,-20.0),vec3(2.0,8.0,2.0)));
  r=opU(r,vec2(piece,2.0));
  // archers on the wall walk
  if(u_rain>0.01){
    vec3 q=p-vec3(0.0,8.0,-21.0);
    q.x=abs(q.x-2.0)-1.6;
    r=opU(r,pPerson(q,1.0,0.2));
  }
  return r;
}

vec2 arrows(vec3 p){
  vec3 tgt=vec3(-1.0,0.6,-10.0);
  float bb=sdBoxK(p-vec3(0.0,4.5,-15.5),vec3(5.0,4.5,6.0));
  if(bb>0.5) return vec2(bb,0.0);
  vec2 r=vec2(1e3,0.0);
  for(int i=0;i<3;i++){
    float fi=float(i);
    float t=fract(u_time*1.1+fi*0.33);
    vec3 a=vec3(-1.6+fi*1.6,9.0,-20.8);
    vec3 b=tgt+vec3(-0.8+fi*0.8,0.0,0.3*fi);
    vec3 c=mix(a,b,t)+vec3(0.0,1.0*sin(3.1416*t),0.0);
    vec3 dir=normalize(b-a+vec3(0.0,3.1416*cos(3.1416*t),0.0));
    r=opU(r,vec2(sdCapsule(p,c-0.5*dir,c+0.2*dir,0.025),3.0));
  }
  return r;
}

vec2 shed(vec3 p){
  // p relative to the shed centre on the ground (centred over x=-1)
  float bb=sdBoxK(p-vec3(0.0,1.7,0.0),vec3(1.9,1.9,2.6));
  if(bb>0.5) return vec2(bb,3.0);
  vec3 q=vec3(abs(p.x)-1.2,p.y,abs(p.z)-1.8);
  float d=sdRoundBox(q-vec3(0.0,1.3,0.0),vec3(0.1,1.0,0.1),0.02);
  d=min(d,sdRoundBox(vec3(abs(p.x)-1.2,p.y-2.25,p.z),vec3(0.12,0.1,2.0),0.02));
  d=min(d,sdRoundBox(vec3(abs(p.x)-1.2,p.y-0.45,p.z),vec3(0.12,0.1,2.0),0.02));
  vec2 r=vec2(d,3.0);
  vec3 rq=vec3(p.z,p.y-2.3,p.x);
  r=opU(r,pRoof(rq,4.2,1.6,1.1,3.0));
  vec3 w=vec3(abs(p.x)-1.4,p.y-0.45,abs(p.z)-1.5);
  vec3 wq=vec3(w.z,w.y,w.x); wq.xy=rot(-u_sz/0.45)*wq.xy;
  r=opU(r,pWheel(wq,0.42,0.05,0.14,6.0,3.0));
  return r;
}

// timber frames along the tunnel
vec2 props(vec3 p){
  float z0=tunEnd();
  float bb=sdBoxK(p-vec3(-1.0,-3.5,-13.0),vec3(1.1,1.1,4.8));
  if(bb>0.4) return vec2(bb,3.0);
  float n=floor(clamp(u_props,0.0,1.0)*5.0+0.001);
  float k=clamp(floor((-9.6-p.z)/1.6+0.5),0.0,max(n-1.0,0.0));
  float zz=-9.6-1.6*k;
  if(n<0.5 || zz<z0+0.3) return vec2(1e3,3.0);
  vec3 q=p-vec3(-1.0,-3.5,zz);
  float d=sdRoundBox(vec3(abs(q.x)-0.82,q.y,q.z),vec3(0.09,0.95,0.09),0.02);
  d=min(d,sdRoundBox(q-vec3(0.0,0.9,0.0),vec3(0.95,0.09,0.1),0.02));
  return vec2(d,3.0);
}

// the chamber under the tower corner: props, fuel, fat barrels, fire
vec2 chamber(vec3 p){
  float bb=sdBoxK(p-vec3(-2.0,-3.3,-20.25),vec3(2.1,1.8,2.9));
  if(bb>0.4) return vec2(bb,3.0);
  vec2 r=vec2(1e3,3.0);
  float f=clamp(u_fall,0.0,1.0);
  if(u_cprops>0.01 && f<0.3){
    float burn=clamp(u_burn,0.0,1.0);
    vec3 q=p-vec3(-2.0,-5.0,-20.25);
    q.x=abs(q.x)-1.1;
    q.z-=1.8*clamp(floor(q.z/1.8+0.5),-1.0,1.0);
    float h=3.4*clamp(u_cprops,0.0,1.0);
    float d=sdCylinder(q-vec3(0.0,0.5*h,0.0),0.5*h,0.14*(1.0-0.55*burn));
    r=opU(r,vec2(d,3.0));
  }
  if(u_fuel>0.01 && f<0.5){
    vec3 q=p-vec3(-2.0,-5.0,-20.25);
    float d=sdEllipsoid(q,vec3(1.6,0.9*clamp(u_fuel,0.0,1.0)*(1.0-0.6*clamp(u_burn,0.0,1.0)),2.4));
    r=opU(r,vec2(d+0.05*noise2(p.xz*6.0),13.0));
  }
  if(u_fat>0.01 && f<0.5){
    vec3 q=drop(p-vec3(-2.0,-5.0,-20.25),u_fat);
    q.z=abs(q.z)-1.0; q.x+=1.2;
    r=opU(r,pBarrel(q,0.32,0.8));
  }
  if(u_flame>0.01 && f<0.9){
    float k=clamp(u_flame,0.0,1.0)*(1.0-f);
    vec3 q=p-vec3(-2.0,-4.7,-20.25);
    float iz=clamp(floor(q.z/0.75+0.5),-3.0,3.0);
    q.z-=0.75*iz;
    float ix=clamp(floor(q.x/0.6+0.5),-2.0,2.0);
    q.x-=0.6*ix;
    float hh=(0.25+0.75*k)*(0.75+0.25*sin(u_time*11.0+iz*1.7+ix*2.3));
    q.x+=0.07*sin(u_time*9.0+q.y*5.0+iz);
    float d=sdEllipsoid(q-vec3(0.0,0.5*hh,0.0),vec3(0.07+0.04*k,0.5*hh,0.07+0.04*k));
    r=opU(r,vec2(d,14.0));
  }
  return r;
}

vec2 people(vec3 p){
  vec2 r=vec2(1e3,0.0);
  float dig=0.5+0.5*sin(u_time*7.0);
  // army in the hook
  if(u_army>0.01){
    vec3 q=p-vec3(0.0,0.0,-7.0);
    float bb=sdBoxK(q-vec3(0.0,0.8,0.0),vec3(5.0,1.0,1.2));
    if(bb<0.4){
      q.x-=1.5*clamp(floor(q.x/1.5+0.5),-3.0,3.0);
      r=opU(r,pPerson(q,0.0,0.3));
    } else r.x=min(r.x,bb);
  }
  // man with a pick at the surface, then digging in the open
  if(u_dig0>0.01) r=opU(r,pPerson(p-vec3(-1.0,0.0,-10.0),u_dig0*dig,0.35));
  // miners in the shed
  if(u_crew>0.01){
    vec3 q=p-vec3(-1.0,0.0,u_sz);
    q.z=abs(q.z)-0.8;
    r=opU(r,pPerson(q,dig,0.6));
  }
  // miner at the end of our tunnel
  if(u_dig>0.01 && u_mnr>0.01) r=opU(r,pPerson(p-vec3(-1.0,-4.5,tunEnd()+0.6),dig,0.45));
  // miner in the shaft while it goes down
  if(u_shaft>0.01 && u_shaft<0.99) r=opU(r,pPerson(p-vec3(-1.0,-4.5*u_shaft,-8.0),dig,0.5));
  // defender at the end of the countermine
  if(u_cm>0.01) r=opU(r,pPerson(p-vec3(-1.0,-4.2,cmEnd()-0.6),dig,0.05));
  // runner escaping the fire
  if(u_run<-8.5) r=opU(r,pPerson(p-vec3(-1.0,-4.5,u_run),0.0,0.45));
  // defender kneeling at the bowl
  if(u_bowl>0.01) r=opU(r,pPerson(p-vec3(4.7,-0.35,-30.4),0.0,0.05));
  return r;
}

vec2 hook(vec3 p){
  vec2 r=vec2(1e3,0.0);
  // a log charging the wall and bouncing back, carried by four men
  if(u_ram>0.01){
    vec3 q=p-vec3(6.5,0.0,u_ramz);
    float bb=sdBoxK(q-vec3(0.0,0.8,2.5),vec3(1.2,1.0,3.2));
    if(bb<0.4){
      r=opU(r,vec2(sdCapsule(q,vec3(0.0,1.1,0.0),vec3(0.0,1.1,5.2),0.22),3.0));
      vec3 c=vec3(abs(q.x)-0.5,q.y,q.z);
      c.z-=1.5+2.0*clamp(floor((c.z-1.5)/2.0+0.5),0.0,1.0);
      r=opU(r,pPerson(c,0.0,0.25));
    } else r.x=min(r.x,bb);
  }
  // a stone flying in and bouncing off
  if(u_rock>0.01 && u_rock<0.99){
    float k=u_rock;
    vec3 c= k<0.6 ? mix(vec3(3.5,6.0,-6.0),vec3(3.5,4.0,-19.6),k/0.6)+vec3(0.0,2.0*sin(3.1416*k/0.6),0.0)
                  : mix(vec3(3.5,4.0,-19.6),vec3(3.5,0.5,-16.0),(k-0.6)/0.4)+vec3(0.0,1.2*sin(3.1416*(k-0.6)/0.4),0.0);
    r=opU(r,vec2(sdSphere(p-c,0.45),2.0));
  }
  return r;
}

vec2 bowl(vec3 p){
  vec3 q=p-vec3(4.0,0.0,-30.0);
  float bb=sdBoxK(q-vec3(0.0,0.15,0.0),vec3(0.5,0.25,0.5));
  if(bb>0.3) return vec2(bb,0.0);
  float o=sdCylinder(q-vec3(0.0,0.12,0.0),0.12,0.38);
  float in_=sdCylinder(q-vec3(0.0,0.2,0.0),0.12,0.32);
  vec2 r=vec2(max(o,-in_),5.0);
  float rr=length(q.xz);
  float wv=q.y-0.2-0.018*clamp(u_rip,0.0,1.0)*sin(rr*40.0-u_time*14.0);
  r=opU(r,vec2(max(wv*0.6,rr-0.32),8.0));
  return r;
}

vec2 map(vec3 p){
  vec2 res=earth(p);
  vec2 o=castle(p);
  if(u_rain>0.01) o=opU(o,arrows(p));
  if(u_shed>0.01) o=opU(o,shed(p-vec3(-1.0,0.0,u_sz)));
  o=opU(o,props(p));
  o=opU(o,chamber(p));
  o=opU(o,people(p));
  o=opU(o,hook(p));
  if(u_bowl>0.01) o=opU(o,bowl(p));
  // rubble at the foot once the corner has fallen
  if(u_fall>0.4){
    vec3 q=p-vec3(-1.0,0.0,-16.5);
    o=opU(o,vec2(sdEllipsoid(q,vec3(3.2,1.4*u_fall,2.4))+0.15*noise2(p.xz*3.0),2.0));
  }
  // loose earth dropping from the tunnel roof
  if(u_dirt>0.01){
    float z0=tunEnd();
    for(int i=0;i<3;i++){
      float fi=float(i);
      vec3 c=vec3(-1.0-0.5*fi+0.5,-2.6-1.8*fract(u_time*1.2+fi*0.33),z0+0.6+0.8*fi);
      o=opU(o,vec2(sdSphere(p-c,0.16+0.04*fi),1.0));
    }
  }
  if(u_cut>0.5) o.x=max(o.x,p.x);
  res=opU(res,o);
  return res;
}
