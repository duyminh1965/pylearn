"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, Search, BookOpen, Code2, Database, Zap, Lightbulb, FileText, Terminal, Braces, 
  GitBranch, Copy, Check, Download, Printer, ChevronDown, Layers, Eye,
} from "lucide-react";

type CheatSheet = {
  id: string;
  title: string;
  category: string;
  level: "beginner" | "intermediate" | "advanced";
  icon: React.ReactNode;
  description: string;
  sections: {
    title: string;
    items: {
      label: string;
      code: string;
      note?: string;
    }[];
  }[];
};

const CATEGORIES = [
  { id: "all", name: "All Sheets", icon: <BookOpen size={16} />, count: 15 },
  { id: "basics", name: "Basics", icon: <Code2 size={16} />, count: 3 },
  { id: "data-structures", name: "Data Structures", icon: <Database size={16} />, count: 3 },
  { id: "functions", name: "Functions", icon: <Braces size={16} />, count: 2 },
  { id: "oop", name: "OOP", icon: <GitBranch size={16} />, count: 2 },
  { id: "advanced", name: "Advanced", icon: <Zap size={16} />, count: 3 },
  { id: "modules", name: "Modules", icon: <Layers size={16} />, count: 2 },
];

const CHEAT_SHEETS: CheatSheet[] = [
  {
    id: "python-basics",
    title: "Python Basics",
    category: "basics",
    level: "beginner",
    icon: <Code2 size={20} />,
    description: "Essential syntax, variables, operators, and I/O operations",
    sections: [
      {
        title: "Variables & Types",
        items: [
          { label: "String", code: `name = "Alice"  # or 'Alice'` },
          { label: "Integer", code: `age = 30` },
          { label: "Float", code: `height = 1.68` },
          { label: "Boolean", code: `is_active = True` },
          { label: "None", code: `result = None` },
          { label: "Type check", code: `type(x)  # <class 'int'>` },
          { label: "Type conversion", code: `int("42")  # 42\nstr(3.14)  # "3.14"\nfloat("3.14")  # 3.14` },
        ],
      },
      {
        title: "Operators",
        items: [
          { label: "Arithmetic", code: `+  -  *  /  //  %  **\n# 10 // 3 = 3 (floor division)\n# 10 % 3 = 1 (modulo)\n# 2 ** 3 = 8 (power)` },
          { label: "Comparison", code: `==  !=  >  <  >=  <=` },
          { label: "Logical", code: `and  or  not` },
          { label: "Assignment", code: `=  +=  -=  *=  /=` },
        ],
      },
      {
        title: "Input/Output",
        items: [
          { label: "Print", code: `print("Hello", name, sep=", ", end="!")` },
          { label: "Input", code: `name = input("Enter name: ")` },
          { label: "F-strings", code: `print(f"Hello, {name}! You are {age}.")` },
          { label: "Format", code: `"{:.2f}".format(3.14159)  # "3.14"` },
        ],
      },
    ],
  },
  {
    id: "control-flow",
    title: "Control Flow",
    category: "basics",
    level: "beginner",
    icon: <GitBranch size={20} />,
    description: "Conditionals, loops, and iteration patterns",
    sections: [
      {
        title: "Conditionals",
        items: [
          { label: "If/Elif/Else", code: `if x > 10:\n    print("big")\nelif x > 5:\n    print("medium")\nelse:\n    print("small")` },
          { label: "Ternary", code: `status = "adult" if age >= 18 else "minor"` },
          { label: "Match (3.10+)", code: `match command:\n    case "start":\n        run()\n    case "stop":\n        halt()\n    case _:\n        unknown()` },
        ],
      },
      {
        title: "Loops",
        items: [
          { label: "For loop", code: `for item in iterable:\n    print(item)` },
          { label: "Range", code: `for i in range(10):      # 0-9\nfor i in range(2, 10):   # 2-9\nfor i in range(0, 10, 2): # 0,2,4,6,8` },
          { label: "While loop", code: `while condition:\n    do_something()` },
          { label: "Enumerate", code: `for i, item in enumerate(items):\n    print(i, item)` },
          { label: "Zip", code: `for a, b in zip(list1, list2):\n    print(a, b)` },
        ],
      },
      {
        title: "Loop Control",
        items: [
          { label: "Break", code: `for i in range(10):\n    if i == 5:\n        break` },
          { label: "Continue", code: `for i in range(10):\n    if i % 2 == 0:\n        continue\n    print(i)` },
          { label: "Else clause", code: `for i in range(10):\n    if i == 5:\n        break\nelse:\n    print("no break")  # only if no break` },
        ],
      },
    ],
  },
  {
    id: "strings",
    title: "String Methods",
    category: "basics",
    level: "beginner",
    icon: <FileText size={20} />,
    description: "Common string manipulation methods and patterns",
    sections: [
      {
        title: "Case & Formatting",
        items: [
          { label: "Upper/Lower", code: `"hello".upper()  # "HELLO"\n"HELLO".lower()  # "hello"` },
          { label: "Title/Capitalize", code: `"hello world".title()        # "Hello World"\n"hello world".capitalize()  # "Hello world"` },
          { label: "Strip", code: `"  hi  ".strip()   # "hi"\n"  hi  ".lstrip()  # "hi  "\n"  hi  ".rstrip()  # "  hi"` },
        ],
      },
      {
        title: "Search & Replace",
        items: [
          { label: "Find", code: `"hello".find("ll")    # 2\n"hello".find("xyz")   # -1\n"hello".index("ll")   # 2 (raises error)` },
          { label: "Replace", code: `"hello".replace("l", "L")  # "heLLo"` },
          { label: "Count", code: `"hello".count("l")  # 2` },
          { label: "Starts/Ends", code: `"hello".startswith("he")  # True\n"hello".endswith("lo")    # True` },
        ],
      },
      {
        title: "Split & Join",
        items: [
          { label: "Split", code: `"a,b,c".split(",")  # ["a", "b", "c"]\n"a b c".split()     # ["a", "b", "c"]` },
          { label: "Join", code: `",".join(["a", "b", "c"])  # "a,b,c"` },
          { label: "Partition", code: `"a=b".partition("=")  # ("a", "=", "b")` },
        ],
      },
      {
        title: "Slicing",
        items: [
          { label: "Basic slice", code: `s = "Python"\ns[0]     # "P"\ns[-1]    # "n"\ns[0:3]   # "Pyt"\ns[::2]   # "Pto"` },
          { label: "Reverse", code: `s[::-1]  # "nohtyP"` },
        ],
      },
    ],
  },
  {
    id: "lists-tuples",
    title: "Lists & Tuples",
    category: "data-structures",
    level: "beginner",
    icon: <Database size={20} />,
    description: "Mutable lists and immutable tuples with common operations",
    sections: [
      {
        title: "List Operations",
        items: [
          { label: "Create", code: `nums = [1, 2, 3]\nempty = []\nfrom_range = list(range(5))  # [0,1,2,3,4]` },
          { label: "Access", code: `nums[0]    # 1\nnums[-1]   # 3\nnums[1:3]  # [2, 3]` },
          { label: "Add", code: `nums.append(4)        # [1,2,3,4]\nnums.insert(0, 0)     # [0,1,2,3,4]\nnums.extend([5, 6])   # [0,1,2,3,4,5,6]` },
          { label: "Remove", code: `nums.remove(2)   # removes first 2\nnums.pop()       # removes last\nnums.pop(0)      # removes index 0\ndel nums[0]      # deletes index 0` },
          { label: "Search", code: `3 in nums      # True\nnums.index(3)  # 2\nnums.count(1)  # 1` },
        ],
      },
      {
        title: "List Methods",
        items: [
          { label: "Sort", code: `nums.sort()              # in-place\nsorted(nums)             # returns new list\nnums.sort(reverse=True)  # descending` },
          { label: "Reverse", code: `nums.reverse()           # in-place\nlist(reversed(nums))     # returns new list` },
          { label: "Copy", code: `copy1 = nums.copy()\ncopy2 = nums[:]\ncopy3 = list(nums)` },
        ],
      },
      {
        title: "List Comprehensions",
        items: [
          { label: "Basic", code: `[x**2 for x in range(10)]\n# [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]` },
          { label: "With filter", code: `[x for x in range(20) if x % 2 == 0]\n# [0, 2, 4, 6, 8, 10, 12, 14, 16, 18]` },
          { label: "Nested", code: `[(x, y) for x in range(3) for y in range(3)]` },
        ],
      },
      {
        title: "Tuples",
        items: [
          { label: "Create", code: `point = (3, 4)\nsingle = (1,)  # note the comma` },
          { label: "Unpack", code: `x, y = point\nfirst, *rest = (1, 2, 3, 4)  # first=1, rest=[2,3,4]` },
          { label: "Immutable", code: `# point[0] = 5  # TypeError!` },
        ],
      },
    ],
  },
  {
    id: "dicts-sets",
    title: "Dictionaries & Sets",
    category: "data-structures",
    level: "beginner",
    icon: <Database size={20} />,
    description: "Key-value mappings and unique collections",
    sections: [
      {
        title: "Dictionary Basics",
        items: [
          { label: "Create", code: `user = {"name": "Alice", "age": 30}\nempty = {}\nfrom_pairs = dict([("a", 1), ("b", 2)])` },
          { label: "Access", code: `user["name"]              # "Alice"\nuser.get("email", "N/A")  # "N/A" (safe)` },
          { label: "Update", code: `user["email"] = "a@b.com"  # add/update\nuser.update({"age": 31})   # merge dicts` },
          { label: "Delete", code: `del user["age"]\nuser.pop("name", None)  # returns value or default` },
        ],
      },
      {
        title: "Dictionary Iteration",
        items: [
          { label: "Keys", code: `for key in user:\n    print(key)` },
          { label: "Values", code: `for value in user.values():\n    print(value)` },
          { label: "Items", code: `for key, value in user.items():\n    print(f"{key}: {value}")` },
        ],
      },
      {
        title: "Dictionary Comprehensions",
        items: [
          { label: "Basic", code: `{x: x**2 for x in range(5)}\n# {0: 0, 1: 1, 2: 4, 3: 9, 4: 16}` },
          { label: "Filter", code: `{k: v for k, v in user.items() if v > 25}` },
          { label: "Swap keys/values", code: `{v: k for k, v in user.items()}` },
        ],
      },
      {
        title: "Sets",
        items: [
          { label: "Create", code: `s = {1, 2, 3, 2}  # {1, 2, 3}\nfrom_list = set([1, 2, 2, 3])` },
          { label: "Add/Remove", code: `s.add(4)\ns.remove(2)  # error if missing\ns.discard(2)  # no error` },
          { label: "Operations", code: `a = {1, 2, 3}\nb = {3, 4, 5}\na | b   # union: {1,2,3,4,5}\na & b   # intersection: {3}\na - b   # difference: {1,2}\na ^ b   # symmetric diff: {1,2,4,5}` },
        ],
      },
    ],
  },
  {
    id: "functions",
    title: "Functions",
    category: "functions",
    level: "beginner",
    icon: <Braces size={20} />,
    description: "Function definitions, arguments, and advanced patterns",
    sections: [
      {
        title: "Function Basics",
        items: [
          { label: "Define", code: `def greet(name):\n    return f"Hello, {name}!"` },
          { label: "Default args", code: `def power(base, exp=2):\n    return base ** exp` },
          { label: "Multiple returns", code: `def min_max(nums):\n    return min(nums), max(nums)\n\nlo, hi = min_max([3, 1, 4, 1, 5])` },
        ],
      },
      {
        title: "Advanced Arguments",
        items: [
          { label: "*args", code: `def total(*nums):\n    return sum(nums)\n\ntotal(1, 2, 3, 4)  # 10` },
          { label: "**kwargs", code: `def profile(**info):\n    for k, v in info.items():\n        print(f"{k}: {v}")\n\nprofile(name="Alice", age=30)` },
          { label: "Keyword-only", code: `def connect(host, *, port=80, timeout=30):\n    pass` },
          { label: "Positional-only (3.8+)", code: `def divide(x, /, y):\n    return x / y` },
        ],
      },
      {
        title: "Lambda & Higher-Order",
        items: [
          { label: "Lambda", code: `square = lambda x: x ** 2\nadd = lambda a, b: a + b` },
          { label: "Map", code: `list(map(str, [1, 2, 3]))  # ["1","2","3"]` },
          { label: "Filter", code: `list(filter(lambda x: x > 0, [-1, 0, 1, 2]))\n# [1, 2]` },
          { label: "Sorted with key", code: `sorted(users, key=lambda u: u["age"])` },
        ],
      },
      {
        title: "Scope & Closures",
        items: [
          { label: "Global", code: `x = 10\ndef update():\n    global x\n    x += 1` },
          { label: "Nonlocal", code: `def outer():\n    x = 10\n    def inner():\n        nonlocal x\n        x += 1\n    return inner` },
        ],
      },
    ],
  },
  {
    id: "error-handling",
    title: "Error Handling",
    category: "functions",
    level: "intermediate",
    icon: <Lightbulb size={20} />,
    description: "Try/except patterns and custom exceptions",
    sections: [
      {
        title: "Try/Except",
        items: [
          { label: "Basic", code: `try:\n    result = 10 / 0\nexcept ZeroDivisionError:\n    print("Cannot divide by zero")` },
          { label: "Multiple", code: `try:\n    value = int("abc")\nexcept ValueError as e:\n    print(f"Invalid: {e}")\nexcept TypeError:\n    print("Wrong type")` },
          { label: "Catch all", code: `try:\n    risky()\nexcept Exception as e:\n    print(f"Error: {e}")` },
        ],
      },
      {
        title: "Try/Except/Else/Finally",
        items: [
          { label: "Full pattern", code: `try:\n    f = open("data.txt")\n    data = f.read()\nexcept FileNotFoundError:\n    print("Not found")\nelse:\n    print("Success")  # no exception\nfinally:\n    print("Always runs")` },
        ],
      },
      {
        title: "Custom Exceptions",
        items: [
          { label: "Define", code: `class InsufficientFundsError(Exception):\n    def __init__(self, balance, amount):\n        self.balance = balance\n        self.amount = amount\n        super().__init__(\n            f"Cannot withdraw {amount} from {balance}"\n        )` },
          { label: "Raise", code: `def withdraw(balance, amount):\n    if amount > balance:\n        raise InsufficientFundsError(balance, amount)\n    return balance - amount` },
        ],
      },
      {
        title: "Common Exceptions",
        items: [
          { label: "Built-in", code: `ValueError      # wrong value\nTypeError       # wrong type\nKeyError        # missing dict key\nIndexError      # bad list index\nAttributeError  # missing attribute\nFileNotFoundError\nZeroDivisionError\nImportError` },
        ],
      },
    ],
  },
  {
    id: "file-io",
    title: "File I/O",
    category: "data-structures",
    level: "beginner",
    icon: <FileText size={20} />,
    description: "Reading, writing, and working with files",
    sections: [
      {
        title: "File Modes",
        items: [
          { label: "Read", code: `with open("file.txt", "r") as f:\n    content = f.read()      # entire file\n    # or\n    lines = f.readlines()   # list of lines\n    # or\n    for line in f:          # line by line\n        print(line.strip())` },
          { label: "Write", code: `with open("file.txt", "w") as f:\n    f.write("Line 1\\n")\n    f.writelines(["a\\n", "b\\n"])` },
          { label: "Append", code: `with open("log.txt", "a") as f:\n    f.write("New entry\\n")` },
        ],
      },
      {
        title: "Pathlib (Modern)",
        items: [
          { label: "Import", code: `from pathlib import Path` },
          { label: "Read/Write", code: `p = Path("data.txt")\np.write_text("Hello!")\ncontent = p.read_text()` },
          { label: "Paths", code: `p = Path("folder/file.txt")\np.parent      # Path("folder")\np.name        # "file.txt"\np.stem        # "file"\np.suffix      # ".txt"` },
          { label: "Create dirs", code: `Path("a/b/c").mkdir(parents=True, exist_ok=True)` },
          { label: "Iterate", code: `for f in Path(".").glob("*.py"):\n    print(f)` },
        ],
      },
      {
        title: "JSON",
        items: [
          { label: "Import", code: `import json` },
          { label: "Parse", code: `data = json.loads('{"name": "Alice"}')\n# {"name": "Alice"}` },
          { label: "Stringify", code: `text = json.dumps({"name": "Alice"}, indent=2)` },
          { label: "File I/O", code: `with open("data.json") as f:\n    data = json.load(f)\n\nwith open("data.json", "w") as f:\n    json.dump(data, f, indent=2)` },
        ],
      },
    ],
  },
  {
    id: "classes-oop",
    title: "Classes & OOP",
    category: "oop",
    level: "intermediate",
    icon: <GitBranch size={20} />,
    description: "Object-oriented programming with classes",
    sections: [
      {
        title: "Class Basics",
        items: [
          { label: "Define", code: `class Dog:\n    species = "Canine"  # class variable\n    \n    def __init__(self, name, age):\n        self.name = name  # instance variable\n        self.age = age\n    \n    def bark(self):\n        return f"{self.name} says woof!"` },
          { label: "Instantiate", code: `rex = Dog("Rex", 4)\nprint(rex.bark())  # "Rex says woof!"` },
        ],
      },
      {
        title: "Inheritance",
        items: [
          { label: "Subclass", code: `class Animal:\n    def __init__(self, name):\n        self.name = name\n    \n    def speak(self):\n        return "..."\n\nclass Cat(Animal):\n    def speak(self):\n        return f"{self.name} says meow!"\n\nclass Dog(Animal):\n    def speak(self):\n        return f"{self.name} says woof!"` },
          { label: "Super", code: `class Puppy(Dog):\n    def __init__(self, name, age, trick):\n        super().__init__(name, age)\n        self.trick = trick` },
        ],
      },
      {
        title: "Dunder Methods",
        items: [
          { label: "String repr", code: `def __str__(self):\n    return f"{self.name} ({self.age})"\n\ndef __repr__(self):\n    return f"Dog(name={self.name!r})"` },
          { label: "Comparison", code: `def __eq__(self, other):\n    return self.name == other.name\n\ndef __lt__(self, other):\n    return self.age < other.age` },
          { label: "Container", code: `def __len__(self):\n    return len(self.items)\n\ndef __getitem__(self, key):\n    return self.items[key]\n\ndef __contains__(self, item):\n    return item in self.items` },
          { label: "Arithmetic", code: `def __add__(self, other):\n    return Vector(self.x + other.x, self.y + other.y)` },
        ],
      },
      {
        title: "Properties & Class Methods",
        items: [
          { label: "@property", code: `class Circle:\n    def __init__(self, radius):\n        self._radius = radius\n    \n    @property\n    def radius(self):\n        return self._radius\n    \n    @radius.setter\n    def radius(self, value):\n        if value < 0:\n            raise ValueError("Radius must be >= 0")\n        self._radius = value` },
          { label: "@classmethod", code: `@classmethod\ndef from_diameter(cls, diameter):\n    return cls(diameter / 2)` },
          { label: "@staticmethod", code: `@staticmethod\ndef is_valid_radius(value):\n    return value >= 0` },
        ],
      },
    ],
  },
  {
    id: "dataclasses",
    title: "Dataclasses & NamedTuple",
    category: "oop",
    level: "intermediate",
    icon: <Layers size={20} />,
    description: "Modern Python data containers",
    sections: [
      {
        title: "Dataclasses",
        items: [
          { label: "Import", code: `from dataclasses import dataclass, field` },
          { label: "Basic", code: `@dataclass\nclass Point:\n    x: float\n    y: float\n\np = Point(1.0, 2.0)\nprint(p)  # Point(x=1.0, y=2.0)` },
          { label: "With defaults", code: `@dataclass\nclass User:\n    name: str\n    age: int\n    email: str = ""\n    tags: list[str] = field(default_factory=list)` },
          { label: "Frozen (immutable)", code: `@dataclass(frozen=True)\nclass Config:\n    host: str\n    port: int` },
          { label: "Options", code: `@dataclass(\n    init=True,      # generate __init__\n    repr=True,      # generate __repr__\n    eq=True,        # generate __eq__\n    order=False,    # generate __lt__, etc.\n    frozen=False,   # make immutable\n    slots=False,    # use __slots__ (3.10+)\n)` },
        ],
      },
      {
        title: "NamedTuple",
        items: [
          { label: "Import", code: `from typing import NamedTuple` },
          { label: "Class syntax", code: `class Point(NamedTuple):\n    x: float\n    y: float\n\np = Point(1.0, 2.0)\nprint(p.x, p.y)` },
          { label: "Functional", code: `from collections import namedtuple\nPoint = namedtuple("Point", ["x", "y"])\np = Point(1.0, 2.0)` },
        ],
      },
    ],
  },
  {
    id: "decorators",
    title: "Decorators",
    category: "advanced",
    level: "intermediate",
    icon: <Zap size={20} />,
    description: "Function and class decorators with patterns",
    sections: [
      {
        title: "Basic Decorators",
        items: [
          { label: "Simple", code: `def my_decorator(func):\n    def wrapper(*args, **kwargs):\n        print("Before")\n        result = func(*args, **kwargs)\n        print("After")\n        return result\n    return wrapper\n\n@my_decorator\ndef say_hello():\n    print("Hello!")` },
          { label: "With functools", code: `from functools import wraps\n\ndef my_decorator(func):\n    @wraps(func)\n    def wrapper(*args, **kwargs):\n        return func(*args, **kwargs)\n    return wrapper` },
        ],
      },
      {
        title: "Decorators with Arguments",
        items: [
          { label: "Pattern", code: `def repeat(n):\n    def decorator(func):\n        @wraps(func)\n        def wrapper(*args, **kwargs):\n            for _ in range(n):\n                result = func(*args, **kwargs)\n            return result\n        return wrapper\n    return decorator\n\n@repeat(3)\ndef greet(name):\n    print(f"Hello, {name}")` },
        ],
      },
      {
        title: "Common Patterns",
        items: [
          { label: "Timer", code: `import time\n\ndef timer(func):\n    @wraps(func)\n    def wrapper(*args, **kwargs):\n        start = time.perf_counter()\n        result = func(*args, **kwargs)\n        elapsed = time.perf_counter() - start\n        print(f"{func.__name__}: {elapsed:.4f}s")\n        return result\n    return wrapper` },
          { label: "Cache", code: `from functools import lru_cache\n\n@lru_cache(maxsize=128)\ndef fibonacci(n):\n    if n < 2:\n        return n\n    return fibonacci(n-1) + fibonacci(n-2)` },
          { label: "Retry", code: `def retry(max_attempts=3):\n    def decorator(func):\n        @wraps(func)\n        def wrapper(*args, **kwargs):\n            for attempt in range(max_attempts):\n                try:\n                    return func(*args, **kwargs)\n                except Exception as e:\n                    if attempt == max_attempts - 1:\n                        raise\n        return wrapper\n    return decorator` },
        ],
      },
    ],
  },
  {
    id: "generators",
    title: "Generators & Iterators",
    category: "advanced",
    level: "intermediate",
    icon: <Zap size={20} />,
    description: "Memory-efficient iteration with yield",
    sections: [
      {
        title: "Generator Functions",
        items: [
          { label: "Basic", code: `def count_up_to(n):\n    count = 1\n    while count <= n:\n        yield count\n        count += 1\n\nfor num in count_up_to(5):\n    print(num)  # 1, 2, 3, 4, 5` },
          { label: "Infinite", code: `def counter(start=0):\n    n = start\n    while True:\n        yield n\n        n += 1` },
        ],
      },
      {
        title: "Generator Expressions",
        items: [
          { label: "Syntax", code: `squares = (x**2 for x in range(10))\n# Like list comp but lazy\n\nsum(x**2 for x in range(10))  # 285` },
        ],
      },
      {
        title: "Iterator Protocol",
        items: [
          { label: "Custom iterator", code: `class Countdown:\n    def __init__(self, start):\n        self.current = start\n    \n    def __iter__(self):\n        return self\n    \n    def __next__(self):\n        if self.current <= 0:\n            raise StopIteration\n        self.current -= 1\n        return self.current + 1` },
        ],
      },
      {
        title: "itertools",
        items: [
          { label: "Import", code: `import itertools` },
          { label: "Chain", code: `list(itertools.chain([1,2], [3,4]))\n# [1, 2, 3, 4]` },
          { label: "Combinations", code: `list(itertools.combinations("ABC", 2))\n# [('A','B'), ('A','C'), ('B','C')]` },
          { label: "Permutations", code: `list(itertools.permutations("AB"))\n# [('A','B'), ('B','A')]` },
          { label: "Product", code: `list(itertools.product([1,2], ['a','b']))\n# [(1,'a'), (1,'b'), (2,'a'), (2,'b')]` },
          { label: "Groupby", code: `data = sorted([\n    {"type": "A", "v": 1},\n    {"type": "A", "v": 2},\n    {"type": "B", "v": 3},\n], key=lambda x: x["type"])\n\nfor k, g in itertools.groupby(data, key=lambda x: x["type"]):\n    print(k, list(g))` },
        ],
      },
    ],
  },
  {
    id: "asyncio",
    title: "Asyncio",
    category: "advanced",
    level: "advanced",
    icon: <Zap size={20} />,
    description: "Asynchronous programming patterns",
    sections: [
      {
        title: "Basics",
        items: [
          { label: "Define coroutine", code: `import asyncio\n\nasync def fetch_data(url):\n    await asyncio.sleep(1)  # simulate I/O\n    return {"data": "result"}` },
          { label: "Run", code: `async def main():\n    result = await fetch_data("example.com")\n    print(result)\n\nasyncio.run(main())` },
        ],
      },
      {
        title: "Concurrent Execution",
        items: [
          { label: "Gather", code: `async def main():\n    results = await asyncio.gather(\n        fetch_data("url1"),\n        fetch_data("url2"),\n        fetch_data("url3"),\n    )\n    # results is a list in order` },
          { label: "TaskGroup (3.11+)", code: `async def main():\n    async with asyncio.TaskGroup() as tg:\n        task1 = tg.create_task(fetch_data("url1"))\n        task2 = tg.create_task(fetch_data("url2"))\n    \n    print(task1.result(), task2.result())` },
          { label: "With errors", code: `results = await asyncio.gather(\n    *tasks,\n    return_exceptions=True\n)\nfor r in results:\n    if isinstance(r, Exception):\n        print(f"Failed: {r}")` },
        ],
      },
      {
        title: "Timeouts & Cancellation",
        items: [
          { label: "Timeout", code: `try:\n    result = await asyncio.wait_for(\n        fetch_data("slow-url"),\n        timeout=5.0\n    )\nexcept asyncio.TimeoutError:\n    print("Timed out")` },
          { label: "Cancel", code: `task = asyncio.create_task(long_task())\ntask.cancel()\ntry:\n    await task\nexcept asyncio.CancelledError:\n    print("Cancelled")` },
        ],
      },
      {
        title: "Async Patterns",
        items: [
          { label: "Async iterator", code: `class AsyncCounter:\n    def __init__(self, limit):\n        self.limit = limit\n        self.current = 0\n    \n    def __aiter__(self):\n        return self\n    \n    async def __anext__(self):\n        if self.current >= self.limit:\n            raise StopAsyncIteration\n        await asyncio.sleep(0.1)\n        self.current += 1\n        return self.current\n\nasync for num in AsyncCounter(5):\n    print(num)` },
          { label: "Async context manager", code: `class AsyncDB:\n    async def __aenter__(self):\n        await self.connect()\n        return self\n    \n    async def __aexit__(self, *exc):\n        await self.close()\n\nasync with AsyncDB() as db:\n    await db.query("SELECT ...")` },
        ],
      },
    ],
  },
  {
    id: "type-hinting",
    title: "Type Hinting",
    category: "advanced",
    level: "intermediate",
    icon: <Braces size={20} />,
    description: "Static type annotations for better code",
    sections: [
      {
        title: "Basic Types",
        items: [
          { label: "Primitives", code: `def greet(name: str) -> str:\n    return f"Hello, {name}"\n\ndef add(a: int, b: int) -> int:\n    return a + b` },
          { label: "Collections", code: `from typing import List, Dict, Set, Tuple\n\ndef process(items: List[str]) -> Dict[str, int]:\n    return {item: len(item) for item in items}\n\n# Modern syntax (3.9+)\ndef process(items: list[str]) -> dict[str, int]:\n    return {item: len(item) for item in items}` },
        ],
      },
      {
        title: "Optional & Union",
        items: [
          { label: "Optional", code: `from typing import Optional\n\ndef find_user(id: int) -> Optional[User]:\n    # returns User or None\n    ...` },
          { label: "Union", code: `from typing import Union\n\ndef process(value: Union[str, int]) -> str:\n    return str(value)\n\n# Modern syntax (3.10+)\ndef process(value: str | int) -> str:\n    return str(value)` },
        ],
      },
      {
        title: "Advanced Types",
        items: [
          { label: "Callable", code: `from typing import Callable\n\ndef apply(func: Callable[[int, int], int], a: int, b: int) -> int:\n    return func(a, b)` },
          { label: "Any", code: `from typing import Any\n\ndef debug(value: Any) -> None:\n    print(value)` },
          { label: "TypeVar (generics)", code: `from typing import TypeVar, Generic\n\nT = TypeVar("T")\n\nclass Stack(Generic[T]):\n    def __init__(self) -> None:\n        self.items: list[T] = []\n    \n    def push(self, item: T) -> None:\n        self.items.append(item)\n    \n    def pop(self) -> T:\n        return self.items.pop()` },
          { label: "Protocol (structural)", code: `from typing import Protocol\n\nclass Drawable(Protocol):\n    def draw(self) -> None: ...\n\ndef render(obj: Drawable) -> None:\n    obj.draw()\n\n# Any class with draw() method works` },
        ],
      },
    ],
  },
  {
    id: "regex",
    title: "Regular Expressions",
    category: "modules",
    level: "intermediate",
    icon: <Terminal size={20} />,
    description: "Pattern matching with the re module",
    sections: [
      {
        title: "Basic Patterns",
        items: [
          { label: "Import", code: `import re` },
          { label: "Literals", code: `re.search(r"hello", "hello world")  # match\nre.search(r"abc", "ABC")  # no match (case-sensitive)` },
          { label: "Character classes", code: `r"\\d"   # digit [0-9]\nr"\\D"   # non-digit\nr"\\w"   # word char [a-zA-Z0-9_]\nr"\\W"   # non-word\nr"\\s"   # whitespace\nr"\\S"   # non-whitespace\nr"."    # any char (except newline)` },
        ],
      },
      {
        title: "Quantifiers",
        items: [
          { label: "Counts", code: `r"a*"    # 0 or more\nr"a+"    # 1 or more\nr"a?"    # 0 or 1\nr"a{3}"  # exactly 3\nr"a{2,5}"  # 2 to 5` },
          { label: "Greedy vs lazy", code: `re.findall(r"<.*>", "<a><b>")   # ["<a><b>"] (greedy)\nre.findall(r"<.*?>", "<a><b>")  # ["<a>", "<b>"] (lazy)` },
        ],
      },
      {
        title: "Groups & Anchors",
        items: [
          { label: "Groups", code: `m = re.search(r"(\\d+)-(\\d+)", "123-456")\nm.group(0)  # "123-456"\nm.group(1)  # "123"\nm.group(2)  # "456"\nm.groups()  # ("123", "456")` },
          { label: "Named groups", code: `m = re.search(r"(?P<year>\\d{4})-(?P<month>\\d{2})", "2026-12")\nm.group("year")   # "2026"\nm.group("month")  # "12"` },
          { label: "Anchors", code: `r"^start"  # start of string\nr"end$"    # end of string\nr"\\bword\\b"  # word boundary` },
        ],
      },
      {
        title: "Common Functions",
        items: [
          { label: "search", code: `m = re.search(r"\\d+", "abc 123 def")\nm.group()  # "123"` },
          { label: "match", code: `re.match(r"\\d+", "123abc")  # matches at start\nre.match(r"\\d+", "abc123")  # None` },
          { label: "findall", code: `re.findall(r"\\d+", "a1 b22 c333")\n# ["1", "22", "333"]` },
          { label: "sub", code: `re.sub(r"\\d+", "X", "a1 b22 c333")\n# "aX bX cX"` },
          { label: "split", code: `re.split(r"[,;]\\s*", "a, b; c, d")\n# ["a", "b", "c", "d"]` },
          { label: "compile", code: `pattern = re.compile(r"\\d+")\npattern.findall("a1 b22")  # ["1", "22"]` },
        ],
      },
    ],
  },
  {
    id: "common-modules",
    title: "Common Modules",
    category: "modules",
    level: "beginner",
    icon: <Layers size={20} />,
    description: "Essential standard library modules",
    sections: [
      {
        title: "os & sys",
        items: [
          { label: "Import", code: `import os\nimport sys` },
          { label: "Paths", code: `os.getcwd()           # current dir\nos.listdir(".")       # list files\nos.path.join("a", "b")  # "a/b"\nos.path.exists("f.txt")  # True/False\nos.makedirs("a/b/c", exist_ok=True)` },
          { label: "Environment", code: `os.environ.get("API_KEY")\nos.getenv("HOME")` },
          { label: "System", code: `sys.argv          # command line args\nsys.exit(0)       # exit with code\nsys.path          # module search path` },
        ],
      },
      {
        title: "datetime",
        items: [
          { label: "Import", code: `from datetime import datetime, date, time, timedelta` },
          { label: "Now", code: `now = datetime.now()\nutc = datetime.utcnow()\nprint(now.isoformat())  # "2026-12-11T10:30:00"` },
          { label: "Parse", code: `dt = datetime.strptime("2026-12-11", "%Y-%m-%d")\ndt = datetime.fromisoformat("2026-12-11T10:30:00")` },
          { label: "Format", code: `now.strftime("%Y-%m-%d %H:%M:%S")\n# "2026-12-11 10:30:00"` },
          { label: "Arithmetic", code: `tomorrow = date.today() + timedelta(days=1)\nnext_week = datetime.now() + timedelta(weeks=1)\ndiff = date(2026, 12, 31) - date(2026, 1, 1)\nprint(diff.days)  # 364` },
        ],
      },
      {
        title: "collections",
        items: [
          { label: "Import", code: `from collections import Counter, defaultdict, deque, namedtuple` },
          { label: "Counter", code: `c = Counter("abracadabra")\n# Counter({'a': 5, 'b': 2, 'r': 2, 'c': 1, 'd': 1})\nc.most_common(2)  # [('a', 5), ('b', 2)]` },
          { label: "defaultdict", code: `dd = defaultdict(list)\ndd["fruits"].append("apple")\ndd["fruits"].append("banana")\n# {"fruits": ["apple", "banana"]}` },
          { label: "deque", code: `dq = deque([1, 2, 3])\ndq.append(4)       # right\ndq.appendleft(0)   # left\ndq.pop()           # right\ndq.popleft()       # left\ndq.rotate(1)       # rotate right` },
        ],
      },
      {
        title: "random",
        items: [
          { label: "Import", code: `import random` },
          { label: "Random float", code: `random.random()      # [0.0, 1.0)\nrandom.uniform(1, 10)  # [1.0, 10.0]` },
          { label: "Random int", code: `random.randint(1, 10)   # [1, 10] inclusive\nrandom.randrange(0, 10, 2)  # even 0-8` },
          { label: "Sequences", code: `random.choice([1, 2, 3])        # pick one\nrandom.choices([1,2,3], k=5)    # pick 5 with replacement\nrandom.sample([1,2,3,4,5], 3)   # pick 3 without replacement\nrandom.shuffle(my_list)         # in-place shuffle` },
        ],
      },
    ],
  },
];

