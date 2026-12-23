(function () {
  var q = new URLSearchParams(location.search);
  var kind = document.body.dataset.kind;
  var app = null;
  if (kind === 'place' && /^\d+$/.test(q.get('id') || '')) app = 'heat://place?id=' + q.get('id');
  if (kind === 'list' && /^[0-9a-f]+$/.test(q.get('t') || '')) app = 'heat://list?t=' + q.get('t');
  var open = document.getElementById('open');
  if (app) { open.href = app; } else { open.style.display = 'none'; }
})();
