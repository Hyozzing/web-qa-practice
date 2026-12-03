const nameForm = document.querySelector('#name-form');
nameForm.addEventListener('submit', event => {
  event.preventDefault();
  const value = document.querySelector('#display-name').value.trim();
  document.querySelector('#name-message').textContent = value ? value + ' 님의 이름을 저장했어요.' : '테스트 이름을 입력해 주세요.';
});

const allowedTypes = new Set(['image/png', 'image/jpeg', 'image/webp']);
document.querySelector('#image-file').addEventListener('change', event => {
  const file = event.target.files[0];
  const message = document.querySelector('#image-message');
  if (!file) message.textContent = '선택된 파일이 없어요.';
  else if (!allowedTypes.has(file.type)) message.textContent = '지원하지 않는 이미지 형식이에요.';
  else if (file.size > 10_000_000) message.textContent = '최대 파일 용량은 10,000,000바이트예요.';
  else message.textContent = file.name + ' · 이미지 입력 조건을 충족했어요.';
});

async function readPalette(path) {
  const output = document.querySelector('#network-message');
  const buttons = [...document.querySelectorAll('#network-title ~ .actions button')];
  buttons.forEach(button => { button.disabled = true; });
  output.textContent = '요청 중…';
  try {
    const response = await fetch(path, { cache:'no-store' });
    if (!response.ok) throw new Error('HTTP ' + response.status + ' · ' + path);
    const data = await response.json();
    output.textContent = 'HTTP ' + response.status + ' · 색상 ' + data.palette.length + '개를 불러왔어요.';
    console.info('[QA Lab] JSON 응답', data);
  } catch (error) {
    output.textContent = '요청 실패 · ' + error.message;
    console.error('[QA Lab] 실습 요청 실패', error);
  } finally {
    buttons.forEach(button => { button.disabled = false; });
  }
}
document.querySelector('#request-ok').addEventListener('click', () => readPalette('./palette.json'));
document.querySelector('#request-error').addEventListener('click', () => readPalette('./missing-palette.json'));
