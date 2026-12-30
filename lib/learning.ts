type Lesson = {
  title: string; 
  subtitle: string; 
  minutes: number; 
  description: string;
  code: string; 
  output: string; 
  concept: string; 
  question: string;
  options: string[]; 
  correct: number; 
  explanation: string;
};
//Beginner
/* export const lessons: Lesson[] = [
  { title: "Getting started", subtitle: "Your first Python program", minutes: 8, description: "Python is a popular programming language used in AI, automation, web development, and data science.", code: 'print("Hello, World!")', output: "Hello, World!", concept: "print() displays text or values on the screen.", question: "What does print('Hello') do?", options: ["Stores a variable", "Displays Hello", "Creates a function", "Starts a loop"], correct: 1, explanation: "print() displays the supplied text." },
  { title: "Variables & types", subtitle: "Store and work with data", minutes: 12, description: "Variables give names to values. Python supports strings, integers, floats, and booleans.", code: 'name = "Alex"\\nage = 20\\nheight = 1.75\\nis_student = True\\n\\nprint(name)\\nprint(age)', output: "Alex\\n20", concept: "Use = to assign a value. Python determines the type automatically.", question: "What is the type of 3.14?", options: ["int", "str", "float", "bool"], correct: 2, explanation: "3.14 is a float, representing a number with a decimal point." },
  { title: "Operators", subtitle: "Make Python calculate", minutes: 10, description: "Operators perform calculations, compare values, and combine conditions.", code: "a = 10\\nb = 3\\n\\nprint(a + b)\\nprint(a // b)\\nprint(a % b)", output: "13\\n3\\n1", concept: "// performs floor division. % returns the remainder.", question: "What is 10 % 3?", options: ["3", "1", "3.33", "0"], correct: 1, explanation: "10 divided by 3 leaves a remainder of 1." },
  { title: "Conditions", subtitle: "Make decisions with if", minutes: 15, description: "Conditional statements choose what to do based on whether a condition is true.", code: 'score = 85\\n\\nif score >= 80:\\n    print("Great job!")\\nelse:\\n    print("Keep practicing!")', output: "Great job!", concept: "Indentation defines blocks of code in Python.", question: "Which keyword checks a condition?", options: ["repeat", "define", "if", "loop"], correct: 2, explanation: "if runs a block when its condition evaluates to True." },
  { title: "Loops", subtitle: "Repeat tasks automatically", minutes: 15, description: "Use for loops to iterate over a sequence and while loops to repeat based on a condition.", code: "for i in range(1, 4):\\n    print(i)", output: "1\\n2\\n3", concept: "range(1, 4) generates 1, 2, and 3; the endpoint is excluded.", question: "How many values are in range(1, 5)?", options: ["4", "5", "3", "1"], correct: 0, explanation: "It generates 1, 2, 3, and 4: four values." },
  { title: "Functions", subtitle: "Write reusable code", minutes: 18, description: "Functions group instructions into reusable units and can return results.", code: 'def greet(name):\\n    return f"Hello, {name}!"\\n\\nprint(greet("Alex"))', output: "Hello, Alex!", concept: "def defines a function; return sends a value back to the caller.", question: "Which keyword defines a function?", options: ["func", "function", "def", "return"], correct: 2, explanation: "In Python, def introduces a function definition." },
  { title: "Lists & dictionaries", subtitle: "Organize your data", minutes: 20, description: "Lists store ordered collections. Dictionaries store key-value pairs.", code: 'fruits = ["apple", "mango", "banana"]\\nstudent = {"name": "Alex", "score": 95}\\n\\nprint(fruits[1])\\nprint(student["score"])', output: "mango\\n95", concept: "List indexes start at zero; dictionary values are accessed by key.", question: "What is items[0] in ['red', 'blue']?", options: ["blue", "red", "0", "Error"], correct: 1, explanation: "The first item is at index zero, so the answer is red." },
  { title: "Mini project", subtitle: "Build a number guessing game", minutes: 30, description: `You are given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

You may assume that each input would have exactly one solution, and you may not use the same element twice.
You can return the answer in any order. 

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

Example 3:
Input: nums = [3,3], target = 6
Output: [0,1]
Explanation:
The sum of nums[0] and nums[1] is 3 + 3 = 6, which equals the target. Therefore, the indices [0, 1] are returned.

Constraints:
2 <= nums.length <= 104
-109 <= nums[i] <= 109
-109 <= target <= 109
Only one valid answer exists.`, 
code: 'import random\\nsecret = random.randint(1, 10)\\nguess = int(input("Guess (1-10): "))\\n\\nif guess == secret:\\n    print("You win!")\\nelse:\\n    print(f"Try again! The number was {secret}.")', output: "Example only: output depends on the random number and your input.", concept: "randint(1, 10) returns an integer from 1 through 10, inclusive.", question: "Which module generates a random number?", options: ["math", "random", "input", "game"], correct: 1, explanation: "random.randint(1, 10) generates the secret number." },
  { title: "Welcome to Python", subtitle: "Introduction", minutes: 30, 
    description: `
      Python is one of the world's most popular programming languages — loved for its readable syntax, versatility, and massive ecosystem. By the end of this course, you'll be writing your own programs with confidence.
      Why Python?      
        Readable syntax — code looks almost like plain English.
        Versatile — used for web apps, data science, AI, automation, games, and more.
        Huge community — millions of libraries and tutorials online.
        Cross-platform — runs on Windows, macOS, and Linux.

      Setting Up
      Download Python from python.org. During installation, check the box "Add Python to PATH". Then open a terminal and verify:
      python --version
      You can write code in any text editor, but we recommend VS Code with the Python extension, or Thonny for beginners.
      💡 Tip You can also try Python right in your browser at repl.it or Google Colab — no install needed.
      
      Your First Program
      Every programmer's rite of passage:
      print("Hello, world!")
      Save this as hello.py and run it with python hello.py. You should see Hello, world! appear in your terminal.
    `, 
    code: 'import random\\nsecret = random.randint(1, 10)\\nguess = int(input("Guess (1-10): "))\\n\\nif guess == secret:\\n    print("You win!")\\nelse:\\n    print(f"Try again! The number was {secret}.")', output: "Example only: output depends on the random number and your input.", concept: "randint(1, 10) returns an integer from 1 through 10, inclusive.", question: "Which module generates a random number?", options: ["math", "random", "input", "game"], correct: 1, explanation: "random.randint(1, 10) generates the secret number." }
]; */

//Beginner
export const beginner: Lesson[] = [
  { 
    title: "Getting started", 
    subtitle: "Your first Python program", 
    minutes: 8, 
    description: "Python is a popular programming language used in AI, automation, web development, and data science.", 
    code: 'print("Hello, World!")', 
    output: "Hello, World!", 
    concept: "print() displays text or values on the screen.", 
    question: "What does print('Hello') do?", 
    options: ["Stores a variable", "Displays Hello", "Creates a function", "Starts a loop"], 
    correct: 1, 
    explanation: "print() displays the supplied text." 
  },
];

const course = [
  { slug: "beginner", 
    title: "Python Beginner", 
    description: "An introductory Python course." ,
    lessonTitlesBeginner: [ "Welcome to Python", "Variables & Data Types", "Operators & Expressions", "Control Flow (if/else)", 
"Loops (for & while)", "Functions", "Lists & Tuples", "Dictionaries & Sets", "Strings & Methods", 
"File I/O", "Error Handling", "Classes & OOP", "Modules & Next Steps"]
  },
  { slug: "intermediate", 
    title: "Python Intermediate", 
    description:  "Bridge the gap between basics and mastery with decorators, generators, type hinting, OOP patterns, and real-world data handling." ,
    lesson: ["Advanced Functions (*args & **kwargs)", "Comprehensions", 
"Generators & Iterators", "Decorators", "Advanced OOP: Dunder Methods & Properties", 
"Data Classes", "Type Hinting", "Custom Exceptions", "Working with JSON and APIs", 
"Regular Expressions (Regex)", "Context Managers Deep Dive", "Modules and Execution" ]
  } ,
  { slug: "advanced", 
    title: "Python Advanced", 
    description:  "Master Python's internals — from asyncio and the GIL to metaclasses, descriptors, C-extensions, and performance profiling.",
    lesson: [ "Asyncio & Concurrent Programming", "The GIL & Multiprocessing", 
    "Metaclasses", "Descriptors & `__getattribute__`", "Advanced Typing: Protocols & Generics", 
    "Memory Management & `__slots__`", "Functools & Itertools", "Weak References", "Abstract Syntax Trees (AST)", 
    "C-Extensions & FFI (ctypes)", "Asynchronous Context Managers", "Performance Profiling"    
]
  }  
]

