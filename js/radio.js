'use strict';

(() => {
  const audio = $('#audio');
  audio.volume = 0.55;
  let trackIndex = 0;
  let intent = 0;
  let wantsAudio = false;
  function updatePlayer() {
    const playing = !audio.paused && !audio.ended && !audio.error;
    document.body.classList.toggle('playing', playing);
    $('#receiver-led').textContent = playing ? 'NO AR' : 'EM ESPERA';
    $('#track-title').textContent = tracks[trackIndex].title;
    $$('[data-track]').forEach(el => el.setAttribute('aria-pressed', String(Number(el.dataset.track) === trackIndex)));
    $$('[data-toggle-audio]').forEach(el => el.setAttribute('aria-pressed', String(playing)));
    const sound = $('.sound-toggle');
    setIcon(sound, playing ? 'volume-2' : 'volume-x');
    $('span', sound).textContent = playing ? 'Som ligado' : 'Som desligado';
    const play = $('.hero-play');
    setIcon(play, playing ? 'pause' : 'play');
    play.lastElementChild.textContent = playing ? 'Pausar rádio' : 'Ouvir a rádio';
    const transport = $('.main-play');
    setIcon(transport, playing ? 'pause' : 'play');
    transport.setAttribute('aria-label', playing ? 'Pausar faixa' : 'Reproduzir faixa');
  }
  async function startAudio() {
    const request = ++intent;
    wantsAudio = true;
    if (!audio.getAttribute('src')) audio.src = 'assets/audio/' + tracks[trackIndex].file + '.mp3';
    try {
      await audio.play();
    } catch {
      if (request !== intent) return;
      wantsAudio = false;
      announce('Não foi possível reproduzir a faixa. Toque em reproduzir para tentar novamente.');
    }
    updatePlayer();
  }
  function selectTrack(i, play) {
    if (i !== trackIndex) {
      ++intent;
      trackIndex = i;
      audio.src = 'assets/audio/' + tracks[i].file + '.mp3';
    }
    updatePlayer();
    if (play) startAudio();
  }
  $$('[data-toggle-audio]').forEach(button => button.addEventListener('click', () => {
    if (wantsAudio) {
      ++intent;
      wantsAudio = false;
      audio.pause();
      updatePlayer();
    } else {
      startAudio();
    }
  }));
  $$('[data-track]').forEach(button => button.addEventListener('click', () => selectTrack(Number(button.dataset.track), true)));
  $('#next-track').addEventListener('click', () => selectTrack(cycle(trackIndex, 1, tracks.length), wantsAudio));
  ['playing','pause','ended','error'].forEach(type => audio.addEventListener(type, updatePlayer));
})();
