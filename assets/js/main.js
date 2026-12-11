// 自己紹介カードの小さな動き：ふわっと出る・画像の拡大・PVの再生ボタン
document.documentElement.classList.add('js-ready');

// --- 画面に入ったら、ふわっと出す ---
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    }
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index, 4) * 60}ms`;
    observer.observe(item);
  });
} else {
  revealItems.forEach((item) => item.classList.add('is-in'));
}

// --- 画像をタップしたら大きく表示する ---
const viewer = document.getElementById('viewer');
if (viewer && typeof viewer.showModal === 'function') {
  const viewerImage = viewer.querySelector('img');
  const viewerCaption = viewer.querySelector('.viewer-caption');
  document.querySelectorAll('[data-full]').forEach((button) => {
    button.addEventListener('click', () => {
      viewerImage.src = button.dataset.full;
      viewerImage.alt = button.querySelector('img')?.alt ?? '';
      viewerCaption.textContent = button.dataset.caption ?? '';
      viewer.showModal();
    });
  });
  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) viewer.close();   // 暗いところを押しても閉じる
  });
}

// --- PV：最初は大きな再生ボタンだけ見せ、押したら操作バーを出して再生 ---
// （ガブりんのPV・ぺろりんのホールインワン動画の両方）
document.querySelectorAll('.pv-frame').forEach((pvFrame) => {
  const video = pvFrame.querySelector('video');
  const playButton = pvFrame.querySelector('.pv-play');
  if (!video || !playButton) return;
  video.controls = false;
  playButton.hidden = false;
  playButton.addEventListener('click', () => {
    playButton.hidden = true;
    video.controls = true;
    video.play().catch(() => { /* 再生できなかったときは操作バーから再生してもらう */ });
  });
});
