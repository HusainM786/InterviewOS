// Comprehensive DSA Problems Catalog for PlacementOS & Campus Placement Preparation
// 19 Premier Interview Problems spanning Arrays, Strings, Stacks, Binary Search,
// Sliding Window, Two Pointers, Dynamic Programming, Linked Lists, Intervals, and Trees.

export const DSA_PROBLEMS = [
  {
    id: "dsa-1",
    title: "Two Sum",
    tag: "Arrays",
    difficulty: "Easy",
    acceptance: "54%",
    companies: ["Amazon", "TCS Digital", "Infosys SP", "Accenture"],
    functionName: "twoSum",
    description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.\n\nYou may assume each input has exactly one solution, and you may not use the same element twice. You can return the answer in any order.",
    examples: [
      {
        input: "nums = [2, 7, 11, 15], target = 9",
        output: "[0, 1]",
        explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]."
      },
      {
        input: "nums = [3, 2, 4], target = 6",
        output: "[1, 2]",
        explanation: "nums[1] + nums[2] == 6."
      },
      {
        input: "nums = [3, 3], target = 6",
        output: "[0, 1]"
      }
    ],
    constraints: [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "-10^9 <= target <= 10^9",
      "Only one valid answer exists."
    ],
    hint: "Use a hash map to check whether the complement (target - num) was seen earlier in O(1) time.",
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
  // Write your code here
  
}`,
      python: `def twoSum(nums: list[int], target: int) -> list[int]:
    # Write your solution here
    pass`,
      cpp: `#include <vector>
#include <unordered_map>
using namespace std;

vector<int> twoSum(vector<int>& nums, int target) {
    // Write your solution here
    return {};
}`,
      java: `import java.util.HashMap;

class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Write your solution here
        return new int[]{};
    }
}`
    },
    editorial: {
      approach: "One-Pass Hash Table",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      intuition: "While iterating through the array, for each number we check if its complement (target - num) already exists in our hash map. If it does, we have found our pair. Otherwise, we insert the current number and its index into the map.",
      bruteForce: {
        time: "O(N^2)",
        space: "O(1)",
        explanation: "Loop through each element i and then iterate through the remaining elements j to check if nums[i] + nums[j] == target."
      },
      optimal: {
        time: "O(N)",
        space: "O(N)",
        explanation: "Traverse the array once, querying and updating a hash map in O(1) average time."
      },
      referenceCode: {
        javascript: `function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
  return [];
}`,
        python: `def twoSum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []`,
        cpp: `vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < nums.size(); ++i) {
        int complement = target - nums[i];
        if (seen.count(complement)) return {seen[complement], i};
        seen[nums[i]] = i;
    }
    return {};
}`,
        java: `public int[] twoSum(int[] nums, int target) {
    HashMap<Integer, Integer> map = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int complement = target - nums[i];
        if (map.containsKey(complement)) return new int[]{map.get(complement), i};
        map.put(nums[i], i);
    }
    return new int[]{};
}`
      }
    },
    testCases: [
      { inputDisplay: "nums = [2, 7, 11, 15], target = 9", args: [[2, 7, 11, 15], 9], expected: [0, 1] },
      { inputDisplay: "nums = [3, 2, 4], target = 6", args: [[3, 2, 4], 6], expected: [1, 2] },
      { inputDisplay: "nums = [3, 3], target = 6", args: [[3, 3], 6], expected: [0, 1] }
    ]
  },
  {
    id: "dsa-2",
    title: "Valid Anagram",
    tag: "Strings",
    difficulty: "Easy",
    acceptance: "63%",
    companies: ["TCS", "Wipro", "Cognizant"],
    functionName: "isAnagram",
    description: "Given two strings s and t, return true if t is an anagram of s, and false otherwise.\n\nAn Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.",
    examples: [
      {
        input: "s = 'anagram', t = 'nagaram'",
        output: "true",
        explanation: "Both strings contain the exact same frequency of letters."
      },
      {
        input: "s = 'rat', t = 'car'",
        output: "false"
      }
    ],
    constraints: [
      "1 <= s.length, t.length <= 5 * 10^4",
      "s and t consist of lowercase English letters."
    ],
    hint: "Check string lengths first. Then count frequencies of each character using an array of size 26 or a hash map.",
    starterCode: {
      javascript: `/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
function isAnagram(s, t) {
  // Write your code here
  
}`,
      python: `def isAnagram(s: str, t: str) -> bool:
    # Write your solution here
    pass`,
      cpp: `#include <string>
using namespace std;

