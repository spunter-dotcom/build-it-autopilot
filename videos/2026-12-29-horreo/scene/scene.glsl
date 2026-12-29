// scene.glsl: Galician hórreo (raised granary on stone legs with rat stones and slit walls).
// One world, one site. Main hórreo along x at the origin; camera ang 0 looks at its long side from +z.
// u_body shows the store, u_lift raises it on legs, u_cap drops the flat rat stones, u_rats/u_rat show
// rats climbing leg 0..2 (+z side), u_slit carves wall slits, u_air/u_airy blow puffs (under the floor
// at airy 0, through the walls at airy 1), u_len stretches it, u_roof drops the tiled roof, u_cut
// removes z > 0 of the store for inside views, u_fill/u_rot/u_maize drive the grain heap,
// u_many drops two more hórreos in the background, u_fx walks a farmer with a sack.

float sdBox(vec3 p, vec3 b){ return sdRoundBox(p,b,0.0); }

// One hórreo: half-length lh, floor height yb (0 = on the ground). full = 1 for a finished copy.
vec2 horreo(vec3 p, float lh, float yb, float cap, float slit, float roof, float cut, bool main){
  vec2 res=vec2(1e3,0.0);
  float sp=1.6, x0=-lh+0.5;
  float n=floor((2.0*lh-1.0)/sp+0.001)+1.0;
  float sp2=(2.0*lh-1.0)/max(n-1.0,1.0);
  // ---- legs and rat stones (pairs at z = +-0.5) ----
  if(yb>0.05){
    float k=clamp(floor((p.x-x0)/sp2+0.5),0.0,n-1.0);
    vec3 q=vec3(p.x-(x0+k*sp2),p.y,abs(p.z)-0.5);
    float lt=max(yb-0.08,0.0);
    float leg=sdBox(q-vec3(0.0,0.5*lt,0.0),vec3(0.13+0.03*(1.0-q.y/max(lt,0.1)),0.5*lt,0.13));
    res=opU(res,vec2(leg,2.0));
    if(cap>0.01){
      vec3 c=drop(q-vec3(0.0,yb-0.045,0.0),cap);
      res=opU(res,vec2(sdRoundBox(c,vec3(0.33,0.04,0.33),0.02),2.0));
    }
  }
  // ---- the store: a box shell with stone gable ends and a floor ----
  vec3 b=p-vec3(0.0,yb+0.95,0.0);
  float outer=sdBox(b,vec3(lh,0.95,0.72));
  float inner=sdBox(b-vec3(0.0,0.05,0.0),vec3(lh-0.22,0.94,0.62));
  float shell=max(outer,-inner);
  float mat=abs(p.x)>lh-0.22?2.0:3.0;
  if(slit>0.01){
    // vertical slits every 0.32 m along the long walls, revealed from the left with slit
    float sx=clamp(floor((p.x+lh-0.5)/0.32+0.5),0.0,floor((2.0*lh-1.0)/0.32));
    float xs=-lh+0.5+sx*0.32;
    if(xs-(-lh+0.5)<slit*(2.0*lh-1.0)+0.01){
      float g=sdBox(vec3(p.x-xs,b.y-0.05,abs(p.z)-0.72),vec3(0.035,0.7,0.06));
      shell=max(shell,-g);
      if(g<0.01) mat=15.0;
    }
  }
  vec2 store=vec2(shell,mat);
  // flat plank lid (under the tiled roof)
  store=opU(store,vec2(sdBox(p-vec3(0.0,yb+1.93,0.0),vec3(lh+0.06,0.04,0.78)),3.0));
  if(roof>0.01){
    vec3 r=drop(p-vec3(0.0,yb+1.96,0.0),roof);
    store=opU(store,pRoof(r,2.0*lh+0.5,1.05,0.95,6.0));
    // stone finials on the gable peaks
    vec3 f=vec3(abs(r.x)-lh-0.05,r.y-1.05,r.z);
    store=opU(store,vec2(sdCapsule(f,vec3(0.0),vec3(0.0,0.35,0.0),0.07),2.0));
  }
  if(main){
    // ---- grain heap inside: straw colour, maize gold, rot dark ----
    if(u_fill>0.01){
      float g=max(sdEllipsoid(p-vec3(0.0,yb+0.06,0.0),vec3(lh-0.35,1.6*u_fill,0.55)),yb+0.06-p.y);
      float hy=p.y-yb;
      float m=u_maize>0.5?14.0:13.0;
      if(hy<1.4*u_rot*(0.55+0.45*noise2(p.xz*3.0+vec2(0.0,p.y*2.0)))) m=15.0;
      store=opU(store,vec2(g,m));
    }
    store.x=max(store.x,p.z-mix(30.0,0.0,cut));
  }
  res=opU(res,store);
  return res;
}

