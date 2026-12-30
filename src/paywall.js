/* ===== Ecranul de abonament Premium =====
   Anual (120 lei) evidențiat și ales din start, lunar (15,99 lei). Premium = fără reclame + plan de familie.
   Apare doar unde plățile sunt pornite (deocamdată site-ul de test). */
var PAY={plan:'y'};
var PAY_WHY={fam:'Planul de familie e inclus în Premium.',ads:'Cu Premium nu mai vezi nicio reclamă.'};
function payOn(){return typeof acctSubOn==='function'&&acctSubOn();}
function payHtml(why){
  var y=PAY.plan==='y';
  var card=function(k,on,badge,title,price,per,fun){
    return '<button type="button" class="paycard'+(on?' on':'')+'" data-pay="pick" data-k="'+k+'" aria-pressed="'+on+'">'+
      (badge?'<span class="paybadge">'+badge+'</span>':'')+
      '<span class="payrow"><span class="payradio" aria-hidden="true"></span><b>'+title+'</b><span class="payprice">'+price+'</span></span>'+
      '<span class="payper">'+per+'</span><span class="payfun">'+fun+'</span></button>';};
  return '<div class="paybox" role="document">'+
    '<button type="button" class="payx" data-pay="no" aria-label="Închide">×</button>'+
    (typeof mascImg==='function'?'<div class="paymasc">'+mascImg('jump')+'</div>':'')+
    '<h2 class="payh">CosmoBite Premium</h2>'+
    (why&&PAY_WHY[why]?'<p class="paywhy">'+PAY_WHY[why]+'</p>':'')+
    '<ul class="payben"><li>Fără reclame, niciodată</li><li>Plan de familie: până la 8 persoane, același plan și aceeași listă de cumpărături</li><li>Anulezi oricând, din cont</li></ul>'+
    card('y',y,'Cea mai bună alegere','Anual','120 lei / an','10 lei pe lună · economisești 72 lei','Mai puțin decât o cafea la cafenea, o dată pe lună.')+
    card('m',!y,'','Lunar','15,99 lei / lună','Plătești lună de lună','Cam cât o cafea și un covrig.')+
    '<button type="button" class="btn paygo" data-pay="go">'+(y?'Continuă cu planul anual':'Continuă cu planul lunar')+'</button>'+
    '<p class="payfine">Abonamentul se reînnoiește automat la același preț până îl anulezi. Anulezi oricând din Cont → Gestionează abonamentul, iar Premium rămâne activ până la sfârșitul perioadei plătite. Plata se face pe pagina securizată Stripe.</p>'+
    '<button type="button" class="adno" data-pay="no">Nu acum</button></div>';
}
function payOpen(why){
  if(!payOn())return;
  if(!ACCT.user){ACCT.msg='Creează un cont gratuit, apoi poți trece la Premium.';if(typeof acctOpen==='function')acctOpen();return;}
  if(typeof acctSubActive==='function'&&acctSubActive()){if(typeof toast==='function')toast('Ai deja Premium activ.');return;}
  var old=document.getElementById('payOv');if(old)old.remove();
  PAY.plan='y';PAY.why=why||'';
  var o=document.createElement('div');o.id='payOv';o.className='adov payov';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','CosmoBite Premium');
  o.innerHTML=payHtml(PAY.why);document.body.appendChild(o);
  o.addEventListener('click',function(e){
    if(e.target===o){o.remove();return;}
    var t=e.target.closest('[data-pay]');if(!t)return;
    var a=t.dataset.pay;
    if(a==='no'){o.remove();return;}
    if(a==='pick'){PAY.plan=t.dataset.k;o.innerHTML=payHtml(PAY.why);return;}
    if(a==='go'){t.disabled=true;t.textContent='Se deschide pagina de plată…';
      var done=function(){var b=o.querySelector('.paygo');if(b&&!ACCT.subBusy){o.remove();}};
      acctSubBuy(PAY.plan==='y'?SUB_PRICES.y:SUB_PRICES.m);setTimeout(done,8000);}
  });
}
/* butonul Înapoi de pe pagina Stripe: închide ecranul rămas deschis */
window.addEventListener('pageshow',function(ev){if(ev.persisted){var o=document.getElementById('payOv');if(o)o.remove();}});

