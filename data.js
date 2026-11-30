/* =====================================================================
   data.js · ACCT 261 Formula Finder
   The formulas and practice problems both tools use.
   Source: ACCT 261 Exam 2 study guide (Ch. 6 & 9) and the t-shirt
   company CVP packet, pages 1-4. Formulas marked verify: true are NOT
   on those 4 pages; check them against the rest of the packet /
   Chapter 6 Worksheet #2.
   T-shirt company: price $24, variable $18 ($11 shirt + $7 selling),
   unit CM $6, CM ratio 25%, fixed $1,200/month.
   ===================================================================== */
var FORMULAS = [
  /* ---------- Chapter 6 · CVP ---------- */
  {
    id: 'ucm', ch: 6, name: 'Unit contribution margin',
    formula: 'Selling price per unit − Variable expenses per unit',
    asks: 'How much each *one* unit adds toward fixed costs and profit.',
    clues: ['per unit', 'each additional unit', 'each one sold adds'],
    example: '$24 − $18 = $6 per t-shirt',
    mix: ['cmr']
  },
  {
    id: 'cmr', ch: 6, name: 'CM ratio',
    formula: 'Contribution margin ÷ Sales   (or Unit CM ÷ Selling price per unit)',
    asks: 'What *percent* of each sales dollar is kept as contribution margin.',
    clues: ['percent of each sales dollar', 'ratio', 'cents of every dollar'],
    example: '$6 ÷ $24 = 25%  (or $6,000 ÷ $24,000)',
    mix: ['ucm', 'dol']
  },
  {
    id: 'beu', ch: 6, name: 'Break-even in units',
    formula: 'Fixed expenses ÷ Unit CM',
    asks: 'How many *units* to make exactly $0 profit.',
    clues: ['how many units', 'break even', '$0 profit', 'cover all costs'],
    example: '$1,200 ÷ $6 = 200 t-shirts',
    mix: ['bed', 'tpu']
  },
  {
    id: 'bed', ch: 6, name: 'Break-even in sales dollars',
    formula: 'Fixed expenses ÷ CM ratio',
    asks: 'How many *sales dollars* to make exactly $0 profit.',
    clues: ['sales dollars', 'sales revenue', 'break even', '$0 profit'],
    example: '$1,200 ÷ 25% = $4,800',
    mix: ['beu', 'tpd']
  },
  {
    id: 'tpu', ch: 6, name: 'Target profit in units',
    formula: '(Target profit + Fixed expenses) ÷ Unit CM',
    asks: 'How many *units* to earn a specific profit (not $0).',
    clues: ['how many units', 'earn a profit of', 'target profit', 'desired profit'],
    example: '($10,000 + $1,200) ÷ $6 = 1,866.67 → 1,867 t-shirts',
    mix: ['beu', 'tpd']
  },
  {
    id: 'tpd', ch: 6, name: 'Target profit in sales dollars',
    formula: '(Target profit + Fixed expenses) ÷ CM ratio',
    asks: 'How many *sales dollars* to earn a specific profit (not $0).',
    clues: ['sales dollars', 'sales revenue', 'earn a profit of', 'target profit'],
    example: '($10,000 + $1,200) ÷ 25% = $44,800',
    mix: ['bed', 'tpu']
  },
  {
    id: 'cmi', ch: 6, name: 'Increase in CM from more sales',
    formula: 'CM ratio × Increase in sales dollars',
    asks: 'How much contribution margin (and profit, if fixed costs stay the same) goes up when sales *dollars* go up.',
    clues: ['sales increase by $', 'how much will CM increase', 'fixed costs stay the same'],
    example: '25% × $2,400 more sales = $600 more CM (and $600 more profit)',
    mix: ['pinc']
  },
  {
    id: 'mosd', ch: 6, name: 'Margin of safety ($)', verify: true,
    formula: 'Total sales − Break-even sales',
    asks: 'How many *dollars* sales could drop before the company starts losing money.',
    clues: ['how far could sales fall', 'before a loss', 'cushion', 'margin of safety'],
    example: '$24,000 − $4,800 = $19,200',
    mix: ['mosp', 'bed']
  },
  {
    id: 'mosp', ch: 6, name: 'Margin of safety (%)', verify: true,
    formula: 'Margin of safety in dollars ÷ Total sales',
    asks: 'What *percent* sales could drop before the company starts losing money.',
    clues: ['what percent could sales drop', 'before a loss', 'margin of safety percentage'],
    example: '$19,200 ÷ $24,000 = 80%',
    mix: ['mosd', 'cmr']
  },
  {
    id: 'dol', ch: 6, name: 'Degree of operating leverage', verify: true,
    formula: 'Contribution margin ÷ Net operating income',
    asks: 'How *sensitive* profit is to a change in sales (a multiplier, not a percent).',
    clues: ['operating leverage', 'how sensitive is profit', 'multiplier'],
    example: '$6,000 ÷ $4,800 = 1.25',
    mix: ['cmr', 'pinc']
  },
  {
    id: 'pinc', ch: 6, name: '% increase in profit (using DOL)', verify: true,
    formula: 'Degree of operating leverage × % increase in sales',
    asks: 'By what *percent* profit goes up when sales go up by a *percent*.',
    clues: ['sales increase by %', 'by what percent will profit increase', 'operating leverage'],
    example: '1.25 × 10% = 12.5%  ($4,800 → $5,400)',
    mix: ['cmi', 'dol']
  },
  /* ---------- Chapter 9 · Budgets ---------- */
  {
    id: 'plan', ch: 9, name: 'Planning (static) budget',
    formula: 'Budget formula × *planned* level of activity',
    asks: 'The budget made *before* the period, using the activity you *expect*.',
    clues: ['before the month', 'expected', 'planned'],
    example: '$3 × 1,000 expected hotel stays = $3,000',
    mix: ['flex']
  },
  {
    id: 'flex', ch: 9, name: 'Flexible budget',
    formula: 'Budget formula × *actual* level of activity',
    asks: 'What costs/revenue *should* have been for the activity that *actually* happened. Used in variance reports.',
    clues: ['actual number of', 'after the month', 'should have been', 'variance report'],
    example: '$3 × 2,000 actual hotel stays = $6,000',
    mix: ['plan', 'var']
  },
  {
    id: 'var', ch: 9, name: 'Revenue / spending variance',
    formula: 'Actual − Flexible budget',
    asks: 'How far *actual* results were from the *flexible* budget, and whether that is favorable (F) or unfavorable (U).',
    clues: ['variance', 'favorable or unfavorable', 'actual cost was', 'actual revenue was'],
    example: 'Cost: actual $6,400 vs flexible $6,000 = $400 U (spent more than you should have).  Revenue: actual higher than flexible = F.',
    mix: ['flex']
  }
];

