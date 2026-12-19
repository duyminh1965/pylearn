export const TEMPLATES = [
  {
    name: "Hello World",
    code: `print("Hello, World!")\n\nname = "Pythonista"\nprint(f"Welcome to the {name} Playground!")`
  },
  {
    name: "List Comprehension",
    code: `# Generate squares of even numbers\nnumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\neven_squares = [x**2 for x in numbers if x % 2 == 0]\n\nprint(f"Original: {numbers}")\nprint(f"Even squares: {even_squares}")`
  },
  {
    name: "Async/Await",
    code: `import asyncio\n\nasync def fetch_data(delay):\n    print(f"Fetching data, will take {delay} seconds...")\n    await asyncio.sleep(delay)\n    return "Data received!"\n\nasync def main():\n    print("Starting async task...")\n    result = await fetch_data(2)\n    print(result)\n\nawait main()`
  },
  {
    name: "OOP Example",
    code: `class Dog:\n    def __init__(self, name, breed):\n        self.name = name\n        self.breed = breed\n    \n    def bark(self):\n        return f"{self.name} says woof!"\n\nmy_dog = Dog("Rex", "German Shepherd")\nprint(my_dog.bark())`
  }
];