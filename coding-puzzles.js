(function(root, factory){
  var data = factory();
  if (typeof module === "object" && module.exports) module.exports = data;
  else root.IRABU_CODING = data;
})(typeof self !== "undefined" ? self : this, function(){
  return [
    {
      n: "Two prices, one budget",
      lc: 1, diff: "Easy",
      t: 10,
      p: "You have a list of prices and a budget. Find two items whose prices add up to exactly the budget and return their positions (starting from 0). If none do, return an empty list.",
      ex: "prices [4, 11, 7, 3], budget 10 gives [2, 3] (7 + 3 = 10)",
      story: "You hold a 4 dollar item. You need a 6 dollar item to reach the budget. At each item, ask: have I already seen the price I need?",
      steps: [
        "Keep a notebook of prices you have seen and their positions.",
        "For each item, work out the price you still need (budget minus this price).",
        "If the notebook already has that price, return both positions.",
        "If not, write this price in the notebook and move on."
      ],
      code: "def pair_for_budget(prices, budget):\n    seen = {}\n    for i, p in enumerate(prices):\n        need = budget - p\n        if need in seen:\n            return [seen[need], i]\n        seen[p] = i\n    return []",
      retry: "Same idea, but count how many different pairs add up to the budget. For [4, 6, 5, 5, 10] and budget 10, the answer is 2."
    },
    {
      n: "Reads the same backwards",
      lc: 125, diff: "Easy",
      t: 8,
      p: "Return True if a word reads the same forwards and backwards, or False if it does not.",
      ex: '"level" is True, "goal" is False',
      story: "Put one finger on the first letter and one on the last. They must match. Move both fingers inward and repeat.",
      steps: [
        "Start one pointer at the left end and one at the right end.",
        "If the letters differ, return False.",
        "Move both pointers toward the middle.",
        "If they meet without a mismatch, return True."
      ],
      code: "def is_mirror(word):\n    left, right = 0, len(word) - 1\n    while left < right:\n        if word[left] != word[right]:\n            return False\n        left += 1\n        right -= 1\n    return True",
      retry: 'Do the same for a sentence, ignoring spaces, punctuation and capital letters. "A man, a plan, a canal: Panama" is True.'
    },
    {
      n: "Do the brackets close properly?",
      lc: 20, diff: "Easy",
      t: 12,
      p: 'A text has (), [] and {}. Return True if every opening bracket is closed by the right kind, in the right order.',
      ex: '"([]{})" is True, "([)]" is False',
      story: "Each opening bracket is a plate going on a stack. Each closing bracket must match the plate on top.",
      steps: [
        "Make an empty stack.",
        "On an opening bracket, push it onto the stack.",
        "On a closing bracket, pop the top. If the stack is empty or the pair does not match, return False.",
        "At the end, return True only if the stack is empty."
      ],
      code: 'def brackets_ok(text):\n    pairs = {")": "(", "]": "[", "}": "{"}\n    stack = []\n    for ch in text:\n        if ch in "([{":\n            stack.append(ch)\n        elif ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n    return not stack',
      retry: "Return the position of the first bracket that breaks the rule, or -1 if all is fine."
    },
    {
      n: "Best day to buy and sell",
      lc: 121, diff: "Easy",
      t: 12,
      p: "Given daily prices, return the biggest profit you can make if you buy once and sell on a later day. If every sale loses money, return 0.",
      ex: "[7, 2, 9, 3, 8] gives 7 (buy at 2, sell at 9)",
      story: "As you walk through the days, remember the cheapest price so far. On each day, ask: if I sold today, how much would I make?",
      steps: [
        "Track the lowest price seen so far and the best profit so far.",
        "For each day, update the lowest price if today is cheaper.",
        "Compare today's price minus the lowest with the best profit and keep the larger.",
        "Return the best profit."
      ],
      code: 'def best_profit(prices):\n    lowest = float("inf")\n    best = 0\n    for p in prices:\n        lowest = min(lowest, p)\n        best = max(best, p - lowest)\n    return best',
      retry: "Return the buy day and the sell day too, not only the profit."
    },
    {
      n: "Did anyone sign up twice?",
      lc: 217, diff: "Easy",
      t: 8,
      p: "Given a list of names, return True if any name appears more than once.",
      ex: '["Ana", "Bo", "Ana"] is True',
      story: "Keep a second sheet of names you have already read. Before writing a name on it, check if it is already there.",
      steps: [
        "Make an empty set.",
        "For each name, if it is already in the set, return True.",
        "Otherwise add it to the set.",
        "If you finish the list without finding a repeat, return False."
      ],
      code: "def has_repeat(names):\n    seen = set()\n    for n in names:\n        if n in seen:\n            return True\n        seen.add(n)\n    return False",
      retry: "Return the first name that repeats, or None if none do."
    }
  ];
});