/* Practice problems. "clues" are exact phrases from the text that point to the formula. */
var PROBLEMS = [
  { text: 'A t-shirt sells for $24 and its variable costs are $18. How much does each additional t-shirt sold add toward covering fixed costs and profit?',
    answer: 'ucm', clues: ['each additional t-shirt'], work: '$24 − $18 = $6 per t-shirt' },
  { text: 'The t-shirt company\'s unit CM is $6 and each shirt sells for $24. What percentage of each sales dollar does the company keep as contribution margin?',
    answer: 'cmr', clues: ['percentage of each sales dollar'], work: '$6 ÷ $24 = 25%' },
  { text: 'Fixed expenses are $1,200 a month and unit CM is $6. How many t-shirts must the company sell to cover all of its expenses and earn $0 profit?',
    answer: 'beu', clues: ['How many t-shirts', '$0 profit'], work: '$1,200 ÷ $6 = 200 t-shirts' },
  { text: 'Fixed expenses are $1,200 a month and the CM ratio is 25%. What amount of sales revenue would let the company exactly cover its costs?',
    answer: 'bed', clues: ['sales revenue', 'exactly cover its costs'], work: '$1,200 ÷ 25% = $4,800' },
  { text: 'The company hires an employee for $2,400 a month, so fixed expenses rise to $3,600. Unit CM is still $6. How many t-shirts must it now sell to break even?',
    answer: 'beu', clues: ['How many t-shirts', 'break even'], work: '$3,600 ÷ $6 = 600 t-shirts' },
  { text: 'The company raises its price to $30 per t-shirt. Variable costs are still $18 and fixed expenses are $1,200. How many sales dollars does it need to break even?',
    answer: 'bed', clues: ['sales dollars', 'break even'], work: 'First the CM ratio: ($30 − $18) ÷ $30 = 40%. Then $1,200 ÷ 40% = $3,000' },
  { text: 'The owner wants to earn $10,000 of profit next month. Fixed expenses are $1,200 and unit CM is $6. How many t-shirts must be sold?',
    answer: 'tpu', clues: ['earn $10,000 of profit', 'How many t-shirts'], work: '($10,000 + $1,200) ÷ $6 = 1,866.67, so 1,867 t-shirts (round up to reach the target)' },
  { text: 'What total sales revenue does the company need to earn a $10,000 profit? The CM ratio is 25% and fixed expenses are $1,200.',
    answer: 'tpd', clues: ['sales revenue', 'earn a $10,000 profit'], work: '($10,000 + $1,200) ÷ 25% = $44,800' },
  { text: 'Sales are expected to go up by $2,400 next month. The CM ratio is 25% and fixed expenses won\'t change. How much will contribution margin increase?',
    answer: 'cmi', clues: ['go up by $2,400', 'How much will contribution margin increase'], work: '25% × $2,400 = $600 (and profit also rises $600, because fixed costs stay the same)' },
  { text: 'The company sells $24,000 a month, and its break-even sales are $4,800. How many dollars could sales fall before the company starts losing money?',
    answer: 'mosd', clues: ['How many dollars could sales fall', 'before the company starts losing money'], work: '$24,000 − $4,800 = $19,200' },
  { text: 'Sales are $24,000 and the company could lose $19,200 of sales before reaching break-even. As a percentage, how far could sales drop before the company has a loss?',
    answer: 'mosp', clues: ['As a percentage', 'before the company has a loss'], work: '$19,200 ÷ $24,000 = 80%' },
  { text: 'Contribution margin is $6,000 and net operating income is $4,800. Calculate the number that shows how sensitive profit is to a change in sales.',
    answer: 'dol', clues: ['how sensitive profit is'], work: '$6,000 ÷ $4,800 = 1.25' },
  { text: 'The degree of operating leverage is 1.25. If sales increase by 10%, by what percentage will net operating income increase?',
    answer: 'pinc', clues: ['increase by 10%', 'by what percentage will net operating income increase'], work: '1.25 × 10% = 12.5%  (check: $4,800 → $5,400 is a 12.5% increase)' },
  { text: 'Before the month starts, a hotel budgets $3 of toiletries per stay and expects 1,000 stays. What toiletries cost goes in this budget?',
    answer: 'plan', clues: ['Before the month starts', 'expects 1,000 stays'], work: '$3 × 1,000 = $3,000' },
  { text: 'The hotel budgets $3 of toiletries per stay. It expected 1,000 stays, but the actual number of stays was 2,000. What toiletries amount should the variance report compare actual costs to?',
    answer: 'flex', clues: ['actual number of stays', 'variance report'], work: '$3 × 2,000 actual stays = $6,000 (not the $3,000 planning budget)' },
  { text: 'The flexible budget for toiletries is $6,000, but the hotel actually spent $6,400. What is the spending variance, and is it favorable or unfavorable?',
    answer: 'var', clues: ['actually spent $6,400', 'favorable or unfavorable'], work: '$6,400 − $6,000 = $400 Unfavorable (spent more than the flexible budget)' },
  { text: 'A pizzeria\'s flexible budget shows $18,000 of revenue for the pizzas it actually sold. Actual revenue was $18,500. What is the revenue variance?',
    answer: 'var', clues: ['Actual revenue was $18,500', 'revenue variance'], work: '$18,500 − $18,000 = $500 Favorable (earned more than the flexible budget)' }
];

