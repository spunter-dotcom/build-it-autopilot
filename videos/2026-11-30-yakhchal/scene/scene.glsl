// Yakhchal. One desert world (ground 3 sand).
// Dome and pit at D=(-14,0,2); long ice pool at (2,0,14.5) with the shade wall on its sunny +z side (sun comes from +x+z);
// qanat shafts run east along z=14.5 from x=16; a small town of domed mud houses at x 22..30, z -11..-3.
// Params: u_pool (rim), u_fill (water), u_ice (ice thickness), u_qanat (shafts), u_wall, u_blocks, u_bmelt, u_work,
// u_dig, u_cut (cutaway of the +z half of the pit and dome), u_pack (ice in pit), u_dome, u_heaps, u_drain, u_air.
vec2 map(vec3 p){
  vec3 D=vec3(-14.0,0.0,2.0);
  vec3 q=p-D;
  float front=u_cut>0.5 ? q.z : -1e3;
  // ---- earth with the pit and the cutaway ----
  float cbox=u_cut>0.5 ? sdRoundBox(q-vec3(0.0,-4.0,6.0),vec3(8.0,4.6,6.0),0.0) : 1e3;
  float pit=max(length(q.xz)-5.2,-q.y-5.0*clamp(u_dig,0.0,1.0));
  pit=u_dig>0.01 ? pit : 1e3;
  float earth=max(max(p.y,-cbox),-pit);
  vec2 res=vec2(earth,p.y>-0.05 ? 0.0 : 1.0);
  // ice packed in the pit
  if(u_pack>0.01){
    float f=max(length(q.xz)-5.15,max(-q.y-5.0,q.y+5.0-5.0*clamp(u_pack,0.0,1.0)));
    res=opU(res,vec2(max(f,front+0.02),4.0));
  }
  // meltwater drain from the pit floor
  if(u_drain>0.01){
    float dr=sdCapsule(q,vec3(0.0,-5.1,0.0),vec3(-3.0-6.0*clamp(u_drain,0.0,1.0),-5.6,0.0),0.28);
    res=opU(res,vec2(max(dr,front),8.0));
  }
  // ---- the dome: thick at the base, thin at the top, hole at the top ----
  if(u_dome>0.01){
    float th=mix(1.0,0.25,clamp(q.y/12.0,0.0,1.0));
    float e=sdEllipsoid(q,vec3(6.6,12.0,6.6));
    float sh=abs(e+th)-th;
    sh=max(sh,-q.y);
    sh=max(sh,-(length(q.xz)-0.6));
    sh=rise(sh,q,u_dome,12.5);
    res=opU(res,vec2(max(sh,front),1.0));
  }
  // warm air puffs leaving the top hole
  if(u_air>0.01){
    float a=1e3;
    for(int i=0;i<3;i++){
      float k=fract(u_time*0.35+float(i)/3.0);
      a=min(a,sdSphere(q-vec3(0.3*sin(6.0*k+float(i)),12.0+3.5*k,0.0),0.35+0.4*k));
    }
    res=opU(res,vec2(a,12.0));
  }
  // ---- mortar heaps by the dome: sand, clay, lime, ash, goat hair ----
  float nh=count(u_heaps,5.0);
  if(nh>0.5) res=opU(res,vec2(sdEllipsoid(p-vec3(-5.6,0.0,5.2),vec3(0.6,0.35,0.6)),0.0));
  if(nh>1.5) res=opU(res,vec2(sdEllipsoid(p-vec3(-4.4,0.0,5.6),vec3(0.55,0.32,0.55)),1.0));
  if(nh>2.5) res=opU(res,vec2(sdEllipsoid(p-vec3(-3.2,0.0,5.2),vec3(0.55,0.32,0.55)),12.0));
  if(nh>3.5) res=opU(res,vec2(sdEllipsoid(p-vec3(-4.9,0.0,6.6),vec3(0.5,0.28,0.5)),15.0));
  if(nh>4.5) res=opU(res,vec2(sdEllipsoid(p-vec3(-3.6,0.0,6.6),vec3(0.5,0.25,0.5)),13.0));
  // ---- the ice pool ----
  vec3 o=p-vec3(2.0,0.0,14.5);
  if(u_pool>0.01){
    float rim=max(sdRoundBox(o,vec3(8.3,0.14,1.5),0.03),-sdRoundBox(o,vec3(8.0,1.0,1.2),0.0));
    res=opU(res,vec2(rise(rim,o,u_pool,0.17),1.0));
  }
  if(u_fill>0.01){
    float w=max(sdRoundBox(o,vec3(8.0,1.0,1.2),0.0),max(-o.y-0.1,o.y-0.1*clamp(u_fill,0.0,1.0)));
    // feed channel from the qanat
    w=min(w,max(sdRoundBox(o-vec3(10.0,0.0,0.0),vec3(2.0,1.0,0.25),0.0),max(-o.y-0.1,o.y-0.06)));
    res=opU(res,vec2(w,8.0));
  }
  if(u_ice>0.01){
    float ic=max(sdRoundBox(o,vec3(7.98,1.0,1.18),0.0),max(0.06-o.y,o.y-0.1-0.3*clamp(u_ice,0.0,1.0)));
    res=opU(res,vec2(ic,4.0));
  }
  // ---- shade wall (mud), on the pool's sunny side ----
  if(u_wall>0.01){
    float wl=pWall(p-vec3(2.0,0.0,16.6),vec3(10.0,3.0,0.4),1.0).x;
    res=opU(res,vec2(rise(wl,p,u_wall,6.0),1.0));
  }
  // ---- qanat shafts ----
  float nq=count(u_qanat,5.0);
  for(int i=0;i<5;i++){
    if(float(i)<nq){
      vec3 s=p-vec3(16.0+4.5*float(i),0.0,14.5);
      res=opU(res,vec2(sdTorus(s-vec3(0.0,0.12,0.0),vec2(0.75,0.32)),1.0));
      res=opU(res,vec2(sdCylinder(s-vec3(0.0,0.06,0.0),0.08,0.5),15.0));
    }
  }
  // ---- cut ice blocks ----
  float nb=count(u_blocks,8.0);
  float bs=0.3*(1.0-0.75*clamp(u_bmelt,0.0,1.0));
  float bl=1e3;
  for(int i=0;i<8;i++){
    if(float(i)<nb) bl=min(bl,sdRoundBox(p-vec3(-3.0+0.8*float(i),bs,11.3),vec3(bs),0.04));
  }
  res=opU(res,vec2(bl,4.0));
  if(u_bmelt>0.01) res=opU(res,vec2(max(abs(p.y-0.005)-0.005,length(vec2((p.x+0.2)*0.35,p.z-11.3))-0.3-0.8*u_bmelt),8.0));
  // ---- workers ----
  res=opU(res,pPerson(p-vec3(-4.5,0.0,12.3),u_work,0.3));
  res=opU(res,pPerson(p-vec3(-6.4,0.0,3.6),u_work,0.7));
  // ---- town ----
  res=opU(res,pWall(p-vec3(22.0,0.0,-6.0),vec3(1.8,1.4,1.8),12.0));
  res=opU(res,pDome(p-vec3(22.0,2.8,-6.0),1.5,12.0));
  res=opU(res,pWall(p-vec3(26.5,0.0,-3.0),vec3(2.0,1.3,1.6),12.0));
  res=opU(res,pDome(p-vec3(26.5,2.6,-3.0),1.4,12.0));
  res=opU(res,pWall(p-vec3(30.0,0.0,-7.5),vec3(1.6,1.6,1.6),12.0));
  res=opU(res,pDome(p-vec3(30.0,3.2,-7.5),1.4,12.0));
  res=opU(res,pWall(p-vec3(25.0,0.0,-11.0),vec3(2.2,1.2,1.8),12.0));
  res=opU(res,pTree(p-vec3(19.0,0.0,-1.5),4.0));
  res=opU(res,pTree(p-vec3(33.0,0.0,-2.5),3.6));
  return res;
}
