// Algorithmic Dynamic Question Generator for Campus Placement Aptitude & Logic
// Generates infinite fresh question variations with calculated correct answers, believable distractors, and step-by-step explanations.

function randomChoice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. QUANTITATIVE APTITUDE GENERATORS
// ─────────────────────────────────────────────────────────────────────────────

export function generateProfitLossQuestion() {
  const items = ['mechanical keyboard', 'laptop stand', 'smartwatch', 'gaming mouse', 'noise-canceling headphones', 'tablet'];
  const item = randomChoice(items);
  const costPrice = randomInt(4, 25) * 10; // e.g. 40, 50, ..., 250
  const profitPercentage = randomChoice([10, 15, 20, 25, 30, 40, 50]);
  const isProfit = Math.random() > 0.3; // 70% profit, 30% loss

  if (isProfit) {
    const profitAmount = (costPrice * profitPercentage) / 100;
    const sellingPrice = costPrice + profitAmount;

    // Distractor percentages
    const options = [
      `${profitPercentage}%`,
      `${profitPercentage + 5}%`,
      `${Math.max(5, profitPercentage - 5)}%`,
      `${profitPercentage + 10}%`,
    ];
    const uniqueOptions = Array.from(new Set(options));
    while (uniqueOptions.length < 4) {
      uniqueOptions.push(`${randomInt(10, 60)}%`);
    }

    const shuffled = shuffle(uniqueOptions);
    const correctIndex = shuffled.indexOf(`${profitPercentage}%`);

    return {
      category: 'Quantitative',
      topic: 'Percentages & Profit',
      difficulty: profitPercentage % 10 === 0 ? 'Easy' : 'Medium',
      question: `A retailer purchases a ${item} for $${costPrice} and sells it for $${sellingPrice}. What is the percentage profit?`,
      options: shuffled,
      correctIndex,
      explanation: `Profit = Selling Price - Cost Price = $${sellingPrice} - $${costPrice} = $${profitAmount}. Profit Percentage = (Profit / Cost Price) * 100 = ($${profitAmount} / $${costPrice}) * 100 = ${profitPercentage}%.`,
    };
  } else {
    const lossPercentage = randomChoice([10, 15, 20, 25]);
    const lossAmount = (costPrice * lossPercentage) / 100;
    const sellingPrice = costPrice - lossAmount;

    const options = [
      `${lossPercentage}% loss`,
      `${lossPercentage + 5}% loss`,
      `${Math.max(5, lossPercentage - 5)}% loss`,
      `${lossPercentage}% profit`,
    ];
    const shuffled = shuffle(options);
    const correctIndex = shuffled.indexOf(`${lossPercentage}% loss`);

    return {
      category: 'Quantitative',
      topic: 'Percentages & Profit',
      difficulty: 'Medium',
      question: `A distributor buys a ${item} for $${costPrice} and is forced to sell it at $${sellingPrice}. What is the percentage loss incurred?`,
      options: shuffled,
      correctIndex,
      explanation: `Loss = Cost Price - Selling Price = $${costPrice} - $${sellingPrice} = $${lossAmount}. Loss Percentage = (Loss / Cost Price) * 100 = ($${lossAmount} / $${costPrice}) * 100 = ${lossPercentage}%.`,
    };
  }
}

