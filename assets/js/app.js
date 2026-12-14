(function(){
'use strict';
var C=window.WK_CONFIG,P=window.WK_PRODUCTS,S=window.WK_SETS;
var CAT={};P.concat(S).forEach(function(x){CAT[x.id]=x;});
var KEY='wk-choice-v1',state={};
try{state=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(e){state={};}
Object.keys(state).forEach(function(k){if(!CAT[k]||!(state[k]>0))delete state[k];});
var yen=function(n){return n.toLocaleString('ja-JP');};
var $=function(id){return document.getElementById(id);};
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.textContent=h;return e;}
function qtyCtl(id,ctx){
  var w=el('div','qty');
  var m=el('button',null,'−');m.type='button';m.setAttribute('aria-label',CAT[id].name+'を1つ減らす');
  var n=el('span','qty-n',String(state[id]||0));n.setAttribute('data-q',id);
  var p=el('button',null,'＋');p.type='button';p.setAttribute('aria-label',CAT[id].name+'を1つ増やす');
  m.setAttribute('data-fk',ctx+id+'m');p.setAttribute('data-fk',ctx+id+'p');m.onclick=function(){change(id,-1,ctx+id+'m');};p.onclick=function(){change(id,1,ctx+id+'p');};
  w.append(m,n,p);return w;}
function change(id,d,fk){var q=Math.max(0,Math.min(20,(state[id]||0)+d));if(q)state[id]=q;else delete state[id];save();render();var t=document.querySelector('[data-fk="'+(fk&&q?fk:'a'+id)+'"]')||document.querySelector('[data-add="'+id+'"]');if(t)t.focus();}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}
function hasSet(){return Object.keys(state).some(function(k){return CAT[k].items;});}
function total(){return Object.keys(state).reduce(function(s,k){return s+CAT[k].price*state[k];},0);}
function priceHtml(x){var s=el('p','card-price',yen(x.price)+'円');s.append(el('small',null,'（税込）'));if(x.provisional)s.append(el('span','tag','仮'));return s;}
function buildGrid(){var g=$('product-grid');P.forEach(function(x){
  var li=el('li','card');var ph;if(x.img){ph=el('img','card-img');ph.src='assets/img/'+x.img;ph.alt=x.name+'（しつらえの写真から切り出した仮の写真）';ph.width=400;ph.height=400;ph.loading='lazy';}else{ph=el('div','ph','写真準備中');ph.setAttribute('role','img');ph.setAttribute('aria-label',x.name+'の写真は準備中です');}
  li.setAttribute('data-card',x.id);li.append(ph,el('p','card-name',x.name));
  var meta=[x.code,x.size].filter(Boolean).join(' ／ ');if(x.note)li.append(el('p','card-meta','内容：'+x.note));if(meta)li.append(el('p','card-meta card-code',meta));
  li.append(priceHtml(x));
  var slot=el('div');slot.setAttribute('data-slot',x.id);li.append(slot);g.append(li);});}
function buildSets(){var g=$('set-grid');S.forEach(function(x){
  var feat=x.id===C.featuredSetId;var li=el(feat?'div':'li','set'+(feat?' set--feature':''));li.setAttribute('data-card',x.id);var im=el('img');im.src='assets/img/'+x.img;im.alt=x.name+'の写真';im.width=720;im.height=480;im.loading='lazy';
  var b=el('div');b.append(el('p','set-no',x.no),el('p','set-name',x.name),el('p','set-sub',x.sub),
    el('p','set-meta',x.count+'：'+x.items),priceHtml(x),el('p','set-bonus','特典：野﨑洋光の本（仮）'));
  var slot=el('div');slot.setAttribute('data-slot',x.id);b.append(slot);li.append(im,b);if(feat)$('featured').append(li);else g.append(li);});
  var d=document.querySelector('.more-sets summary');if(d)d.textContent='ほかのおすすめセット（'+g.children.length+'）';}
function slot(id){return document.querySelector('[data-slot="'+id+'"]');}
function renderSlots(){var md=document.querySelector('.more-sets');if(md&&S.some(function(x){return x.id!==C.featuredSetId&&state[x.id];}))md.open=true;document.querySelectorAll('[data-card]').forEach(function(e){e.classList.toggle('is-sel',!!state[e.getAttribute('data-card')]);});Object.keys(CAT).forEach(function(id){var s=slot(id);if(!s)return;s.textContent='';
  if(state[id]){s.append(qtyCtl(id,'s'));}else{var b=el('button','btn btn-add',CAT[id].items?'このセットを選ぶ':'選ぶ');b.type='button';
    b.setAttribute('aria-label',CAT[id].name+'を選ぶ');b.setAttribute('data-add',id);b.onclick=function(){change(id,1,'s'+id+'p');};s.append(b);}});}
function renderCart(){var c=$('cart-body');c.textContent='';var ids=Object.keys(state);
  if(!ids.length){c.append(el('p','cart-empty','まだ選んでいません。'));}
  ids.forEach(function(id){var x=CAT[id];var r=el('div','cart-line');r.append(el('span','cl-name',x.name+(x.provisional?'（仮価格）':'')),el('span','cl-price',yen(x.price*state[id])+'円'),qtyCtl(id,'c'));c.append(r);});
  if(hasSet()){var r2=el('div','cart-line');r2.append(el('span','cl-name','特典：野﨑洋光の本（仮）'),el('span','cl-price','0円'));c.append(r2);}
  var t=total();var sum=el('div','cart-sum');sum.append(el('span',null,'合計（税込）'),el('span',null,yen(t)+'円'));c.append(sum);
  if(t>=C.threshold){var pk=el('div','cart-perk');pk.innerHTML='<b>特典のご案内（仮）</b><br>野﨑洋光の手書きレシピを同封します。送料は無料です。';c.append(pk);}}
function renderBar(){var t=total(),done=t>=C.threshold;$('b-total').textContent=yen(t);
  $('b-fill').style.width=Math.min(100,t/C.threshold*100)+'%';$('budget').classList.toggle('done',done);
  $('b-msg').textContent=done?'手書きレシピと送料無料をご案内します':'あと '+yen(C.threshold-t)+' 円で、手書きレシピと送料無料';
  var n=Object.keys(state).reduce(function(s,k){return s+state[k];},0);$('head-count').textContent=n?String(n):'';
  $('checkout').disabled=!n;$('b-go').textContent=n?'カートを見る（'+n+'）':'カートを見る';}
function render(){renderSlots();renderCart();renderBar();}
function lines(){var L=[];Object.keys(state).forEach(function(id){L.push({v:CAT[id].variantId,q:state[id]});});
  if(hasSet()&&C.bookVariantId)L.push({v:C.bookVariantId,q:1});return L;}
function checkout(){var err=$('cart-err');err.hidden=true;
  var L=lines();var ready=C.storeDomain&&L.length&&L.every(function(l){return l.v>0;})&&!(hasSet()&&!C.bookVariantId);
  if(!ready){$('cart-demo').hidden=false;return;}
  $('cart-demo').hidden=true;$('checkout').disabled=true;
  var url='https://'+C.storeDomain+'/api/'+C.apiVersion+'/graphql.json';
  var h={'Content-Type':'application/json'};if(C.storefrontToken)h['X-Shopify-Storefront-Access-Token']=C.storefrontToken;
  var q='mutation($i:CartInput!){cartCreate(input:$i){cart{checkoutUrl}userErrors{message}}}';
  var input={lines:L.map(function(l){return{merchandiseId:'gid://shopify/ProductVariant/'+l.v,quantity:l.q};}),
    attributes:total()>=C.threshold?[{key:'特典',value:'手書きレシピ・送料無料'}]:[]};
  fetch(url,{method:'POST',headers:h,body:JSON.stringify({query:q,variables:{i:input}})}).then(function(r){return r.json();}).then(function(j){
    var cc=j.data&&j.data.cartCreate;if(cc&&cc.cart&&cc.cart.checkoutUrl){location.href=cc.cart.checkoutUrl;return;}throw new Error('x');
  }).catch(function(){ // 代わりの手：カートのパーマリンク
    location.href='https://'+C.storeDomain+'/cart/'+L.map(function(l){return l.v+':'+l.q;}).join(',');});}
document.querySelectorAll('[data-threshold]').forEach(function(e){e.textContent=yen(C.threshold);});
buildGrid();buildSets();$('checkout').onclick=checkout;render();
})();