function getLevelColor(level: string) {
  switch (level) {
    case "beginner": return "bg-emerald-100 text-emerald-700";
    case "intermediate": return "bg-blue-100 text-blue-700";
    case "advanced": return "bg-violet-100 text-violet-700";
    default: return "bg-slate-100 text-slate-700";
  }
}

function getCategoryColor(category: string) {
  switch (category) {
    case "basics": return "from-emerald-500 to-emerald-700";
    case "data-structures": return "from-blue-500 to-blue-700";
    case "functions": return "from-amber-500 to-amber-700";
    case "oop": return "from-rose-500 to-rose-700";
    case "advanced": return "from-violet-500 to-violet-700";
    case "modules": return "from-cyan-500 to-cyan-700";
    default: return "from-slate-500 to-slate-700";
  }
}

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="relative group">
      <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100 font-mono leading-relaxed">
        <code>{code}</code>
      </pre>
      <button
        onClick={handleCopy}
        className="absolute top-2 right-2 rounded-md bg-slate-800 p-1.5 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-slate-700 hover:text-white"
        title="Copy code"
      >
        {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
      </button>
    </div>
  );
}

export default function CheatSheetsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLevel, setSelectedLevel] = useState<"all" | "beginner" | "intermediate" | "advanced">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedSheets, setExpandedSheets] = useState<Set<string>>(new Set());
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());

  const filteredSheets = useMemo(() => {
    return CHEAT_SHEETS.filter(sheet => {
      if (selectedCategory !== "all" && sheet.category !== selectedCategory) return false;
      if (selectedLevel !== "all" && sheet.level !== selectedLevel) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          sheet.title.toLowerCase().includes(q) ||
          sheet.description.toLowerCase().includes(q) ||
          sheet.sections.some(s =>
            s.title.toLowerCase().includes(q) ||
            s.items.some(i =>
              i.label.toLowerCase().includes(q) ||
              i.code.toLowerCase().includes(q)
            )
          )
        );
      }
      return true;
    });
  }, [selectedCategory, selectedLevel, searchQuery]);

  function toggleSheet(id: string) {
    setExpandedSheets(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  }

  function toggleSection(sectionId: string) {
    setExpandedSections(prev => {
      const newSet = new Set(prev);
      if (newSet.has(sectionId)) {
        newSet.delete(sectionId);
      } else {
        newSet.add(sectionId);
      }
      return newSet;
    });
  }

  function expandAll() {
    setExpandedSheets(new Set(filteredSheets.map(s => s.id)));
    const allSections = filteredSheets.flatMap(s => s.sections.map((_, i) => `${s.id}-${i}`));
    setExpandedSections(new Set(allSections));
  }

  function collapseAll() {
    setExpandedSheets(new Set());
    setExpandedSections(new Set());
  }

  return (
    <div className="min-h-screen bg-slate-50">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 pt-20 pb-16 md:pt-24 md:pb-20">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative mx-auto max-w-7xl px-5">
          <Link href="/" className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white transition-colors">
            <ArrowLeft size={14} className="rotate-180" /> Back to Home
          </Link>
          
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300 mb-4">
              <BookOpen size={14} />
              <span>Quick Reference</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-white mb-4">
              Python <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                Cheat Sheets
              </span>
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed max-w-2xl">
              Quick reference guides for Python syntax, patterns, and common operations. Perfect for beginners and experienced developers alike.
            </p>
          </div>

          {/* Search Bar */}
          <div className="mt-8 max-w-2xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Search cheat sheets, syntax, or patterns..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-800/50 pl-12 pr-4 py-4 text-white placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 backdrop-blur-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= MAIN CONTENT ================= */}
      <div className="mx-auto max-w-7xl px-5 py-12">
        
        {/* Filters & Actions */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  selectedCategory === cat.id
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-200"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-emerald-300 hover:text-emerald-700"
                }`}
              >
                {cat.icon}
                {cat.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <select
              value={selectedLevel}
              onChange={e => setSelectedLevel(e.target.value as any)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 outline-none focus:border-emerald-500 cursor-pointer"
            >
              <option value="all">All Levels</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
            <button
              onClick={expandAll}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              title="Expand all"
            >
              <Eye size={16} />
            </button>
            <button
              onClick={collapseAll}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              title="Collapse all"
            >
              <ChevronDown size={16} />
            </button>
          </div>
        </div>

        {/* Cheat Sheets Grid */}
        {filteredSheets.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <Search size={32} className="mx-auto text-slate-300 mb-3" />
            <p className="text-slate-500">No cheat sheets found. Try a different search or filter.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredSheets.map(sheet => {
              const isExpanded = expandedSheets.has(sheet.id);
              
              return (
                <div
                  key={sheet.id}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm"
                >
                  {/* Sheet Header */}
                  <button
                    onClick={() => toggleSheet(sheet.id)}
                    className="w-full flex items-center gap-4 p-5 text-left hover:bg-slate-50 transition-colors"
                  >
                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${getCategoryColor(sheet.category)} text-white shadow-md`}>
                      {sheet.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold text-slate-900">{sheet.title}</h3>
                        <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${getLevelColor(sheet.level)}`}>
                          {sheet.level}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600">{sheet.description}</p>
                    </div>
                    <ChevronDown
                      size={20}
                      className={`shrink-0 text-slate-400 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                    />
                  </button>

                  {/* Sheet Content */}
                  {isExpanded && (
                    <div className="border-t border-slate-200 p-5 space-y-4">
                      {sheet.sections.map((section, sectionIdx) => {
                        const sectionId = `${sheet.id}-${sectionIdx}`;
                        const isSectionExpanded = expandedSections.has(sectionId);

                        return (
                          <div key={sectionIdx} className="rounded-xl border border-slate-200 overflow-hidden">
                            <button
                              onClick={() => toggleSection(sectionId)}
                              className="w-full flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 transition-colors"
                            >
                              <h4 className="font-semibold text-slate-900">{section.title}</h4>
                              <ChevronDown
                                size={16}
                                className={`text-slate-400 transition-transform ${isSectionExpanded ? "rotate-180" : ""}`}
                              />
                            </button>

                            {isSectionExpanded && (
                              <div className="p-4 space-y-4">
                                {section.items.map((item, itemIdx) => (
                                  <div key={itemIdx}>
                                    <div className="mb-2 flex items-center gap-2">
                                      <span className="text-sm font-semibold text-slate-700">{item.label}</span>
                                      {item.note && (
                                        <span className="text-xs text-slate-500">({item.note})</span>
                                      )}
                                    </div>
                                    <CodeBlock code={item.code} />
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Download/Print Actions */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 hover:border-emerald-300 hover:text-emerald-700 transition-all">
            <Download size={16} />
            Download as PDF
          </button>
          <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 hover:border-emerald-300 hover:text-emerald-700 transition-all">
            <Printer size={16} />
            Print All Sheets
          </button>
        </div>
      </div>
    </div>
  );
}