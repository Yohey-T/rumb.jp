/* KohKey Line — 公開の記録。届いた声を1日1回、手で1行ずつ足す。
   声そのものや中身は載せない。番号・日付・長さ・言語だけ。
   言語は本人が聴いて書く。分からなければ "a language I couldn't place"。
   日本語表示用に、日付と言語は任意で dateJa / langJa も書ける（無ければ英語のまま、日付は月日だけ自動で直す）。
   新しいものを下に足す。例：
     { no: 1, date: 'Dec 2', sec: 14, lang: 'Portuguese' },
     { no: 2, date: 'Dec 3', sec: 22, lang: "a language I couldn't place" }, */
window.KOHKEY_LEDGER = [
];

(function () {
  var list = window.KOHKEY_LEDGER || [];
  var box = document.getElementById('ledger');
  if (!box || !list.length) return; // 1件も無いあいだは何も出さない
  var I = window.KI18N;
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function dateText(r) {
    if (I.lang() !== 'ja') return r.date;
    if (r.dateJa) return r.dateJa;
    var m = /^([A-Za-z]{3})[a-z]* (\d{1,2})$/.exec(r.date);
    var i = m ? MONTHS.indexOf(m[1].charAt(0).toUpperCase() + m[1].slice(1).toLowerCase()) : -1;
    return i < 0 ? r.date : (i + 1) + '月' + m[2] + '日';
  }
  function langText(r) {
    if (r.lang.indexOf("couldn't place") >= 0) return I.lang() === 'ja' ? I.t('ledger.unplaced') : r.lang;
    return I.lang() === 'ja' && r.langJa ? r.langJa : r.lang;
  }

  function render() {
    var langs = {};
    list.forEach(function (r) {
      if (r.lang.indexOf("couldn't place") < 0) langs[r.lang.toLowerCase()] = 1;
    });
    var n = Object.keys(langs).length;
    document.getElementById('ledger-sum').textContent =
      I.t(list.length === 1 ? 'ledger.msg1' : 'ledger.msgs', { n: list.length }) +
      (n ? ' · ' + I.t(n === 1 ? 'ledger.lang1' : 'ledger.langs', { n: n }) : '') + I.t('ledger.stop');
    var ol = document.getElementById('ledger-list');
    ol.textContent = '';
    list.slice().reverse().forEach(function (r) {
      var li = document.createElement('li');
      li.textContent = I.t('ledger.item', { no: r.no, date: dateText(r), sec: r.sec, lang: langText(r) });
      ol.appendChild(li);
    });
    box.hidden = false;
  }

  render();
  I.onChange(render);
})();
