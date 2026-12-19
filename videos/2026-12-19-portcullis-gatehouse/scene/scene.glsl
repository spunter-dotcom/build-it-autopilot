// scene.glsl: castle gatehouse with two portcullises and murder holes. One world, one site.
// Curtain wall along x at z in [-1.25,1.25]. Gatehouse front block x in [-3.5,3.5], z in [-1.25,3.0] with two
// drum towers at the front. Passage x in [-1.3,1.3], y in [0,3.4], running along z. Room above: y 4.4..8.6.
// Wooden doors at z=1.0, portcullis 1 at z=2.4. Back block (u_deep) extends the tunnel to z=-8.2,
// portcullis 2 at z=-7.4. Murder holes in the ceiling slab at z=1.7 (front) and -1.6, -3.6, -5.6.
// u_cut opens a section (removes masonry at x>1.5 near the gatehouse) so the camera on +x sees inside.

const float PZ1=2.4, PZ2=-7.4, DZ=1.0;

float sdBox(vec3 p, vec3 b){ vec3 q=abs(p)-b; return length(max(q,0.0))+min(max(q.x,max(q.y,q.z)),0.0); }

// crenellated top: carve notches of a repeated pattern along an axis coordinate a above height h
float notches(vec3 p, float a, float h){
  if(p.y<h-0.3) return 1.0;
  float la=a-1.0*floor(a/1.0+0.5);
  return max(abs(la)-0.25, h-p.y);
}

vec2 man(vec3 q, float pose, float seed){
  float b=length(q-vec3(0.0,0.72,0.0))-0.9;
  if(b>0.3) return vec2(b,0.0);
  return pPerson(q,pose,seed);
}

// portcullis, bottom centre at the origin, k = build 0..1 (bars, then iron straps, then spikes)
vec2 portcullis(vec3 q, float k){
  float b=sdBox(q-vec3(0.0,1.8,0.0),vec3(1.42,1.8,0.13));
  if(b>0.6) return vec2(b,3.0);
  float kb=clamp(k*3.0,0.0,1.0), ks=clamp(k*3.0-1.0,0.0,1.0), kp=clamp(k*3.0-2.0,0.0,1.0);
  float lx=q.x-0.47*floor(q.x/0.47+0.5);
  float bars=max(max(abs(lx)-0.07,abs(q.z)-0.07),max(abs(q.x)-1.42,max(-q.y,q.y-3.6*kb)));
  vec2 res=vec2(bars,3.0);
  if(ks>0.01){
    float ly=q.y-0.45-0.6*floor((q.y-0.45)/0.6+0.5);
    float st=max(max(abs(ly)-0.06,abs(q.z)-0.11),max(abs(q.x)-1.42*ks-0.001,max(0.2-q.y,q.y-3.5)));
    res=opU(res,vec2(st,7.0));
  }
  if(kp>0.01){
    float t=clamp((q.y+0.4*kp)/(0.4*kp),0.0,1.0);
    float sp=max((length(vec2(lx,q.z))-0.075*t)*0.7,max(-q.y-0.4*kp,q.y));
    sp=max(sp,abs(q.x)-1.42);
    res=opU(res,vec2(sp,7.0));
  }
  return res;
}

