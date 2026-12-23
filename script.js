var WA="18090000000";
document.getElementById("pform").addEventListener("submit",function(e){
 e.preventDefault();
 var t="Petición de oración de "+document.getElementById("pn").value+": "+document.getElementById("pt").value;
 window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(t),"_blank","noopener");
});
document.getElementById("wa").href="https://wa.me/"+WA;
