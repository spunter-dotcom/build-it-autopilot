// scene.glsl: siege tower. One world (site 0). Castle wall along x, front face z=0, top y=9.
// Ditch in front of the wall (z 1.2..4.2). The tower is built at z=14 and rolls to z=2.2 (u_roll).
// Tower: 4x4 m frame on four wheels, floors every 2.3 m up to a top platform at y=10.2, hides on the sides,
// gangplank hinged at the front top edge (u_plank 0 = upright, 1 = down on the wall).
float sdBoxK(vec3 p, vec3 b){ vec3 q=abs(p)-b; return length(max(q,0.0))+min(max(q.x,max(q.y,q.z)),0.0); }

vec2 castleWall(vec3 p){
  vec2 r=vec2(sdBoxK(p-vec3(0.0,4.5,-1.5),vec3(16.0,4.5,1.5)),2.0);
  // merlons on the front edge only, so defenders can stand on the walkway behind
  vec3 m=p-vec3(0.0,9.4,-0.3); m.x-=1.4*clamp(floor(m.x/1.4+0.5),-11.0,11.0);
  r=opU(r,vec2(sdBoxK(m,vec3(0.4,0.45,0.3)),2.0));
  // corner towers
  vec3 t=vec3(abs(p.x)-13.0,p.y,p.z+1.2);
  r=opU(r,vec2(sdCylinder(t-vec3(0.0,6.0,0.0),6.0,2.4),2.0));
  r=opU(r,pRoof(vec3(t.x,t.y-12.0,t.z),5.2,2.6,2.2,6.0));
  return r;
}

vec2 tower(vec3 q){
  float bb=sdBoxK(q-vec3(0.0,6.5,0.0),vec3(3.0,6.8,3.0));
  if(bb>0.6) return vec2(bb,0.0);
  vec2 r=vec2(1e3,3.0);
  float tz=14.0-11.8*u_roll;
  if(u_frame>0.01){
    vec3 w=drop(q,u_frame);
    vec3 wq=vec3(abs(w.z)-1.3,w.y-0.75,abs(w.x)-2.2);
    wq.xy=rot(sign(w.z+1e-4)*(14.0-tz)/0.75)*wq.xy;
    r=opU(r,pWheel(wq,0.75,0.08,0.25,6.0,3.0));
    r=opU(r,pBeam(w-vec3(0.0,1.0,0.0),vec3(2.0,0.15,2.0)));
    // axles
    r=opU(r,vec2(sdCapsule(vec3(w.x,w.y-0.75,abs(w.z)-1.3),vec3(-2.3,0.0,0.0),vec3(2.3,0.0,0.0),0.09),3.0));
  }
  if(u_build>0.01){
    float k=u_build;
    vec3 c=vec3(abs(q.x)-1.85,q.y-5.6,abs(q.z)-1.85);
    float d=sdRoundBox(c,vec3(0.15,4.6,0.15),0.02);
    float fl=clamp(floor((q.y-1.0)/2.3+0.5),1.0,4.0);
    d=min(d,sdRoundBox(vec3(q.x,q.y-(1.0+2.3*fl),q.z),vec3(1.95,0.08,1.95),0.01));
    // diagonal braces on all four faces
    float s=clamp(floor((q.y-1.0)/2.3),0.0,3.0); float y0=1.0+2.3*s;
    vec3 bx=vec3(abs(q.x)-1.9,q.y,q.z), bz=vec3(abs(q.z)-1.9,q.y,q.x);
    d=min(d,sdCapsule(bx,vec3(0.0,y0,-1.8),vec3(0.0,y0+2.3,1.8),0.07));
    d=min(d,sdCapsule(bz,vec3(0.0,y0,-1.8),vec3(0.0,y0+2.3,1.8),0.07));
    // rail around the top platform, open at the front
    float rail=max(sdBoxK(q-vec3(0.0,10.7,0.0),vec3(2.0,0.45,2.0)),-sdBoxK(q-vec3(0.0,10.7,0.0),vec3(1.85,0.6,1.85)));
    rail=max(rail,-(q.z+1.6));
    d=min(d,rail);
    r=opU(r,vec2(rise(d,q,k,11.2),3.0));
    // gangplank, hinged at the front top edge
    if(k>0.99){
      float a=1.5708*clamp(u_plank,0.0,1.0);
      vec3 e=vec3(0.0,cos(a),-sin(a)), n=vec3(0.0,sin(a),cos(a));
      vec3 pz=q-vec3(0.0,10.3,-2.05);
      float u=dot(pz,e), v=dot(pz,n);
      r=opU(r,vec2(sdRoundBox(vec3(pz.x,u-1.35,v),vec3(1.1,1.35,0.06),0.01),3.0));
    }
  }
  if(u_hide>0.01){
    vec3 h=q-vec3(0.0,5.65,0.0);
    float d=max(sdBoxK(h,vec3(2.07,4.65,2.07)),-sdBoxK(h,vec3(1.99,4.9,1.99)));
    // arrow slits on the front face
    d=max(d,-sdBoxK(vec3(abs(q.x)-0.9,q.y-7.0,q.z+2.0),vec3(0.18,0.4,0.3)));
    d=max(d,-sdBoxK(vec3(abs(q.x)-0.9,q.y-4.7,q.z+2.0),vec3(0.18,0.4,0.3)));
    r=opU(r,vec2(rise(d,q-vec3(0.0,1.0,0.0),u_hide,9.3),1.0));
    // timber battens nailing the hides down at each floor
    float fb=clamp(floor((q.y-1.0)/2.3+0.5),0.0,4.0);
    float band=max(sdBoxK(vec3(q.x,q.y-(1.0+2.3*fb),q.z),vec3(2.13,0.09,2.13)),-sdBoxK(q,vec3(2.0,20.0,2.0)));
    r=opU(r,vec2(rise(band,q-vec3(0.0,0.9,0.0),u_hide,9.5),3.0));
  }
  // archers on the top platform
  if(u_arch>0.01){
    vec3 a=drop(q,u_arch);
    r=opU(r,pPerson(vec3(abs(a.x)-1.0,a.y-10.2,a.z-0.6),1.0,0.25));
  }
  // soldiers charge across the gangplank onto the wall walkway
  if(u_charge>0.01){
    for(int i=0;i<3;i++){
      float fi=float(i);
      float z=0.4+0.9*fi-5.6*u_charge;
      float y= z< -4.4 ? 9.0 : 10.25;
      r=opU(r,pPerson(q-vec3(-0.5+0.5*fi,y,z),0.0,0.55+0.1*fi));
    }
  }
  // crew pushing from behind
  if(u_push>0.01){
    vec3 pp=q-vec3(0.0,0.0,2.7); pp.x-=1.2*clamp(floor(pp.x/1.2+0.5),-1.0,1.0);
    r=opU(r,pPerson(pp,1.0,0.75));
  }
  return r;
}

