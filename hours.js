/* Shows whether the Support Center phone line is open right now (Pacific time). */ 
(function(){
  var els=document.querySelectorAll("[data-hours]");
  if(!els.length)return;
  // [open, close] in minutes after midnight; index 0 = Sunday
  var H=[[540,1260],[510,1050],[510,1050],[510,1050],[510,1050],[510,1050],[540,1260]];
  function fmt(m){var h=Math.floor(m/60),mm=m%60,ap=h>=12?"PM":"AM";h=h%12||12;return h+(mm?":"+String(mm).padStart(2,"0"):"")+" "+ap}
  function now(){
    var p={};new Intl.DateTimeFormat("en-US",{timeZone:"America/Los_Angeles",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"})
      .formatToParts(new Date()).forEach(function(x){p[x.type]=x.value});
    return {d:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),m:(+p.hour%24)*60+(+p.minute)};
  }
  function update(){
    var t=now(),h=H[t.d],open=t.m>=h[0]&&t.m<h[1],text;
    if(open)text="Open now until "+fmt(h[1]);
    else if(t.m<h[0])text="Closed. Opens today at "+fmt(h[0]);
    else text="Closed. Opens tomorrow at "+fmt(H[(t.d+1)%7][0]);
    els.forEach(function(el){el.textContent=text;el.classList.toggle("is-open",open)});
  }
  update();setInterval(update,60000);
})();