export const Beginner = [
  { 
    title: "Welcome to Python", 
    subtitle: "Lesson 1 · Introduction", 
    minutes: 5, 
    description: "Python is one of the world's most popular programming languages — loved for its readable syntax, versatility, and massive ecosystem. By the end of this course, you'll be writing your own programs with confidence.", 
    code: `print("Hello, world!")`, 
    output: "Hello, world!", 
    concept: "Python is a versatile, readable programming language. The print() function outputs text to the console.", 
    question: "Which command checks your Python version?", 
    options: ["python --check", "python --version", "python -v", "version python"], 
    correct: 1, 
    explanation: "The command `python --version` (or `python3 --version`) is the standard way to check the installed Python version in the terminal."
  },
  { 
    title: "Variables & Data Types", 
    subtitle: "Lesson 2 · Fundamentals", 
    minutes: 8, 
    description: "Variables are named containers that store data. Python figures out the type automatically — you don't need to declare types.", 
    code: `name = "Alice"\nage = 30\nheight = 1.68\nis_student = True\n\nprint(name, age)`, 
    output: "Alice 30", 
    concept: "Variables store data values. Python is dynamically typed, meaning it automatically infers types like int, float, str, and bool.", 
    question: "What is the type of the value 3.14?", 
    options: ["int", "str", "float", "double"], 
    correct: 2, 
    explanation: "In Python, decimal numbers like 3.14 are represented as `float` (floating-point) types."
  },
  { 
    title: "Operators & Expressions", 
    subtitle: "Lesson 3 · Fundamentals", 
    minutes: 8, 
    description: "Operators let you perform calculations, compare values, and combine logical conditions.", 
    code: `a = 10\nb = 3\nprint(a + b)   # 13  (addition)\nprint(a // b)  # 3   (integer division)\nprint(a % b)   # 1   (remainder)`, 
    output: "13\n3\n1", 
    concept: "Arithmetic operators perform math. `//` does integer (floor) division, and `%` finds the remainder.", 
    question: "What does 10 // 3 evaluate to?", 
    options: ["3.33", "3", "4", "1"], 
    correct: 1, 
    explanation: "The `//` operator performs floor division, which divides the numbers and rounds down to the nearest whole integer. 10 divided by 3 is 3.33..., which rounds down to 3."
  },
  { 
    title: "Control Flow (if/else)", 
    subtitle: "Lesson 4 · Logic", 
    minutes: 10, 
    description: "Control flow lets your program make decisions. The if, elif, and else statements run different code based on conditions.", 
    code: `temperature = 28\n\nif temperature > 30:\n    print("It's hot!")\nelif temperature > 20:\n    print("Nice weather.")\nelse:\n    print("It's cold!")`, 
    output: "Nice weather.", 
    concept: "Conditional statements (if/elif/else) execute specific blocks of code depending on whether a boolean condition is true or false. Indentation defines the blocks.", 
    question: "What happens if you forget to indent a block under an if statement?", 
    options: ["It runs anyway", "Python auto-indents", "IndentationError", "The if is skipped"], 
    correct: 2, 
    explanation: "Python uses whitespace (indentation) to define code blocks. Forgetting to indent after a colon (:) results in an `IndentationError`."
  },
  { 
    title: "Loops (for & while)", 
    subtitle: "Lesson 5 · Iteration", 
    minutes: 10, 
    description: "Loops let you repeat code. Python has two main loop types: for (iterate over a sequence) and while (repeat while a condition is true).", 
    code: `for i in range(2, 8, 2):\n    print(i)`, 
    output: "2\n4\n6", 
    concept: "The `for` loop iterates over sequences. `range(start, stop, step)` generates a sequence of numbers. The `stop` value is exclusive.", 
    question: "What does range(2, 8, 2) produce?", 
    options: ["2, 3, 4, 5, 6, 7", "2, 4, 6", "2, 4, 6, 8", "2, 3, 4, 5, 6, 7, 8"], 
    correct: 1, 
    explanation: "`range(2, 8, 2)` starts at 2, stops before 8, and increments by 2. This produces the sequence 2, 4, 6."
  },
  { 
    title: "Functions", 
    subtitle: "Lesson 6 · Reusability", 
    minutes: 10, 
    description: "Functions let you wrap code into reusable blocks. Define once, call many times.", 
    code: `def power(base, exponent=2):\n    return base ** exponent\n\nprint(power(3))`, 
    output: "9", 
    concept: "Functions are defined with `def`. They can take parameters, which can have default values, and return results using the `return` keyword.", 
    question: "What does this return: def f(a, b=5): return a + b; f(3)?", 
    options: ["3", "5", "8", "Error"], 
    correct: 2, 
    explanation: "The function `f` is called with `a=3`. Since `b` is not provided, it uses the default value of 5. The function returns 3 + 5, which is 8."
  },
  { 
    title: "Lists & Tuples", 
    subtitle: "Lesson 7 · Collections", 
    minutes: 10, 
    description: "Lists and tuples store ordered sequences of items. Lists are mutable (changeable); tuples are immutable (fixed).", 
    code: `colors = ["red", "green", "blue"]\nprint(colors[0])\nprint(colors[-1])`, 
    output: "red\nblue", 
    concept: "Lists are mutable sequences defined with `[]`. They support indexing (including negative indices for the end) and methods like `.append()`.", 
    question: "Which is immutable?", 
    options: ["list", "dict", "tuple", "set"], 
    correct: 2, 
    explanation: "Tuples, defined with `()`, are immutable, meaning their elements cannot be changed, added, or removed after creation."
  },
  { 
    title: "Dictionaries & Sets", 
    subtitle: "Lesson 8 · Collections", 
    minutes: 10, 
    description: "Dictionaries store key-value pairs. Sets store unique values. Both are unordered (though dicts preserve insertion order since Python 3.7).", 
    code: `user = {"name": "Alice", "age": 30}\nprint(user.get("email", "N/A"))`, 
    output: "N/A", 
    concept: "Dictionaries map keys to values. The `.get(key, default)` method safely retrieves a value, returning the default if the key doesn't exist.", 
    question: "How do you safely get a value that might not exist in a dict?", 
    options: ["dict[key]", "dict.get(key)", "dict.find(key)", "dict.fetch(key)"], 
    correct: 1, 
    explanation: "Using `dict.get(key)` returns `None` (or a specified default value) if the key is missing, preventing a `KeyError`."
  },
  { 
    title: "Strings & Methods", 
    subtitle: "Lesson 9 · Text", 
    minutes: 8, 
    description: "Strings are sequences of characters. Python has powerful tools for manipulating them.", 
    code: `text = "  Hello, World!  "\nprint(text.strip().upper())`, 
    output: "HELLO, WORLD!", 
    concept: "Strings are immutable sequences of characters. Methods like `.strip()` remove whitespace, and `.upper()` converts to uppercase.", 
    question: "What does \"hello\".upper() return?", 
    options: ["\"Hello\"", "\"HELLO\"", "\"hello\"", "Error"], 
    correct: 1, 
    explanation: "The `.upper()` string method returns a new string with all alphabetic characters converted to uppercase."
  },
  { 
    title: "File I/O", 
    subtitle: "Lesson 10 · Input/Output", 
    minutes: 10, 
    description: "Reading from and writing to files is essential. Python makes it simple with the open() function and the with statement.", 
    code: `with open("notes.txt", "w") as f:\n    f.write("Line one\\n")`, 
    output: "(Creates or overwrites 'notes.txt' with 'Line one\\n')", 
    concept: "The `with open(...) as f:` context manager ensures files are properly closed after use. Mode 'w' opens a file for writing, overwriting existing content.", 
    question: "What does the \"w\" mode do to an existing file?", 
    options: ["Appends to it", "Overwrites it", "Reads it", "Locks it"], 
    correct: 1, 
    explanation: "The 'w' (write) mode truncates (overwrites) the file if it already exists, or creates a new file if it doesn't."
  },
  { 
    title: "Error Handling", 
    subtitle: "Lesson 11 · Robustness", 
    minutes: 10, 
    description: "Errors happen. Python's try/except lets you handle them gracefully instead of crashing.", 
    code: `try:\n    result = 10 / 0\nexcept ZeroDivisionError:\n    print("You can't divide by zero!")`, 
    output: "You can't divide by zero!", 
    concept: "The `try/except` block catches exceptions. Code that might fail goes in `try`, and the error handling goes in `except`.", 
    question: "Which block always runs, whether or not an error occurred?", 
    options: ["try", "except", "else", "finally"], 
    correct: 3, 
    explanation: "The `finally` block is guaranteed to execute no matter what happens in the `try` or `except` blocks, making it ideal for cleanup."
  },
  { 
    title: "Classes & OOP", 
    subtitle: "Lesson 12 · Advanced", 
    minutes: 12, 
    description: "Object-Oriented Programming (OOP) lets you bundle data and behavior into reusable classes and objects.", 
    code: `class Dog:\n    def __init__(self, name):\n        self.name = name\n\nmy_dog = Dog("Rex")\nprint(my_dog.name)`, 
    output: "Rex", 
    concept: "Classes are blueprints for objects. The `__init__` method initializes a new object's attributes, and `self` refers to the instance.", 
    question: "What is the purpose of __init__?", 
    options: ["Destroy an object", "Initialize a new object", "Import a module", "Define a static method"], 
    correct: 1, 
    explanation: "The `__init__` method is the constructor in Python. It is automatically called when a new instance of a class is created to initialize its attributes."
  },
  { 
    title: "Modules & Next Steps", 
    subtitle: "Lesson 13 · Ecosystem", 
    minutes: 8, 
    description: "Modules let you organize code into separate files and reuse code from others. Python's standard library and PyPI give you thousands of ready-to-use tools.", 
    code: `import math\nprint(math.sqrt(16))`, 
    output: "4.0", 
    concept: "Modules are imported using the `import` statement. They provide access to pre-written functions and classes, like `math.sqrt()`.", 
    question: "Which command installs a Python package?", 
    options: ["python install", "pip install", "apt install", "npm install"], 
    correct: 1, 
    explanation: "`pip` is the standard package installer for Python. The command `pip install <package_name>` downloads and installs packages from PyPI."
  }
];

