/* ============================================
   24-1638CabigonScript.js
   HCI101 Midterm — Aerol Eugenio Cabigon
   24-1638 | SBIT-2D | QCU | 2026
   ============================================ */

// ── Navigation ────────────────────────────────

function enterSite() {
  document.getElementById('landing').style.display = 'none';
  document.getElementById('app').style.display = 'block';
}

function show(id) {
  document.querySelectorAll('.sec').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nb').forEach(b => b.classList.remove('active'));
  document.getElementById('s-' + id).classList.add('active');
  var btn = document.querySelector('[data-s="' + id + '"]');
  if (btn) btn.classList.add('active');
}

function toggleMob() {
  var m = document.getElementById('mobnav');
  m.style.display = m.style.display === 'flex' ? 'none' : 'flex';
}

// ── Helpers ───────────────────────────────────

function val(id)  { return document.getElementById(id).value.trim(); }
function clr(id)  { document.getElementById(id).value = ''; }

function setOut(id, msg, isErr) {
  var el = document.getElementById(id);
  el.textContent = msg;
  el.className = isErr ? 'out err' : 'out';
}
function clearOut(id) {
  var el = document.getElementById(id);
  el.textContent = '';
  el.className = 'out';
}

// ── INPUT / OUTPUT ────────────────────────────

// IO-01: Temperature Converter
function runIO1() {
  var c = parseFloat(val('io1'));
  if (isNaN(c)) { setOut('io1-o', '⚠ Please enter a temperature.', true); return; }
  var f = (c * 9/5) + 32;
  var k = c + 273.15;
  setOut('io1-o',
    '> Input     : ' + c + ' °C\n' +
    '> Fahrenheit: ' + f.toFixed(2) + ' °F\n' +
    '> Kelvin    : ' + k.toFixed(2) + ' K'
  );
}
function clrIO1() { clr('io1'); clearOut('io1-o'); }

// IO-02: BMI Calculator
function runIO2() {
  var w = parseFloat(val('io2w'));
  var h = parseFloat(val('io2h'));
  if (isNaN(w) || isNaN(h)) { setOut('io2-o', '⚠ Please enter both weight and height.', true); return; }
  if (w <= 0 || h <= 0)     { setOut('io2-o', '⚠ Values must be greater than 0.', true); return; }
  var hm  = h / 100;
  var bmi = w / (hm * hm);
  setOut('io2-o',
    '> Weight : ' + w + ' kg\n' +
    '> Height : ' + h + ' cm\n' +
    '> BMI    : ' + bmi.toFixed(2)
  );
}
function clrIO2() { clr('io2w'); clr('io2h'); clearOut('io2-o'); }

// IO-03: Word Reverser
function runIO3() {
  var text = val('io3');
  if (!text) { setOut('io3-o', '⚠ Please enter some text.', true); return; }
  var rev = text.split('').reverse().join('');
  setOut('io3-o',
    '> Original: ' + text + '\n' +
    '> Reversed: ' + rev
  );
}
function clrIO3() { clr('io3'); clearOut('io3-o'); }

// IO-04: Bill Splitter
function runIO4() {
  var bill   = parseFloat(val('io4b'));
  var people = parseInt(val('io4p'));
  if (isNaN(bill) || isNaN(people)) { setOut('io4-o', '⚠ Please fill in both fields.', true); return; }
  if (bill <= 0)   { setOut('io4-o', '⚠ Bill amount must be greater than 0.', true); return; }
  if (people <= 0) { setOut('io4-o', '⚠ Number of people must be at least 1.', true); return; }
  var share = bill / people;
  setOut('io4-o',
    '> Total Bill  : ₱' + bill.toFixed(2) + '\n' +
    '> People      : ' + people + '\n' +
    '> Each Pays   : ₱' + share.toFixed(2)
  );
}
function clrIO4() { clr('io4b'); clr('io4p'); clearOut('io4-o'); }

// IO-05: Initials Generator
function runIO5() {
  var name = val('io5');
  if (!name) { setOut('io5-o', '⚠ Please enter your full name.', true); return; }
  var parts    = name.split(' ').filter(function(n) { return n.length > 0; });
  var initials = parts.map(function(n) { return n[0].toUpperCase(); }).join('.');
  setOut('io5-o',
    '> Full Name: ' + name + '\n' +
    '> Initials : ' + initials
  );
}
function clrIO5() { clr('io5'); clearOut('io5-o'); }

