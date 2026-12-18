const $=s=>document.querySelector(s);
const icons=name=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[name].map(([tag,attrs])=>'<'+tag+' '+Object.entries(attrs).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')+'</svg>';
document.querySelectorAll('[data-icon]').forEach(i=>i.outerHTML=icons(i.dataset.icon));
const edition={
  39:['渐收腿壳与低位电池舱','大腿向膝部渐收，胫壳上翻，肘座两侧收圆。TPU 领口延至 Z1200。','电池下移 2.46 mm，Orin 下移 55 mm。胸前相机退入 13 mm，麦克风只留声孔。','另测 48 步慢走，髋侧摆峰值 17.49 N·m。胸部侧推 20 N 时超差中止。'],
  38:['圆颈与腿部比例','面罩向两侧包覆，下颌收窄。颈部中段由 116.6 × 73.6 改为 97 × 84 mm。','大腿与小腿最宽横截面分别为 109.7 和 102.7 mm。小腿按两根连杆的高度分别收窄，抽样最小间距 2.13 mm。','沿用加强膝座和可换底垫，腿长、站距及电机轴位不变。'],
  37:['加强膝座与可换底垫','膝背板上延 44.46 mm，四点固定，双侧筋绕过安装孔。18 个抽样截面的抗弯指标均提高，承载能力待实测。','每脚 6 mm 可换橡胶垫配 2 mm TPU 衬层，四颗底面螺钉、限压套与双定位键。踝轴高度仍为 77 mm。','较 V36 增重 205 g，重心降低约 3 mm。仿真未覆盖橡胶受压、滑移与磨耗。'],
  36:['透光一体壳','头顶圆孔收边，颈腰采用 TPU 浅褶护套。双臂和胸前改为大面积透光壳。','肩、髋连接加宽，肘部加强片移到外侧。每侧小腿由三件合成一件，杆系抽样间隙最小 3.25 mm。','较 V35 增重 251 g，重心降低 0.78 mm。材料等级仍需承载试验确认。'],
  33:['圆润基线','圆角竖屏和弧形胸板，保留独立的雷达底座。','上臂、前臂的灯板与灯窗采用外置凸台。','肩、髋为平底支座，小腿后侧开放。'],
  34:['曲面嵌光','内屏后移 12 mm，烟透曲面从额头收至下颌，雷达围座融入后脑。','深度相机内收 20 mm，站立抽样未发现自遮挡。','四处臂灯改为随形透光窗，胸灯内嵌，电路板可拆。'],
  35:['关节包覆','沿用 V34 曲面脸与嵌光，肩、髋两侧削去外挑角，肘部增加护弧和套口。','膝内侧与大腿连成曲面，小腿新增 1.4 mm 可拆后罩。','肩座减重约 51 g／对，增加后罩等结构后，整机仍比 V33 轻约 28 g。']
};
const views={beauty:'上身',rest:'整机',face:'头肩',front33:'正面',side33:'侧面',back:'背面',crouch:'下蹲',stride:'迈步',frame:'骨架',transparent:'透视'};
const common=Object.keys(views);
Object.assign(views,{arm:'臂侧',shins:'小腿',crown:'头顶'});
const service={bracket:'背板',knee:'膝座',change:'换垫',tread:'足底'};
Object.assign(views,service);
let keys=common,lime=false;
const repo='https://github.com/liangziGit/YOUMI';
const local=location.protocol==='file:';
const path=(v,k)=>'media/'+v+'-'+(v>=36&&k==='beauty'&&lime?'lime':k)+'.webp';
const data=id=>versions.find(x=>x.v===Number(id));
const latest=versions.at(-1).v;
let a=versions.at(-2).v,b=latest,key='rest',overlay=false,pos=50;
const compact=matchMedia('(max-width:680px)');
function options(){
  for(const e of [$('#left'),$('#right')])e.innerHTML=versions.map(({v})=>'<option value="'+v+'">V'+v+(compact.matches?'':'　'+edition[v][0])+'</option>').join('');
  $('#left').value=a;$('#right').value=b;
}
function images(target){
  target.classList.toggle('over',overlay);
  target.style.setProperty('--pct',pos+'%');
  target.innerHTML=[a,b].map((v,i)=>'<div class="shot '+(key in service?'part':['face','beauty','arm','shins','crown'].includes(key)?'':'ground')+'"><img src="'+path(v,key)+'" alt="V'+v+' '+views[key]+'"><span class="tag">'+(i?'B':'A')+'  ·  V'+v+'</span></div>').join('')+
    (overlay?'<div class="split"><input type="range" min="0" max="100" value="'+pos+'" aria-label="叠图分界"><span>'+icons('MoveHorizontal')+'</span></div>':'');
  if(overlay)target.querySelector('input').oninput=e=>{
    pos=Number(e.target.value);
    for(const host of [$('#images'),$('#zoomImgs')]){
      host.style.setProperty('--pct',pos+'%');
      const input=host.querySelector('input');if(input)input.value=pos;
    }
  };
}
function selectView(k){
  key=k;
  $('#finishes').hidden=Math.max(a,b)<36;
  for(const swatch of document.querySelectorAll('#finishes button'))swatch.setAttribute('aria-pressed',(swatch.id==='lime')===lime);
  images($('#images'));
  for(const el of $('#views').children){
    const on=el.dataset.view===key;
    el.classList.toggle('on',on);el.setAttribute('aria-pressed',on);
  }
  if($('#zoom').open){
    images($('#zoomImgs'));
    $('.zfoot span').textContent=views[key]+'　'+(keys.indexOf(key)+1)+' / '+keys.length;
  }
}
function render(){
  keys=Math.min(a,b)>=35?[...common.slice(0,3),'crown','arm','shins',...common.slice(3)]:common;
  if(Math.min(a,b)>=36)keys=[...keys,...Object.keys(service)];
  if(!keys.includes(key))key=keys[0];
  options();
  for(const [n,on] of [['pair',!overlay],['overlay',overlay]]){
    $('#'+n).classList.toggle('on',on);$('#'+n).setAttribute('aria-pressed',on);
  }
  $('#views').innerHTML=keys.map(k=>'<button data-view="'+k+'"><img src="'+path(b,k)+'" alt="">'+views[k]+'</button>').join('');
  selectView(key);
  const rows=[['质量 · kg','mass',3],['重心高 · mm','center',2],['实体数','parts',0],['髋峰值 · N·m','hip',2],['髋余量 · %','margin',1]];
  $('#stats').innerHTML='<h2>参数对比</h2><table><thead><tr><th>设计估算</th><th>V'+a+'</th><th>V'+b+'</th><th>差值 B−A</th></tr></thead><tbody>'+rows.map(([name,k,d])=>{
    const x=data(a)[k],y=data(b)[k],delta=+(y.toFixed(d)-x.toFixed(d)).toFixed(d);
    return '<tr><td>'+name+'</td><td>'+x.toFixed(d)+'</td><td>'+y.toFixed(d)+'</td><td>'+(delta>0?'+':'')+delta.toFixed(d)+'</td></tr>';
  }).join('')+'</tbody></table>';
  const [title,...items]=edition[b];
  $('#details').innerHTML='<h2><span>V'+b+'</span>'+title+'</h2><ul>'+items.map(x=>'<li>'+x+'</li>').join('')+'</ul><p>平地负重 2 kg · 36 步 / 105 s<br>髋侧摆余量按仿真限幅计算，非热余量。</p><p class="warn">基线迈步与转向提前中止。'+(b>=35?'肘、膝局部间隙仅 0.29 / 0.25 mm，需试装。':'前伸、屈肘时手臂会遮挡部分视野。')+'</p>';
  $('#openFiles span').textContent='下载 V'+b+' 资料';
  $('#openFiles').href='#files-'+b;
}
for(const swatch of document.querySelectorAll('#finishes button'))swatch.onclick=()=>{
  lime=swatch.id==='lime';key='beauty';render();
};
$('#left').onchange=e=>{const n=+e.target.value;if(n===b)b=a;a=n;render()};
$('#right').onchange=e=>{const n=+e.target.value;if(n===a)a=b;b=n;render()};
$('#swap').onclick=()=>{[a,b]=[b,a];render()};
$('#pair').onclick=()=>{overlay=false;render()};
$('#overlay').onclick=()=>{overlay=true;render()};
$('#views').onclick=e=>{const t=e.target.closest('button');if(t)selectView(t.dataset.view)};
compact.onchange=options;
const dialog=$('#zoom');
$('#full').onclick=()=>{
  $('#zname').textContent='V'+a+'  /  V'+b+'　'+(overlay?'叠图':'并排');
  dialog.showModal();selectView(key);
};
$('#close').onclick=()=>dialog.close();
function step(n){selectView(keys[(keys.indexOf(key)+n+keys.length)%keys.length])}
$('#prev').onclick=()=>step(-1);
$('#next').onclick=()=>step(1);
dialog.onkeydown=e=>{
  if(e.target.tagName==='INPUT')return;
  if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);
};
dialog.onclose=()=>{$('#zoomImgs').replaceChildren();$('.on[data-view]').scrollIntoView({block:'nearest',inline:'nearest'})};
function links(v){
  const base=local?'../':'https://raw.githubusercontent.com/liangziGit/YOUMI/main/';
  const bom=base+'BOM/V'+v+'/',doc=base+'Documentation/V'+v+'/YOUMI_V'+v;
  const model=(v===33?repo+'/releases/download/v33/':base+'Models/V'+v+'/')+'YOUMI-v'+v+'-';
  return [...(v===39?[['胸腔剖面 · PNG','Image',base+'Documentation/V39/section.png'],['电机接口核对 · CSV','Table2',bom+'interface.csv']]:[]),...(v>=38?[['整机三视图 · PNG','Image',doc+'_views.png']]:[]),['结构报告 · PDF','FileText',doc+'.pdf'],['设计文档 · Word','FileText',doc+'.docx'],['整机 STEP','Box',model+'body.zip'],['试形分件 · STL','Layers',model+'fit.zip'],['电机位置 · CSV','Table2',bom+'motors26.csv'],['询价 BOM · CSV','Table2',bom+'RFQ.csv'],['仿真数据包','Activity',model+'simulation.zip'],['试形清单 · CSV','Table2',bom+'fit.csv']].map(([label,icon,url])=>'<a href="'+url+'" '+(local&&!url.startsWith('https:')?'download':'target="_blank" rel="noopener"')+'>'+icons(icon)+label+icons('ArrowDownToLine')+'</a>').join('');
}
function route(){
  const files=location.hash.startsWith('#files');
  $('#comparison').hidden=files;$('#downloads').hidden=!files;
  document.querySelectorAll('nav a').forEach(el=>el.classList.toggle('on',el.dataset.page===(files?'files':'compare')));
  if(files){
    const v=Number(location.hash.split('-')[1]);
    $('#count').textContent=versions.length+' 个版本';
    $('#library').innerHTML=versions.slice().reverse().sort((x,y)=>(y.v===v)-(x.v===v)).map(({v,mass,parts})=>'<article class="edition"><img src="'+path(v,'beauty')+'" alt="V'+v+'"><div><h2><small>V'+v+'</small>'+edition[v][0]+'</h2><p>'+mass.toFixed(3)+' kg · '+parts+' 个实体</p><p>'+edition[v][1]+'</p></div><div class="dl">'+links(v)+'</div></article>').join('');
  }
  window.scrollTo(0,0);
}
window.onhashchange=route;render();route();
