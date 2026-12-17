// scene.glsl: Polynesian double-hulled voyaging canoe.
// Canoe along x (bow at +x), hulls at z = -1.8 (hull 1) and z = +1.8 (hull 2), hull length 15.
// Hull tops at local y = 1.0, beams at 1.05, deck at 1.2.
// One canoe call for every site (sites only move it and change the surroundings), to keep render time low.
// Site 0: sandy beach yard, sea far behind (z < -18). Site 1: open ocean (also at night).
// Site 2: arrival beach, sea for z < -3, crowd on the sand.

float sdBox(vec3 p, vec3 b){ return sdRoundBox(p,b,0.0); }
const vec3 HR = vec3(7.5,0.85,0.6);     // hull ellipsoid radii
float g_hs = 1e3;                        // solid-hull distance, used to cut the sea out of the hulls

vec2 canoe(vec3 q){
  g_hs=1e3;
  float hb=sdBox(q-vec3(0.0,3.6,0.0),vec3(9.8,4.4,3.1));
  if(hb>0.5){ g_hs=hb; return vec2(hb,3.0); }
  vec2 res=vec2(1e3,3.0);
  // hulls: evaluate only the hull on this side (hull 2 only once it exists)
  bool two=u_hull2>0.01 && q.z>0.0;
  if(u_log>0.01){
    float k=two?u_hull2:u_log, zh=two?1.8:-1.8;
    float a=0.045*sin(u_time*2.4)*u_flex*(two?-1.0:1.0);
    vec3 h=drop(q,k)-vec3(0.0,0.55,zh);
    h.xy=rot(a)*h.xy;
    float d=max(sdEllipsoid(h,HR),h.y-0.45);
    g_hs=d;
    if(u_hollow>0.01){
      float u=clamp(u_hollow,0.0,1.0);                 // a trench dug from the top, growing into the full hollow
      vec3 ir=mix(vec3(1.2,0.18,0.25),HR-vec3(0.45,0.14,0.12),u);
      d=max(d,-sdEllipsoid(h-vec3(0.0,mix(0.45,0.14,u),0.0),ir));
    }
    vec3 e=vec3(abs(h.x),h.y,h.z);                // carved end posts, bow and stern
    d=min(d,sdCapsule(e,vec3(6.9,0.3,0.0),vec3(7.8,1.35,0.0),0.11));
    res=vec2(d,3.0);
  }
  // crossbeams: 5 straight poles, spacing 2.25, revealed one by one; lashings where they cross the hulls
  float i=clamp(floor(q.x/2.25+0.5),-2.0,2.0);
  float xi=i*2.25;
  if(u_beams>0.01 && i+3.0<=count(u_beams,5.0)+0.5){
    res=opU(res,vec2(sdCapsule(q,vec3(xi,1.06,-2.35),vec3(xi,1.06,2.35),0.1),3.0));
  }
  if(u_lash>0.01 && i+3.0<=count(u_lash,5.0)+0.5){
    vec3 l=vec3(q.x-xi,q.y-1.02,abs(q.z)-1.8);
    float band=sdRoundBox(l,vec3(0.17,0.15,0.24),0.04);
    band=max(band,-(abs(fract(l.z/0.08+0.5)-0.5)*0.08-0.028)*0.5);   // wrap grooves
    res=opU(res,vec2(band*0.9,13.0));
  }
  // deck of light planks between the hulls
  if(u_deck>0.01){
    float d=sdBox(q-vec3(0.0,1.2,0.0),vec3(4.7,0.04,1.45));
    d=max(d,(abs(fract(q.x/0.42+0.5)-0.5)*0.42-0.18));
    d=max(d,q.x-mix(-4.8,4.8,u_deck));
    res=opU(res,vec2(d,3.0));
  }
  // two masts, each with a woven pandanus sail (only the nearer mast is evaluated)
  if(u_mast>0.01){
    bool fore=q.x>-0.3;
    float mx=fore?1.8:-2.4, MH=fore?6.6:5.6;
    res=opU(res,vec2(sdCapsule(q,vec3(mx,1.2,0.0),vec3(mx,1.2+MH*u_mast,0.0),0.1),3.0));
    if(u_sail>0.01){
      float H=(fore?5.4:4.6)*u_sail, W=fore?2.7:2.3;
      float sx=q.x-mx, sy=q.y-1.45;
      float w=W*clamp(sy/max(H,0.01),0.0,1.0);
      float dd=max(max(-sy,sy-H),max(sx-0.08,(-sx-w)*0.85));
      res=opU(res,vec2(max(abs(q.z)-0.03,dd)*0.7,13.0));
      res=opU(res,vec2(sdCapsule(q,vec3(mx,1.45,0.0),vec3(mx-W,1.45+H,0.0),0.06),3.0));
    }
  }
  // steering paddle on the outer side of hull 1, near the stern
  if(u_paddle>0.01){
    vec3 r=drop(q,u_paddle);
    float s=sdCapsule(r,vec3(-6.0,2.7,-2.2),vec3(-8.4,0.0,-2.7),0.07);
    s=min(s,sdEllipsoid(r-vec3(-8.5,-0.15,-2.72),vec3(0.3,0.6,0.05)));
    res=opU(res,vec2(s,3.0));
  }
  // people aboard: steersman and two crew, one nearest-member person call
  if(u_crew>0.01 || u_paddle>0.01){
    vec3 a=vec3(-5.7,1.24,-1.7), b=vec3(0.4,1.24,0.7), c=vec3(3.6,1.24,-0.6);
    if(u_paddle<0.5) a=vec3(0.0,-50.0,0.0);
    if(u_crew<0.5){ b=a; c=a; }
    vec3 o=a; float ps=1.0, sd=0.4;
    if(length(q-b)<length(q-o)){ o=b; ps=0.0; sd=0.2; }
    if(length(q-c)<length(q-o)){ o=c; ps=u_wave; sd=0.7; }
    res=opU(res,pPerson(q-o,ps,sd));
  }
  return res;
}

