// scene.glsl: covered battering ram ("tortoise"). One world (site 0), dirt ground.
// City wall along x, front face at z=-20, 9 m tall, wooden gate at x=0 (front face z=-19.85).
// Army side is +z. Shed (ram house) centred at (0,0,u_sz), roof ridge along z, ram along z hitting -z.
float sdBoxK(vec3 p, vec3 b){ vec3 q=abs(p)-b; return length(max(q,0.0))+min(max(q.x,max(q.y,q.z)),0.0); }

vec2 cityWall(vec3 p){
  // p relative to (0,0,-20); front face at local z=0, wall runs back to z=-3
  float bb=sdBoxK(p-vec3(0.0,6.0,-1.5),vec3(22.0,7.0,4.5));
  if(bb>1.0) return vec2(bb,2.0);
  float body=sdBoxK(p-vec3(0.0,4.5,-1.5),vec3(21.0,4.5,1.5));
  // gate opening
  body=max(body,-sdBoxK(p-vec3(0.0,1.7,0.0),vec3(1.5,1.7,0.6)));
  vec2 r=vec2(body,2.0);
  vec3 m=p-vec3(0.0,9.4,-0.3); m.x-=1.4*clamp(floor(m.x/1.4+0.5),-14.0,14.0);
  r=opU(r,vec2(sdBoxK(m,vec3(0.4,0.45,0.3)),2.0));
  // gate towers either side
  vec3 t=vec3(abs(p.x)-4.0,p.y,p.z+0.6);
  r=opU(r,vec2(sdBoxK(t-vec3(0.0,5.8,0.0),vec3(1.6,5.8,1.6)),2.0));
  r=opU(r,pRoof(vec3(t.x,t.y-11.6,t.z),3.6,1.9,1.6,6.0));
  // dark gate passage behind the doors
  r=opU(r,vec2(sdBoxK(p-vec3(0.0,1.7,-0.7),vec3(1.5,1.7,0.1)),15.0));
  // wooden gate doors (fall inward when u_break -> 1)
  vec3 g=p-vec3(0.0,0.0,-0.25);
  float a=1.45*clamp(u_break,0.0,1.0);
  g.yz=rot(-a)*g.yz;
  r=opU(r,vec2(sdBoxK(g-vec3(0.0,1.7,0.0),vec3(1.48,1.7,0.12)),3.0));
  r=opU(r,vec2(sdBoxK(vec3(g.x,abs(g.y-1.7)-0.9,g.z-0.13),vec3(1.48,0.08,0.03)),7.0));
  return r;
}

vec2 defenders(vec3 p){
  // on the wall walk (y=9) behind the merlons, at z=-21
  vec3 q=p-vec3(0.0,9.0,-21.2);
  float bb=sdBoxK(q-vec3(0.0,0.8,0.0),vec3(3.0,1.0,0.8));
  if(bb>0.5) return vec2(bb,0.0);
  float k=clamp(floor((q.x+2.1)/1.4+0.5),0.0,3.0);
  float pose=mod(k,2.0)>0.5 ? u_def : 1.0;
  vec2 r=pPerson(q-vec3(-2.1+1.4*k,0.0,0.0),pose,0.15+0.2*k);
  return r;
}

// arrows and rocks raining from the wall onto the area in front of the gate
vec2 missiles(vec3 p, float k, float fire){
  vec2 r=vec2(1e3,0.0);
  float bb=sdBoxK(p-vec3(0.0,5.5,-17.0),vec3(4.0,5.0,5.0));
  if(bb>0.5) return vec2(bb,0.0);
  for(int i=0;i<5;i++){
    float fi=float(i);
    float t=fract(u_time*0.9+fi*0.23);
    vec3 a=vec3(-2.0+fi*1.0,9.6,-20.8);
    vec3 b=vec3(-1.6+fi*0.8,0.2+fire*2.3,-15.5-0.7*mod(fi,3.0));
    vec3 c=mix(a,b,t)+vec3(0.0,1.2*sin(3.1416*t),0.0);
    vec3 dir=normalize(b-a+vec3(0.0,1.2*3.1416*cos(3.1416*t),0.0));
    if(fire<0.5 && mod(fi,2.0)>0.5) r=opU(r,vec2(sdSphere(p-c,0.18),2.0));
    else {
      r=opU(r,vec2(sdCapsule(p,c-0.55*dir,c+0.2*dir,0.025),3.0));
      if(fire>0.5) r=opU(r,vec2(sdSphere(p-c-0.2*dir,0.11),14.0));
    }
  }
  return r;
}