vec2 rat(vec3 p){
  p/=1.6;
  float d=sdEllipsoid(p,vec3(0.06,0.12,0.06));
  d=min(d,sdSphere(p-vec3(0.0,0.12,0.03),0.045));
  d=min(d,sdCapsule(p,vec3(0.0,-0.1,0.0),vec3(0.0,-0.3,0.06),0.012));
  return vec2(d*1.6,1.0);
}

vec2 map(vec3 p){
  vec2 res=vec2(p.y,0.0);
  float lh=mix(2.6,8.0,u_len);
  float yb=1.8*u_lift;
  // ---- main hórreo, bounded ----
  if(u_body>0.01){
    vec3 q=drop(p,u_body);
    float hb=sdBox(q-vec3(0.0,yb+1.6,0.0),vec3(lh+0.7,yb+1.7,1.3));
    res=opU(res, hb>0.3 ? vec2(hb,0.0) : horreo(q,lh,yb,u_cap,u_slit,u_roof,u_cut,true));
  }
  // ---- rats on legs 0..2, +z face ----
  if(u_rats>0.01){
    float x0=-lh+0.5, sp=(2.0*lh-1.0)/max(floor((2.0*lh-1.0)/1.6+0.001),1.0);
    float hb=sdBox(p-vec3(x0+sp,1.0,0.75),vec3(sp+0.4,1.2,0.3));
    if(hb>0.3) res=opU(res,vec2(hb,0.0));
    else {
      for(int i=0;i<3;i++){
        float fi=float(i);
        float y=0.18+clamp(u_rat-0.12*fi,0.0,1.0)*max(yb-0.45,0.0);
        res=opU(res,rat(p-vec3(x0+fi*sp,y+0.1,0.75)));
      }
    }
  }
  // ---- air puffs: under the floor (airy 0) or through the walls (airy 1) ----
  if(u_air>0.01){
    float hb=sdBox(p-vec3(0.0,yb,0.0),vec3(lh,yb+1.8,2.6));
    if(hb>0.3) res=opU(res,vec2(hb,0.0));
    else {
      float kx=clamp(floor(p.x/0.9+0.5),-floor(lh/0.9),floor(lh/0.9));
      float yc=mix(0.5*yb,yb+1.0,u_airy);
      float ky=clamp(floor((p.y-yc)/0.6+0.5),-1.0,1.0);
      vec3 a=vec3(p.x-0.9*kx,p.y-yc-0.6*ky,mod(p.z+u_time*2.5+0.37*kx+0.5*ky,1.3)-0.65);
      float d=sdCapsule(a,vec3(0.0,0.0,-0.22),vec3(0.0,0.0,0.22),0.018*u_air);
      d=min(d,max(0.6-abs(a.z),0.05));
      res=opU(res,vec2(d,12.0));
    }
  }
  // ---- two more hórreos in the background ----
  if(u_many>0.01){
    vec3 q=drop(p-vec3(-15.0,0.0,-13.0),u_many);
    float hb=sdBox(q-vec3(0.0,3.4,0.0),vec3(4.2,3.6,1.4));
    res=opU(res, hb>0.3 ? vec2(hb,0.0) : horreo(q,3.4,1.8,1.0,1.0,1.0,0.0,false));
    q=drop(p-vec3(17.0,0.0,-16.0),clamp(u_many*1.4-0.4,0.0,1.0));
    hb=sdBox(q-vec3(0.0,3.4,0.0),vec3(3.6,3.6,1.4));
    if(u_many>0.3) res=opU(res, hb>0.3 ? vec2(hb,0.0) : horreo(q,2.8,1.8,1.0,1.0,1.0,0.0,false));
  }
  // ---- farm: stone house, trees, farmer with a sack ----
  float fh=sdBox(p-vec3(-3.0,2.0,-11.0),vec3(4.0,2.3,3.0));
  if(fh>0.3) res=opU(res,vec2(fh,0.0));
  else {
    res=opU(res,pWall(p-vec3(-3.0,0.0,-11.0),vec3(3.2,1.3,2.4),2.0));
    res=opU(res,pRoof(p-vec3(-3.0,2.6,-11.0),7.0,2.8,1.4,6.0));
    res=opU(res,vec2(sdBox(p-vec3(-2.0,0.8,-8.6),vec3(0.45,0.8,0.05)),15.0));
  }
  res=opU(res,pTree(p-vec3(9.0,0.0,-9.0),5.0));
  res=opU(res,pTree(p-vec3(-13.0,0.0,-5.0),4.5));
  res=opU(res,pTree(p-vec3(13.0,0.0,-20.0),5.5));
  res=opU(res,pTree(p-vec3(-22.0,0.0,-24.0),5.0));
  vec3 s=p-vec3(u_fx,0.0,2.2);
  res=opU(res,pPerson(s,1.0,0.3));
  res=opU(res,vec2(sdEllipsoid(s-vec3(0.0,1.5,0.05),vec3(0.3,0.2,0.22)),13.0));
  return res;
}
