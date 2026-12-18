// lib/exercises.ts
export interface Exercise {
  id: string;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  description: string;
  starterCode: string;
  // Hidden test cases appended to the user's code before execution
  hiddenTests: string; 
  tests: string[];
}


export const EXERCISES1: Exercise[] = [
  {
    id: "two-sum",
    title: "1. Two Sum",
    difficulty: "Easy",
    description: `Given an array of integers 'nums' and an integer 'target', return indices of the two numbers such that they add up to 'target'.
You may assume that each input would have **exactly one solution**, and you may not use the same element twice.

Example 1:
Input: nums = [2,7,11,15], target = 9
Output: [0,1]

Explanation:
The sum of nums[0] and nums[1] is 2 + 7 = 9, which equals the target. Therefore, the indices [0, 1] are returned.

Example 2:
Input: nums = [3,2,4], target = 6
Output: [1,2]

Explanation:
The sum of nums[1] and nums[2] is 2 + 4 = 6, which equals the target. Therefore, the indices [1, 2] are returned.

Example 3:...
`,
    starterCode: "def two_sum(nums, target):\n    # Write your code here\n    pass",
    hiddenTests: `
# Hidden Test Cases
assert two_sum([2, 7, 11, 15], 9) == [0, 1], "Test Case 1 Failed"
assert two_sum([3, 2, 4], 6) == [1, 2], "Test Case 2 Failed"
assert two_sum([3, 3], 6) == [0, 1], "Test Case 3 Failed"
print("✅ All hidden test cases passed!")
`,  tests:["assert two_sum([2, 7, 11, 15], 9) == [0, 1]","assert two_sum([3, 2, 4], 6) == [1, 2]","assert two_sum([3, 3], 6) == [0, 1]","..."]
  },
  
];

