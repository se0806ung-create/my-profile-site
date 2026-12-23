// 모바일 메뉴
const menuButton = document.getElementById('menu-button');
const menu = document.getElementById('menu');

function setMenu(open) {
  menu.classList.toggle('hidden', !open);
  menu.classList.toggle('flex', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
}

menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
});
menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

// 스크롤 등장 효과와 현재 섹션 메뉴 강조
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove('pending');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach((element) => {
    element.classList.add('pending');
    revealObserver.observe(element);
  });

  // 화면 가운데를 지나는 섹션을 현재 섹션으로 본다
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll('.nav-link').forEach((link) => {
        const current = link.getAttribute('href') === `#${entry.target.id}`;
        link.setAttribute('aria-current', String(current));
      });
    });
  }, { rootMargin: '-50% 0px -50% 0px' });

  document.querySelectorAll('main section').forEach((section) => sectionObserver.observe(section));
}

// 이메일 복사
const copyButton = document.getElementById('copy-button');
const copyStatus = document.getElementById('copy-status');

copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copyButton.dataset.email);
    copyStatus.textContent = '이메일 주소를 복사했습니다.';
  } catch {
    copyStatus.textContent = '복사하지 못했습니다. 주소를 직접 선택해 복사해 주세요.';
  }
});

document.getElementById('year').textContent = new Date().getFullYear();