vec2 map(vec3 p){
  // ground with the ditch in front of the wall
  float g=max(p.y,-sdBoxK(p-vec3(0.0,0.0,2.7),vec3(40.0,2.0,1.5)));
  vec2 res=vec2(g,0.0);
  if(u_fill>0.01) res=opU(res,vec2(max(p.y-(-2.0+1.98*clamp(u_fill,0.0,1.0)),sdBoxK(p-vec3(0.0,-1.0,2.7),vec3(40.0,1.05,1.52))),1.0));
  res=opU(res,castleWall(p));
  res=opU(res,pForest(p-vec3(-34.0,0.0,20.0),4.0,8.0,-12.0,12.0));   // woods off to the left of the camp
  // defenders on the walkway
  vec3 dq=p-vec3(0.0,9.0,-1.8); dq.x-=2.6*clamp(floor(dq.x/2.6+0.5),-2.0,1.0);
  res=opU(res,pPerson(dq,u_def,0.15));
  // ladder that falls short, with a climber
  if(u_lad>0.01){
    vec3 l=vec3(abs(p.x+8.0)-0.3,p.y,p.z);
    res=opU(res,vec2(sdCapsule(l,vec3(0.0,0.0,0.9),vec3(0.0,5.5,0.12),0.05),3.0));
    float k=clamp(floor(p.y/0.6+0.5),1.0,9.0); float y=0.6*k; float zc=0.9-0.78*y/5.5;
    res=opU(res,vec2(sdCapsule(p,vec3(-8.3,y,zc),vec3(-7.7,y,zc),0.03),3.0));
    res=opU(res,pPerson(p-vec3(-8.0,2.6,0.75),1.0,0.35));
  }
  float tz=14.0-11.8*u_roll;
  res=opU(res,tower(p-vec3(0.0,0.0,tz)));
  // timber pile and woodcutters at the build site
  if(u_fell>0.01){
    vec3 lp=drop(p,u_fell)-vec3(-6.0,0.0,13.0);
    float ly=clamp(floor(lp.y/0.45),0.0,2.0);
    float lz=clamp(floor(lp.z/0.5+0.5),-2.0+ly*0.5,2.0-ly*0.5);
    res=opU(res,pLog(vec3(lp.x,lp.y-0.22-0.42*ly,lp.z-0.5*lz),vec3(-2.2,0.0,0.0),vec3(2.2,0.0,0.0),0.22));
  }
  if(u_work>0.5){
    res=opU(res,pPerson(p-vec3(-3.4,0.0,15.6),1.0,0.6));
    res=opU(res,pPerson(p-vec3(-8.8,0.0,14.2),1.0,0.8));
  }
  // soldiers walk up and climb inside
  if(u_enter>0.01 && u_enter<0.98){
    vec3 sp=p-vec3(0.0,0.0,mix(tz+10.0,tz+1.2,u_enter)); sp.x-=0.9*clamp(floor(sp.x/0.9+0.5),-1.0,2.0);
    res=opU(res,pPerson(sp,0.0,0.15));
  }
  // covered shed (the "sow") with workers filling the ditch
  if(u_shed>0.01){
    vec3 s=drop(p,u_shed)-vec3(5.5,1.3,6.2);
    res=opU(res,pRoof(vec3(s.z,s.y,s.x),4.2,1.3,0.9,1.0));
    res=opU(res,pBeam(vec3(abs(s.x)-1.1,s.y+0.65,abs(s.z)-1.9),vec3(0.08,0.65,0.08)));
    res=opU(res,pPerson(p-vec3(5.0,0.0,4.8),1.0,0.45));
    res=opU(res,pPerson(p-vec3(6.0,0.0,5.9),1.0,0.65));
    res=opU(res,vec2(sdEllipsoid(p-vec3(5.5,0.0,8.6),vec3(1.0,0.6,0.8)),1.0));
  }
  // fire arrows from the wall into the tower
  if(u_shoot>0.01){
    for(int i=0;i<4;i++){
      float fi=float(i);
      float s=fract(u_shoot+0.25*fi);
      vec3 A=vec3(-3.9+2.6*fi,10.2,-1.4);
      vec3 B=vec3(-1.2+0.8*fi,3.2+1.8*fi,tz-2.1);
      vec3 dir=normalize(B-A);
      vec3 c=mix(A,B,s)+vec3(0.0,2.0*s*(1.0-s),0.0);
      res=opU(res,vec2(sdCapsule(p,c-0.4*dir,c+0.3*dir,0.03),3.0));
      res=opU(res,vec2(length(p-(c+0.35*dir))-0.07,14.0));
    }
  }
  return res;
}
