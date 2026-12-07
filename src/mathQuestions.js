const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// Random item from a list.
const pick = (list) => list[Math.floor(Math.random() * list.length)];

// Fisher-Yates shuffle (same idea as the shuffle in App.jsx).
const shuffle = (list) => {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

// "a hexagon" but "an octagon"
const article = (word) => (/^[aeiou]/i.test(word) ? 'an' : 'a');

function makeQuestion(q, answer, wrong = []) {
  const correct = String(answer);
  const options = new Set();

  const usable = wrong.filter((w) => Number.isInteger(w) && w > 0 && w !== answer);
  for (const w of shuffle(usable)) {
    if (options.size === 3) break;
    options.add(String(w));
  }

  for (let offset = 1; options.size < 3; offset++) {
    for (const candidate of shuffle([answer + offset, answer - offset])) {
      if (options.size < 3 && candidate > 0 && String(candidate) !== correct) {
        options.add(String(candidate));
      }
    }
  }

  return { q, answer: correct, options: shuffle([correct, ...options]) };
}

// ---------- data used by several question types ----------

const POLYGONS = [
  ['triangle', 3], ['square', 4], ['pentagon', 5], ['hexagon', 6],
  ['heptagon', 7], ['octagon', 8], ['nonagon', 9], ['decagon', 10],
];

// Pythagorean triples: whole-number right-angled triangles (a, b, hypotenuse)
const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];

const STUDENT = [
  // addition
  () => {
    const a = randInt(2, 40), b = randInt(2, 40), t = a + b;
    return makeQuestion(`What is ${a} + ${b}?`, t, [t + 10, t - 10, t + 1, t - 1, a]);
  },
  // subtraction
  () => {
    const a = randInt(15, 99), b = randInt(2, a - 1), t = a - b;
    return makeQuestion(`What is ${a} − ${b}?`, t, [t + 10, t - 10, t + 1, t - 1, a + b]);
  },
  // times tables
  () => {
    const a = randInt(2, 10), b = randInt(2, 10), t = a * b;
    return makeQuestion(`What is ${a} × ${b}?`, t, [t + a, t - a, t + b, t - b, a + b]);
  },
  // division (always comes out exact)
  () => {
    const b = randInt(2, 10), q = randInt(2, 10), a = b * q;
    return makeQuestion(`What is ${a} ÷ ${b}?`, q, [q + 1, q - 1, q + 2, b, a - b]);
  },
  // simplest equation: x + k = total
  () => {
    const x = randInt(2, 20), k = randInt(2, 20), t = x + k;
    return makeQuestion(`Solve for x: x + ${k} = ${t}`, x, [t + k, k, t, x + 1, x - 1]);
  },
  // area of a rectangle
  () => {
    const l = randInt(2, 12), w = randInt(2, 12), t = l * w;
    return makeQuestion(
      `A rectangle is ${l} cm long and ${w} cm wide. What is its area (in cm²)?`,
      t, [2 * (l + w), l + w, t + l, t - w]
    );
  },
  // perimeter of a square
  () => {
    const s = randInt(2, 15), t = 4 * s;
    return makeQuestion(
      `A square has sides of ${s} cm. What is its perimeter (in cm)?`,
      t, [s * s, 2 * s, 3 * s, t + 4]
    );
  },
  // sides of a polygon
  () => {
    const [name, n] = pick(POLYGONS);
    return makeQuestion(`How many sides does ${article(name)} ${name} have?`, n, [n + 1, n - 1, n + 2, n - 2]);
  },
];

