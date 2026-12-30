(function(){
var isAndroid=/Android/i.test(navigator.userAgent);
var anjun=isAndroid?"https://play.google.com/store/search?q=Anjun%20Express%20Nova&c=apps":"https://apps.apple.com/br/search?term=Anjun%20Express%20Nova";
var imile=isAndroid?"https://play.google.com/store/search?q=Rider%20Delivery%20iMile&c=apps":"https://apps.apple.com/br/search?term=Rider%20Delivery";
var s=document.createElement("style");
s.textContent="#djeBtn{position:fixed;top:14px;left:14px;z-index:10002;background:#fff;color:#0a2a7a;border:0;border-radius:10px;font-size:24px;padding:6px 12px;box-shadow:0 2px 10px #0006}#djeMenu{position:fixed;top:0;left:-270px;width:250px;height:100%;background:#fff;z-index:10001;transition:.25s;padding:80px 18px;box-shadow:2px 0 18px #0005;font-family:Arial}#djeMenu.open{left:0}#djeMenu button{display:block;width:100%;text-align:left;background:#eef3ff;border:0;border-radius:12px;padding:16px;margin:10px 0;font-size:18px;font-weight:700;color:#0a2a7a}.djePage{position:fixed;inset:0;background:#0a2a7a;z-index:10000;color:#fff;text-align:center;font-family:Arial;padding:90px 24px;overflow:auto}.djePage img{width:190px;height:190px;object-fit:contain;border-radius:28px}.djePage h1{font-size:42px;margin:14px 0 4px;letter-spacing:1px}.djePage a{display:block;background:#fff;color:#0a2a7a;text-decoration:none;font-weight:800;font-size:19px;border-radius:14px;padding:17px;margin:14px auto;max-width:340px}.djePage .insta{background:transparent;color:#fff;font-size:17px;padding:8px}";
document.head.appendChild(s);
var d=document.createElement("div");
d.innerHTML='<button id="djeBtn">☰</button><nav id="djeMenu"><button data-p="home">🏠 Tela inicial</button><button data-p="apps">📱 Aplicativos</button><button data-p="search">🔎 Pesquisa</button></nav><section class="djePage" id="djeHome"><img src="D6B66B78-32B2-4E61-830A-64B2CD84C416.png"><h1>DJE EXPRESS</h1><a class="insta" href="https://www.instagram.com/dje.express" target="_blank">📷 @dje.express</a><a href="'+anjun+'" target="_blank">Login Anjun</a><a href="'+imile+'" target="_blank">Login iMile</a></section><section class="djePage" id="djeApps" style="display:none"><h1>Aplicativos</h1><a href="'+anjun+'" target="_blank">📦 Anjun Express Nova</a><a href="'+imile+'" target="_blank">📦 iMile - Rider Delivery</a></section>';
document.body.appendChild(d);
var menu=document.getElementById("djeMenu");
document.getElementById("djeBtn").onclick=function(){menu.classList.toggle("open")};
menu.querySelectorAll("button").forEach(function(b){b.onclick=function(){var p=b.dataset.p;document.getElementById("djeHome").style.display=p=="home"?"block":"none";document.getElementById("djeApps").style.display=p=="apps"?"block":"none";menu.classList.remove("open")}});
})();
