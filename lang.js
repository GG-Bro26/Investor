// ენის გადართვა (ქართული / English). ნაგულისხმევი — ქართული; ?lang=en ბმულით პირდაპირ ინგლისური.
(function () {
  function pick() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "en" || q === "ka") return q;
    try { var s = localStorage.getItem("investor_lang"); if (s === "en" || s === "ka") return s; } catch (e) {}
    return "ka";
  }
  function apply(l) {
    document.documentElement.lang = l;
    var b = document.querySelectorAll(".lang button");
    for (var i = 0; i < b.length; i++) b[i].classList.toggle("on", b[i].getAttribute("data-set") === l);
    try { localStorage.setItem("investor_lang", l); } catch (e) {}
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest(".lang button") : null;
    if (t) apply(t.getAttribute("data-set"));
  });
  apply(pick());
})();