const ENTHUSIAST = [
  // multiply then add
  () => {
    const a = randInt(2, 9), b = randInt(3, 12), c = randInt(2, 20), t = a * b + c;
    return makeQuestion(`What is ${a} × ${b} + ${c}?`, t, [a * (b + c), (a + b) * c, t + 10, t - 10]);
  },
  // multiply then subtract
  () => {
    const a = randInt(2, 9), b = randInt(3, 12);
    const c = randInt(1, Math.min(20, a * b - 1)), t = a * b - c;
    return makeQuestion(`What is ${a} × ${b} − ${c}?`, t, [a * b + c, t + 10, t + 1, t - 1]);
  },
  // two-digit times one-digit
  () => {
    const a = randInt(12, 25), b = randInt(3, 9), t = a * b;
    return makeQuestion(`What is ${a} × ${b}?`, t, [t + 10, t - 10, t + a, t - b]);
  },
  // equation: kx = total
  () => {
    const k = randInt(2, 9), x = randInt(2, 12), t = k * x;
    return makeQuestion(`Solve for x: ${k}x = ${t}`, x, [x + 1, x - 1, t, t - k, k + x]);
  },
  // equation: x ÷ k = n
  () => {
    const k = randInt(2, 9), n = randInt(2, 12), t = k * n;
    return makeQuestion(`Solve for x: x ÷ ${k} = ${n}`, t, [n + k, n, t + k, t - k]);
  },
  // equation: x − k = n
  () => {
    const k = randInt(2, 20), n = randInt(2, 20), t = n + k;
    return makeQuestion(`Solve for x: x − ${k} = ${n}`, t, [n - k, n, t + 1, t - 1]);
  },
  // easy percentages
  () => {
    const p = pick([10, 20, 25, 50]), base = 20 * randInt(2, 15), t = (base * p) / 100;
    return makeQuestion(`What is ${p}% of ${base}?`, t, [base - t, t * 2, base / 10, t + 5, t - 5]);
  },
  // area of a triangle
  () => {
    const b = 2 * randInt(2, 9), h = randInt(3, 12), t = (b * h) / 2;
    return makeQuestion(
      `A triangle has a base of ${b} cm and a height of ${h} cm. What is its area (in cm²)?`,
      t, [b * h, b + h, t + h, t - 1]
    );
  },
  // missing angle in a triangle
  () => {
    const a = randInt(30, 80), b = randInt(30, 140 - a), t = 180 - a - b;
    return makeQuestion(
      `Two angles of a triangle are ${a}° and ${b}°. What is the third angle (in degrees)?`,
      t, [a + b, 180 - a, 360 - a - b, t + 10, t - 10]
    );
  },
  // squares
  () => {
    const n = randInt(4, 15), t = n * n;
    return makeQuestion(`What is ${n}²?`, t, [n * 2, t + n, (n + 1) * (n + 1), t - n, t + 10]);
  },
  // square roots
  () => {
    const n = randInt(4, 15);
    return makeQuestion(`What is the square root of ${n * n}?`, n, [n + 1, n - 1, n + 2, (n * n) / 2, n * 2]);
  },
  // perimeter of a rectangle
  () => {
    const l = randInt(3, 15), w = randInt(2, l - 1), t = 2 * (l + w);
    return makeQuestion(
      `A rectangle is ${l} cm long and ${w} cm wide. What is its perimeter (in cm)?`,
      t, [l * w, l + w, 2 * l + w, t + 2]
    );
  },
  // volume of a cube
  () => {
    const s = randInt(2, 9), t = s * s * s;
    return makeQuestion(
      `A cube has sides of ${s} cm. What is its volume (in cm³)?`,
      t, [s * s, s * 3, s * 6, s * s * 6]
    );
  },
  // volume of a box
  () => {
    const l = randInt(2, 9), w = randInt(2, 9), h = randInt(2, 9), t = l * w * h;
    return makeQuestion(
      `A box is ${l} cm long, ${w} cm wide and ${h} cm high. What is its volume (in cm³)?`,
      t, [l + w + h, l * w, 2 * (l * w + w * h + l * h), t + l, t - w]
    );
  },
];

