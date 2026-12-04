// scene.glsl: mangonel (traction trebuchet). One world (site 0).
// Fortress wall along x at z=-28 (front face), 9 m tall. Army camp around the origin.
// Mangonel at the origin: pivot axle along x at (0,4,0); the arm swings in the yz plane and throws toward -z.
// Arm angle phi: direction of the long end = (0, sin phi, cos phi). Rest: long end down and back (+z).
// Pullers stand in front (z -4 .. -20) in 6 columns, pulling ropes tied to the short end.
float sdBoxK(vec3 p, vec3 b){ vec3 q=abs(p)-b; return length(max(q,0.0))+min(max(q.x,max(q.y,q.z)),0.0); }

vec2 castleWall(vec3 p){
  float bb=sdBoxK(p-vec3(0.0,7.0,-1.5),vec3(17.0,8.0,4.0));
  if(bb>1.0) return vec2(bb,2.0);
  vec2 r=vec2(sdBoxK(p-vec3(0.0,4.5,-1.5),vec3(16.0,4.5,1.5)),2.0);
  vec3 m=p-vec3(0.0,9.4,-0.3); m.x-=1.4*clamp(floor(m.x/1.4+0.5),-11.0,11.0);
  r=opU(r,vec2(sdBoxK(m,vec3(0.4,0.45,0.3)),2.0));
  vec3 t=vec3(abs(p.x)-13.0,p.y,p.z+1.2);
  r=opU(r,vec2(sdCylinder(t-vec3(0.0,6.0,0.0),6.0,2.4),2.0));
  r=opU(r,pRoof(vec3(t.x,t.y-12.0,t.z),5.2,2.6,2.2,6.0));
  // gate
  r=opU(r,vec2(sdBoxK(p-vec3(0.0,1.6,0.05),vec3(1.3,1.6,0.1)),15.0));
  return r;
}

float armPhi(){
  float rest=mix(0.0,-0.6,clamp(u_off,0.0,1.0));
  return mix(rest,2.2,clamp(u_swing,0.0,1.0))+0.28*sin(u_time*3.2)*u_bob;
}

vec3 armDir(){ float a=armPhi(); return vec3(0.0,sin(a),cos(a)); }
float longLen(){ return mix(4.0,6.0,clamp(u_off,0.0,1.0)); }

vec3 slingEnd(){
  vec3 d=armDir(); vec3 tip=vec3(0.0,4.0,0.0)+longLen()*d;
  vec3 sd=normalize(mix(vec3(0.0,-0.12,1.0),d,clamp(u_swing*1.3,0.0,1.0)));
  return tip+1.5*sd;
}

vec2 machine(vec3 p){
  float bb=sdBoxK(p-vec3(0.0,4.5,-7.0),vec3(3.0,7.0,14.0));
  if(bb>0.8) return vec2(bb,3.0);
  vec2 r=vec2(1e3,3.0);
  if(u_frame>0.01){
    // two A-frames at x=+-0.9 and the axle, rising
    vec3 q=vec3(abs(p.x)-0.9,p.y,p.z);
    float d=sdCapsule(vec3(q.x,q.y,abs(q.z)),vec3(0.0,0.1,1.9),vec3(0.0,4.0,0.0),0.14);
    d=min(d,sdRoundBox(q-vec3(0.0,0.12,0.0),vec3(0.14,0.12,2.1),0.02));
    d=min(d,sdRoundBox(q-vec3(0.0,1.6,0.0),vec3(0.1,0.08,1.2),0.02));
    d=min(d,sdCapsule(p,vec3(-1.15,4.0,0.0),vec3(1.15,4.0,0.0),0.12));
    r=opU(r,vec2(rise(d,p,u_frame,4.2),3.0));
  }
  if(u_beam>0.01){
    vec3 q=drop(p,u_beam);
    vec3 d=armDir(); vec3 pv=vec3(0.0,4.0,0.0);
    float L=longLen(), S=8.0-L;
    vec3 tip=pv+L*d, sh=pv-S*d;
    float arm=sdCapsule(q,sh,tip,0.13);
    // release hook at the long tip
    vec3 hk=tip+0.25*vec3(0.0,-d.z,d.y);
    arm=min(arm,sdCapsule(q,tip,hk,0.04));
    r=opU(r,vec2(arm,3.0));
    // stone sitting on the bare tip (the "tumbles off" beat)
    if(u_tumble>0.01){
      float k=clamp((u_tumble-0.02)/0.98,0.0,1.0);
      vec3 sp=mix(tip+vec3(0.0,0.3,0.0),vec3(0.0,0.3,5.5),k)+vec3(0.0,1.2*sin(3.1416*k),0.0);
      r=opU(r,pRock(q-sp,0.3));
    }
    // leather sling: two cords and a pouch
    if(u_sling>0.01){
      vec3 se=slingEnd();
      vec3 a=drop(q,u_sling);
      r=opU(r,vec2(sdCapsule(a,tip,se,0.03),13.0));
      r=opU(r,vec2(sdEllipsoid(a-se,vec3(0.28,0.12,0.28)),9.0));
      if(u_fly<0.01) r=opU(r,pRock(a-se-vec3(0.0,0.12,0.0),0.22));
    }
    // single tug rope
    if(u_solo>0.01){
      r=opU(r,pRope(q,sh,vec3(0.0,1.05,-3.2)));
    }
    // six ropes fanning down to the pull crew
    if(u_ropes>0.01){
      float n=count(u_ropes,6.0);
      float rows=max(1.0,floor((u_crew+5.0)/6.0));
      for(int i=0;i<6;i++){
        float fi=float(i);
        if(fi<n){
          float x=fi-2.5;
          r=opU(r,pRope(q,sh,vec3(x,1.0,-3.5-max(rows-1.0,0.0)*1.0)));
        }
      }
    }
  }
  return r;
}