bool isAnagram(string s, string t) {
    // Write your solution here
    return false;
}`,
      java: `class Solution {
    public boolean isAnagram(String s, String t) {
        // Write your solution here
        return false;
    }
}`
    },
    editorial: {
      approach: "Frequency Array Counter",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1) (26 characters)",
      intuition: "Two strings are anagrams if and only if they have the exact same length and character counts. We can increment counts for s and decrement for t using an integer array of size 26.",
      bruteForce: {
        time: "O(N log N)",
        space: "O(N)",
        explanation: "Sort both strings alphabetically and check if sorted(s) == sorted(t)."
      },
      optimal: {
        time: "O(N)",
        space: "O(1)",
        explanation: "Count character frequencies in a single pass using a fixed-size 26-element array."
      },
      referenceCode: {
        javascript: `function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const count = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) {
    count[s.charCodeAt(i) - 97]++;
    count[t.charCodeAt(i) - 97]--;
  }
  return count.every((c) => c === 0);
}`,
        python: `def isAnagram(s: str, t: str) -> bool:
    if len(s) != len(t): return False
    counts = {}
    for char in s: counts[char] = counts.get(char, 0) + 1
    for char in t:
        if char not in counts or counts[char] == 0: return False
        counts[char] -= 1
    return True`,
        cpp: `bool isAnagram(string s, string t) {
    if (s.length() != t.length()) return false;
    int count[26] = {0};
    for (char c : s) count[c - 'a']++;
    for (char c : t) {
        if (--count[c - 'a'] < 0) return false;
    }
    return true;
}`,
        java: `public boolean isAnagram(String s, String t) {
    if (s.length() != t.length()) return false;
    int[] counts = new int[26];
    for (int i = 0; i < s.length(); i++) {
        counts[s.charAt(i) - 'a']++;
        counts[t.charAt(i) - 'a']--;
    }
    for (int c : counts) if (c != 0) return false;
    return true;
}`
      }
    },
    testCases: [
      { inputDisplay: "s = 'anagram', t = 'nagaram'", args: ["anagram", "nagaram"], expected: true },
      { inputDisplay: "s = 'rat', t = 'car'", args: ["rat", "car"], expected: false },
      { inputDisplay: "s = 'listen', t = 'silent'", args: ["listen", "silent"], expected: true }
    ]
  },
  {
    id: "dsa-3",
    title: "Maximum Subarray (Kadane's)",
    tag: "Arrays",
    difficulty: "Medium",
    acceptance: "51%",
    companies: ["Amazon", "Infosys DSE", "Microsoft"],
    functionName: "maxSubArray",
    description: "Given an integer array nums, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.",
    examples: [
      {
        input: "nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]",
        output: "6",
        explanation: "The contiguous subarray [4, -1, 2, 1] has the largest sum = 6."
      },
      {
        input: "nums = [1]",
        output: "1"
      },
      {
        input: "nums = [5, 4, -1, 7, 8]",
        output: "23"
      }
    ],
    constraints: [
      "1 <= nums.length <= 10^5",
      "-10^4 <= nums[i] <= 10^4"
    ],
    hint: "Keep track of current sum. At each step, decide whether to add nums[i] to existing sum or start a fresh subarray at nums[i].",
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
function maxSubArray(nums) {
  // Write your code here
  
}`,
      python: `def maxSubArray(nums: list[int]) -> int:
    # Write your solution here
    pass`,
      cpp: `#include <vector>
#include <algorithm>
using namespace std;

int maxSubArray(vector<int>& nums) {
    // Write your solution here
    return 0;
}`,
      java: `class Solution {
    public int maxSubArray(int[] nums) {
        // Write your solution here
        return 0;
    }
}`
    },
    editorial: {
      approach: "Kadane's Dynamic Programming Algorithm",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      intuition: "At each index i, the maximum subarray ending at i is either nums[i] alone (starting new) or currentSum + nums[i] (extending previous). If currentSum becomes negative, it can only detract from future subarrays.",
      bruteForce: {
        time: "O(N^2)",
        space: "O(1)",
        explanation: "Evaluate the sum of every possible pair of start and end indices."
      },
      optimal: {
        time: "O(N)",
        space: "O(1)",
        explanation: "Traverse once, updating currentSum = Math.max(nums[i], currentSum + nums[i]) and tracking the global maximum."
      },
      referenceCode: {
        javascript: `function maxSubArray(nums) {
  let maxSum = nums[0];
  let currSum = nums[0];
  for (let i = 1; i < nums.length; i++) {
    currSum = Math.max(nums[i], currSum + nums[i]);
    maxSum = Math.max(maxSum, currSum);
  }
  return maxSum;
}`,
        python: `def maxSubArray(nums):
    max_sum = curr_sum = nums[0]
    for num in nums[1:]:
        curr_sum = max(num, curr_sum + num)
        max_sum = max(max_sum, curr_sum)
    return max_sum`,
        cpp: `int maxSubArray(vector<int>& nums) {
    int maxSum = nums[0], currSum = nums[0];
    for (size_t i = 1; i < nums.size(); ++i) {
        currSum = max(nums[i], currSum + nums[i]);
        maxSum = max(maxSum, currSum);
    }
    return maxSum;
}`,
        java: `public int maxSubArray(int[] nums) {
    int max = nums[0], curr = nums[0];
    for (int i = 1; i < nums.length; i++) {
        curr = Math.max(nums[i], curr + nums[i]);
        max = Math.max(max, curr);
    }
    return max;
}`
      }
    },
    testCases: [
      { inputDisplay: "nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]", args: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], expected: 6 },
      { inputDisplay: "nums = [1]", args: [[1]], expected: 1 },
      { inputDisplay: "nums = [5, 4, -1, 7, 8]", args: [[5, 4, -1, 7, 8]], expected: 23 }
    ]
  },
  {
    id: "dsa-4",
    title: "Best Time to Buy and Sell Stock",
    tag: "Arrays",
    difficulty: "Easy",
    acceptance: "54%",
    companies: ["Amazon", "TCS Prime", "Goldman Sachs"],
    functionName: "maxProfit",
    description: "You are given an array prices where prices[i] is the price of a given stock on the ith day.\n\nYou want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock.\n\nReturn the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.",
    examples: [
      {
        input: "prices = [7, 1, 5, 3, 6, 4]",
        output: "5",
        explanation: "Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6 - 1 = 5."
      },
      {
        input: "prices = [7, 6, 4, 3, 1]",
        output: "0",
        explanation: "Prices continually drop, so no profitable transaction is possible."
      }
    ],
    constraints: [
      "1 <= prices.length <= 10^5",
      "0 <= prices[i] <= 10^4"
    ],
    hint: "Maintain the minimum price seen so far as you iterate through the list.",
    starterCode: {
      javascript: `/**
 * @param {number[]} prices
 * @return {number}
 */
function maxProfit(prices) {
  // Write your code here
  
}`,
      python: `def maxProfit(prices: list[int]) -> int:
    # Write your solution here
    pass`,
      cpp: `#include <vector>
#include <algorithm>
using namespace std;

int maxProfit(vector<int>& prices) {
    // Write your solution here
    return 0;
}`,
      java: `class Solution {
    public int maxProfit(int[] prices) {
        // Write your solution here
        return 0;
    }
}`
    },
    editorial: {
      approach: "Single-Pass Running Minimum",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      intuition: "To maximize profit, for every selling day we want to have bought at the lowest preceding price. Maintain minPrice and compute prices[i] - minPrice at each step.",
      bruteForce: {
        time: "O(N^2)",
        space: "O(1)",
        explanation: "Compare every buy day i with every future sell day j > i."
      },
      optimal: {
        time: "O(N)",
        space: "O(1)",
        explanation: "Track minPrice so far and maxProfit in one linear scan."
      },
      referenceCode: {
        javascript: `function maxProfit(prices) {
  let minPrice = Infinity;
  let maxProfit = 0;
  for (let i = 0; i < prices.length; i++) {
    if (prices[i] < minPrice) {
      minPrice = prices[i];
    } else if (prices[i] - minPrice > maxProfit) {
      maxProfit = prices[i] - minPrice;
    }
  }
  return maxProfit;
}`,
        python: `def maxProfit(prices):
    min_p, max_p = float('inf'), 0
    for p in prices:
        if p < min_p: min_p = p
        elif p - min_p > max_p: max_p = p - min_p
    return max_p`,
        cpp: `int maxProfit(vector<int>& prices) {
    int minPrice = 1e9, maxProfit = 0;
    for (int p : prices) {
        minPrice = min(minPrice, p);
        maxProfit = max(maxProfit, p - minPrice);
    }
    return maxProfit;
}`,
        java: `public int maxProfit(int[] prices) {
    int min = Integer.MAX_VALUE, max = 0;
    for (int p : prices) {
        if (p < min) min = p;
        else if (p - min > max) max = p - min;
    }
    return max;
}`
      }
    },
    testCases: [
      { inputDisplay: "prices = [7, 1, 5, 3, 6, 4]", args: [[7, 1, 5, 3, 6, 4]], expected: 5 },
      { inputDisplay: "prices = [7, 6, 4, 3, 1]", args: [[7, 6, 4, 3, 1]], expected: 0 },
      { inputDisplay: "prices = [2, 4, 1]", args: [[2, 4, 1]], expected: 2 }
    ]
  },
  {
    id: "dsa-5",
    title: "Contains Duplicate",
    tag: "Arrays",
    difficulty: "Easy",
    acceptance: "61%",
    companies: ["TCS", "Infosys", "Cognizant"],
    functionName: "containsDuplicate",
    description: "Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.",
    examples: [
      { input: "nums = [1, 2, 3, 1]", output: "true" },
      { input: "nums = [1, 2, 3, 4]", output: "false" },
      { input: "nums = [1, 1, 1, 3, 3, 4, 3, 2, 4, 2]", output: "true" }
    ],
    constraints: [
      "1 <= nums.length <= 10^5",
      "-10^9 <= nums[i] <= 10^9"
    ],
    hint: "Use a HashSet to store visited numbers. If a number is already in the set, a duplicate exists.",
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @return {boolean}
 */
function containsDuplicate(nums) {
  // Write your code here
  
}`,
      python: `def containsDuplicate(nums: list[int]) -> bool:
    # Write your solution here
    pass`,
      cpp: `#include <vector>
#include <unordered_set>
using namespace std;

bool containsDuplicate(vector<int>& nums) {
    // Write your solution here
    return false;
}`,
      java: `import java.util.HashSet;

class Solution {
    public boolean containsDuplicate(int[] nums) {
        // Write your solution here
        return false;
    }
}`
    },
    editorial: {
      approach: "Hash Set Lookup",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      intuition: "A Set only contains unique elements. If set.has(num) is true during iteration, we terminate immediately.",
      bruteForce: {
        time: "O(N^2)",
        space: "O(1)",
        explanation: "Check each element against every subsequent element."
      },
      optimal: {
        time: "O(N)",
        space: "O(N)",
        explanation: "Hash set checks in O(1) expected time."
      },
      referenceCode: {
        javascript: `function containsDuplicate(nums) {
  const seen = new Set();
  for (let i = 0; i < nums.length; i++) {
    if (seen.has(nums[i])) return true;
    seen.add(nums[i]);
  }
  return false;
}`,
        python: `def containsDuplicate(nums):
    return len(nums) != len(set(nums))`,
        cpp: `bool containsDuplicate(vector<int>& nums) {
    unordered_set<int> seen;
    for (int n : nums) {
        if (seen.count(n)) return true;
        seen.insert(n);
    }
    return false;
}`,
        java: `public boolean containsDuplicate(int[] nums) {
    HashSet<Integer> seen = new HashSet<>();
    for (int n : nums) {
        if (!seen.add(n)) return true;
    }
    return false;
}`
      }
    },
    testCases: [
      { inputDisplay: "nums = [1, 2, 3, 1]", args: [[1, 2, 3, 1]], expected: true },
      { inputDisplay: "nums = [1, 2, 3, 4]", args: [[1, 2, 3, 4]], expected: false },
      { inputDisplay: "nums = [1, 1, 1, 3, 3, 4, 3, 2, 4, 2]", args: [[1, 1, 1, 3, 3, 4, 3, 2, 4, 2]], expected: true }
    ]
  },
  {
    id: "dsa-6",
    title: "Valid Palindrome",
    tag: "Strings",
    difficulty: "Easy",
    acceptance: "46%",
    companies: ["Amazon", "TCS Digital", "Accenture"],
    functionName: "isPalindrome",
    description: "A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers.\n\nGiven a string s, return true if it is a palindrome, or false otherwise.",
    examples: [
      {
        input: "s = 'A man, a plan, a canal: Panama'",
        output: "true",
        explanation: "'amanaplanacanalpanama' is a palindrome."
      },
      {
        input: "s = 'race a car'",
        output: "false",
        explanation: "'raceacar' is not a palindrome."
      }
    ],
    constraints: [
      "1 <= s.length <= 2 * 10^5",
      "s consists only of printable ASCII characters."
    ],
    hint: "Use two pointers, one at the beginning and one at the end, skipping non-alphanumeric characters.",
    starterCode: {
      javascript: `/**
 * @param {string} s
 * @return {boolean}
 */
function isPalindrome(s) {
  // Write your code here
  
}`,
      python: `def isPalindrome(s: str) -> bool:
    # Write your solution here
    pass`,
      cpp: `#include <string>
using namespace std;

bool isPalindrome(string s) {
    // Write your solution here
    return false;
}`,
      java: `class Solution {
    public boolean isPalindrome(String s) {
        // Write your solution here
        return false;
    }
}`
    },
    editorial: {
      approach: "Two Pointers from Both Ends",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      intuition: "Place a left pointer at 0 and a right pointer at length - 1. Increment left and decrement right until both point to alphanumeric characters, then compare them case-insensitively.",
      bruteForce: {
        time: "O(N)",
        space: "O(N)",
        explanation: "Filter the string into a new cleaned string and reverse it."
      },
      optimal: {
        time: "O(N)",
        space: "O(1)",
        explanation: "Two pointers in-place with no extra memory allocation."
      },
      referenceCode: {
        javascript: `function isPalindrome(s) {
  const cleaned = s.toLowerCase().replace(/[^a-z0-9]/g, '');
  let l = 0, r = cleaned.length - 1;
  while (l < r) {
    if (cleaned[l] !== cleaned[r]) return false;
    l++;
    r--;
  }
  return true;
}`,
        python: `def isPalindrome(s: str) -> bool:
    cleaned = [c.lower() for c in s if c.isalnum()]
    return cleaned == cleaned[::-1]`,
        cpp: `bool isPalindrome(string s) {
    int l = 0, r = s.size() - 1;
    while (l < r) {
        while (l < r && !isalnum(s[l])) l++;
        while (l < r && !isalnum(s[r])) r--;
        if (tolower(s[l]) != tolower(s[r])) return false;
        l++; r--;
    }
    return true;
}`,
        java: `public boolean isPalindrome(String s) {
    int l = 0, r = s.length() - 1;
    while (l < r) {
        while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++;
        while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--;
        if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r))) return false;
        l++; r--;
    }
    return true;
}`
      }
    },
    testCases: [
      { inputDisplay: "s = 'A man, a plan, a canal: Panama'", args: ["A man, a plan, a canal: Panama"], expected: true },
      { inputDisplay: "s = 'race a car'", args: ["race a car"], expected: false },
      { inputDisplay: "s = ' '", args: [" "], expected: true }
    ]
  },
  {
    id: "dsa-7",
    title: "Valid Parentheses",
    tag: "Stacks",
    difficulty: "Easy",
    acceptance: "40%",
    companies: ["Amazon", "TCS Digital", "Capgemini", "Wipro"],
    functionName: "isValid",
    description: "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.\n\nAn input string is valid if:\n1. Open brackets must be closed by the same type of brackets.\n2. Open brackets must be closed in the correct order.\n3. Every close bracket has a corresponding open bracket of the same type.",
    examples: [
      { input: "s = '()'", output: "true" },
      { input: "s = '()[]{}'", output: "true" },
      { input: "s = '(]'", output: "false" }
    ],
    constraints: [
      "1 <= s.length <= 10^4",
      "s consists of parentheses only '()[]{}'."
    ],
    hint: "Push opening brackets onto a stack. When a closing bracket is encountered, verify it matches the top of the stack.",
    starterCode: {
      javascript: `/**
 * @param {string} s
 * @return {boolean}
 */