(function(){var en={'Planul de familie e inclus în Premium.':'The family plan is included in Premium.','Cu Premium nu mai vezi nicio reclamă.':'With Premium you never see ads.','Închide':'Close','Fără reclame, niciodată':'No ads, ever','Plan de familie: până la 8 persoane, același plan și aceeași listă de cumpărături':'Family plan: up to 8 people, the same plan and the same shopping list','Anulezi oricând, din cont':'Cancel anytime, from your account','Cea mai bună alegere':'Best value','Anual':'Yearly','120 lei / an':'120 lei / year','10 lei pe lună · economisești 72 lei':'10 lei a month · save 72 lei','Mai puțin decât o cafea la cafenea, o dată pe lună.':'Less than one café coffee, once a month.','Lunar':'Monthly','15,99 lei / lună':'15.99 lei / month','Plătești lună de lună':'Pay month by month','Cam cât o cafea și un covrig.':'About a coffee and a pretzel.','Continuă cu planul anual':'Continue with yearly','Continuă cu planul lunar':'Continue with monthly','Abonamentul se reînnoiește automat la același preț până îl anulezi. Anulezi oricând din Cont → Gestionează abonamentul, iar Premium rămâne activ până la sfârșitul perioadei plătite. Plata se face pe pagina securizată Stripe.':'Your subscription renews automatically at the same price until you cancel. Cancel anytime from Account → Manage subscription; Premium stays active until the end of the paid period. Payment happens on the secure Stripe page.','Nu acum':'Not now','Creează un cont gratuit, apoi poți trece la Premium.':'Create a free account, then you can go Premium.','Ai deja Premium activ.':'You already have Premium.','Vezi Premium':'See Premium','Inclus în Premium.':'Included in Premium.','Planul de familie e inclus în Premium. Doar membrii unei familii cu Premium activ pot salva planul.':'The family plan is included in Premium. Only members of a family with active Premium can save the plan.','Familia aceasta nu are Premium activ. Cel care plătește abonamentul trebuie să-l reînnoiască.':'This family has no active Premium. The person paying for it needs to renew it.','Fără reclame și plan de familie.':'No ads and a family plan.','Ai un abonament Premium care se reînnoiește. Anulează-l întâi din „Gestionează abonamentul”, apoi poți șterge contul.':'You have a Premium subscription that renews. Cancel it first from “Manage subscription”, then you can delete your account.'};
var pt={'Planul de familie e inclus în Premium.':'O plano familiar está incluído no Premium.','Cu Premium nu mai vezi nicio reclamă.':'Com Premium não vê nenhum anúncio.','Închide':'Fechar','Fără reclame, niciodată':'Sem anúncios, nunca','Plan de familie: până la 8 persoane, același plan și aceeași listă de cumpărături':'Plano familiar: até 8 pessoas, o mesmo plano e a mesma lista de compras','Anulezi oricând, din cont':'Cancele quando quiser, na sua conta','Cea mai bună alegere':'Melhor escolha','Anual':'Anual','120 lei / an':'120 lei / ano','10 lei pe lună · economisești 72 lei':'10 lei por mês · poupa 72 lei','Mai puțin decât o cafea la cafenea, o dată pe lună.':'Menos do que um café na pastelaria, uma vez por mês.','Lunar':'Mensal','15,99 lei / lună':'15,99 lei / mês','Plătești lună de lună':'Paga mês a mês','Cam cât o cafea și un covrig.':'Mais ou menos um café e um pretzel.','Continuă cu planul anual':'Continuar com o anual','Continuă cu planul lunar':'Continuar com o mensal','Abonamentul se reînnoiește automat la același preț până îl anulezi. Anulezi oricând din Cont → Gestionează abonamentul, iar Premium rămâne activ până la sfârșitul perioadei plătite. Plata se face pe pagina securizată Stripe.':'A assinatura renova-se automaticamente ao mesmo preço até a cancelar. Cancele quando quiser em Conta → Gerir assinatura; o Premium fica ativo até ao fim do período pago. O pagamento é feito na página segura da Stripe.','Nu acum':'Agora não','Creează un cont gratuit, apoi poți trece la Premium.':'Crie uma conta gratuita e depois pode passar a Premium.','Ai deja Premium activ.':'Já tem o Premium ativo.','Vezi Premium':'Ver Premium','Inclus în Premium.':'Incluído no Premium.','Planul de familie e inclus în Premium. Doar membrii unei familii cu Premium activ pot salva planul.':'O plano familiar está incluído no Premium. Só os membros de uma família com Premium ativo podem guardar o plano.','Familia aceasta nu are Premium activ. Cel care plătește abonamentul trebuie să-l reînnoiască.':'Esta família não tem Premium ativo. Quem paga a assinatura tem de a renovar.','Fără reclame și plan de familie.':'Sem anúncios e plano familiar.','Ai un abonament Premium care se reînnoiește. Anulează-l întâi din „Gestionează abonamentul”, apoi poți șterge contul.':'Tem uma assinatura Premium que se renova. Cancele-a primeiro em “Gerir assinatura” e depois pode apagar a conta.'};
function add(){var ch=false;if(typeof EN_UI!=='undefined')Object.keys(en).forEach(function(k){if(!(k in EN_UI)){EN_UI[k]=en[k];ch=true;}});if(typeof PT_UI!=='undefined')Object.keys(pt).forEach(function(k){if(!(k in PT_UI)){PT_UI[k]=pt[k];ch=true;}});if(ch&&typeof _dc!=='undefined')_dc={};}
add();setTimeout(add,0);setTimeout(add,1500);})();
