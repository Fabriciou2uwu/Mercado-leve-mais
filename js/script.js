var vds=document.querySelectorAll('.phone video'),sds=document.querySelectorAll('.sd');
sds.forEach(function(b){var v=b.parentNode.querySelector('video');b.onclick=function(){var on=v.muted;
vds.forEach(function(x){x.muted=true});sds.forEach(function(s){s.textContent='Ativar som';s.setAttribute('aria-pressed','false')});
if(on){v.muted=false;v.volume=1;v.play();b.textContent='Som ligado';b.setAttribute('aria-pressed','true')}}});
