


document.addEventListener('DOMContentLoaded', () => {
  // menu button 処理（存在チェック必須）
  const menuButton = document.getElementById('menu-button');
  const closeButton = document.getElementById('close-button');
  const fullscreenMenu = document.getElementById('fullscreen-menu');
  if (menuButton && fullscreenMenu) {
    menuButton.addEventListener('click', () => {
      fullscreenMenu.classList.toggle('open');
    closeButton.addEventListener('click', () => {
    fullscreenMenu.classList.remove('open');
  });
    });
  }

  // concept-title 処理
  const title = document.querySelector('.concept-title');
  if (title) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          title.classList.add('in-view');
        }
      });
    });
    observer.observe(title);
  }

  // profiles 処理
  const profiles = document.querySelectorAll(".plofile-box");
  if (profiles.length > 0) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    }, { threshold: 0.3 });
    profiles.forEach(p => observer.observe(p));
  }

  // carousel 処理
  const container = document.querySelector('.carousel__container');
  if (container) {
    const images = container.querySelectorAll('img');
    const total = images.length;
    const anglePerImage = 360 / total;
    const radius = 400;

    images.forEach((img, i) => {
      const theta = anglePerImage * i;
      img.style.transform = `
        rotateY(${theta}deg)
        translateZ(${radius}px)
      `;
    });

    let currentAngle = 0;
    let rotationStarted = false;
    let rotationFinished = false;

    function handleWheel(e) {
      if (!rotationStarted || rotationFinished) return;

      e.preventDefault();
      currentAngle += e.deltaY * 0.2;

      if (currentAngle >= 160) {
        currentAngle = 160;
        rotationFinished = true;
        document.body.style.overflow = 'auto';
        document.querySelector('.carousel-wrapper').style.display = 'none';
      }

      container.style.transform = `rotateY(${-currentAngle}deg)`;
    }

    const carouselWrapper = document.querySelector('.carousel-wrapper');
    if (carouselWrapper) {
      const carouselObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !rotationStarted) {
            rotationStarted = true;
            window.addEventListener('wheel', handleWheel, { passive: false });
          }
        });
      }, { threshold: 0 });

      carouselObserver.observe(carouselWrapper);
    }
  }

  // tracks 処理
  const tracks = document.querySelectorAll('.track');
  if (tracks.length > 0) {
    let currentIndex = 0;

    function rotateTo(index) {
      const angle = index * 30; // 曲ごとの角度間隔
      const trackList = document.querySelector('.track-list');
      if (trackList) {
        trackList.style.transform = `rotate(-${angle}deg)`;
      }
      tracks.forEach(t => t.classList.remove('active'));
      if (tracks[index]) {
        tracks[index].classList.add('active');
        currentIndex = index;
      }
    }

    // もしどこかで rotateTo を呼ぶならグローバル化なども考慮
    window.rotateTo = rotateTo;
  }
});


const items = document.querySelectorAll(".timeline_content");
const line = document.querySelector(".timeline_line");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    } else {
      entry.target.classList.remove("show");
    }
  });

  // ページのスクロール位置に応じて線を伸ばす
  const visibleItems = document.querySelectorAll(".timeline_content.show").length;
  const totalItems = items.length;
  const progress = visibleItems / totalItems;

  line.style.height = `${progress * 100}%`; 
}, {
  threshold: 0.2
});

items.forEach(item => {
  observer.observe(item);
});





// アニメーション用関数
function animateText(element, finalText, charSet, delayBetweenChars = 30, iterationsCount = 5, perCharDelay = 50) {
  element.textContent = '';
  for (let i = 0; i < finalText.length; i++) {
    const span = document.createElement('span');
    span.textContent = charSet[Math.floor(Math.random() * charSet.length)];
    element.appendChild(span);
    
    setTimeout(() => {
      let iterations = 0;
      const interval = setInterval(() => {
        span.textContent = charSet[Math.floor(Math.random() * charSet.length)];
        iterations++;
        if (iterations > iterationsCount) {
          clearInterval(interval);
          span.textContent = finalText[i];
        }
      }, delayBetweenChars);
    }, i * perCharDelay);
  }
}

// タイトルアニメーション
const titleEl = document.getElementById('animated-title');
const titleText = titleEl.textContent;
const normalChars = '!@#$%^&*()_+-={}[]|;:,.<>?';
const crossChars = '+-*/.:•'; // ✖️専用

titleEl.textContent = '';
for (let i = 0; i < titleText.length; i++) {
  const span = document.createElement('span');
  if (titleText[i] === '✖️') {
    span.classList.add('cross');
    titleEl.appendChild(span);
    setTimeout(() => {
      let iterations = 0;
      const interval = setInterval(() => {
        span.textContent = crossChars[Math.floor(Math.random() * crossChars.length)];
        iterations++;
        if (iterations > 5) {
          clearInterval(interval);
          span.textContent = '✖️';
        }
      }, 20);
    }, i * 50);
  } else {
    titleEl.appendChild(span);
    setTimeout(() => {
      let iterations = 0;
      const interval = setInterval(() => {
        span.textContent = normalChars[Math.floor(Math.random() * normalChars.length)];
        iterations++;
        if (iterations > 5) {
          clearInterval(interval);
          span.textContent = titleText[i];
        }
      }, 20);
    }, i * 50);
  }
}

// pタグアニメーション（タイトル終了後に順番に）
const paragraphs = document.querySelectorAll('.text-box-special p');
let titleDuration = titleText.length * 50 + 5 * 20; // 大体のタイトル終了時間

paragraphs.forEach((p, idx) => {
  const finalText = p.textContent; // 元の文字列を保持
  p.textContent = ''; // 最初は空にしておく

  setTimeout(() => {
    animateText(p, finalText, normalChars, 20, 5, 30);
  }, titleDuration + idx * 500); // 段落ごとに遅延
});





  let currentSlide = 0;
  const slides = document.querySelectorAll('.slide');
  const totalSlides = slides.length;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.remove('active');
      if (i === index) slide.classList.add('active');
    });
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
  }

  // 5秒ごとに切り替え
  setInterval(nextSlide, 3000);


  document.addEventListener("DOMContentLoaded", () => {
  const targets = document.querySelectorAll(".text-box-special p");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // 子要素のpタグを1つずつ順番にアニメーション
        const children = entry.target.querySelectorAll("p");
        children.forEach((p, index) => {
          setTimeout(() => {
            p.classList.add("show");
          }, index * 400); // 0.4秒ずつ遅延
        });
        observer.unobserve(entry.target); // 一度だけ発火
      }
    });
  }, { threshold: 0.2 });

  // text-box-special を監視
  document.querySelectorAll(".text-box-special").forEach(box => {
    observer.observe(box);
  });
});




  