export const lessonTitlesBeginner = [ "Welcome to Python", "Variables & Data Types", "Operators & Expressions", "Control Flow (if/else)", 
"Loops (for & while)", "Functions", "Lists & Tuples", "Dictionaries & Sets", "Strings & Methods", 
"File I/O", "Error Handling", "Classes & OOP", "Modules & Next Steps"];

export const Intermediate: Lesson[] = [
  { 
    title: "Advanced Functions (*args & **kwargs)", 
    subtitle: "Lesson 1 · Functions", 
    minutes: 10, 
    description: "Learn how to write flexible functions that can accept any number of positional or keyword arguments using *args and **kwargs.", 
    code: `def build_profile(first, last, **kwargs):\n    kwargs['first_name'] = first\n    kwargs['last_name'] = last\n    return kwargs\n\nprint(build_profile("Ada", "Lovelace", location="London", field="Math"))`, 
    output: "{'location': 'London', 'field': 'Math', 'first_name': 'Ada', 'last_name': 'Lovelace'}", 
    concept: "`*args` collects extra positional arguments into a tuple. `**kwargs` collects extra keyword arguments into a dictionary, allowing for highly flexible function signatures.", 
    question: "What data type does **kwargs collect arguments into?", 
    options: ["List", "Tuple", "Dictionary", "Set"], 
    correct: 2, 
    explanation: "`**kwargs` stands for 'keyword arguments' and packs them into a standard Python dictionary where keys are the argument names and values are the arguments."
  },
  { 
    title: "Comprehensions", 
    subtitle: "Lesson 2 · Pythonic Code", 
    minutes: 10, 
    description: "Comprehensions provide a concise, readable way to create lists, dictionaries, and sets from existing iterables.", 
    code: `words = ["hello", "world", "python"]\nlengths = {word: len(word) for word in words if len(word) > 4}\nprint(lengths)`, 
    output: "{'hello': 5, 'world': 5, 'python': 6}", 
    concept: "Dictionary comprehensions use the syntax `{key: value for item in iterable if condition}`. They are faster and more readable than equivalent for-loops with `.append()` or item assignment.", 
    question: "Which symbol is used to denote a dictionary comprehension?", 
    options: ["[]", "()", "{}", "<>"], 
    correct: 2, 
    explanation: "Curly braces `{}` are used for both set and dictionary comprehensions. If it contains `key: value` pairs, it is evaluated as a dictionary comprehension."
  },
  { 
    title: "Generators & Iterators", 
    subtitle: "Lesson 3 · Memory Efficiency", 
    minutes: 12, 
    description: "Generators allow you to iterate over large datasets without loading everything into memory at once, using the `yield` keyword.", 
    code: `def count_up_to(max):\n    count = 1\n    while count <= max:\n        yield count\n        count += 1\n\ncounter = count_up_to(3)\nprint(next(counter))\nprint(next(counter))`, 
    output: "1\n2", 
    concept: "A generator function uses `yield` instead of `return`. It pauses execution, saves its state, and resumes from where it left off on the next `next()` call.", 
    question: "What happens when a generator function executes a 'yield' statement?", 
    options: ["It terminates the function", "It pauses and returns a value", "It restarts the loop", "It raises a StopIteration error"], 
    correct: 1, 
    explanation: "`yield` pauses the function's execution, returns the yielded value to the caller, and saves the function's state to resume later."
  },
  { 
    title: "Decorators", 
    subtitle: "Lesson 4 · Metaprogramming", 
    minutes: 12, 
    description: "Decorators allow you to modify or extend the behavior of functions or methods without permanently modifying their source code.", 
    code: `def uppercase_decorator(func):\n    def wrapper():\n        result = func()\n        return result.upper()\n    return wrapper\n\n@uppercase_decorator\ndef greet():\n    return "hello"\n\nprint(greet())`, 
    output: "HELLO", 
    concept: "A decorator is a function that takes another function as an argument, adds some kind of functionality, and returns a new function. The `@` syntax is syntactic sugar for `greet = uppercase_decorator(greet)`.", 
    question: "What is the primary purpose of a decorator?", 
    options: ["To delete a function", "To modify or extend a function's behavior", "To convert a function to a class", "To hide a function from other modules"], 
    correct: 1, 
    explanation: "Decorators wrap a function to add functionality (like logging, access control, or caching) without changing the original function's code."
  },
  { 
    title: "Advanced OOP: Dunder Methods & Properties", 
    subtitle: "Lesson 5 · Object-Oriented Programming", 
    minutes: 12, 
    description: "Deepen your OOP knowledge by learning about magic (dunder) methods and the `@property` decorator for controlled attribute access.", 
    code: `class Temperature:\n    def __init__(self, celsius):\n        self._celsius = celsius\n\n    @property\n    def fahrenheit(self):\n        return (self._celsius * 9/5) + 32\n\ntemp = Temperature(0)\nprint(temp.fahrenheit)`, 
    output: "32.0", 
    concept: "Dunder (double underscore) methods like `__str__` or `__add__` define how objects behave with built-in operations. `@property` allows a method to be accessed like an attribute.", 
    question: "What does the @property decorator allow you to do?", 
    options: ["Make a method private", "Access a method like an attribute without parentheses", "Make a class immutable", "Automatically document a method"], 
    correct: 1, 
    explanation: "`@property` turns a method into a 'getter', allowing you to call it without parentheses (e.g., `obj.attr` instead of `obj.attr()`), enabling clean, controlled attribute access."
  },
  { 
    title: "Data Classes", 
    subtitle: "Lesson 6 · Modern Python", 
    minutes: 8, 
    description: "The `@dataclass` decorator (introduced in Python 3.7) automatically generates special methods like `__init__` and `__repr__` for classes that primarily store data.", 
    code: `from dataclasses import dataclass\n\n@dataclass\nclass Point:\n    x: int\n    y: int\n\np = Point(10, 20)\nprint(p)\nprint(p.x)`, 
    output: "Point(x=10, y=20)\n10", 
    concept: "Data classes reduce boilerplate code. By simply annotating class variables with types, Python automatically writes the `__init__`, `__repr__`, and `__eq__` methods for you.", 
    question: "Which of these methods is NOT automatically generated by @dataclass?", 
    options: ["__init__", "__repr__", "__eq__", "__str__"], 
    correct: 3, 
    explanation: "`@dataclass` generates `__init__`, `__repr__`, `__eq__`, `__lt__`, etc., but it does not generate `__str__`. It relies on `__repr__` for string representation."
  },
  { 
    title: "Type Hinting", 
    subtitle: "Lesson 7 · Code Quality", 
    minutes: 10, 
    description: "Type hints improve code readability and enable static analysis tools (like mypy) to catch bugs before runtime, without enforcing types at runtime.", 
    code: `from typing import List, Optional\n\ndef find_user(users: List[str], name: str) -> Optional[str]:\n    for user in users:\n        if user == name:\n            return user\n    return None\n\nprint(find_user(["Alice", "Bob"], "Bob"))`, 
    output: "Bob", 
    concept: "Type hints (e.g., `name: str`, `-> int`) are ignored by the Python interpreter at runtime but are invaluable for IDE autocompletion and static type checkers.", 
    question: "Do type hints enforce type checking at runtime in Python?", 
    options: ["Yes, always", "No, they are ignored at runtime", "Only in Python 3.10+", "Only if you import 'strict'"], 
    correct: 1, 
    explanation: "Python remains dynamically typed. Type hints are strictly for developer tooling (IDEs, linters, mypy) and do not raise errors at runtime if the wrong type is passed."
  },
  { 
    title: "Custom Exceptions", 
    subtitle: "Lesson 8 · Robustness", 
    minutes: 10, 
    description: "Create your own exception classes to handle domain-specific errors, making your error handling more explicit and debuggable.", 
    code: `class InsufficientFundsError(Exception):\n    pass\n\ndef withdraw(balance, amount):\n    if amount > balance:\n        raise InsufficientFundsError("Not enough money!")\n    return balance - amount\n\ntry:\n    withdraw(50, 100)\nexcept InsufficientFundsError as e:\n    print(f"Failed: {e}")`, 
    output: "Failed: Not enough money!", 
    concept: "Custom exceptions should inherit from Python's built-in `Exception` class. This allows you to catch specific, application-level errors distinctly from generic errors.", 
    question: "What should a custom exception class inherit from?", 
    options: ["object", "BaseException", "Exception", "Error"], 
    correct: 2, 
    explanation: "Custom exceptions should inherit from `Exception` (or a subclass of it). Inheriting directly from `BaseException` is discouraged as it catches system-exiting exceptions like `KeyboardInterrupt`."
  },
  { 
    title: "Working with JSON and APIs", 
    subtitle: "Lesson 9 · External Data", 
    minutes: 12, 
    description: "Learn how to parse JSON data and make HTTP requests to interact with web APIs using Python's built-in `json` module and the popular `requests` library.", 
    code: `import json\n\ndata = '{"name": "Alice", "age": 30}'\nparsed = json.loads(data)\nprint(parsed['name'])\n\n# Back to string\nprint(json.dumps(parsed, indent=2))`, 
    output: "Alice\n{\n  \"name\": \"Alice\",\n  \"age\": 30\n}", 
    concept: "`json.loads()` parses a JSON string into a Python dictionary. `json.dumps()` converts a Python dictionary back into a formatted JSON string.", 
    question: "Which function converts a JSON string into a Python dictionary?", 
    options: ["json.load()", "json.loads()", "json.parse()", "json.to_dict()"], 
    correct: 1, 
    explanation: "`json.loads()` (load string) parses a JSON-formatted string. `json.load()` (without the 's') is used to read directly from a file object."
  },
  { 
    title: "Regular Expressions (Regex)", 
    subtitle: "Lesson 10 · Text Processing", 
    minutes: 12, 
    description: "The `re` module provides powerful pattern-matching capabilities for searching, extracting, and replacing text.", 
    code: `import re\n\ntext = "Contact us at support@example.com or sales@test.org"\nemails = re.findall(r'[\\w.-]+@[\\w.-]+\\.\\w+', text)\nprint(emails)`, 
    output: "['support@example.com', 'sales@test.org']", 
    concept: "Regular expressions use special syntax to define search patterns. `re.findall()` returns all non-overlapping matches of a pattern in a string as a list.", 
    question: "What is the difference between re.match() and re.search()?", 
    options: ["No difference", "match() checks the whole string, search() checks the start", "match() checks only the beginning of the string, search() scans the whole string", "search() is faster"], 
    correct: 2, 
    explanation: "`re.match()` only looks for a match at the very beginning of the string, while `re.search()` scans through the entire string to find the first location where the pattern matches."
  },
  { 
    title: "Context Managers Deep Dive", 
    subtitle: "Lesson 11 · Resource Management", 
    minutes: 10, 
    description: "Understand how the `with` statement works under the hood by implementing `__enter__` and `__exit__` methods, or by using `contextlib.contextmanager`.", 
    code: `from contextlib import contextmanager\n\n@contextmanager\ndef open_file(name):\n    f = open(name, 'w')\n    yield f\n    f.close()\n\nwith open_file('test.txt') as f:\n    f.write('Hello')\nprint('File safely closed')`, 
    output: "File safely closed", 
    concept: "Context managers ensure resources are properly acquired and released. The code before `yield` acts as `__enter__`, and the code after `yield` acts as `__exit__`.", 
    question: "In a generator-based context manager, what keyword separates the setup code from the teardown code?", 
    options: ["return", "yield", "break", "pass"], 
    correct: 1, 
    explanation: "In a `@contextmanager` decorated function, `yield` hands control (and the resource) to the `with` block. When the block finishes, execution resumes after the `yield` to perform teardown."
  },
  { 
    title: "Modules and Execution", 
    subtitle: "Lesson 12 · Project Structure", 
    minutes: 8, 
    description: "Learn how Python handles module execution, the purpose of `__name__`, and how to structure code so it can be both imported and run as a script.", 
    code: `# In a file named my_script.py\ndef main():\n    print("Running as a script!")\n\nif __name__ == "__main__":\n    main()`, 
    output: "Running as a script!", 
    concept: "When a Python file is run directly, its `__name__` variable is set to `'__main__'`. When it is imported, `__name__` is set to the module's filename. This prevents code from running on import.", 
    question: "What is the value of __name__ when a Python file is imported as a module?", 
    options: ["'__main__'", "'__import__'", "The name of the file (e.g., 'my_module')", "None"], 
    correct: 2, 
    explanation: "When a file is imported, Python sets its `__name__` variable to the name of the module (the filename without the `.py` extension), not `__main__`."
  },
];

