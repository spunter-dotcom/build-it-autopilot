// scene.glsl: root cellar dug into a hillside. One world, one site.
// Hill: ellipsoid centred (0,0,-4), radii (10,3.4,7), front foot at z=3. Cellar room |x|<1.6, z in [-4.5,0.45],
// floor y=0, stone lining to y=2.45 (outer |x|<1.9, z in [-4.8,0.75]), doorway |x|<0.5, y<2.0 in the front wall.
// Trench carved from z=4 back to zb (u_dig). Beams across the top at y 2.45..2.69 (u_beams), earth fill back
// over them (u_earth). Vent pipe at (0.9,*, -4.0) up through the roof (u_pipe), air puffs (u_air).
// u_cut removes the hill, lining and roof at x>1.62 so a camera on +x sees inside.
// Barn at (-11,0,4). Crop piles (u_crop) at the barn (u_pileat 0) or on the cellar floor (u_pileat 1), rot with u_rot.
// Inside: bins of potatoes, turnips, cabbage, sand box of carrots on the left wall (u_bins), apple shelf on the right (u_apples).

float sdBox(vec3 p, vec3 b){ vec3 q=abs(p)-b; return length(max(q,0.0))+min(max(q.x,max(q.y,q.z)),0.0); }

// lumpy heap of produce: half ellipsoid with bumps; id by kind, rot turns patches dark
vec2 heap(vec3 q, vec3 r, float id, float bump, float rotk){
  float d=sdEllipsoid(q,r);
  d=max(d,-q.y);
  if(d<0.2) d+=bump*sin(q.x*26.0)*sin(q.y*26.0+1.3)*sin(q.z*26.0+0.7);
  float m=id;
  if(rotk>0.01 && noise2(q.xz*7.0+id)<rotk*0.9) m=15.0;
  return vec2(d*0.8,m);
}

vec2 piles(vec3 p, float rotk){
  float b=sdBox(p-vec3(0.0,0.4,0.0),vec3(1.5,0.6,1.5));
  if(b>0.3) return vec2(b,0.0);
  vec2 r=heap(p-vec3(-0.6,0.0,-0.6),vec3(0.55,0.4,0.55),1.0,0.03,rotk);       // potatoes
  r=opU(r,heap(p-vec3(0.6,0.0,-0.6),vec3(0.5,0.35,0.5),14.0,0.025,rotk));     // carrots
  r=opU(r,heap(p-vec3(-0.6,0.0,0.6),vec3(0.5,0.38,0.5),4.0,0.03,rotk));       // turnips
  r=opU(r,heap(p-vec3(0.6,0.0,0.6),vec3(0.55,0.45,0.55),11.0,0.05,rotk));     // cabbages
  return r;
}

// open wooden bin, bottom centre at origin, half size s, filled with produce of id
vec2 bin(vec3 q, vec3 s, float id){
  float o=sdBox(q-vec3(0.0,s.y,0.0),s);
  float shell=max(o,-sdBox(q-vec3(0.0,s.y+0.06,0.0),s-vec3(0.05,0.0,0.05)));
  vec2 r=vec2(shell,3.0);
  float f=sdBox(q-vec3(0.0,0.5*s.y,0.0),vec3(s.x-0.05,0.5*s.y,s.z-0.05));
  float top=q.y-1.6*s.y-0.05*sin(q.x*24.0)*sin(q.z*24.0);
  float fill=max(sdBox(q-vec3(0.0,s.y,0.0),s-vec3(0.05,0.0,0.05)),top);
  r=opU(r,vec2(fill*0.8,id));
  return r;
}