vec2 castle(vec3 p){
  // masonry
  float wallH=7.0*clamp(u_walls,0.0,1.0);
  float cw=sdBox(p-vec3(0.0,3.9,0.0),vec3(18.0,3.9,1.25));
  cw=max(cw,-notches(p,p.x,7.0));
  cw=max(cw,p.y-wallH-0.8*step(0.99,u_walls));
  // far from the gatehouse only the plain curtain wall matters
  if(abs(p.x)>6.0) return vec2(cw,2.0);
  float gh=sdBox(p-vec3(0.0,5.0,0.9),vec3(3.5,5.0,2.15));
  gh=max(gh,-notches(p,p.x,9.2));
  float tw=min(sdCylinder(p-vec3(-3.6,5.75,2.6),5.75,1.8),sdCylinder(p-vec3(3.6,5.75,2.6),5.75,1.8));
  tw=max(tw,-notches(p,atan(p.z-2.6,abs(p.x)-3.6)*1.8,10.7));
  gh=min(gh,tw);
  gh=max(gh,p.y-10.0*clamp(u_walls,0.0,1.0)-1.5*step(0.99,u_walls));
  float d=min(cw,gh);
  if(u_deep>0.01){
    float bk=sdBox(p-vec3(0.0,5.0,-4.7),vec3(3.5,5.0,3.5));
    bk=max(bk,-notches(p,p.x,9.2));
    bk=max(bk,p.y-10.0*u_deep);
    d=min(d,bk);
  }
  // passage, portcullis slots (grooves), room above, murder holes: all inside this box
  if(sdBox(p-vec3(0.0,4.4,-2.5),vec3(2.9,4.6,6.1))>0.0){
    if(u_cut>0.01) d=max(d,-sdBox(p-vec3(5.2,5.5,-2.0),vec3(4.0,6.0,6.5)));
    return vec2(d,2.0);
  }
  float zb=u_deep>0.01?-8.4:-1.5;
  float pass=sdBox(p-vec3(0.0,1.7,0.5*(3.4+zb)),vec3(1.3,1.7,0.5*(3.4-zb)));
  d=max(d,-pass);
  d=max(d,-sdBox(p-vec3(0.0,2.3,PZ1),vec3(1.55,2.3,0.12)));
  if(u_deep>0.01) d=max(d,-sdBox(p-vec3(0.0,2.3,PZ2),vec3(1.55,2.3,0.12)));
  float rz0=u_deep>0.01?-7.9:-0.7;
  d=max(d,-sdBox(p-vec3(0.0,6.5,0.5*(2.6+rz0)),vec3(2.7,2.1,0.5*(2.6-rz0))));
  if(u_holes>0.01 && abs(p.y-3.9)<1.0){
    float n=count(u_holes,4.0);
    for(int i=0;i<4;i++){
      if(float(i)<n){
        float z=i==0?1.7:-1.6-2.0*float(i-1);
        d=max(d,-sdCylinder(p-vec3(0.0,3.9,z),0.7,0.3));
      }
    }
  }
  // section cut
  if(u_cut>0.01) d=max(d,-sdBox(p-vec3(5.2,5.5,-2.0),vec3(4.0,6.0,6.5)));
  return vec2(d,2.0);
}

