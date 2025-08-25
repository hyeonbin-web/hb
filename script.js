let currentSlide = 0; // 첫 번째 배너의 현재 슬라이드 인덱스
const slides = document.querySelectorAll('.banner-images img'); // 첫 번째 배너 이미지들
const totalSlides = slides.length; // 첫 번째 배너 이미지의 개수
let isTransitioning = false; // 첫 번째 배너 전환 중인지 여부 확인

// 두 번째 배너의 슬라이드 관련 변수
let currentSlide2 = 0; // 두 번째 배너의 현재 슬라이드 인덱스
const slides2 = document.querySelectorAll('.second-banner-images img'); // 두 번째 배너 이미지들
const totalSlides2 = slides2.length; // 두 번째 배너 이미지의 개수
let isTransitioning2 = false; // 두 번째 배너 전환 중인지 여부 확인

// 첫 번째 배너 슬라이드 이동 함수
function moveBanner(direction) {
    if (isTransitioning) return;  // 첫 번째 배너 전환 중일 경우 클릭 방지

    isTransitioning = true;  // 전환 시작

    // 현재 슬라이드 번호 업데이트
    currentSlide += direction;

    // 마지막 슬라이드에서 첫 번째 이미지로 즉시 이동
    if (currentSlide >= totalSlides) {
        currentSlide = 0;  // 첫 번째 배너로 돌아감
        const bannerContainer = document.querySelector('.banner-images');
        
        // 애니메이션 없이 위치를 리셋
        bannerContainer.style.transition = 'none';
        bannerContainer.style.transform = `translateX(-${currentSlide * 1920}px)`; // 첫 번째 배너로 바로 이동

        // 0초 후에 애니메이션 효과 다시 적용 (즉시 첫 번째 배너로 돌아갔으면 애니메이션 부여)
        setTimeout(() => {
            bannerContainer.style.transition = 'transform 1s ease-in-out'; // 애니메이션 재적용
            moveBanner(1);  // 첫 번째 배너로 돌아간 후, 다시 슬라이드 이동
        }, 50);
    } else if (currentSlide < 0) {
        currentSlide = totalSlides - 1;  // 첫 번째 배너의 마지막으로 돌아감
    }

    // 첫 번째 배너 이미지를 이동시킴
    const bannerContainer = document.querySelector('.banner-images');
    bannerContainer.style.transform = `translateX(-${currentSlide * 1920}px)`; // 1920은 이미지 너비

    // 애니메이션이 끝나면 isTransitioning 플래그를 리셋
    setTimeout(() => {
        isTransitioning = false;
    }, 1000);  // 1초 후에 다시 전환 가능
}

// 두 번째 배너 슬라이드 이동 함수
function moveBanner2(direction) {
    if (isTransitioning2) return;  // 두 번째 배너 전환 중일 경우 클릭 방지

    isTransitioning2 = true;  // 전환 시작

    // 현재 슬라이드 번호 업데이트
    currentSlide2 += direction;

    // 마지막 슬라이드에서 첫 번째 이미지로 즉시 이동
    if (currentSlide2 >= totalSlides2) {
        currentSlide2 = 0;  // 두 번째 배너로 돌아감
        const bannerContainer2 = document.querySelector('.second-banner-images');
        
        // 애니메이션 없이 위치를 리셋
        bannerContainer2.style.transition = 'none';
        bannerContainer2.style.transform = `translateX(-${currentSlide2 * 1920}px)`; // 첫 번째 배너로 바로 이동

        // 0초 후에 애니메이션 효과 다시 적용 (즉시 첫 번째 배너로 돌아갔으면 애니메이션 부여)
        setTimeout(() => {
            bannerContainer2.style.transition = 'transform 1s ease-in-out'; // 애니메이션 재적용
            moveBanner2(1);  // 첫 번째 배너로 돌아간 후, 다시 슬라이드 이동
        }, 50);
    } else if (currentSlide2 < 0) {
        currentSlide2 = totalSlides2 - 1;  // 두 번째 배너의 마지막으로 돌아감
    }

    // 두 번째 배너 이미지를 이동시킴
    const bannerContainer2 = document.querySelector('.second-banner-images');
    bannerContainer2.style.transform = `translateX(-${currentSlide2 * 1920}px)`; // 1920은 이미지 너비

    // 애니메이션이 끝나면 isTransitioning2 플래그를 리셋
    setTimeout(() => {
        isTransitioning2 = false;
    }, 1000);  // 1초 후에 다시 전환 가능
}

// 첫 번째 배너 자동 슬라이드 타이머
setInterval(() => {
    moveBanner(1); // 1씩 증가시켜서 첫 번째 배너로 이동
}, 5000); // 5초마다 첫 번째 배너가 이동

// 두 번째 배너 자동 슬라이드 타이머
setInterval(() => {
    moveBanner2(1); // 1씩 증가시켜서 두 번째 배너로 이동
}, 5000); // 5초마다 두 번째 배너가 이동