vec2 inside(vec3 p){
  float b=sdBox(p-vec3(0.0,1.0,-2.0),vec3(1.6,1.0,2.6));
  if(b>0.3) return vec2(b,0.0);
  vec2 r=vec2(1e3,0.0);
  if(u_bins>0.01){
    vec3 q=drop(p,u_bins);
    r=opU(r,bin(q-vec3(-1.2,0.0,-3.0),vec3(0.36,0.32,0.4),1.0));   // potatoes
    r=opU(r,bin(q-vec3(-1.2,0.0,-2.0),vec3(0.36,0.32,0.4),4.0));   // turnips
    r=opU(r,bin(q-vec3(-1.2,0.0,-1.0),vec3(0.36,0.32,0.4),11.0));  // cabbages
  }
  if(u_sand>0.01){
    vec3 q=drop(p,u_sand)-vec3(-1.15,0.0,-4.0);
    float o=sdBox(q-vec3(0.0,0.3,0.0),vec3(0.4,0.3,0.4));
    r=opU(r,vec2(max(o,-sdBox(q-vec3(0.0,0.36,0.0),vec3(0.35,0.3,0.35))),3.0));
    r=opU(r,vec2(sdBox(q-vec3(0.0,0.25,0.0),vec3(0.36,0.25*u_sand,0.36)),12.0));   // damp sand
    // carrot crowns poking out of the sand, 3 x 3
    vec3 c=q; c.xz=c.xz-0.22*clamp(floor(c.xz/0.22+0.5),-1.0,1.0);
    r=opU(r,vec2(sdCapsule(c,vec3(0.0,0.3,0.0),vec3(0.0,0.55,0.0),0.045),14.0));
    r=opU(r,vec2(sdCapsule(c,vec3(0.0,0.55,0.0),vec3(0.0,0.72,0.0),0.025),11.0));
  }
  if(u_apples>0.01){
    vec3 q=drop(p,u_apples)-vec3(1.3,1.2,-0.3);
    r=opU(r,pPlank(q,vec3(0.28,0.03,0.45)));
    vec3 a=q-vec3(0.0,0.1,0.0); a.xz=a.xz-vec2(0.16,0.16)*clamp(floor(a.xz/0.16+0.5),vec2(-1.0,-2.0),vec2(1.0,2.0));
    r=opU(r,vec2(sdSphere(a,0.07),5.0));
  }
  return r;
}

