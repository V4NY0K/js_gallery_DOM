var e=document.querySelector("ul"),t=document.querySelector(".gallery__large-img");e.addEventListener("click",function(e){var r=e.target.closest("a");if(r){e.preventDefault();var a=r.getAttribute("href");t.setAttribute("src",a);var c=document.querySelector(".thumb-active");c&&c.classList.remove("thumb-active"),r.classList.add("thumb-active")}});
//# sourceMappingURL=index.18623750.js.map
