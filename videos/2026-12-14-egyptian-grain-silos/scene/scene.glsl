// scene.glsl: Egyptian mud-brick grain silos. One world.
// Hero silo at the origin (radius 2.6, wall to y=3.2, dome to y=5.8), steps on its -x side, door on +x.
// Six more silos and a low enclosure wall ring a courtyard centred at (0,0,-10).
// Wheat field at x 12..24, z 2..12. Brick yard at x -16..-12, z 3..8. Village and river far back.

const float SR=2.6, SH=3.2, SI=2.25;

float silOuter(vec3 p, float r){
  return min(sdCylinder(p-vec3(0.0,0.5*SH,0.0),0.5*SH,r), length(p-vec3(0.0,SH,0.0))-r);
}

vec2 hero(vec3 p){
  vec2 res=vec2(1e3,1.0);
  float cut=mix(40.0,0.0,u_cut);
  if(u_wall>0.01){
    float inner=min(sdCylinder(p-vec3(0.0,0.5*SH+0.05,0.0),0.5*SH,SI), length(p-vec3(0.0,SH,0.0))-SI);
    float s=max(silOuter(p,SR),-inner);
    s=max(s,p.y-(SH*u_wall+SR*u_dome+0.01));
    if(u_hole>0.01) s=max(s,-max(length(p.xz)-0.5*u_hole,SH+0.8-p.y));
    if(u_door>0.01) s=max(s,-sdRoundBox(p-vec3(SR,0.5,0.0),vec3(0.7,0.5,0.38*u_door),0.02));
    s=max(s,p.z-cut);
    res=opU(res,vec2(s,1.0));
    // grain inside (seen through the section cut or the hole)
    if(u_fill>0.01){
      float g=min(sdCylinder(p-vec3(0.0,0.5*SH,0.0),0.5*SH,SI-0.02), length(p-vec3(0.0,SH,0.0))-SI+0.02);
      g=max(g,p.y-(0.1+5.2*u_fill));
      g=max(g,p.z-cut);
      res=opU(res,vec2(g,13.0));
    }
  }
  return res;
}

