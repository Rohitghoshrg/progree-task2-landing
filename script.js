// Aurelo — Progree Task 2 interactions
(function () {
  "use strict";

  /* Mobile navigation toggle */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("primaryNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("click", function (e) {
      if (nav.classList.contains("open") && !nav.contains(e.target) && !toggle.contains(e.target)) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Pricing: monthly / yearly toggle */
  var buttons = document.querySelectorAll(".toggle-btn");
  var amounts = document.querySelectorAll(".amount");
  var note = document.getElementById("billingNote");
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var mode = btn.getAttribute("data-billing");
      buttons.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      amounts.forEach(function (el) {
        el.textContent = el.getAttribute("data-" + mode);
      });
      if (note) {
        note.textContent = mode === "yearly"
          ? "Prices in USD, billed yearly — 20% already applied."
          : "Prices in USD, billed monthly. Switch to yearly and save 20%.";
      }
    });
  });

  /* Animated hero counters */
  var counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window && counters.length) {
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var target = parseInt(el.getAttribute("data-count"), 10);
        var start = null;
        function step(ts) {
          if (!start) start = ts;
          var progress = Math.min((ts - start) / 1200, 1);
          el.textContent = Math.round(target * progress);
          if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        counterObserver.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { counterObserver.observe(el); });
  } else {
    counters.forEach(function (el) { el.textContent = el.getAttribute("data-count"); });
  }

  /* CTA form validation (demo — no data is sent anywhere) */
  var form = document.getElementById("ctaForm");
  var email = document.getElementById("ctaEmail");
  var ctaNote = document.getElementById("ctaNote");
  if (form && email && ctaNote) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var value = email.value.trim();
      var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      ctaNote.className = "cta-note " + (valid ? "success" : "error");
      ctaNote.textContent = valid
        ? "✓ Welcome aboard — your 14-day free trial is ready (demo)."
        : "Please enter a valid work email to start your trial.";
      if (!valid) email.focus();
    });
  }
})();

/* ===== v3 animations ===== */
(function(){
"use strict";
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/* header shadow */
var header=document.querySelector(".site-header");
addEventListener("scroll",function(){header.classList.toggle("scrolled",scrollY>10)},{passive:true});
/* scroll reveal + stagger */
var items=document.querySelectorAll(".section-head,.feature-card,.showcase-copy,.brief-card,.steps li,.price-card,.testimonial-card,.faq details,.cta-card,.logos,.check-list li");
items.forEach(function(el,i){el.classList.add("reveal-item");el.style.transitionDelay=((i%3)*0.09)+"s"});
var chart=document.querySelector(".chart"),channels=document.querySelector(".channel-list");
document.querySelectorAll(".bars span").forEach(function(b,i){b.style.transitionDelay=(i*0.07)+"s"});
document.querySelectorAll(".mini-chart i").forEach(function(b,i){b.style.transitionDelay=(i*0.08)+"s"});
if(channels)channels.querySelectorAll(".track i").forEach(function(t){t.style.setProperty("--w",t.style.width);t.style.width=""});
if(reduced||!("IntersectionObserver" in window)){document.querySelectorAll(".reveal,.reveal-item").forEach(function(e){e.classList.add("in")});if(chart)chart.classList.add("in");if(channels)channels.classList.add("in");}
else{
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.15,rootMargin:"0px 0px -40px 0px"});
 document.querySelectorAll(".reveal,.reveal-item").forEach(function(e){io.observe(e)});
 [chart,channels].forEach(function(e){if(e)io.observe(e)});
}
/* KPI + rating counters */
function animateNum(el,target,dec,prefix,suffix){
 var start=null;
 function step(ts){if(!start)start=ts;var p=Math.min((ts-start)/1400,1);p=1-Math.pow(1-p,3);
  var v=target*p;el.textContent=prefix+(dec?v.toFixed(dec):Math.round(v).toLocaleString())+suffix;
  if(p<1)requestAnimationFrame(step)}requestAnimationFrame(step);
}
var kpis=document.querySelectorAll(".kpi strong");
var kpiData=[[128430,0,"$",""],[8412,0,"",""],[6.84,2,"$",""]];
if(!reduced&&"IntersectionObserver" in window){
 var ko=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){kpis.forEach(function(k,i){animateNum(k,kpiData[i][0],kpiData[i][1],kpiData[i][2],kpiData[i][3])});ko.disconnect()}})},{threshold:.4});
 if(kpis.length)ko.observe(kpis[0]);
}
/* pricing flip */
document.querySelectorAll(".toggle-btn").forEach(function(b){b.addEventListener("click",function(){
 document.querySelectorAll(".amount").forEach(function(a){a.classList.remove("flip");void a.offsetWidth;a.classList.add("flip")});
})});
/* FAQ accordion: one open, smooth */
var faqs=document.querySelectorAll(".faq details");
faqs.forEach(function(d){d.addEventListener("toggle",function(){
 if(d.open)faqs.forEach(function(o){if(o!==d)o.open=false});
})});
/* dashboard tilt */
var dash=document.querySelector(".dashboard-card"),visual=document.querySelector(".hero-visual");
if(dash&&visual&&matchMedia("(hover:hover)").matches&&!reduced){
 visual.addEventListener("mousemove",function(e){var r=visual.getBoundingClientRect();
  var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  dash.style.transform="rotate(1.2deg) perspective(900px) rotateY("+(x*6)+"deg) rotateX("+(-y*6)+"deg) translateY(-4px)";});
 visual.addEventListener("mouseleave",function(){dash.style.transform=""});
}
/* button ripple */
document.querySelectorAll(".btn").forEach(function(btn){btn.addEventListener("click",function(e){
 var r=btn.getBoundingClientRect(),s=document.createElement("span");s.className="ripple";
 var size=Math.max(r.width,r.height);s.style.width=s.style.height=size+"px";
 s.style.left=(e.clientX-r.left-size/2)+"px";s.style.top=(e.clientY-r.top-size/2)+"px";
 btn.appendChild(s);setTimeout(function(){s.remove()},650);
})});
})();

/* smooth scroll + active nav */
(function(){
 document.querySelectorAll('a[href^="#"]').forEach(function(a){
  a.addEventListener("click",function(e){
   var id=a.getAttribute("href");if(id.length<2)return;
   var t=document.querySelector(id);if(!t)return;
   e.preventDefault();
   t.scrollIntoView({behavior:"smooth",block:"start"});
   history.replaceState(null,"",id);
  });
 });
 var links=document.querySelectorAll(".primary-nav a[href^='#']");
 var secs=[...links].map(a=>document.querySelector(a.getAttribute("href"))).filter(Boolean);
 if("IntersectionObserver" in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
   if(e.isIntersecting)links.forEach(function(a){a.classList.toggle("active",a.getAttribute("href")==="#"+e.target.id)});
  })},{rootMargin:"-40% 0px -55% 0px"});
  secs.forEach(function(s){io.observe(s)});
 }
})();