vec2 map(vec3 p){
  vec2 res=vec2(p.y,0.0);
  // whole-castle bound: skip everything far from it
  float cb=sdBox(p-vec3(0.0,6.0,-1.5),vec3(18.5,6.0,6.5));
  if(cb>0.5) res=opU(res,vec2(cb,0.0));
  else {
    if(u_walls>0.01) res=opU(res,castle(p));
    // detail near the gatehouse only
    float gb=sdBox(p-vec3(0.0,5.0,-2.5),vec3(3.0,5.0,6.0));
    if(gb<0.5){
      // wooden doors (two leaves hinged at x=+-1.3)
      if(u_doors>0.01){
        for(int i=0;i<2;i++){
          float sx=i==0?1.0:-1.0;
          vec3 q=p-vec3(-1.3*sx,0.0,DZ);
          q.xz=rot(-sx*1.4*u_open)*q.xz;
          q.x-=0.65*sx;
          float dl=sdBox(q-vec3(0.0,1.7*u_doors,0.0),vec3(0.64,1.7*u_doors,0.06));
          res=opU(res,vec2(dl,3.0));
        }
      }
      // fire against the doors
      if(u_fire>0.01){
        for(int i=0;i<3;i++){
          float x=-0.7+0.7*float(i);
          float fl=1.0+0.25*sin(u_time*9.0+float(i)*2.1);
          res=opU(res,vec2(sdEllipsoid(p-vec3(x,0.45*fl*u_fire,DZ+0.3),vec3(0.2,0.6*fl,0.16)*u_fire),14.0));
        }
      }
      // portcullises (raised into the room above when u_pc = 0)
      if(u_pcb>0.01){
        float off=3.5*(1.0-clamp(u_pc1,0.0,1.0));
        vec3 q=p-vec3(0.0,off,PZ1);
        q=drop(q,u_pcdrop);
        res=opU(res,portcullis(q,u_pcb));
        if(u_room>0.01){
          for(int i=0;i<2;i++){
            float x=i==0?1.0:-1.0;
            res=opU(res,vec2(sdCapsule(p,vec3(x,off+3.6,PZ1),vec3(x,7.7,PZ1),0.05),7.0));
          }
        }
      }
      if(u_deep>0.99){
        float off=3.5*(1.0-clamp(u_pc2,0.0,1.0));
        res=opU(res,portcullis(p-vec3(0.0,off,PZ2),1.0));
      }
      // winch in the room above: drum along x and a spoked wheel at its end
      if(u_room>0.01){
        vec3 w=p-vec3(0.0,7.9,PZ1);
        w.yz=rot(u_crank)*w.yz;
        res=opU(res,vec2(sdCylinder(vec3(w.y,w.x+0.3,w.z),1.6,0.25),3.0));
        res=opU(res,pWheel(vec3(w.z,w.y,w.x+2.05),0.75,0.06,0.12,6.0,3.0));
        res=opU(res,pBeam(p-vec3(-1.4,6.15,PZ1-0.5),vec3(0.08,1.75,0.08)));
        res=opU(res,pBeam(p-vec3(1.2,6.15,PZ1-0.5),vec3(0.08,1.75,0.08)));
        res=opU(res,man(p-vec3(-2.0,4.4,PZ1-0.9),u_work,0.62));
      }
      // defenders in the room above the holes
      if(u_def>0.01){
        res=opU(res,man(p-vec3(-0.9,4.4,-2.6),u_work,0.12));
        res=opU(res,man(p-vec3(-0.9,4.4,-4.6),1.0-u_work,0.37));
        res=opU(res,man(p-vec3(-0.9,4.4,0.6),u_work,0.81));
      }
      // things falling through the holes
      if(u_rocks>0.01){
        for(int i=0;i<3;i++){
          float z=-1.6-2.0*float(i);
          float y=4.0-4.0*fract(u_time*0.8+0.37*float(i));
          res=opU(res,vec2(length(p-vec3(0.1*float(i)-0.1,y,z))-0.22,2.0));
        }
      }
      if(u_water>0.01){
        for(int i=0;i<2;i++){
          float z=-1.6-4.0*float(i);
          res=opU(res,vec2(sdCapsule(p,vec3(0.0,4.3,z),vec3(0.0,4.3-4.3*u_water,z),0.12),8.0));
        }
      }
      if(u_lime>0.01) res=opU(res,vec2(sdCapsule(p,vec3(0.0,4.3,-3.6),vec3(0.0,4.3-4.3*u_lime,-3.6),0.14),12.0));
      if(u_douse>0.01) res=opU(res,vec2(sdCapsule(p,vec3(0.0,4.3,1.7),vec3(0.0,4.3-4.3*u_douse,1.7),0.14),8.0));
      // two people straining to lift the portcullis by hand
      if(u_lift>0.01){
        res=opU(res,man(p-vec3(-0.6,0.0,PZ1+0.45),1.0,0.2));
        res=opU(res,man(p-vec3(0.6,0.0,PZ1+0.45),1.0,0.7));
      }
    }
  }
  // attackers: five in a column walking along -z, front one at z0; the first four carry a ram
  if(u_army>0.01){
    float z0=mix(20.0,-6.2,u_march)+0.35*sin(u_time*7.0)*u_ram;
    float ab=sdBox(p-vec3(0.0,1.0,z0+2.8),vec3(1.4,1.5,3.6));
    if(ab>0.5) res=opU(res,vec2(ab,0.0));
    else {
      for(int i=0;i<5;i++){
        float x=(i==0||i==2||i==4)?-0.6:0.6;
        res=opU(res,man(p-vec3(x,0.0,z0+0.4+1.3*float(i)),u_work,0.1+0.17*float(i)));
      }
      if(u_ram>0.01) res=opU(res,pLog(p,vec3(0.0,1.15,z0-0.3),vec3(0.0,1.15,z0+4.4),0.2));
    }
  }
  return res;
}