export const lessonIntermediate =  ["Advanced Functions (*args & **kwargs)", "Comprehensions", 
"Generators & Iterators", "Decorators", "Advanced OOP: Dunder Methods & Properties", 
"Data Classes", "Type Hinting", "Custom Exceptions", "Working with JSON and APIs", 
"Regular Expressions (Regex)", "Context Managers Deep Dive", "Modules and Execution" ];


export const Advanced = [
  { 
    title: "Asyncio & Concurrent Programming", 
    subtitle: "Lesson 1 · Concurrency", 
    minutes: 15, 
    description: "Master asynchronous programming using `async` and `await`. Learn how the event loop manages concurrent I/O-bound tasks without the overhead of threads.", 
    code: `import asyncio\n\nasync def fetch_data(id, delay):\n    await asyncio.sleep(delay)\n    return f"Data {id}"\n\nasync def main():\n    results = await asyncio.gather(\n        fetch_data(1, 2),\n        fetch_data(2, 1)\n    )\n    print(results)\n\nasyncio.run(main())`, 
    output: "['Data 1', 'Data 2']", 
    concept: "`asyncio` uses a single-threaded event loop. `await` yields control back to the loop, allowing other tasks to run while waiting for I/O, making it highly efficient for network operations.", 
    question: "What does `asyncio.gather()` do?", 
    options: ["Runs tasks sequentially", "Runs multiple awaitables concurrently and returns their results", "Creates a new OS thread", "Blocks the event loop until finished"], 
    correct: 1, 
    explanation: "`asyncio.gather()` schedules multiple coroutines to run concurrently and returns a list of their results in the order they were passed, not necessarily the order they finished."
  },
  { 
    title: "The GIL & Multiprocessing", 
    subtitle: "Lesson 2 · Parallelism", 
    minutes: 12, 
    description: "Understand the Global Interpreter Lock (GIL) and how to achieve true parallelism for CPU-bound tasks using the `multiprocessing` module.", 
    code: `import multiprocessing\nimport os\n\ndef worker(num):\n    return f"Process {os.getpid()} computed {num * 2}"\n\nif __name__ == '__main__':\n    with multiprocessing.Pool(2) as pool:\n        results = pool.map(worker, [10, 20])\n    print(results)`, 
    output: "['Process 1234 computed 20', 'Process 1235 computed 40']", 
    concept: "The GIL prevents multiple native threads from executing Python bytecodes at once. For CPU-bound tasks, `multiprocessing` bypasses the GIL by spawning separate OS processes, each with its own Python interpreter and memory space.", 
    question: "When should you use `multiprocessing` over `threading` in Python?", 
    options: ["For I/O-bound tasks like web scraping", "For CPU-bound tasks like heavy math", "When memory usage must be minimized", "They are exactly the same in Python"], 
    correct: 1, 
    explanation: "Because of the GIL, threads do not provide true parallelism for CPU-bound tasks. `multiprocessing` creates separate processes, bypassing the GIL and utilizing multiple CPU cores."
  },
  { 
    title: "Metaclasses", 
    subtitle: "Lesson 3 · Metaprogramming", 
    minutes: 15, 
    description: "Learn how classes are created in Python. Metaclasses allow you to intercept and modify class creation itself, enabling powerful framework-level abstractions.", 
    code: `class SingletonMeta(type):\n    _instances = {}\n    def __call__(cls, *args, **kwargs):\n        if cls not in cls._instances:\n            cls._instances[cls] = super().__call__(*args, **kwargs)\n        return cls._instances[cls]\n\nclass Database(metaclass=SingletonMeta):\n    pass\n\ndb1 = Database()\ndb2 = Database()\nprint(db1 is db2)`, 
    output: "True", 
    concept: "In Python, classes are instances of `type`. A metaclass is a class of a class. By overriding `__call__` or `__new__` in a metaclass, you can control how instances of the class are created (e.g., enforcing the Singleton pattern).", 
    question: "What is the default metaclass of all classes in Python?", 
    options: ["object", "class", "type", "metaclass"], 
    correct: 2, 
    explanation: "`type` is the built-in metaclass in Python. Just as objects are instances of classes, classes are instances of `type`."
  },
  { 
    title: "Descriptors & `__getattribute__`", 
    subtitle: "Lesson 4 · Object Internals", 
    minutes: 12, 
    description: "Understand the descriptor protocol (`__get__`, `__set__`, `__delete__`), which is the underlying mechanism behind `@property`, methods, and class attributes.", 
    code: `class ValidatedAttribute:\n    def __set_name__(self, owner, name):\n        self.name = name\n    def __get__(self, instance, owner):\n        return instance.__dict__.get(self.name)\n    def __set__(self, instance, value):\n        if value < 0:\n            raise ValueError("Must be positive")\n        instance.__dict__[self.name] = value\n\nclass Product:\n    price = ValidatedAttribute()\n\np = Product()\np.price = 50\nprint(p.price)`, 
    output: "50", 
    concept: "A descriptor is any object that defines `__get__`, `__set__`, or `__delete__`. When accessed as a class attribute, Python automatically invokes these methods, allowing centralized logic for attribute access.", 
    question: "Which method is called when a descriptor's value is assigned?", 
    options: ["__init__", "__set__", "__assign__", "__update__"], 
    correct: 1, 
    explanation: "The `__set__(self, instance, value)` method is automatically invoked by Python when an assignment is made to the descriptor attribute on an instance."
  },
  { 
    title: "Advanced Typing: Protocols & Generics", 
    subtitle: "Lesson 5 · Type Systems", 
    minutes: 12, 
    description: "Go beyond basic type hints. Use `Protocol` for structural subtyping (static duck typing) and `TypeVar`/`Generic` to create reusable, type-safe components.", 
    code: `from typing import Protocol, TypeVar, List\n\nT = TypeVar('T')\n\nclass SupportsClose(Protocol):\n    def close(self) -> None: ...\n\ndef close_all(items: List[SupportsClose]) -> None:\n    for item in items:\n        item.close()\n\nclass File:\n    def close(self) -> None: pass\n\nclose_all([File()])  # Type checker accepts this`, 
    output: "(No runtime output, passes static type checking)", 
    concept: "`Protocol` enables structural subtyping: any class that implements the required methods matches the protocol, without needing explicit inheritance. `TypeVar` allows functions/classes to be generic over types.", 
    question: "What type of subtyping does `typing.Protocol` enable?", 
    options: ["Nominal subtyping", "Structural subtyping", "Dynamic subtyping", "Covariant subtyping"], 
    correct: 1, 
    explanation: "Structural subtyping (duck typing) checks if an object has the required methods/attributes, regardless of its explicit inheritance hierarchy, which is exactly what `Protocol` provides for static checkers."
  },
  { 
    title: "Memory Management & `__slots__`", 
    subtitle: "Lesson 6 · Optimization", 
    minutes: 10, 
    description: "Learn how Python manages memory via reference counting and generational garbage collection, and how to optimize object memory footprint using `__slots__`.", 
    code: `import sys\n\nclass PointNormal:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\nclass PointOptimized:\n    __slots__ = ['x', 'y']\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\np1 = PointNormal(1, 2)\np2 = PointOptimized(1, 2)\nprint(hasattr(p2, '__dict__'))`, 
    output: "False", 
    concept: "By default, Python stores instance attributes in a dynamic `__dict__`. Defining `__slots__` tells Python to allocate space for a fixed set of attributes, preventing `__dict__` creation, saving memory, and speeding up attribute access.", 
    question: "What is a side effect of using `__slots__` in a class?", 
    options: ["You can no longer add new attributes dynamically", "The class becomes immutable", "It cannot be inherited from", "It runs slower"], 
    correct: 0, 
    explanation: "Because `__slots__` prevents the creation of `__dict__`, you cannot dynamically assign new attributes to instances that are not explicitly listed in the `__slots__` tuple."
  },
  { 
    title: "Functools & Itertools", 
    subtitle: "Lesson 7 · Functional Tools", 
    minutes: 10, 
    description: "Master Python's built-in functional programming modules for memoization, partial application, and efficient iterator algebra.", 
    code: `from functools import lru_cache\nfrom itertools import groupby\n\n@lru_cache(maxsize=None)\ndef fib(n):\n    if n < 2: return n\n    return fib(n-1) + fib(n-2)\n\nprint(fib(10))\n\n# Grouping\ndata = [{'type': 'A', 'val': 1}, {'type': 'A', 'val': 2}, {'type': 'B', 'val': 3}]\n# Note: data must be sorted by the key first in real usage\nprint([(k, list(g)) for k, g in groupby(data, lambda x: x['type'])])`, 
    output: "55\n[('A', [{'type': 'A', 'val': 1}, {'type': 'A', 'val': 2}]), ('B', [{'type': 'B', 'val': 3}])]", 
    concept: "`@lru_cache` memoizes function results, turning O(2^n) recursive functions into O(n). `itertools` provides memory-efficient tools for looping, like `groupby`, `chain`, and `product`.", 
    question: "What does `@lru_cache` do?", 
    options: ["Limits the number of function arguments", "Caches function return values to avoid redundant calculations", "Runs the function in a background thread", "Logs function execution time"], 
    correct: 1, 
    explanation: "`@lru_cache` (Least Recently Used cache) stores the results of expensive function calls and returns the cached result when the same inputs occur again, dramatically improving performance."
  },
  { 
    title: "Weak References", 
    subtitle: "Lesson 8 · Memory Management", 
    minutes: 10, 
    description: "Use the `weakref` module to reference objects without preventing them from being garbage collected, essential for caches and observer patterns.", 
    code: `import weakref\n\nclass DataNode:\n    pass\n\nnode = DataNode()\nr = weakref.ref(node)\nprint(r() is node)  # True\n\ndel node  # Remove strong reference\nprint(r() is None)  # True, object was garbage collected`, 
    output: "True\nTrue", 
    concept: "A weak reference does not increase the reference count of an object. When the last strong reference is deleted, the object is garbage collected, and the weak reference returns `None`.", 
    question: "When is a weak reference useful?", 
    options: ["To permanently save an object to disk", "To build caches that don't prevent unused objects from being garbage collected", "To speed up attribute access", "To make an object immutable"], 
    correct: 1, 
    explanation: "Weak references are ideal for caches, registries, or observer patterns where you want to track objects but allow them to be destroyed and cleaned up by the garbage collector when no longer needed elsewhere."
  },
  { 
    title: "Abstract Syntax Trees (AST)", 
    subtitle: "Lesson 9 · Compiler Internals", 
    minutes: 12, 
    description: "Explore the `ast` module to parse Python code into a tree structure, enabling the creation of custom linters, macros, or code analysis tools.", 
    code: `import ast\n\ncode = "x = 10 + 20"\ntree = ast.parse(code)\nprint(ast.dump(tree, indent=2))`, 
    output: "Module(\n  body=[\n    Assign(\n      targets=[\n        Name(id='x', ctx=Store())],\n      value=BinOp(\n        left=Constant(value=10),\n        op=Add(),\n        right=Constant(value=20)))],\n  type_ignores=[])", 
    concept: "The `ast` module converts source code into a tree of Python objects representing the syntactic structure. This is how tools like `flake8`, `black`, and `mypy` analyze code without executing it.", 
    question: "What does `ast.parse()` return?", 
    options: ["Compiled bytecode", "An Abstract Syntax Tree object", "A string of formatted code", "An execution trace"], 
    correct: 1, 
    explanation: "`ast.parse()` reads Python source code and returns an `ast.Module` object, which is the root of the Abstract Syntax Tree representing the code's structure."
  },
  { 
    title: "C-Extensions & FFI (ctypes)", 
    subtitle: "Lesson 10 · Performance & Interop", 
    minutes: 15, 
    description: "Bridge Python with compiled C libraries using `ctypes` to bypass Python's overhead for computationally intensive tasks.", 
    code: `import ctypes\nimport platform\n\n# Load standard C library (platform dependent)\nlibc_name = "msvcrt" if platform.system() == "Windows" else "libc.so.6"\nlibc = ctypes.CDLL(libc_name)\n\n# Define argument and return types\nlibc.printf.argtypes = [ctypes.c_char_p]\nlibc.printf.restype = ctypes.c_int\n\n# Call C function\nresult = libc.printf(b"Hello from C!\\n")\nprint(f"Chars printed: {result}")`, 
    output: "Hello from C!\nChars printed: 14", 
    concept: "`ctypes` provides C compatible data types and allows calling functions in DLLs or shared libraries. It is a powerful way to integrate existing C/C++ code without writing custom CPython extension modules.", 
    question: "What must you define before calling a C function with complex arguments using ctypes?", 
    options: ["The function's memory address", "The `argtypes` and `restype` attributes", "A Python wrapper class", "The C source code"], 
    correct: 1, 
    explanation: "Defining `argtypes` (a tuple of argument types) and `restype` (the return type) is crucial for `ctypes` to correctly marshal data between Python and C, preventing segmentation faults."
  },
  { 
    title: "Asynchronous Context Managers", 
    subtitle: "Lesson 11 · Advanced Async", 
    minutes: 10, 
    description: "Manage asynchronous resources (like database connections or network sockets) safely using `async with` and the `__aenter__` / `__aexit__` protocol.", 
    code: `import asyncio\n\nclass AsyncDatabase:\n    async def __aenter__(self):\n        print("Connecting to DB...")\n        await asyncio.sleep(0.1)\n        return self\n\n    async def __aexit__(self, exc_type, exc, tb):\n        print("Closing DB connection...")\n        await asyncio.sleep(0.1)\n\nasync def main():\n    async with AsyncDatabase() as db:\n        print("Querying DB...")\n\nasyncio.run(main())`, 
    output: "Connecting to DB...\nQuerying DB...\nClosing DB connection...", 
    concept: "Just as synchronous context managers use `__enter__` and `__exit__`, asynchronous ones use `__aenter__` and `__aexit__`. They are required when the setup or teardown involves I/O operations that should not block the event loop.", 
    question: "Which magic methods are required to make an object compatible with `async with`?", 
    options: ["__enter__ and __exit__", "__aenter__ and __aexit__", "__init__ and __del__", "__await__ and __yield__"], 
    correct: 1, 
    explanation: "The `async with` statement specifically looks for the `__aenter__` and `__aexit__` coroutine methods to handle asynchronous setup and teardown."
  },
  { 
    title: "Performance Profiling", 
    subtitle: "Lesson 12 · Optimization", 
    minutes: 10, 
    description: "Stop guessing where your code is slow. Use `cProfile` and `timeit` to scientifically identify bottlenecks and measure the impact of your optimizations.", 
    code: `import cProfile\nimport pstats\n\ndef slow_function():\n    total = 0\n    for i in range(100000):\n        total += i\n    return total\n\n# Profile the function\nprofiler = cProfile.Profile()\nprofiler.enable()\nslow_function()\nprofiler.disable()\n\nstats = pstats.Stats(profiler).sort_stats('cumulative')\nstats.print_stats(3)  # Top 3 time-consuming calls`, 
    output: "(Outputs a table showing ncalls, tottime, cumtime, and filename:lineno for slow_function)", 
    concept: "`cProfile` is a deterministic profiler that tracks every function call and its duration. `pstats` helps format and sort this data to find the exact lines of code causing performance degradation.", 
    question: "What is the difference between `tottime` and `cumtime` in cProfile?", 
    options: ["They are the same", "tottime excludes time in sub-functions, cumtime includes it", "tottime is for C code, cumtime is for Python code", "tottime is in milliseconds, cumtime is in seconds"], 
    correct: 1, 
    explanation: "`tottime` (total time) is the time spent *only* in the function itself. `cumtime` (cumulative time) includes the time spent in the function *plus* all the sub-functions it called."
  }
];