// ── VARIABLES & DATA TYPES ────────────────────

// VAR-01: String Methods
function runV1() {
  var str = val('v1');
  if (!str) { setOut('v1-o', '⚠ Please enter a sentence.', true); return; }
  setOut('v1-o',
    '> Original  : "' + str + '"\n' +
    '> uppercase : "' + str.toUpperCase() + '"\n' +
    '> lowercase : "' + str.toLowerCase() + '"\n' +
    '> length    : '  + str.length + ' characters\n' +
    '> reversed  : "' + str.split('').reverse().join('') + '"'
  );
}
function clrV1() { clr('v1'); clearOut('v1-o'); }

// VAR-02: Math Operations
function runV2() {
  var n = parseFloat(val('v2'));
  if (isNaN(n)) { setOut('v2-o', '⚠ Please enter a number.', true); return; }
  setOut('v2-o',
    '> Input     : ' + n + '\n' +
    '> sqrt(' + n + ')  = ' + Math.sqrt(n).toFixed(4) + '\n' +
    '> pow(' + n + ',2) = ' + Math.pow(n, 2) + '\n' +
    '> abs(-' + n + ') = ' + Math.abs(-n) + '\n' +
    '> floor    = ' + Math.floor(n) + '\n' +
    '> ceil     = ' + Math.ceil(n)
  );
}
function clrV2() { clr('v2'); clearOut('v2-o'); }

// VAR-03: Array Methods
function runV3() {
  var raw = val('v3');
  if (!raw) { setOut('v3-o', '⚠ Please enter numbers separated by commas.', true); return; }
  var arr = raw.split(',').map(function(s) { return parseFloat(s.trim()); }).filter(function(n) { return !isNaN(n); });
  if (arr.length < 2) { setOut('v3-o', '⚠ Enter at least 2 valid numbers.', true); return; }
  var sorted  = arr.slice().sort(function(a, b) { return a - b; });
  var doubled = arr.map(function(n) { return n * 2; });
  var big     = arr.filter(function(n) { return n > arr[0]; });
  setOut('v3-o',
    '> Original : [' + arr.join(', ') + ']\n' +
    '> sorted   : [' + sorted.join(', ') + ']\n' +
    '> doubled  : [' + doubled.join(', ') + ']\n' +
    '> sum      : ' + arr.reduce(function(a, b) { return a + b; }, 0)
  );
}
function clrV3() { clr('v3'); clearOut('v3-o'); }

// VAR-04: Nested Object
function runV4() {
  var name = val('v4n');
  var age  = parseInt(val('v4a'));
  var sub  = val('v4s');
  if (!name || isNaN(age) || !sub) { setOut('v4-o', '⚠ Please fill in all fields.', true); return; }
  if (age < 1 || age > 120)        { setOut('v4-o', '⚠ Enter a valid age (1–120).', true); return; }
  setOut('v4-o',
    '> profile = {\n' +
    '>   name : "' + name + '",\n' +
    '>   age  : ' + age + ',\n' +
    '>   info : {\n' +
    '>     favSubject: "' + sub + '"\n' +
    '>   }\n' +
    '> }'
  );
}
function clrV4() { clr('v4n'); clr('v4a'); clr('v4s'); clearOut('v4-o'); }

// VAR-05: typeof Checker
function runV5() {
  var input = val('v5');
  if (!input) { setOut('v5-o', '⚠ Please enter a value.', true); return; }
  var detectedType;
  if (input === 'true' || input === 'false') {
    detectedType = 'boolean';
  } else if (!isNaN(Number(input))) {
    detectedType = 'number';
  } else if (input === 'null') {
    detectedType = 'object (null)';
  } else if (input === 'undefined') {
    detectedType = 'undefined';
  } else {
    detectedType = 'string';
  }
  setOut('v5-o',
    '> Input     : "' + input + '"\n' +
    '> typeof    : ' + detectedType + '\n\n' +
    '> Common types:\n' +
    '>   number   → 42, 3.14\n' +
    '>   string   → "hello"\n' +
    '>   boolean  → true / false\n' +
    '>   object   → null, {}'
  );
}
function clrV5() { clr('v5'); clearOut('v5-o'); }

