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

export const DsaLessons: Lesson[] = [
  {
    title: "Giới thiệu về Cấu trúc Dữ liệu & Giải thuật và Ký hiệu Big O",
    subtitle: "Nền tảng của Phần mềm Hiệu quả",
    minutes: 10,
    description: "Cấu trúc dữ liệu và giải thuật (DSA) là nền tảng cốt lõi của khoa học máy tính. Cấu trúc dữ liệu là định dạng chuyên biệt để tổ chức, xử lý, truy xuất và lưu trữ dữ liệu, trong khi giải thuật là một chuỗi hữu hạn các hướng dẫn chặt chẽ để giải quyết một vấn đề cụ thể. Khi phần mềm mở rộng quy mô, việc viết code chỉ để 'chạy được' là chưa đủ; nó phải hiệu quả. Ký hiệu Big O là ngôn ngữ toán học chúng ta dùng để mô tả sự hiệu quả này. Nó đo lường cách thời gian chạy (độ phức tạp thời gian) hoặc mức sử dụng bộ nhớ (độ phức tạp không gian) của một thuật toán tăng lên tương ứng với kích thước đầu vào (n), cho phép chúng ta đánh giá hiệu suất độc lập với phần cứng hoặc ngôn ngữ lập trình cụ thể.",
    code: `# Các ví dụ về Big O trong Python\n\n# O(1) - Thời gian hằng số\ndef get_first(items):\n    return items[0]\n\n# O(n) - Thời gian tuyến tính\ndef find_max(items):\n    max_val = items[0]\n    for item in items:\n        if item > max_val:\n            max_val = item\n    return max_val\n\n# O(n^2) - Thời gian bậc hai\ndef has_duplicate(items):\n    for i in range(len(items)):\n        for j in range(i + 1, len(items)):\n            if items[i] == items[j]:\n                return True\n    return False\n\n# Kiểm thử\nprint(get_first([10, 20, 30]))\nprint(find_max([5, 2, 9, 1, 7]))\nprint(has_duplicate([1, 2, 3, 4]))\nprint(has_duplicate([1, 2, 3, 1]))`,
    output: `10\n9\nFalse\nTrue`,
    concept: "Big O mô tả tốc độ tăng trưởng trong TRƯỜNG HỢP TỆ NHẤT. O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ). Khi chọn thuật toán, hãy luôn cân nhắc cả độ phức tạp thời gian (tốc độ) và độ phức tạp không gian (bộ nhớ).",
    question: "Độ phức tạp thời gian của việc duyệt qua một danh sách có n phần tử đúng một lần là gì?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    correct: 2,
    explanation: "Một vòng lặp đơn duyệt qua chính xác n phần tử sẽ thực hiện n phép toán, tạo ra độ phức tạp thời gian tuyến tính O(n)."
  },
  {
    title: "Đi sâu vào Danh sách (List) trong Python",
    subtitle: "Hiểu về Mảng động (Dynamic Arrays) bên dưới",
    minutes: 12,
    description: "Trong Python, `list` (danh sách) phổ biến không phải là danh sách liên kết truyền thống, mà là một mảng động được triển khai bằng C. Nó lưu trữ các khối bộ nhớ liền kề chứa các con trỏ trỏ đến các đối tượng thực tế. Kiến trúc này mang lại độ phức tạp thời gian O(1) cho việc truy cập theo chỉ mục và thêm phần tử vào cuối. Tuy nhiên, vì bộ nhớ là liền kề, việc chèn hoặc xóa phần tử ở đầu hoặc giữa đòi hỏi phải dịch chuyển tất cả các phần tử phía sau, dẫn đến độ phức tạp O(n). Hơn nữa, khi danh sách hết dung lượng được cấp phát, Python phải cấp phát một khối bộ nhớ lớn hơn và sao chép tất cả các phần tử hiện có — quá trình này khiến thao tác `append()` có độ phức tạp O(1) trung bình (amortized) thay vì O(1) tuyệt đối.",
    code: `# Các thao tác trên List và độ phức tạp của chúng\n\nnumbers = [10, 20, 30, 40, 50]\n\n# Các thao tác O(1)\nprint("Truy cập chỉ mục:", numbers[2])      # 30\nnumbers.append(60)                      # Thêm vào cuối\nprint("Sau khi append:", numbers)\n\n# Các thao tác O(n)\nnumbers.insert(0, 5)                    # Chèn vào đầu\nprint("Sau khi insert:", numbers)\nnumbers.remove(30)                      # Tìm và xóa\nprint("Sau khi remove:", numbers)\n\n# List comprehension - Chuẩn Python và nhanh\nsquares = [x**2 for x in range(1, 6)]\nprint("Bình phương:", squares)\n\n# Slicing (Cắt list) - tạo list mới O(k) với k là kích thước lát cắt\nprint("Lát cắt [1:4]:", numbers[1:4])`,
    output: `Truy cập chỉ mục: 30\nSau khi append: [10, 20, 30, 40, 50, 60]\nSau khi insert: [5, 10, 20, 30, 40, 50, 60]\nSau khi remove: [5, 10, 20, 40, 50, 60]\nBình phương: [1, 4, 9, 16, 25]\nLát cắt [1:4]: [10, 20, 40]`,
    concept: "List trong Python là MẢNG ĐỘNG. Khi hết chỗ, Python cấp phát khối lớn hơn và sao chép tất cả phần tử — đó là lý do append() là O(1) trung bình nhưng insert(0, x) là O(n). Để chèn vào đầu thường xuyên, hãy dùng `collections.deque`.",
    question: "Độ phức tạp thời gian của `list.insert(0, value)` trong Python là gì?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    correct: 2,
    explanation: "Việc chèn vào đầu đòi hỏi phải dịch chuyển tất cả các phần tử hiện có sang phải một vị trí, mất thời gian O(n) tỷ lệ thuận với độ dài của danh sách."
  },
  {
    title: "Chuỗi (String) và Các thuật toán xử lý Chuỗi",
    subtitle: "Tính bất biến và Xử lý văn bản",
    minutes: 10,
    description: "Chuỗi (String) trong Python là các dãy ký tự Unicode bất biến (immutable). Tính bất biến này là một lựa chọn thiết kế quan trọng: nó làm cho chuỗi có thể băm được (hashable, cho phép dùng làm khóa trong dictionary) và an toàn trong đa luồng (thread-safe), nhưng nó cũng có nghĩa là bất kỳ thao tác nào dường như sửa đổi chuỗi thực chất đều tạo ra và trả về một đối tượng chuỗi hoàn toàn mới trong bộ nhớ. Do đó, việc nối chuỗi ngây thơ trong vòng lặp (ví dụ: `s += char`) có thể dẫn đến sự suy giảm hiệu suất nghiêm trọng O(n²). Việc thành thạo các thuật toán chuỗi — như đếm tần suất, kiểm tra đối xứng (palindrome) và nối chuỗi hiệu quả — là nền tảng cho việc phân tích dữ liệu, xây dựng trình biên dịch và giải quyết phần lớn các bài toán phỏng vấn.",
    code: `# Các kỹ thuật thao tác chuỗi\n\ntext = "Hello, World!"\n\n# Các thao tác cơ bản\nprint("Viết hoa:", text.upper())\nprint("Tách chuỗi:", text.split(", "))\nprint("Thay thế:", text.replace("World", "Python"))\n\n# Đếm tần suất ký tự - O(n)\ndef char_frequency(s):\n    freq = {}\n    for char in s.lower():\n        if char.isalpha():\n            freq[char] = freq.get(char, 0) + 1\n    return freq\n\nprint("Tần suất:", char_frequency("hello"))\n\n# Kiểm tra đối xứng (Palindrome) - O(n)\ndef is_palindrome(s):\n    cleaned = ''.join(c.lower() for c in s if c.isalnum())\n    return cleaned == cleaned[::-1]\n\nprint("Racecar có đối xứng không:", is_palindrome("Racecar"))\nprint("Hello có đối xứng không:", is_palindrome("Hello"))`,
    output: `Viết hoa: HELLO, WORLD!\nTách chuỗi: ['Hello', 'World!']\nThay thế: Hello, Python!\nTần suất: {'h': 1, 'e': 1, 'l': 2, 'o': 1}\nRacecar có đối xứng không: True\nHello có đối xứng không: False`,
    concept: "Chuỗi là BẤT BIẾN trong Python — mọi sửa đổi đều tạo ra chuỗi mới. Để xây dựng chuỗi tăng dần, hãy dùng `\"\".join(list_of_strings)` với tổng độ phức tạp O(n), thay vì nối lặp lại gây ra O(n²).",
    question: "Tại sao `\"\".join(list)` được ưu tiên hơn `s += char` trong một vòng lặp?",
    options: [
      "Nó sử dụng ít bộ nhớ hơn",
      "Chuỗi là bất biến, nên += tạo ra chuỗi mới mỗi lần lặp, gây ra độ phức tạp O(n²)",
      "join() chỉ là một tối ưu hóa ở cấp độ C",
      "Không có sự khác biệt nào"
    ],
    correct: 1,
    explanation: "Vì chuỗi là bất biến, `s += char` tạo ra một đối tượng chuỗi mới ở mỗi vòng lặp, sao chép tất cả các ký tự trước đó. Điều này dẫn đến thời gian O(n²). `join()` xây dựng kết quả chỉ trong một lần duyệt — O(n)."
  },
  {
    title: "Danh sách liên kết (Linked Lists)",
    subtitle: "Dữ liệu tuần tự dựa trên Node",
    minutes: 15,
    description: "Danh sách liên kết là một cấu trúc dữ liệu tuyến tính cơ bản bao gồm một chuỗi các node, trong đó mỗi node chứa dữ liệu và một tham chiếu (con trỏ) đến node tiếp theo trong chuỗi. Không giống như mảng, các phần tử của danh sách liên kết không được lưu trữ ở các vị trí bộ nhớ liền kề. Sự tách biệt giữa thứ tự logic và bố cục vật lý này có nghĩa là mặc dù chúng ta mất đi khả năng truy cập ngẫu nhiên O(1), chúng ta lại có được khả năng chèn hoặc xóa các phần tử tại các vị trí đã biết trong thời gian O(1) mà không cần dịch chuyển các phần tử xung quanh. Danh sách liên kết đơn là nền tảng để hiểu các cấu trúc phức tạp hơn như cây và đồ thị, và chúng được sử dụng rộng rãi trong quản lý bộ nhớ, cơ chế undo và xử lý xung đột trong bảng băm.",
    code: `class Node:\n    def __init__(self, data):\n        self.data = data\n        self.next = None\n\nclass LinkedList:\n    def __init__(td):\n        self.head = None\n    \n    def append(self, data):\n        \"\"\"Thêm vào cuối - O(n) nếu không có con trỏ đuôi\"\"\"\n        new_node = Node(data)\n        if not self.head:\n            self.head = new_node\n            return\n        current = self.head\n        while current.next:\n            current = current.next\n        current.next = new_node\n    \n    def prepend(self, data):\n        \"\"\"Thêm vào đầu - O(1)\"\"\"\n        new_node = Node(data)\n        new_node.next = self.head\n        self.head = new_node\n    \n    def display(self):\n        elements = []\n        current = self.head\n        while current:\n            elements.append(str(current.data))\n            current = current.next\n        print(" -> ".join(elements))\n\n# Sử dụng\nll = LinkedList()\nll.append(10)\nll.append(20)\nll.prepend(5)\nll.append(30)\nll.display()`,
    output: `5 -> 10 -> 20 -> 30`,
    concept: "Danh sách liên kết đánh đổi khả năng truy cập ngẫu nhiên O(1) (mà mảng có) để lấy khả năng chèn/xóa O(1) tại các vị trí đã biết. Chúng lý tưởng để triển khai hàng đợi, cơ chế undo, hoặc khi kích thước không xác định. Trong Python, hãy dùng `collections.deque` cho danh sách liên kết đôi.",
    question: "Độ phức tạp thời gian của việc chèn vào ĐẦU (HEAD) của một danh sách liên kết đơn là gì?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    correct: 0,
    explanation: "Việc chèn vào đầu chỉ yêu cầu tạo một node mới và cập nhật hai con trỏ (con trỏ next của node mới và head của danh sách), bất kể kích thước danh sách — thời gian hằng số O(1)."
  },
  {
    title: "Ngăn xếp (Stacks) và Hàng đợi (Queues)",
    subtitle: "Các kiểu dữ liệu trừu tượng để xử lý theo thứ tự",
    minutes: 12,
    description: "Stacks và Queues là các Kiểu dữ liệu Trừu tượng (ADT) định nghĩa một giao thức cụ thể về cách dữ liệu được thêm vào và loại bỏ, hạn chế quyền truy cập chỉ ở một hoặc hai đầu của tập hợp. Ngăn xếp (Stack) hoạt động theo nguyên tắc Vào sau Ra trước (LIFO), làm cho nó trở thành mô hình hoàn hảo để theo dõi ngữ cảnh thực thi (call stack), phân tích cú pháp các cấu trúc lồng nhau và triển khai chức năng undo/redo. Hàng đợi (Queue) hoạt động theo nguyên tắc Vào trước Ra trước (FIFO), mô phỏng các hàng đợi trong thế giới thực và đóng vai trò là xương sống cho thuật toán tìm kiếm theo chiều rộng (BFS), lập lịch tác vụ và bộ đệm tin nhắn không đồng bộ trong thiết kế hệ thống.",
    code: `# Triển khai Stack sử dụng list trong Python\nclass Stack:\n    def __init__(self):\n        self.items = []\n    \n    def push(self, item):     # O(1)\n        self.items.append(item)\n    \n    def pop(self):            # O(1)\n        if self.is_empty():\n            raise IndexError("Stack rỗng")\n        return self.items.pop()\n    \n    def peek(self):           # O(1)\n        return self.items[-1]\n    \n    def is_empty(self):\n        return len(self.items) == 0\n\n# Ứng dụng thực tế: Kiểm tra dấu ngoặc cân bằng\ndef is_balanced(expression):\n    stack = Stack()\n    mapping = {')': '(', ']': '[', '}': '{'}\n    \n    for char in expression:\n        if char in "([{":\n            stack.push(char)\n        elif char in mapping:\n            if stack.is_empty() or stack.pop() != mapping[char]:\n                return False\n    return stack.is_empty()\n\nprint(is_balanced("{[()()]}"))\nprint(is_balanced("{[(])}"))\nprint(is_balanced("((()))"))`,
    output: `True\nFalse\nTrue`,
    concept: "Stack dùng cho: theo dõi lệnh gọi hàm, undo/redo, phân tích cú pháp, quay lui (backtracking). Queue dùng cho: BFS, lập lịch tác vụ, hàng đợi in, bộ đệm. Trong Python, hãy dùng `collections.deque` cho cả hai — nó cung cấp các thao tác O(1) ở cả hai đầu.",
    question: "Bạn sẽ sử dụng cấu trúc dữ liệu nào để triển khai tính năng \"Undo\" (Hoàn tác) trong trình soạn thảo văn bản?",
    options: ["Queue", "Stack", "Linked List", "Hash Table"],
    correct: 1,
    explanation: "Undo yêu cầu hành vi LIFO — hành động gần đây nhất phải được hoàn tác đầu tiên. Stack cung cấp điều này một cách tự nhiên với push() cho hành động mới và pop() để hoàn tác."
  },
  {
    title: "Bảng băm (Hash Tables) và Từ điển (Dictionaries)",
    subtitle: "Sức mạnh của việc tra cứu trung bình O(1)",
    minutes: 15,
    description: "Bảng băm là cấu trúc dữ liệu quan trọng nhất trong máy tính hiện đại, là nền tảng cho các kiểu `dict` và `set` trong Python. Nó hoạt động bằng cách đưa một khóa (key) qua một hàm băm (hash function) để tính toán một chỉ số nguyên, chỉ số này ánh xạ trực tiếp đến một vị trí trong mảng cơ sở. Điều này cho phép độ phức tạp thời gian trung bình O(1) cho các thao tác chèn, xóa và tra cứu. Thách thức chính trong thiết kế bảng băm là xử lý 'xung đột' (collisions) — khi hai khóa khác nhau tạo ra cùng một chỉ số băm. Python giải quyết vấn đề này một cách thanh lịch bằng cách sử dụng địa chỉ mở (open addressing) với dò tìm giả ngẫu nhiên, đảm bảo hiệu suất cao ngay cả khi bảng bị lấp đầy.",
    code: `# Khái niệm bảng băm sử dụng dict trong Python\n# Trung bình O(1) cho get, set, delete\n\n# Bài toán kinh điển: Two Sum sử dụng bảng băm\ndef two_sum(nums, target):\n    \"\"\"Tìm hai số có tổng bằng target.\n    Trả về chỉ số của chúng. Thời gian O(n), không gian O(n).\"\"\"\n    seen = {}  # value -> index\n    for i, num in enumerate(nums):\n        complement = target - num\n        if complement in seen:\n            return [seen[complement], i]\n        seen[num] = i\n    return []\n\nprint(two_sum([2, 7, 11, 15], 9))\nprint(two_sum([3, 2, 4], 6))\n\n# Đếm ký tự - mẫu phổ biến nhất\ndef most_common_char(s):\n    freq = {}\n    for char in s:\n        freq[char] = freq.get(char, 0) + 1\n    return max(freq, key=freq.get)\n\nprint("Ký tự phổ biến nhất trong 'hello':", most_common_char("hello"))\n\n# Minh họa xử lý xung đột\nprint("Hash của 'apple':", hash("apple") % 10)\nprint("Hash của 'banana':", hash("banana") % 10)`,
    output: `[0, 1]\n[1, 2]\nKý tự phổ biến nhất trong 'hello': l\nHash của 'apple': 4\nHash của 'banana': 1`,
    concept: "Bảng băm đạt được trung bình O(1) bằng cách tính toán chỉ số trực tiếp từ khóa qua hàm băm. XUNG ĐỘT (các khóa khác nhau băm ra cùng chỉ số) được xử lý bằng chaining hoặc open addressing. Dict của Python dùng open addressing với probing. Trường hợp tệ nhất là O(n) khi có nhiều xung đột.",
    question: "Độ phức tạp thời gian trung bình của việc tra cứu một khóa trong dictionary của Python là gì?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    correct: 0,
    explanation: "Dictionary của Python sử dụng bảng băm. Hàm băm tính toán chỉ số trực tiếp từ khóa, mang lại thời gian tra cứu trung bình O(1). Trường hợp tệ nhất là O(n) khi xảy ra xung đột băm, nhưng điều này rất hiếm trong thực tế."
  },
  {
    title: "Đệ quy (Recursion)",
    subtitle: "Giải quyết vấn đề bằng cách tự tham chiếu",
    minutes: 15,
    description: "Đệ quy là một mô hình giải quyết vấn đề mạnh mẽ, trong đó một hàm giải quyết một vấn đề bằng cách gọi chính nó trên một phiên bản nhỏ hơn, đơn giản hơn của cùng vấn đề đó. Nó là sự thể hiện lập trình của quy nạp toán học. Mọi hàm đệ quy được thiết kế tốt phải có hai thành phần quan trọng: một trường hợp cơ sở (base case) để dừng đệ quy và ngăn chặn vòng lặp vô hạn, và một trường hợp đệ quy (recursive case) thay đổi trạng thái và tiến dần về phía trường hợp cơ sở đó. Mặc dù đệ quy thường tạo ra mã nguồn thanh lịch, dễ đọc cho các bài toán duyệt cây và chia để trị, nó dựa vào ngăn xếp lệnh gọi (call stack) của hệ thống, khiến nó dễ bị lỗi tràn ngăn xếp (stack overflow) và tốn kém chi phí nếu không được tối ưu hóa bằng các kỹ thuật như ghi nhớ (memoization) hoặc chuyển đổi sang vòng lặp.",
    code: `# Các ví dụ đệ quy kinh điển\n\n# Giai thừa: n! = n * (n-1)!\ndef factorial(n):\n    if n <= 1:           # Trường hợp cơ sở\n        return 1\n    return n * factorial(n - 1)  # Trường hợp đệ quy\n\nprint("5! =", factorial(5))\n\n# Fibonacci: fib(n) = fib(n-1) + fib(n-2)\ndef fibonacci(n):\n    if n <= 1:\n        return n\n    return fibonacci(n - 1) + fibonacci(n - 2)\n\nprint("Fib(10):", fibonacci(10))\n\n# Tổng của list bằng đệ quy\ndef list_sum(lst):\n    if not lst:          # Trường hợp cơ sở: list rỗng\n        return 0\n    return lst[0] + list_sum(lst[1:])  # Trường hợp đệ quy\n\nprint("Tổng [1,2,3,4,5]:", list_sum([1, 2, 3, 4, 5]))\n\n# Hàm lũy thừa: x^n\ndef power(x, n):\n    if n == 0:\n        return 1\n    if n % 2 == 0:\n        half = power(x, n // 2)\n        return half * half\n    return x * power(x, n - 1)\n\nprint("2^10 =", power(2, 10))`,
    output: `5! = 120\nFib(10): 55\nTổng [1,2,3,4,5]: 15\n2^10 = 1024`,
    concept: "Mọi lệnh gọi đệ quy đều thêm một khung (frame) vào NGĂN XẾP LỆNH GỌI. Quá nhiều lệnh gọi đệ quy gây ra StackOverflow. Giới hạn đệ quy mặc định của Python là 1000. Đối với đệ quy cần hiệu suất cao, hãy sử dụng GHI NHỚ (memoization) hoặc chuyển đổi sang vòng lặp.",
    question: "Mọi hàm đệ quy BẮT BUỘC phải có hai thành phần nào?",
    options: [
      "Một vòng lặp và một bộ đếm",
      "Một trường hợp cơ sở và một trường hợp đệ quy",
      "Một câu lệnh return và một câu lệnh print",
      "Một class và một instance"
    ],
    correct: 1,
    explanation: "Trường hợp cơ sở dừng đệ quy (ngăn vòng lặp vô hạn), và trường hợp đệ quy chia nhỏ vấn đề thành các bài toán con nhỏ hơn, tạo ra tiến trình hướng tới trường hợp cơ sở."
  },
  {
    title: "Các thuật toán Sắp xếp (Sorting)",
    subtitle: "Tổ chức dữ liệu để truy xuất tối ưu",
    minutes: 20,
    description: "Sắp xếp là một thao tác nền tảng trong khoa học máy tính, vì dữ liệu được tổ chức sẽ tăng tốc độ đáng kể cho các thao tác tiếp theo như tìm kiếm và trộn. Các thuật toán sắp xếp khác nhau đại diện cho các triết lý thuật toán khác nhau. Bubble Sort trực quan nhưng chậm O(n²). Merge Sort sử dụng chiến lược 'chia để trị', đảm bảo hiệu suất O(n log n) bằng cách đệ quy chia nhỏ và trộn, mặc dù nó yêu cầu không gian phụ trợ O(n). Quick Sort cũng là chia để trị nhưng sắp xếp tại chỗ (in-place), làm cho nó nhanh hơn trung bình, mặc dù nó suy biến thành O(n²) trên dữ liệu đã sắp xếp nếu không có ngẫu nhiên hóa. Hiểu những sự đánh đổi này là điều cần thiết để chọn đúng công cụ hoặc đánh giá cao lý do tại sao hàm `sorted()` tích hợp sẵn của Python sử dụng thuật toán Timsort lai, được tối ưu hóa cao.",
    code: `# Bubble Sort - Trường hợp tệ nhất O(n^2)\ndef bubble_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        for j in range(0, n - i - 1):\n            if arr[j] > arr[j + 1]:\n                arr[j], arr[j + 1] = arr[j + 1], arr[j]\n    return arr\n\n# Merge Sort - Đảm bảo O(n log n)\ndef merge_sort(arr):\n    if len(arr) <= 1:\n        return arr\n    mid = len(arr) // 2\n    left = merge_sort(arr[:mid])\n    right = merge_sort(arr[mid:])\n    \n    # Trộn hai nửa đã sắp xếp\n    result = []\n    i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            result.append(left[i])\n            i += 1\n        else:\n            result.append(right[j])\n            j += 1\n    result.extend(left[i:])\n    result.extend(right[j:])\n    return result\n\n# Quick Sort - Trung bình O(n log n)\ndef quick_sort(arr):\n    if len(arr) <= 1:\n        return arr\n    pivot = arr[len(arr) // 2]\n    left = [x for x in arr if x < pivot]\n    middle = [x for x in arr if x == pivot]\n    right = [x for x in arr if x > pivot]\n    return quick_sort(left) + middle + quick_sort(right)\n\ndata = [64, 34, 25, 12, 22, 11, 90]\nprint("Bubble:", bubble_sort(data.copy()))\nprint("Merge:", merge_sort(data))\nprint("Quick:", quick_sort(data))`,
    output: `Bubble: [11, 12, 22, 25, 34, 64, 90]\nMerge: [11, 12, 22, 25, 34, 64, 90]\nQuick: [11, 12, 22, 25, 34, 64, 90]`,
    concept: "Sắp xếp dựa trên so sánh có giới hạn lý thuyết thấp nhất là O(n log n). Hàm sorted() tích hợp của Python sử dụng TIMSORT — một dạng lai của merge sort và insertion sort, có trường hợp tệ nhất là O(n log n) và tận dụng thứ tự sẵn có trong dữ liệu. Luôn ưu tiên sắp xếp tích hợp sẵn trong sản phẩm.",
    question: "Độ phức tạp thời gian của Merge Sort trong trường hợp tệ nhất là gì?",
    options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
    correct: 1,
    explanation: "Merge Sort luôn chia mảng làm đôi (log n cấp độ) và trộn trong thời gian tuyến tính (n), mang lại O(n log n) trong MỌI trường hợp — tốt nhất, trung bình và tệ nhất."
  },
  {
    title: "Các thuật toán Tìm kiếm (Searching)",
    subtitle: "Tìm kiếm hiệu quả trong tập dữ liệu lớn",
    minutes: 12,
    description: "Tìm kiếm là quá trình định vị một giá trị mục tiêu cụ thể trong một tập hợp dữ liệu. Cách tiếp cận ngây thơ, Tìm kiếm tuyến tính (Linear Search), kiểm tra từng phần tử tuần tự, tạo ra độ phức tạp thời gian O(n). Tuy nhiên, nếu dữ liệu đã được sắp xếp, chúng ta có thể tận dụng thuật toán Tìm kiếm nhị phân (Binary Search). Binary Search hoạt động theo nguyên tắc 'chia để trị', liên tục so sánh mục tiêu với phần tử ở giữa và loại bỏ một nửa không gian tìm kiếm còn lại. Sự giảm thiểu theo hàm logarit này có nghĩa là ngay cả trong tập dữ liệu 4 tỷ phần tử, mục tiêu có thể được tìm thấy trong 32 lần so sánh hoặc ít hơn, làm cho nó trở thành một trong những thuật toán mạnh mẽ và được sử dụng rộng rãi nhất trong lập chỉ mục cơ sở dữ liệu và thiết kế hệ thống.",
    code: `# Linear Search - O(n)\ndef linear_search(arr, target):\n    for i, val in enumerate(arr):\n        if val == target:\n            return i\n    return -1\n\n# Binary Search - O(log n) - yêu cầu mảng ĐÃ SẮP XẾP\ndef binary_search(arr, target):\n    left, right = 0, len(arr) - 1\n    \n    while left <= right:\n        mid = (left + right) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            left = mid + 1\n        else:\n            right = mid - 1\n    return -1\n\n# Binary Search đệ quy\ndef binary_search_rec(arr, target, left, right):\n    if left > right:\n        return -1\n    mid = (left + right) // 2\n    if arr[mid] == target:\n        return mid\n    elif arr[mid] < target:\n        return binary_search_rec(arr, target, mid + 1, right)\n    else:\n        return binary_search_rec(arr, target, left, mid - 1)\n\nsorted_data = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]\nprint("Linear search cho 23:", linear_search(sorted_data, 23))\nprint("Binary search cho 23:", binary_search(sorted_data, 23))\nprint("Binary search cho 99:", binary_search(sorted_data, 99))\n\n# Module tích hợp sẵn của Python: bisect\nimport bisect\nprint("bisect_left cho 23:", bisect.bisect_left(sorted_data, 23))`,
    output: `Linear search cho 23: 5\nBinary search cho 23: 5\nBinary search cho 99: -1\nbisect_left cho 23: 5`,
    concept: "Binary search yêu cầu một mảng ĐÃ SẮP XẾP. Mỗi lần lặp loại bỏ một nửa số phần tử còn lại. Với n phần tử, bạn cần tối đa log₂(n) lần so sánh. Với 1 tỷ phần tử, chỉ cần ~30 lần! Module `bisect` của Python cung cấp tìm kiếm nhị phân được tối ưu hóa.",
    question: "Tìm kiếm nhị phân cần tối đa bao nhiêu lần so sánh trong trường hợp tệ nhất cho 1.024 phần tử?",
    options: ["10", "32", "512", "1.024"],
    correct: 0,
    explanation: "Tìm kiếm nhị phân chia đôi không gian tìm kiếm ở mỗi bước. log₂(1024) = 10, nên cần tối đa 10 lần so sánh. Đây là lý do tại sao binary search lại mạnh mẽ đến vậy — ngay cả với các tập dữ liệu khổng lồ."
  },
  {
    title: "Cây (Trees) và Cây tìm kiếm nhị phân (BST)",
    subtitle: "Dữ liệu phân cấp và các thao tác Logarit",
    minutes: 20,
    description: "Cây là cấu trúc dữ liệu phi tuyến tính, phân cấp bao gồm các node được kết nối bởi các cạnh, bắt đầu từ một node gốc (root) duy nhất. Chúng là lựa chọn tự nhiên để biểu diễn các mối quan hệ phân cấp, chẳng hạn như hệ thống tệp, sơ đồ tổ chức và cấu trúc DOM. Cây tìm kiếm nhị phân (BST) là một loại cây chuyên biệt thực thi một bất biến thức nghiêm ngặt: đối với bất kỳ node nào, tất cả các giá trị trong cây con bên trái đều nhỏ hơn, và tất cả các giá trị trong cây con bên phải đều lớn hơn. Thuộc tính này cho phép các thao tác tìm kiếm, chèn và xóa hiệu quả cao O(log n). Tuy nhiên, nếu dữ liệu được chèn theo thứ tự đã sắp xếp, BST có thể thoái hóa thành một danh sách liên kết với hiệu suất O(n), đó là lý do tại sao các hệ thống sản xuất dựa vào các biến thể tự cân bằng như cây AVL hoặc cây Đỏ-Đen.",
    code: `class TreeNode:\n    def __init__(self, val):\n        self.val = val\n        self.left = None\n        self.right = None\n\nclass BST:\n    def __init__(self):\n        self.root = None\n    \n    def insert(self, val):\n        self.root = self._insert_rec(self.root, val)\n    \n    def _insert_rec(self, node, val):\n        if not node:\n            return TreeNode(val)\n        if val < node.val:\n            node.left = self._insert_rec(node.left, val)\n        else:\n            node.right = self._insert_rec(node.right, val)\n        return node\n    \n    def search(self, val):\n        return self._search_rec(self.root, val)\n    \n    def _search_rec(self, node, val):\n        if not node or node.val == val:\n            return node\n        if val < node.val:\n            return self._search_rec(node.left, val)\n        return self._search_rec(node.right, val)\n    \n    def inorder(self, node="default"):\n        \"\"\"Trái, Gốc, Phải - cho ra thứ tự đã sắp xếp\"\"\"\n        if node == "default":\n            node = self.root\n        if node:\n            self.inorder(node.left)\n            print(node.val, end=" ")\n            self.inorder(node.right)\n\n# Xây dựng một BST\ntree = BST()\nfor val in [50, 30, 70, 20, 40, 60, 80]:\n    tree.insert(val)\n\nprint("Duyệt trung thứ tự (đã sắp xếp):")\ntree.inorder()\nprint()\nprint("Tìm 40:", "Found" if tree.search(40) else "Not found")\nprint("Tìm 99:", "Found" if tree.search(99) else "Not found")`,
    output: `Duyệt trung thứ tự (đã sắp xếp):\n20 30 40 50 60 70 80 \nTìm 40: Found\nTìm 99: Not found`,
    concept: "Các thao tác trên BST có trung bình O(log n) nhưng trường hợp tệ nhất là O(n) (khi cây thoái hóa thành danh sách liên kết). Các cây TỰ CÂN BẰNG như AVL hoặc Red-Black đảm bảo O(log n) bằng cách tự động cân bằng lại. Duyệt trung thứ tự (Inorder) của BST luôn cho ra đầu ra đã sắp xếp.",
    question: "Phương pháp duyệt nào của Cây tìm kiếm nhị phân tạo ra các giá trị theo thứ tự đã sắp xếp?",
    options: ["Preorder (Trước)", "Inorder (Giữa)", "Postorder (Sau)", "Level-order (Theo tầng)"],
    correct: 1,
    explanation: "Duyệt Inorder truy cập theo thứ tự Trái → Gốc → Phải. Vì trong BST tất cả các hậu duệ bên trái đều nhỏ hơn và bên phải đều lớn hơn, điều này tự nhiên tạo ra các giá trị theo thứ tự tăng dần."
  },
  {
    title: "Đống (Heaps) và Hàng đợi ưu tiên (Priority Queues)",
    subtitle: "Truy xuất phần tử cực trị hiệu quả",
    minutes: 15,
    description: "Heap là một cấu trúc dữ liệu dựa trên cây chuyên biệt thỏa mãn 'tính chất của đống': trong min-heap, mọi node cha đều nhỏ hơn hoặc bằng các node con của nó, đảm bảo rằng phần tử nhỏ nhất luôn nằm ở gốc. Mặc dù về mặt khái niệm là một cây, heap hầu như luôn được triển khai dưới dạng mảng phẳng, sử dụng số học đơn giản (node tại chỉ số `i` có các con tại `2i+1` và `2i+2`) để điều hướng cấu trúc. Điều này làm cho chúng cực kỳ hiệu quả về bộ nhớ. Heap là cách triển khai xác định của Hàng đợi ưu tiên, cho phép truy cập O(1) vào phần tử có ưu tiên cao nhất và chèn O(log n), làm cho chúng không thể thiếu cho các thuật toán như đường đi ngắn nhất Dijkstra, mã hóa Huffman và trộn nhiều luồng dữ liệu đã sắp xếp.",
    code: `import heapq\n\n# Module heapq của Python triển khai một MIN-HEAP\n\n# Các thao tác heap cơ bản\nheap = []\nheapq.heappush(heap, 5)\nheapq.heappush(heap, 2)\nheapq.heappush(heap, 8)\nheapq.heappush(heap, 1)\n\nprint("Heap:", heap)\nprint("Nhỏ nhất:", heap[0])\nprint("Đã pop:", heapq.heappop(heap))\nprint("Sau khi pop:", heap)\n\n# Chuyển đổi list thành heap trong O(n)\nnumbers = [9, 4, 7, 1, 8, 3, 6]\nheapq.heapify(numbers)\nprint("Đã heapify:", numbers)\n\n# Ứng dụng thực tế: Tìm k phần tử lớn nhất/nhỏ nhất\ndata = [23, 1, 65, 99, 4, 12, 78, 34]\nprint("3 lớn nhất:", heapq.nlargest(3, data))\nprint("3 nhỏ nhất:", heapq.nsmallest(3, data))\n\n# Ứng dụng thực tế: Trộn các list đã sắp xếp\nlist1 = [1, 4, 7]\nlist2 = [2, 5, 8]\nlist3 = [3, 6, 9]\nmerged = list(heapq.merge(list1, list2, list3))\nprint("Đã trộn:", merged)`,
    output: `Heap: [1, 2, 8, 5]\nNhỏ nhất: 1\nĐã pop: 1\nSau khi pop: [2, 5, 8]\nĐã heapify: [1, 4, 3, 9, 8, 7, 6]\n3 lớn nhất: [99, 78, 65]\n3 nhỏ nhất: [1, 4, 12]\nĐã trộn: [1, 2, 3, 4, 5, 6, 7, 8, 9]`,
    concept: "Heap được lưu trữ dưới dạng MẢNG sử dụng công thức: các con của chỉ số i nằm ở 2i+1 và 2i+2. Các trường hợp sử dụng: Đường đi ngắn nhất Dijkstra, lập lịch tác vụ theo ưu tiên, tìm phần tử lớn thứ k, trộn k list đã sắp xếp. Để có MAX-HEAP trong Python, hãy đảo dấu giá trị trước khi push.",
    question: "Độ phức tạp thời gian của việc chèn một phần tử vào heap là gì?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    correct: 1,
    explanation: "Việc chèn thêm phần tử vào cuối và 'nổi lên' (bubble up) để khôi phục tính chất của heap. Trong trường hợp tệ nhất, nó di chuyển lên log n cấp độ, mang lại độ phức tạp thời gian O(log n)."
  },
  {
    title: "Đồ thị (Graphs) và Các thuật toán duyệt",
    subtitle: "Mô hình hóa các mối quan hệ phức tạp",
    minutes: 20,
    description: "Đồ thị là cấu trúc dữ liệu tổng quát và linh hoạt nhất, bao gồm các đỉnh (vertices/nodes) được kết nối bởi các cạnh (edges). Chúng là nền tảng toán học để mô hình hóa các mạng lưới trong thế giới thực: kết nối mạng xã hội, bản đồ đường đi, liên kết trang web và giải quyết phụ thuộc. Đồ thị có thể có hướng hoặc vô hướng, có trọng số hoặc không trọng số. Để trích xuất thông tin từ đồ thị, chúng ta sử dụng các thuật toán duyệt. Tìm kiếm theo chiều rộng (BFS) khám phá ra ngoài theo từng cấp độ bằng cách sử dụng hàng đợi, đảm bảo đường đi ngắn nhất trong đồ thị không trọng số. Tìm kiếm theo chiều sâu (DFS) lao sâu hết mức có thể dọc theo mỗi nhánh bằng cách sử dụng ngăn xếp hoặc đệ quy, làm cho nó lý tưởng cho việc sắp xếp tô-pô, phát hiện chu trình và giải mê cung.",
    code: `from collections import deque\n\n# Đồ thị được biểu diễn dưới dạng danh sách kề\ngraph = {\n    'A': ['B', 'C'],\n    'B': ['A', 'D', 'E'],\n    'C': ['A', 'F'],\n    'D': ['B'],\n    'E': ['B', 'F'],\n    'F': ['C', 'E']\n}\n\n# BFS - Tìm kiếm theo chiều rộng (sử dụng queue)\n# Tìm đường đi ngắn nhất trong đồ thị không trọng số\ndef bfs(graph, start):\n    visited = set([start])\n    queue = deque([start])\n    order = []\n    \n    while queue:\n        node = queue.popleft()\n        order.append(node)\n        for neighbor in graph[node]:\n            if neighbor not in visited:\n                visited.add(neighbor)\n                queue.append(neighbor)\n    return order\n\n# DFS - Tìm kiếm theo chiều sâu (sử dụng đệ quy/stack)\ndef dfs(graph, start, visited=None):\n    if visited is None:\n        visited = set()\n    visited.add(start)\n    order = [start]\n    for neighbor in graph[start]:\n        if neighbor not in visited:\n            order.extend(dfs(graph, neighbor, visited))\n    return order\n\nprint("BFS từ A:", bfs(graph, 'A'))\nprint("DFS từ A:", dfs(graph, 'A'))\n\n# Đường đi ngắn nhất sử dụng BFS\ndef shortest_path(graph, start, end):\n    queue = deque([(start, [start])])\n    visited = {start}\n    while queue:\n        node, path = queue.popleft()\n        if node == end:\n            return path\n        for neighbor in graph[node]:\n            if neighbor not in visited:\n                visited.add(neighbor)\n                queue.append((neighbor, path + [neighbor]))\n    return None\n\nprint("Đường ngắn nhất từ A đến F:", shortest_path(graph, 'A', 'F'))`,
    output: `BFS từ A: ['A', 'B', 'C', 'D', 'E', 'F']\nDFS từ A: ['A', 'B', 'D', 'E', 'F', 'C']\nĐường ngắn nhất từ A đến F: ['A', 'C', 'F']`,
    concept: "BFS khám phá các láng giềng trước (theo từng cấp độ) sử dụng QUEUE — tuyệt vời cho đường đi ngắn nhất. DFS khám phá sâu nhất có thể sử dụng STACK/đệ quy — tuyệt vời để phát hiện chu trình, sắp xếp tô-pô. Cả hai đều có độ phức tạp O(V + E) với V = số đỉnh, E = số cạnh.",
    question: "Thuật toán duyệt nào tìm ra đường đi ngắn nhất trong một đồ thị không trọng số?",
    options: ["DFS", "BFS", "Cả hai đều tìm được đường đi ngắn nhất", "Không thuật toán nào tìm được"],
    correct: 1,
    explanation: "BFS khám phá các node theo từng cấp độ, vì vậy lần đầu tiên nó chạm tới một node, nó đã tìm thấy đường đi ngắn nhất (về số lượng cạnh). DFS có thể tìm thấy một đường đi dài hơn trước."
  },
  {
    title: "Giới thiệu về Quy hoạch động (Dynamic Programming)",
    subtitle: "Tối ưu hóa thông qua Ghi nhớ (Memoization)",
    minutes: 20,
    description: "Quy hoạch động (DP) là một kỹ thuật thuật toán mạnh mẽ để giải quyết các bài toán tối ưu hóa phức tạp bằng cách chia nhỏ chúng thành các bài toán con chồng chéo đơn giản hơn và lưu trữ lời giải của chúng để tránh tính toán lại. Không giống như chia để trị tiêu chuẩn, DP nhận ra rằng đệ quy ngây thơ thường tính toán lại cùng một bài toán con theo cấp số nhân. DP giải quyết vấn đề này bằng cách lưu trữ (cache) kết quả của các bài toán con này để mỗi bài toán chỉ được tính toán một lần. Điều này có thể được triển khai theo hướng từ trên xuống thông qua 'ghi nhớ' (memoization: đệ quy + bộ nhớ cache) hoặc từ dưới lên thông qua 'bảng' (tabulation: xây dựng bảng lặp). DP là giải pháp xác định cho các bài toán thể hiện cấu trúc con tối ưu, chẳng hạn như bài toán cái túi (Knapsack), dãy con chung dài nhất và khoảng cách chỉnh sửa.",
    code: `# Bài toán: Fibonacci - ngây thơ so với DP\n\n# Đệ quy ngây thơ - O(2^n) - QUÁ CHẬM với n lớn\ndef fib_naive(n):\n    if n <= 1:\n        return n\n    return fib_naive(n - 1) + fib_naive(n - 2)\n\n# Top-Down DP (Memoization) - O(n)\ndef fib_memo(n, memo={}):\n    if n in memo:\n        return memo[n]\n    if n <= 1:\n        return n\n    memo[n] = fib_memo(n - 1, memo) + fib_memo(n - 2, memo)\n    return memo[n]\n\n# Bottom-Up DP (Tabulation) - Thời gian O(n), không gian O(1)\ndef fib_tab(n):\n    if n <= 1:\n        return n\n    prev2, prev1 = 0, 1\n    for _ in range(2, n + 1):\n        curr = prev1 + prev2\n        prev2 = prev1\n        prev1 = curr\n    return prev1\n\nprint("Fib(10) ngây thơ:", fib_naive(10))\nprint("Fib(10) memo:", fib_memo(10))\nprint("Fib(10) tab:", fib_tab(10))\nprint("Fib(50) tab:", fib_tab(50))  # Sẽ không thể với cách ngây thơ\n\n# DP kinh điển: Leo cầu thang\ndef climb_stairs(n):\n    \"\"\"Có bao nhiêu cách để leo n bậc thang (mỗi lần 1 hoặc 2 bậc)?\"\"\"\n    if n <= 2:\n        return n\n    dp = [0] * (n + 1)\n    dp[1], dp[2] = 1, 2\n    for i in range(3, n + 1):\n        dp[i] = dp[i - 1] + dp[i - 2]\n    return dp[n]\n\nprint("Số cách leo 5 bậc thang:", climb_stairs(5))`,
    output: `Fib(10) ngây thơ: 55\nFib(10) memo: 55\nFib(10) tab: 55\nFib(50) tab: 12586269025\nSố cách leo 5 bậc thang: 8`,
    concept: "DP có hai yêu cầu: CÁC BÀI TOÁN CON CHỒNG CHÉO (cùng một bài toán con được giải nhiều lần) và CẤU TRÚC CON TỐI ƯU (lời giải tối ưu chứa các lời giải con tối ưu). Hãy xác định hệ thức truy hồi trước, sau đó chọn memoization (dễ hơn) hoặc tabulation (hiệu quả không gian hơn).",
    question: "Lợi ích chính của Quy hoạch động so với đệ quy ngây thơ là gì?",
    options: [
      "Nó sử dụng ít mã nguồn hơn",
      "Nó tránh tính toán lại cùng một bài toán con bằng cách lưu trữ kết quả (cache)",
      "Nó luôn chạy trong thời gian O(1)",
      "Nó không yêu cầu trường hợp cơ sở"
    ],
    correct: 1,
    explanation: "DP lưu trữ kết quả của các bài toán con (memoization/tabulation) để mỗi bài toán chỉ được tính toán một lần. Điều này biến đệ quy hàm mũ O(2ⁿ) thành thời gian đa thức O(n) hoặc O(n²)."
  },
  {
    title: "Các mẫu giải thuật phổ biến",
    subtitle: "Nhận diện 'bản thiết kế' của các lời giải",
    minutes: 15,
    description: "Giải quyết vấn đề nâng cao trong khoa học máy tính ít liên quan đến việc ghi nhớ hàng trăm thuật toán riêng biệt và liên quan nhiều hơn đến việc nhận ra một số ít các mẫu nền tảng. Mẫu 'Hai con trỏ' (Two Pointers) lý tưởng cho các mảng đã sắp xếp hoặc kiểm tra đối xứng. Mẫu 'Cửa sổ trượt' (Sliding Window) tối ưu hóa các thao tác trên các mảng con hoặc chuỗi con liền kề, giảm các vòng lặp lồng nhau O(n²) thành một lần duyệt O(n) duy nhất. 'Con trỏ nhanh/chậm' (Fast & Slow Pointers) phát hiện chu trình trong danh sách liên kết một cách thanh lịch với không gian O(1). Cuối cùng, 'Tổng tiền tố' (Prefix Sums) tính toán trước các tổng tích lũy để trả lời nhiều truy vấn tổng phạm vi trong thời gian O(1). Việc thành thạo các mẫu này cho phép bạn phân rã các vấn đề phức tạp, mới lạ thành các thành phần quen thuộc, có thể giải quyết được.",
    code: `# Mẫu 1: Two Pointers - tìm cặp có tổng bằng target trong mảng đã sắp xếp\ndef two_sum_sorted(arr, target):\n    left, right = 0, len(arr) - 1\n    while left < right:\n        current = arr[left] + arr[right]\n        if current == target:\n            return [arr[left], arr[right]]\n        elif current < target:\n            left += 1\n        else:\n            right -= 1\n    return []\n\nprint("Two sum:", two_sum_sorted([1, 2, 3, 4, 6], 6))\n\n# Mẫu 2: Sliding Window - tổng lớn nhất của k phần tử liên tiếp\ndef max_sum_subarray(arr, k):\n    window_sum = sum(arr[:k])\n    max_sum = window_sum\n    for i in range(k, len(arr)):\n        window_sum = window_sum - arr[i - k] + arr[i]\n        max_sum = max(max_sum, window_sum)\n    return max_sum\n\nprint("Tổng lớn nhất của 3 phần tử liên tiếp:", max_sum_subarray([2, 1, 5, 1, 3, 2], 3))\n\n# Mẫu 3: Fast & Slow Pointers - phát hiện chu trình trong linked list\nclass Node:\n    def __init__(self, val):\n        self.val = val\n        self.next = None\n\ndef has_cycle(head):\n    slow = fast = head\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n        if slow == fast:\n            return True\n    return False\n\n# Mẫu 4: Prefix Sum - truy vấn tổng phạm vi\ndef range_sum(nums, queries):\n    prefix = [0] * (len(nums) + 1)\n    for i in range(len(nums)):\n        prefix[i + 1] = prefix[i] + nums[i]\n    \n    results = []\n    for l, r in queries:\n        results.append(prefix[r + 1] - prefix[l])\n    return results\n\nprint("Tổng phạm vi:", range_sum([1, 2, 3, 4, 5], [(0, 2), (1, 4), (2, 3)]))`,
    output: `Two sum: [2, 4]\nTổng lớn nhất của 3 phần tử liên tiếp: 9\nTổng phạm vi: [6, 14, 7]`,
    concept: "Nhận diện mẫu là chìa khóa: MẢNG ĐÃ SẮP XẾP + CẶP → Two Pointers. MẢNG CON/CHUỖI CON kích thước cố định/thay đổi → Sliding Window. PHÁT HIỆN CHU TRÌNH → Fast/Slow Pointers. NHIỀU TRUY VẤN PHẠM VI → Prefix Sum. Hãy thành thạo 4 mẫu này và bạn có thể giải quyết hầu hết các bài toán mảng/chuỗi.",
    question: "Mẫu nào là tốt nhất để tìm tổng lớn nhất của một mảng con có kích thước cố định?",
    options: ["Two Pointers", "Sliding Window", "Binary Search", "Dynamic Programming"],
    correct: 1,
    explanation: "Sliding Window duy trì một cửa sổ có kích thước cố định k, thêm phần tử mới đi vào và loại bỏ phần tử đi ra. Điều này mang lại thời gian O(n) so với O(n·k) của cách tiếp cận ngây thơ."
  }
];
