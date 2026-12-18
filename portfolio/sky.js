const canvas=document.querySelector('#sky'),brush=canvas.getContext('2d'),toggle=document.querySelector('#switch')
let sunset=false
function landscape(){
 const mobile=innerWidth<=760
 const w=canvas.width=Math.round(canvas.clientWidth/(mobile?1.6:2.35)),h=canvas.height=Math.round(canvas.clientHeight/(mobile?1.6:2.35))
 let seed=1298
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const {round:R,floor:F,sin,abs,max,min}=Math
 const col=(a,b)=>sunset?b:a
 const rect=(x,y,a,b,color)=>{brush.fillStyle=color;brush.fillRect(R(x),R(y),R(a),R(b))}
 const grad=(y,end,colors)=>{let g=brush.createLinearGradient(0,y,0,end);colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g}
 const H=R(mobile?min(h*.44,w*.85):h),lake=R(h-H*.235),mx=R(w*(mobile?.69:.746)),my=R(lake-H*.414),rad=R(H*.128)
 rect(0,0,w,lake,grad(lake-H*.79,lake,col(['#0a0919','#20174a','#533d94','#bf83dc','#ffabb8'],['#130d26','#522348','#b44966','#ff8252','#ffdc8d'])))
 for(let i=0;i<w*h/198;i++){
 let x=F(rand()*w),y=F(rand()*lake),s=rand()
 rect(x,y,1,1,'rgba(255,239,248,'+(.19+rand()*.76)+')')
 if(s>.965){rect(x-1,y,3,1,'#fff4efaa');rect(x,y-2,1,5,'#fffaff88')}
 }
 const halo=brush.createRadialGradient(mx,my,0,mx,my,rad*2.55)
 halo.addColorStop(0,'#fff8feab');halo.addColorStop(.4,col('#dfa8ff87','#ffb34199'));halo.addColorStop(1,'#ffc7ed00')
 rect(mx-rad*3,my-rad*3,rad*6,rad*6,halo)
 for(let y=-rad;y<=rad;y++){
 let d=R(Math.sqrt(rad*rad-y*y))
 rect(mx-d,my+y,2*d+1,1,grad(my-rad,my+rad,col(['#fffaff','#ffeaff','#deb7ff'],['#fffce0','#fff3ac','#ffae52'])))
 }
 if(!sunset)for(let i=0;i<32;i++){
 let x=R((rand()-.5)*rad*1.65),y=R((rand()-.5)*rad*1.65)
 if(x*x+y*y<rad*rad*.68)rect(mx+x,my+y,1+rand()*rad*.16,1+rand()*rad*.1,'#b686dc26')
 }
 for(let i=0;i<3;i++){
 let x=R(w*[.51,.88,.6][i]),y=my-H*[.04,.18,.2][i]
 for(let j=0;j<H*.115;j++)rect(x+j,y-j*.48,1,1,'rgba(255,234,244,'+max(0,.95-j/(H*.115))+')')
 }
 for(let i=0;i<24;i++){
 let x=rand()*w,y=my+(.04+rand()*.3)*H
 for(let j=0;j<9;j++)rect(x+rand()*H*.19,y-rand()*H*.028,rand()*H*.19,1+rand()*2,col('#ffc2ef35','#ffe68a3d'))
 }
 function pine(x,y,size,c){
 rect(x-1,y-size,2,size,c)
 for(let i=1;i<size;i++){
 let span=(.04+i/size*.17)*size*(.38+.62*((i%max(3,F(size/7)))/max(3,F(size/7))))*(.6+rand()*.6)
 if(i<size*.1)span*=i/(size*.1)
 rect(x-span,y-size+i,span*2+1,1,c)
 }
 }
 function ridge(points,color,lit,trees){
 let j=1,rough=0
 for(let x=0;x<w;x++){
 let u=x/w
 if(u>points[j][0])j++
 let [a,b]=points[j-1],[c,d]=points[j]
 rough=rough*.84+rand()*1.9-.95
 let y=R(lake-H*(b+(d-b)*(u-a)/(c-a))+rough+sin(x*.23)*1.3+sin(x*.71)*.63)
 rect(x,y,1,lake-y+1,color)
 if(lit&&d>b){let t=rand()*.066*H;for(let n=0;n<t;n++)rect(x-n,y+n*1.38,1,2,lit)}
 if(trees&&rand()<.51)pine(x,y+2,3+rand()*trees,color)
 }
 }
 ridge([[0,.2],[.42,.28],[.5,.19],[.59,.32],[.64,.24],[.67,.26],[.75,.13],[.86,.28],[.9,.24],[1,.37]],col('#6651a0','#a14360'),col('#bc8ad4','#f58469'))
 ridge([[0,.28],[.38,.19],[.49,.29],[.56,.18],[.6,.21],[.7,.09],[.79,.16],[.82,.12],[.94,.31],[1,.23]],col('#3e3376','#682c50'),col('#8164ad','#c4595e'))
 ridge([[0,.11],[.45,.2],[.59,.085],[.69,.04],[.8,.07],[.95,.18],[1,.14]],col('#26204e','#441e3b'),null,6)
 ridge([[0,.13],[.5,.08],[.66,.01],[.76,.003],[.88,.05],[1,.13]],'#141331',null,9)
 rect(0,lake,w,h-lake,grad(lake,h,[col('#8668bb','#ff9567'),col('#39316b','#652444'),'#0b0b1b']))
 for(let i=0;i<w*1.6;i++){
 let y=rand()*(h-lake),x=rand()*w
 rect(x,lake+y,rand()*H*.1+1,1,rand()<.5?'#0b092c55':'#ffbfd526')
 }
 for(let i=0;i<180;i++){
 let y=rand()*(h-lake),span=rad*(.85+y/H*2)
 rect(mx+(rand()-rand())*span-4,lake+y,1+rand()*H*.061,1,col('#ffdaffaa','#ffe588bb'))
 }
 function shore(side,extent,base,trees){
 for(let x=0;x<w*extent;x++){
 let u=x/(w*extent),px=side?w-1-x:x,y=R(lake+H*(base+.075*u**3)+sin(x*.13)*1.5)
 rect(px,y,1,h-y,'#090a16')
 if(rand()<.17)pine(px,y+3,H*(.04+rand()*trees*(1-u)**1.5),'#090a16')
 }
 }
 shore(0,.57,.065,.37);shore(1,.18,.036,.39)
 const x=R(w*(mobile?.41:.607)),y=lake+R(H*.042),s=max(1,R(H/265))
 rect(x-36*s,y,67*s,3*s,'#100c23')
 for(let i=0;i<24;i++)pine(x-(18+rand()*48)*s,y,(10+rand()*35)*s,'#100c23')
 rect(x-14*s,y-12*s,28*s,13*s,'#21142a')
 rect(x+6*s,y-23*s,3*s,12*s,'#110e23')
 for(let i=0;i<12;i++)rect(x-(i+5)*s,y-(23-i)*s,(i*2+10)*s,s,'#120c21')
 for(let j of [-10,-6,4,8]){rect(x+j*s,y-9*s,3*s,5*s,'#ffb154');rect(x+j*s,y-8*s,2*s,3*s,'#fff4b4')}
 for(let i=0;i<30;i++)rect(x+(rand()-.5)*s*19,y+4*s+rand()*H*.08,rand()*5,1,'#ffae6799')
 for(let side of [0,1])for(let i=0;i<18;i++){
 let u=rand()*.119;pine((side?1-u:u)*w,h-H*.05,H*(.24+rand()*.6)*(1-u*5),'#090915')
 }
}
toggle.onclick=()=>{sunset=!sunset;document.documentElement.classList.toggle('sunset',sunset);let title=sunset?'Moonlight':'Sunset';toggle.querySelector('span').textContent=title;toggle.setAttribute('aria-label','Switch to '+title);landscape()}
new ResizeObserver(landscape).observe(canvas)
