// 1. 네비바 스크롤 제어
const navBar = document.getElementById('nav-bar');
const topHeader = document.getElementById('top-header');

window.addEventListener('scroll', () => {
    navBar.classList.toggle('scrolled', window.scrollY > topHeader.offsetHeight);
});

// 모바일 사이드바 제어 로직
const openBtn = document.getElementById('m-menu-open');
const closeBtn = document.getElementById('m-menu-close');
const sidebar = document.getElementById('m-sidebar');
const overlay = document.getElementById('m-overlay');

// 열기 함수
if (openBtn) {
    openBtn.addEventListener('click', () => {
        sidebar.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // 화면 스크롤 금지
    });
}

// 닫기 함수
const closeSidebar = () => {
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = ''; // 스크롤 복구
};

if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
if (overlay) overlay.addEventListener('click', closeSidebar);


// 2. TOP 9 차트 롤링 및 확장
const chartFrame = document.getElementById('chart-frame');
const chartGroups = document.querySelectorAll('.chart-group');
const viewAllBtn = document.getElementById('view-all-btn');
let cIdx = 0, chartTimer;

function startRolling() {
    if (chartTimer) clearInterval(chartTimer);
    chartTimer = setInterval(() => {
        chartGroups[cIdx].classList.remove('active');
        cIdx = (cIdx + 1) % chartGroups.length;
        chartGroups[cIdx].classList.add('active');
    }, 4000);
}
startRolling();

viewAllBtn.onclick = () => {
    const isExp = chartFrame.classList.toggle('expanded');
    if (isExp) {
        clearInterval(chartTimer);
        viewAllBtn.innerHTML = '접기 <i class="xi-angle-up"></i>';
    } else {
        startRolling();
        viewAllBtn.innerHTML = '전체보기 <i class="xi-angle-down"></i>';
    }
};

// 3. 플레이리스트 좌우 드래그 스크롤
const slider = document.getElementById('playlist-slider'); // ID 확인 필수
let isDown = false;
let startX;
let scrollLeft;

// 마우스 누를 때
slider.addEventListener('mousedown', (e) => {
    isDown = true;
    slider.classList.add('active');
    slider.style.cursor = 'grabbing';
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
});

// 마우스가 영역을 벗어날 때
slider.addEventListener('mouseleave', () => {
    isDown = false;
    slider.style.cursor = 'grab';
});

// 마우스 뗄 때
slider.addEventListener('mouseup', () => {
    isDown = false;
    slider.style.cursor = 'grab';
});

// 마우스 움직일 때 (핵심 로직)
slider.addEventListener('mousemove', (e) => {
    if (!isDown) return; // 클릭 상태가 아니면 무시
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 2.5; // 곱하는 숫자가 높을수록 스크롤 속도가 빨라짐
    slider.scrollLeft = scrollLeft - walk;
});

// 4. 배너 슬라이드
const banners = document.querySelectorAll('.banner-slide');
let bIdx = 0;
setInterval(() => {
    banners[bIdx].classList.remove('active');
    bIdx = (bIdx + 1) % banners.length;
    banners[bIdx].classList.add('active');
}, 5000);