vec2 map(vec3 p){
  vec2 res=vec2(p.y,0.0);
  float cutd=u_cut>0.5 ? p.x-1.58 : -1e3;

  // ---- hill and trench ----
  float zb=mix(4.0,-4.8,clamp(u_dig,0.0,1.0));
  float hill=sdEllipsoid(p-vec3(0.0,0.0,-4.0),vec3(10.0,3.4,7.0));
  float d=hill; float m=0.0;
  if(u_dig>0.01){
    // below the roof line the trench is always open; above it, over the room, earth comes back with u_earth
    float lo=sdBox(p-vec3(0.0,1.3,0.5*(zb+4.0)),vec3(1.9,1.4,0.5*(4.0-zb)));
    float fillTop=2.69+1.2*clamp(u_earth,0.0,1.0);
    float hi=max(sdBox(p-vec3(0.0,4.0,0.5*(zb+0.75)),vec3(1.9,3.0,0.5*(0.75-zb))),fillTop-p.y);
    float front=sdBox(p-vec3(0.0,4.0,2.4),vec3(1.9,4.0,1.65));
    float carve=min(lo,min(hi,front));
    d=max(hill,-carve);
    if(-carve>hill-0.01) m=1.0;
    // dirt floor inside the trench
    res=opU(res,vec2(max(sdBox(p-vec3(0.0,0.0,0.5*(zb+4.0)),vec3(1.9,0.02,0.5*(4.0-zb))),cutd),1.0));
    // spoil heap beside the entrance
    res=opU(res,vec2(sdEllipsoid(p-vec3(4.2,0.0,3.0),vec3(1.6,1.1*u_dig,1.4))*0.8,1.0));
  }
  float dh=d;
  d=max(d,cutd);
  if(cutd>dh) m=1.0;
  res=opU(res,vec2(d,m));

  // ---- slumped dirt along the bare walls ----
  if(u_slump>0.01){
    res=opU(res,vec2(max(sdEllipsoid(vec3(abs(p.x)-1.55,p.y,p.z+2.0),vec3(0.55,0.7*u_slump,2.2)),cutd),1.0));
  }

  // ---- stone lining with doorway ----
  if(u_stone>0.01){
    float o=sdBox(p-vec3(0.0,1.225,-2.025),vec3(1.9,1.225,2.775));
    float sh=max(o,-sdBox(p-vec3(0.0,1.3,-2.025),vec3(1.6,1.4,2.475)));
    sh=max(sh,-sdBox(p-vec3(0.0,1.0,0.6),vec3(0.5,1.0,0.4)));
    sh=rise(sh,p,u_stone,2.45);
    res=opU(res,vec2(max(sh,cutd),2.0));
  }

  // ---- roof beams across the top, 8 along z ----
  if(u_beams>0.01){
    float n=count(u_beams,8.0);
    if(n>0.5){
      vec3 q=p; float i=clamp(floor((0.45-q.z)/0.72+0.5),0.0,n-1.0); q.z-=0.45-0.72*i;
      res=opU(res,vec2(max(pBeam(q-vec3(0.0,2.57,0.0),vec3(1.95,0.11,0.13)).x,cutd),3.0));
    }
  }

  // ---- vent pipe and air ----
  if(u_pipe>0.01){
    float top=2.0+2.3*clamp(u_pipe,0.0,1.0);
    float pp=sdBox(p-vec3(0.9,0.5*(top+1.6),-4.0),vec3(0.13,0.5*(top-1.6),0.13));
    pp=max(pp,-sdBox(p-vec3(0.9,top,-4.0),vec3(0.08,0.4,0.08)));
    res=opU(res,vec2(pp,3.0));
  }
  if(u_air>0.01){
    for(int i=0;i<3;i++){
      float ph=fract(u_time*0.45+float(i)/3.0);
      // stale air leaving the pipe top
      res=opU(res,vec2(sdSphere(p-vec3(0.9+0.3*ph,4.4+1.6*ph,-4.0),0.14*(1.0-0.5*ph)*u_air),12.0));
      // cool air creeping in low through the doorway
      res=opU(res,vec2(sdSphere(p-vec3(0.0,0.25,2.2-5.6*ph),0.16*u_air),8.0));
    }
  }

  // ---- door ----
  if(u_door>0.01){
    vec3 q=drop(p,u_door)-vec3(-0.48,0.0,0.62);
    q.xz=rot(-1.4*u_dopen)*q.xz;
    res=opU(res,pPlank(q-vec3(0.48,0.99,0.0),vec3(0.46,0.97,0.06)));
    res=opU(res,vec2(sdBox(q-vec3(0.48,1.5,0.08),vec3(0.42,0.05,0.03)),7.0));
    res=opU(res,vec2(sdBox(q-vec3(0.48,0.45,0.08),vec3(0.42,0.05,0.03)),7.0));
  }

  // ---- produce ----
  if(u_crop>0.01){
    vec3 c=mix(vec3(-8.5,0.0,7.5),vec3(0.0,0.0,-2.3),step(0.5,u_pileat));
    res=opU(res,piles(drop(p-c,u_crop),u_rot));
  }
  res=opU(res,inside(p));

  // ---- barn and digger ----
  res=opU(res,pWall(p-vec3(-11.0,0.0,4.0),vec3(2.0,1.5,1.6),3.0));
  res=opU(res,pRoof(p-vec3(-11.0,3.0,4.0),4.4,1.9,1.4,6.0));
  res=opU(res,pBlock(p-vec3(-11.0,1.0,5.62),vec3(0.7,1.0,0.03),15.0));
  if(u_man>0.01){
    vec3 q=p-vec3(u_mx,0.0,u_mz);
    float bb=length(q-vec3(0.0,0.72,0.0))-0.9;
    res=opU(res, bb>0.3 ? vec2(bb,0.0) : pPerson(q,u_work,0.3));
  }
  return res;
}
