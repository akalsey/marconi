/* Marconi.tape(name) returns an SVG that spells the name in Morse code: dots and lines. */
window.Marconi=(function(){
  var C={a:'.-',b:'-...',c:'-.-.',d:'-..',e:'.',f:'..-.',g:'--.',h:'....',i:'..',j:'.---',k:'-.-',l:'.-..',m:'--',n:'-.',o:'---',p:'.--.',q:'--.-',r:'.-.',s:'...',t:'-',u:'..-',v:'...-',w:'.--',x:'-..-',y:'-.--',z:'--..',0:'-----',1:'.----',2:'..---',3:'...--',4:'....-',5:'.....',6:'-....',7:'--...',8:'---..',9:'----.','.':'.-.-.-','-':'-....-'};
  function tape(name){
    var x=0,o='';
    String(name).trim().toLowerCase().split('').forEach(function(ch){
      if(ch===' '){x+=20;return}
      if(!C[ch])return;
      C[ch].split('').forEach(function(m){
        if(m==='.'){o+='<circle cx="'+(x+5)+'" cy="5" r="5"/>';x+=15}
        else{o+='<rect x="'+x+'" y="2.5" width="30" height="5"/>';x+=35}
      });
      x+=15;
    });
    return '<svg class="marconi-tape" viewBox="0 0 '+Math.max(x-20,10)+' 10" preserveAspectRatio="xMinYMid meet" fill="currentColor" aria-hidden="true">'+o+'</svg>';
  }
  return {tape:tape};
})();
