/* KohKey Line — EN / JA の文言と切り替え。
   画面の文字だけを切り替える。案内の声は英語のまま。
   - 文言を直すときは、下の STR の en と ja の同じキーを並べて直す。
   - 字幕（声に合わせて出る文）は config.js の captions。
   - HTML 側は data-i18n（文字）/ data-i18n-html（リンクを含む文）/ data-i18n-aria-label で参照する。
     HTML に書いてある英語は、JavaScript が動かないときの予備。 */
(function () {
  'use strict';

  var HELP = '<a href="https://findahelpline.com" target="_blank" rel="noopener">findahelpline.com</a>';
  var MAIL = '<a href="mailto:yohey@rumb.jp">yohey@rumb.jp</a>';

  var STR = {
    en: {
      'lang.aria': 'Language',
      'work': 'An artwork by Yohei Tsukasaki\nDec 2, 2026 – Dec 31, 2027',
      'number.aria': 'Phone number',
      'idle.line': 'A phone line for the morning you take a step.',
      'assure': 'No call needed. No name, no sign-up. One song, and a voice if you want to leave one.',
      'fate': 'Each voice reaches the person who made this music, one by one, like a letter. On December 31, 2027, every voice is quietly erased, and the work comes to an end.',
      'intent': 'A phone line that carries only human voices.',

      'status.open': 'Line open',
      'status.calling': 'Calling…',
      'status.connected': 'Connected · {time}',
      'status.recording': 'Recording · {left} left',
      'status.ended': 'Call ended · {time}',

      'btn.call': 'Call',
      'btn.end': 'End',
      'btn.again': 'Call again',
      'hint.call': 'The call runs in your browser. Free. Sound on.',
      'dial.or': 'Or dial it from any phone:',

      'key.music': 'Music',
      'key.word': 'Leave a word',
      'key1.aria': '1, hear the music',
      'key2.aria': '2, leave a few words',

      'notice.title': 'Before you leave a word',
      'notice.r1': 'Please don’t say your name.',
      'notice.r2': 'You have up to 30 seconds.',
      'notice.r3': 'Any language is welcome.',
      'notice.r4': 'You must be 18 or older.',
      'notice.r5': 'Only the person who made this record will hear it.',
      'notice.r7': 'Every voice will be erased on December 31, 2027.',
      'notice.r6': 'This is not a helpline. If you need someone to talk to, visit ' + HELP + '.',
      'notice.agree': 'I’m 18 or older, and I agree to be recorded.',
      'btn.record': 'Start recording',
      'btn.back': 'Back',
      'hint.mic': 'Your browser will ask to use the microphone.',

      'hint.speak': 'Speak when you’re ready. It stops by itself at 30 seconds.',
      'btn.stop': 'Stop',
      'rec.caption': 'A few words, with someone taking a step tomorrow in mind.',

      'btn.play': 'Play it back',
      'btn.send': 'Send',
      'btn.sending': 'Sending…',
      'btn.discard': 'Discard',
      'review.caption': 'Your message, {n} seconds. Listen back, then send it or let it go.',

      'end.preview': 'Preview only. Nothing was sent.',
      'end.received': 'Your message was received.',

      'err.unsupported': 'This browser can’t record here. You can still call the number from a phone.',
      'err.nomic': 'No microphone was found on this device.',
      'err.busy': 'Another app is using the microphone. Close it, then try again.',
      'err.blocked': 'The microphone is blocked here. If you opened this page inside another app, open it in Chrome or Safari instead. Otherwise, allow the microphone in your browser’s site settings, then try again.',
      'err.empty': 'Nothing was recorded. Try again.',
      'err.send': 'It didn’t go through. Your recording is still here. Try again.',

      'foot.help': 'This line is not a helpline. If you need someone to talk to, visit ' + HELP + '.',
      'ledger.title': 'Record of messages',
      'ledger.msg1': '{n} message left',
      'ledger.msgs': '{n} messages left',
      'ledger.lang1': '{n} language named',
      'ledger.langs': '{n} languages named',
      'ledger.stop': '.',
      'ledger.item': 'No. {no} · {date} · {sec} sec · {lang}',
      'ledger.unplaced': 'a language I couldn’t place',
      'about.link': 'About this line and removal requests',
      'tag.preview': 'Preview: messages are not sent yet.',

      // ---- about.html ----
      'ab.h1': 'About this line',
      'ab.lede': 'KohKey Line is an artwork in the form of a phone line, for the morning you take a step. Call it to hear an excerpt of “Out of Step,” the first track from the EP <i>KohKey</i> by Yohei Tsukasaki (out January 2027), and to leave a few words with someone taking a step tomorrow in mind.',
      'ab.s0.h': 'An artwork with an ending',
      'ab.s0.p1': 'KohKey Line is not a service or an app. It is an artwork that happens on a real phone line, between real people. A voice left here reaches the person who made this music, and goes nowhere else.',
      'ab.s0.p2': 'The line opened on December 2, 2026. On December 31, 2027, every voice it has received, from the phone and from this site, will be erased, and the work will end. What remains is a count: how many voices, in how many languages.',
      'ab.s1.h': 'This is not a helpline',
      'ab.s1.p1': 'No one answers this line, and messages are not checked in real time. If you need someone to talk to, visit ' + HELP + ' to find free, confidential support in your country. If you are in immediate danger, call your local emergency number.',
      'ab.s2.h': 'Recording',
      'ab.s2.p1': 'On the phone, the line tells you that it records messages and how they are used. Pressing 2 to leave a message means you agree to be recorded.',
      'ab.s2.p2': 'On this site, you check a box to agree before your browser asks to use the microphone. You can play your message back and discard it before you send it.',
      'ab.s2.p3': 'Messages can be up to 30 seconds long, in any language.',
      'ab.s3.h': 'Who hears it',
      'ab.s3.p1': 'Only Yohei Tsukasaki, the person who made this record, listens to the messages. They are not published, shared, or used in the music. If that ever changes, this page and the line will say so before anyone records.',
      'ab.s3.p2': 'Messages are kept in private storage that only he can access. Your phone number is never published or shared.',
      'ab.s3.p3': 'We may show how many messages have been left, and in which languages. Never the voices. Never the words.',
      'ab.s3.p4': 'Voices are never given to AI. They are not used to train AI, not run through transcription or voice-cloning tools, and not handed to anyone else.',
      'ab.s4.h': 'Stay anonymous',
      'ab.s4.l1': 'Please don’t say your name.',
      'ab.s4.l2': 'Please don’t include a phone number, address, or anything else that could identify you or someone else.',
      'ab.s4.p1': 'If a message includes details like these, it will be deleted.',
      'ab.s5.h': '18 and over',
      'ab.s5.p1': 'Anyone can call and listen. You must be 18 or older to leave a message. Messages that seem to come from someone younger will be deleted.',
      'ab.s6.h': 'Removal requests',
      'ab.s6.p1': 'If you left a message and want it removed, write to:',
      'ab.s6.p2': 'Please include the date and approximate time you called or recorded (with your time zone), whether you used the phone or this site, and the language you spoke. You don’t need to give a reason or your name. The message will be deleted within 14 days, and you will get a reply when it is done.',
      'ab.s7.h': 'Calling cost',
      'ab.s7.p1': 'The line is a US phone number. Your carrier’s normal rates apply, including international rates if you call from outside the US. Calling from this site is free.',
      'ab.back': 'Back to the line'
    },

    ja: {
      'lang.aria': '言語',
      'work': '塚﨑陽平の作品　2026.12.2 – 2027.12.31',
      'number.aria': '電話番号',
      'idle.line': '一歩を踏み出す朝のための、電話回線です。',
      'assure': '電話をかける必要はありません。お名前も、登録も要りません。曲がひとつ。残したければ、声も残せます。',
      'fate': 'あなたの声は、この曲をつくった本人のもとへ、一通ずつ届きます。2027年12月31日、すべての声を静かに消して、この作品は終わります。',
      'intent': 'ここは、人の声だけを運ぶ電話です。明日に向かう誰かを思って、声をひとこと。',

      'status.open': '回線は開いています',
      'status.calling': '呼び出し中…',
      'status.connected': '通話中 · {time}',
      'status.recording': '録音中 · 残り {left}',
      'status.ended': '通話終了 · {time}',

      'btn.call': 'かける',
      'btn.end': '切る',
      'btn.again': 'もう一度かける',
      'hint.call': '通話はブラウザ上で行われます。無料です。音を出してください。',
      'dial.or': 'または、どの電話からでもかけられます：',

      'key.music': '音楽',
      'key.word': '声を残す',
      'key1.aria': '1、音楽を聴く',
      'key2.aria': '2、声を残す',

      'notice.title': '声を残す前に',
      'notice.r1': 'お名前は言わないでください。',
      'notice.r2': '録音できるのは30秒までです。',
      'notice.r3': 'どの言語でも歓迎します。',
      'notice.r4': '18歳以上の方に限ります。',
      'notice.r5': '聴くのは、この作品をつくった本人だけです。',
      'notice.r7': 'すべての声は、2027年12月31日に消します。',
      'notice.r6': 'ここは相談窓口ではありません。話を聞いてくれる人が必要なときは、' + HELP + ' をご覧ください。',
      'notice.agree': '私は18歳以上で、録音されることに同意します。',
      'btn.record': '録音をはじめる',
      'btn.back': '戻る',
      'hint.mic': 'ブラウザがマイクの使用許可を求めます。',

      'hint.speak': '準備ができたら話してください。30秒で自動的に止まります。',
      'btn.stop': '止める',
      'rec.caption': '明日に向かう誰かを思って、ひとこと。',

      'btn.play': '聴き直す',
      'btn.send': '送る',
      'btn.sending': '送信中…',
      'btn.discard': '破棄する',
      'review.caption': 'あなたのメッセージは{n}秒です。聴き直してから、送るか、手放すか選んでください。',

      'end.preview': 'プレビューです。何も送られていません。',
      'end.received': 'メッセージを受け取りました。',

      'err.unsupported': 'このブラウザでは、ここで録音できません。電話からなら、この番号におかけいただけます。',
      'err.nomic': 'この端末にマイクが見つかりません。',
      'err.busy': 'ほかのアプリがマイクを使っています。そのアプリを閉じてから、もう一度お試しください。',
      'err.blocked': 'ここではマイクが使えない状態です。このページを別のアプリの中で開いている場合は、Chrome か Safari で開き直してください。そうでなければ、ブラウザのサイト設定でマイクを許可してから、もう一度お試しください。',
      'err.empty': '何も録音されませんでした。もう一度お試しください。',
      'err.send': '送信できませんでした。録音は残っています。もう一度お試しください。',

      'foot.help': 'この回線は相談窓口ではありません。話を聞いてくれる人が必要なときは、' + HELP + ' をご覧ください。',
      'ledger.title': 'メッセージの記録',
      'ledger.msg1': '{n}件のメッセージが残されました',
      'ledger.msgs': '{n}件のメッセージが残されました',
      'ledger.lang1': '言語：{n}種類',
      'ledger.langs': '言語：{n}種類',
      'ledger.stop': '。',
      'ledger.item': 'No. {no} · {date} · {sec}秒 · {lang}',
      'ledger.unplaced': '聞き分けられなかった言語',
      'about.link': 'この回線について・削除のお申し出',
      'tag.preview': 'プレビュー：メッセージはまだ送られません。',

      // ---- about.html ----
      'ab.h1': 'この回線について',
      'ab.lede': 'KohKey Line は、一歩を踏み出す朝のための、電話というかたちの作品です。かけると、塚﨑陽平（Yohei Tsukasaki）のEP『<i>KohKey</i>』（2027年1月発売）の1曲目「Out of Step」の抜粋を聴くことができ、明日に向かう誰かを思って、ひとことを残せます。',
      'ab.s0.h': '終わりのある作品です',
      'ab.s0.p1': 'KohKey Line は、サービスでもアプリでもありません。本物の電話回線の上で、人と人のあいだに起きる作品です。ここに残された声は、この曲をつくった本人のもとに届き、それ以外のどこにも行きません。',
      'ab.s0.p2': 'この回線は2026年12月2日に開きました。2027年12月31日、電話とこのサイトに届いたすべての声を消して、この作品は終わります。残るのは、声の数と、言語の数だけです。',
      'ab.s1.h': 'ここは相談窓口ではありません',
      'ab.s1.p1': 'この回線に応答する人はおらず、メッセージもリアルタイムでは確認されません。話を聞いてくれる人が必要なときは、' + HELP + ' で、お住まいの国の、無料で秘密の守られる支援を探してください。身に危険が迫っているときは、お住まいの地域の緊急通報番号に電話してください。',
      'ab.s2.h': '録音について',
      'ab.s2.p1': '電話では、メッセージを録音すること、そしてその使われ方を、回線が案内します。2を押してメッセージを残すと、録音されることに同意したことになります。',
      'ab.s2.p2': 'このサイトでは、ブラウザがマイクの使用許可を求める前に、チェックボックスで同意していただきます。送る前に、メッセージを聴き直したり、破棄したりできます。',
      'ab.s2.p3': 'メッセージは30秒までで、言語は問いません。',
      'ab.s3.h': '誰が聴くか',
      'ab.s3.p1': 'メッセージを聴くのは、この作品をつくった本人、塚﨑陽平だけです。公開も、共有も、音楽への使用もしません。もしこれが変わるときは、誰かが録音する前に、このページと回線でお知らせします。',
      'ab.s3.p2': 'メッセージは、本人だけがアクセスできる非公開の保管場所に保存されます。あなたの電話番号が公開されたり、共有されたりすることはありません。',
      'ab.s3.p3': '残されたメッセージの数と、その言語を表示することがあります。声は載せません。言葉も載せません。',
      'ab.s3.p4': '声を AI に渡すことはありません。AI の学習にも、文字起こしや声の複製の道具にも使わず、誰にも渡しません。',
      'ab.s4.h': '匿名のままで',
      'ab.s4.l1': 'お名前は言わないでください。',
      'ab.s4.l2': '電話番号、住所など、あなたや他の人を特定できるものは含めないでください。',
      'ab.s4.p1': 'このような情報が含まれるメッセージは、削除されます。',
      'ab.s5.h': '18歳以上',
      'ab.s5.p1': 'どなたでも、電話をかけて聴くことができます。メッセージを残せるのは、18歳以上の方に限ります。それより若い方からと思われるメッセージは、削除されます。',
      'ab.s6.h': '削除のお申し出',
      'ab.s6.p1': 'メッセージを残して、削除を希望する場合は、こちらへご連絡ください：',
      'ab.s6.p2': '電話をかけた、または録音した日付とおおよその時刻（タイムゾーンも）、電話とこのサイトのどちらを使ったか、話した言語をお書きください。理由やお名前は不要です。メッセージは14日以内に削除し、完了したら返信します。',
      'ab.s7.h': '通話料',
      'ab.s7.p1': 'この回線は米国の電話番号です。通信会社の通常の料金がかかり、米国外からかける場合は国際電話料金になります。このサイトからの通話は無料です。',
      'ab.back': '回線へ戻る'
    }
  };

  var STORE_KEY = 'kohkey-lang';
  var listeners = [];

  function norm(v) {
    v = String(v || '').toLowerCase();
    if (v.indexOf('ja') === 0) return 'ja';
    if (v.indexOf('en') === 0) return 'en';
    return '';
  }

  function fromParam() {
    try { return norm(new URLSearchParams(location.search).get('lang')); } catch (e) { return ''; }
  }
  function fromStore() {
    try { return norm(localStorage.getItem(STORE_KEY)); } catch (e) { return ''; }
  }
  function remember(l) {
    try { localStorage.setItem(STORE_KEY, l); } catch (e) {}
  }

  // 優先順：?lang= → 前に選んだ言語 → ブラウザの言語（ja で始まれば JA）→ EN
  var lang = fromParam() || fromStore() || (norm(navigator.language) === 'ja' ? 'ja' : 'en');

  function t(key, vars) {
    var s = (STR[lang] && STR[lang][key]);
    if (s === undefined) s = STR.en[key];
    if (s === undefined) return '';
    if (vars) s = s.replace(/\{(\w+)\}/g, function (m, k) { return k in vars ? vars[k] : m; });
    return s;
  }

  function each(sel, fn) {
    var list = document.querySelectorAll(sel);
    for (var i = 0; i < list.length; i++) fn(list[i]);
  }

  function apply() {
    document.documentElement.lang = lang;
    each('[data-i18n]', function (n) { n.textContent = t(n.getAttribute('data-i18n')); });
    each('[data-i18n-html]', function (n) { n.innerHTML = t(n.getAttribute('data-i18n-html')); });
    each('[data-i18n-aria-label]', function (n) { n.setAttribute('aria-label', t(n.getAttribute('data-i18n-aria-label'))); });
    each('[data-lang-btn]', function (n) {
      n.setAttribute('aria-pressed', n.getAttribute('data-lang-btn') === lang ? 'true' : 'false');
    });
    refreshLinks();
  }

  // 同じ言語のまま別のページへ進めるように、ページ間のリンクに ?lang= を付ける
  function refreshLinks() {
    each('a[data-keep-lang]', function (a) {
      var base = a.getAttribute('data-base');
      if (base === null) { base = a.getAttribute('href') || ''; a.setAttribute('data-base', base); }
      if (base && base !== '#') a.setAttribute('href', base + (base.indexOf('?') < 0 ? '?' : '&') + 'lang=' + lang);
    });
  }

  function set(next, force) {
    next = norm(next);
    if (!next || (next === lang && !force)) return;
    lang = next;
    remember(lang);
    try { // アドレスに ?lang= があるときは、そちらも合わせる
      if (new URLSearchParams(location.search).has('lang')) {
        var u = new URL(location.href);
        u.searchParams.set('lang', lang);
        history.replaceState(null, '', u.toString());
      }
    } catch (e) {}
    apply();
    listeners.forEach(function (fn) { try { fn(lang); } catch (e) {} });
  }

  each('[data-lang-btn]', function (n) {
    n.addEventListener('click', function () { set(n.getAttribute('data-lang-btn')); });
  });

  // ---- 入口：はじめての人（?lang= も、前に選んだ言語も無い）にだけ、言語を選んでもらう ----
  var gate = document.getElementById('gate');
  var page = document.getElementById('page');
  var root = document.documentElement;

  function openGate() {
    root.classList.add('gate-open');
    if (page) page.setAttribute('inert', '');
    var first = gate && gate.querySelector('[data-gate-lang="' + lang + '"]');
    if (first) first.focus();
  }
  function closeGate() {
    root.classList.remove('gate-open');
    if (page) page.removeAttribute('inert');
  }
  if (gate) {
    each('[data-gate-lang]', function (n) {
      n.addEventListener('click', function () {
        set(n.getAttribute('data-gate-lang'), true); // 同じ言語でも、選んだことを覚える
        closeGate();
        try { // 選んだあとは、アドレスから gate=1 を外す（再読み込みで入口に戻らないように）
          var u = new URL(location.href);
          if (u.searchParams.has('gate')) { u.searchParams.delete('gate'); history.replaceState(null, '', u.toString()); }
        } catch (e) {}
        var call = document.getElementById('btn-call');
        if (call) call.focus();
      });
    });
    // ?gate=1 は確認用：言語の記憶や ?lang= があっても入口を出す
    var forced = /[?&]gate=1(&|$)/.test(location.search);
    if (!forced && (fromParam() || fromStore())) closeGate(); else openGate();
  }

  window.KI18N = {
    t: t,
    lang: function () { return lang; },
    set: set,
    onChange: function (fn) { listeners.push(fn); },
    refreshLinks: refreshLinks
  };

  apply();
})();
