/* رسومات الصفحة: نفس لوحة «Container» ونفس أشكال الريلز، مرسومة بالكود */
var ART=(function(){
'use strict';
var G='#2f5d62',Y='#d9a441',O='#b5472a',K='#1d2b2c',W='#fffdf8',Q='#f6f1e7',SEA='#234a4e',SK='#e7b58c',GR='#7d9a6a';
function g(x,y,s,r,c,a){return '<g transform="translate('+x+' '+y+') rotate('+(r||0)+') scale('+s+')" '+(a||'')+'>'+c+'</g>'}
function R(x,y,w,h,r,f,sw){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+K+'" stroke-width="'+(sw==null?6:sw*.6)+'"/>'}
function C(x,y,r,f,sw){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+K+'" stroke-width="'+(sw==null?6:sw*.6)+'"/>'}
function L(d,c,w,f){return '<path d="'+d+'" fill="'+(f||'none')+'" stroke="'+(c||K)+'" stroke-width="'+(w||6)+'" stroke-linecap="round" stroke-linejoin="round"/>'}
function flip(c){return '<g transform="scale(-1 1)">'+c+'</g>'}
function eyes(m,lid){
  function e(x){
    if(m==='dead')return L('M'+(x-22)+' 48l44 44M'+(x+22)+' 48l-44 44',K,8);
    var r=m==='scared'?36:30,px=m==='look'?-10:0,py=m==='look'?6:0;
    return '<g transform="translate('+x+' 70)"><g class="blink">'+C(0,0,r,W,8)+'<circle cx="'+px+'" cy="'+py+'" r="'+(m==='scared'?10:15)+'" fill="'+K+'"/>'+(m==='proud'?'<path d="M-34 -6h68v-34h-68z" fill="'+lid+'"/>'+L('M-32 -5h64',K,5):'')+'</g></g>';
  }
  var mo={proud:'M-34 122q34 34 68 0',look:'M-22 128h44',scared:'M-36 134q12-18 24 0t24 0t24 0',dead:'M-28 136q28-24 56 0'}[m];
  return e(-62)+e(62)+L(mo,K,6);
}
/* البطل: طرد له وجه. 260×190 حول الصفر */
function parcel(m){
  return R(-130,-95,260,190,14,Y,10)+'<path d="M-26 -92h52v34l-13 -9l-13 9l-13 -9l-13 9z" fill="'+W+'" stroke="'+K+'" stroke-width="4" stroke-linejoin="round"/>'
   +(m==='scared'||m==='dead'?L('M130 -40L96 -26L112 -4L84 14',K,5)+L('M-130 40L-104 52L-112 74',K,5):'')
   +g(0,-72,.92,0,eyes(m,Y));
}
function cont(n){var cs=[Y,W,G,Q],s='';n.forEach(function(k,r){for(var i=0;i<k;i++){var x=-190+i*92,y=-68-r*58;s+=R(x,y,90,56,5,cs[(i*3+r*2)%4],8)+L('M'+(x+22)+' '+(y+12)+'v32M'+(x+44)+' '+(y+12)+'v32M'+(x+66)+' '+(y+12)+'v32',K,3)}});return s}
/* بضاعة سائبة (قمح، فحم…) لأن شروط البحر ليست للحاويات */
function bulk(){return [-190,-6].map(function(x){return L('M'+(x+8)+' -44Q'+(x+88)+' -150 '+(x+170)+' -44Z',K,6,'#e3bf72')+R(x,-48,178,38,6,G,8)}).join('')}
function ship(m,kind){
  return R(238,-236,48,60,6,O,9)+R(196,-186,104,182,10,W,10)+R(180,-196,134,34,8,Y,9)
   +[0,1].map(function(i){return R(214+i*38,-138,26,26,4,G,6)+R(214+i*38,-92,26,26,4,G,6)}).join('')
   +(kind==='bulk'?bulk():cont([4,4]))
   +L('M-350 -12H318L292 190H-232Q-300 130 -350 -12Z',K,7,O)+L('M-262 128Q-240 160 -226 172H294',W,14)+g(-40,2,.86,0,eyes(m||'proud',O));
}
function truck(){ /* الأرض عند y=0، متجه لليسار */
  return R(-84,-66,250,24,6,G,9)+L('M-90 -30V-128H-134Q-150 -128 -156 -112L-172 -74V-30Z',K,6,O)+L('M-106 -78V-112H-130L-146 -78Z',K,4,W)
   +R(-176,-42,342,16,6,K,0)+C(-174,-44,7,Y,5)+[-128,30,112].map(function(x){return C(x,-22,24,K,0)+C(x,-22,11,W,0)}).join('');
}
function man(o){
  var jac=o.jac,m=o.m||'proud';
  return L('M-120 150V20Q-120 -60 0 -60Q120 -60 120 20V150Z',K,7,jac)+L('M0 -30V150',K,4)+C(16,20,6,W,3)+C(16,70,6,W,3)
   +L('M0 -50Q-26 -50 -34 -62L0 -34L34 -62Q26 -50 0 -50Z',K,4,W)+C(0,-140,84,SK,11)+g(0,-196,.86,0,eyes(m,SK))
   +(o.hat==='helmet'?L('M-88 -170Q-90 -256 0 -256Q90 -256 88 -170Q0 -192 -88 -170Z',K,6,O)+R(-92,-184,184,26,13,O,8)
     :L('M-86 -152Q-100 -236 -20 -232Q20 -254 60 -222Q98 -200 86 -150Q66 -196 10 -190Q-60 -190 -86 -152Z',K,6,K))
   +(o.arm?L('M108 20Q170 -10 176 -80',K,46)+L('M108 20Q170 -10 176 -80',jac,34)+C(178,-92,24,SK,8):'');
}
function factory(){return L('M-150 0V-150L-90 -190V-150L-30 -190V-150L30 -190V-150L150 -150V0Z',K,6,G)+R(84,-236,34,90,4,O,9)+[-120,-60,0].map(function(x){return R(x,-116,40,34,4,W,5)}).join('')+R(62,-76,64,76,4,Y,8)}
function shop(){return R(-130,-170,260,170,8,W,10)+R(-100,-100,90,60,6,'#cfe0dc',7)+R(26,-104,70,104,6,G,8)+C(82,-50,5,Y,3)
  +[0,1,2,3,4].map(function(i){return '<path d="M'+(-145+i*58)+' -178h58v34a29 24 0 0 1 -58 0z" fill="'+(i%2?W:Y)+'" stroke="'+K+'" stroke-width="5"/>'}).join('')}
function house(){return R(-105,-130,210,130,6,W,10)+L('M-130 -126L0 -220L130 -126Z',K,6,O)+R(-28,-84,56,84,6,G,8)+C(14,-40,4,Y,3)+R(-86,-96,40,40,4,'#cfe0dc',6)+R(48,-96,40,40,4,'#cfe0dc',6)}
function crane(){return R(-14,-190,28,190,4,O,9)+L('M-110 -170H120M-14 -190L-90 -170M14 -190L100 -170',K,8)+L('M-84 -170V-110',K,4)+R(-110,-110,52,34,4,Y,7)}
function customs(){return R(-76,-128,152,128,6,Q,9)+R(-92,-146,184,28,6,K,0)+R(-52,-92,104,40,4,'#cfe0dc',7)+L('M-22 -28L-6 -12L24 -42',G,9)}
function barrier(){return R(-16,-78,32,78,6,G,7)+g(0,-62,1,-68,R(-12,-12,190,24,9,W,6)+[0,1,2,3].map(function(i){return '<path d="M'+(22+i*42)+' -9h18l-11 18h-18z" fill="'+O+'"/>'}).join(''))+C(0,-62,13,Y,6)}
function tree(){return R(-7,-34,14,34,3,'#8a5a3a',5)+C(0,-62,36,GR,7)}
function cloud(){return L('M-60 20Q-92 16 -84 -12Q-74 -36 -46 -26Q-32 -58 4 -46Q34 -60 48 -28Q84 -30 80 0Q78 22 52 20Z',K,4,W)}
function waves(x0,x1,y,h,c){var d='M'+x0+' '+(y+h)+'V'+y,s=60,x=x0,i=0;for(;x<x1;x+=s,i++)d+='q'+(s/2)+' '+(i%2?14:-14)+' '+s+' 0';return L(d+'V'+(y+h)+'Z',K,5,c||SEA)}
function flag(c){return L('M0 0V-250',K,9)+L('M4 -246H96L74 -218L96 -190H4Z',K,5,c)}
function rays(cx,cy,c){var s='';for(var i=0;i<14;i++){var a=i*Math.PI/7,b=a+.22;s+='<path d="M'+cx+' '+cy+'L'+(cx+1800*Math.cos(a)).toFixed(0)+' '+(cy+1800*Math.sin(a)).toFixed(0)+'L'+(cx+1800*Math.cos(b)).toFixed(0)+' '+(cy+1800*Math.sin(b)).toFixed(0)+'Z" fill="'+c+'"/>'}return s}
return {G:G,Y:Y,O:O,K:K,W:W,Q:Q,GR:GR,g:g,R:R,C:C,L:L,flip:flip,parcel:parcel,ship:ship,truck:truck,man:man,factory:factory,shop:shop,house:house,crane:crane,customs:customs,barrier:barrier,tree:tree,cloud:cloud,waves:waves,flag:flag,rays:rays};
})();