function formulaById(id) {
  for (var i = 0; i < FORMULAS.length; i++) if (FORMULAS[i].id === id) return FORMULAS[i];
  return null;
}

/* Equation layouts for display. A string is a term, '−' '×' '+' are operators,
   {n, d} is a fraction (numerator over denominator). "ex" is the worked t-shirt / hotel example. */
var EQ = {
  ucm:  { eq: ['Selling price per unit', '−', 'Variable expenses per unit'], ex: { parts: ['$24', '−', '$18'], ans: '$6 per t-shirt' } },
  cmr:  { eq: [{ n: 'Contribution margin', d: 'Sales' }], alt: [{ n: 'Unit CM', d: 'Selling price per unit' }], ex: { parts: [{ n: '$6', d: '$24' }], ans: '25%' } },
  beu:  { eq: [{ n: 'Fixed expenses', d: 'Unit CM' }], ex: { parts: [{ n: '$1,200', d: '$6' }], ans: '200 t-shirts' } },
  bed:  { eq: [{ n: 'Fixed expenses', d: 'CM ratio' }], ex: { parts: [{ n: '$1,200', d: '25%' }], ans: '$4,800' } },
  tpu:  { eq: [{ n: 'Target profit + Fixed expenses', d: 'Unit CM' }], ex: { parts: [{ n: '$10,000 + $1,200', d: '$6' }], ans: '1,866.67 → 1,867 t-shirts' } },
  tpd:  { eq: [{ n: 'Target profit + Fixed expenses', d: 'CM ratio' }], ex: { parts: [{ n: '$10,000 + $1,200', d: '25%' }], ans: '$44,800' } },
  cmi:  { eq: ['CM ratio', '×', 'Increase in sales $'], ex: { parts: ['25%', '×', '$2,400'], ans: '$600 more CM' } },
  mosd: { eq: ['Total sales', '−', 'Break-even sales'], ex: { parts: ['$24,000', '−', '$4,800'], ans: '$19,200' } },
  mosp: { eq: [{ n: 'Margin of safety ($)', d: 'Total sales' }], ex: { parts: [{ n: '$19,200', d: '$24,000' }], ans: '80%' } },
  dol:  { eq: [{ n: 'Contribution margin', d: 'Net operating income' }], ex: { parts: [{ n: '$6,000', d: '$4,800' }], ans: '1.25' } },
  pinc: { eq: ['Degree of operating leverage', '×', '% increase in sales'], ex: { parts: ['1.25', '×', '10%'], ans: '12.5% more profit' } },
  plan: { eq: ['Budget formula', '×', 'Planned activity'], ex: { parts: ['$3', '×', '1,000 expected stays'], ans: '$3,000' } },
  flex: { eq: ['Budget formula', '×', 'Actual activity'], ex: { parts: ['$3', '×', '2,000 actual stays'], ans: '$6,000' } },
  var:  { eq: ['Actual', '−', 'Flexible budget'], ex: { parts: ['$6,400', '−', '$6,000'], ans: '$400 U' } }
};

/* Groups for the Clue Guide */
var GROUPS = [
  { ch: 6, title: 'The building blocks', note: 'You need these first. Most other formulas divide by one of them.', ids: ['ucm', 'cmr'] },
  { ch: 6, title: 'Break-even and target profit', note: 'Units → divide by unit CM. Dollars → divide by CM ratio. Target profit → add it on top.', ids: ['beu', 'bed', 'tpu', 'tpd'] },
  { ch: 6, title: 'When sales change', note: 'Sales up by dollars → CM ratio. Sales up by a percent → operating leverage.', ids: ['cmi', 'dol', 'pinc'] },
  { ch: 6, title: 'Margin of safety', note: 'How much sales could fall before a loss: in dollars, or as a percent.', ids: ['mosd', 'mosp'] },
  { ch: 9, title: 'Budgets and variances', note: 'Before the period → planning budget. After, with actual activity → flexible budget. Compare actual to flexible.', ids: ['plan', 'flex', 'var'] }
];
