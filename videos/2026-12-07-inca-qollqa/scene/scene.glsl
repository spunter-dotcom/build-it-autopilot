// Inca qollqa. Site 0: one Andean world. Valley fields and river at z 0..14, a dry flat-topped hill
// (top y=6) centred at z=-40 with storehouse rows from z=-26 going back. Hero pair in the first row:
// round house at x=0 (maize), square house at x=5.5 (chuno). Site 1: high plain where potatoes freeze and are stomped.
// Params: u_crop, u_die, u_heap, u_rot, u_carry, u_walls, u_rows, u_frame, u_thatch, u_big, u_cut, u_stale,
// u_chan, u_air, u_layers, u_jars, u_spread, u_frost, u_stomp, u_wet, u_flat.
const float HY=6.0;

float coneD(vec3 q, float base, float r, float h, float sq){
  float rr=sq>0.5 ? max(abs(q.x),abs(q.z)) : length(q.xz);
  float s=dot(vec2(rr,q.y-base-h),vec2(h,r))/length(vec2(h,r));
  return max(s,base-q.y);
}

// One storehouse in local space (y=0 on the hilltop). sq: 1 square, 0 round. hero: 1 for the cutaway pair.
vec2 house(vec3 q, float sq, float hero){
  float hw=2.4*clamp(u_walls,0.0,1.0);
  float outer=sq>0.5 ? sdRoundBox(q-vec3(0.0,1.2,0.0),vec3(1.35,1.2,1.35),0.03) : sdCylinder(q-vec3(0.0,1.2,0.0),1.2,1.45);
  float inner=sq>0.5 ? sdRoundBox(q-vec3(0.0,1.2,0.0),vec3(1.05,1.4,1.05),0.0) : sdCylinder(q-vec3(0.0,1.2,0.0),1.4,1.15);
  float w=max(outer,-inner);
  w=max(w,q.y-hw);
  // door on the -z side (away from the camera row front stays solid)
  float cut=hero*u_cut>0.5 ? q.z : -1e3;
  // channel under the floor, through the wall along x
  float ch=hero*u_chan>0.01 ? sdRoundBox(q-vec3(-2.0+clamp(u_chan,0.0,1.0),0.18,0.0),vec3(clamp(u_chan,0.0,1.0),0.12,0.16),0.0) : 1e3;
  if(sq<0.5) w=max(w,-ch);
  vec2 res=vec2(max(w,cut),2.0);
  float fl=hero<0.5 ? 1e3 : sq>0.5 ? sdRoundBox(q-vec3(0.0,0.17,0.0),vec3(1.06,0.17,1.06),0.0) : sdCylinder(q-vec3(0.0,0.17,0.0),0.17,1.16);
  if(sq<0.5) fl=max(fl,-ch);
  res=opU(res,vec2(max(fl,cut),2.0));
  // roof frame: four posts leave a gap under the roof, rafters to the apex
  if(u_frame>0.01){
    vec3 f=drop(q,u_frame);
    vec3 a=vec3(abs(f.x),f.y,abs(f.z)); float pp=sq>0.5 ? 1.2 : 0.98;
    float fr=sdCapsule(a,vec3(pp,2.4,pp),vec3(pp,2.75,pp),0.08);
    if(u_thatch<0.99 || hero*u_cut>0.5) fr=min(fr,sdCapsule(a,vec3(1.1,2.72,1.1),vec3(0.0,4.4,0.0),0.07));
    res=opU(res,vec2(max(fr,cut),3.0));
  }
  if(u_thatch>0.01){
    vec3 f=drop(q,u_thatch);
    float r=coneD(f,2.75,1.85,1.75,sq);
    if(hero>0.5) r=max(r,-coneD(f-vec3(0.0,-0.18,0.0),2.75,1.6,1.55,sq));
    res=opU(res,vec2(max(r,cut),13.0));
  }
  return res;
}

// bounded wrappers: skip the detailed part when the point is clearly away from it
vec2 bPerson(vec3 q, float pose, float seed){ float b=length(q-vec3(0.0,0.9,0.0))-1.05; return b>0.3 ? vec2(b,0.0) : pPerson(q,pose,seed); }
vec2 bRock(vec3 q, float r){ float b=length(q)-1.15*r; return b>0.3 ? vec2(b,0.0) : pRock(q,r); }

