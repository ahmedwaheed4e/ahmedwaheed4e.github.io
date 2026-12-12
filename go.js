// بوابة الحساب: أي شكل للينك (من غير /Portofolio/ أو بحروف صغيرة) بيروح للموقع الصح
(function () {
  var p = location.pathname, rest = p.replace(/^\/portofolio(?=\/|$)/i, '');
  var to = '/Portofolio' + (rest === p ? '/' : (rest.toLowerCase() || '/'));
  location.replace(to + location.search + location.hash);
})();
