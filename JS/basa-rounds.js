/* Warren's BASA show practice (Sam 2026-12-02: 「BASA 需要每天练习两遍」「三篇各两遍」「下星期三就表演了」).
   Every day from FROM until the day before SHOW, weekends too: two rounds, each piece once a round = 6 recordings.
   One rule for three pages, so they never disagree: Writing/BASA-Read-Aloud-Studio.html (records),
   homework.html (done only at 6 of 6) and parent.html (朗读录音).
   Nothing extra is stored: a round is the recording row's `take` (1 or 2). Outside FROM…SHOW-1 on() is false and
   all three pages go back to the way they were. Another show = change FROM / SHOW / PIECES here. */
(function (root) {
  'use strict';
  var FROM = '2026-12-02', SHOW = '2026-12-09', ROUNDS = 2;
  // min = seconds a recording needs to count (a 7-second one is not a run-through).
  var PIECES = [
    { id: 'when-great-trees-fall', title: 'When Great Trees Fall', min: 40 },
    { id: 'my-powers', title: 'My Powers', min: 90 },
    { id: 'zeus-kills-everyone', title: 'Zeus Kills Everyone', min: 90 }
  ];
  // A recording this big was stopped by the studio's size limit (a browser that ignores the low bitrate), not by
  // the kid: it counts however short the clock says it is.
  var FULL_BYTES = 480000;
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var ymd = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var dayOf = function (r) { return r.day || (r.createdAt ? ymd(new Date(r.createdAt)) : ''); };
  var piece = function (id) { return PIECES.filter(function (p) { return p.id === id; })[0] || null; };
  var on = function (day) { return day >= FROM && day < SHOW; };
  function ok(r) { var p = piece(r.poemId); return !!p && ((r.secs || 0) >= p.min || (r.bytes || 0) >= FULL_BYTES); }
  // The recording that stands for one piece in one round on one day: the newest that counts, else the newest.
  function best(rows, day, id, round) {
    var m = rows.filter(function (r) { return r.poemId === id && r.take === round && dayOf(r) === day; })
      .sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
    return m.filter(ok)[0] || m[0] || null;
  }
  // { done, total, slots: [{ round, piece, row, ok }] } in the order to practise: all of round 1, then round 2.
  function progress(rows, day) {
    var slots = [];
    for (var n = 1; n <= ROUNDS; n++) PIECES.forEach(function (p) {
      var row = best(rows, day, p.id, n);
      slots.push({ round: n, piece: p, row: row, ok: !!row && ok(row) });
    });
    return { done: slots.filter(function (s) { return s.ok; }).length, total: slots.length, slots: slots };
  }
  function daysLeft(day) { return Math.round((new Date(SHOW + 'T12:00:00') - new Date(day + 'T12:00:00')) / 864e5); }
  root.BasaRounds = {
    KID: 'warren', UID: 'paACSAD0W0bBNknKrAf3GfpHy8x1', ITEM: encodeURIComponent('../Writing/BASA-Read-Aloud-Studio.html'),
    FROM: FROM, SHOW: SHOW, ROUNDS: ROUNDS, PIECES: PIECES,
    on: on, piece: piece, ok: ok, best: best, progress: progress, daysLeft: daysLeft, dayOf: dayOf
  };
})(typeof window !== 'undefined' ? window : globalThis);