export function generateTimeWorkQuestion() {
  const names = [
    ['Arjun', 'Bhavna'],
    ['Pooja', 'Karan'],
    ['Siddharth', 'Neha'],
    ['Rohan', 'Tanvi'],
    ['Dev', 'Ananya'],
  ];
  const [nameA, nameB] = randomChoice(names);

  // Pick rates that give neat whole numbers or clean decimals
  const pairs = [
    { a: 12, b: 6, ans: 4 },
    { a: 10, b: 15, ans: 6 },
    { a: 20, b: 30, ans: 12 },
    { a: 15, b: 10, ans: 6 },
    { a: 8, b: 24, ans: 6 },
    { a: 12, b: 24, ans: 8 },
    { a: 6, b: 3, ans: 2 },
  ];
  const pair = randomChoice(pairs);

  const options = [
    `${pair.ans} days`,
    `${pair.ans + 2} days`,
    `${Math.max(1, pair.ans - 2)} days`,
    `${pair.ans + 3} days`,
  ];
  const shuffled = shuffle(Array.from(new Set(options)));
  while (shuffled.length < 4) shuffled.push(`${randomInt(3, 15)} days`);
  const correctIndex = shuffled.indexOf(`${pair.ans} days`);

  return {
    category: 'Quantitative',
    topic: 'Time & Work',
    difficulty: pair.ans > 6 ? 'Medium' : 'Easy',
    question: `${nameA} can complete an engineering module in ${pair.a} days, while ${nameB} can finish the exact same module in ${pair.b} days. Working together at their standard rates, how many days will they take to finish it?`,
    options: shuffled,
    correctIndex,
    explanation: `${nameA}'s 1-day work = 1/${pair.a}. ${nameB}'s 1-day work = 1/${pair.b}. Combined work per day = 1/${pair.a} + 1/${pair.b} = (${pair.a + pair.b}) / ${pair.a * pair.b} = 1/${pair.ans}. Total time required = ${pair.ans} days.`,
  };
}

export function generateSpeedDistanceQuestion() {
  // Speed in km/h that easily multiplies by 5/18 (multiples of 18)
  const speedKmH = randomChoice([36, 54, 72, 90, 108]);
  const speedMs = speedKmH * (5 / 18); // 10, 15, 20, 25, 30 m/s
  const bridgeLength = randomChoice([100, 150, 200, 250, 300]);
  const timeSeconds = randomChoice([15, 20, 25, 30]);

  const totalDistance = speedMs * timeSeconds;
  const trainLength = totalDistance - bridgeLength;

  if (trainLength <= 0) {
    // Fallback safe numbers
    return {
      category: 'Quantitative',
      topic: 'Speed & Distance',
      difficulty: 'Medium',
      question: 'A train moving at 72 km/h crosses a 200m bridge in 20 seconds. What is the length of the train?',
      options: ['200 meters', '180 meters', '220 meters', '250 meters'],
      correctIndex: 0,
      explanation: '72 km/h = 72 * (5/18) = 20 m/s. Total distance in 20s = 20 * 20 = 400m. Train length = 400 - 200 = 200m.',
    };
  }

  const options = [
    `${trainLength} meters`,
    `${trainLength + 40} meters`,
    `${Math.max(50, trainLength - 40)} meters`,
    `${trainLength + 80} meters`,
  ];
  const shuffled = shuffle(Array.from(new Set(options)));
  while (shuffled.length < 4) shuffled.push(`${randomInt(100, 400)} meters`);
  const correctIndex = shuffled.indexOf(`${trainLength} meters`);

  return {
    category: 'Quantitative',
    topic: 'Speed & Distance',
    difficulty: 'Medium',
    question: `A high-speed express train traveling at ${speedKmH} km/h crosses a stationary railway bridge of length ${bridgeLength} meters in ${timeSeconds} seconds. What is the length of the train?`,
    options: shuffled,
    correctIndex,
    explanation: `Step 1: Convert speed to m/s: ${speedKmH} * (5/18) = ${speedMs} m/s. Step 2: Distance covered = Speed * Time = ${speedMs} m/s * ${timeSeconds}s = ${totalDistance} meters. Step 3: Train length = Total Distance - Bridge Length = ${totalDistance}m - ${bridgeLength}m = ${trainLength} meters.`,
  };
}

