export const pythonContent = {
  1: {
    title: "Module 1: Python Fundamentals & Systems Architecture",
    description: "Go beyond the basics to understand how Python's high-level abstractions interact with memory and the interpreter.",
    sections: [
      { 
        heading: "What is Python?", 
        text: "Python is a high-level, interpreted language created by Guido van Rossum. Its design philosophy emphasizes code readability, notably using significant whitespace. Unlike compiled languages, Python code is converted into 'bytecode' which is then executed by the Python Virtual Machine (PVM)." 
      },
      { 
        heading: "The 'Zen' of Python", 
        text: "Accessible by typing 'import this', the Zen of Python outlines 19 guiding principles for writing software. It advocates for the idea that 'simple is better than complex' and that there should ideally be one—and preferably only one—obvious way to do it." 
      },
      {
        heading: "Dynamic Typing & Memory Management",
        text: "Python is dynamically and strongly typed. You don't need to declare a variable's type; the interpreter determines it at runtime. Memory is managed automatically via reference counting and a cycle-detecting garbage collector."
      }
    ],
    code: "# Variables and Modern Formatting\nname = \"Deepak\"\nage = 16\npi_value = 3.14159\n\n# Using F-strings with expressions and alignment\nprint(f\"User: {name.upper():>10}\")\nprint(f\"Age Next Year: {age + 1}\")\nprint(f\"Pi to 2 decimals: {pi_value:.2f}\")"
  },
  2: {
    title: "Module 2: Advanced Control Flow & Iteration",
    description: "Master complex decision-making and efficient looping structures using Pythonic logic.",
    sections: [
      { 
        heading: "Indentation and Logic Blocks", 
        text: "Python uses indentation to define scope, which forces clean, readable code. Logical operators like 'and', 'or', and 'not' allow for human-readable conditional chains that avoid the 'spaghetti code' found in other languages." 
      },
      { 
        heading: "For-Else and While-Else", 
        text: "A unique feature in Python is the 'else' clause on loops. The 'else' block executes only if the loop completes normally without hitting a 'break' statement, which is incredibly useful for search algorithms." 
      },
      {
        heading: "The Range and Enumerate Functions",
        text: "Efficient iteration often requires more than just values. 'range()' generates numbers on the fly (saving memory), while 'enumerate()' provides both the index and the value, eliminating the need for manual counters."
      }
    ],
    code: "# Searching with loop-else\nnumbers = [1, 3, 5, 7, 9]\ntarget = 4\n\nfor index, num in enumerate(numbers):\n    if num == target:\n        print(f\"Found at index {index}\")\n        break\nelse:\n    print(\"Target not found in sequence.\")"
  },
  3: {
    title: "Module 3: Sequence Types: Lists & Tuples",
    description: "Deep dive into ordered collections and the fundamental differences between mutability and immutability.",
    sections: [
      { 
        heading: "Lists: Dynamic Arrays", 
        text: "Lists are mutable sequences that can store heterogeneous data types. Under the hood, they are implemented as dynamic arrays, offering O(1) time complexity for accessing elements by index and appending to the end." 
      },
      { 
        heading: "Tuples: The Immutable Standard", 
        text: "Tuples are fixed-size and immutable. Because they cannot change, Python optimizes their memory usage. They are often used to return multiple values from functions or to represent a single 'record' of data." 
      },
      {
        heading: "Slicing and Dicing",
        text: "Python’s slice notation [start:stop:step] allows for powerful manipulation of sequences. You can easily reverse a list, extract sub-sections, or skip elements without writing complex loops."
      }
    ],
    code: "data = [10, 20, 30, 40, 50, 60]\n\n# Advanced Slicing\nsub_set = data[1:4]    # [20, 30, 40]\nreversed_data = data[::-1]\n\n# Tuple Packing/Unpacking\ncoordinates = (40.7128, -74.0060)\nlat, lon = coordinates\nprint(f\"Latitude: {lat}, Longitude: {lon}\")"
  },
  4: {
    title: "Module 4: Mapping Types: Dictionaries & Sets",
    description: "Utilize Hash Maps and unique collections for high-performance data retrieval.",
    sections: [
      { 
        heading: "Dictionaries: Hash Map Power", 
        text: "Dictionaries (dict) store key-value pairs and are optimized for lightning-fast lookups. In Python 3.7+, dictionaries preserve insertion order, making them reliable for both data storage and sequence tracking." 
      },
      { 
        heading: "Sets and Venn Logic", 
        text: "Sets are unordered collections of unique elements. They are perfect for removing duplicates and performing mathematical operations like union, intersection, and symmetric difference." 
      },
      {
        heading: "Hashability and Constraints",
        text: "Keys in a dictionary and elements in a set must be 'hashable' (immutable). This means you can use strings or tuples as keys, but you cannot use a list as a dictionary key."
      }
    ],
    code: "# Dictionary Comprehension and Methods\nprices = {'apple': 0.5, 'banana': 0.3, 'orange': 0.8}\n# Increase prices by 10% using comprehension\nnew_prices = {k: v * 1.1 for k, v in prices.items()}\n\n# Set logic\nadmin_users = {\"Alice\", \"Bob\"}\nactive_users = {\"Bob\", \"Charlie\"}\n\n# Who is both admin and active?\ncan_moderate = admin_users.intersection(active_users)\nprint(can_moderate)"
  },
  5: {
    title: "Module 5: Functional Modularity & Scoping",
    description: "Build scalable codebases using advanced function definitions and scope management.",
    sections: [
      { 
        heading: "The LEGB Rule", 
        text: "Python resolves variable names using the LEGB rule: Local, Enclosing, Global, and Built-in. Understanding this hierarchy is crucial for avoiding name collisions and debugging 'undefined' errors." 
      },
      { 
        heading: "Variadic Arguments (*args, **kwargs)", 
        text: "Functions can accept an arbitrary number of positional arguments (*args) or keyword arguments (**kwargs). This allows for highly flexible API designs and function wrappers." 
      },
      {
        heading: "First-Class Objects",
        text: "Functions in Python are first-class objects. You can assign them to variables, pass them as arguments to other functions, and even return them from functions, enabling functional programming patterns."
      }
    ],
    code: "def build_profile(user_id, *badges, **details):\n    profile = {\"id\": user_id, \"badges\": badges}\n    profile.update(details)\n    return profile\n\nuser = build_profile(101, \"Gold\", \"Fast-Learner\", \n                     location=\"India\", theme=\"Dark\")\nprint(user)"
  },
  6: {
    title: "Module 6: Project Organization & Modules",
    description: "Structure professional applications using the standard library and external packages.",
    sections: [
      { 
        heading: "Importing Mechanics", 
        text: "When you import a module, Python searches specific directories in the 'sys.path'. You can import entire modules, specific functions, or use aliases to keep your namespace clean." 
      },
      { 
        heading: "The Python Standard Library", 
        text: "Known for its 'batteries included' philosophy, Python provides robust modules for regex (re), mathematical operations (math), time tracking (datetime), and system interactions (os/sys)." 
      },
      {
        heading: "Package Management with Pip",
        text: "Pip is the package installer for Python. It connects to the Python Package Index (PyPI), allowing you to install thousands of community libraries like NumPy, Requests, or Django with a single command."
      }
    ],
    code: "import os\nimport datetime as dt\nfrom math import sqrt, ceil\n\ncurrent_path = os.getcwd()\nnow = dt.datetime.now()\n\nprint(f\"Path: {current_path}\")\nprint(f\"Root of 144: {sqrt(144)}\")\nprint(f\"Time: {now.strftime('%H:%M:%S')}\")"
  },
  7: {
    title: "Module 7: Persistent File I/O & Serialization",
    description: "Manage long-term data storage and handle file streams safely.",
    sections: [
      { 
        heading: "Context Managers (with)", 
        text: "The 'with' statement is a context manager that ensures resources are cleaned up properly. For files, it automatically closes the file handle even if an exception occurs, preventing memory leaks." 
      },
      { 
        heading: "Read/Write Modes", 
        text: "Python supports various modes: 'r' (read), 'w' (write/overwrite), 'a' (append), and 'b' (binary). Binary mode is essential for processing images, audio files, or compiled data." 
      },
      {
        heading: "File Path Handling",
        text: "Modern Python uses the 'pathlib' module to handle file paths across different operating systems (Windows uses backslashes, Unix uses forward slashes), making your code platform-independent."
      }
    ],
    code: "from pathlib import Path\n\nfile_path = Path(\"logs.txt\")\n\n# Writing multiple lines\nlines = [\"Entry 1\\n\", \"Entry 2\\n\", \"Entry 3\\n\"]\nwith open(file_path, \"w\") as f:\n    f.writelines(lines)\n\n# Reading efficiently\nif file_path.exists():\n    with open(file_path, \"r\") as f:\n        for line in f:\n            print(f\"Processing: {line.strip()}\")"
  },
  8: {
    title: "Module 8: Robust Exception Handling",
    description: "Build crash-proof applications using professional error-catching patterns.",
    sections: [
      { 
        heading: "The Try-Except-Else-Finally Suite", 
        text: "Professional error handling involves the 'else' block (runs if no error occurred) and 'finally' (runs no matter what). This structure separates logic from error recovery." 
      },
      { 
        heading: "Catching Specific Exceptions", 
        text: "Never use a bare 'except:'. Always catch specific errors like ValueError or FileNotFoundError. This prevents your code from accidentally silencing critical system errors or keyboard interrupts." 
      },
      {
        heading: "Custom Exception Classes",
        text: "For large projects, you can create your own exception types by inheriting from the 'Exception' class. This allows you to raise errors that are specific to your business logic."
      }
    ],
    code: "class InsufficientFundsError(Exception): \n    pass\n\ndef withdraw(amount, balance):\n    if amount > balance:\n        raise InsufficientFundsError(f\"Short by {amount - balance}\")\n    return balance - amount\n\ntry:\n    new_bal = withdraw(500, 100)\nexcept InsufficientFundsError as e:\n    print(f\"Transaction Denied: {e}\")\nfinally:\n    print(\"Returning to Main Menu...\")"
  },
  9: {
    title: "Module 9: OOP: Classes, Objects & Attributes",
    description: "Design modular systems using Object-Oriented Programming principles.",
    sections: [
      { 
        heading: "The Blueprint: Classes", 
        text: "A class is a blueprint for creating objects. It bundles data (attributes) and behaviors (methods) together. The 'self' parameter represents the specific instance of the object being manipulated." 
      },
      { 
        heading: "Dunder Methods (Magic Methods)", 
        text: "Double-underscore methods like __init__ (constructor) and __str__ (string representation) allow you to hook into Python's built-in functionality and define how your objects behave with operators." 
      },
      {
        heading: "Encapsulation & Privacy",
        text: "Python follows the 'we are all consenting adults' philosophy. While there are no strict private keywords, using a single underscore (_var) signals it's internal, and double underscores (__var) trigger name mangling for protection."
      }
    ],
    code: "class Account:\n    def __init__(self, owner, balance):\n        self.owner = owner\n        self.__balance = balance # Private attribute\n\n    def __str__(self): # Friendly display string\n        return f\"Owner: {self.owner} | Funds: {self.__balance}\"\n\n    def deposit(self, amount):\n        self.__balance += amount\n\nacc = Account(\"Deepak\", 1000)\nacc.deposit(500)\nprint(acc)"
  },
  10: {
    title: "Module 10: OOP: Inheritance & Polymorphism",
    description: "Create advanced class hierarchies and master code reuse strategies.",
    sections: [
      { 
        heading: "Inheritance Hierarchies", 
        text: "Inheritance allows a 'Child' class to derive attributes and methods from a 'Parent' class. This creates a specialized version of a general concept (e.g., a 'Car' is a specialized 'Vehicle')." 
      },
      { 
        heading: "Super() and Method Overriding", 
        text: "The 'super()' function allows a child class to call methods from its parent. This is essential for extending parent functionality without completely rewriting it." 
      },
      {
        heading: "Multiple Inheritance & MRO",
        text: "Python supports inheriting from multiple classes. The Method Resolution Order (MRO) determines the search path Python takes to find a method when it is called on an object."
      }
    ],
    code: "class User:\n    def login(self): print(\"User logged in\")\n\nclass Admin(User):\n    def login(self):\n        super().login() # Do standard login first\n        print(\"Loading Admin Dashboard...\")\n\n    def delete_user(self): print(\"User deleted\")\n\nadmin = Admin()\nadmin.login()"
  },
  11: {
    title: "Module 11: High-Performance List Comprehensions",
    description: "Write concise, readable, and highly optimized data transformations.",
    sections: [
      { 
        heading: "The Power of Comprehensions", 
        text: "List comprehensions provide a syntactic way to create lists based on existing lists. They are generally faster than traditional 'for' loops because they are optimized at the C-level in the interpreter." 
      },
      { 
        heading: "Conditional Logic in One Line", 
        text: "You can embed 'if-else' statements inside comprehensions to filter data or transform values simultaneously. This reduces multi-line loops into a single, declarative statement." 
      },
      {
        heading: "Dictionary and Set Comprehensions",
        text: "The same logic applies to other collections. You can build entire dictionaries or unique sets of data in a single line, making your data processing code much more elegant."
      }
    ],
    code: "raw_data = [10, 22, 33, 44, 55, 60]\n\n# [Transformation | Loop | Condition]\nfiltered_squares = [n**2 for n in raw_data if n % 2 == 0]\n\n# Mapping values with if-else\nlabels = [\"Even\" if n % 2 == 0 else \"Odd\" for n in raw_data]\n\nprint(f\"Squares: {filtered_squares}\")\nprint(f\"Labels: {labels}\")"
  },
  12: {
    title: "Module 12: Advanced Decorators & Generators",
    description: "Optimize memory usage and add meta-functionality to your software.",
    sections: [
      { 
        heading: "Understanding Decorators", 
        text: "Decorators are a form of metaprogramming. They allow you to modify or extend the behavior of a function without changing its source code, commonly used for logging, timing, or authentication." 
      },
      { 
        heading: "Memory-Efficient Generators", 
        text: "Unlike lists, generators don't store their elements in memory. They use the 'yield' keyword to produce values one-at-a-time, allowing you to process datasets that are larger than your RAM." 
      },
      {
        heading: "Iterator Protocol",
        text: "Generators implement the iterator protocol (__next__ and __iter__). This means they can be used in loops, but once you iterate through them, they are 'exhausted' and cannot be reused."
      }
    ],
    code: "import time\n\n# A simple performance decorator\ndef timer(func):\n    def wrapper(*args, **kwargs):\n        start = time.time()\n        result = func(*args, **kwargs)\n        print(f\"Executed in {time.time()-start:.4f}s\")\n        return result\n    return wrapper\n\n@timer\ndef heavy_task():\n    return sum(n for n in range(10**6)) # Generator expression inside sum\n\nheavy_task()"
  },
  13: {
    title: "Module 13: Networking & Modern API Interaction",
    description: "Connect your Python applications to the world via JSON and RESTful services.",
    sections: [
      { 
        heading: "Consuming REST APIs", 
        text: "Using the 'requests' library, Python can send GET, POST, PUT, and DELETE requests. It handles headers, cookies, and authentication, making it the industry standard for web interaction." 
      },
      { 
        heading: "JSON Serialization", 
        text: "JSON is the language of the web. Python's 'json' module seamlessly converts dictionaries to JSON strings (dumps) and JSON strings back into usable Python objects (loads)." 
      },
      {
        heading: "Error Handling in Networks",
        text: "Network requests are prone to failure. Mastering status codes (200 for OK, 404 for Not Found) and handling timeouts is essential for building resilient connected apps."
      }
    ],
    code: "import json\n\n# Simulating API response\napi_data = '{\"id\": 1, \"status\": \"success\", \"payload\": [10, 20]}'\n\n# Parsing JSON to Dictionary\nparsed = json.loads(api_data)\n\n# Modifying and converting back\nparsed['active'] = True\nfinal_json = json.dumps(parsed, indent=4)\nprint(final_json)"
  },
  14: {
    title: "Module 14: Relational Databases & SQL Integration",
    description: "Integrate SQL databases into your Python scripts for structured data persistence.",
    sections: [
      { 
        heading: "SQLite: The Portable DB", 
        text: "Python comes with a built-in SQLite driver. SQLite is a serverless, zero-configuration database engine stored in a single file, perfect for local application storage and prototyping." 
      },
      { 
        heading: "The DB-API Standard", 
        text: "Python follows a standard DB-API. This means the code you write for SQLite is very similar to the code you would write for PostgreSQL or MySQL, making it easy to scale up." 
      },
      {
        heading: "Preventing SQL Injection",
        text: "Never use string formatting to build queries. Professional developers use parameterized queries (using ?) to ensure that user input cannot execute malicious SQL commands."
      }
    ],
    code: "import sqlite3\n\nwith sqlite3.connect(\"app.db\") as db:\n    cursor = db.cursor()\n    # Create table safely\n    cursor.execute(\"CREATE TABLE IF NOT EXISTS stats (id INT, val REAL)\")\n    \n    # Parameterized insert (Secure)\n    data = (1, 98.5)\n    cursor.execute(\"INSERT INTO stats VALUES (?, ?)\", data)\n    db.commit()"
  },
  15: {
    title: "Module 15: Software Engineering & System Automation",
    description: "Deploy your skills to build real-world tools and professional automation scripts.",
    sections: [
      { 
        heading: "System Interaction with 'os' and 'sys'", 
        text: "Python can control the operating system. You can automate file organization, run system commands, and handle command-line arguments to build powerful CLI tools." 
      },
      { 
        heading: "The __name__ == '__main__' Guard", 
        text: "This common Python pattern ensures that a script only runs its main logic if it is executed directly, and not if it is imported as a module by another file." 
      },
      {
        heading: "Career Pathways",
        text: "With a solid grasp of Python, you can now specialize in Data Science (Pandas/Scikit-learn), Web Development (Django/FastAPI), or Cybersecurity and Automation."
      }
    ],
    code: "import sys\n\ndef main():\n    print(\"--- Python System Automator ---\")\n    if len(sys.argv) > 1:\n        print(f\"Targeting: {sys.argv[1]}\")\n    else:\n        print(\"No target specified.\")\n\nif __name__ == \"__main__\":\n    main()"
  }
};