// ── CONDITIONALS ─────────────────────────────

// COND-01: Password Strength
function runC1() {
  var pass = val('c1');
  if (!pass) { setOut('c1-o', '⚠ Please enter a password.', true); return; }
  var hasUpper  = /[A-Z]/.test(pass);
  var hasLower  = /[a-z]/.test(pass);
  var hasNum    = /[0-9]/.test(pass);
  var hasSymbol = /[^A-Za-z0-9]/.test(pass);
  var strength, tip;
  if (pass.length >= 12 && hasUpper && hasLower && hasNum && hasSymbol) {
    strength = '🟢 STRONG';   tip = 'Great password!';
  } else if (pass.length >= 8 && ((hasUpper && hasNum) || (hasNum && hasSymbol))) {
    strength = '🟡 MEDIUM';   tip = 'Add symbols or length to improve.';
  } else {
    strength = '🔴 WEAK';     tip = 'Too short or too simple.';
  }
  setOut('c1-o',
    '> Password  : ' + pass + '\n' +
    '> Length    : ' + pass.length + ' chars\n' +
    '> Uppercase : ' + (hasUpper  ? '✅' : '❌') + '\n' +
    '> Numbers   : ' + (hasNum    ? '✅' : '❌') + '\n' +
    '> Symbols   : ' + (hasSymbol ? '✅' : '❌') + '\n' +
    '> Strength  : ' + strength + '\n' +
    '> Tip       : ' + tip
  );
}
function clrC1() { clr('c1'); clearOut('c1-o'); }

// COND-02: Season Checker
function runC2() {
  var m = parseInt(val('c2'));
  if (isNaN(m) || m < 1 || m > 12) { setOut('c2-o', '⚠ Enter a month number from 1 to 12.', true); return; }
  var months = ['January','February','March','April','May','June',
                'July','August','September','October','November','December'];
  var season, emoji;
  switch (true) {
    case m >= 3 && m <= 5:  season = 'Spring 🌸'; emoji = '🌤'; break;
    case m >= 6 && m <= 8:  season = 'Summer ☀️'; emoji = '🌞'; break;
    case m >= 9 && m <= 11: season = 'Fall 🍂';   emoji = '🍁'; break;
    default:                season = 'Winter ❄️'; emoji = '⛄'; break;
  }
  setOut('c2-o',
    '> Month  : ' + months[m - 1] + ' (month ' + m + ')\n' +
    '> Season : ' + season + '\n' +
    '> Vibe   : ' + emoji
  );
}
function clrC2() { clr('c2'); clearOut('c2-o'); }

// COND-03: BMI Status
function runC3() {
  var bmi = parseFloat(val('c3'));
  if (isNaN(bmi) || bmi <= 0) { setOut('c3-o', '⚠ Please enter a valid BMI value.', true); return; }
  var status, advice;
  if      (bmi < 18.5) { status = '🔵 Underweight'; advice = 'Consider eating more nutritious meals.'; }
  else if (bmi < 25)   { status = '🟢 Normal';       advice = 'Great! Maintain your healthy lifestyle.'; }
  else if (bmi < 30)   { status = '🟡 Overweight';   advice = 'Try more physical activity.'; }
  else                 { status = '🔴 Obese';         advice = 'Consult a doctor for guidance.'; }
  setOut('c3-o',
    '> BMI    : ' + bmi.toFixed(2) + '\n' +
    '> Status : ' + status + '\n' +
    '> Advice : ' + advice
  );
}
function clrC3() { clr('c3'); clearOut('c3-o'); }

// COND-04: Traffic Light
function runC4() {
  var color = val('c4').toLowerCase();
  if (!color) { setOut('c4-o', '⚠ Please enter a color.', true); return; }
  var action, emoji;
  switch (color) {
    case 'red':    action = 'STOP';             emoji = '🔴'; break;
    case 'yellow': action = 'SLOW DOWN';        emoji = '🟡'; break;
    case 'green':  action = 'GO';               emoji = '🟢'; break;
    default:       setOut('c4-o', '⚠ Enter "red", "yellow", or "green".', true); return;
  }
  setOut('c4-o',
    '> Color  : ' + color + '\n' +
    '> Signal : ' + emoji + '\n' +
    '> Action : ' + action
  );
}
function clrC4() { clr('c4'); clearOut('c4-o'); }

