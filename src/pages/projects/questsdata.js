// src/data/questsData.js

export const questsData = {
  java: [
    {
      id: 1,
      title: "Reverse a String",
      description: "Write a method `reverseString(String s)` that returns the reversed string.",
      placeholder: "public String reverseString(String s) {\n    // Write your code here\n}",
      correctKeywords: [".charAt", "StringBuilder", ".append", "reverse()"]
    },
    {
      id: 2,
      title: "Palindrome Number",
      description: "Determine whether an integer is a palindrome. An integer is a palindrome when it reads the same backward as forward.",
      placeholder: "public boolean isPalindrome(int x) {\n    // Write your code here\n}",
      correctKeywords: ["while", "% 10", "/ 10", "== reversed"]
    },
    {
      id: 3,
      title: "Two Sum",
      description: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.",
      placeholder: "public int[] twoSum(int[] nums, int target) {\n    // Write your code here\n}",
      correctKeywords: ["HashMap", "containsKey", "new int[]", "for"]
    },
    {
      id: 4,
      title: "Valid Parentheses",
      description: "Given a string `s` containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
      placeholder: "public boolean isValid(String s) {\n    // Write your code here\n}",
      correctKeywords: ["Stack", "push", "pop", "isEmpty"]
    },
    {
      id: 5,
      title: "Find Duplicates",
      description: "Given an integer array `nums`, return true if any value appears at least twice in the array.",
      placeholder: "public boolean containsDuplicate(int[] nums) {\n    // Write your code here\n}",
      correctKeywords: ["HashSet", "add", "contains", "length"]
    },
    {
      id: 6,
      title: "FizzBuzz",
      description: "Return a string array where for multiples of 3 output 'Fizz', multiples of 5 output 'Buzz', and multiples of both output 'FizzBuzz'.",
      placeholder: "public List<String> fizzBuzz(int n) {\n    // Write your code here\n}",
      correctKeywords: ["% 3 == 0", "% 5 == 0", "FizzBuzz", ".add"]
    },
    {
      id: 7,
      title: "Merge Sorted Arrays",
      description: "Merge two sorted integer arrays `nums1` and `nums2` into one sorted array.",
      placeholder: "public void merge(int[] nums1, int m, int[] nums2, int n) {\n    // Write your code here\n}",
      correctKeywords: ["while", "System.arraycopy", "i--", "j--"]
    }
  ],
  mysql: [
    {
      id: 1,
      title: "Select All Fields",
      description: "Write a query to retrieve all columns from the `employees` table.",
      placeholder: "-- Write your SQL query here\n",
      correctKeywords: ["SELECT", "*", "FROM", "employees"]
    },
    {
      id: 2,
      title: "Filter by Conditions",
      description: "Find all records from `products` where the `price` is greater than 100 and `category` is 'Electronics'.",
      placeholder: "-- Write your SQL query here\n",
      correctKeywords: ["SELECT", "FROM", "WHERE", "price > 100", "AND"]
    },
    {
      id: 3,
      title: "Aggregate and Group",
      description: "Calculate the total number of orders placed by each `customer_id` from the `orders` table.",
      placeholder: "-- Write your SQL query here\n",
      correctKeywords: ["COUNT", "GROUP BY", "customer_id", "FROM"]
    },
    {
      id: 4,
      title: "Inner Join Tables",
      description: "Select `employee_name` and their matching `department_name` by joining the `employees` and `departments` tables via `department_id`.",
      placeholder: "-- Write your SQL query here\n",
      correctKeywords: ["INNER JOIN", "ON", "departments", "employees"]
    },
    {
      id: 5,
      title: "Order and Limit",
      description: "Get the top 5 highest-paid employees from the `salaries` table.",
      placeholder: "-- Write your SQL query here\n",
      correctKeywords: ["ORDER BY", "DESC", "LIMIT 5"]
    },
    {
      id: 6,
      title: "Subquery Implementation",
      description: "Find all employees whose salary is above the average salary of the entire company.",
      placeholder: "-- Write your SQL query here\n",
      correctKeywords: ["SELECT", "WHERE", "salary >", "(SELECT", "AVG"]
    },
    {
      id: 7,
      title: "Update Data",
      description: "Update the status to 'Active' for users who signed up before '2025-01-01'.",
      placeholder: "-- Write your SQL query here\n",
      correctKeywords: ["UPDATE", "SET", "status", "WHERE", "signup_date <"]
    }
  ],
  javascript: [
    {
      id: 1,
      title: "Array Filter",
      description: "Write a function `filterEvenNumbers(arr)` that returns only even numbers from an array.",
      placeholder: "function filterEvenNumbers(arr) {\n    // Write code here\n}",
      correctKeywords: [".filter", "% === 0", "return"]
    },
    { id: 2, title: "Sum of Object Properties", description: "Sum all numerical fields in a target item config context.", placeholder: "function sumProps(obj) {}", correctKeywords: ["Object.keys", "reduce", "for...in"] },
    { id: 3, title: "Debounce Function", description: "Create a standard high-order debounce function framework.", placeholder: "function debounce(func, delay) {}", correctKeywords: ["setTimeout", "clearTimeout", "apply", "return function"] },
    { id: 4, title: "Deep Clone An Object", description: "Deeply copy a nested primitive mapping structure.", placeholder: "function deepClone(obj) {}", correctKeywords: ["JSON.parse", "JSON.stringify", "structuredClone"] },
    { id: 5, title: "Fetch API integration", description: "Pull sample text data parsing response fields.", placeholder: "async function getData(url) {}", correctKeywords: ["fetch", "await", ".json()", "try", "catch"] },
    { id: 6, title: "Flatten Arrays Recursively", description: "Deeply flatten multi-dimensional array sets natively.", placeholder: "function flatten(arr) {}", correctKeywords: [".flat", "Infinity", "reduce", "concat"] },
    { id: 7, title: "Check Prime Number", description: "Evaluate boolean validity for input primes cleanly.", placeholder: "function isPrime(num) {}", correctKeywords: ["Math.sqrt", "for", "% === 0", "return true"] }
  ],
  cpp: [
    { id: 1, title: "Max Elements", description: "Find max items array pointer arrays directly.", placeholder: "int findMax(int arr[], int n) {}", correctKeywords: ["for", "max", "arr[i]"] },
    { id: 2, title: "Pointer Exchange Value", description: "Swap values swapping variable configurations addresses.", placeholder: "void swapValues(int* a, int* b) {}", correctKeywords: ["*", "int temp"] },
    { id: 3, title: "Class Definition Struct", description: "Implement getters setters for specific attributes safely.", placeholder: "class Student {\npublic:\n};", correctKeywords: ["private:", "public:", "string", "int"] },
    { id: 4, title: "Vector Append & Sum", description: "Leverage standard continuous templates to stack objects dynamically.", placeholder: "int sumVector(vector<int>& v) {}", correctKeywords: ["push_back", "vector<int>", "for", "auto"] },
    { id: 5, title: "File Operations", description: "Write structured tracking contents parsing logs.", placeholder: "void writeLog(string msg) {}", correctKeywords: ["ofstream", "open", "<<", "close"] },
    { id: 6, title: "Fibonacci Sequence Loop", description: "Return position metrics recursively tracking index positions.", placeholder: "int fib(int n) {}", correctKeywords: ["if (n <= 1)", "return fib", "+"] },
    { id: 7, title: "Binary Search Implementation", description: "Execute log binary subdivisions iteratively matching conditions.", placeholder: "int binarySearch(int arr[], int low, int high, int x) {}", correctKeywords: ["while", "mid =", "low +", "high = mid"] }
  ],
  python: [
    { id: 1, title: "List Comprehension Square", description: "Map input configurations returning squares list structures.", placeholder: "def square_numbers(nums):\n    pass", correctKeywords: ["return", "[x**2 for x in nums]"] },
    { id: 2, title: "Dictionary Merge Operation", description: "Combine disparate custom dictionary map items safely.", placeholder: "def merge_dicts(d1, d2):\n    pass", correctKeywords: ["**d1", "**d2", ".update()"] },
    { id: 3, title: "Read text properties line count", description: "Extract properties count loops safely standard libraries.", placeholder: "def count_lines(filepath):\n    pass", correctKeywords: ["with open", "as f:", "readlines()", "len("] },
    { id: 4, title: "Anagram verification strings", description: "Confirm balanced components configuration matches cleanly.", placeholder: "def is_anagram(s1, s2):\n    pass", correctKeywords: ["sorted(s1)", "=="] },
    { id: 5, title: "Lambda filtering tools", description: "Evaluate dynamic properties over explicit iterable pipelines.", placeholder: "def filter_odds(nums):\n    pass", correctKeywords: ["lambda", "filter", "% 2 != 0"] },
    { id: 6, title: "Generator Yield Operations", description: "Create lazy streaming blocks optimizing process loops execution pipelines.", placeholder: "def infinite_sequence():\n    pass", correctKeywords: ["while True:", "yield"] },
    { id: 7, title: "Exception Boundary Wrapper", description: "Handle index out of bound issues mapping responses gracefully.", placeholder: "def safe_get(lst, idx):\n    pass", correctKeywords: ["try:", "except IndexError:", "return None"] }
  ],
  c: [
    { id: 1, title: "String Length Mapping", description: "Traverse index pointers determining end arrays markers manually.", placeholder: "int strLen(char s[]) {}", correctKeywords: ["while(s[i] != '\\0')", "return"] },
    { id: 2, title: "Memory Allocation Dynamic", description: "Allocate raw heap components checking safe context paths.", placeholder: "int* allocArray(int size) {}", correctKeywords: ["malloc", "(int*)", "sizeof", "return"] },
    { id: 3, title: "Struct Definitions Entities", description: "Define tracking record profiles referencing pointers custom fields.", placeholder: "struct Book {\n    char title[50];\n    int id;\n};", correctKeywords: ["struct", "char", "int"] },
    { id: 4, title: "File Handling System Check", description: "Parse files reading structured values loop items natively.", placeholder: "void readData() {}", correctKeywords: ["FILE *fp", "fopen", "\"r\"", "fclose"] },
    { id: 5, title: "Bitwise Operators Masking", description: "Query custom registers testing explicit target bits conditions.", placeholder: "int checkBit(int num, int bitPos) {}", correctKeywords: ["<<", "&", "return"] },
    { id: 6, title: "Bubble Sorting Structures", description: "Order sequences manually parsing indexing spaces arrays iteratively.", placeholder: "void bubbleSort(int arr[], int n) {}", correctKeywords: ["for", "if(arr[j] > arr[j+1])", "int temp"] },
    { id: 7, title: "Factorial Track Pointers", description: "Evaluate factorial integers using recursion.", placeholder: "long long fact(int n) {}", correctKeywords: ["if(n == 0)", "return 1", "* fact(n - 1)"] }
  ]
};