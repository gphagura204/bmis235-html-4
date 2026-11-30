/* =====================================================================
   app.js · ACCT 261 Formula Finder
   One script for every tool page. Each tool only runs if its page has
   the matching element. Uses FORMULAS / PROBLEMS from data.js.
   ===================================================================== */
(function () {
  'use strict';

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function load(key, fallback) { try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } }
  function save(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); return true; } catch (e) { return false; } }
  // *word* in the data = bold emphasis
  function fmt(t) { return esc(t).replace(/\*([^*]+)\*/g, '<strong>$1</strong>'); }
  var OPS = { '−': 1, '×': 1, '+': 1, '÷': 1 };
  function renderParts(parts) {
    return parts.map(function (p) {
      if (typeof p === 'string') return OPS[p] ? '<span class="op">' + p + '</span>' : '<span class="term">' + esc(p) + '</span>';
      return '<span class="frac"><span class="num">' + esc(p.n) + '</span><span class="den">' + esc(p.d) + '</span></span>';
    }).join('');
  }
  // The formula as an equation: Name = ...
  function renderEq(f, opts) {
    var e = EQ[f.id];
    var html = '<div class="eq' + (opts && opts.small ? ' small-eq' : '') + '">' +
      (opts && opts.noName ? '' : '<span class="lhs">' + esc(f.name) + '</span><span class="op">=</span>') + renderParts(e.eq) + '</div>';
    if (e.alt && !(opts && opts.noAlt)) html += '<div class="eq alt' + (opts && opts.small ? ' small-eq' : '') + '"><span class="or">or</span>' + renderParts(e.alt) + '</div>';
    return html;
  }
  // The worked example: numbers = answer
  function renderEx(f) {
    var e = EQ[f.id].ex;
    return '<div class="eq ex">' + renderParts(e.parts) + '<span class="op">=</span><span class="ans">' + esc(e.ans) + '</span></div>';
  }
  function verifyTag(f) { return f.verify ? '<span class="verify" title="Not on pages 1-4 of the t-shirt packet. Check it against the rest of the packet or Worksheet #2.">verify</span>' : ''; }

  /* =====================================================================
     CLUE GUIDE (clues.html)
     ===================================================================== */
  var cardsBox = $('#clueCards');
  if (cardsBox) {
    $('#jump').innerHTML = GROUPS.map(function (g, i) { return '<a href="#g' + i + '">' + esc(g.title) + '</a>'; }).join('');
    cardsBox.innerHTML = GROUPS.map(function (g, i) {
      return '<section class="group" id="g' + i + '" data-ch="' + g.ch + '">' +
        '<div class="group-head"><span class="ch">Chapter ' + g.ch + '</span><h2>' + esc(g.title) + '</h2><p>' + esc(g.note) + '</p></div>' +
        '<div class="cards">' + g.ids.map(function (id) {
          var f = formulaById(id);
          return '<article class="card" id="' + f.id + '">' +
            '<h3>' + esc(f.name) + verifyTag(f) + '</h3>' +
            '<div class="formula-box">' + renderEq(f, { noName: true }) + '</div>' +
            '<dl class="facts">' +
              '<dt>Use it when the question wants</dt><dd>' + fmt(f.asks) + '</dd>' +
              '<dt>Clue words</dt><dd class="chips">' + f.clues.map(function (c) { return '<span class="chip">' + esc(c) + '</span>'; }).join('') + '</dd>' +
              '<dt>Example</dt><dd>' + renderEx(f) + '</dd>' +
              '<dt>Don\'t mix up with</dt><dd class="chips">' + f.mix.map(function (m) { return '<a class="chip link" href="#' + m + '">' + esc(formulaById(m).name) + '</a>'; }).join('') + '</dd>' +
            '</dl></article>';
        }).join('') + '</div></section>';
    }).join('');
    $all('[data-filter]').forEach(function (b) {
      b.addEventListener('click', function () {
        var ch = b.getAttribute('data-filter');
        $all('[data-filter]').forEach(function (o) { o.classList.toggle('ghost', o !== b); });
        $all('.group', cardsBox).forEach(function (g) { g.hidden = ch !== 'all' && g.getAttribute('data-ch') !== ch; });
      });
    });
  }

  /* =====================================================================
     WHICH FORMULA? multiple choice (drill.html)
     ===================================================================== */
  var drill = $('#drill');
  if (drill) {
    var LOG_KEY = 'ff-drill-log';
    var st = { list: [], i: 0, score: 0, missed: [] };

    function renderLog() {
      var log = load(LOG_KEY, []);
      $('#logBox').innerHTML = log.length
        ? '<table class="history"><thead><tr><th>#</th><th>Date</th><th>Score</th></tr></thead><tbody>' +
          log.map(function (r, n) { return '<tr><td>' + (n + 1) + '</td><td>' + esc(r.date) + '</td><td>' + r.score + ' / ' + r.total + ' (' + Math.round(r.score / r.total * 100) + '%)</td></tr>'; }).join('') +
          '</tbody></table>'
        : '<p class="small">No scores saved yet. Finish a round and press "Save my score." Your first one is your "before."</p>';
    }
    function highlight(text, clues) {
      var out = esc(text);
      clues.forEach(function (c) {
        var e = esc(c);
        var at = out.indexOf(e);
        if (at !== -1) out = out.slice(0, at) + '<mark>' + e + '</mark>' + out.slice(at + e.length);
      });
      return out;
    }
    function pickButtons() {
      function group(ch, title) {
        return '<h3>' + title + '</h3><div class="pickgrid">' + FORMULAS.filter(function (f) { return f.ch === ch; }).map(function (f) {
          return '<button class="pick" data-id="' + f.id + '">' + esc(f.name) + '</button>';
        }).join('') + '</div>';
      }
      return '<div class="picks">' + group(6, 'Chapter 6 · CVP') + group(9, 'Chapter 9 · Budgets') + '</div>';
    }
    function start() {
      st = { list: shuffle(PROBLEMS), i: 0, score: 0, missed: [] };
      show();
    }
    function show() {
      if (st.i >= st.list.length) return finish();
      var p = st.list[st.i];
      drill.innerHTML =
        '<div class="bar"><span>Problem ' + (st.i + 1) + ' of ' + st.list.length + '</span><span>First-try score: ' + st.score + '</span></div>' +
        '<p class="qtext">' + esc(p.text) + '</p>' +
        '<p class="small">Don\'t do the math yet. Which formula does this problem need?</p>' +
        pickButtons() + '<div class="fb" aria-live="polite"></div>';
      var tried = false;
      $all('.pick', drill).forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-id');
          var right = formulaById(p.answer);
          if (id === p.answer) {
            if (!tried) st.score++;
            b.classList.add('right');
            $all('.pick', drill).forEach(function (x) { x.disabled = true; });
            $('.qtext', drill).innerHTML = highlight(p.text, p.clues);
            $('.fb', drill).innerHTML =
              '<div class="box good"><strong>' + (tried ? 'Got it.' : 'Correct!') + '</strong> The highlighted words are your clues. This problem wants: ' + fmt(right.asks) +
              verifyTag(right) + '<div class="formula-box">' + renderEq(right) + '</div>' +
              '<strong>Worked answer:</strong> ' + esc(p.work) + '</div>' +
              '<button class="btn" id="nextQ">' + (st.i + 1 < st.list.length ? 'Next problem →' : 'See my score') + '</button>';
            $('#nextQ').addEventListener('click', function () { st.i++; show(); });
            $('#nextQ').focus();
          } else {
            if (!tried) st.missed.push({ problem: p, picked: id });
            tried = true;
            b.classList.add('wrong');
            b.disabled = true;
            var wrong = formulaById(id);
            $('.fb', drill).innerHTML = '<div class="box bad"><strong>Not this one.</strong> ' + esc(wrong.name) + ' is for: ' + fmt(wrong.asks) + ' Read the question again and try another.</div>';
          }
        });
      });
    }
    function finish() {
      var total = st.list.length;
      drill.innerHTML =
        '<p class="qtext">You picked the right formula first try on ' + st.score + ' of ' + total + ' problems (' + Math.round(st.score / total * 100) + '%).</p>' +
        (st.missed.length
          ? '<h3>Your mix-ups this round</h3><ul>' + st.missed.map(function (m) {
              return '<li>You picked <strong>' + esc(formulaById(m.picked).name) + '</strong>, but it needed <strong>' + esc(formulaById(m.problem.answer).name) + '</strong>. <a href="clues.html#' + m.problem.answer + '">See the clues →</a></li>';
            }).join('') + '</ul>'
          : '<p>No mix-ups this round. 🎉</p>') +
        '<p><button class="btn" id="saveScore">Save my score</button> <button class="btn ghost" id="again">Try again</button></p>' +
        '<p class="small" id="saveMsg"></p>';
      $('#saveScore').addEventListener('click', function () {
        var log = load(LOG_KEY, []);
        log.push({ date: new Date().toLocaleString(), score: st.score, total: total });
        $('#saveMsg').textContent = save(LOG_KEY, log)
          ? 'Saved. Scores are kept in this browser only, so take a screenshot of the log for your "Did it work?" section.'
          : 'Your browser blocked saving. Write the score down or take a screenshot instead.';
        $('#saveScore').disabled = true;
        renderLog();
      });
      $('#again').addEventListener('click', start);
    }
    // Keyboard shortcuts: Enter or → = next problem (once you've got it right)
    document.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var nextBtn = $('#nextQ'), t = e.target;
      if (t.tagName === 'A' || (t.tagName === 'BUTTON' && t !== nextBtn)) return;
      if (nextBtn && (e.key === 'Enter' || e.key === 'ArrowRight')) { e.preventDefault(); nextBtn.click(); }
    });
    $('#clearLog').addEventListener('click', function () {
      if (confirm('Delete all saved scores in this browser?')) { save(LOG_KEY, []); renderLog(); }
    });
    renderLog();
    start();
  }

  /* =====================================================================
     FORMULA MATCH: pairs game (match.html)
     Rounds group formulas that get mixed up with each other.
     ===================================================================== */
  var matchBox = $('#match');
  if (matchBox) {
    var ROUNDS = [
      { title: 'Break-even vs target profit, units vs dollars', ids: ['beu', 'bed', 'tpu', 'tpd'] },
      { title: 'Per unit, ratios and leverage', ids: ['ucm', 'cmr', 'cmi', 'dol', 'pinc'] },
      { title: 'Margin of safety and budgets', ids: ['mosd', 'mosp', 'plan', 'flex', 'var'] }
    ];
    var m = { r: 0, sel: null, done: 0, misses: 0 };
    function renderRound() {
      var R = ROUNDS[m.r];
      m.sel = null; m.done = 0; m.misses = 0;
      var left = shuffle(R.ids), right = shuffle(R.ids);
      matchBox.innerHTML =
        '<div class="bar"><span>Round ' + (m.r + 1) + ' of ' + ROUNDS.length + ': ' + esc(R.title) + '</span><span id="mMiss">Misses: 0</span></div>' +
        '<p class="small">Click a question on the left, then the formula that answers it on the right.</p>' +
        '<div class="two-col"><div class="col" aria-label="Questions">' +
        left.map(function (id) { return '<button class="pick q" data-id="' + id + '">' + fmt(formulaById(id).asks) + '</button>'; }).join('') +
        '</div><div class="col" aria-label="Formulas">' +
        right.map(function (id) { var f = formulaById(id); return '<button class="pick a" data-id="' + id + '"><strong>' + esc(f.name) + '</strong>' + renderEq(f, { noName: true, small: true, noAlt: true }) + '</button>'; }).join('') +
        '</div></div><div class="fb" aria-live="polite"></div>';
      $all('.pick.q', matchBox).forEach(function (b) {
        b.addEventListener('click', function () {
          $all('.pick.q', matchBox).forEach(function (x) { x.classList.remove('sel'); });
          b.classList.add('sel');
          m.sel = b;
        });
      });
      $all('.pick.a', matchBox).forEach(function (b) {
        b.addEventListener('click', function () {
          if (!m.sel) { $('.fb', matchBox).innerHTML = '<div class="box bad">Pick a question on the left first.</div>'; return; }
          var qid = m.sel.getAttribute('data-id'), aid = b.getAttribute('data-id');
          if (qid === aid) {
            [m.sel, b].forEach(function (x) { x.classList.remove('sel'); x.classList.add('right'); x.disabled = true; });
            m.sel = null; m.done++;
            $('.fb', matchBox).innerHTML = '<div class="box good">Match! ' + esc(formulaById(aid).name) + ': ' + esc(formulaById(aid).example) + '</div>';
            if (m.done === R.ids.length) {
              $('.fb', matchBox).innerHTML = '<div class="box good"><strong>Round done with ' + m.misses + ' miss' + (m.misses === 1 ? '' : 'es') + '.</strong></div>' +
                '<button class="btn" id="mNext">' + (m.r < ROUNDS.length - 1 ? 'Next round →' : 'Play again ↺') + '</button>';
              $('#mNext').addEventListener('click', function () { m.r = (m.r + 1) % ROUNDS.length; renderRound(); });
            }
          } else {
            m.misses++;
            $('#mMiss').textContent = 'Misses: ' + m.misses;
            b.classList.add('wrong');
            setTimeout(function () { b.classList.remove('wrong'); }, 700);
            $('.fb', matchBox).innerHTML = '<div class="box bad">Not a match. ' + esc(formulaById(aid).name) + ' is for: ' + fmt(formulaById(aid).asks) + '</div>';
          }
        });
      });
    }
    renderRound();
  }

  /* =====================================================================
     FLASHCARDS (cards.html)
     ===================================================================== */
  var fc = $('#flash');
  if (fc) {
    var deck = [], again = [], cur = null, flipped = false, mode = 'situation';
    function newDeck() { deck = shuffle(FORMULAS); again = []; next(); }
    function next() {
      if (!deck.length && again.length) { deck = shuffle(again); again = []; }
      cur = deck.shift() || null;
      flipped = false;
      draw();
    }
    function draw() {
      var left = deck.length + (cur ? 1 : 0);
      $('#fcCount').textContent = cur ? (left + ' card' + (left === 1 ? '' : 's') + ' left' + (again.length ? ' · ' + again.length + ' to see again' : '')) : '';
      if (!cur) {
        fc.innerHTML = '<p class="qtext">Deck done. 🎉 You got through every formula.</p><button class="btn" id="fcRestart">Shuffle and go again</button>';
        $('#fcRestart').addEventListener('click', newDeck);
        $('#fcActions').hidden = true;
        $('#fcFlip').hidden = true;
        return;
      }
      $('#fcActions').hidden = !flipped;
      $('#fcFlip').hidden = flipped;
      var front = mode === 'situation'
        ? '<p class="small">The question wants…</p><p class="qtext">' + fmt(cur.asks) + '</p><p class="small">Which formula? Say it out loud, then flip.</p>'
        : '<p class="small">Formula name</p><p class="qtext">' + esc(cur.name) + '</p><p class="small">What does it calculate, and what\'s the formula? Then flip.</p>';
      var back = '<p class="qtext">' + esc(cur.name) + verifyTag(cur) + '</p>' +
        '<div class="formula-box">' + renderEq(cur, { noName: true }) + '</div>' +
        '<p><strong>Use it when the question wants:</strong> ' + fmt(cur.asks) + '</p>' +
        '<p class="small">Example:</p>' + renderEx(cur);
      fc.innerHTML = flipped ? back : front;
    }
    function flip() { if (cur && !flipped) { flipped = true; draw(); } }
    function gotIt() { if (cur && flipped) next(); }
    function showAgain() { if (cur && flipped) { again.push(cur); next(); } }
    $('#fcFlip').addEventListener('click', flip);
    $('#fcGot').addEventListener('click', gotIt);
    $('#fcAgain').addEventListener('click', showAgain);
    // Keyboard shortcuts: Space/Enter flip (then "got it"), → or 1 = got it, ← or 2 = show again
    document.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey || !cur) return;
      var t = e.target;
      // let Enter/Space work normally on links and on buttons that aren't the card buttons
      if (t.tagName === 'A' || (t.tagName === 'BUTTON' && ['fcFlip', 'fcGot', 'fcAgain'].indexOf(t.id) === -1)) return;
      var k = e.key;
      if (k === ' ' || k === 'Enter') { e.preventDefault(); flipped ? gotIt() : flip(); }
      else if (k === 'ArrowRight' || k === '1') { e.preventDefault(); gotIt(); }
      else if (k === 'ArrowLeft' || k === '2') { e.preventDefault(); showAgain(); }
    });
    $all('[data-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        mode = b.getAttribute('data-mode');
        $all('[data-mode]').forEach(function (o) { o.classList.toggle('ghost', o !== b); });
        newDeck();
      });
    });
    newDeck();
  }
})();