vec2 map(vec3 p){
  vec2 res=vec2(p.y,0.0);
  res=opU(res,castleWall(p-vec3(0.0,0.0,-28.0)));
  res=opU(res,pForest(p-vec3(30.0,0.0,0.0),4.0,7.0,-24.0,10.0));
  // tents and the camp
  vec3 tq=vec3(abs(p.x)-7.5,p.y,p.z+3.0);
  res=opU(res,pRoof(tq,2.6,1.6,2.0,9.0));
  vec3 tq2=vec3(abs(p.x)-11.5,p.y,p.z+8.0); tq2.xz=rot(1.5708)*tq2.xz;
  res=opU(res,pRoof(tq2,2.6,1.6,2.0,9.0));
  res=opU(res,pPerson(p-vec3(7.5,0.0,-0.8),0.0,0.15));
  res=opU(res,pPerson(p-vec3(-7.0,0.0,-0.6),0.0,0.55));
  res=opU(res,pPerson(p-vec3(-10.0,0.0,-5.5),0.0,0.75));
  // the soldier who throws a rock by hand
  res=opU(res,pPerson(p-vec3(5.0,0.0,-5.0),step(0.01,u_toss)*(1.0-step(0.99,u_toss)),0.35));
  if(u_toss>0.01){
    float k=u_toss;
    vec3 sp=mix(vec3(5.2,1.4,-5.2),vec3(5.0,0.2,-9.5),k)+vec3(0.0,1.3*sin(3.1416*k),0.0);
    res=opU(res,pRock(p-sp,0.16));
  }
  if(u_solo>0.01) res=opU(res,pPerson(p-vec3(0.0,0.0,-3.4),u_pull,0.45));
  res=opU(res,machine(p));
  // the stone in flight
  if(u_fly>0.01){
    float f=u_fly;
    vec3 sp=mix(vec3(0.0,10.0,-3.0),vec3(0.0,0.4,-52.0),f)+vec3(0.0,20.0*4.0*f*(1.0-f),0.0);
    res=opU(res,pRock(p-sp,0.35));
  }
  // pull crew: 6 columns (x = -2.5..2.5), rows from z=-3.5 backwards, revealed one by one (u_crew = number shown)
  {
    vec3 c0=p-vec3(0.5,0.0,0.5);
    vec2 c; vec3 q=cellXZ(c0,1.0,c);
    float col=c.x+3.0, row=-c.y-4.0;
    bool inside=col>=0.0 && col<=5.0 && row>=0.0 && row<=16.0;
    if(p.y<1.8 && col>=-1.0 && col<=6.0 && row>=-1.0 && row<=17.0) res.x=min(res.x,cellBound(q,1.0));
    float idx=row*6.0+col;
    if(inside && idx<u_crew-0.5){
      res=opU(res,pPerson(q-vec3(0.0,0.0,0.0),u_pull,0.2+0.07*mod(idx,9.0)));
    }
  }
  return res;
}
