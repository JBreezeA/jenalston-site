(function(){
  var input=document.getElementById('q'),list=document.getElementById('search-results'),status=document.getElementById('search-status');
  if(!input||!list)return;
  var index=null;
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function terms(q){return q.toLowerCase().replace(/[^\w\s-]/g,' ').split(/\s+/).filter(function(t){return t.length>1&&['of','the','and','to','in','for','on','my','is','an','or','with'].indexOf(t)===-1;});}
  function count(text,t){var n=0,i=0;text=text.toLowerCase();while((i=text.indexOf(t,i))!==-1){n++;i+=t.length;}return n;}
  function snippet(item,ts){
    var text=item.description||'',low=(item.content||'').toLowerCase();
    if(!ts.some(function(t){return text.toLowerCase().indexOf(t)!==-1;})){
      for(var k=0;k<ts.length;k++){var at=low.indexOf(ts[k]);if(at!==-1){var start=Math.max(0,at-80);text=(start?'… ':'')+item.content.slice(start,start+220)+' …';break;}}
    }
    var out=esc(text);
    ts.forEach(function(t){out=out.replace(new RegExp('('+t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','gi'),'<mark>$1</mark>');});
    return out;
  }
  function run(q){
    var ts=terms(q);
    if(!ts.length){list.innerHTML='';status.textContent='Type a word or phrase to search the site.';return;}
    var phrase=q.toLowerCase().trim();
    var results=index.map(function(item){
      var title=(item.title||'').toLowerCase(),desc=(item.description||'').toLowerCase(),body=(item.content||'').toLowerCase(),score=0,all=true;
      ts.forEach(function(t){var s=count(title,t)*8+count(desc,t)*4+Math.min(count(body,t),10);if(!s)all=false;score+=s;});
      if(title.indexOf(phrase)!==-1)score+=20;if(body.indexOf(phrase)!==-1)score+=6;
      return {item:item,score:all?score:0};
    }).filter(function(r){return r.score>0;}).sort(function(a,b){return b.score-a.score;});
    if(!results.length){
      list.innerHTML='';
      status.innerHTML='No results for “'+esc(q)+'”. Try a shorter word, or browse <a class="u6" href="/expertise">all expertise</a> and the <a class="u6" href="/blog/">blog</a>.';
      return;
    }
    status.textContent=results.length+(results.length===1?' result':' results')+' for “'+q+'”';
    list.innerHTML=results.slice(0,20).map(function(r){
      return '<li><span class="search-type">'+esc(r.item.type)+'</span><a href="'+esc(r.item.url)+'">'+esc(r.item.title.replace(/\s*\|\s*Jen(nifer)? Alston\s*$/,''))+'</a><p>'+snippet(r.item,ts)+'</p></li>';
    }).join('');
  }
  var params=new URLSearchParams(location.search),q=params.get('q')||'';
  input.value=q;
  status.textContent='Loading search…';
  fetch('/search.json').then(function(r){return r.json();}).then(function(data){
    index=data;
    if(q)run(q);else status.textContent='Type a word or phrase to search the site.';
  }).catch(function(){status.innerHTML='Search isn’t available right now. Browse <a class="u6" href="/expertise">all expertise</a> or the <a class="u6" href="/blog/">blog</a>.';});
  document.querySelector('.search-form').addEventListener('submit',function(e){
    if(!index)return;
    e.preventDefault();var v=input.value;
    history.replaceState(null,'',v?'/search?q='+encodeURIComponent(v):'/search');
    run(v);
  });
  var t;input.addEventListener('input',function(){if(!index)return;clearTimeout(t);t=setTimeout(function(){run(input.value);},250);});
})();