vec2 map(vec3 p){
  vec2 res=vec2(p.y,0.0);
  if(u_site<0.5 || u_site>1.5){
    // site 2 = the same world without the valley props (cheaper for the hill shots)
    // ---- the dry hill with a flat top ----
    float hh=HY*clamp((-3.5-p.z)/13.5,0.0,1.0)*clamp((70.0-abs(p.x))/15.0,0.0,1.0);
    float hill=hh>0.001 ? (p.y-hh)*0.85 : 1e3;
    res=opU(res,vec2(hill,1.0));
    // ---- storehouse rows (finite repetition, bounded cells) ----
    // bounding box around the rows: skip the houses for rays far away
    float nxB=mix(3.0,8.0,clamp(u_big,0.0,1.0)), nzB=mix(2.0,6.0,clamp(u_big,0.0,1.0));
    float rowBox=sdRoundBox(p-vec3(0.0,HY+4.5,-26.0-3.0*(nzB-1.0)),vec3(5.5*nxB+2.2,4.6,3.0*nzB+2.2),0.0);
    if(rowBox>1.0) res=opU(res,vec2(rowBox,1.0));
    else if(u_walls>0.01){
      vec3 o=p-vec3(0.0,HY,-26.0);
      float sx=5.5, sz=6.0;
      float nx=mix(3.0,8.0,clamp(u_big,0.0,1.0)), nz=mix(2.0,6.0,clamp(u_big,0.0,1.0));
      float ix=clamp(floor(o.x/sx+0.5),-nx,nx), iz=clamp(floor(-o.z/sz+0.5),0.0,nz-1.0);
      vec3 q=vec3(o.x-ix*sx,o.y,o.z+iz*sz);
      float idx=iz*(2.0*nx+1.0)+(ix+nx);
      float shown=u_big>0.01 ? 1e3 : count(u_rows,2.0*(2.0*nx+1.0));
      // order rows from the centre outward so the hero pair appears first
      float ord=iz*(2.0*nx+1.0)+(abs(ix-0.5)+0.5)*2.0-1.0;
      float bnd=g_bound>0.5 ? max(min(sx-abs(q.x),sz-abs(q.z))-1.95,0.2) : 1e3;
      float hero=(iz<0.5 && (ix==0.0 || ix==1.0)) ? 1.0 : 0.0;
      vec2 h=house(q,mod(ix,2.0),hero);
      if(ord>shown-0.5 && hero<0.5) h.x=1e3;
      res=opU(res,h);
      if(abs(o.x)<(nx+1.0)*sx && o.z<sz && o.z>-(nz+0.5)*sz) res.x=min(res.x,max(bnd,o.y-((u_thatch>0.01 && u_thatch<0.99) || (u_frame>0.01 && u_frame<0.99) ? 8.7 : 4.7)));
      // interior of the hero pair
      vec3 R=p-vec3(0.0,HY,-26.0), S=p-vec3(5.5,HY,-26.0);
      float heroBox=sdRoundBox(p-vec3(2.75,HY+1.5,-26.0),vec3(5.1,1.7,1.7),0.0);
      if(heroBox>0.3) res.x=min(res.x,max(heroBox,0.2)+0.1);
      else {
      float cutR=u_cut>0.5 ? R.z : -1e3, cutS=u_cut>0.5 ? S.z : -1e3;
      if(p.x<2.75){
      if(u_cut>0.5 && u_jars<0.01) res=opU(res,vec2(max(sdEllipsoid(R-vec3(0.3,0.34,-0.45),vec3(0.6,0.4,0.5)),cutR),u_stale>0.5 ? 1.0 : 14.0));
      float nj=count(u_jars,3.0);
      for(int i=0;i<3;i++){
        if(float(i)<nj){
          vec3 j=R-vec3(-0.55+0.55*float(i),0.34,-0.45+0.15*float(i&1));
          float jr=sdEllipsoid(j-vec3(0.0,0.42,0.0),vec3(0.27,0.42,0.27));
          res=opU(res,vec2(max(jr,cutR),5.0));
          res=opU(res,vec2(max(sdEllipsoid(j-vec3(0.0,0.82,0.0),vec3(0.2,0.06,0.2)),cutR),14.0));
        }
      }
      } else res.x=min(res.x,p.x-2.35);
      if(p.x>2.75){
      float nl=count(u_layers,6.0);
      if(nl>0.5){
        float ly=S.y-0.34; float k=floor(ly/0.27);
        float st=max(sdRoundBox(S-vec3(0.0,0.34+0.135*nl,0.0),vec3(1.03,0.135*nl,1.03),0.0),cutS);
        res=opU(res,vec2(st,mod(k,2.0)<0.5 ? 13.0 : 12.0));
      }
      } else res.x=min(res.x,4.45-p.x);
      if(p.x<2.75){
      // air puffs: in through the channel, up, out under the roof
      if(u_air>0.01){
        float a=1e3;
        for(int i=0;i<4;i++){
          float t=fract(u_time*0.45+float(i)*0.25);
          vec3 c=t<0.35 ? vec3(mix(-2.2,0.0,t/0.35),0.18,-0.05) : (t<0.75 ? vec3(0.0,mix(0.2,2.55,(t-0.35)/0.4),-0.05) : vec3(mix(0.0,2.2,(t-0.75)/0.25),2.58,-0.05));
          a=min(a,sdSphere(R-c,0.13));
        }
        res=opU(res,vec2(a,12.0));
      }
      }
      }
    }
    // ---- valley: river, fields, farmers, food heap ----
    if(u_site<0.5){
    res=opU(res,vec2(sdRoundBox(p-vec3(12.0,0.0,0.0),vec3(2.2,0.03,40.0),0.0),8.0));
    float fieldBox=sdRoundBox(p-vec3(-6.0,0.5,8.0),vec3(9.0,0.6,5.5),0.0);
    vec3 fp=p-vec3(-6.0,0.0,8.0);
    vec2 c; vec3 q=cellXZ(fp,1.3,c);
    float fb=(abs(c.x)<=7.0 && abs(c.y)<=4.0) ? max(cellBound(q,1.3),p.y-0.8) : 1e3;
    float cr=1e3;
    if(abs(c.x)<=6.0 && abs(c.y)<=3.0 && u_crop>0.01){
      float r=mix(0.32,0.16,clamp(u_die,0.0,1.0))*clamp(u_crop,0.0,1.0);
      cr=sdEllipsoid(q-vec3(0.0,r*0.8,0.0),vec3(r,r*1.1,r));
    }
    res=opU(res,vec2(fieldBox>0.5 ? fieldBox : min(cr,fb),u_die>0.5 ? 1.0 : 11.0));
    // valley props inside one bounding box, so rays on the hill skip them
    float valBox=sdRoundBox(p-vec3(4.5,3.0,5.0),vec3(16.5,3.0,9.5),0.0);
    if(valBox>0.5) res=opU(res,vec2(valBox,0.0));
    else {
    res=opU(res,bPerson(p-vec3(-3.0,0.0,6.5),0.6,0.2));
    res=opU(res,bPerson(p-vec3(-9.0,0.0,10.0),0.3,0.6));
    res=opU(res,pTree(p-vec3(17.0,0.0,6.0),4.0));
    res=opU(res,pTree(p-vec3(18.5,0.0,-2.0),3.6));
    if(u_heap>0.01){
      vec3 hp=p-vec3(6.5,0.0,5.0);
      float hh=0.7*clamp(u_heap,0.0,1.0)*(1.0-0.45*clamp(u_rot,0.0,1.0));
      res=opU(res,vec2(sdEllipsoid(hp,vec3(1.3,hh,1.0))+0.03*noise2(hp.xz*6.0),u_rot>0.5 ? 15.0 : 14.0));
      if(u_rot>0.01) res=opU(res,vec2(max(sdRoundBox(hp,vec3(2.2*u_rot,0.025,1.7*u_rot),0.0),-sdEllipsoid(hp,vec3(1.3,0.7,1.0))),8.0));
    }
    }
    // carriers walking up the hill with sacks
    if(u_carry>0.01){
      for(int i=0;i<2;i++){
        float k=clamp(u_carry*1.15-0.15*float(i),0.0,1.0);
        vec3 A=vec3(1.5+1.4*float(i),0.0,-1.0), B=vec3(0.5+1.4*float(i),HY,-19.0);
        vec3 m=mix(A,B,k); m.y=HY*smoothstep(0.1,0.88,k);
        vec3 cp=p-m;
        res=opU(res,bPerson(cp,1.0,0.4+0.3*float(i)));
        res=opU(res,vec2(sdEllipsoid(cp-vec3(0.0,1.55,0.0),vec3(0.3,0.22,0.26)),13.0));
      }
    }
    }
  } else {
    // ---- site 1: high plain, potatoes spread on the ground ----
    vec3 fp=p;
    vec2 c; vec3 q=cellXZ(fp,0.5,c);
    float fb=(abs(c.x)<=9.0 && abs(c.y)<=6.0) ? max(cellBound(q,0.5),p.y-0.3) : 1e3;
    float pt=1e3;
    float n=count(u_spread,17.0);
    if(abs(c.x)<=8.0 && abs(c.y)<=5.0 && abs(c.x)<n*0.5+0.1){
      vec2 o=(vec2(hash2(c),hash2(c+3.7))-0.5)*0.12;
      float fl=1.0-0.6*clamp(u_flat,0.0,1.0);
      pt=sdEllipsoid(q-vec3(o.x,0.1*fl,o.y),vec3(0.15,0.11*fl,0.12));
    }
    float id=u_flat>0.5 ? 12.0 : (u_frost>0.5 ? 4.0 : 1.0);
    res=opU(res,vec2(min(pt,fb),id));
    if(u_wet>0.01) res=opU(res,vec2(sdRoundBox(p,vec3(4.4,0.03*clamp(u_wet,0.0,1.0),2.9),0.0),8.0));
    for(int i=0;i<3;i++){
      float fi=float(i);
      float b=u_stomp*abs(sin(u_time*7.0+fi*2.1));
      vec3 sp=p-vec3(-2.5+2.5*fi,0.12*b,-0.6+1.1*sin(u_time*0.8+fi)*u_stomp);
      res=opU(res,bPerson(sp,0.3+0.5*b,0.2+0.3*fi));
    }
    res=opU(res,bPerson(p-vec3(6.0,0.0,-3.5),0.0,0.9));
    res=opU(res,bRock(p-vec3(-8.0,0.0,-6.0),1.6));
    res=opU(res,bRock(p-vec3(9.0,0.0,-8.0),2.2));
    res=opU(res,bRock(p-vec3(-11.0,0.0,4.0),1.2));
  }
  return res;
}
