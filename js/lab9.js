/* lab9.js — Даалгавар 1 (төрөл, хөрвүүлэлт) + Даалгавар 4 (validation-г form-той холбох) */

/* ---- 1. Console туршилт: F12 → Console дээр харагдана ---- */
console.table([
  { утга: 42, төрөл: typeof 42 }, { утга: "42", төрөл: typeof "42" },
  { утга: true, төрөл: typeof true }, { утга: null, төрөл: typeof null },
  { утга: undefined, төрөл: typeof undefined }, { утга: [1, 2], төрөл: typeof [1, 2] }
]);
console.log("0.1 + 0.2 = - lab9.js:9", 0.1 + 0.2, "| тэнцүү эсэх:", 0.1 + 0.2 === 0.3);
console.log("Хөрвүүлэлт: - lab9.js:10", Number("12"), Number("12px"), String(12) + 1, "5" * "2", "5" + 2, Boolean(""), Boolean("0"));
console.table({
  sumTo10: sumTo(10), factorial5: factorial(5), isPrime17: isPrime(17), countVowels: countVowels("Билэгт ус"),
  isPalindrome: isPalindrome("А роза упала на лапу Азора"), maxOf: maxOf([3, 9, 2]), digitSum1234: digitSum(1234)
});
console.log("fizzBuzz(15): - lab9.js:15", fizzBuzz(15).join(" "));

/* ---- 4. Form-той холбох ---- */
const fb = document.getElementById("feedbackForm");
if (fb) {
  const rules = { name: validateName, email: validateEmail, password: validatePassword, message: validateMessage };
  const show = (input, r) => {
    const err = input.parentElement.querySelector(".err");
    err.textContent = r.msg;
    input.classList.toggle("bad", !r.ok);
    input.classList.toggle("good", r.ok);
  };
  const check = input => { const r = rules[input.name](input.value); show(input, r); return r; };

  Object.keys(rules).forEach(k => {
    const el = fb.elements[k];
    el.addEventListener("blur", () => check(el));
    el.addEventListener("input", () => { if (el.classList.contains("bad") || el.classList.contains("good")) check(el); });
  });
  const counter = document.getElementById("msgCount");
  fb.elements.message.addEventListener("input", e => { counter.textContent = e.target.value.length + " / 500"; });

  fb.addEventListener("submit", e => {
    e.preventDefault();
    let ok = true;
    for (const k in rules) if (!check(fb.elements[k]).ok) ok = false;
    if (!ok) { fb.querySelector(".bad").focus(); return; }
    const data = { name: validateName(fb.elements.name.value).value, email: fb.elements.email.value,
                   message: validateMessage(fb.elements.message.value).value, date: new Date().toISOString() };
    try {
      const all = JSON.parse(localStorage.getItem("biligt-feedback")) || [];
      all.push(data); localStorage.setItem("biligt-feedback", JSON.stringify(all));
    } catch (err) {}
    const r = document.getElementById("fbResult");
    r.hidden = false; r.textContent = "✅ Баярлалаа, " + data.name + "! Санал хүсэлт хүлээн авлаа.";
    fb.reset(); counter.textContent = "0 / 500";
    fb.querySelectorAll("input,textarea").forEach(i => i.classList.remove("good", "bad"));
  });
}