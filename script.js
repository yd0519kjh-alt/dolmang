async function initSliders() {
    try {
        // 1. JSON 데이터 가져오기 (상대 경로 'static/...' 사용으로 경로 에러 방지)
        const response = await fetch('static/data/banners.json');
        if (!response.ok) throw new Error("배너 데이터를 불러오지 못했습니다.");
        const data = await response.json();

        // -----------------------------------------
        // 2. 메인 슬라이더 초기화
        // -----------------------------------------
        const mainWrapper = document.getElementById('main-slider-wrapper');
        const mainPageInfo = document.getElementById('slider-page');

        if (mainWrapper && data.mainBanners) {
            mainWrapper.innerHTML = data.mainBanners.map(banner => `
                <div class="slide">
                    <a href="${banner.link || '#'}">
                        <img src="${banner.image}" alt="메인 배너" onerror="this.src='static/img/book_detail.jpg'">
                    </a>
                </div>
            `).join('');

            let mainIdx = 0;
            const mainCount = data.mainBanners.length;

            if (mainPageInfo) mainPageInfo.innerText = `1 / ${mainCount}`;

            const moveMain = (dir) => {
                mainIdx = (mainIdx + dir + mainCount) % mainCount;
                mainWrapper.style.transform = `translateX(-${mainIdx * 100}%)`;
                if (mainPageInfo) mainPageInfo.innerText = `${mainIdx + 1} / ${mainCount}`;
            };

            // 버튼 이벤트
            document.getElementById('main-next')?.addEventListener('click', () => moveMain(1));
            document.getElementById('main-prev')?.addEventListener('click', () => moveMain(-1));

            // 자동 슬라이드 (마우스 올리면 일시정지)
            let mainInterval = setInterval(() => moveMain(1), 5000);
            mainWrapper.parentElement.onmouseenter = () => clearInterval(mainInterval);
            mainWrapper.parentElement.onmouseleave = () => mainInterval = setInterval(() => moveMain(1), 5000);
        }

        // -----------------------------------------
        // 3. 서브 슬라이더 초기화 (이달의 책 등)
        // -----------------------------------------
        const subContainer = document.getElementById('sub-slider-content');
        
        if (subContainer && data.subBanners) {
            subContainer.innerHTML = `
                <div id="sub-wrapper" style="display:flex; transition: transform 0.6s cubic-bezier(0.25, 1, 0.5, 1); width:100%; height:100%;">
                    ${data.subBanners.map(sub => `
                        <div style="min-width: 100%; padding: 30px 20px; display: flex; flex-direction: column; align-items: center; text-align: center; box-sizing: border-box;">
                            <div style="background:#fdfdfd; width:100%; height:180px; border-radius:15px; display:flex; justify-content:center; align-items:center; margin-bottom:15px; border: 1px solid #f0f0f0; overflow:hidden;">
                                <img src="${sub.image}" style="width:110px; border-radius:4px; box-shadow:0 10px 25px rgba(0,0,0,0.1);" onerror="this.src='static/img/sub1.jpg'">
                            </div>
                            <div style="color:#5db334; font-weight:bold; font-size:12px; margin-bottom:8px; letter-spacing:-0.5px;">${sub.label}</div>
                            <div style="font-weight:700; font-size:16px; color:#333; line-height:1.4; word-break:keep-all;">${sub.title}</div>
                        </div>
                    `).join('')}
                </div>
            `;

            const subWrapper = document.getElementById('sub-wrapper');
            let subIdx = 0;
            const subCount = data.subBanners.length;

            // 서브 자동 슬라이드
            let subInterval = setInterval(() => {
                if (subWrapper) {
                    subIdx = (subIdx + 1) % subCount;
                    subWrapper.style.transform = `translateX(-${subIdx * 100}%)`;
                }
            }, 3500);

            subContainer.onmouseenter = () => clearInterval(subInterval);
            subContainer.onmouseleave = () => subInterval = setInterval(() => {
                subIdx = (subIdx + 1) % subCount;
                subWrapper.style.transform = `translateX(-${subIdx * 100}%)`;
            }, 3500);
        }

    } catch (error) {
        console.error("슬라이더 초기화 실패:", error);
    }
}

// 로드 시점 안전하게 잡기
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSliders);
} else {
    initSliders();
}