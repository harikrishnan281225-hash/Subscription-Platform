export const cppContent = {
  1: {
    title: "Module 1: Introduction to C++ & Systems Programming",
    description: "C++ is a powerful, high-performance language that serves as the backbone for operating systems, game engines, and financial systems.",
    sections: [
      { 
        heading: "The Evolution of C++", 
        text: "Developed by Bjarne Stroustrup at Bell Labs, C++ began as 'C with Classes.' It has evolved through standards like C++11, C++14, C++17, and C++20, adding modern features like lambdas and concepts." 
      },
      { 
        heading: "The Compilation Process", 
        text: "Unlike interpreted languages, C++ code goes through Preprocessing, Compilation, Assembly, and Linking. This results in a machine-specific binary that offers unparalleled execution speed." 
      },
      {
        heading: "Multi-Paradigm Nature",
        text: "C++ is unique because it supports Procedural (step-by-step), Object-Oriented (data-centric), and Generic (template-based) programming paradigms simultaneously."
      }
    ],
    code: "#include <iostream>\n#include <vector>\n\nint main() {\n    // Modern C++ standard output\n    std::cout << \"Initializing EduStack Pro Engine...\" << std::endl;\n    return 0;\n}"
  },
  2: {
    title: "Module 2: Memory Storage & Type System",
    description: "Understanding how C++ manages data in memory is crucial for writing efficient, low-latency applications.",
    sections: [
      { 
        heading: "Fixed-Width Integer Types", 
        text: "While 'int' size can vary by system, modern C++ uses <cstdint> for types like int32_t and int64_t to ensure cross-platform compatibility." 
      },
      { 
        heading: "The 'auto' Keyword", 
        text: "Introduced in C++11, 'auto' allows the compiler to deduce the data type from the initializer, reducing verbosity in complex template types." 
      },
      {
        heading: "Memory Qualifiers",
        text: "Keywords like 'const' ensure immutability, while 'constexpr' allows values to be evaluated at compile-time, significantly boosting runtime performance."
      }
    ],
    code: "#include <cstdint>\n\nconst double PI = 3.14159;\nconstexpr int MAX_BUFFER = 1024;\nauto userCount = 500; // Deduces to int\nint64_t largeValue = 9000000000LL;"
  },
  3: {
    title: "Module 3: Advanced Operators & Bit Manipulation",
    description: "Master the tools for data calculation, comparison, and low-level bitwise manipulation.",
    sections: [
      { 
        heading: "Operator Overloading Preview", 
        text: "In C++, you can redefine how operators like '+' or '<<' work for your custom classes, making your objects behave like built-in types." 
      },
      { 
        heading: "Bitwise Logic", 
        text: "For high-performance tasks, operators like & (AND), | (OR), and ^ (XOR) allow you to manipulate individual bits within a byte." 
      },
      {
        heading: "Ternary and Short-Circuiting",
        text: "The conditional operator (?:) provides a compact logic flow, while logical AND/OR utilize short-circuit evaluation to prevent unnecessary calculations."
      }
    ],
    code: "int a = 5; // 0101\nint b = 9; // 1001\nint bitwiseResult = a & b; // 0001 (1)\n\nstd::string status = (a > 0) ? \"Active\" : \"Idle\";\nbool check = (a != 0) && (10 / a > 1); // Safe division"
  },
  4: {
    title: "Module 4: Logical Control Flow & State",
    description: "Direct the path of your program using sophisticated decision-making structures.",
    sections: [
      { 
        heading: "Scope-Based Logic", 
        text: "Variables declared within an 'if' or 'else' block are local to that scope, helping manage memory and prevent naming conflicts." 
      },
      { 
        heading: "Modern Switch Enhancements", 
        text: "C++17 allows init-statements inside switch and if headers, enabling you to limit variable scope even further." 
      },
      {
        heading: "The Fallthrough Hazard",
        text: "In switch cases, execution continues to the next case unless a 'break' is used. Modern C++ uses [[fallthrough]] to explicitly document intentional skips."
      }
    ],
    code: "if (int x = getVal(); x > 100) {\n    std::cout << \"Value exceeds limit\";\n} else {\n    switch(type) {\n        case 1: process(); break;\n        default: logError();\n    }\n}"
  },
  5: {
    title: "Module 5: Iteration & Performance Loops",
    description: "Efficiently repeat operations while avoiding common pitfalls like infinite loops or off-by-one errors.",
    sections: [
      { 
        heading: "Range-Based For Loops", 
        text: "The syntax 'for (auto& item : collection)' is the safest way to iterate, preventing index errors and working seamlessly with STL containers." 
      },
      { 
        heading: "Infinite Loops & Sentinel Values", 
        text: "While(true) loops are common in server-side C++, relying on internal 'break' conditions or sentinel values to terminate safely." 
      },
      {
        heading: "Nested Loops and Complexity",
        text: "Understanding O(n²) complexity is vital when nesting loops, as performance can degrade rapidly with large datasets."
      }
    ],
    code: "#include <vector>\nstd::vector<int> nums = {10, 20, 30};\n\nfor (const auto& n : nums) {\n    std::cout << \"Value: \" << n << \"\\n\";\n}\n\nint count = 0;\nwhile (count < 5) { count++; }"
  },
  6: {
    title: "Module 6: Functions & Procedural Abstraction",
    description: "Organize logic into modular, reusable blocks to improve code readability and maintainability.",
    sections: [
      { 
        heading: "Pass by Reference", 
        text: "Using the '&' symbol allows functions to modify the original variable rather than a copy, saving memory for large objects." 
      },
      { 
        heading: "Function Overloading", 
        text: "You can define multiple functions with the same name if their parameter lists differ, a key feature for mathematical libraries." 
      },
      {
        heading: "Inline Functions",
        text: "The 'inline' keyword suggests the compiler replace function calls with actual code to reduce the overhead of the call stack."
      }
    ],
    code: "void updateScore(int& s) { s += 10; }\n\n// Overloaded functions\nint area(int side) { return side * side; }\ndouble area(double r) { return 3.14 * r * r; }"
  },
  7: {
    title: "Module 7: Arrays & C-Style Strings",
    description: "Deep dive into contiguous memory storage and the manipulation of character sequences.",
    sections: [
      { 
        heading: "Multidimensional Arrays", 
        text: "C++ supports grids (matrix) via nested arrays, e.g., int board[3][3], stored in row-major order in memory." 
      },
      { 
        heading: "Array-Pointer Decay", 
        text: "In C++, the name of an array often 'decays' into a pointer to its first element when passed to a function." 
      },
      {
        heading: "Buffer Overflows",
        text: "Direct array access is powerful but dangerous; accessing an index outside the bounds can lead to security vulnerabilities or crashes."
      }
    ],
    code: "int matrix[2][3] = {{1,2,3}, {4,5,6}};\nchar legacyStr[] = \"Hello\"; // Null-terminated\nstd::string modernStr = \"EduStack\";\nsize_t len = modernStr.length();"
  },
  8: {
    title: "Module 8: Pointers & Manual Memory Management",
    description: "Master the most powerful and complex aspect of C++: direct memory addressing.",
    sections: [
      { 
        heading: "The Heap vs. The Stack", 
        text: "Variables live on the stack (automatic), but the 'new' keyword allocates memory on the Heap (manual), which must be managed by the developer." 
      },
      { 
        heading: "Nullptr and Safety", 
        text: "Always initialize pointers to 'nullptr' (introduced in C++11) to avoid 'dangling pointers' that point to garbage memory." 
      },
      {
        heading: "Dereferencing and Offsets",
        text: "Using *ptr accesses the value, while ptr++ moves the address to the next memory block based on the data type's size."
      }
    ],
    code: "int* p = new int(42);\nstd::cout << \"Address: \" << p << \" Value: \" << *p;\ndelete p; // Free memory\np = nullptr; // Safety first"
  },
  9: {
    title: "Module 9: Classes, Objects & OOP Principles",
    description: "Shift from procedural to object-oriented design by grouping data and methods into cohesive units.",
    sections: [
      { 
        heading: "Encapsulation", 
        text: "By keeping data 'private' and exposing 'public' methods, you protect the internal state of your objects from external corruption." 
      },
      { 
        heading: "The 'this' Pointer", 
        text: "Inside a class method, 'this' is a hidden pointer to the specific object instance currently being modified." 
      },
      {
        heading: "Static Members",
        text: "Static variables and methods belong to the class itself rather than any specific object, useful for tracking global counts."
      }
    ],
    code: "class BankAccount {\nprivate:\n    double balance;\npublic:\n    void deposit(double amt) { balance += amt; }\n    double getBalance() { return balance; }\n};\nBankAccount myAcc;"
  },
  10: {
    title: "Module 10: Lifecycle Management (Constructors)",
    description: "Control how objects are initialized and destroyed to ensure resource safety (RAII).",
    sections: [
      { 
        heading: "Initializer Lists", 
        text: "The preferred way to initialize class members, initializer lists are more efficient than assigning values inside the constructor body." 
      },
      { 
        heading: "Copy and Move Constructors", 
        text: "Control what happens when an object is copied or moved, essential for preventing shallow-copy memory leaks." 
      },
      {
        heading: "RAII Pattern",
        text: "Resource Acquisition Is Initialization: acquire resources (memory, files) in the constructor and release them in the destructor."
      }
    ],
    code: "class Database {\npublic:\n    Database() { std::cout << \"Connection Opened\"; }\n    ~Database() { std::cout << \"Connection Closed\"; }\n};\n{ Database db; } // Opens then auto-closes here"
  },
  11: {
    title: "Module 11: Inheritance & Hierarchy",
    description: "Establish relationships between classes to promote code reuse and logical structuring.",
    sections: [
      { 
        heading: "Access Levels in Inheritance", 
        text: "The 'public', 'protected', and 'private' keywords during inheritance change how base members are accessible in derived classes." 
      },
      { 
        heading: "Multiple Inheritance", 
        text: "C++ allows a class to inherit from more than one base class, though this requires careful handling of the 'Diamond Problem'." 
      },
      {
        heading: "The Override Keyword",
        text: "Using 'override' ensures that you are correctly replacing a base function, helping catch errors at compile-time."
      }
    ],
    code: "class Shape { public: virtual void draw() {} };\nclass Circle : public Shape {\npublic:\n    void draw() override { /* draw circle */ }\n};"
  },
  12: {
    title: "Module 12: Runtime Polymorphism",
    description: "Enable dynamic behavior where a single interface can represent multiple underlying forms.",
    sections: [
      { 
        heading: "Virtual Tables (V-Tables)", 
        text: "C++ uses a hidden lookup table for objects with virtual functions to determine which method to call at runtime." 
      },
      { 
        heading: "Abstract Base Classes", 
        text: "By using 'pure virtual' functions (= 0), you create an interface that cannot be instantiated but must be implemented by children." 
      },
      {
        heading: "Virtual Destructors",
        text: "CRITICAL: Always use virtual destructors in base classes to ensure that derived objects are cleaned up properly when deleted via a base pointer."
      }
    ],
    code: "class Entity {\npublic:\n    virtual void update() = 0; // Pure virtual\n    virtual ~Entity() {} // Virtual destructor\n};\nEntity* e = new Player();\ne->update();"
  },
  13: {
    title: "Module 13: Advanced Abstraction & Interfaces",
    description: "Hide complexity and focus on the 'what' rather than the 'how' of your code design.",
    sections: [
      { 
        heading: "Interface Design", 
        text: "C++ doesn't have an 'interface' keyword like Java, but abstract classes with only pure virtual functions serve the same purpose." 
      },
      { 
        heading: "Friend Classes", 
        text: "The 'friend' keyword allows a specific external class or function to access private data, useful for tight integration." 
      },
      {
        heading: "Nested Classes",
        text: "Define classes inside other classes to hide helper logic and prevent polluting the global namespace."
      }
    ],
    code: "class Engine {\n    friend class Mechanic; // Mechanic can access private specs\nprivate:\n    int horsePower = 500;\n};\nclass Mechanic { void tune(Engine& e) { e.horsePower += 50; } };"
  },
  14: {
    title: "Module 14: File I/O & Serialization",
    description: "Persist your program data by reading and writing to the permanent storage.",
    sections: [
      { 
        heading: "The Stream Buffer", 
        text: "C++ uses buffers for file operations. Data isn't always written immediately; use 'flush' or close the file to ensure data is saved." 
      },
      { 
        heading: "Binary vs. Text Mode", 
        text: "Binary mode allows you to save exact memory images of structs, while text mode handles character encoding and line endings." 
      },
      {
        heading: "Error Checking",
        text: "Always check if the file stream is 'open()' or if the 'fail()' bit is set before performing operations to prevent crashes."
      }
    ],
    code: "#include <fstream>\nstd::ofstream out(\"save.dat\", std::ios::binary);\nint val = 404;\nout.write((char*)&val, sizeof(val));\nout.close();"
  },
  15: {
    title: "Module 15: Standard Template Library (STL)",
    description: "Utilize high-performance data structures and algorithms provided by the C++ Standard Library.",
    sections: [
      { 
        heading: "Containers: Maps & Sets", 
        text: "std::map provides O(log n) lookup using balanced trees, while std::unordered_map uses hash tables for O(1) average lookup." 
      },
      { 
        heading: "Iterators", 
        text: "Iterators act as a bridge between containers and algorithms, allowing you to traverse data without knowing the underlying structure." 
      },
      {
        heading: "Lambda Expressions",
        text: "Define small, anonymous functions on the fly for use with algorithms like std::sort or std::for_each."
      }
    ],
    code: "#include <algorithm>\n#include <vector>\n\nstd::vector<int> data = {5, 2, 9, 1};\nstd::sort(data.begin(), data.end(), [](int a, int b) {\n    return a < b;\n});"
  }
};