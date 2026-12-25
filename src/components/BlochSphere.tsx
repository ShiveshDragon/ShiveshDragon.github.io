import { useEffect, useRef, useState } from 'react';
type Vec = [number,number,number];
const TAU = Math.PI*2;
export function BlochSphere({interactive = false}:{interactive?:boolean}) {
  const canvas=useRef<HTMLCanvasElement>(null);
  const [theta,setTheta]=useState(54);
  const [phi,setPhi]=useState(42);
  const [view,setView]=useState({yaw:0.65,pitch:0.29});
  const drag=useRef<{x:number;y:number}|null>(null);
  const alpha=Math.cos(theta*Math.PI/360), beta=Math.sin(theta*Math.PI/360);
  useEffect(()=>{
    const el=canvas.current;
    if(!el)return;
    const ctx=el.getContext('2d');
    if(!ctx)return;
    const draw=()=>{
      const width=el.clientWidth, height=el.clientHeight;
      if(!width||!height)return;
      const dpr=Math.min(window.devicePixelRatio||1,2);
      el.width=width*dpr;el.height=height*dpr;
      ctx.setTransform(dpr,0,0,dpr,0,0);
      const R=Math.min(width,height)*0.365,cx=width/2,cy=height/2;
      const project=([x,y,z]:Vec)=>{
        const X=x*Math.cos(view.yaw)-y*Math.sin(view.yaw);
        const Y=x*Math.sin(view.yaw)+y*Math.cos(view.yaw);
        return [cx+R*X,cy-R*(z*Math.cos(view.pitch)-Y*Math.sin(view.pitch)),Y*Math.cos(view.pitch)+z*Math.sin(view.pitch)];
      };
      const stroke=(points:Vec[],color:string,w=1)=>{
        ctx.strokeStyle=color;ctx.lineWidth=w;ctx.beginPath();
        points.forEach((v,i)=>{const [x,y]=project(v);i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke();
      };
      const label=(v:Vec,s:string,color='#9caeb9')=>{const [x,y]=project(v);ctx.fillStyle=color;ctx.font='12px "JetBrains Mono", monospace';ctx.fillText(s,x+4,y-3)};
      const gradient=ctx.createRadialGradient(cx,cy,0,cx,cy,R);
      gradient.addColorStop(0,'rgba(121,184,180,.035)');gradient.addColorStop(1,'rgba(121,184,180,.01)');
      ctx.beginPath();ctx.arc(cx,cy,R,0,TAU);ctx.fillStyle=gradient;ctx.fill();ctx.strokeStyle='#4b696d';ctx.stroke();
      for(let i=-3;i<=3;i++){const a=i*Math.PI/8;stroke(Array.from({length:145},(_,j)=>{const k=j*TAU/144;return [Math.cos(a)*Math.cos(k),Math.cos(a)*Math.sin(k),Math.sin(a)] as Vec}),i===0?'#477a7a':'#294047',i===0?1.3:0.8)}
      for(let i=0;i<8;i++){const a=i*Math.PI/8;stroke(Array.from({length:145},(_,j)=>{const k=j*TAU/144;return [Math.sin(k)*Math.cos(a),Math.sin(k)*Math.sin(a),Math.cos(k)] as Vec}),'#2b434b',.8)}
      const axes:Vec[]=[[1,0,0],[0,1,0],[0,0,1]];
      ctx.setLineDash([4,4]);axes.forEach(v=>stroke([v.map(x=>-1.18*x) as Vec,v.map(x=>1.18*x) as Vec],'#586870'));ctx.setLineDash([]);
      label([0,0,1.22],'|0⟩');label([0,0,-1.22],'|1⟩');label([1.22,0,0],'x');label([0,1.22,0],'y');
      const t=theta*Math.PI/180,p=phi*Math.PI/180,v:Vec=[Math.sin(t)*Math.cos(p),Math.sin(t)*Math.sin(p),Math.cos(t)];
      stroke([[0,0,0],v],'#9cdbd1',2.6);
      const [x,y]=project(v);ctx.fillStyle='#c4fff1';ctx.beginPath();ctx.arc(x,y,4.5,0,TAU);ctx.fill();label(v,'  |ψ⟩','#c4fff1');
      ctx.fillStyle='#79b8b4';ctx.beginPath();ctx.arc(cx,cy,2,0,TAU);ctx.fill();
    };
    const ro=new ResizeObserver(draw);ro.observe(el);draw();return()=>ro.disconnect();
  },[theta,phi,view]);
  return <div className={'bloch '+(interactive?'lab-bloch':'hero-bloch')}>
    <div className="sphere-top"><span>QUBIT STATE / BLOCH SPHERE</span><button className="reset" onClick={()=>{setView({yaw:.65,pitch:.29});setTheta(54);setPhi(42)}}>Reset</button></div>
    <canvas ref={canvas} role="img" aria-label="Interactive three-dimensional Bloch sphere. Use arrow keys or drag to rotate." tabIndex={0}
      onKeyDown={e=>{const shifts:Record<string,[number,number]>={ArrowLeft:[-.13,0],ArrowRight:[.13,0],ArrowUp:[0,.13],ArrowDown:[0,-.13]};const d=shifts[e.key];if(d){e.preventDefault();setView(v=>({yaw:v.yaw+d[0],pitch:v.pitch+d[1]}));}}}
      onPointerDown={e=>{drag.current={x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture(e.pointerId)}}
      onPointerMove={e=>{if(!drag.current)return;const dx=e.clientX-drag.current.x,dy=e.clientY-drag.current.y;drag.current={x:e.clientX,y:e.clientY};setView(v=>({yaw:v.yaw+dx*.012,pitch:v.pitch+dy*.012}))}}
      onPointerUp={()=>drag.current=null} onPointerCancel={()=>drag.current=null}/>
    <div className="sphere-bottom"><span>|ψ⟩ = α|0⟩ + β|1⟩</span><span>Drag to rotate</span></div>
    {interactive&&<div className="controls"><label>Polar angle θ <output>{theta}°</output><input type="range" min="0" max="180" value={theta} onChange={e=>setTheta(+e.target.value)}/></label><label>Phase φ <output>{phi}°</output><input type="range" min="0" max="360" value={phi} onChange={e=>setPhi(+e.target.value)}/></label><div className="probabilities"><div><span>Measure |0⟩</span><strong>{(alpha*alpha*100).toFixed(1)}%</strong><div className="bar"><i style={{width:alpha*alpha*100+'%'}}/></div></div><div><span>Measure |1⟩</span><strong>{(beta*beta*100).toFixed(1)}%</strong><div className="bar"><i style={{width:beta*beta*100+'%'}}/></div></div></div></div>}
  </div>
}
