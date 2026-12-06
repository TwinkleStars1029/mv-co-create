(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const config = window.MV_DEMO;
  const stage = $('stage');
  const playButton = $('play');
  const restartButton = $('restart');
  const scrub = $('scrub');
  const loop = $('loop');
  const clock = $('clock');
  const status = $('status');
  const valid = config && Number.isFinite(config.duration) && config.duration > 0 &&
    Array.isArray(config.variants) && config.variants.length > 0 &&
    config.variants.every(v => v && typeof v.id === 'string' && v.id.length > 0 && typeof v.name === 'string') &&
    new Set(config.variants.map(v => v.id)).size === config.variants.length && typeof config.render === 'function';
  if (!valid) {
    status.textContent = '預覽設定不完整，請檢查 demo.js 的段落長度、提案與畫面函式。';
    status.dataset.error = 'true';
    return;
  }

  let time = 0;
  let selected = config.variants[0];
  let playing = false;
  let frame = 0;
  let origin = 0;
  let renderFailed = false;
  const buttons = [];
  const formatTime = seconds => {
    const hundredths = Math.round(seconds * 100);
    const minutes = Math.floor(hundredths / 6000);
    const remainder = hundredths % 6000;
    return `${String(minutes).padStart(2, '0')}:${String(Math.floor(remainder / 100)).padStart(2, '0')}.${String(remainder % 100).padStart(2, '0')}`;
  };
  const announce = message => { status.textContent = message; };

  function draw() {
    scrub.value = String(time);
    scrub.setAttribute('aria-valuetext', `${formatTime(time)}，全長 ${formatTime(config.duration)}`);
    clock.textContent = `${formatTime(time)} / ${formatTime(config.duration)}`;
    try {
      config.render({ stage, time, duration: config.duration, variant: selected });
    } catch (error) {
      playing = false;
      cancelAnimationFrame(frame);
      renderFailed = true;
      playButton.textContent = '播放';
      [playButton, restartButton, scrub, loop, ...buttons].forEach(control => { control.disabled = true; });
      status.dataset.error = 'true';
      announce('畫面未能顯示，請檢查 demo.js 的畫面函式後重新開啟。');
      console.error(error);
    }
  }

  function sample(now) {
    const elapsed = (now - origin) / 1000;
    time = loop.checked ? elapsed % config.duration : Math.min(config.duration, elapsed);
  }

  function pause(message) {
    if (playing) sample(performance.now());
    playing = false;
    cancelAnimationFrame(frame);
    playButton.textContent = '播放';
    draw();
    if (!renderFailed && message) announce(message);
  }

  function tick(now) {
    if (!playing) return;
    sample(now);
    draw();
    if (renderFailed) return;
    if (!loop.checked && time >= config.duration) {
      pause('這段播放完畢。可以重播，或切換提案比較。');
      return;
    }
    frame = requestAnimationFrame(tick);
  }

  function play() {
    if (renderFailed) return;
    if (time >= config.duration) time = 0;
    playing = true;
    origin = performance.now() - time * 1000;
    playButton.textContent = '暫停';
    announce(`正在試看 ${selected.name}。`);
    cancelAnimationFrame(frame);
    draw();
    if (!renderFailed) frame = requestAnimationFrame(tick);
  }

  function seek(nextTime) {
    pause();
    time = Math.max(0, Math.min(config.duration, nextTime));
    draw();
    if (!renderFailed) announce('已停在指定時間。按播放接續，或切換提案比較這一瞬間。');
  }

  function choose(variant) {
    pause();
    selected = variant;
    buttons.forEach(button => {
      const active = button.dataset.id === selected.id;
      button.setAttribute('aria-pressed', String(active));
      button.querySelector('.version-tag').textContent = active ? '目前試看' : '點選試看';
    });
    $('current-name').textContent = selected.name;
    $('difference').textContent = selected.difference || '';
    draw();
    if (!renderFailed) announce(`目前試看 ${selected.name}，已暫停並保留進度。試看不代表定案。`);
  }

  $('title').textContent = config.title || '段落提案預覽';
  document.title = `${config.title || '段落預覽'} · MV 分段共創`;
  $('question').textContent = config.question || '';
  $('context').textContent = config.context || '';
  $('duration-badge').textContent = `${config.duration} 秒段落`;
  scrub.max = String(config.duration);
  config.variants.forEach(variant => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'version';
    button.dataset.id = variant.id;
    const name = document.createElement('span');
    name.className = 'version-name';
    name.textContent = variant.name;
    const tag = document.createElement('span');
    tag.className = 'version-tag';
    button.append(name, tag);
    button.addEventListener('click', () => choose(variant));
    buttons.push(button);
    $('versions').append(button);
  });

  playButton.addEventListener('click', () => playing ? pause('已暫停，按播放接續。') : play());
  restartButton.addEventListener('click', () => { pause(); time = 0; play(); });
  scrub.addEventListener('input', () => seek(Number(scrub.value)));
  loop.addEventListener('change', () => {
    if (playing) {
      // Rebase the clock when looping changes so elapsed full loops do not jump the playhead.
      origin = performance.now() - time * 1000;
    }
    announce(loop.checked ? '已開啟循環播放。' : '已關閉循環播放。');
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && playing) pause('已暫停，回來後可按播放接續。');
  });
  document.addEventListener('keydown', event => {
    if (renderFailed || (event.target !== document.body && event.target !== stage)) return;
    if (event.code === 'Space') {
      event.preventDefault();
      playing ? pause('已暫停，按播放接續。') : play();
    } else if (event.code === 'ArrowLeft' || event.code === 'ArrowRight') {
      event.preventDefault();
      seek(time + (event.code === 'ArrowRight' ? 0.25 : -0.25));
    }
  });
  [playButton, restartButton, scrub, loop].forEach(control => { control.disabled = false; });
  choose(selected);
})();
