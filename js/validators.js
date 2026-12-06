/* validators.js — Лаб 9, даалгавар 3. Функц бүр {ok, value, msg} буцаана */

const trimEnds = s => {                    // хоёр захын зайг хасна (trim-гүй)
  let a = 0, b = s.length;
  while (a < b && (s[a] === " " || s[a] === "\n" || s[a] === "\t")) a++;
  while (b > a && (s[b - 1] === " " || s[b - 1] === "\n" || s[b - 1] === "\t")) b--;
  return s.slice(a, b);
};
const res = (ok, value, msg) => ({ ok, value, msg: ok ? "" : msg });

function validateName(value) {
  const v = trimEnds(String(value));
  if (v === "") return res(false, v, "Нэрээ бичнэ үү.");
  if (v.length < 2 || v.length > 50) return res(false, v, "Нэр 2–50 тэмдэгт байна.");
  if (/\d/.test(v)) return res(false, v, "Нэр тоо агуулж болохгүй.");
  return res(true, v);
}

function validateEmail(value) {
  const v = String(value);
  if (v === "") return res(false, v, "И-мэйлээ бичнэ үү.");
  if (/\s/.test(v)) return res(false, v, "И-мэйл зай агуулж болохгүй.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return res(false, v, "Хэлбэр нь нэр@домэйн.өргөтгөл байна.");
  return res(true, v);
}

function validatePassword(value) {
  const v = String(value);
  if (v.length < 8) return res(false, v, "Нууц үг дор хаяж 8 тэмдэгт байна.");
  if (/\s/.test(v)) return res(false, v, "Нууц үг хоосон зай агуулж болохгүй.");
  if (!/[A-Za-zА-Яа-яЁёӨөҮү]/.test(v)) return res(false, v, "Нууц үг үсэг агуулна (кирилл эсвэл латин).");
  if (!/\d/.test(v)) return res(false, v, "Нууц үг тоо агуулна.");
  return res(true, v);
}

function validateMessage(value) {
  const v = trimEnds(String(value));
  if (v.length < 10 || v.length > 500) return res(false, v, "Санал хүсэлт 10–500 тэмдэгт байна (одоо " + v.length + ").");
  return res(true, v);
}