export function generateSimpleInterestQuestion() {
  const principal = randomChoice([2000, 4000, 5000, 8000, 10000]);
  const rate = randomChoice([5, 6, 8, 10, 12]);
  const years = randomChoice([2, 3, 4, 5]);

  const interest = (principal * rate * years) / 100;
  const totalAmount = principal + interest;

  const askForTotal = Math.random() > 0.5;

  if (askForTotal) {
    const options = [
      `$${totalAmount}`,
      `$${totalAmount + 250}`,
      `$${totalAmount - 200}`,
      `$${totalAmount + 500}`,
    ];
    const shuffled = shuffle(Array.from(new Set(options)));
    const correctIndex = shuffled.indexOf(`$${totalAmount}`);
    return {
      category: 'Quantitative',
      topic: 'Simple & Compound Interest',
      difficulty: 'Easy',
      question: `A student deposits an internship stipend of $${principal} at an annual simple interest rate of ${rate}% for ${years} years. What is the total maturity amount received?`,
      options: shuffled,
      correctIndex,
      explanation: `Simple Interest = (P * R * T) / 100 = ($${principal} * ${rate} * ${years}) / 100 = $${interest}. Total Amount = Principal + SI = $${principal} + $${interest} = $${totalAmount}.`,
    };
  } else {
    const options = [
      `$${interest}`,
      `$${interest + 100}`,
      `$${Math.max(50, interest - 100)}`,
      `$${interest + 250}`,
    ];
    const shuffled = shuffle(Array.from(new Set(options)));
    const correctIndex = shuffled.indexOf(`$${interest}`);
    return {
      category: 'Quantitative',
      topic: 'Simple & Compound Interest',
      difficulty: 'Easy',
      question: `Find the simple interest on a principal amount of $${principal} invested at ${rate}% per annum for ${years} years.`,
      options: shuffled,
      correctIndex,
      explanation: `SI = (P * R * T) / 100 = ($${principal} * ${rate} * ${years}) / 100 = $${interest}.`,
    };
  }
}

export function generateProbabilityQuestion() {
  const probTypes = ['dice', 'cards', 'marbles'];
  const type = randomChoice(probTypes);

  if (type === 'dice') {
    const thresholds = [
      { sum: 9, fav: 6, ans: '1/6', dist: ['5/36', '1/4', '1/9'], desc: '(4,6), (5,5), (5,6), (6,4), (6,5), (6,6) = 6 outcomes' },
      { sum: 10, fav: 3, ans: '1/12', dist: ['1/6', '5/36', '1/9'], desc: '(5,6), (6,5), (6,6) = 3 outcomes' },
      { sum: 8, fav: 10, ans: '5/18', dist: ['1/3', '7/36', '2/9'], desc: '10 outcomes yielding a sum greater than 8' }
    ];
    const item = randomChoice(thresholds);
    const options = shuffle([item.ans, ...item.dist]);
    return {
      category: 'Quantitative',
      topic: 'Probability & Permutations',
      difficulty: 'Medium',
      question: `Two fair six-sided dice are rolled simultaneously. What is the probability of obtaining a sum strictly greater than ${item.sum}?`,
      options,
      correctIndex: options.indexOf(item.ans),
      explanation: `Total outcomes = 6 * 6 = 36. Favorable outcomes: ${item.desc}. Probability = ${item.fav} / 36 = ${item.ans}.`,
    };
  } else if (type === 'cards') {
    const questions = [
      { q: 'drawn at random from a standard 52-card pack is either an Ace or a King', ans: '2/13', dist: ['1/13', '4/13', '1/26'], exp: 'There are 4 Aces and 4 Kings = 8 favorable cards. P = 8 / 52 = 2 / 13.' },
      { q: 'drawn from a standard 52-card pack is a face card (Jack, Queen, or King)', ans: '3/13', dist: ['4/13', '1/4', '3/26'], exp: 'There are 3 face cards per suit * 4 suits = 12 face cards. P = 12 / 52 = 3 / 13.' },
      { q: 'drawn from a standard 52-card pack is a spade or an Ace', ans: '4/13', dist: ['1/4', '17/52', '7/26'], exp: '13 spades + 3 non-spade Aces = 16 cards. P = 16 / 52 = 4 / 13.' }
    ];
    const item = randomChoice(questions);
    const options = shuffle([item.ans, ...item.dist]);
    return {
      category: 'Quantitative',
      topic: 'Probability & Permutations',
      difficulty: 'Medium',
      question: `What is the probability that a single card ${item.q}?`,
      options,
      correctIndex: options.indexOf(item.ans),
      explanation: item.exp,
    };
  } else {
    const red = randomInt(3, 5);
    const blue = randomInt(4, 6);
    const total = red + blue;
    // P(both red) = (red * (red - 1)) / (total * (total - 1))
    const num = red * (red - 1);
    const den = total * (total - 1);
    const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
    const divisor = gcd(num, den);
    const ans = `${num / divisor}/${den / divisor}`;
    const dist = [`${(num / divisor) + 1}/${den / divisor}`, `${num / divisor}/${(den / divisor) + 2}`, `1/${total}`];
    const options = shuffle(Array.from(new Set([ans, ...dist])));
    while (options.length < 4) options.push(`${randomInt(1, 4)}/${randomInt(7, 15)}`);
    return {
      category: 'Quantitative',
      topic: 'Probability & Permutations',
      difficulty: 'Hard',
      question: `A bag contains ${red} red balls and ${blue} blue balls. If two balls are drawn at random without replacement, what is the probability that both balls are red?`,
      options,
      correctIndex: options.indexOf(ans),
      explanation: `Total ways = ${total}C2 = (${total} * ${total - 1}) / 2 = ${den / 2}. Favorable ways = ${red}C2 = (${red} * ${red - 1}) / 2 = ${num / 2}. P = (${num / 2}) / (${den / 2}) = ${ans}.`,
    };
  }
}

