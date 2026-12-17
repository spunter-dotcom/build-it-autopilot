// scene.glsl: Polynesian double-hulled voyaging canoe.
// Canoe along x (bow at +x), hulls at z = -1.8 (hull 1) and z = +1.8 (hull 2), hull length 15.
// Local y = 0 is the hull bottom area; hull tops at y = 1.0, beams at 1.05, deck at 1.2.
// Site 0: sandy beach yard, sea far behind (z < -18). Site 1: open ocean (also used at night).
// Site 2: arrival beach, sea for z < -3, crowd on the sand.

float sdBox(vec3 p, vec3 b){ return sdRoundBox(p,b,0.0); }
const vec3 HR = vec3(7.5,0.85,0.6);     // hull ellipsoid radii

vec3 hullSpace(vec3 q, float zh, float a){
  vec3 h=q-vec3(0.0,0.55,zh);
  h.xy=rot(a)*h.xy;
  return h;
}
float hullSolid(vec3 h){ return max(sdEllipsoid(h,HR), h.y-0.45); }
float hullShell(vec3 h){
  float d=hullSolid(h);
  if(u_hollow>0.01){
    vec3 ir=mix(vec3(0.05),HR-vec3(0.45,0.14,0.12),clamp(u_hollow,0.0,1.0));
    d=max(d,-sdEllipsoid(h-vec3(0.0,0.14,0.0),ir));
  }
  vec3 e=vec3(abs(h.x),h.y,h.z);                  // carved end posts, bow and stern
  d=min(d,sdCapsule(e,vec3(6.9,0.3,0.0),vec3(7.8,1.35,0.0),0.11));
  return d;
}
float flexA(){ return 0.045*sin(u_time*2.4)*u_flex; }

// both solid hulls (for cutting the sea out of the hulls)
float hullsSolid(vec3 q){
  float d=hullSolid(hullSpace(q,-1.8,flexA()));
  if(u_hull2>0.01) d=min(d,hullSolid(hullSpace(drop(q,u_hull2),1.8,-flexA())));
  return d;
}

vec2 canoe(vec3 q){
  float hb=sdBox(q-vec3(0.0,3.6,0.0),vec3(9.8,4.4,3.1));
  if(hb>0.5) return vec2(hb,3.0);
  vec2 res=vec2(1e3,3.0);
  float a=flexA();
  // hull 1 (always, once the log has arrived)
  if(u_log>0.01) res=opU(res,vec2(hullShell(hullSpace(drop(q,u_log),-1.8,a)),3.0));
  // hull 2 drops in beside it
  if(u_hull2>0.01) res=opU(res,vec2(hullShell(hullSpace(drop(q,u_hull2),1.8,-a)),3.0));
  // crossbeams: 5 straight poles, spacing 2.25, revealed one by one
  float i=clamp(floor(q.x/2.25+0.5),-2.0,2.0);
  float xi=i*2.25;
  if(u_beams>0.01 && i+3.0<=count(u_beams,5.0)+0.5){
    res=opU(res,vec2(sdCapsule(q,vec3(xi,1.06,-2.35),vec3(xi,1.06,2.35),0.1),3.0));
  }
  // lashings: coconut-fibre cord bound round each beam where it crosses a hull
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
  // two masts and two woven pandanus sails
  if(u_mast>0.01){
    float m=min(sdCapsule(q,vec3(1.8,1.2,0.0),vec3(1.8,1.2+6.6*u_mast,0.0),0.1),
                sdCapsule(q,vec3(-2.4,1.2,0.0),vec3(-2.4,1.2+5.6*u_mast,0.0),0.09));
    res=opU(res,vec2(m,3.0));
  }
  if(u_sail>0.01){
    for(int k=0;k<2;k++){
      float mx=k==0?1.8:-2.4, H=(k==0?5.4:4.6)*u_sail, W=k==0?2.7:2.3;
      float sx=q.x-mx, sy=q.y-1.45;
      float w=W*clamp(sy/max(H,0.01),0.0,1.0);
      float dd=max(max(-sy,sy-H),max(sx-0.08,(-sx-w)*0.85));
      float s=max(abs(q.z)-0.03,dd)*0.7;
      res=opU(res,vec2(s,13.0));
      res=opU(res,vec2(sdCapsule(q,vec3(mx,1.45,0.0),vec3(mx-W,1.45+H,0.0),0.06),3.0));
    }
  }
  // steering paddle on the outer side of hull 1, near the stern, and the steersman
  if(u_paddle>0.01){
    vec3 r=drop(q,u_paddle);
    float s=sdCapsule(r,vec3(-6.0,2.7,-2.2),vec3(-8.4,0.0,-2.7),0.07);
    s=min(s,sdEllipsoid(r-vec3(-8.5,-0.15,-2.72),vec3(0.3,0.6,0.05)));
    res=opU(res,vec2(s,3.0));
    res=opU(res,pPerson(q-vec3(-5.7,1.24,-1.7),1.0,0.4));
  }
  // crew on deck
  if(u_crew>0.01){
    res=opU(res,pPerson(q-vec3(0.4,1.24,0.7),0.0,0.2));
    res=opU(res,pPerson(q-vec3(3.6,1.24,-0.6),u_wave,0.7));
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
  if(u_site<0.5){
    // Site 0: beach yard. Sea far behind, a few trees, two builders.
    res=opU(res,vec2(max(p.y-0.05,p.z+18.0),8.0));
    res=opU(res,pTree(p-vec3(-13.0,0.0,9.0),6.0));
    res=opU(res,pTree(p-vec3(14.0,0.0,11.0),6.5));
    res=opU(res,pTree(p-vec3(11.0,0.0,-11.0),5.5));
    res=opU(res,pPerson(p-vec3(2.2,0.0,3.4),u_work,0.3));
    res=opU(res,pPerson(p-vec3(-3.4,0.0,3.2),1.0-u_work,0.6));
    res=opU(res,canoe(shipPlace(p-vec3(0.0,0.3,0.0))));
  } else if(u_site<1.5){
    // Site 1: open ocean with a far island.
    vec3 q=shipPlace(p-vec3(u_go,-0.35,0.0));
    float cut=u_ship>0.5 ? hullsSolid(q) : 1e3;
    res=vec2(max(p.y,-cut),8.0);
    res=opU(res,vec2(sdEllipsoid(p-vec3(110.0,-8.0,-160.0),vec3(55.0,16.0,30.0)),0.0));
    if(u_ship>0.5) res=opU(res,canoe(q));
  } else {
    // Site 2: arrival beach. Sea for z < -3, sand, crowd waving on the shore.
    vec3 q=shipPlace(p-vec3(u_go,-0.35,-10.0));
    res=opU(res,vec2(max(max(p.y-0.02,p.z+3.0),-hullsSolid(q)),8.0));
    res=opU(res,canoe(q));
    float cb=sdBox(p-vec3(0.0,0.8,4.6),vec3(13.0,0.9,3.2));
    if(cb<0.5){
      vec2 c=clamp(floor(p.xz/1.7+0.5),vec2(-7.0,2.0),vec2(7.0,4.0));
      vec3 o=vec3(c.x*1.7+0.5*(hash2(c)-0.5),0.0,c.y*1.7+0.5*(hash2(c+7.3)-0.5));
      res=opU(res,pPerson(p-o,step(0.4,hash2(c+3.1)),hash2(c+1.7)));
    } else res=opU(res,vec2(cb,0.0));
    res=opU(res,pTree(p-vec3(-15.0,0.0,10.0),6.5));
    res=opU(res,pTree(p-vec3(16.0,0.0,9.0),6.0));
  }
  return res;
}
