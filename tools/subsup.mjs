// 그림 캡션(SVG 의 title·desc)에 글자 그대로 적힌 첨자(V_m, e^(−t/τ))를 <sub>/<sup> 로 바꾼다.
const HANGUL_SUBS = ['나머지', '둘레', '길이', '제곱', '선형', '유효', '국소', '공기', '궤도', '열림', '풀림', '최대', '최소', '전체', '외부', '대기', '입체', '섞임', '공존', '측정', '아래', '안', '밖', '위', '공', '관', '근', '액', '증'];
const BASE = String.raw`(?<![A-Za-z]{3}(?=[A-Za-z]_))([\p{L}\p{M}\p{N}\)\]′⁺⁻²³∥∮])`;
const TOK = String.raw`[A-Za-zÀ-ɏα-ωΑ-Ωϕϑℏħℓ0-9₀-₉∥⊥⊙]`;
export function prettySubSup(t) {
  if (!t || !/[_^]/.test(t)) return t;
  const sup = (_, b, s) => `${b}<sup>${s}</sup>`;
  const sub = (_, b, s) => `${b}<sub>${s}</sub>`;
  const supParen = /([^\s^_])\^\(((?:[^()]|\([^()]*\))*)\)/gu;
  t = t.replace(supParen, sup).replace(supParen, sup)
    .replace(/([^\s^_])\^\{([^{}]*)\}/gu, sup)
    .replace(/([^\s^_])\^([0-9]+\/[0-9]+|½|⅓|¼)/gu, sup)
    .replace(new RegExp(String.raw`([^\s^_])\^([+−-]?${TOK}+)`, 'gu'), sup);
  t = t.replace(new RegExp(BASE + String.raw`_\{([^{}]*)\}`, 'gu'), sub)
    .replace(new RegExp(BASE + String.raw`_\(([^()]*)\)`, 'gu'), sub)
    .replace(/k_BT/g, 'k<sub>B</sub>T')
    .replace(new RegExp(BASE + String.raw`_([0-9]+\/[0-9]+)`, 'gu'), sub)
    .replace(new RegExp(BASE + String.raw`_(&[lg]t;)`, 'gu'), sub)
    .replace(new RegExp(BASE + String.raw`_(${TOK}+?)(?=${TOK}_|(?!${TOK}))`, 'gu'), sub)
    .replace(new RegExp(BASE + `_(${HANGUL_SUBS.join('|')})`, 'gu'), sub);
  return t;
}