vec3 shipPlace(vec3 q){
  vec3 s=q;
  if(abs(u_yaw)>0.001) s.xz=rot(u_yaw)*s.xz;
  if(abs(u_roll)>0.001){ vec3 c=vec3(0.0,0.55,-1.8); vec3 r=s-c; r.zy=rot(u_roll)*r.zy; s=r+c; }
  return s;
}

vec2 map(vec3 p){
  vec2 res=vec2(p.y,0.0);
  bool s0=u_site<0.5, s2=u_site>1.5;
  // canoe placement per site
  vec3 off=s0 ? vec3(0.0,0.3,0.0) : (s2 ? vec3(u_go,-0.35,-10.0) : vec3(u_go,-0.35,0.0));
  vec2 boat=u_ship>0.5 || s0 ? canoe(shipPlace(p-off)) : vec2(1e3,3.0);
  float cut=u_ship>0.5 && !s0 ? g_hs : 1e3;
  // sea: beach yard far behind, arrival beach in front of the sand, open ocean everywhere
  float zl=s0 ? -18.0 : (s2 ? -3.0 : 1e4);
  float sea=max(max(p.y-(s0?0.05:0.0),p.z-zl),-cut);
  res=s0||s2 ? opU(res,vec2(sea,8.0)) : vec2(sea,8.0);
  res=opU(res,vec2(sdEllipsoid(p-vec3(110.0,-8.0,-160.0),vec3(55.0,16.0,30.0)),0.0));   // far island
  res=opU(res,boat);
  // two trees on land (hidden under the sea at site 1)
  vec3 t1=s0 ? vec3(-13.0,0.0,9.0) : (s2 ? vec3(-15.0,0.0,10.0) : vec3(0.0,-60.0,0.0));
  vec3 t2=s0 ? vec3(14.0,0.0,11.0) : (s2 ? vec3(16.0,0.0,9.0) : vec3(0.0,-60.0,0.0));
  res=opU(res,pTree(p-t1,6.0));
  res=opU(res,pTree(p-t2,6.5));
  // people on the ground: two builders at site 0, a waving crowd at site 2
  vec3 o=vec3(0.0,-60.0,0.0); float ps=0.0, sd=0.5, cb=-1.0;
  if(s0){
    o=vec3(2.2,0.0,3.4); ps=u_work; sd=0.3;
    if(p.x<-0.6){ o=vec3(-3.4,0.0,3.2); ps=1.0-u_work; sd=0.6; }
  } else if(s2){
    cb=sdBox(p-vec3(0.0,0.8,4.6),vec3(13.0,0.9,3.2));
    vec2 c=clamp(floor(p.xz/1.7+0.5),vec2(-7.0,2.0),vec2(7.0,4.0));
    o=vec3(c.x*1.7+0.5*(hash2(c)-0.5),0.0,c.y*1.7+0.5*(hash2(c+7.3)-0.5));
    ps=step(0.4,hash2(c+3.1)); sd=hash2(c+1.7);
  }
  res=opU(res, cb>0.5 ? vec2(cb,0.0) : pPerson(p-o,ps,sd));
  return res;
}
