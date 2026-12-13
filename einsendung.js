// Offi Park Einsendung: Multimedia + Sprachmemo (MediaRecorder).
// Ehrlich: Statische Seite überträgt noch nichts an ein Backend.
// Der strukturierte Eingang läuft über das GitHub Issue Form im
// öffentlichen Repo (siehe INTAKE.md). Dateien/Sprachmemos werden hier
// lokal vorbereitet (Vorschau/Anhören), nicht hochgeladen.
(function () {
  'use strict';
  var status = document.getElementById('status');
  var fileInput = document.getElementById('datei');
  var preview = document.getElementById('vorschau');
  var recBtn = document.getElementById('memo-start');
  var stopBtn = document.getElementById('memo-stop');
  var memoAudio = document.getElementById('memo-audio');
  var memoDiscard = document.getElementById('memo-verwerfen');
  var memoState = document.getElementById('memo-status');
  var recorder = null, chunks = [], stream = null, memoUrl = null;

  function say(msg) { if (status) status.textContent = msg; }

  if (fileInput) {
    fileInput.addEventListener('change', function () {
      preview.innerHTML = '';
      Array.prototype.forEach.call(fileInput.files, function (f) {
        var url = URL.createObjectURL(f);
        var el;
        if (f.type.indexOf('image/') === 0) { el = document.createElement('img'); el.alt = f.name; }
        else if (f.type.indexOf('video/') === 0) { el = document.createElement('video'); el.controls = true; }
        else if (f.type.indexOf('audio/') === 0) { el = document.createElement('audio'); el.controls = true; }
        else { el = document.createElement('p'); el.textContent = f.name; preview.appendChild(el); return; }
        el.src = url; el.style.maxWidth = '100%'; preview.appendChild(el);
      });
      if (fileInput.files.length) say(fileInput.files.length + ' Datei(en) ausgewählt (Vorschau lokal, noch kein Upload).');
    });
  }

  function stopStream() {
    if (stream) { stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; }
  }

  if (recBtn) {
    if (!navigator.mediaDevices || !window.MediaRecorder) {
      recBtn.disabled = true;
      memoState.textContent = 'Sprachmemo wird von diesem Browser nicht unterstützt – Audio-Datei oben anhängen geht immer.';
    } else {
      recBtn.addEventListener('click', function () {
        navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) {
          stream = s; chunks = [];
          recorder = new MediaRecorder(s);
          recorder.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
          recorder.onstop = function () {
            stopStream();
            var blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
            if (memoUrl) URL.revokeObjectURL(memoUrl);
            memoUrl = URL.createObjectURL(blob);
            memoAudio.src = memoUrl; memoAudio.hidden = false;
            memoDiscard.hidden = false;
            memoState.textContent = 'Sprachmemo aufgenommen (' + Math.round(blob.size / 1024) + ' KB). Anhören, verwerfen oder unten einwerfen.';
            recBtn.disabled = false; stopBtn.disabled = true;
          };
          recorder.start();
          recBtn.disabled = true; stopBtn.disabled = false;
          memoState.textContent = 'Aufnahme läuft … sprich einfach los. Max. 2 Minuten empfohlen.';
          setTimeout(function () { if (recorder && recorder.state === 'recording') recorder.stop(); }, 120000);
        }).catch(function () {
          memoState.textContent = 'Mikrofon nicht freigegeben. Ohne Mikro geht auch: Audio-Datei oben anhängen.';
        });
      });
      stopBtn.addEventListener('click', function () {
        if (recorder && recorder.state === 'recording') recorder.stop();
      });
      memoDiscard.addEventListener('click', function () {
        if (memoUrl) URL.revokeObjectURL(memoUrl);
        memoUrl = null; memoAudio.removeAttribute('src'); memoAudio.hidden = true;
        memoDiscard.hidden = true; memoState.textContent = 'Sprachmemo verworfen.';
      });
    }
  }

  var form = document.getElementById('einsendung');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var idee = document.getElementById('idee').value.trim();
      var link = document.getElementById('link').value.trim();
      // Strukturierter Eingang: GitHub Issue Form, vorbefüllt.
      // Produktionsagenten nehmen Issues mit Label "einsendung" sofort auf.
      var title = encodeURIComponent('[Einsendung] ' + (idee.slice(0, 60) || 'Neue Idee'));
      var body = encodeURIComponent(
        '## Idee / Szene / Pointe\n' + idee +
        '\n\n## Link\n' + (link || '–') +
        '\n\n## Datei / Sprachmemo\n' +
        (fileInput && fileInput.files.length ? 'Datei(en) auf der Website ausgewählt – bitte hier im Issue anhängen (Drag & Drop).' : '–') +
        (memoUrl ? '\nSprachmemo auf der Website aufgenommen – bitte hier im Issue als Audio anhängen.' : '') +
        '\n\n<!-- ID-Kette: Issue-Nummer = Einsendungs-ID, wird von Produktionsagenten übernommen. -->');
      var url = 'https://github.com/pollo60/offipark-site/issues/new?template=einsendung.yml&title=' + title + '&body=' + body;
      say('Weiter geht es im strukturierten Eingang (GitHub): Dort absenden, Dateien/Sprachmemo anhängen – die Produktionsagenten nehmen es sofort auf. Auf dieser Seite selbst wird nichts gespeichert.');
      window.open(url, '_blank', 'noopener');
    });
  }
})();