// COND-05: Leap Year Checker
function runC5() {
  var y = parseInt(val('c5'));
  if (isNaN(y) || y < 1) { setOut('c5-o', '⚠ Please enter a valid year.', true); return; }
  var isLeap = (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0);
  setOut('c5-o',
    '> Year       : ' + y + '\n' +
    '> Divisible by 4   : ' + (y % 4   === 0 ? '✅' : '❌') + '\n' +
    '> Divisible by 100 : ' + (y % 100 === 0 ? '✅' : '❌') + '\n' +
    '> Divisible by 400 : ' + (y % 400 === 0 ? '✅' : '❌') + '\n' +
    '> Result     : ' + (isLeap ? '✅ Leap Year 🗓' : '❌ Not a Leap Year')
  );
}
function clrC5() { clr('c5'); clearOut('c5-o'); }

// ── LOOPS ─────────────────────────────────────

// LOOP-01: Multiplication Table (for loop)
function runL1() {
  var n = parseInt(val('l1'));
  if (isNaN(n) || n < 1 || n > 12) { setOut('l1-o', '⚠ Enter a number from 1 to 12.', true); return; }
  var result = '';
  for (var i = 1; i <= 10; i++) {
    result += '> ' + n + ' x ' + i + ' = ' + (n * i) + '\n';
  }
  setOut('l1-o', result.trim());
}
function clrL1() { clr('l1'); clearOut('l1-o'); }

// LOOP-02: FizzBuzz (while loop)
function runL2() {
  var n = parseInt(val('l2'));
  if (isNaN(n) || n < 1 || n > 30) { setOut('l2-o', '⚠ Enter a number from 1 to 30.', true); return; }
  var result = '';
  var i = 1;
  while (i <= n) {
    if      (i % 15 === 0) result += '> FizzBuzz\n';
    else if (i % 3  === 0) result += '> Fizz\n';
    else if (i % 5  === 0) result += '> Buzz\n';
    else                   result += '> ' + i + '\n';
    i++;
  }
  setOut('l2-o', result.trim());
}
function clrL2() { clr('l2'); clearOut('l2-o'); }

// LOOP-03: Fibonacci (do-while)
function runL3() {
  var n = parseInt(val('l3'));
  if (isNaN(n) || n < 1 || n > 15) { setOut('l3-o', '⚠ Enter a number from 1 to 15.', true); return; }
  var seq = [];
  var a = 0, b = 1;
  do {
    seq.push(a);
    var temp = a + b;
    a = b;
    b = temp;
  } while (seq.length < n);
  setOut('l3-o',
    '> Terms    : ' + n + '\n' +
    '> Sequence : ' + seq.join(', ')
  );
}
function clrL3() { clr('l3'); clearOut('l3-o'); }

// LOOP-04: Object Info Display (for-in)
function runL4() {
  var student = { name: 'Aerol', id: '24-1638', course: 'BSIT', year: 2, school: 'QCU' };
  var result = '';
  for (var key in student) {
    result += '> ' + key + ' : ' + student[key] + '\n';
  }
  setOut('l4-o', result.trim());
}
function clrL4() { clearOut('l4-o'); }

// LOOP-05: Find the Largest Number (for-of)
function runL5() {
  var raw = val('l5');
  if (!raw) { setOut('l5-o', '⚠ Please enter numbers separated by commas.', true); return; }
  var arr = raw.split(',').map(function(s) { return parseFloat(s.trim()); }).filter(function(n) { return !isNaN(n); });
  if (arr.length < 2) { setOut('l5-o', '⚠ Enter at least 2 valid numbers.', true); return; }
  var max = arr[0];
  var min = arr[0];
  for (var num of arr) {
    if (num > max) max = num;
    if (num < min) min = num;
  }
  setOut('l5-o',
    '> Numbers : [' + arr.join(', ') + ']\n' +
    '> Largest : ' + max + '\n' +
    '> Smallest: ' + min + '\n' +
    '> Count   : ' + arr.length + ' numbers'
  );
}
function clrL5() { clr('l5'); clearOut('l5-o'); }