export function generateAveragesQuestion() {
  const teamSize = randomInt(5, 8);
  const avgAge = randomInt(24, 28);
  const totalOld = teamSize * avgAge;
  const newMemberAge = randomInt(32, 42);
  const totalNew = totalOld + newMemberAge;
  const newSize = teamSize + 1;
  const newAvg = (totalNew / newSize).toFixed(1);

  const options = [
    `${newAvg} years`,
    `${(parseFloat(newAvg) + 1.2).toFixed(1)} years`,
    `${(parseFloat(newAvg) - 0.8).toFixed(1)} years`,
    `${(parseFloat(newAvg) + 2.0).toFixed(1)} years`,
  ];
  const shuffled = shuffle(Array.from(new Set(options)));
  return {
    category: 'Quantitative',
    topic: 'Averages & Ratios',
    difficulty: 'Easy',
    question: `A software development team of ${teamSize} engineers has an average age of ${avgAge} years. When a senior architect aged ${newMemberAge} joins the team, what is the new average age?`,
    options: shuffled,
    correctIndex: shuffled.indexOf(`${newAvg} years`),
    explanation: `Total age of ${teamSize} members = ${teamSize} * ${avgAge} = ${totalOld} years. After new member joins: Total = ${totalOld} + ${newMemberAge} = ${totalNew} years. New average = ${totalNew} / ${newSize} = ${newAvg} years.`,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. LOGICAL REASONING GENERATORS
// ─────────────────────────────────────────────────────────────────────────────

export function generateNumberSeriesQuestion() {
  const seriesType = randomChoice(['arithmetic', 'geometric', 'squares', 'alternating']);

  if (seriesType === 'arithmetic') {
    const start = randomInt(3, 20);
    const diff = randomInt(4, 9);
    const seq = [start, start + diff, start + 2 * diff, start + 3 * diff];
    const nextVal = start + 4 * diff;

    const options = [`${nextVal}`, `${nextVal + 2}`, `${nextVal - 3}`, `${nextVal + diff}`];
    const shuffled = shuffle(Array.from(new Set(options)));
    return {
      category: 'Logical Reasoning',
      topic: 'Number Series',
      difficulty: 'Easy',
      question: `Find the missing next number in the logical sequence: ${seq.join(', ')}, ___?`,
      options: shuffled,
      correctIndex: shuffled.indexOf(`${nextVal}`),
      explanation: `The series increases by a common difference of +${diff} at each step. ${seq[seq.length - 1]} + ${diff} = ${nextVal}.`,
    };
  } else if (seriesType === 'geometric') {
    const start = randomInt(2, 5);
    const ratio = randomChoice([2, 3]);
    const seq = [start, start * ratio, start * ratio * ratio, start * Math.pow(ratio, 3)];
    const nextVal = start * Math.pow(ratio, 4);

    const options = [`${nextVal}`, `${nextVal + ratio}`, `${nextVal - ratio * 2}`, `${nextVal * 2}`];
    const shuffled = shuffle(Array.from(new Set(options)));
    return {
      category: 'Logical Reasoning',
      topic: 'Number Series',
      difficulty: 'Medium',
      question: `Identify the next term in the geometric progression: ${seq.join(', ')}, ___?`,
      options: shuffled,
      correctIndex: shuffled.indexOf(`${nextVal}`),
      explanation: `Each consecutive term is multiplied by a common ratio of x${ratio}. ${seq[seq.length - 1]} * ${ratio} = ${nextVal}.`,
    };
  } else {
    // Squares
    const startN = randomInt(2, 6);
    const seq = [startN * startN, (startN + 1) * (startN + 1), (startN + 2) * (startN + 2), (startN + 3) * (startN + 3)];
    const nextVal = (startN + 4) * (startN + 4);

    const options = [`${nextVal}`, `${nextVal + 5}`, `${nextVal - 7}`, `${nextVal + 11}`];
    const shuffled = shuffle(Array.from(new Set(options)));
    return {
      category: 'Logical Reasoning',
      topic: 'Number Series',
      difficulty: 'Medium',
      question: `What number comes next in the mathematical sequence: ${seq.join(', ')}, ___?`,
      options: shuffled,
      correctIndex: shuffled.indexOf(`${nextVal}`),
      explanation: `The series consists of consecutive perfect squares: ${startN}², ${(startN + 1)}², ${(startN + 2)}², ${(startN + 3)}². The next term is ${(startN + 4)}² = ${nextVal}.`,
    };
  }
}

export function generateDirectionQuestion() {
  const people = ['Aditya', 'Sneha', 'Vikram', 'Meera', 'Tarun'];
  const person = randomChoice(people);

  const northDist = randomChoice([6, 8, 12]);
  const eastDist = randomChoice([8, 6, 9]);

  // Pythagoras hypotenuse
  const pythagoreanPairs = [
    { n: 3, e: 4, h: 5 },
    { n: 6, e: 8, h: 10 },
    { n: 5, e: 12, h: 13 },
    { n: 9, e: 12, h: 15 },
  ];
  const pair = randomChoice(pythagoreanPairs);

  const options = [
    `${pair.h} km North-East`,
    `${pair.n + pair.e} km East`,
    `${pair.h} km South-East`,
    `${Math.abs(pair.n - pair.e)} km North`,
  ];
  const shuffled = shuffle(Array.from(new Set(options)));
  const correctIndex = shuffled.indexOf(`${pair.h} km North-East`);

  return {
    category: 'Logical Reasoning',
    topic: 'Direction Sense',
    difficulty: 'Medium',
    question: `${person} starts from home and walks ${pair.n} km North, then turns 90 degrees right and walks ${pair.e} km East. What is the shortest displacement and direction of ${person} from the starting origin?`,
    options: shuffled,
    correctIndex,
    explanation: `Using the Pythagorean theorem: Shortest Distance = √(${pair.n}² + ${pair.e}²) = √(${pair.n * pair.n} + ${pair.e * pair.e}) = √${pair.h * pair.h} = ${pair.h} km in the North-East direction.`,
  };
}

export function generateCodingDecodingQuestion() {
  const words = [
    { word: 'SMART', shift: 1, coded: 'TNBSU' },
    { word: 'CLOUD', shift: 1, coded: 'DMPVE' },
    { word: 'REACT', shift: 2, coded: 'TGCEV' },
    { word: 'LOGIC', shift: 1, coded: 'MPHJD' },
    { word: 'DEBUG', shift: 1, coded: 'EFCVH' },
  ];
  const item = randomChoice(words);

  const testWords = [
    { target: 'BRAIN', shift: item.shift, ans: item.shift === 1 ? 'CSBJO' : 'DTDKP' },
    { target: 'QUERY', shift: item.shift, ans: item.shift === 1 ? 'RVFSZ' : 'SWGTA' },
    { target: 'TABLE', shift: item.shift, ans: item.shift === 1 ? 'UBCMF' : 'VCDNG' },
  ];
  const targetObj = randomChoice(testWords);

  const options = [
    targetObj.ans,
    targetObj.ans.slice(0, 3) + 'ZP',
    targetObj.ans.slice(0, 2) + 'XYZ',
    'None of these',
  ];
  const shuffled = shuffle(Array.from(new Set(options)));
  const correctIndex = shuffled.indexOf(targetObj.ans);

  return {
    category: 'Logical Reasoning',
    topic: 'Coding & Decoding',
    difficulty: 'Easy',
    question: `In a placement cryptographic test code, '${item.word}' is encrypted as '${item.coded}'. Following the exact same cipher pattern, how will '${targetObj.target}' be encrypted?`,
    options: shuffled,
    correctIndex,
    explanation: `Each letter is shifted forward by ${item.shift} position(s) in the alphabetical index. Applying +${item.shift} to '${targetObj.target}' yields '${targetObj.ans}'.`,
  };
}

export function generateBloodRelationsQuestion() {
  const problems = [
    {
      q: "Pointing to a photograph, Rahul says: 'She is the daughter of the only son of my grandfather.' How is the person in the photograph related to Rahul?",
      ans: 'Sister',
      dist: ['Mother', 'Aunt', 'Cousin'],
      exp: "Rahul's grandfather's only son is Rahul's father. The daughter of Rahul's father is Rahul's sister."
    },
    {
      q: "A man introduces a woman saying: 'Her mother is the only daughter of my mother-in-law.' How is the man related to the woman?",
      ans: 'Father',
      dist: ['Uncle', 'Brother', 'Husband'],
      exp: "The only daughter of the man's mother-in-law is the man's wife. If the woman's mother is the man's wife, the man is her Father."
    },
    {
      q: "Pointing to a man, a woman says: 'His mother's only son is my father.' How is the woman related to that man?",
      ans: 'Daughter',
      dist: ['Sister', 'Mother', 'Niece'],
      exp: "The man's mother's only son is the man himself. Since he is the woman's father, the woman is his Daughter."
    },
    {
      q: "If P is the brother of Q, Q is the sister of R, and R is the father of S, how is P related to S?",
      ans: 'Uncle',
      dist: ['Father', 'Brother', 'Grandfather'],
      exp: "P is the brother of R. Since R is S's father, P is S's paternal Uncle."
    }
  ];

  const item = randomChoice(problems);
  const options = shuffle([item.ans, ...item.dist]);
  return {
    category: 'Logical Reasoning',
    topic: 'Blood Relations',
    difficulty: 'Easy',
    question: item.q,
    options,
    correctIndex: options.indexOf(item.ans),
    explanation: item.exp,
  };
}

export function generateSyllogismQuestion() {
  const syllogisms = [
    {
      q: "Statements:\n1. All engineers are problem solvers.\n2. Some problem solvers are programmers.\nConclusions:\nI. Some engineers are programmers.\nII. Some problem solvers are engineers.",
      ans: 'Only Conclusion II follows',
      dist: ['Only Conclusion I follows', 'Both follow', 'Neither follows'],
      exp: "Since 'All engineers are problem solvers', the set of engineers is a subset of problem solvers, so 'Some problem solvers are engineers' always holds. But programmers only intersect some problem solvers without guaranteed overlap with engineers."
    },
    {
      q: "Statements:\n1. All databases are reliable.\n2. All reliable systems are fast.\nConclusions:\nI. All databases are fast.\nII. Some fast systems are databases.",
      ans: 'Both follow',
      dist: ['Only Conclusion I follows', 'Only Conclusion II follows', 'Neither follows'],
      exp: "Databases ⊆ Reliable ⊆ Fast. Therefore, All databases are fast (I follows). Since databases exist, some fast systems are databases (II follows)."
    },
    {
      q: "Statements:\n1. Some servers are clouds.\n2. No cloud is insecure.\nConclusions:\nI. Some servers are not insecure.\nII. All servers are insecure.",
      ans: 'Only Conclusion I follows',
      dist: ['Only Conclusion II follows', 'Both follow', 'Neither follows'],
      exp: "The servers that are clouds cannot be insecure because no cloud is insecure. Therefore, those servers are not insecure (I follows)."
    }
  ];

  const item = randomChoice(syllogisms);
  const options = shuffle([item.ans, ...item.dist]);
  return {
    category: 'Logical Reasoning',
    topic: 'Syllogisms & Deductions',
    difficulty: 'Medium',
    question: item.q,
    options,
    correctIndex: options.indexOf(item.ans),
    explanation: item.exp,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. VERBAL ABILITY POOL & GENERATOR
// ─────────────────────────────────────────────────────────────────────────────

const VERBAL_POOL = [
  {
    topic: 'Spotting Errors',
    difficulty: 'Easy',
    question: "Identify the grammatically flawed segment: 'Neither the manager [A] / nor the software developers [B] / was present at the deployment call [C] / No error [D]'",
    options: ['Segment A', 'Segment B', 'Segment C', 'Segment D (No error)'],
    correctIndex: 2,
    explanation: "When two subjects are connected by 'neither... nor', the verb agrees with the closer subject ('software developers' is plural, so it requires 'were present', not 'was present').",
  },
  {
    topic: 'Sentence Completion',
    difficulty: 'Medium',
    question: 'The engineering team found the root cause to be an unexpected memory leak, which had gone ________ during automated unit tests.',
    options: ['undetected', 'exaggerated', 'precipitated', 'extrapolated'],
    correctIndex: 0,
    explanation: "'Undetected' correctly fits the context of a hidden bug slipping through automated tests without being caught.",
  },
  {
    topic: 'Vocabulary & Antonyms',
    difficulty: 'Medium',
    question: "Select the most accurate ANTONYM for the word 'METICULOUS':",
    options: ['Careless', 'Thorough', 'Painstaking', 'Scrupulous'],
    correctIndex: 0,
    explanation: "'Meticulous' means showing great attention to detail. The direct opposite (antonym) is 'Careless'.",
  },
  {
    topic: 'Idioms & Phrases',
    difficulty: 'Medium',
    question: "What does the idiom 'Cut corners' most accurately mean in an engineering context?",
    options: ['Do something perfunctorily or cheaply to save time/money', 'To write clean unit tests', 'To pivot product direction', 'To attend technical conferences'],
    correctIndex: 0,
    explanation: "'Cut corners' means taking shortcuts that often compromise quality or safety to save time or financial cost.",
  },
  {
    topic: 'Spotting Errors',
    difficulty: 'Easy',
    question: "Find the erroneous segment: 'The company has invested [A] / millions of dollars [B] / in their new Bengaluru facility [C] / No error [D]'",
    options: ['Part A', 'Part B', 'Part C', 'Part D (No error)'],
    correctIndex: 2,
    explanation: "'The company' is a singular collective entity, so the possessive pronoun should be 'its new Bengaluru facility', not 'their'.",
  },
  {
    topic: 'Vocabulary & Synonyms',
    difficulty: 'Medium',
    question: "Select the most accurate SYNONYM for the word 'RESILIENT':",
    options: ['Adaptable', 'Fragile', 'Rigid', 'Hesitant'],
    correctIndex: 0,
    explanation: "'Resilient' refers to the capacity to recover quickly from difficulties or adapt to stress.",
  },
];

export function generateVerbalQuestion() {
  const chosen = randomChoice(VERBAL_POOL);
  return {
    category: 'Verbal Ability',
    ...chosen,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// UNIFIED DYNAMIC DISPATCHER
// ─────────────────────────────────────────────────────────────────────────────

export function generateDynamicQuestion(category = 'All', topic = 'All') {
  const cat = category.toLowerCase();
  const top = topic.toLowerCase();

  let q;
  if (
    cat.includes('quant') ||
    top.includes('profit') ||
    top.includes('time') ||
    top.includes('speed') ||
    top.includes('interest') ||
    top.includes('prob') ||
    top.includes('average')
  ) {
    const quantGenerators = [
      generateProfitLossQuestion,
      generateTimeWorkQuestion,
      generateSpeedDistanceQuestion,
      generateSimpleInterestQuestion,
      generateProbabilityQuestion,
      generateAveragesQuestion,
    ];
    if (top.includes('profit') || top.includes('percent')) q = generateProfitLossQuestion();
    else if (top.includes('work')) q = generateTimeWorkQuestion();
    else if (top.includes('speed') || top.includes('distance')) q = generateSpeedDistanceQuestion();
    else if (top.includes('interest')) q = generateSimpleInterestQuestion();
    else if (top.includes('prob') || top.includes('dice') || top.includes('card')) q = generateProbabilityQuestion();
    else if (top.includes('average') || top.includes('ratio')) q = generateAveragesQuestion();
    else q = randomChoice(quantGenerators)();
  } else if (
    cat.includes('logic') ||
    top.includes('series') ||
    top.includes('direction') ||
    top.includes('coding') ||
    top.includes('blood') ||
    top.includes('syllogism')
  ) {
    const logicGenerators = [
      generateNumberSeriesQuestion,
      generateDirectionQuestion,
      generateCodingDecodingQuestion,
      generateBloodRelationsQuestion,
      generateSyllogismQuestion,
    ];
    if (top.includes('series')) q = generateNumberSeriesQuestion();
    else if (top.includes('direction')) q = generateDirectionQuestion();
    else if (top.includes('coding') || top.includes('cipher')) q = generateCodingDecodingQuestion();
    else if (top.includes('blood') || top.includes('relation')) q = generateBloodRelationsQuestion();
    else if (top.includes('syllogism') || top.includes('deduction')) q = generateSyllogismQuestion();
    else q = randomChoice(logicGenerators)();
  } else if (cat.includes('verbal')) {
    q = generateVerbalQuestion();
  } else {
    // Completely random category
    const all = [
      generateProfitLossQuestion,
      generateTimeWorkQuestion,
      generateSpeedDistanceQuestion,
      generateSimpleInterestQuestion,
      generateProbabilityQuestion,
      generateAveragesQuestion,
      generateNumberSeriesQuestion,
      generateDirectionQuestion,
      generateCodingDecodingQuestion,
      generateBloodRelationsQuestion,
      generateSyllogismQuestion,
      generateVerbalQuestion,
    ];
    q = randomChoice(all)();
  }

  return {
    ...q,
    id: `dynamic-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
    isDynamic: true,
  };
}