function isValid(s) {
  // Write your code here
  
}`,
      python: `def isValid(s: str) -> bool:
    # Write your solution here
    pass`,
      cpp: `#include <string>
#include <stack>
using namespace std;

bool isValid(string s) {
    // Write your solution here
    return false;
}`,
      java: `import java.util.Stack;

class Solution {
    public boolean isValid(String s) {
        // Write your solution here
        return false;
    }
}`
    },
    editorial: {
      approach: "LIFO Stack Matching",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      intuition: "Parentheses must be matched in Last-In First-Out order. As we iterate through s, push matching closing brackets for each open bracket. When encountering a closing bracket, pop and ensure equality.",
      bruteForce: {
        time: "O(N^2)",
        space: "O(N)",
        explanation: "Repeatedly find and remove adjacent pairs like '()' or '[]' until string is empty or unchanged."
      },
      optimal: {
        time: "O(N)",
        space: "O(N)",
        explanation: "One-pass using a stack with O(1) push and pop operations."
      },
      referenceCode: {
        javascript: `function isValid(s) {
  const stack = [];
  const map = { '(': ')', '{': '}', '[': ']' };
  for (let i = 0; i < s.length; i++) {
    const char = s[i];
    if (map[char]) {
      stack.push(map[char]);
    } else if (stack.pop() !== char) {
      return false;
    }
  }
  return stack.length === 0;
}`,
        python: `def isValid(s: str) -> bool:
    stack = []
    pairs = {'(': ')', '{': '}', '[': ']'}
    for c in s:
        if c in pairs:
            stack.append(pairs[c])
        elif not stack or stack.pop() != c:
            return False
    return len(stack) == 0`,
        cpp: `bool isValid(string s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(') st.push(')');
        else if (c == '{') st.push('}');
        else if (c == '[') st.push(']');
        else {
            if (st.empty() || st.top() != c) return false;
            st.pop();
        }
    }
    return st.empty();
}`,
        java: `public boolean isValid(String s) {
    Stack<Character> st = new Stack<>();
    for (char c : s.toCharArray()) {
        if (c == '(') st.push(')');
        else if (c == '{') st.push('}');
        else if (c == '[') st.push(']');
        else if (st.isEmpty() || st.pop() != c) return false;
    }
    return st.isEmpty();
}`
      }
    },
    testCases: [
      { inputDisplay: "s = '()'", args: ["()"], expected: true },
      { inputDisplay: "s = '()[]{}'", args: ["()[]{}"], expected: true },
      { inputDisplay: "s = '(]'", args: ["(]"], expected: false },
      { inputDisplay: "s = '([)]'", args: ["([)]"], expected: false }
    ]
  },
  {
    id: "dsa-8",
    title: "Binary Search",
    tag: "Binary Search",
    difficulty: "Easy",
    acceptance: "56%",
    companies: ["TCS", "Infosys", "Wipro", "Amazon"],
    functionName: "search",
    description: "Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums. If target exists, then return its index. Otherwise, return -1.\n\nYou must write an algorithm with O(log n) runtime complexity.",
    examples: [
      {
        input: "nums = [-1, 0, 3, 5, 9, 12], target = 9",
        output: "4",
        explanation: "9 exists in nums and its index is 4."
      },
      {
        input: "nums = [-1, 0, 3, 5, 9, 12], target = 2",
        output: "-1",
        explanation: "2 does not exist in nums so return -1."
      }
    ],
    constraints: [
      "1 <= nums.length <= 10^4",
      "-10^4 < nums[i], target < 10^4",
      "All the integers in nums are unique.",
      "nums is sorted in ascending order."
    ],
    hint: "Use left and right pointers. Compute mid = Math.floor((left + right) / 2) to eliminate half the search space each step.",
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
function search(nums, target) {
  // Write your code here
  
}`,
      python: `def search(nums: list[int], target: int) -> int:
    # Write your solution here
    pass`,
      cpp: `#include <vector>
using namespace std;

int search(vector<int>& nums, int target) {
    // Write your solution here
    return -1;
}`,
      java: `class Solution {
    public int search(int[] nums, int target) {
        // Write your solution here
        return -1;
    }
}`
    },
    editorial: {
      approach: "Iterative Interval Halving",
      timeComplexity: "O(log N)",
      spaceComplexity: "O(1)",
      intuition: "Because the array is sorted, comparing target with the midpoint allows us to discard half the search space in each iteration, guaranteeing logarithmic runtime.",
      bruteForce: {
        time: "O(N)",
        space: "O(1)",
        explanation: "Linear scan from index 0 to N-1."
      },
      optimal: {
        time: "O(log N)",
        space: "O(1)",
        explanation: "Binary search maintaining low <= high."
      },
      referenceCode: {
        javascript: `function search(nums, target) {
  let left = 0, right = nums.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`,
        python: `def search(nums, target):
    l, r = 0, len(nums) - 1
    while l <= r:
        mid = (l + r) // 2
        if nums[mid] == target: return mid
        elif nums[mid] < target: l = mid + 1
        else: r = mid - 1
    return -1`,
        cpp: `int search(vector<int>& nums, int target) {
    int l = 0, r = nums.size() - 1;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) l = mid + 1;
        else r = mid - 1;
    }
    return -1;
}`,
        java: `public int search(int[] nums, int target) {
    int l = 0, r = nums.length - 1;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) l = mid + 1;
        else r = mid - 1;
    }
    return -1;
}`
      }
    },
    testCases: [
      { inputDisplay: "nums = [-1, 0, 3, 5, 9, 12], target = 9", args: [[-1, 0, 3, 5, 9, 12], 9], expected: 4 },
      { inputDisplay: "nums = [-1, 0, 3, 5, 9, 12], target = 2", args: [[-1, 0, 3, 5, 9, 12], 2], expected: -1 },
      { inputDisplay: "nums = [5], target = 5", args: [[5], 5], expected: 0 }
    ]
  },
  {
    id: "dsa-9",
    title: "Climbing Stairs",
    tag: "Dynamic Programming",
    difficulty: "Easy",
    acceptance: "52%",
    companies: ["Amazon", "TCS Digital", "Accenture"],
    functionName: "climbStairs",
    description: "You are climbing a staircase. It takes n steps to reach the top.\n\nEach time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
    examples: [
      {
        input: "n = 2",
        output: "2",
        explanation: "1 step + 1 step, OR 2 steps."
      },
      {
        input: "n = 3",
        output: "3",
        explanation: "1+1+1, 1+2, or 2+1."
      }
    ],
    constraints: ["1 <= n <= 45"],
    hint: "To reach step n, you could have come from step n-1 (1 step) or step n-2 (2 steps). Thus ways(n) = ways(n-1) + ways(n-2), exactly like the Fibonacci sequence.",
    starterCode: {
      javascript: `/**
 * @param {number} n
 * @return {number}
 */
function climbStairs(n) {
  // Write your code here
  
}`,
      python: `def climbStairs(n: int) -> int:
    # Write your solution here
    pass`,
      cpp: `int climbStairs(int n) {
    // Write your solution here
    return 0;
}`,
      java: `class Solution {
    public int climbStairs(int n) {
        // Write your solution here
        return 0;
    }
}`
    },
    editorial: {
      approach: "Fibonacci Space-Optimized DP",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      intuition: "The recurrence is dp[i] = dp[i-1] + dp[i-2]. Since we only need the last two states, we can store them in two variables instead of a full array.",
      bruteForce: {
        time: "O(2^N)",
        space: "O(N)",
        explanation: "Naive recursion without memoization recomputes identical subtrees."
      },
      optimal: {
        time: "O(N)",
        space: "O(1)",
        explanation: "Iterate from 3 to n maintaining prev1 and prev2."
      },
      referenceCode: {
        javascript: `function climbStairs(n) {
  if (n <= 2) return n;
  let prev2 = 1, prev1 = 2;
  for (let i = 3; i <= n; i++) {
    const curr = prev1 + prev2;
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}`,
        python: `def climbStairs(n: int) -> int:
    if n <= 2: return n
    a, b = 1, 2
    for _ in range(3, n + 1):
        a, b = b, a + b
    return b`,
        cpp: `int climbStairs(int n) {
    if (n <= 2) return n;
    int a = 1, b = 2;
    for (int i = 3; i <= n; i++) {
        int temp = a + b;
        a = b;
        b = temp;
    }
    return b;
}`,
        java: `public int climbStairs(int n) {
    if (n <= 2) return n;
    int a = 1, b = 2;
    for (int i = 3; i <= n; i++) {
        int c = a + b;
        a = b;
        b = c;
    }
    return b;
}`
      }
    },
    testCases: [
      { inputDisplay: "n = 2", args: [2], expected: 2 },
      { inputDisplay: "n = 3", args: [3], expected: 3 },
      { inputDisplay: "n = 5", args: [5], expected: 8 }
    ]
  },
  {
    id: "dsa-10",
    title: "Container With Most Water",
    tag: "Two Pointers",
    difficulty: "Medium",
    acceptance: "54%",
    companies: ["Amazon", "Google", "Microsoft"],
    functionName: "maxArea",
    description: "You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]).\n\nFind two lines that together with the x-axis form a container, such that the container contains the most water. Return the maximum amount of water a container can store.",
    examples: [
      {
        input: "height = [1, 8, 6, 2, 5, 4, 8, 3, 7]",
        output: "49",
        explanation: "Lines at index 1 (height 8) and index 8 (height 7) hold area = min(8, 7) * (8 - 1) = 7 * 7 = 49."
      },
      {
        input: "height = [1, 1]",
        output: "1"
      }
    ],
    constraints: [
      "n == height.length",
      "2 <= n <= 10^5",
      "0 <= height[i] <= 10^4"
    ],
    hint: "Start with maximum width (pointers at 0 and n-1). Always move the pointer that has the shorter line inward.",
    starterCode: {
      javascript: `/**
 * @param {number[]} height
 * @return {number}
 */
function maxArea(height) {
  // Write your code here
  
}`,
      python: `def maxArea(height: list[int]) -> int:
    # Write your solution here
    pass`,
      cpp: `#include <vector>
#include <algorithm>
using namespace std;

int maxArea(vector<int>& height) {
    // Write your solution here
    return 0;
}`,
      java: `class Solution {
    public int maxArea(int[] height) {
        // Write your solution here
        return 0;
    }
}`
    },
    editorial: {
      approach: "Two Pointers Greedy Squeeze",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      intuition: "Area = min(height[l], height[r]) * (r - l). Since moving the taller line inward reduces width without any chance of increasing the bottleneck height, we must always advance the shorter line.",
      bruteForce: {
        time: "O(N^2)",
        space: "O(1)",
        explanation: "Calculate area for all n*(n-1)/2 line pairs."
      },
      optimal: {
        time: "O(N)",
        space: "O(1)",
        explanation: "Single pass from both boundaries meeting in the center."
      },
      referenceCode: {
        javascript: `function maxArea(height) {
  let left = 0, right = height.length - 1;
  let maxWater = 0;
  while (left < right) {
    const width = right - left;
    const minH = Math.min(height[left], height[right]);
    maxWater = Math.max(maxWater, width * minH);
    if (height[left] < height[right]) left++;
    else right--;
  }
  return maxWater;
}`,
        python: `def maxArea(height):
    l, r, max_w = 0, len(height) - 1, 0
    while l < r:
        max_w = max(max_w, min(height[l], height[r]) * (r - l))
        if height[l] < height[r]: l += 1
        else: r -= 1
    return max_w`,
        cpp: `int maxArea(vector<int>& height) {
    int l = 0, r = height.size() - 1, maxA = 0;
    while (l < r) {
        maxA = max(maxA, min(height[l], height[r]) * (r - l));
        if (height[l] < height[r]) l++;
        else r--;
    }
    return maxA;
}`,
        java: `public int maxArea(int[] height) {
    int l = 0, r = height.length - 1, maxA = 0;
    while (l < r) {
        maxA = Math.max(maxA, Math.min(height[l], height[r]) * (r - l));
        if (height[l] < height[r]) l++;
        else r--;
    }
    return maxA;
}`
      }
    },
    testCases: [
      { inputDisplay: "height = [1, 8, 6, 2, 5, 4, 8, 3, 7]", args: [[1, 8, 6, 2, 5, 4, 8, 3, 7]], expected: 49 },
      { inputDisplay: "height = [1, 1]", args: [[1, 1]], expected: 1 },
      { inputDisplay: "height = [4, 3, 2, 1, 4]", args: [[4, 3, 2, 1, 4]], expected: 16 }
    ]
  },
  {
    id: "dsa-11",
    title: "Coin Change",
    tag: "Dynamic Programming",
    difficulty: "Medium",
    acceptance: "42%",
    companies: ["Amazon", "Microsoft", "TCS Digital"],
    functionName: "coinChange",
    description: "You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money.\n\nReturn the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return -1.\n\nYou may assume that you have an infinite number of each kind of coin.",
    examples: [
      {
        input: "coins = [1, 2, 5], amount = 11",
        output: "3",
        explanation: "11 = 5 + 5 + 1 (3 coins)."
      },
      {
        input: "coins = [2], amount = 3",
        output: "-1"
      },
      {
        input: "coins = [1], amount = 0",
        output: "0"
      }
    ],
    constraints: [
      "1 <= coins.length <= 12",
      "1 <= coins[i] <= 2^31 - 1",
      "0 <= amount <= 10^4"
    ],
    hint: "Use bottom-up DP. Initialize dp array of size amount + 1 with Infinity, dp[0] = 0. For each coin, update dp[i] = min(dp[i], dp[i - coin] + 1).",
    starterCode: {
      javascript: `/**
 * @param {number[]} coins
 * @param {number} amount
 * @return {number}
 */
function coinChange(coins, amount) {
  // Write your code here
  
}`,
      python: `def coinChange(coins: list[int], amount: int) -> int:
    # Write your solution here
    pass`,
      cpp: `#include <vector>
#include <algorithm>
using namespace std;

int coinChange(vector<int>& coins, int amount) {
    // Write your solution here
    return -1;
}`,
      java: `import java.util.Arrays;

class Solution {
    public int coinChange(int[] coins, int amount) {
        // Write your solution here
        return -1;
    }
}`
    },
    editorial: {
      approach: "Bottom-Up Dynamic Programming",
      timeComplexity: "O(Amount * Coins.length)",
      spaceComplexity: "O(Amount)",
      intuition: "Let dp[i] represent the minimum coins required for sum i. For each coin c, dp[i] = min(dp[i], dp[i - c] + 1).",
      bruteForce: {
        time: "O(Coins^Amount)",
        space: "O(Amount)",
        explanation: "Try all combinations recursively."
      },
      optimal: {
        time: "O(Amount * N)",
        space: "O(Amount)",
        explanation: "Bottom-up 1D DP table."
      },
      referenceCode: {
        javascript: `function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i <= amount; i++) {
    for (const c of coins) {
      if (i - c >= 0) {
        dp[i] = Math.min(dp[i], dp[i - c] + 1);
      }
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}`,
        python: `def coinChange(coins, amount):
    dp = [float('inf')] * (amount + 1)
    dp[0] = 0
    for i in range(1, amount + 1):
        for c in coins:
            if i - c >= 0:
                dp[i] = min(dp[i], dp[i - c] + 1)
    return dp[amount] if dp[amount] != float('inf') else -1`,
        cpp: `int coinChange(vector<int>& coins, int amount) {
    vector<int> dp(amount + 1, amount + 1);
    dp[0] = 0;
    for (int i = 1; i <= amount; ++i) {
        for (int c : coins) {
            if (i - c >= 0) dp[i] = min(dp[i], dp[i - c] + 1);
        }
    }
    return dp[amount] > amount ? -1 : dp[amount];
}`,
        java: `public int coinChange(int[] coins, int amount) {
    int[] dp = new int[amount + 1];
    Arrays.fill(dp, amount + 1);
    dp[0] = 0;
    for (int i = 1; i <= amount; i++) {
        for (int c : coins) {
            if (i - c >= 0) dp[i] = Math.min(dp[i], dp[i - c] + 1);
        }
    }
    return dp[amount] > amount ? -1 : dp[amount];
}`
      }
    },
    testCases: [
      { inputDisplay: "coins = [1, 2, 5], amount = 11", args: [[1, 2, 5], 11], expected: 3 },
      { inputDisplay: "coins = [2], amount = 3", args: [[2], 3], expected: -1 },
      { inputDisplay: "coins = [1], amount = 0", args: [[1], 0], expected: 0 }
    ]
  },
  {
    id: "dsa-12",
    title: "Longest Substring Without Repeating Characters",
    tag: "Sliding Window",
    difficulty: "Medium",
    acceptance: "34%",
    companies: ["Amazon", "Microsoft", "TCS Digital"],
    functionName: "lengthOfLongestSubstring",
    description: "Given a string s, find the length of the longest substring without repeating characters.",
    examples: [
      {
        input: "s = 'abcabcbb'",
        output: "3",
        explanation: "The answer is 'abc', with the length of 3."
      },
      {
        input: "s = 'bbbbb'",
        output: "1",
        explanation: "The answer is 'b', with length 1."
      },
      {
        input: "s = 'pwwkew'",
        output: "3",
        explanation: "The answer is 'wke', with length 3."
      }
    ],
    constraints: [
      "0 <= s.length <= 5 * 10^4",
      "s consists of English letters, digits, symbols and spaces."
    ],
    hint: "Use sliding window with two pointers left and right. Store the last seen index of each character in a map.",
    starterCode: {
      javascript: `/**
 * @param {string} s
 * @return {number}
 */
function lengthOfLongestSubstring(s) {
  // Write your code here
  
}`,
      python: `def lengthOfLongestSubstring(s: str) -> int:
    # Write your solution here
    pass`,
      cpp: `#include <string>
#include <unordered_map>
#include <algorithm>
using namespace std;

int lengthOfLongestSubstring(string s) {
    // Write your solution here
    return 0;
}`,
      java: `import java.util.HashMap;

class Solution {
    public int lengthOfLongestSubstring(String s) {
        // Write your solution here
        return 0;
    }
}`
    },
    editorial: {
      approach: "Sliding Window with Last Seen Index Map",
      timeComplexity: "O(N)",
      spaceComplexity: "O(min(N, AlphabetSize))",
      intuition: "Maintain left and right boundaries of a valid substring. When a repeated character is encountered at index right, advance left to max(left, lastSeen[char] + 1).",
      bruteForce: {
        time: "O(N^3)",
        space: "O(min(N, M))",
        explanation: "Check all substrings s[i..j] and test for unique characters."
      },
      optimal: {
        time: "O(N)",
        space: "O(min(N, M))",
        explanation: "Two pointers with hash map in a single pass."
      },
      referenceCode: {
        javascript: `function lengthOfLongestSubstring(s) {
  const map = new Map();
  let maxLen = 0, left = 0;
  for (let right = 0; right < s.length; right++) {
    const char = s[right];
    if (map.has(char)) {
      left = Math.max(left, map.get(char) + 1);
    }
    map.set(char, right);
    maxLen = Math.max(maxLen, right - left + 1);
  }
  return maxLen;
}`,
        python: `def lengthOfLongestSubstring(s: str) -> int:
    seen = {}
    l = max_len = 0
    for r, c in enumerate(s):
        if c in seen:
            l = max(l, seen[c] + 1)
        seen[c] = r
        max_len = max(max_len, r - l + 1)
    return max_len`,
        cpp: `int lengthOfLongestSubstring(string s) {
    unordered_map<char, int> seen;
    int maxLen = 0, l = 0;
    for (int r = 0; r < s.length(); ++r) {
        if (seen.count(s[r])) l = max(l, seen[s[r]] + 1);
        seen[s[r]] = r;
        maxLen = max(maxLen, r - l + 1);
    }
    return maxLen;
}`,
        java: `public int lengthOfLongestSubstring(String s) {
    HashMap<Character, Integer> seen = new HashMap<>();
    int maxLen = 0, l = 0;
    for (int r = 0; r < s.length(); r++) {
        char c = s.charAt(r);
        if (seen.containsKey(c)) l = Math.max(l, seen.get(c) + 1);
        seen.put(c, r);
        maxLen = Math.max(maxLen, r - l + 1);
    }
    return maxLen;
}`
      }
    },
    testCases: [
      { inputDisplay: "s = 'abcabcbb'", args: ["abcabcbb"], expected: 3 },
      { inputDisplay: "s = 'bbbbb'", args: ["bbbbb"], expected: 1 },
      { inputDisplay: "s = 'pwwkew'", args: ["pwwkew"], expected: 3 }
    ]
  },
  {
    id: "dsa-13",
    title: "Product of Array Except Self",
    tag: "Arrays",
    difficulty: "Medium",
    acceptance: "65%",
    companies: ["Amazon", "Microsoft", "Goldman Sachs"],
    functionName: "productExceptSelf",
    description: "Given an integer array nums, return an array answer such that answer[i] is equal to the product of all the elements of nums except nums[i].\n\nThe product of any prefix or suffix of nums is guaranteed to fit in a 32-bit integer.\n\nYou must write an algorithm that runs in O(n) time and without using the division operation.",
    examples: [
      {
        input: "nums = [1, 2, 3, 4]",
        output: "[24, 12, 8, 6]"
      },
      {
        input: "nums = [-1, 1, 0, -3, 3]",
        output: "[0, 0, 9, 0, 0]"
      }
    ],
    constraints: [
      "2 <= nums.length <= 10^5",
      "-30 <= nums[i] <= 30",
      "Cannot use division."
    ],
    hint: "Calculate prefix products in a first pass, then multiply with suffix products in a second backward pass.",
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number[]}
 */