vec2 shed(vec3 p){
  // p relative to the shed centre on the ground
  float bb=sdBoxK(p-vec3(0.0,1.9,-0.6),vec3(2.4,2.2,4.4));
  if(bb>0.6) return vec2(bb,3.0);
  vec2 r=vec2(1e3,3.0);
  float wl=u_wheels>0.01 ? 0.35*clamp(u_wheels,0.0,1.0) : 0.0;   // body lifts onto the wheels
  vec3 s=p-vec3(0.0,wl,0.0);
  // four corner posts and side rails, rising
  if(u_posts>0.01){
    vec3 q=vec3(abs(s.x)-1.3,s.y,abs(s.z)-2.6);
    float d=sdRoundBox(q-vec3(0.0,1.2,0.0),vec3(0.12,1.2,0.12),0.02);
    d=min(d,sdRoundBox(vec3(abs(s.x)-1.3,s.y-0.25,s.z),vec3(0.12,0.12,2.75),0.02));
    d=min(d,sdRoundBox(vec3(abs(s.x)-1.3,s.y-2.32,s.z),vec3(0.13,0.1,2.75),0.02));
    r=opU(r,vec2(rise(d,s,u_posts,2.45),3.0));
  }
  // sloping roof of thick planks (ridge along z), dropped on; hides cover it later
  float rb=sdBoxK(s-vec3(0.0,3.2,0.0),vec3(2.1,0.95,3.3));
  if(u_roof>0.999 && (u_hides<0.01 || u_hides>0.999) && rb>0.3) r.x=min(r.x,rb);
  else if(u_roof>0.01){
    vec3 q=drop(s-vec3(0.0,2.42,0.0),u_roof);
    vec3 qr=vec3(q.z,q.y,q.x);
    vec2 rf=u_hides>0.999 ? vec2(1e3,3.0) : pRoof(qr,6.0,1.75,1.3,3.0);
    // plank seams
        float hide=clamp(u_hides,0.0,1.0);
    if(hide>0.01){
      vec3 h=drop(q,hide);
      vec2 hr=pRoof(vec3(h.z,h.y+0.04,h.x),6.25,1.9,1.4,9.6);
      rf=opU(rf,hr);
    }
    r=opU(r,rf);
    // flames on the bare roof
    if(u_flame>0.01){
      vec3 f=vec3(q.x,q.y,q.z);
      float fl=1e3;
      fl=min(fl,sdEllipsoid(f-vec3(0.55,0.95,-1.2),vec3(0.2,0.45*u_flame,0.2)));
      fl=min(fl,sdEllipsoid(f-vec3(-0.7,0.8,0.9),vec3(0.18,0.4*u_flame,0.18)));
      fl=min(fl,sdEllipsoid(f-vec3(0.3,1.1,1.8),vec3(0.16,0.35*u_flame,0.16)));
      r=opU(r,vec2(fl,14.0));
    }
  }
  // wheels: axle along x
  float wb=sdBoxK(vec3(abs(p.x)-1.55,p.y-0.55,p.z),vec3(0.2,0.6,2.65));
  if(u_wheels>0.999 && wb>0.3) r.x=min(r.x,wb);
  else if(u_wheels>0.01){
    vec3 w=drop(p,u_wheels);
    vec3 q=vec3(abs(w.x)-1.55,w.y-0.55,abs(w.z)-2.0);
    float spin=-(u_sz+16.5)/0.55;
    vec3 wq=vec3(q.z,q.y,q.x); wq.xy=rot(spin)*wq.xy;
    r=opU(r,pWheel(wq,0.5,0.06,0.18,6.0,3.0));
  }
  // the ram: trunk hanging on chains, swinging along z (own bound)
  float ramb=sdBoxK(p-vec3(0.0,1.45,-0.5),vec3(0.75,1.45,4.2));
  if(ramb>0.3 && (u_iron<0.01 || u_iron>0.999)) r.x=min(r.x,ramb);
  else {
    float hang=clamp(u_hang,0.0,1.0);
    float dz=u_sw+u_auto*0.55*sin(u_time*7.0);
    float y=mix(0.32,1.35,hang)+0.12*dz*dz*hang;
    vec3 a=vec3(0.0,y+wl,2.4+dz*hang), b=vec3(0.0,y+wl,-3.05+dz*hang);
    if(u_tlog>0.01){
      r=opU(r,vec2(sdCapsule(p,a,b,0.24),3.0));
      if(hang>0.01){
        for(int i=0;i<2;i++){
          float z=i==0?1.4:-1.4;
          vec3 top=vec3(0.0,2.42+wl,z), bot=vec3(0.0,y+wl+0.2,z+dz*hang);
          r=opU(r,vec2(sdCapsule(p,mix(bot,top,1.0-hang),bot,0.035),7.0));
        }
      }
      // iron cap shaped like a ram's head, dropped onto the tip
      if(u_iron>0.01){
        vec3 h=drop(p-b,u_iron);
        float hd=sdEllipsoid(h-vec3(0.0,0.0,-0.12),vec3(0.3,0.3,0.42));
        vec3 hq=vec3(abs(h.x)-0.24,h.y-0.16,h.z-0.05);
        float horn=sdTorus(vec3(hq.y,hq.x,hq.z),vec2(0.14,0.05));
        r=opU(r,vec2(min(hd,horn),7.0));
      }
      // splinters flying off the bare tip
      if(u_chips>0.01 && u_chips<0.99){
        for(int i=0;i<4;i++){
          float fi=float(i);
          vec3 c=b+vec3((fi-1.5)*0.5,0.1+0.8*sin(3.1416*u_chips)+0.2*fi*u_chips,0.6*u_chips+0.2)*vec3(u_chips,1.0,1.0);
          vec3 cq=p-c; cq.xy=rot(fi+u_chips*6.0)*cq.xy;
          r=opU(r,pPlank(cq,vec3(0.03,0.12,0.03)));
        }
      }
    }
  }
  // the crew inside, three pairs
  if(u_crew>0.01){
    vec3 c=p-vec3(0.0,wl,0.0);
    float cb=sdBoxK(c-vec3(0.0,0.8,-0.2),vec3(1.0,0.9,2.2));
    if(cb<0.4){
      vec3 q=vec3(abs(c.x)-0.55,c.y,c.z);
      float zz=clamp(floor((q.z+1.4)/1.4+0.5),0.0,2.0);
      q.z-=zz*1.4-1.4;
      r=opU(r,pPerson(q,u_pull,0.2+0.25*zz));
    } else r.x=min(r.x,cb);
  }
  return r;
}