export const lessonAdvanced = [ "Asyncio & Concurrent Programming", "The GIL & Multiprocessing", 
    "Metaclasses", "Descriptors & `__getattribute__`", "Advanced Typing: Protocols & Generics", 
    "Memory Management & `__slots__`", "Functools & Itertools", "Weak References", "Abstract Syntax Trees (AST)", 
    "C-Extensions & FFI (ctypes)", "Asynchronous Context Managers", "Performance Profiling"    
];

export const lessonDsa = ['Introduction to DSA & Big O Notation', 'Python Lists Deep Dive','Strings & String Algorithms',
'Linked Lists','Stacks & Queues','Hash Tables & Dictionaries', 'Recursion',
'Sorting Algorithms','Searching Algorithms', 'Trees & Binary Search Trees',
'Heaps & Priority Queues','Graphs & Traversals', 'Dynamic Programming Intro',
'Common Algorithmic Patterns'];

export const Intermediate: Lesson[] = [
  { 
    title: "Hàm Nâng cao (*args & **kwargs)", 
    subtitle: "Bài 1 · Hàm (Functions)", 
    minutes: 10, 
    description: "Học cách viết các hàm linh hoạt có thể nhận bất kỳ số lượng đối số vị trí hoặc đối số từ khóa nào bằng cách sử dụng *args và **kwargs.", 
    code: `def build_profile(first, last, **kwargs):\n    kwargs['first_name'] = first\n    kwargs['last_name'] = last\n    return kwargs\n\nprint(build_profile("Ada", "Lovelace", location="London", field="Math"))`, 
    output: "{'location': 'London', 'field': 'Math', 'first_name': 'Ada', 'last_name': 'Lovelace'}", 
    concept: "`*args` gom các đối số vị trí dư thừa thành một tuple. `**kwargs` gom các đối số từ khóa dư thừa thành một dictionary, cho phép tạo các chữ ký hàm cực kỳ linh hoạt.", 
    question: "**kwargs gom các đối số vào kiểu dữ liệu nào?", 
    options: ["List (Danh sách)", "Tuple (Bộ)", "Dictionary (Từ điển)", "Set (Tập hợp)"], 
    correct: 2, 
    explanation: "`**kwargs` là viết tắt của 'keyword arguments' (đối số từ khóa) và đóng gói chúng thành một dictionary Python tiêu chuẩn, trong đó các khóa (keys) là tên đối số và giá trị (values) là giá trị của đối số."
  },
  { 
    title: "Comprehensions (Biểu thức tạo)", 
    subtitle: "Bài 2 · Mã nguồn Pythonic", 
    minutes: 10, 
    description: "Comprehensions cung cấp một cách ngắn gọn, dễ đọc để tạo lists, dictionaries và sets từ các iterable có sẵn.", 
    code: `words = ["hello", "world", "python"]\nlengths = {word: len(word) for word in words if len(word) > 4}\nprint(lengths)`, 
    output: "{'hello': 5, 'world': 5, 'python': 6}", 
    concept: "Dictionary comprehensions sử dụng cú pháp `{key: value for item in iterable if condition}`. Chúng nhanh hơn và dễ đọc hơn so với các vòng lặp for tương đương sử dụng `.append()` hoặc gán giá trị.", 
    question: "Ký hiệu nào được sử dụng để biểu thị một dictionary comprehension?", 
    options: ["[]", "()", "{}", "<>"], 
    correct: 2, 
    explanation: "Dấu ngoặc nhọn `{}` được sử dụng cho cả set và dictionary comprehensions. Nếu nó chứa các cặp `key: value`, nó sẽ được đánh giá là một dictionary comprehension."
  },
  { 
    title: "Generators & Iterators (Trình sinh & Trình lặp)", 
    subtitle: "Bài 3 · Hiệu quả bộ nhớ", 
    minutes: 12, 
    description: "Generators cho phép bạn lặp qua các tập dữ liệu lớn mà không cần tải mọi thứ vào bộ nhớ cùng một lúc, bằng cách sử dụng từ khóa `yield`.", 
    code: `def count_up_to(max):\n    count = 1\n    while count <= max:\n        yield count\n        count += 1\n\ncounter = count_up_to(3)\nprint(next(counter))\nprint(next(counter))`, 
    output: "1\n2", 
    concept: "Một hàm generator sử dụng `yield` thay vì `return`. Nó tạm dừng việc thực thi, lưu trạng thái và tiếp tục từ nơi nó đã dừng lại ở lần gọi `next()` tiếp theo.", 
    question: "Điều gì xảy ra khi một hàm generator thực thi câu lệnh 'yield'?", 
    options: ["Nó kết thúc hàm", "Nó tạm dừng và trả về một giá trị", "Nó khởi động lại vòng lặp", "Nó ném ra lỗi StopIteration"], 
    correct: 1, 
    explanation: "`yield` tạm dừng việc thực thi của hàm, trả về giá trị được yield cho trình gọi, và lưu trạng thái của hàm để tiếp tục sau này."
  },
  { 
    title: "Decorators (Hàm trang trí)", 
    subtitle: "Bài 4 · Siêu lập trình (Metaprogramming)", 
    minutes: 12, 
    description: "Decorators cho phép bạn sửa đổi hoặc mở rộng hành vi của các hàm hoặc phương thức mà không cần sửa đổi vĩnh viễn mã nguồn của chúng.", 
    code: `def uppercase_decorator(func):\n    def wrapper():\n        result = func()\n        return result.upper()\n    return wrapper\n\n@uppercase_decorator\ndef greet():\n    return "hello"\n\nprint(greet())`, 
    output: "HELLO", 
    concept: "Một decorator là một hàm nhận một hàm khác làm đối số, thêm một số chức năng nào đó, và trả về một hàm mới. Cú pháp `@` là đường cú pháp (syntactic sugar) cho `greet = uppercase_decorator(greet)`.", 
    question: "Mục đích chính của một decorator là gì?", 
    options: ["Để xóa một hàm", "Để sửa đổi hoặc mở rộng hành vi của một hàm", "Để chuyển đổi một hàm thành một class", "Để ẩn một hàm khỏi các module khác"], 
    correct: 1, 
    explanation: "Decorators bao bọc một hàm để thêm chức năng (như ghi log, kiểm soát truy cập, hoặc lưu cache) mà không thay đổi mã của hàm gốc."
  },
  { 
    title: "OOP Nâng cao: Phương thức Dunder & Properties", 
    subtitle: "Bài 5 · Lập trình Hướng đối tượng (OOP)", 
    minutes: 12, 
    description: "Đi sâu vào kiến thức OOP của bạn bằng cách tìm hiểu về các phương thức magic (dunder) và decorator `@property` để kiểm soát việc truy cập thuộc tính.", 
    code: `class Temperature:\n    def __init__(self, celsius):\n        self._celsius = celsius\n\n    @property\n    def fahrenheit(self):\n        return (self._celsius * 9/5) + 32\n\ntemp = Temperature(0)\nprint(temp.fahrenheit)`, 
    output: "32.0", 
    concept: "Các phương thức Dunder (gạch dưới kép) như `__str__` hoặc `__add__` định nghĩa cách các đối tượng hoạt động với các phép toán tích hợp sẵn. `@property` cho phép một phương thức được truy cập giống như một thuộc tính.", 
    question: "Decorator @property cho phép bạn làm gì?", 
    options: ["Làm cho một phương thức trở thành private", "Truy cập một phương thức giống như một thuộc tính mà không cần dấu ngoặc đơn", "Làm cho một class trở nên bất biến (immutable)", "Tự động tạo tài liệu cho một phương thức"], 
    correct: 1, 
    explanation: "`@property` biến một phương thức thành một 'getter', cho phép bạn gọi nó mà không cần dấu ngoặc đơn (ví dụ: `obj.attr` thay vì `obj.attr()`), giúp việc truy cập thuộc tính trở nên gọn gàng và được kiểm soát."
  },
  { 
    title: "Data Classes", 
    subtitle: "Bài 6 · Python Hiện đại", 
    minutes: 8, 
    description: "Decorator `@dataclass` (được giới thiệu trong Python 3.7) tự động tạo ra các phương thức đặc biệt như `__init__` và `__repr__` cho các class chủ yếu dùng để lưu trữ dữ liệu.", 
    code: `from dataclasses import dataclass\n\n@dataclass\nclass Point:\n    x: int\n    y: int\n\np = Point(10, 20)\nprint(p)\nprint(p.x)`, 
    output: "Point(x=10, y=20)\n10", 
    concept: "Data classes giúp giảm thiểu mã nguồn rườm rà (boilerplate). Bằng cách đơn giản là chú thích các biến của class với kiểu dữ liệu, Python sẽ tự động viết các phương thức `__init__`, `__repr__`, và `__eq__` cho bạn.", 
    question: "Phương thức nào sau đây KHÔNG được tự động tạo bởi @dataclass?", 
    options: ["__init__", "__repr__", "__eq__", "__str__"], 
    correct: 3, 
    explanation: "`@dataclass` tạo ra `__init__`, `__repr__`, `__eq__`, `__lt__`, v.v., nhưng nó không tạo ra `__str__`. Nó dựa vào `__repr__` để biểu diễn chuỗi."
  },
  { 
    title: "Type Hinting (Gợi ý kiểu dữ liệu)", 
    subtitle: "Bài 7 · Chất lượng mã nguồn", 
    minutes: 10, 
    description: "Type hints cải thiện khả năng đọc mã nguồn và cho phép các công cụ phân tích tĩnh (như mypy) bắt lỗi trước khi chạy, mà không ép buộc kiểu dữ liệu trong lúc chạy.", 
    code: `from typing import List, Optional\n\ndef find_user(users: List[str], name: str) -> Optional[str]:\n    for user in users:\n        if user == name:\n            return user\n    return None\n\nprint(find_user(["Alice", "Bob"], "Bob"))`, 
    output: "Bob", 
    concept: "Type hints (ví dụ: `name: str`, `-> int`) bị trình thông dịch Python bỏ qua trong lúc chạy, nhưng chúng vô cùng giá trị cho tính năng tự động hoàn thành của IDE và các công cụ kiểm tra kiểu tĩnh.", 
    question: "Type hints có ép buộc kiểm tra kiểu dữ liệu trong lúc chạy (runtime) trong Python không?", 
    options: ["Có, luôn luôn", "Không, chúng bị bỏ qua trong lúc chạy", "Chỉ trong Python 3.10+", "Chỉ khi bạn import 'strict'"], 
    correct: 1, 
    explanation: "Python vẫn là ngôn ngữ định kiểu động. Type hints chỉ dành riêng cho các công cụ của nhà phát triển (IDE, linters, mypy) và không ném ra lỗi trong lúc chạy nếu sai kiểu dữ liệu được truyền vào."
  },
  { 
    title: "Custom Exceptions (Ngoại lệ tùy chỉnh)", 
    subtitle: "Bài 8 · Độ tin cậy", 
    minutes: 10, 
    description: "Tạo các class ngoại lệ của riêng bạn để xử lý các lỗi cụ thể của miền (domain), giúp việc xử lý lỗi trở nên rõ ràng và dễ gỡ lỗi hơn.", 
    code: `class InsufficientFundsError(Exception):\n    pass\n\ndef withdraw(balance, amount):\n    if amount > balance:\n        raise InsufficientFundsError("Not enough money!")\n    return balance - amount\n\ntry:\n    withdraw(50, 100)\nexcept InsufficientFundsError as e:\n    print(f"Failed: {e}")`, 
    output: "Failed: Not enough money!", 
    concept: "Các custom exceptions nên kế thừa từ class `Exception` tích hợp sẵn của Python. Điều này cho phép bạn bắt các lỗi cụ thể ở cấp độ ứng dụng một cách riêng biệt so với các lỗi chung chung.", 
    question: "Một class custom exception nên kế thừa từ đâu?", 
    options: ["object", "BaseException", "Exception", "Error"], 
    correct: 2, 
    explanation: "Custom exceptions nên kế thừa từ `Exception` (hoặc một class con của nó). Việc kế thừa trực tiếp từ `BaseException` không được khuyến khích vì nó sẽ bắt cả các ngoại lệ thoát hệ thống như `KeyboardInterrupt`."
  },
  { 
    title: "Làm việc với JSON và APIs", 
    subtitle: "Bài 9 · Dữ liệu bên ngoài", 
    minutes: 12, 
    description: "Học cách phân tích cú pháp dữ liệu JSON và thực hiện các yêu cầu HTTP để tương tác với web APIs bằng cách sử dụng module `json` tích hợp sẵn của Python và thư viện `requests` phổ biến.", 
    code: `import json\n\ndata = '{"name": "Alice", "age": 30}'\nparsed = json.loads(data)\nprint(parsed['name'])\n\n# Back to string\nprint(json.dumps(parsed, indent=2))`, 
    output: "Alice\n{\n  \"name\": \"Alice\",\n  \"age\": 30\n}", 
    concept: "`json.loads()` phân tích cú pháp một chuỗi JSON thành một dictionary Python. `json.dumps()` chuyển đổi một dictionary Python trở lại thành một chuỗi JSON được định dạng.", 
    question: "Hàm nào chuyển đổi một chuỗi JSON thành một dictionary Python?", 
    options: ["json.load()", "json.loads()", "json.parse()", "json.to_dict()"], 
    correct: 1, 
    explanation: "`json.loads()` (load string) phân tích cú pháp một chuỗi được định dạng JSON. `json.load()` (không có 's') được sử dụng để đọc trực tiếp từ một đối tượng file."
  },
  { 
    title: "Biểu thức chính quy (Regular Expressions / Regex)", 
    subtitle: "Bài 10 · Xử lý văn bản", 
    minutes: 12, 
    description: "Module `re` cung cấp khả năng so khớp mẫu mạnh mẽ để tìm kiếm, trích xuất và thay thế văn bản.", 
    code: `import re\n\ntext = "Contact us at support@example.com or sales@test.org"\nemails = re.findall(r'[\\w.-]+@[\\w.-]+\\.\\w+', text)\nprint(emails)`, 
    output: "['support@example.com', 'sales@test.org']", 
    concept: "Biểu thức chính quy sử dụng cú pháp đặc biệt để định nghĩa các mẫu tìm kiếm. `re.findall()` trả về tất cả các kết quả khớp không chồng lấp của một mẫu trong một chuỗi dưới dạng một list.", 
    question: "Sự khác biệt giữa re.match() và re.search() là gì?", 
    options: ["Không có sự khác biệt", "match() kiểm tra toàn bộ chuỗi, search() kiểm tra phần đầu", "match() chỉ kiểm tra phần đầu của chuỗi, search() quét toàn bộ chuỗi", "search() nhanh hơn"], 
    correct: 2, 
    explanation: "`re.match()` chỉ tìm kiếm sự khớp ở ngay phần đầu của chuỗi, trong khi `re.search()` quét qua toàn bộ chuỗi để tìm vị trí đầu tiên mà mẫu khớp."
  },
  { 
    title: "Đi sâu vào Context Managers", 
    subtitle: "Bài 11 · Quản lý tài nguyên", 
    minutes: 10, 
    description: "Hiểu cách câu lệnh `with` hoạt động bên dưới bằng cách triển khai các phương thức `__enter__` và `__exit__`, hoặc bằng cách sử dụng `contextlib.contextmanager`.", 
    code: `from contextlib import contextmanager\n\n@contextmanager\ndef open_file(name):\n    f = open(name, 'w')\n    yield f\n    f.close()\n\nwith open_file('test.txt') as f:\n    f.write('Hello')\nprint('File safely closed')`, 
    output: "File safely closed", 
    concept: "Context managers đảm bảo các tài nguyên được cấp phát và giải phóng đúng cách. Mã trước `yield` đóng vai trò như `__enter__`, và mã sau `yield` đóng vai trò như `__exit__`.", 
    question: "Trong một context manager dựa trên generator, từ khóa nào phân tách mã thiết lập (setup) khỏi mã dọn dẹp (teardown)?", 
    options: ["return", "yield", "break", "pass"], 
    correct: 1, 
    explanation: "Trong một hàm được trang trí bởi `@contextmanager`, `yield` chuyển quyền điều khiển (và tài nguyên) cho khối `with`. Khi khối kết thúc, việc thực thi tiếp tục sau `yield` để thực hiện dọn dẹp."
  },
  { 
    title: "Modules và Thực thi", 
    subtitle: "Bài 12 · Cấu trúc dự án", 
    minutes: 8, 
    description: "Tìm hiểu cách Python xử lý việc thực thi module, mục đích của `__name__`, và cách cấu trúc mã nguồn để nó vừa có thể được import vừa có thể chạy như một script.", 
    code: `# In a file named my_script.py\ndef main():\n    print("Running as a script!")\n\nif __name__ == "__main__":\n    main()`, 
    output: "Running as a script!", 
    concept: "Khi một file Python được chạy trực tiếp, biến `__name__` của nó được đặt thành `'__main__'`. Khi nó được import, `__name__` được đặt thành tên file của module. Điều này ngăn chặn mã nguồn chạy khi được import.", 
    question: "Giá trị của __name__ là gì khi một file Python được import như một module?", 
    options: ["'__main__'", "'__import__'", "Tên của file (ví dụ: 'my_module')", "None"], 
    correct: 2, 
    explanation: "Khi một file được import, Python đặt biến `__name__` của nó thành tên của module (tên file không có phần mở rộng `.py`), chứ không phải `__main__`."
  },
];