function productExceptSelf(nums) {
  // Write your code here
  
}`,
      python: `def productExceptSelf(nums: list[int]) -> list[int]:
    # Write your solution here
    pass`,
      cpp: `#include <vector>
using namespace std;

vector<int> productExceptSelf(vector<int>& nums) {
    // Write your solution here
    return {};
}`,
      java: `class Solution {
    public int[] productExceptSelf(int[] nums) {
        // Write your solution here
        return new int[]{};
    }
}`
    },
    editorial: {
      approach: "Prefix and Suffix Accumulators",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1) extra auxiliary space (excluding output array)",
      intuition: "For each element i, the answer is prefixProduct[i-1] * suffixProduct[i+1]. We can fill the output array with prefix products and then iterate backward multiplying by a running suffix accumulator.",
      bruteForce: {
        time: "O(N^2)",
        space: "O(1)",
        explanation: "Calculate product of all other elements for each index with nested loops."
      },
      optimal: {
        time: "O(N)",
        space: "O(1)",
        explanation: "Two passes: forward for prefix products, backward for suffix products."
      },
      referenceCode: {
        javascript: `function productExceptSelf(nums) {
  const n = nums.length;
  const res = new Array(n).fill(1);
  let prefix = 1;
  for (let i = 0; i < n; i++) {
    res[i] = prefix;
    prefix *= nums[i];
  }
  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) {
    res[i] *= suffix;
    suffix *= nums[i];
  }
  return res;
}`,
        python: `def productExceptSelf(nums):
    n = len(nums)
    res = [1] * n
    prefix = 1
    for i in range(n):
        res[i] = prefix
        prefix *= nums[i]
    suffix = 1
    for i in range(n - 1, -1, -1):
        res[i] *= suffix
        suffix *= nums[i]
    return res`,
        cpp: `vector<int> productExceptSelf(vector<int>& nums) {
    int n = nums.size();
    vector<int> res(n, 1);
    int prefix = 1;
    for (int i = 0; i < n; ++i) {
        res[i] = prefix;
        prefix *= nums[i];
    }
    int suffix = 1;
    for (int i = n - 1; i >= 0; --i) {
        res[i] *= suffix;
        suffix *= nums[i];
    }
    return res;
}`,
        java: `public int[] productExceptSelf(int[] nums) {
    int n = nums.length;
    int[] res = new int[n];
    int prefix = 1;
    for (int i = 0; i < n; i++) {
        res[i] = prefix;
        prefix *= nums[i];
    }
    int suffix = 1;
    for (int i = n - 1; i >= 0; i--) {
        res[i] *= suffix;
        suffix *= nums[i];
    }
    return res;
}`
      }
    },
    testCases: [
      { inputDisplay: "nums = [1, 2, 3, 4]", args: [[1, 2, 3, 4]], expected: [24, 12, 8, 6] },
      { inputDisplay: "nums = [-1, 1, 0, -3, 3]", args: [[-1, 1, 0, -3, 3]], expected: [0, 0, 9, 0, 0] }
    ]
  },
  {
    id: "dsa-14",
    title: "Search in Rotated Sorted Array",
    tag: "Binary Search",
    difficulty: "Medium",
    acceptance: "39%",
    companies: ["Amazon", "Microsoft", "TCS Digital"],
    functionName: "searchRotated",
    description: "There is an integer array nums sorted in ascending order (with distinct values).\n\nPrior to being passed to your function, nums is possibly rotated at an unknown pivot index k (1 <= k < nums.length). Given the array nums after the possible rotation and an integer target, return the index of target if it is in nums, or -1 if it is not in nums.\n\nYou must write an algorithm with O(log n) runtime complexity.",
    examples: [
      {
        input: "nums = [4, 5, 6, 7, 0, 1, 2], target = 0",
        output: "4"
      },
      {
        input: "nums = [4, 5, 6, 7, 0, 1, 2], target = 3",
        output: "-1"
      }
    ],
    constraints: [
      "1 <= nums.length <= 5000",
      "-10^4 <= nums[i] <= 10^4",
      "All values of nums are unique."
    ],
    hint: "In any rotated sorted array, at least one half (left or right of mid) is always normally sorted. Determine which half is sorted and check if target lies within its bounds.",
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
function searchRotated(nums, target) {
  // Write your code here
  
}`,
      python: `def searchRotated(nums: list[int], target: int) -> int:
    # Write your solution here
    pass`,
      cpp: `#include <vector>
using namespace std;

int searchRotated(vector<int>& nums, int target) {
    // Write your solution here
    return -1;
}`,
      java: `class Solution {
    public int searchRotated(int[] nums, int target) {
        // Write your solution here
        return -1;
    }
}`
    },
    editorial: {
      approach: "Modified Binary Search on Sorted Half",
      timeComplexity: "O(log N)",
      spaceComplexity: "O(1)",
      intuition: "Check whether the left half [low..mid] is strictly sorted (nums[low] <= nums[mid]). If it is and target falls within [nums[low], nums[mid]], search left; otherwise search right. If right half is sorted, apply symmetric logic.",
      bruteForce: {
        time: "O(N)",
        space: "O(1)",
        explanation: "Linear search ignoring the sorted properties."
      },
      optimal: {
        time: "O(log N)",
        space: "O(1)",
        explanation: "Binary search by identifying the sorted half at every step."
      },
      referenceCode: {
        javascript: `function searchRotated(nums, target) {
  let left = 0, right = nums.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) return mid;
    if (nums[left] <= nums[mid]) {
      if (nums[left] <= target && target < nums[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } else {
      if (nums[mid] < target && target <= nums[right]) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }
  return -1;
}`,
        python: `def searchRotated(nums, target):
    l, r = 0, len(nums) - 1
    while l <= r:
        mid = (l + r) // 2
        if nums[mid] == target: return mid
        if nums[l] <= nums[mid]:
            if nums[l] <= target < nums[mid]: r = mid - 1
            else: l = mid + 1
        else:
            if nums[mid] < target <= nums[r]: l = mid + 1
            else: r = mid - 1
    return -1`,
        cpp: `int searchRotated(vector<int>& nums, int target) {
    int l = 0, r = nums.size() - 1;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (nums[mid] == target) return mid;
        if (nums[l] <= nums[mid]) {
            if (nums[l] <= target && target < nums[mid]) r = mid - 1;
            else l = mid + 1;
        } else {
            if (nums[mid] < target && target <= nums[r]) l = mid + 1;
            else r = mid - 1;
        }
    }
    return -1;
}`,
        java: `public int searchRotated(int[] nums, int target) {
    int l = 0, r = nums.length - 1;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (nums[mid] == target) return mid;
        if (nums[l] <= nums[mid]) {
            if (nums[l] <= target && target < nums[mid]) r = mid - 1;
            else l = mid + 1;
        } else {
            if (nums[mid] < target && target <= nums[r]) l = mid + 1;
            else r = mid - 1;
        }
    }
    return -1;
}`
      }
    },
    testCases: [
      { inputDisplay: "nums = [4, 5, 6, 7, 0, 1, 2], target = 0", args: [[4, 5, 6, 7, 0, 1, 2], 0], expected: 4 },
      { inputDisplay: "nums = [4, 5, 6, 7, 0, 1, 2], target = 3", args: [[4, 5, 6, 7, 0, 1, 2], 3], expected: -1 },
      { inputDisplay: "nums = [1], target = 0", args: [[1], 0], expected: -1 }
    ]
  },
  {
    id: "dsa-15",
    title: "House Robber",
    tag: "Dynamic Programming",
    difficulty: "Medium",
    acceptance: "49%",
    companies: ["Amazon", "Goldman Sachs", "Infosys DSE"],
    functionName: "rob",
    description: "You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed, the only constraint stopping you from robbing each of them is that adjacent houses have security systems connected and it will automatically contact the police if two adjacent houses were broken into on the same night.\n\nGiven an integer array nums representing the amount of money of each house, return the maximum amount of money you can rob tonight without alerting the police.",
    examples: [
      {
        input: "nums = [1, 2, 3, 1]",
        output: "4",
        explanation: "Rob house 1 (money = 1) and then rob house 3 (money = 3). Total = 1 + 3 = 4."
      },
      {
        input: "nums = [2, 7, 9, 3, 1]",
        output: "12",
        explanation: "Rob house 1 (money = 2), house 3 (money = 9) and house 5 (money = 1). Total = 2 + 9 + 1 = 12."
      }
    ],
    constraints: [
      "1 <= nums.length <= 100",
      "0 <= nums[i] <= 400"
    ],
    hint: "At house i, you either rob house i + maximum from i-2, or skip house i and keep maximum from i-1.",
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
function rob(nums) {
  // Write your code here
  
}`,
      python: `def rob(nums: list[int]) -> int:
    # Write your solution here
    pass`,
      cpp: `#include <vector>
#include <algorithm>
using namespace std;

int rob(vector<int>& nums) {
    // Write your solution here
    return 0;
}`,
      java: `class Solution {
    public int rob(int[] nums) {
        // Write your solution here
        return 0;
    }
}`
    },
    editorial: {
      approach: "Constant Space Dynamic Programming",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      intuition: "dp[i] = max(dp[i-1], dp[i-2] + nums[i]). We only need two variables (prevRob, prevNotRob) to update the state as we step through the houses.",
      bruteForce: {
        time: "O(2^N)",
        space: "O(N)",
        explanation: "Recursive branching without caching choices."
      },
      optimal: {
        time: "O(N)",
        space: "O(1)",
        explanation: "Space-optimized DP storing only the previous two outcomes."
      },
      referenceCode: {
        javascript: `function rob(nums) {
  let prev1 = 0, prev2 = 0;
  for (let i = 0; i < nums.length; i++) {
    const temp = Math.max(prev1, prev2 + nums[i]);
    prev2 = prev1;
    prev1 = temp;
  }
  return prev1;
}`,
        python: `def rob(nums: list[int]) -> int:
    prev1 = prev2 = 0
    for num in nums:
        prev1, prev2 = max(prev1, prev2 + num), prev1
    return prev1`,
        cpp: `int rob(vector<int>& nums) {
    int prev1 = 0, prev2 = 0;
    for (int n : nums) {
        int temp = max(prev1, prev2 + n);
        prev2 = prev1;
        prev1 = temp;
    }
    return prev1;
}`,
        java: `public int rob(int[] nums) {
    int prev1 = 0, prev2 = 0;
    for (int n : nums) {
        int temp = Math.max(prev1, prev2 + n);
        prev2 = prev1;
        prev1 = temp;
    }
    return prev1;
}`
      }
    },
    testCases: [
      { inputDisplay: "nums = [1, 2, 3, 1]", args: [[1, 2, 3, 1]], expected: 4 },
      { inputDisplay: "nums = [2, 7, 9, 3, 1]", args: [[2, 7, 9, 3, 1]], expected: 12 },
      { inputDisplay: "nums = [2, 1, 1, 2]", args: [[2, 1, 1, 2]], expected: 4 }
    ]
  },
  {
    id: "dsa-16",
    title: "Reverse Linked List",
    tag: "Linked Lists",
    difficulty: "Easy",
    acceptance: "74%",
    companies: ["Amazon", "Microsoft", "TCS Digital", "Infosys"],
    type: "linked-list",
    functionName: "reverseList",
    description: "Given the head of a singly linked list, reverse the list, and return the reversed list.\n\nDefinition for singly-linked list:\nfunction ListNode(val, next) {\n    this.val = (val===undefined ? 0 : val)\n    this.next = (next===undefined ? null : next)\n}",
    examples: [
      {
        input: "head = [1, 2, 3, 4, 5]",
        output: "[5, 4, 3, 2, 1]"
      },
      {
        input: "head = [1, 2]",
        output: "[2, 1]"
      },
      {
        input: "head = []",
        output: "[]"
      }
    ],
    constraints: [
      "The number of nodes in the list is the range [0, 5000].",
      "-5000 <= Node.val <= 5000"
    ],
    hint: "Maintain three pointers: prev (null), curr (head), and nextTemp. At each step, reverse curr.next to prev, then advance.",
    starterCode: {
      javascript: `/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 * @param {ListNode} head
 * @return {ListNode}
 */
function reverseList(head) {
  // Write your code here
  
}`,
      python: `def reverseList(head):
    # Write your solution here
    pass`,
      cpp: `ListNode* reverseList(ListNode* head) {
    // Write your solution here
    return nullptr;
}`,
      java: `class Solution {
    public ListNode reverseList(ListNode head) {
        // Write your solution here
        return null;
    }
}`
    },
    editorial: {
      approach: "Iterative Pointer Reversal",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      intuition: "Iterate through the linked list. For every node, preserve its next pointer in a temporary variable, redirect its next pointer to prev, move prev to curr, and advance curr.",
      bruteForce: {
        time: "O(N)",
        space: "O(N)",
        explanation: "Store node values in an array, reverse the array, and reconstruct the linked list."
      },
      optimal: {
        time: "O(N)",
        space: "O(1)",
        explanation: "In-place pointer reversal in a single linear pass."
      },
      referenceCode: {
        javascript: `function reverseList(head) {
  let prev = null;
  let curr = head;
  while (curr) {
    const nextTemp = curr.next;
    curr.next = prev;
    prev = curr;
    curr = nextTemp;
  }
  return prev;
}`,
        python: `def reverseList(head):
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev`,
        cpp: `ListNode* reverseList(ListNode* head) {
    ListNode *prev = nullptr, *curr = head;
    while (curr) {
        ListNode* nextTemp = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nextTemp;
    }
    return prev;
}`,
        java: `public ListNode reverseList(ListNode head) {
    ListNode prev = null, curr = head;
    while (curr != null) {
        ListNode nextTemp = curr.next;
        curr.next = prev;
        prev = curr;
        curr = nextTemp;
    }
    return prev;
}`
      }
    },
    testCases: [
      { inputDisplay: "head = [1, 2, 3, 4, 5]", args: [[1, 2, 3, 4, 5]], expected: [5, 4, 3, 2, 1] },
      { inputDisplay: "head = [1, 2]", args: [[1, 2]], expected: [2, 1] },
      { inputDisplay: "head = []", args: [[]], expected: [] }
    ]
  },
  {
    id: "dsa-17",
    title: "Merge Two Sorted Lists",
    tag: "Linked Lists",
    difficulty: "Easy",
    acceptance: "63%",
    companies: ["Amazon", "Google", "Wipro", "Cognizant"],
    type: "linked-list",
    functionName: "mergeTwoLists",
    description: "You are given the heads of two sorted linked lists list1 and list2.\n\nMerge the two lists into one sorted list. The list should be made by splicing together the nodes of the first two lists. Return the head of the merged linked list.",
    examples: [
      {
        input: "list1 = [1, 2, 4], list2 = [1, 3, 4]",
        output: "[1, 1, 2, 3, 4, 4]"
      },
      {
        input: "list1 = [], list2 = []",
        output: "[]"
      },
      {
        input: "list1 = [], list2 = [0]",
        output: "[0]"
      }
    ],
    constraints: [
      "The number of nodes in both lists is in the range [0, 50].",
      "-100 <= Node.val <= 100",
      "Both list1 and list2 are sorted in non-decreasing order."
    ],
    hint: "Use a dummy head node. Compare the values at list1 and list2, appending the smaller node to your merged list.",
    starterCode: {
      javascript: `/**
 * @param {ListNode} list1
 * @param {ListNode} list2
 * @return {ListNode}
 */
function mergeTwoLists(list1, list2) {
  // Write your code here
  
}`,
      python: `def mergeTwoLists(list1, list2):
    # Write your solution here
    pass`,
      cpp: `ListNode* mergeTwoLists(ListNode* list1, ListNode* list2) {
    // Write your solution here
    return nullptr;
}`,
      java: `class Solution {
    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {
        // Write your solution here
        return null;
    }
}`
    },
    editorial: {
      approach: "Dummy Head Two-Pointer Splicing",
      timeComplexity: "O(N + M)",
      spaceComplexity: "O(1)",
      intuition: "Create a dummy node to anchor the head of the new list. While both lists have nodes, attach whichever current node has the smaller value and advance that list's pointer. Finally, attach whichever list is non-empty.",
      bruteForce: {
        time: "O((N+M) log(N+M))",
        space: "O(N+M)",
        explanation: "Dump all nodes into an array, sort the array, and rebuild a linked list."
      },
      optimal: {
        time: "O(N + M)",
        space: "O(1)",
        explanation: "In-place pointer re-wiring in linear time."
      },
      referenceCode: {
        javascript: `function mergeTwoLists(list1, list2) {
  const dummy = new ListNode(0);
  let tail = dummy;
  while (list1 && list2) {
    if (list1.val <= list2.val) {
      tail.next = list1;
      list1 = list1.next;
    } else {
      tail.next = list2;
      list2 = list2.next;
    }
    tail = tail.next;
  }
  tail.next = list1 || list2;
  return dummy.next;
}`,
        python: `def mergeTwoLists(list1, list2):
    dummy = ListNode(0)
    tail = dummy
    while list1 and list2:
        if list1.val <= list2.val:
            tail.next = list1
            list1 = list1.next
        else:
            tail.next = list2
            list2 = list2.next
        tail = tail.next
    tail.next = list1 or list2
    return dummy.next`,
        cpp: `ListNode* mergeTwoLists(ListNode* list1, ListNode* list2) {
    ListNode dummy(0);
    ListNode* tail = &dummy;
    while (list1 && list2) {
        if (list1->val <= list2->val) {
            tail->next = list1;
            list1 = list1->next;
        } else {
            tail->next = list2;
            list2 = list2->next;
        }
        tail = tail->next;
    }
    tail->next = list1 ? list1 : list2;
    return dummy.next;
}`,
        java: `public ListNode mergeTwoLists(ListNode list1, ListNode list2) {
    ListNode dummy = new ListNode(0);
    ListNode tail = dummy;
    while (list1 != null && list2 != null) {
        if (list1.val <= list2.val) {
            tail.next = list1;
            list1 = list1.next;
        } else {
            tail.next = list2;
            list2 = list2.next;
        }
        tail = tail.next;
    }
    tail.next = (list1 != null) ? list1 : list2;
    return dummy.next;
}`
      }
    },
    testCases: [
      { inputDisplay: "list1 = [1, 2, 4], list2 = [1, 3, 4]", args: [[1, 2, 4], [1, 3, 4]], expected: [1, 1, 2, 3, 4, 4] },
      { inputDisplay: "list1 = [], list2 = []", args: [[], []], expected: [] },
      { inputDisplay: "list1 = [], list2 = [0]", args: [[], [0]], expected: [0] }
    ]
  },
  {
    id: "dsa-18",
    title: "Merge Intervals",
    tag: "Intervals",
    difficulty: "Medium",
    acceptance: "47%",
    companies: ["Google", "Amazon", "TCS Prime", "Capgemini"],
    functionName: "merge",
    description: "Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.",
    examples: [
      {
        input: "intervals = [[1, 3], [2, 6], [8, 10], [15, 18]]",
        output: "[[1, 6], [8, 10], [15, 18]]",
        explanation: "Since intervals [1, 3] and [2, 6] overlap, merge them into [1, 6]."
      },
      {
        input: "intervals = [[1, 4], [4, 5]]",
        output: "[[1, 5]]",
        explanation: "Intervals [1, 4] and [4, 5] are considered overlapping."
      }
    ],
    constraints: [
      "1 <= intervals.length <= 10^4",
      "intervals[i].length == 2",
      "0 <= starti <= endi <= 10^4"
    ],
    hint: "Sort intervals by their start times first. Then iterate and compare current interval's start with previous interval's end.",
    starterCode: {
      javascript: `/**
 * @param {number[][]} intervals
 * @return {number[][]}
 */
function merge(intervals) {
  // Write your code here
  
}`,
      python: `def merge(intervals: list[list[int]]) -> list[list[int]]:
    # Write your solution here
    pass`,
      cpp: `#include <vector>
#include <algorithm>
using namespace std;

vector<vector<int>> merge(vector<vector<int>>& intervals) {
    // Write your solution here
    return {};
}`,
      java: `import java.util.Arrays;
import java.util.ArrayList;

class Solution {
    public int[][] merge(int[][] intervals) {
        // Write your solution here
        return new int[][]{};
    }
}`
    },
    editorial: {
      approach: "Sorting by Start Time + Linear Merge",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N) for output list",
      intuition: "Once sorted by start time, overlapping intervals are guaranteed to be adjacent. If current.start <= prev.end, merge by setting prev.end = max(prev.end, current.end). Otherwise, append current as a new interval.",
      bruteForce: {
        time: "O(N^2)",
        space: "O(N)",
        explanation: "Build a graph of overlapping intervals and find connected components."
      },
      optimal: {
        time: "O(N log N)",
        space: "O(N)",
        explanation: "Sort intervals by start time in O(N log N), followed by a single linear merge scan in O(N)."
      },
      referenceCode: {
        javascript: `function merge(intervals) {
  if (!intervals.length) return [];
  intervals.sort((a, b) => a[0] - b[0]);
  const merged = [intervals[0]];
  for (let i = 1; i < intervals.length; i++) {
    const prev = merged[merged.length - 1];
    const curr = intervals[i];
    if (curr[0] <= prev[1]) {
      prev[1] = Math.max(prev[1], curr[1]);
    } else {
      merged.push(curr);
    }
  }
  return merged;
}`,
        python: `def merge(intervals):
    intervals.sort(key=lambda x: x[0])
    merged = [intervals[0]]
    for curr in intervals[1:]:
        prev = merged[-1]
        if curr[0] <= prev[1]:
            prev[1] = max(prev[1], curr[1])
        else:
            merged.append(curr)
    return merged`,
        cpp: `vector<vector<int>> merge(vector<vector<int>>& intervals) {
    if (intervals.empty()) return {};
    sort(intervals.begin(), intervals.end());
    vector<vector<int>> merged = {intervals[0]};
    for (size_t i = 1; i < intervals.size(); ++i) {
        if (intervals[i][0] <= merged.back()[1]) {
            merged.back()[1] = max(merged.back()[1], intervals[i][1]);
        } else {
            merged.push_back(intervals[i]);
        }
    }
    return merged;
}`,
        java: `public int[][] merge(int[][] intervals) {
    if (intervals.length <= 1) return intervals;
    Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
    ArrayList<int[]> list = new ArrayList<>();
    int[] curr = intervals[0];
    list.add(curr);
    for (int[] next : intervals) {
        if (curr[1] >= next[0]) {
            curr[1] = Math.max(curr[1], next[1]);
        } else {
            curr = next;
            list.add(curr);
        }
    }
    return list.toArray(new int[list.size()][]);
}`
      }
    },
    testCases: [
      { inputDisplay: "intervals = [[1, 3], [2, 6], [8, 10], [15, 18]]", args: [[[1, 3], [2, 6], [8, 10], [15, 18]]], expected: [[1, 6], [8, 10], [15, 18]] },
      { inputDisplay: "intervals = [[1, 4], [4, 5]]", args: [[[1, 4], [4, 5]]], expected: [[1, 5]] },
      { inputDisplay: "intervals = [[1, 4], [2, 3]]", args: [[[1, 4], [2, 3]]], expected: [[1, 4]] }
    ]
  },
  {
    id: "dsa-19",
    title: "Maximum Depth of Binary Tree",
    tag: "Trees",
    difficulty: "Easy",
    acceptance: "75%",
    companies: ["Amazon", "Microsoft", "Infosys SP"],
    type: "tree",
    functionName: "maxDepth",
    description: "Given the root of a binary tree, return its maximum depth.\n\nA binary tree's maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.\n\nDefinition for a binary tree node:\nfunction TreeNode(val, left, right) {\n    this.val = (val===undefined ? 0 : val)\n    this.left = (left===undefined ? null : left)\n    this.right = (right===undefined ? null : right)\n}",
    examples: [
      {
        input: "root = [3, 9, 20, null, null, 15, 7]",
        output: "3",
        explanation: "Path: 3 -> 20 -> 15 (depth 3)."
      },
      {
        input: "root = [1, null, 2]",
        output: "2"
      }
    ],
    constraints: [
      "The number of nodes in the tree is in the range [0, 10^4].",
      "-100 <= Node.val <= 100"
    ],
    hint: "If root is null, depth is 0. Otherwise, depth is 1 + max(maxDepth(root.left), maxDepth(root.right)).",
    starterCode: {
      javascript: `/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 * @param {TreeNode} root
 * @return {number}
 */
function maxDepth(root) {
  // Write your code here
  
}`,
      python: `def maxDepth(root):
    # Write your solution here
    pass`,
      cpp: `int maxDepth(TreeNode* root) {
    // Write your solution here
    return 0;
}`,
      java: `class Solution {
    public int maxDepth(TreeNode root) {
        // Write your solution here
        return 0;
    }
}`
    },
    editorial: {
      approach: "Depth-First Search (DFS) Recursion",
      timeComplexity: "O(N)",
      spaceComplexity: "O(H) where H is tree height",
      intuition: "The maximum depth of a binary tree is 1 plus the maximum of the depths of its left and right subtrees. Base case: an empty tree (null root) has depth 0.",
      bruteForce: {
        time: "O(N)",
        space: "O(N)",
        explanation: "Level order traversal (BFS) using a queue counting depth level by level."
      },
      optimal: {
        time: "O(N)",
        space: "O(H)",
        explanation: "Clean one-line recursive post-order traversal visiting every node exactly once."
      },
      referenceCode: {
        javascript: `function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`,
        python: `def maxDepth(root):
    if not root: return 0
    return 1 + max(maxDepth(root.left), maxDepth(root.right))`,
        cpp: `int maxDepth(TreeNode* root) {
    if (!root) return 0;
    return 1 + max(maxDepth(root->left), maxDepth(root->right));
}`,
        java: `public int maxDepth(TreeNode root) {
    if (root == null) return 0;
    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`
      }
    },
    testCases: [
      { inputDisplay: "root = [3, 9, 20, null, null, 15, 7]", args: [[3, 9, 20, null, null, 15, 7]], expected: 3 },
      { inputDisplay: "root = [1, null, 2]", args: [[1, null, 2]], expected: 2 },
      { inputDisplay: "root = []", args: [[]], expected: 0 }
    ]
  }
];