vec2 map(vec3 p){
  vec2 res=vec2(p.y,0.0);
  // ---- hero silo (bounded) ----
  float hb=sdCylinder(p-vec3(0.0,3.2,0.0),3.3,3.4);
  res=opU(res, hb>0.4 ? vec2(hb,0.0) : hero(p));
  // ---- steps up the -x side ----
  if(u_steps>0.01){
    vec3 q=p-vec3(-2.75-12.0*0.45,0.0,0.0);
    float d=pStairs(vec3(q.z,q.y,q.x),12.0,0.38,0.45,1.2,1.0).x;
    res=opU(res,vec2(rise(d,q,u_steps,4.6),1.0));
  }
  // ---- worker carrying a sack up the steps, then across the dome to the hole ----
  {
    float u=clamp(u_carry,0.0,1.0);
    float x=mix(-10.0,-0.8,u), y=0.0;
    if(x>-8.15) y=0.38*clamp(floor((x+8.15)/0.45)+1.0,0.0,12.0);
    if(x>-2.6) y=SH+sqrt(max(SR*SR-x*x,0.0));
    vec3 w=p-vec3(x,y,0.0);
    if(length(w-vec3(0.0,0.8,0.0))<2.5){
      res=opU(res,pPerson(w,1.0,0.25));
      res=opU(res,vec2(sdEllipsoid(w-vec3(0.25,1.5,0.0),vec3(0.38,0.22,0.26)),13.0));
    } else res=opU(res,vec2(length(w-vec3(0.0,0.8,0.0))-2.0,0.0));
    if(u_pour>0.01) res=opU(res,vec2(sdCapsule(p,vec3(-0.45,6.9,0.0),vec3(0.0,mix(6.9,4.6,u_pour),0.0),0.07),13.0));
  }
  // ---- grain heap on the ground (before the silo), rotting from the bottom, mice ----
  if(u_heap>0.01){
    float h=max(sdEllipsoid(p,vec3(2.8,1.5*u_heap,2.4)),-p.y);
    float rl=0.7*u_rot+0.15*noise2(p.xz*2.0)*u_rot;
    res=opU(res,vec2(h,p.y<rl?15.0:13.0));
  }
  if(u_mice>0.01){
    for(int i=0;i<3;i++){
      float a=u_time*1.3+2.09*float(i);
      vec2 mp=vec2(1.7*cos(a),1.4*sin(a));
      float r2=dot(mp/vec2(2.8,2.4),mp/vec2(2.8,2.4));
      vec3 m=p-vec3(mp.x,1.5*u_heap*sqrt(max(1.0-r2,0.0))-0.06,mp.y);
      float d=min(sdEllipsoid(m-vec3(0.0,0.16,0.0),vec3(0.28,0.16,0.28)),sdCapsule(m,vec3(0.0,0.06,0.0),vec3(0.5*sin(a),0.03,-0.5*cos(a)),0.03));
      res=opU(res,vec2(d,7.0));
    }
  }
  // ---- door spill and the scribe ----
  if(u_spill>0.01) res=opU(res,vec2(max(sdEllipsoid(p-vec3(SR+0.3,0.0,0.0),vec3(1.1,0.55,0.9)*u_spill),-p.y),13.0));
  if(u_scribe>0.01){
    vec3 s=drop(p-vec3(4.0,-0.45,1.9),u_scribe);
    res=opU(res,pPerson(s,0.35,0.55));
    res=opU(res,pPlank(s-vec3(0.0,1.05,0.28),vec3(0.24,0.17,0.02)));
    res=opU(res,pBlock(s-vec3(0.0,0.42,0.0),vec3(0.5,0.04,0.45),13.0));
  }
  if(u_sacks>0.01){
    float n=count(u_sacks,3.0);
    for(int i=0;i<3;i++){
      if(float(i)>=n) break;
      res=opU(res,vec2(sdEllipsoid(p-vec3(4.4+0.7*float(i),0.28,-1.6),vec3(0.32,0.3,0.24)),13.0));
    }
  }
  res=opU(res,pPerson(p-vec3(-3.9,0.0,3.2),u_work,0.4));
  // ---- the other six silos and the courtyard wall ----
  if(u_more>0.01){
    vec3 c=p-vec3(0.0,0.0,-10.0);
    float rb=abs(length(c.xz)-10.0)-3.0;
    if(rb>0.5 || p.y>6.5) res=opU(res,vec2(max(rb,p.y-6.0),0.0));
    else {
      float n=count(u_more,6.0);
      for(int k=1;k<7;k++){
        if(float(k)>n) break;
        float a=6.2832*float(k)/7.0;
        vec3 q=c-10.0*vec3(sin(a),0.0,cos(a));
        float d=silOuter(q,SR);
        res=opU(res,vec2(d,1.0));
      }
    }
    float w=max(abs(length(c.xz)-14.5)-0.3,p.y-1.8*clamp(u_more*1.5,0.0,1.0));
    w=max(w,-max(3.5-abs(p.x),-p.z));
    res=opU(res,vec2(w,1.0));
  }
  // ---- wheat field ----
  {
    vec3 f=p-vec3(18.0,0.0,7.0);
    float fb=sdRoundBox(f-vec3(0.0,0.6,0.0),vec3(6.0,0.6,5.0),0.0);
    if(fb>0.5) res=opU(res,vec2(fb,0.0));
    else {
      float h=mix(1.0,0.12,u_harv)+0.08*noise2(f.xz*6.0)-mix(0.18,0.03,u_harv)*(0.5+0.5*sin(f.z*9.0));
      res=opU(res,vec2(max(sdRoundBox(f,vec3(6.0,2.0,5.0),0.1),p.y-h)*0.8,13.0));
    }
    res=opU(res,pPerson(p-vec3(12.4,0.0,4.0),1.0,0.15));
    if(u_harv>0.5) res=opU(res,vec2(sdEllipsoid(p-vec3(12.0,0.5,6.0),vec3(0.3,0.5,0.3)),13.0));
  }
  // ---- brick yard: mud pit and drying bricks ----
  {
    vec3 y=p-vec3(-14.0,0.0,5.5);
    float yb=sdRoundBox(y-vec3(0.0,0.5,0.0),vec3(3.5,0.8,3.0),0.0);
    if(yb>0.5) res=opU(res,vec2(yb,0.0));
    else {
      res=opU(res,vec2(sdEllipsoid(y-vec3(-2.2,0.0,-1.5),vec3(1.0,0.15,0.8)),3.0));
      vec3 b=y-vec3(-1.2,0.0,0.0);
      float ix=clamp(floor(b.x/0.7+0.5),0.0,5.0), iz=clamp(floor(b.z/0.55+0.5),0.0,3.0);
      vec3 q=b-vec3(0.7*ix,0.0,0.55*iz);
      float on=step(ix+6.0*iz+0.5,count(u_brick,24.0));
      res=opU(res,vec2(sdRoundBox(q-vec3(0.0,0.08-0.3*(1.0-on),0.0),vec3(0.24,0.08,0.13),0.01),1.0));
      res=opU(res,pPerson(y-vec3(-2.6,0.0,0.4),1.0,0.7));
    }
  }
  // ---- village and river far back ----
  res=opU(res,pWall(p-vec3(-14.0,0.0,-30.0),vec3(2.5,1.4,2.0),12.0));
  res=opU(res,pWall(p-vec3(-6.0,0.0,-33.0),vec3(2.0,1.2,2.0),12.0));
  res=opU(res,pWall(p-vec3(9.0,0.0,-31.0),vec3(3.0,1.5,2.0),12.0));
  res=opU(res,pTree(p-vec3(-20.0,0.0,-24.0),6.0));
  res=opU(res,pTree(p-vec3(16.0,0.0,-22.0),6.5));
  res=opU(res,pTree(p-vec3(2.0,0.0,-36.0),6.0));
  res=opU(res,vec2(max(p.y-0.05,abs(p.z+46.0)-6.0),8.0));
  return res;
}