vec2 map(vec3 p){
  vec2 res=vec2(p.y,0.0);
  res=opU(res,cityWall(p-vec3(0.0,0.0,-20.0)));
  res=opU(res,defenders(p));
  res=opU(res,pForest(p-vec3(26.0,0.0,0.0),4.0,7.0,-14.0,14.0));
  // camp tents behind the army
  vec3 tq=vec3(abs(p.x)-7.0,p.y,p.z-6.0);
  res=opU(res,pRoof(tq,2.6,1.6,2.0,9.0));
  // the standing tree, felled and stripped (x=10, z=-6, falls toward +x)
  if(u_tree>0.01){
    vec3 q=p-vec3(10.0,0.0,-6.0);
    q.xy=rot(1.5*clamp(u_fell,0.0,1.0))*q.xy;
    float tr=sdCapsule(q,vec3(0.0,0.0,0.0),vec3(0.0,7.0,0.0),0.28);
    res=opU(res,vec2(tr,3.0));
    float k=1.0-clamp(u_strip,0.0,1.0);
    if(k>0.01){
      float can=smin(sdSphere(q-vec3(0.0,6.8,0.0),2.0*k),sdSphere(q-vec3(0.0,8.2,0.0),1.4*k),0.4);
      res=opU(res,vec2(can,11.0));
    }
    if(u_strip<0.99) res=opU(res,pPerson(p-vec3(9.0,0.0,-4.6),u_axe,0.3));
  }
  // carrying the trunk by hand and slamming the gate (u_cz = front tip z)
  if(u_carry>0.01){
    vec3 q=p-vec3(0.0,0.0,u_cz);
    float bb=sdBoxK(q-vec3(0.0,0.9,3.0),vec3(1.4,1.2,3.6));
    if(bb<0.5){
      res=opU(res,vec2(sdCapsule(q,vec3(0.0,1.15,0.0),vec3(0.0,1.15,5.6),0.24),3.0));
      vec3 c=vec3(abs(q.x)-0.5,q.y,q.z);
      float zz=clamp(floor((c.z-1.2)/1.5+0.5),0.0,2.0);
      c.z-=1.2+zz*1.5;
      res=opU(res,pPerson(c,u_shield,0.15+0.3*zz));
    } else res.x=min(res.x,bb);
  }
  if(u_rain>0.01) res=opU(res,missiles(p,u_rain,step(0.5,u_fire)));
  // defenders lower a mattress and a hook over the gate
  if(u_def>0.01){
    float k=clamp(u_def,0.0,1.0);
    float y=9.3-5.0*k;
    res=opU(res,pRope(p,vec3(-1.2,9.4,-19.6),vec3(-1.2,y+0.9,-19.6)));
    res=opU(res,vec2(sdRoundBox(p-vec3(-1.2,y,-19.6),vec3(0.9,0.9,0.12),0.1),9.3));
    float yh=9.4-6.0*k;
    res=opU(res,pRope(p,vec3(2.0,9.4,-19.4),vec3(2.0,yh,-19.4)));
    vec3 hq=p-vec3(2.0,yh-0.15,-19.4);
    res=opU(res,vec2(max(sdTorus(vec3(hq.x,hq.z,hq.y),vec2(0.2,0.04)),hq.y),7.0));
  }
  res=opU(res,shed(p-vec3(0.0,0.0,u_sz)));
  return res;
}
