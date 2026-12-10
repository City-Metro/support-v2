/* Mobile hamburger menu */
(function(){
  var btn=document.querySelector(".menu-btn"),nav=document.getElementById("site-nav");
  if(!btn||!nav)return;
  function set(open){
    nav.classList.toggle("open",open);
    btn.setAttribute("aria-expanded",open);
    btn.setAttribute("aria-label",open?"Close menu":"Open menu");
  }
  btn.addEventListener("click",function(){set(btn.getAttribute("aria-expanded")!=="true")});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&nav.classList.contains("open")){set(false);btn.focus()}});
  document.addEventListener("click",function(e){if(!e.target.closest("header"))set(false)});
  matchMedia("(min-width:641px)").addEventListener("change",function(m){if(m.matches)set(false)});
})();