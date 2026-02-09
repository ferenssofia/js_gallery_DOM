var e=document.querySelector("#thumbs"),t=document.querySelector("#largeImg");e.addEventListener("click",function(r){r.preventDefault();var c=r.target.closest("a");c&&(t.src=c.href,e.querySelectorAll("a").forEach(function(e){return e.classList.remove("active")}),c.classList.add("active"))});
//# sourceMappingURL=index.8acc3e6d.js.map
