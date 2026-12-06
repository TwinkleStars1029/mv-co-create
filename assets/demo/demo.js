/* Copy this folder into a project, then replace this sample configuration and renderer. */
window.MV_DEMO = {
  title: '同一句話，放在哪裡更有感覺？',
  question: '這次只比較文字的位置：靠左，或置中。',
  context: '兩案使用相同文字、背景與進出場時間。這是無聲示例，不用來判斷歌曲節奏。',
  duration: 6,
  variants: [
    { id: 'left', name: 'A · 靠左留白', difference: '文字靠左，右側保留空間，像把一句話輕輕說給你聽。' },
    { id: 'center', name: 'B · 中央聚焦', difference: '文字置中，視線集中在句子上，讓這一刻更像一句宣告。' }
  ],
  render({ stage, time, duration, variant }) {
    if (!stage.querySelector('.sample-caption')) {
      stage.innerHTML = '<div class="sample-background" aria-hidden="true"></div>' +
        '<div class="sample-orbit" aria-hidden="true"></div>' +
        '<span class="sample-label">想像中的片刻</span>' +
        '<div class="sample-caption"><small>此刻 · 示意文字</small><strong>讓光停在這一刻</strong></div>' +
        '<span class="sample-foot">假文字與程式背景 · 無聲</span>';
    }
    const caption = stage.querySelector('.sample-caption');
    const orbit = stage.querySelector('.sample-orbit');
    const clamp = value => Math.min(1, Math.max(0, value));
    const ease = value => 1 - Math.pow(1 - clamp(value), 3);
    const entry = ease(time / 0.75);
    const exit = ease((time - (duration - 0.8)) / 0.8);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    caption.style.textAlign = variant.id === 'left' ? 'left' : 'center';
    caption.style.top = '44%';
    caption.style.opacity = String(entry * (1 - exit));
    caption.style.transform = `translateY(calc(-50% + ${(1 - entry) * 18 - exit * 12}px))`;
    orbit.style.transform = `rotate(${reducedMotion ? -14 : -14 + time * 2}deg)`;
    stage.dataset.variant = variant.id;
  }
};
