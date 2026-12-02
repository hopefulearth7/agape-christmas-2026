/* 신청 폼 검증. index.html 과 test.cjs 가 같이 쓴다.
   와이어프레임 기준 : 이름·연락처·함께 오시는 분·도슨트 전부 필수, 동의 필수.
   실패하면 토스트 문구 한 개를 돌려준다. */

function formatPhone(raw) {
  const d = String(raw).replace(/\D/g, '').slice(0, 11);
  if (d.length < 4) return d;
  if (d.length < 8) return d.slice(0, 3) + '-' + d.slice(3);
  if (d.length === 10) return d.slice(0, 3) + '-' + d.slice(3, 6) + '-' + d.slice(6);
  return d.slice(0, 3) + '-' + d.slice(3, 7) + '-' + d.slice(7);
}

function validate(values) {
  const errors = {};
  const name = String(values.name || '').trim();
  const phoneDigits = String(values.phone || '').replace(/\D/g, '');
  const withWhom = String(values.withWhom || '').trim();
  const docent = String(values.docent || '').trim();

  if (!name) errors.name = '성함을 입력해주세요.';
  else if (name.length > 20) errors.name = '성함이 너무 깁니다.';

  if (!phoneDigits) errors.phone = '연락처를 입력해주세요.';
  else if (!/^01[016789]\d{7,8}$/.test(phoneDigits)) errors.phone = '휴대폰 번호 형식이 맞지 않습니다.';

  if (!withWhom) errors.withWhom = '초대자 또는 함께 오시는 분을 입력해주세요.';
  if (!docent) errors.docent = '도슨트 타임을 선택해주세요.';
  if (!values.agree) errors.agree = '개인정보 수집 및 이용에 동의해주세요.';

  const blank = !name || !phoneDigits || !withWhom || !docent;
  let toast = '';
  if (blank) toast = '모두 입력해주세요';
  else if (errors.name || errors.phone) toast = '입력하신 내용을 다시 확인해주세요';
  else if (!values.agree) toast = '개인정보이용에 동의해주세요';

  return { ok: !toast, errors: errors, toast: toast };
}

if (typeof module === 'object' && module.exports) module.exports = { formatPhone, validate };
