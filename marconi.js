/* Marconi.tape(name) returns a full-width line with dots on it, spaced by the name. */
window.Marconi=(function(){
  var C={a:'.-',b:'-...',c:'-.-.',d:'-..',e:'.',f:'..-.',g:'--.',h:'....',i:'..',j:'.---',k:'-.-',l:'.-..',m:'--',n:'-.',o:'---',p:'.--.',q:'--.-',r:'.-.',s:'...',t:'-',u:'..-',v:'...-',w:'.--',x:'-..-',y:'-.--',z:'--..',0:'-----',1:'.----',2:'..---',3:'...--',4:'....-',5:'.....',6:'-....',7:'--...',8:'---..',9:'----.','.':'.-.-.-','-':'-....-'};
  // The name in Morse code, letters run together: a stretch of dashes is bare line, a stretch of dots is one dot.
  function tape(name){
    var x=0,o='',m=String(name).toLowerCase().split('').map(function(ch){return C[ch]||''}).join('')||'-';
    m+=m.slice(-1)==='.'?'-':'.';
    m.match(/-+|\.+/g).forEach(function(r){
      if(r.charAt(0)==='.'){o+='<circle cx="'+(x+3.5)+'" cy="3.5" r="3.5"/>';x+=1+6*r.length}
      else x+=14*r.length;
    });
    var svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+x+'" height="7"><rect y="3" width="'+x+'" height="1"/>'+o+'</svg>';
    return '<span class="marconi-tape" aria-hidden="true" style="--tape:url(&quot;data:image/svg+xml,'+encodeURIComponent(svg)+'&quot;)"></span>';
  }
  return {tape:tape};
})();
