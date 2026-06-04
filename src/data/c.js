export const cContent = {
  1: {
    title: "Module 1: Introduction to C & Systems Architecture",
    description: "C is the 'Mother of all Languages' and remains the industry standard for operating systems and embedded hardware.",
    sections: [
      { 
        heading: "The Legacy of C", 
        text: "Created by Dennis Ritchie at Bell Labs in the 1970s, C was designed to build the Unix operating system. It provides a thin abstraction layer over assembly language, offering maximum performance." 
      },
      { 
        heading: "C's Role in Modern Tech", 
        text: "Virtually all modern technology—from the Linux kernel and Windows OS to Python interpreters and high-performance game engines—is either written in C or relies on libraries built with it." 
      },
      {
        heading: "The Compilation Lifecycle",
        text: "A C program undergoes four stages: Preprocessing (handling # directives), Compilation (converting to assembly), Assembly (generating machine code), and Linking (combining with libraries)."
      }
    ],
    code: "#include <stdio.h>\n\n// The entry point of every C program\nint main() {\n    printf(\"Initializing C Runtime...\\n\");\n    printf(\"Foundation of Modern Computing.\\n\");\n    return 0;\n}"
  },
  2: {
    title: "Module 2: Variables, Data Types & Memory Layout",
    description: "Learn how C allocates space in memory and how to interpret raw data using types.",
    sections: [
      { 
        heading: "Fundamental Data Types", 
        text: "C offers 'int' for whole numbers, 'float' and 'double' for decimals, and 'char' for single characters. The size of these types can vary depending on the system's architecture (32-bit vs 64-bit)." 
      },
      { 
        heading: "Type Qualifiers and Modifiers", 
        text: "You can modify data ranges using 'signed', 'unsigned', 'short', and 'long'. Additionally, 'const' ensures a variable cannot be modified after initialization." 
      },
      {
        heading: "Precision and Format Specifiers",
        text: "C requires precise formatting for I/O. Using %d for decimal, %f for float, %lf for double, and %p for memory addresses is essential for accurate data display."
      }
    ],
    code: "#include <stdio.h>\n\nint main() {\n    unsigned int score = 5000;\n    long double precisionValue = 12.3456789;\n    const char status = 'A';\n\n    printf(\"Score: %u | Status: %c\\n\", score, status);\n    return 0;\n}"
  },
  3: {
    title: "Module 3: Operators & Logical Expressions",
    description: "Manipulate data and control logic using arithmetic, relational, and bitwise operators.",
    sections: [
      { 
        heading: "Arithmetic and Assignment", 
        text: "Beyond standard math, C uses compound assignments like += and *=. The modulus operator (%) is vital for algorithms involving cycles or parity checks." 
      },
      { 
        heading: "Relational and Logical Depth", 
        text: "Logical operators (&&, ||, !) follow short-circuit evaluation. This means in an 'AND' operation, if the first condition is false, the second is never evaluated, saving CPU time." 
      },
      {
        heading: "Bitwise Operations",
        text: "For hardware-level programming, C provides &, |, ^, and ~ to manipulate bits directly, allowing for highly optimized flags and data compression."
      }
    ],
    code: "int x = 10, y = 20;\n// Compound logic and arithmetic\nx += (y > 15) ? 5 : 0; \n\nint bitmask = 0x01;\nint isEnabled = x & bitmask; // Bitwise check"
  },
  4: {
    title: "Module 4: Advanced Control Flow & Branching",
    description: "Master the logic paths of your software using sophisticated branching techniques.",
    sections: [
      { 
        heading: "Nested Conditionals", 
        text: "Complex decision trees are built by nesting if-else blocks. However, excessive nesting can lead to 'spaghetti code,' making readability a priority." 
      },
      { 
        heading: "The Switch-Case Mechanism", 
        text: "Switch statements are more efficient than long if-else chains for discrete values because the compiler often generates a 'jump table' for near-instant lookup." 
      },
      {
        heading: "The Break and Default Keywords",
        text: "In a switch block, 'break' prevents 'fall-through' logic, and 'default' handles any cases not explicitly defined, acting as a logical safety net."
      }
    ],
    code: "int errorCode = 404;\nswitch(errorCode) {\n    case 200: printf(\"Success\"); break;\n    case 404: printf(\"Not Found\"); break;\n    default: printf(\"Unknown State\");\n}"
  },
  5: {
    title: "Module 5: Iterative Logic & Loop Optimization",
    description: "Perform repetitive tasks efficiently while maintaining control over execution cycles.",
    sections: [
      { 
        heading: "The For Loop Lifecycle", 
        text: "A 'for' loop consists of initialization, condition check, and increment/decrement. It is ideal for iterating through arrays or fixed ranges." 
      },
      { 
        heading: "While and Do-While", 
        text: "The 'while' loop checks the condition before the block runs, whereas 'do-while' guarantees the block executes at least once before checking the condition." 
      },
      {
        heading: "Loop Control: Break and Continue",
        text: "The 'break' keyword exits a loop entirely, while 'continue' skips the current iteration and jumps immediately to the next condition check."
      }
    ],
    code: "for(int i = 0; i < 10; i++) {\n    if (i == 5) continue; // Skip 5\n    if (i == 8) break;    // Stop at 8\n    printf(\"%d \", i);\n}"
  },
  6: {
    title: "Module 6: Function Modularization & Scope",
    description: "Learn to build reusable libraries and manage variable lifetime through scoping.",
    sections: [
      { 
        heading: "Function Declarations vs Definitions", 
        text: "Declarations (prototypes) inform the compiler of the function's signature, while definitions provide the actual logic. This allows functions to be used before they are defined." 
      },
      { 
        heading: "Call by Value", 
        text: "By default, C passes arguments by value. This means a copy of the variable is sent to the function, protecting the original data from accidental changes." 
      },
      {
        heading: "Local vs Global Scope",
        text: "Variables declared inside a function (local) exist only during execution. Global variables are accessible everywhere but should be used sparingly to avoid bugs."
      }
    ],
    code: "float calculateTax(float income); // Prototype\n\nint main() {\n    float net = calculateTax(50000.0);\n    return 0;\n}\n\nfloat calculateTax(float income) {\n    return income * 0.2;\n}"
  },
  7: {
    title: "Module 7: Array Structures & Memory Contiguity",
    description: "Store collections of identical data types in sequential memory blocks.",
    sections: [
      { 
        heading: "Memory Contiguity", 
        text: "Arrays in C are stored in a single, continuous block of memory. This makes accessing elements via index extremely fast (O(1) time complexity)." 
      },
      { 
        heading: "Multidimensional Arrays", 
        text: "C supports 2D and 3D arrays, commonly used for matrices, game boards, and image data (pixels represented by rows and columns)." 
      },
      {
        heading: "Static Array Limitations",
        text: "Standard C arrays have a size that must be known at compile-time. Once declared, their size cannot be changed, necessitating dynamic memory for flexible lists."
      }
    ],
    code: "int matrix[2][3] = {{1, 2, 3}, {4, 5, 6}};\nint val = matrix[1][2]; // Accessing 6\n\nchar letters[5] = {'A', 'B', 'C', 'D', 'E'};"
  },
  8: {
    title: "Module 8: Pointers & Indirect Memory Access",
    description: "The core of C programming: interacting directly with hardware addresses.",
    sections: [
      { 
        heading: "The Concept of Address", 
        text: "Every variable sits at a specific numeric address in RAM. A pointer variable simply 'points' to that address, allowing for indirect manipulation." 
      },
      { 
        heading: "Dereferencing Pointers", 
        text: "Using the asterisk (*) on a pointer allows you to 'follow' the address to the actual value. This is used for creating linked lists, trees, and more." 
      },
      {
        heading: "The Danger of Pointers",
        text: "Pointers allow for incredible power but are dangerous. Uninitialized pointers (wild pointers) can corrupt memory and cause system-wide crashes."
      }
    ],
    code: "int target = 100;\nint *p = &target;\n\n*p = 200; // Changes 'target' to 200 indirectly\nprintf(\"Value at %p is %d\", p, *p);"
  },
  9: {
    title: "Module 9: Pointer Arithmetic & Array Decay",
    description: "Understand the deep mathematical relationship between array indices and pointers.",
    sections: [
      { 
        heading: "Arithmetic on Addresses", 
        text: "Adding 1 to an 'int' pointer actually moves the address by 4 bytes (on 32-bit). C handles this automatically based on the data type's size." 
      },
      { 
        heading: "Arrays as Pointers", 
        text: "In C, the name of an array is a constant pointer to its first element. This is why you don't use '&' when passing an array to a function." 
      },
      {
        heading: "Accessing Elements with Pointers",
        text: "The expression arr[i] is mathematically identical to *(arr + i). This pointer-based access is often faster in certain compiler optimizations."
      }
    ],
    code: "double prices[3] = {10.5, 20.5, 30.5};\ndouble *ptr = prices;\n\nfor(int i=0; i<3; i++) {\n    printf(\"Price: %.2f\\n\", *(ptr + i));\n}"
  },
  10: {
    title: "Module 10: Character Sequences & String Handling",
    description: "Process text in C using character arrays and the standard string library.",
    sections: [
      { 
        heading: "The Null-Terminator Standard", 
        text: "C strings are not a separate type; they are char arrays ending in '\\0'. This 'null character' tells functions where the text ends in memory." 
      },
      { 
        heading: "Buffer Safety", 
        text: "When copying strings using functions like strcpy(), you must ensure the destination array is large enough, or you risk a 'Buffer Overflow' security bug." 
      },
      {
        heading: "The <string.h> Library",
        text: "Essential functions include strlen() for length, strcmp() for comparison, and strcat() for joining two strings together."
      }
    ],
    code: "#include <string.h>\n\nchar msg[20] = \"Hello \";\nchar name[] = \"EduStack\";\nstrcat(msg, name); // Combines them\nprintf(\"Final: %s\", msg);"
  },
  11: {
    title: "Module 11: Structures & Custom Data Types",
    description: "Group heterogeneous data types into a single logical entity.",
    sections: [
      { 
        heading: "Defining User-Defined Types", 
        text: "Structures (structs) allow you to bundle different types (int, char, float) together. This is the first step toward Object-Oriented style programming in C." 
      },
      { 
        heading: "Memory Alignment & Padding", 
        text: "The compiler sometimes adds 'invisible' bytes between struct members to align them with CPU word boundaries, slightly increasing memory usage for speed." 
      },
      {
        heading: "Structs and Pointers",
        text: "When using a pointer to a struct, you use the arrow operator (->) instead of the dot (.) to access its members, e.g., studentPtr->age."
      }
    ],
    code: "struct User {\n    int id;\n    char username[20];\n    float rank;\n};\n\nstruct User u1 = {1, \"admin\", 9.5};\nprintf(\"User: %s\", u1.username);"
  },
  12: {
    title: "Module 12: Dynamic Memory Allocation (Heap)",
    description: "Take control of the Heap to manage memory for large or variable-sized datasets.",
    sections: [
      { 
        heading: "The Heap vs the Stack", 
        text: "The stack is for small, short-lived variables. The Heap is a large pool of memory that you can request at runtime for data that needs to persist." 
      },
      { 
        heading: "Malloc, Calloc, and Realloc", 
        text: "Malloc() allocates raw bytes, Calloc() clears them to zero, and Realloc() can expand or shrink an existing memory block as needed." 
      },
      {
        heading: "The Responsibility of Freeing",
        text: "Every byte allocated with malloc must be released with free(). Failing to do so causes a 'Memory Leak', which can eventually crash the entire OS."
      }
    ],
    code: "int *scores = malloc(10 * sizeof(int));\nif (scores == NULL) return 1; // Check for failure\n\nscores[0] = 95;\nfree(scores); // Crucial cleanup"
  },
  13: {
    title: "Module 13: File System I/O Operations",
    description: "Learn to read, write, and manage permanent data storage on disk.",
    sections: [
      { 
        heading: "Streams and File Pointers", 
        text: "C treats files as 'streams' of bytes. You interact with them through a FILE pointer, which tracks your current position within the file." 
      },
      { 
        heading: "Safe I/O Practices", 
        text: "Always check if a file opened successfully before reading. Use functions like fgets() instead of gets() to prevent reading past the end of the data." 
      },
      {
        heading: "Binary vs Text Modes",
        text: "Text mode processes characters and handles newlines, while binary mode ('rb', 'wb') treats the file as raw 1s and 0s, ideal for images or custom data files."
      }
    ],
    code: "FILE *f = fopen(\"log.txt\", \"a\");\nif (f != NULL) {\n    fprintf(f, \"Timestamp: %s\", \"User Logged In\\n\");\n    fclose(f);\n}"
  },
  14: {
    title: "Module 14: Preprocessor Macros & Directives",
    description: "Optimize your code before it ever reaches the compiler.",
    sections: [
      { 
        heading: "The Preprocessor Role", 
        text: "The preprocessor scans your code for # symbols. It replaces text, includes other files, and decides which code to include based on system conditions." 
      },
      { 
        heading: "Macros and Inlining", 
        text: "#define can create constants or 'function-like' macros. Since these are replaced as text, they have zero function-call overhead, making code faster." 
      },
      {
        heading: "Conditional Compilation",
        text: "Using #ifdef and #ifndef, you can write code that only compiles on Windows, or only on Linux, allowing for highly portable software."
      }
    ],
    code: "#define MAX_USERS 100\n#define SQUARE(x) ((x) * (x))\n\n#ifdef _WIN32\n   // Windows specific code\n#endif"
  },
  15: {
    title: "Module 15: Software Engineering & Final Capstone",
    description: "Apply your C knowledge to build high-performance, real-world terminal applications.",
    sections: [
      { 
        heading: "The Final Architecture", 
        text: "Professional C programs use header files (.h) for declarations and source files (.c) for logic. This 'Modular Programming' is key to large-scale systems." 
      },
      { 
        heading: "The Build System", 
        text: "Learn to use 'Makefiles' to automate the compilation of dozens of files into a single executable, managing dependencies efficiently." 
      },
      {
        heading: "Beyond C Mastery",
        text: "With C mastered, you are ready for C++, Data Structures, Operating System kernel development, or high-speed driver programming."
      }
    ],
    code: "int main(int argc, char *argv[]) {\n    printf(\"Total Arguments: %d\\n\", argc);\n    printf(\"C Mastery Path Complete.\\n\");\n    return 0;\n}"
  }
};