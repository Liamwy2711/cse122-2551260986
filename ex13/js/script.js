const digitImages = [
  document.querySelector('#gio-chuc'),
  document.querySelector('#gio-don-vi'),
  document.querySelector('#phut-chuc'),
  document.querySelector('#phut-don-vi'),
  document.querySelector('#giay-chuc'),
  document.querySelector('#giay-don-vi'),
];
const clock = document.querySelector('#dong-ho');
const timeText = document.querySelector('#gio-he-thong');
const greeting = document.querySelector('#loi-chao');

function updateClock() {
  const now = new Date();
  const parts = [now.getHours(), now.getMinutes(), now.getSeconds()]
    .flatMap((value) => [Math.floor(value / 10), value % 10]);

  digitImages.forEach((image, index) => {
    image.src = `images/0${parts[index]}.gif`;
    image.alt = String(parts[index]);
  });

  timeText.textContent = now.toLocaleTimeString('vi-VN', { hour12: false });
  greeting.textContent = now.getHours() < 12
    ? 'Chào buổi sáng!'
    : now.getHours() < 18
      ? 'Chào buổi chiều!'
      : 'Chào buổi tối!';
}

updateClock();
window.setInterval(updateClock, 1000);
