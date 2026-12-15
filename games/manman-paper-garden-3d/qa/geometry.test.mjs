import test from 'node:test';import assert from 'node:assert/strict';
import {ShapeGeometry,Vector3,Quaternion} from 'three';
import {LESSONS,baseShape,sectors,tracePoints,reflectPoint,fullPaths} from '../src/lessons.js';
function area(points){return Math.abs(points.reduce((sum,p,i)=>{const q=points[(i+1)%points.length];return sum+p.x*q.y-q.x*p.y;},0)/2);}
test('All folded patterns stay inside the actual paper and triangulate without filling the cut-away area',()=>{
 for(const l of LESSONS){const points=baseShape(l,true).getPoints(1);for(const p of points){assert.ok(p.x>=-.00001&&p.x<=1.80001,l.id);assert.ok(p.y>=-1.80001&&p.y<=1.80001,l.id);if(l.layers>2)assert.ok(p.y>=-.00001,l.id);if(l.layers===8)assert.ok(p.x>=p.y-.00001,l.id);}
  const geo=new ShapeGeometry(baseShape(l,true)),v=geo.attributes.position,indices=geo.index.array;let total=0;for(let i=0;i<indices.length;i+=3){const a=indices[i],b=indices[i+1],c=indices[i+2];total+=Math.abs((v.getX(b)-v.getX(a))*(v.getY(c)-v.getY(a))-(v.getX(c)-v.getX(a))*(v.getY(b)-v.getY(a)))/2;}
  assert.ok(Math.abs(total-area(points))<.001,l.id);assert.ok(total>0&&total<6.48,l.id);
 }
});
test('Each leaf of a fully open fold matches the intended two/four/eight symmetries',()=>{
 for(const l of LESSONS){const ss=sectors(l);assert.equal(ss.length,l.layers);assert.equal(fullPaths(l).length,l.layers);const signatures=ss.map(s=>{const point=[1.1,.42];return reflectPoint(point,s).join(',');});assert.equal(new Set(signatures).size,l.layers);
  for(const s of ss){const point=new Vector3(1.1,.42,0);if(s.d)point.applyQuaternion(new Quaternion().setFromAxisAngle(new Vector3(1,1,0).normalize(),Math.PI));if(s.y)point.applyAxisAngle(new Vector3(1,0,0),Math.PI);if(s.x)point.applyAxisAngle(new Vector3(0,1,0),Math.PI);const expected=reflectPoint([1.1,.42],s);assert.ok(Math.hypot(point.x-expected[0],point.y-expected[1])<1e-8);}
 }
});
test('Cutting paths keep a continuous, evenly spaced trace and each lesson has a unique physical task',()=>{
 assert.equal(new Set(LESSONS.map(l=>l.id)).size,6);
 for(const l of LESSONS){const points=tracePoints(l);assert.ok(points.length>=17&&points.length<=23);for(let i=1;i<points.length;i++)assert.ok(points[i].distanceTo(points[i-1])<.5,l.id);assert.ok(l.choices[l.answer]);assert.ok(l.real.includes('折'));}
});
