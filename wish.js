function rank(id){return id<6?3:(id<10||id>=14)?4:5}
function tone(id){return ['#93dcff','#d196ff','#ffdb77'][rank(id)-3]}
function rating(id){return '<span class="rating" style="color:'+tone(id)+'">'+'★'.repeat(rank(id))+'</span>'}
function summon(n){
 const reveal=()=>n===1?next():batch()
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return reveal()
 const best=queue.reduce((x,y)=>rank(x)>=rank(y)?x:y)
 const tier=rank(best)
 box.dataset.tier=tier
 box.style.setProperty('--tone',tone(best))
 const logo=tier===5?document.querySelector('header svg').outerHTML:'<span>☾</span>'
 const finale=tier===3?'':'<div class="orbit"></div><div class="orbit inner"></div><div class="crest">'+logo+rating(best)+'</div>'
 box.classList.add('flight')
 const rays=Array.from({length:tier===3?24:115},(_,i)=>'<div class="dust" style="--dir:'+i*137.5+'deg;--delay:-'+Math.random()*1.6+'s"></div>').join('')
 const stars=queue.map((id,i)=>'<div class="wish" style="color:'+tone(id)+';--angle:'+(n===1?33:15+i*36)+'deg;--offset:'+(n===1?0:-22)+'vmin">✦</div>').join('')
 show('<div aria-hidden="true">'+rays+finale+stars+'</div><small>Invocación astral　×'+n+'</small><button>Saltar　››</button>')
 const skip=a.querySelector('button')
 const timer=setTimeout(finish,[1550,3550,4700][tier-3])
 function finish(e){
 e?.preventDefault()
 clearTimeout(timer)
 box.removeEventListener('cancel',finish)
 box.classList.remove('flight')
 reveal()
 box.querySelector('.close').focus()
 }
 box.addEventListener('cancel',finish)
 skip.onclick=finish
 skip.focus()
}