export const EXERCISES: Exercise[] = [
  {
    id: "two-sum",
    title: "1. Two Sum",
    difficulty: "Easy",
    description: `Given an array of integers 'nums' and an integer 'target', return indices of the two numbers such that they add up to 'target'.
You may assume that each input would have **exactly one solution**, and you may not use the same element twice.

Example 1:
Input: nums = [2,7,11,15], target = 9
Output: [0,1]

Explanation:
The sum of nums[0] and nums[1] is 2 + 7 = 9, which equals the target. Therefore, the indices [0, 1] are returned.

Example 2:
Input: nums = [3,2,4], target = 6
Output: [1,2]

Explanation:
The sum of nums[1] and nums[2] is 2 + 4 = 6, which equals the target. Therefore, the indices [1, 2] are returned.
`,
    starterCode: "def two_sum(nums, target):\n    # Write your code here\n    pass",
    hiddenTests: `
assert two_sum([2, 7, 11, 15], 9) == [0, 1], "Test Case 1 Failed"
assert two_sum([3, 2, 4], 6) == [1, 2], "Test Case 2 Failed"
assert two_sum([3, 3], 6) == [0, 1], "Test Case 3 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert two_sum([2, 7, 11, 15], 9) == [0, 1]", "assert two_sum([3, 2, 4], 6) == [1, 2]", "assert two_sum([3, 3], 6) == [0, 1]"]
  },
  {
    id: "reverse-string",
    title: "2. Reverse String",
    difficulty: "Easy",
    description: `Write a function that reverses a string. The input string is given as an array of characters 's'.
You must do this by modifying the input array **in-place** with O(1) extra memory.

Example 1:
Input: s = ["h","e","l","l","o"]
Output: ["o","l","l","e","h"]

Example 2:
Input: s = ["H","a","n","n","a","h"]
Output: ["h","a","n","n","a","H"]
`,
    starterCode: "def reverse_string(s):\n    # Write your code here\n    pass",
    hiddenTests: `
s1 = ["h","e","l","l","o"]
reverse_string(s1)
assert s1 == ["o","l","l","e","h"], "Test Case 1 Failed"

s2 = ["H","a","n","n","a","h"]
reverse_string(s2)
assert s2 == ["h","a","n","n","a","H"], "Test Case 2 Failed"

s3 = ["a"]
reverse_string(s3)
assert s3 == ["a"], "Test Case 3 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert (lambda s: (reverse_string(s), s)[1])(['h','e','l','l','o']) == ['o','l','l','e','h']"]
  },
  {
    id: "valid-palindrome",
    title: "3. Valid Palindrome",
    difficulty: "Easy",
    description: `A phrase is a **palindrome** if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.

Given a string 's', return 'true' if it is a palindrome, or 'false' otherwise.

Example 1:
Input: s = "A man, a plan, a canal: Panama"
Output: true

Example 2:
Input: s = "race a car"
Output: false

Example 3:
Input: s = " "
Output: true
`,
    starterCode: "def is_palindrome(s):\n    # Write your code here\n    pass",
    hiddenTests: `
assert is_palindrome("A man, a plan, a canal: Panama") == True, "Test Case 1 Failed"
assert is_palindrome("race a car") == False, "Test Case 2 Failed"
assert is_palindrome(" ") == True, "Test Case 3 Failed"
assert is_palindrome("Was it a car or a cat I saw?") == True, "Test Case 4 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert is_palindrome('A man, a plan, a canal: Panama') == True", "assert is_palindrome('race a car') == False"]
  },
  {
    id: "maximum-subarray",
    title: "4. Maximum Subarray",
    difficulty: "Medium",
    description: `Given an integer array 'nums', find the subarray with the largest sum, and return its sum.

A **subarray** is a contiguous non-empty sequence of elements within an array.

Example 1:
Input: nums = [-2,1,-3,4,-1,2,1,-5,4]
Output: 6
Explanation: The subarray [4,-1,2,1] has the largest sum 6.

Example 2:
Input: nums = [1]
Output: 1

Example 3:
Input: nums = [5,4,-1,7,8]
Output: 23
`,
    starterCode: "def max_subarray(nums):\n    # Write your code here\n    pass",
    hiddenTests: `
assert max_subarray([-2,1,-3,4,-1,2,1,-5,4]) == 6, "Test Case 1 Failed"
assert max_subarray([1]) == 1, "Test Case 2 Failed"
assert max_subarray([5,4,-1,7,8]) == 23, "Test Case 3 Failed"
assert max_subarray([-1]) == -1, "Test Case 4 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert max_subarray([-2,1,-3,4,-1,2,1,-5,4]) == 6", "assert max_subarray([5,4,-1,7,8]) == 23"]
  },
  {
    id: "merge-two-sorted-lists",
    title: "5. Merge Two Sorted Lists",
    difficulty: "Easy",
    description: `You are given the heads of two sorted linked lists 'list1' and 'list2'.
Merge the two lists into one **sorted** list by splicing together the nodes of the first two lists.
Return the head of the merged linked list.

Example 1:
Input: list1 = [1,2,4], list2 = [1,3,4]
Output: [1,1,2,3,4,4]

Example 2:
Input: list1 = [], list2 = []
Output: []

Example 3:
Input: list1 = [], list2 = [0]
Output: [0]
`,
    starterCode: "class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\ndef merge_two_lists(list1, list2):\n    # Write your code here\n    pass",
    hiddenTests: `
def to_list(head):
    result = []
    while head:
        result.append(head.val)
        head = head.next
    return result

def from_list(arr):
    dummy = ListNode()
    curr = dummy
    for val in arr:
        curr.next = ListNode(val)
        curr = curr.next
    return dummy.next

assert to_list(merge_two_lists(from_list([1,2,4]), from_list([1,3,4]))) == [1,1,2,3,4,4], "Test Case 1 Failed"
assert to_list(merge_two_lists(from_list([]), from_list([]))) == [], "Test Case 2 Failed"
assert to_list(merge_two_lists(from_list([]), from_list([0]))) == [0], "Test Case 3 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert to_list(merge_two_lists(from_list([1,2,4]), from_list([1,3,4]))) == [1,1,2,3,4,4]"]
  },
  {
    id: "contains-duplicate",
    title: "6. Contains Duplicate",
    difficulty: "Easy",
    description: `Given an integer array 'nums', return 'true' if any value appears **at least twice** in the array, and return 'false' if every element is distinct.

Example 1:
Input: nums = [1,2,3,1]
Output: true

Example 2:
Input: nums = [1,2,3,4]
Output: false

Example 3:
Input: nums = [1,1,1,3,3,4,3,2,4,2]
Output: true
`,
    starterCode: "def contains_duplicate(nums):\n    # Write your code here\n    pass",
    hiddenTests: `
assert contains_duplicate([1,2,3,1]) == True, "Test Case 1 Failed"
assert contains_duplicate([1,2,3,4]) == False, "Test Case 2 Failed"
assert contains_duplicate([1,1,1,3,3,4,3,2,4,2]) == True, "Test Case 3 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert contains_duplicate([1,2,3,1]) == True", "assert contains_duplicate([1,2,3,4]) == False"]
  },
  {
    id: "valid-anagram",
    title: "7. Valid Anagram",
    difficulty: "Easy",
    description: `Given two strings 's' and 't', return 'true' if 't' is an anagram of 's', and 'false' otherwise.
An **anagram** is a word formed by rearranging the letters of a different word, using all original letters exactly once.

Example 1:
Input: s = "anagram", t = "nagaram"
Output: true

Example 2:
Input: s = "rat", t = "car"
Output: false
`,
    starterCode: "def is_anagram(s, t):\n    # Write your code here\n    pass",
    hiddenTests: `
assert is_anagram("anagram", "nagaram") == True, "Test Case 1 Failed"
assert is_anagram("rat", "car") == False, "Test Case 2 Failed"
assert is_anagram("listen", "silent") == True, "Test Case 3 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert is_anagram('anagram', 'nagaram') == True", "assert is_anagram('rat', 'car') == False"]
  },
  {
    id: "binary-search",
    title: "8. Binary Search",
    difficulty: "Easy",
    description: `Given an array of integers 'nums' which is sorted in ascending order, and an integer 'target', write a function to search 'target' in 'nums'.
If 'target' exists, return its index. Otherwise, return -1.
You must write an algorithm with **O(log n)** runtime complexity.

Example 1:
Input: nums = [-1,0,3,5,9,12], target = 9
Output: 4

Example 2:
Input: nums = [-1,0,3,5,9,12], target = 2
Output: -1
`,
    starterCode: "def search(nums, target):\n    # Write your code here\n    pass",
    hiddenTests: `
assert search([-1,0,3,5,9,12], 9) == 4, "Test Case 1 Failed"
assert search([-1,0,3,5,9,12], 2) == -1, "Test Case 2 Failed"
assert search([5], 5) == 0, "Test Case 3 Failed"
assert search([1,2,3,4,5], 3) == 2, "Test Case 4 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert search([-1,0,3,5,9,12], 9) == 4", "assert search([-1,0,3,5,9,12], 2) == -1"]
  },
  {
    id: "climbing-stairs",
    title: "9. Climbing Stairs",
    difficulty: "Easy",
    description: `You are climbing a staircase. It takes 'n' steps to reach the top.
Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?

Example 1:
Input: n = 2
Output: 2
Explanation: There are two ways to climb to the top.
1. 1 step + 1 step
2. 2 steps

Example 2:
Input: n = 3
Output: 3
Explanation: There are three ways to climb to the top.
1. 1 step + 1 step + 1 step
2. 1 step + 2 steps
3. 2 steps + 1 step
`,
    starterCode: "def climb_stairs(n):\n    # Write your code here\n    pass",
    hiddenTests: `
assert climb_stairs(2) == 2, "Test Case 1 Failed"
assert climb_stairs(3) == 3, "Test Case 2 Failed"
assert climb_stairs(5) == 8, "Test Case 3 Failed"
assert climb_stairs(10) == 89, "Test Case 4 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert climb_stairs(2) == 2", "assert climb_stairs(3) == 3", "assert climb_stairs(5) == 8"]
  },
  {
    id: "best-time-to-buy-sell-stock",
    title: "10. Best Time to Buy and Sell Stock",
    difficulty: "Easy",
    description: `You are given an array 'prices' where 'prices[i]' is the price of a given stock on the i-th day.
You want to maximize your profit by choosing a single day to **buy** and a different day in the future to **sell**.
Return the maximum profit you can achieve. If you cannot achieve any profit, return 0.

Example 1:
Input: prices = [7,1,5,3,6,4]
Output: 5
Explanation: Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.

Example 2:
Input: prices = [7,6,4,3,1]
Output: 0
Explanation: No transactions are done, profit = 0.
`,
    starterCode: "def max_profit(prices):\n    # Write your code here\n    pass",
    hiddenTests: `
assert max_profit([7,1,5,3,6,4]) == 5, "Test Case 1 Failed"
assert max_profit([7,6,4,3,1]) == 0, "Test Case 2 Failed"
assert max_profit([2,4,1]) == 2, "Test Case 3 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert max_profit([7,1,5,3,6,4]) == 5", "assert max_profit([7,6,4,3,1]) == 0"]
  },
  {
    id: "single-number",
    title: "11. Single Number",
    difficulty: "Easy",
    description: `Given a non-empty array of integers 'nums', every element appears twice except for one. Find that single one.
You must implement a solution with **O(n)** runtime complexity and use only constant extra space.

Example 1:
Input: nums = [2,2,1]
Output: 1

Example 2:
Input: nums = [4,1,2,1,2]
Output: 4
`,
    starterCode: "def single_number(nums):\n    # Write your code here\n    pass",
    hiddenTests: `
assert single_number([2,2,1]) == 1, "Test Case 1 Failed"
assert single_number([4,1,2,1,2]) == 4, "Test Case 2 Failed"
assert single_number([1]) == 1, "Test Case 3 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert single_number([2,2,1]) == 1", "assert single_number([4,1,2,1,2]) == 4"]
  },
  {
    id: "linked-list-cycle",
    title: "12. Linked List Cycle",
    difficulty: "Easy",
    description: `Given 'head', the head of a linked list, determine if the linked list has a cycle in it.
There is a cycle if some node can be reached again by continuously following the 'next' pointer.
Return 'true' if there is a cycle, otherwise return 'false'.

Example 1:
Input: head = [3,2,0,-4], pos = 1
Output: true
Explanation: There is a cycle where the tail connects to the second node.

Example 2:
Input: head = [1], pos = -1
Output: false
`,
    starterCode: "class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\ndef has_cycle(head):\n    # Write your code here\n    pass",
    hiddenTests: `
# Create cycle: 3 -> 2 -> 0 -> -4 -> 2
n1 = ListNode(3)
n2 = ListNode(2)
n3 = ListNode(0)
n4 = ListNode(-4)
n1.next = n2
n2.next = n3
n3.next = n4
n4.next = n2
assert has_cycle(n1) == True, "Test Case 1 Failed"

# No cycle
m1 = ListNode(1)
assert has_cycle(m1) == False, "Test Case 2 Failed"

# Empty
assert has_cycle(None) == False, "Test Case 3 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert has_cycle(None) == False"]
  },
  {
    id: "invert-binary-tree",
    title: "13. Invert Binary Tree",
    difficulty: "Easy",
    description: `Given the 'root' of a binary tree, invert the tree, and return its root.

Example 1:
Input: root = [4,2,7,1,3,6,9]
Output: [4,7,2,9,6,3,1]

Example 2:
Input: root = [2,1,3]
Output: [2,3,1]
`,
    starterCode: "class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\ndef invert_tree(root):\n    # Write your code here\n    pass",
    hiddenTests: `
def tree_to_list(root):
    if not root:
        return []
    result = []
    queue = [root]
    while queue:
        node = queue.pop(0)
        if node:
            result.append(node.val)
            queue.append(node.left)
            queue.append(node.right)
        else:
            result.append(None)
    while result and result[-1] is None:
        result.pop()
    return result

def list_to_tree(arr):
    if not arr:
        return None
    root = TreeNode(arr[0])
    queue = [root]
    i = 1
    while queue and i < len(arr):
        node = queue.pop(0)
        if arr[i] is not None:
            node.left = TreeNode(arr[i])
            queue.append(node.left)
        i += 1
        if i < len(arr) and arr[i] is not None:
            node.right = TreeNode(arr[i])
            queue.append(node.right)
        i += 1
    return root

result = invert_tree(list_to_tree([4,2,7,1,3,6,9]))
assert tree_to_list(result) == [4,7,2,9,6,3,1], "Test Case 1 Failed"

result2 = invert_tree(list_to_tree([2,1,3]))
assert tree_to_list(result2) == [2,3,1], "Test Case 2 Failed"

result3 = invert_tree(None)
assert result3 is None, "Test Case 3 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert tree_to_list(invert_tree(list_to_tree([4,2,7,1,3,6,9]))) == [4,7,2,9,6,3,1]"]
  },
  {
    id: "valid-parentheses",
    title: "14. Valid Parentheses",
    difficulty: "Easy",
    description: `Given a string 's' containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.
An input string is valid if:
- Open brackets must be closed by the same type of brackets.
- Open brackets must be closed in the correct order.

Example 1:
Input: s = "()"
Output: true

Example 2:
Input: s = "()[]{}"
Output: true

Example 3:
Input: s = "(]"
Output: false
`,
    starterCode: "def is_valid(s):\n    # Write your code here\n    pass",
    hiddenTests: `
assert is_valid("()") == True, "Test Case 1 Failed"
assert is_valid("()[]{}") == True, "Test Case 2 Failed"
assert is_valid("(]") == False, "Test Case 3 Failed"
assert is_valid("([)]") == False, "Test Case 4 Failed"
assert is_valid("{[]}") == True, "Test Case 5 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert is_valid('()') == True", "assert is_valid('(]') == False", "assert is_valid('{[]}') == True"]
  },
  {
    id: "fizz-buzz",
    title: "15. Fizz Buzz",
    difficulty: "Easy",
    description: `Given an integer 'n', return a string array 'answer' (1-indexed) where:
- 'answer[i] == "FizzBuzz"' if i is divisible by 3 and 5.
- 'answer[i] == "Fizz"' if i is divisible by 3.
- 'answer[i] == "Buzz"' if i is divisible by 5.
- 'answer[i] == i' (as a string) if none of the above.

Example 1:
Input: n = 3
Output: ["1","2","Fizz"]

Example 2:
Input: n = 5
Output: ["1","2","Fizz","4","Buzz"]

Example 3:
Input: n = 15
Output: ["1","2","Fizz","4","Buzz","Fizz","7","8","Fizz","Buzz","11","Fizz","13","14","FizzBuzz"]
`,
    starterCode: "def fizz_buzz(n):\n    # Write your code here\n    pass",
    hiddenTests: `
assert fizz_buzz(3) == ["1","2","Fizz"], "Test Case 1 Failed"
assert fizz_buzz(5) == ["1","2","Fizz","4","Buzz"], "Test Case 2 Failed"
assert fizz_buzz(15)[-1] == "FizzBuzz", "Test Case 3 Failed"
assert len(fizz_buzz(15)) == 15, "Test Case 4 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert fizz_buzz(3) == ['1','2','Fizz']", "assert fizz_buzz(5) == ['1','2','Fizz','4','Buzz']"]
  },
  {
    id: "move-zeroes",
    title: "16. Move Zeroes",
    difficulty: "Easy",
    description: `Given an integer array 'nums', move all 0's to the end while maintaining the relative order of the non-zero elements.
You must do this **in-place** without making a copy of the array.

Example 1:
Input: nums = [0,1,0,3,12]
Output: [1,3,12,0,0]

Example 2:
Input: nums = [0]
Output: [0]
`,
    starterCode: "def move_zeroes(nums):\n    # Write your code here\n    pass",
    hiddenTests: `
nums1 = [0,1,0,3,12]
move_zeroes(nums1)
assert nums1 == [1,3,12,0,0], "Test Case 1 Failed"

nums2 = [0]
move_zeroes(nums2)
assert nums2 == [0], "Test Case 2 Failed"

nums3 = [1,2,3]
move_zeroes(nums3)
assert nums3 == [1,2,3], "Test Case 3 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert (lambda n: (move_zeroes(n), n)[1])([0,1,0,3,12]) == [1,3,12,0,0]"]
  },
  {
    id: "missing-number",
    title: "17. Missing Number",
    difficulty: "Easy",
    description: `Given an array 'nums' containing 'n' distinct numbers in the range [0, n], return the only number in the range that is missing.

Example 1:
Input: nums = [3,0,1]
Output: 2

Example 2:
Input: nums = [0,1]
Output: 2

Example 3:
Input: nums = [9,6,4,2,3,5,7,0,1]
Output: 8
`,
    starterCode: "def missing_number(nums):\n    # Write your code here\n    pass",
    hiddenTests: `
assert missing_number([3,0,1]) == 2, "Test Case 1 Failed"
assert missing_number([0,1]) == 2, "Test Case 2 Failed"
assert missing_number([9,6,4,2,3,5,7,0,1]) == 8, "Test Case 3 Failed"
assert missing_number([0]) == 1, "Test Case 4 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert missing_number([3,0,1]) == 2", "assert missing_number([0,1]) == 2"]
  },
  {
    id: "longest-substring-without-repeating",
    title: "18. Longest Substring Without Repeating Characters",
    difficulty: "Medium",
    description: `Given a string 's', find the length of the **longest substring** without repeating characters.

Example 1:
Input: s = "abcabcbb"
Output: 3
Explanation: The answer is "abc", with the length of 3.

Example 2:
Input: s = "bbbbb"
Output: 1

Example 3:
Input: s = "pwwkew"
Output: 3
`,
    starterCode: "def length_of_longest_substring(s):\n    # Write your code here\n    pass",
    hiddenTests: `
assert length_of_longest_substring("abcabcbb") == 3, "Test Case 1 Failed"
assert length_of_longest_substring("bbbbb") == 1, "Test Case 2 Failed"
assert length_of_longest_substring("pwwkew") == 3, "Test Case 3 Failed"
assert length_of_longest_substring("") == 0, "Test Case 4 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert length_of_longest_substring('abcabcbb') == 3", "assert length_of_longest_substring('bbbbb') == 1"]
  },
  {
    id: "product-of-array-except-self",
    title: "19. Product of Array Except Self",
    difficulty: "Medium",
    description: `Given an integer array 'nums', return an array 'answer' such that 'answer[i]' is equal to the product of all the elements of 'nums' except 'nums[i]'.
You must write an algorithm that runs in **O(n)** time and without using the division operation.

Example 1:
Input: nums = [1,2,3,4]
Output: [24,12,8,6]

Example 2:
Input: nums = [-1,1,0,-3,3]
Output: [0,0,9,0,0]
`,
    starterCode: "def product_except_self(nums):\n    # Write your code here\n    pass",
    hiddenTests: `
assert product_except_self([1,2,3,4]) == [24,12,8,6], "Test Case 1 Failed"
assert product_except_self([-1,1,0,-3,3]) == [0,0,9,0,0], "Test Case 2 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert product_except_self([1,2,3,4]) == [24,12,8,6]"]
  },
  {
    id: "set-matrix-zeroes",
    title: "20. Set Matrix Zeroes",
    difficulty: "Medium",
    description: `Given an 'm x n' integer matrix, if an element is 0, set its entire row and column to 0's.
You must do it **in place**.

Example 1:
Input: matrix = [[1,1,1],[1,0,1],[1,1,1]]
Output: [[1,0,1],[0,0,0],[1,0,1]]

Example 2:
Input: matrix = [[0,1,2,0],[3,4,5,2],[1,3,1,5]]
Output: [[0,0,0,0],[0,4,5,0],[0,3,1,0]]
`,
    starterCode: "def set_zeroes(matrix):\n    # Write your code here\n    pass",
    hiddenTests: `
m1 = [[1,1,1],[1,0,1],[1,1,1]]
set_zeroes(m1)
assert m1 == [[1,0,1],[0,0,0],[1,0,1]], "Test Case 1 Failed"

m2 = [[0,1,2,0],[3,4,5,2],[1,3,1,5]]
set_zeroes(m2)
assert m2 == [[0,0,0,0],[0,4,5,0],[0,3,1,0]], "Test Case 2 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert (lambda m: (set_zeroes(m), m)[1])([[1,1,1],[1,0,1],[1,1,1]]) == [[1,0,1],[0,0,0],[1,0,1]]"]
  },
  {
    id: "group-anagrams",
    title: "21. Group Anagrams",
    difficulty: "Medium",
    description: `Given an array of strings 'strs', group the **anagrams** together. You can return the answer in any order.

Example 1:
Input: strs = ["eat","tea","tan","ate","nat","bat"]
Output: [["bat"],["nat","tan"],["ate","eat","tea"]]

Example 2:
Input: strs = [""]
Output: [[""]]

Example 3:
Input: strs = ["a"]
Output: [["a"]]
`,
    starterCode: "def group_anagrams(strs):\n    # Write your code here\n    pass",
    hiddenTests: `
result1 = group_anagrams(["eat","tea","tan","ate","nat","bat"])
assert len(result1) == 3, "Test Case 1 Failed"
assert all(sorted(g) in [["bat"], ["nat","tan"], ["ate","eat","tea"]] for g in result1), "Test Case 1 Failed"

result2 = group_anagrams([""])
assert result2 == [[""]], "Test Case 2 Failed"

result3 = group_anagrams(["a"])
assert result3 == [["a"]], "Test Case 3 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert len(group_anagrams(['eat','tea','tan','ate','nat','bat'])) == 3"]
  },
  {
    id: "longest-palindromic-substring",
    title: "22. Longest Palindromic Substring",
    difficulty: "Medium",
    description: `Given a string 's', return the longest palindromic substring in 's'.

Example 1:
Input: s = "babad"
Output: "bab"
Explanation: "aba" is also a valid answer.

Example 2:
Input: s = "cbbd"
Output: "bb"
`,
    starterCode: "def longest_palindrome(s):\n    # Write your code here\n    pass",
    hiddenTests: `
result1 = longest_palindrome("babad")
assert result1 in ["bab", "aba"], "Test Case 1 Failed"

assert longest_palindrome("cbbd") == "bb", "Test Case 2 Failed"
assert longest_palindrome("a") == "a", "Test Case 3 Failed"
assert longest_palindrome("ac") in ["a", "c"], "Test Case 4 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert longest_palindrome('babad') in ['bab', 'aba']", "assert longest_palindrome('cbbd') == 'bb'"]
  },
  {
    id: "number-of-islands",
    title: "23. Number of Islands",
    difficulty: "Medium",
    description: `Given an 'm x n' 2D binary grid 'grid' which represents a map of '1's (land) and '0's (water), return the number of islands.
An **island** is surrounded by water and is formed by connecting adjacent lands horizontally or vertically.

Example 1:
Input: grid = [
  ["1","1","1","1","0"],
  ["1","1","0","1","0"],
  ["1","1","0","0","0"],
  ["0","0","0","0","0"]
]
Output: 1

Example 2:
Input: grid = [
  ["1","1","0","0","0"],
  ["1","1","0","0","0"],
  ["0","0","1","0","0"],
  ["0","0","0","1","1"]
]
Output: 3
`,
    starterCode: "def num_islands(grid):\n    # Write your code here\n    pass",
    hiddenTests: `
grid1 = [
  ["1","1","1","1","0"],
  ["1","1","0","1","0"],
  ["1","1","0","0","0"],
  ["0","0","0","0","0"]
]
assert num_islands(grid1) == 1, "Test Case 1 Failed"

grid2 = [
  ["1","1","0","0","0"],
  ["1","1","0","0","0"],
  ["0","0","1","0","0"],
  ["0","0","0","1","1"]
]
assert num_islands(grid2) == 3, "Test Case 2 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert num_islands([['1','1','1','1','0'],['1','1','0','1','0'],['1','1','0','0','0'],['0','0','0','0','0']]) == 1"]
  },
  {
    id: "course-schedule",
    title: "24. Course Schedule",
    difficulty: "Medium",
    description: `There are a total of 'numCourses' courses you have to take, labeled from '0' to 'numCourses - 1'.
You are given an array 'prerequisites' where 'prerequisites[i] = [ai, bi]' indicates that you must take course 'bi' first if you want to take course 'ai'.
Return 'true' if you can finish all courses, otherwise return 'false'.

Example 1:
Input: numCourses = 2, prerequisites = [[1,0]]
Output: true

Example 2:
Input: numCourses = 2, prerequisites = [[1,0],[0,1]]
Output: false
`,
    starterCode: "def can_finish(num_courses, prerequisites):\n    # Write your code here\n    pass",
    hiddenTests: `
assert can_finish(2, [[1,0]]) == True, "Test Case 1 Failed"
assert can_finish(2, [[1,0],[0,1]]) == False, "Test Case 2 Failed"
assert can_finish(4, [[1,0],[2,0],[3,1],[3,2]]) == True, "Test Case 3 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert can_finish(2, [[1,0]]) == True", "assert can_finish(2, [[1,0],[0,1]]) == False"]
  },
  {
    id: "word-break",
    title: "25. Word Break",
    difficulty: "Medium",
    description: `Given a string 's' and a dictionary of strings 'wordDict', return 'true' if 's' can be segmented into a space-separated sequence of one or more dictionary words.

Example 1:
Input: s = "leetcode", wordDict = ["leet","code"]
Output: true

Example 2:
Input: s = "applepenapple", wordDict = ["apple","pen"]
Output: true

Example 3:
Input: s = "catsandog", wordDict = ["cats","dog","sand","and","cat"]
Output: false
`,
    starterCode: "def word_break(s, word_dict):\n    # Write your code here\n    pass",
    hiddenTests: `
assert word_break("leetcode", ["leet","code"]) == True, "Test Case 1 Failed"
assert word_break("applepenapple", ["apple","pen"]) == True, "Test Case 2 Failed"
assert word_break("catsandog", ["cats","dog","sand","and","cat"]) == False, "Test Case 3 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert word_break('leetcode', ['leet','code']) == True", "assert word_break('catsandog', ['cats','dog','sand','and','cat']) == False"]
  },
  {
    id: "coin-change",
    title: "26. Coin Change",
    difficulty: "Medium",
    description: `You are given an integer array 'coins' representing coins of different denominations and an integer 'amount'.
Return the fewest number of coins needed to make up that amount. If that amount cannot be made up, return -1.
You may assume an infinite number of each kind of coin.

Example 1:
Input: coins = [1,2,5], amount = 11
Output: 3
Explanation: 11 = 5 + 5 + 1

Example 2:
Input: coins = [2], amount = 3
Output: -1

Example 3:
Input: coins = [1], amount = 0
Output: 0
`,
    starterCode: "def coin_change(coins, amount):\n    # Write your code here\n    pass",
    hiddenTests: `
assert coin_change([1,2,5], 11) == 3, "Test Case 1 Failed"
assert coin_change([2], 3) == -1, "Test Case 2 Failed"
assert coin_change([1], 0) == 0, "Test Case 3 Failed"
assert coin_change([1], 2) == 2, "Test Case 4 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert coin_change([1,2,5], 11) == 3", "assert coin_change([2], 3) == -1"]
  },
  {
    id: "merge-intervals",
    title: "27. Merge Intervals",
    difficulty: "Medium",
    description: `Given an array of 'intervals' where 'intervals[i] = [starti, endi]', merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals.

Example 1:
Input: intervals = [[1,3],[2,6],[8,10],[15,18]]
Output: [[1,6],[8,10],[15,18]]

Example 2:
Input: intervals = [[1,4],[4,5]]
Output: [[1,5]]
`,
    starterCode: "def merge_intervals(intervals):\n    # Write your code here\n    pass",
    hiddenTests: `
assert merge_intervals([[1,3],[2,6],[8,10],[15,18]]) == [[1,6],[8,10],[15,18]], "Test Case 1 Failed"
assert merge_intervals([[1,4],[4,5]]) == [[1,5]], "Test Case 2 Failed"
assert merge_intervals([[1,4],[0,4]]) == [[0,4]], "Test Case 3 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert merge_intervals([[1,3],[2,6],[8,10],[15,18]]) == [[1,6],[8,10],[15,18]]"]
  },
  {
    id: "search-in-rotated-sorted-array",
    title: "28. Search in Rotated Sorted Array",
    difficulty: "Medium",
    description: `There is an integer array 'nums' sorted in ascending order (with distinct values).
Prior to being passed to your function, 'nums' is possibly rotated at an unknown pivot index.
Given the array 'nums' after the possible rotation and an integer 'target', return the index of 'target' if it is in 'nums', or -1 if it is not.
You must write an algorithm with **O(log n)** runtime complexity.

Example 1:
Input: nums = [4,5,6,7,0,1,2], target = 0
Output: 4

Example 2:
Input: nums = [4,5,6,7,0,1,2], target = 3
Output: -1
`,
    starterCode: "def search_rotated(nums, target):\n    # Write your code here\n    pass",
    hiddenTests: `
assert search_rotated([4,5,6,7,0,1,2], 0) == 4, "Test Case 1 Failed"
assert search_rotated([4,5,6,7,0,1,2], 3) == -1, "Test Case 2 Failed"
assert search_rotated([1], 0) == -1, "Test Case 3 Failed"
assert search_rotated([1], 1) == 0, "Test Case 4 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert search_rotated([4,5,6,7,0,1,2], 0) == 4", "assert search_rotated([4,5,6,7,0,1,2], 3) == -1"]
  },
  {
    id: "median-of-two-sorted-arrays",
    title: "29. Median of Two Sorted Arrays",
    difficulty: "Hard",
    description: `Given two sorted arrays 'nums1' and 'nums2' of size 'm' and 'n' respectively, return the **median** of the two sorted arrays.
The overall run time complexity should be **O(log (m+n))**.

Example 1:
Input: nums1 = [1,3], nums2 = [2]
Output: 2.00000
Explanation: merged array = [1,2,3] and median is 2.

Example 2:
Input: nums1 = [1,2], nums2 = [3,4]
Output: 2.50000
Explanation: merged array = [1,2,3,4] and median is (2 + 3) / 2 = 2.5.
`,
    starterCode: "def find_median_sorted_arrays(nums1, nums2):\n    # Write your code here\n    pass",
    hiddenTests: `
assert find_median_sorted_arrays([1,3], [2]) == 2.0, "Test Case 1 Failed"
assert find_median_sorted_arrays([1,2], [3,4]) == 2.5, "Test Case 2 Failed"
assert find_median_sorted_arrays([0,0], [0,0]) == 0.0, "Test Case 3 Failed"
assert find_median_sorted_arrays([], [1]) == 1.0, "Test Case 4 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert find_median_sorted_arrays([1,3], [2]) == 2.0", "assert find_median_sorted_arrays([1,2], [3,4]) == 2.5"]
  },
  {
    id: "regular-expression-matching",
    title: "30. Regular Expression Matching",
    difficulty: "Hard",
    description: `Given an input string 's' and a pattern 'p', implement regular expression matching with support for '.' and '*'.
- '.' Matches any single character.
- '*' Matches zero or more of the preceding element.
The matching should cover the **entire** input string (not partial).

Example 1:
Input: s = "aa", p = "a"
Output: false

Example 2:
Input: s = "aa", p = "a*"
Output: true

Example 3:
Input: s = "ab", p = ".*"
Output: true
`,
    starterCode: "def is_match(s, p):\n    # Write your code here\n    pass",
    hiddenTests: `
assert is_match("aa", "a") == False, "Test Case 1 Failed"
assert is_match("aa", "a*") == True, "Test Case 2 Failed"
assert is_match("ab", ".*") == True, "Test Case 3 Failed"
assert is_match("aab", "c*a*b") == True, "Test Case 4 Failed"
assert is_match("mississippi", "mis*is*p*.") == False, "Test Case 5 Failed"
print("✅ All hidden test cases passed!")
`,
    tests: ["assert is_match('aa', 'a') == False", "assert is_match('aa', 'a*') == True", "assert is_match('ab', '.*') == True"]
  }
];

export function getExercise(id: string): Exercise | undefined {
  return EXERCISES.find(ex => ex.id === id);
}

export function getAllExercises(): Omit<Exercise, "starterCode" | "hiddenTests">[] {
  return EXERCISES.map(({ id, title, difficulty }) => ({ id, title, difficulty }));
}