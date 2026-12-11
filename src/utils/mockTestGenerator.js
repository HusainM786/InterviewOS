// Specialized Mock Assessment Generator for PlacementOS
// Generates authentic, randomized question suites matching each company's official exam pattern.

import { APTITUDE_QUESTIONS } from '../data/placementData.js';
import { CORE_CS_QUESTION_BANKS } from '../data/coreCsQuestions.js';
import { generateDynamicQuestion } from './questionGenerator.js';

function pickRandom(arr, count) {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

export function generateQuestionsForMockTest(testId) {
  const timestamp = Date.now();

  if (testId === 'test-core-1') {
    // Core CS Fundamentals Sprint (15 Questions: 4 DBMS, 4 OS, 4 CN, 3 OOPs)
    const dbmsQuestions = pickRandom(CORE_CS_QUESTION_BANKS.dbms, 4).map((q) => ({
      ...q,
      category: 'DBMS',
      correctIndex: q.correct,
    }));

    const osQuestions = pickRandom(CORE_CS_QUESTION_BANKS.os, 4).map((q) => ({
      ...q,
      category: 'Operating Systems',
      correctIndex: q.correct,
    }));

    const cnQuestions = pickRandom(CORE_CS_QUESTION_BANKS.cn, 4).map((q) => ({
      ...q,
      category: 'Computer Networks',
      correctIndex: q.correct,
    }));

    const oopsQuestions = pickRandom(CORE_CS_QUESTION_BANKS.oops, 3).map((q) => ({
      ...q,
      category: 'OOPs',
      correctIndex: q.correct,
    }));

    return [...dbmsQuestions, ...osQuestions, ...cnQuestions, ...oopsQuestions];
  }

  if (testId === 'test-infy-1') {
    // Infosys Quantitative & Mathematical Screening (12 Pure Numerical Questions)
    const seedQuant = APTITUDE_QUESTIONS.filter((q) => q.category === 'Quantitative');
    const selected = pickRandom(seedQuant, 4);

    // Generate dynamic variations for remaining 8 questions
    const dynamicTopics = [
      'Percentages & Profit',
      'Time & Work',
      'Speed & Distance',
      'Simple Interest',
      'Number Series',
      'Probability',
      'Percentages & Profit',
      'Time & Work',
    ];

    const generated = dynamicTopics.map((top) => generateDynamicQuestion('Quantitative', top));
    return [...selected, ...generated].slice(0, 12);
  }

  if (testId === 'test-amzn-1') {
    // Amazon SDE Assessment (12 Questions: 4 Core Architecture, 4 DSA Concepts, 4 Logic)
    const csSample = pickRandom(CORE_CS_QUESTION_BANKS.os.concat(CORE_CS_QUESTION_BANKS.cn), 4).map((q) => ({
      ...q,
      category: 'System Architecture',
      correctIndex: q.correct,
    }));

    const logicSample = pickRandom(APTITUDE_QUESTIONS.filter((q) => q.category === 'Logical Reasoning'), 4);
    const dynamicSample = [
      generateDynamicQuestion('Logical Reasoning', 'Coding & Decoding'),
      generateDynamicQuestion('Logical Reasoning', 'Direction Sense'),
      generateDynamicQuestion('Quantitative', 'Time & Work'),
      generateDynamicQuestion('Quantitative', 'Speed & Distance'),
    ];

    return [...csSample, ...logicSample, ...dynamicSample].slice(0, 12);
  }

  if (testId === 'test-wipro-1') {
    // Wipro Elite National Talent Test (15 Questions: 5 Quant, 5 Logical, 5 Verbal)
    const quant = [
      ...pickRandom(APTITUDE_QUESTIONS.filter((q) => q.category === 'Quantitative'), 2),
      generateDynamicQuestion('Quantitative', 'Percentages & Profit'),
      generateDynamicQuestion('Quantitative', 'Time & Work'),
      generateDynamicQuestion('Quantitative', 'Simple Interest'),
    ];

    const logical = [
      ...pickRandom(APTITUDE_QUESTIONS.filter((q) => q.category === 'Logical Reasoning'), 2),
      generateDynamicQuestion('Logical Reasoning', 'Direction Sense'),
      generateDynamicQuestion('Logical Reasoning', 'Number Series'),
      generateDynamicQuestion('Logical Reasoning', 'Coding & Decoding'),
    ];

    const verbal = [
      ...pickRandom(APTITUDE_QUESTIONS.filter((q) => q.category === 'Verbal Ability'), 3),
      generateDynamicQuestion('Verbal Ability', 'All'),
      generateDynamicQuestion('Verbal Ability', 'All'),
    ];

    return [...quant, ...logical, ...verbal];
  }

  // Default: TCS NQT Full-Length Simulation (15 Questions: 5 Quant, 5 Logical, 5 Verbal)
  const quant = [
    ...pickRandom(APTITUDE_QUESTIONS.filter((q) => q.category === 'Quantitative'), 2),
    generateDynamicQuestion('Quantitative', 'Percentages & Profit'),
    generateDynamicQuestion('Quantitative', 'Speed & Distance'),
    generateDynamicQuestion('Quantitative', 'Time & Work'),
  ];

  const logical = [
    ...pickRandom(APTITUDE_QUESTIONS.filter((q) => q.category === 'Logical Reasoning'), 2),
    generateDynamicQuestion('Logical Reasoning', 'Number Series'),
    generateDynamicQuestion('Logical Reasoning', 'Direction Sense'),
    generateDynamicQuestion('Logical Reasoning', 'Coding & Decoding'),
  ];

  const verbal = [
    ...pickRandom(APTITUDE_QUESTIONS.filter((q) => q.category === 'Verbal Ability'), 2),
    generateDynamicQuestion('Verbal Ability', 'All'),
    generateDynamicQuestion('Verbal Ability', 'All'),
    generateDynamicQuestion('Verbal Ability', 'All'),
  ];

  return [...quant, ...logical, ...verbal];
}
