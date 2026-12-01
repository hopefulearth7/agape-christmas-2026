/* 신청 폼 검증 로직. index.html 과 test.cjs 양쪽에서 쓴다.
   제출은 어디로도 보내지 않는다 (UI 전용). */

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

  if (!name) errors.name = '성함을 입력해주세요.';
  else if (name.length > 20) errors.name = '성함이 너무 깁니다.';

  if (!phoneDigits) errors.phone = '연락처를 입력해주세요.';
  else if (!/^01[016789]\d{7,8}$/.test(phoneDigits)) errors.phone = '휴대폰 번호 형식이 맞지 않습니다.';

  if (!values.agree) errors.agree = '개인정보 수집 및 이용에 동의해주세요.';

  return { ok: Object.keys(errors).length === 0, errors };
}

if (typeof module === 'object' && module.exports) module.exports = { formatPhone, validate };
