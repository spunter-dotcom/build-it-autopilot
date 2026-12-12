// scene.glsl: Roman horreum (raised-floor granary).
// One world. Building along x: walls x in [-10,10], z in [-4,4] (0.8 m thick), eaves at y=6, tiled roof.
// Porch (portico on a loading platform) at the +x end. u_cut removes everything at z > zc so a camera
// on +z sees inside (grain, floor, pillars, vents).

float sdBox(vec3 p, vec3 b){ return sdRoundBox(p,b,0.0); }

vec2 building(vec3 p){
  vec2 res=vec2(1e3,3.0);
  float x=p.x, ay=clamp(p.y/6.0,0.0,1.0);
  float off=u_bulge*0.45*max(1.0-(x*x)/100.0,0.0)*sin(3.14159*ay);   // walls bulging outward
  // ---- walls ----
  float lw=max(max(abs(abs(p.z)-off-3.6)-0.4, abs(x)-10.0), max(p.y-6.0,-p.y));
  float gw=max(max(abs(abs(x)-9.6)-0.4, abs(p.z)-4.0), max(p.y-6.0,-p.y));
  float w=min(lw*0.85,gw);
  // openings in the long walls, between the buttresses: vents under the floor, slit windows high up
  float kx=clamp(floor((x+8.75)/2.5+0.5),0.0,7.0);
  vec3 o=vec3(x-(-8.75+2.5*kx),p.y,abs(p.z)-off-3.6);
  if(u_vent>0.01) w=max(w,-sdBox(o-vec3(0.0,0.5,0.0),vec3(0.3*u_vent,0.2,0.6)));
  if(u_win>0.01) w=max(w,-sdBox(o-vec3(0.0,5.0,0.0),vec3(0.14,0.55*u_win,0.6)));
  // door in the +x gable: wide barn door, then a small door at floor level
  float dw=mix(2.0,0.65,u_door), db=1.0*u_floor, dt=mix(3.8,3.1,u_door);
  w=max(w,-sdBox(vec3(x-9.6,p.y-0.5*(db+dt),p.z),vec3(0.6,0.5*(dt-db),dw)));
  float wm=p.y<6.0*u_stone?2.0:3.0;
  bool inner=(abs(p.z)-off<3.6 && abs(x)<9.6);
  if(inner && p.y<6.0*u_plaster && p.y>0.95) wm=12.0;
  res=opU(res,vec2(w,wm));
  // ---- roof ----
  res=opU(res,pRoof(p-vec3(0.0,6.0,0.0),21.2,4.8,2.3,6.0));
  // ---- grain heap on the ground (barn), rotting from the bottom ----
  if(u_heap>0.01){
    float h=max(sdEllipsoid(p,vec3(8.0,2.3*u_heap,2.8)),-p.y);
    float rotLine=0.9*u_rot+0.15*noise2(p.xz*2.0)*u_rot;
    res=opU(res,vec2(h,p.y<rotLine?15.0:13.0));
  }
  // ---- brick pillars and the raised floor ----
  if(u_pil>0.01){
    float px=clamp(floor((x+8.4)/1.2+0.5),0.0,14.0), pz=clamp(floor((p.z+2.4)/1.2+0.5),0.0,4.0);
    vec3 q=vec3(x-(-8.4+1.2*px),p.y,p.z-(-2.4+1.2*pz));
    float k=clamp(u_pil*1.7-0.7*(-8.4+1.2*px+8.4)/16.8,0.0,1.0);
    float d=sdBox(q-vec3(0.0,0.43,0.0),vec3(0.17,0.43,0.17));
    if(k<0.01) d=1e3;
    res=opU(res,vec2(rise(d,q,k,0.86),5.0));
  }
  if(u_floor>0.01){
    vec3 f=drop(p,u_floor);
    res=opU(res,vec2(sdBox(f-vec3(0.0,0.93,0.0),vec3(9.2,0.07,3.2)),3.0));
  }
  // ---- grain on the raised floor ----
  if(u_grain>0.01){
    float g=max(sdEllipsoid(p-vec3(0.0,1.0,0.0),vec3(8.4,2.2*u_grain,2.9)),1.0-p.y);
    res=opU(res,vec2(g,13.0));
  }
  // ---- air puffs blowing under the floor, along z, through the vents ----
  if(u_air>0.01){
    vec3 a=vec3(x-(-8.75+2.5*kx),p.y-0.5,mod(p.z+u_time*3.0+0.7*kx,2.0)-1.0);
    float d=length(a)-0.13*u_air;
    d=min(d,max(1.0-abs(a.z),0.05));
    d=max(d,abs(p.z)-5.5);
    res=opU(res,vec2(d,12.0));
  }
  // ---- buttresses on both long walls ----
  if(u_butt>0.01){
    float bk=clamp(floor((x+10.0)/2.5+0.5),1.0,7.0);
    vec3 b=vec3(x-(-10.0+2.5*bk),p.y,abs(p.z)-4.45);
    float d=sdBox(b-vec3(0.0,2.3,0.0),vec3(0.35,2.3,0.45));
    d=max(d,dot(b-vec3(0.0,4.6,-0.45),vec3(0.0,0.6,0.8)));      // sloped top
    if(bk>count(u_butt,7.0)) d=1e3;
    res=opU(res,vec2(d,2.0));
  }
  // ---- covered porch: loading platform, four columns, lean-to roof ----
  if(u_porch>0.01){
    vec3 q=drop(p,u_porch);
    res=opU(res,pBlock(q-vec3(11.8,0.5,0.0),vec3(1.8,0.5,4.0),2.0));
    float kz=clamp(floor((q.z+3.0)/2.0+0.5),0.0,3.0);
    res=opU(res,pColumn(q-vec3(13.2,1.0,-3.0+2.0*kz),0.2,3.3,4.0));
    vec3 r=vec3(q.z,q.y-4.3,q.x-11.8);
    res=opU(res,pRoof(r,8.8,2.1,0.7,6.0));
  }
  // section cut for the inside views
  res.x=max(res.x,p.z-mix(30.0,0.2,u_cut));
  return res;
}

vec2 map(vec3 p){
  vec2 res=vec2(p.y,0.0);
  float hb=sdBox(p-vec3(2.2,4.3,0.0),vec3(12.9,4.5,5.8));
  res=opU(res, hb>0.3 ? vec2(hb,0.0) : building(p));
  // a worker with a sack, a second worker, two trees far off
  vec3 s=p-vec3(mix(17.0,14.3,u_carry),0.0,1.5);
  res=opU(res,pPerson(s,1.0,0.3));
  res=opU(res,vec2(sdEllipsoid(s-vec3(0.0,1.5,0.05),vec3(0.35,0.2,0.25)),13.0));
  res=opU(res,pPerson(p-vec3(-12.5,0.0,5.5),u_work,0.6));
  res=opU(res,pTree(p-vec3(-24.0,0.0,-16.0),5.0));
  res=opU(res,pTree(p-vec3(25.0,0.0,-14.0),5.5));
  return res;
}