const EXPERT = [
  // Pythagoras: find the hypotenuse
  () => {
    const [x, y, z] = pick(TRIPLES), k = randInt(1, 3);
    const legs = shuffle([x * k, y * k]), c = z * k;
    return makeQuestion(
      `A right-angled triangle has shorter sides of ${legs[0]} cm and ${legs[1]} cm. How long is the hypotenuse (in cm)?`,
      c, [legs[0] + legs[1], c + 1, c - 1, c + 2, Math.abs(legs[0] - legs[1])]
    );
  },
  // Pythagoras: find the missing shorter side
  () => {
    const [x, y, z] = pick(TRIPLES), k = randInt(1, 3);
    const legs = shuffle([x * k, y * k]), c = z * k, known = legs[0], missing = legs[1];
    return makeQuestion(
      `A right-angled triangle has a hypotenuse of ${c} cm and one shorter side of ${known} cm. How long is the other shorter side (in cm)?`,
      missing, [c - known, c + known, missing + 1, missing - 1]
    );
  },
  // two-step equation: ax + b = total
  () => {
    const a = randInt(2, 9), x = randInt(2, 12), b = randInt(1, 15), t = a * x + b;
    return makeQuestion(`Solve for x: ${a}x + ${b} = ${t}`, x, [t / a, (t + b) / a, x + 1, x - 1, t - b]);
  },
  // two-step equation: ax − b = total
  () => {
    const a = randInt(2, 9), x = randInt(3, 12), b = randInt(1, 2 * a - 1), t = a * x - b;
    return makeQuestion(`Solve for x: ${a}x − ${b} = ${t}`, x, [(t - b) / a, x + 1, x - 1, t + b, t / a]);
  },
  // brackets
  () => {
    const a = randInt(2, 12), b = randInt(2, 12), c = randInt(2, 9);
    const d = randInt(1, Math.min(30, (a + b) * c - 1)), t = (a + b) * c - d;
    return makeQuestion(`What is (${a} + ${b}) × ${c} − ${d}?`, t, [a + b * c - d, (a + b) * c + d, t + 10, t - 10]);
  },
  // order of operations with a square
  () => {
    const a = randInt(2, 15), b = randInt(2, 9), c = randInt(2, 5), t = a + b * c * c;
    return makeQuestion(`What is ${a} + ${b} × ${c}²?`, t, [(a + b) * c * c, a + b * c * 2, a + b * c, t + c]);
  },
  // interior angles of a polygon
  () => {
    const [name, n] = pick(POLYGONS.filter(([, sides]) => sides >= 5)), t = (n - 2) * 180;
    return makeQuestion(
      `What do the interior angles of ${article(name)} ${name} add up to (in degrees)?`,
      t, [n * 180, (n - 1) * 180, (n - 2) * 90, (n - 2) * 360, (n - 3) * 180]
    );
  },
  // harder percentages
  () => {
    const p = pick([5, 15, 35, 45, 65, 85]), base = 20 * randInt(2, 25), t = (base * p) / 100;
    return makeQuestion(`What is ${p}% of ${base}?`, t, [base - t, t * 2, t * 10, t + 10, t - 10]);
  },
  // powers
  () => {
    const a = randInt(2, 5), n = randInt(2, a === 2 ? 8 : 4), t = a ** n;
    return makeQuestion(`What is ${a} to the power of ${n}?`, t, [a * n, a ** (n - 1), a ** (n + 1), t + a, n ** a]);
  },
];

const GENERATORS = { easy: STUDENT, medium: ENTHUSIAST, hard: EXPERT };

export function generateMathQuestions(level = 'medium', count = 40) {
  const pool = GENERATORS[level] ?? GENERATORS.medium;
  const seen = new Set();
  const questions = [];

  // attempts is a safety stop, in case a level has too few distinct questions
  for (let attempts = 0; questions.length < count && attempts < count * 30; attempts++) {
    const question = pick(pool)();
    if (!seen.has(question.q)) {
      seen.add(question.q);
      questions.push(question);
    }
  }
  return questions;
}