export const lessonContent = {
    1: {
        title: "Module 1: Java Fundamentals & Architecture",
        badge: "Free",
        description: "Java is a high-level, class-based, object-oriented programming language designed for portability, robustness, and high performance in enterprise environments.",
        sections: [
            {
                heading: "The 'WORA' Principle & Bytecode",
                text: "Java's core strength is 'Write Once, Run Anywhere'. Unlike languages compiled for specific hardware, Java is compiled into platform-independent Bytecode (.class files). The Java Virtual Machine (JVM) then interprets or JIT-compiles this code for the host OS."
            },
            {
                heading: "The JDK, JRE, and JVM Trinity",
                text: "The JVM (Virtual Machine) runs the code. The JRE (Runtime Environment) includes the JVM plus core libraries. The JDK (Development Kit) includes everything in the JRE plus development tools like 'javac' and 'debugger'."
            },
            {
                heading: "Java Memory Management",
                text: "Java provides automatic Garbage Collection (GC), which identifies and deletes unused objects in the Heap memory, preventing most memory leaks that plague C++ developers."
            }
        ],
        code: `public class Main {\n    // The entry point of every Java application\n    public static void main(String[] args) {\n        String platform = "EduStack Pro";\n        System.out.println("Hello " + platform + "!");\n        System.out.println("JVM Architecture is active.");\n    }\n}`
    },
    2: {
        title: "Module 2: Advanced Control Flow & Logic",
        badge: "Free",
        description: "Master the execution path of your applications using complex conditional logic, switch expressions, and specialized loop structures.",
        sections: [
            {
                heading: "Modern Switch Expressions",
                text: "Newer versions of Java (14+) introduced switch expressions that can return values directly and use arrow (->) syntax, eliminating the need for 'break' statements and reducing boilerplate."
            },
            {
                heading: "Loop Control: Break and Continue",
                text: "While 'for' and 'while' loops handle repetition, 'break' allows for immediate exit from a loop, and 'continue' skips the current iteration to start the next one immediately."
            },
            {
                heading: "Enhanced For-Each Loop",
                text: "The for-each loop is the standard way to iterate through Collections and Arrays, ensuring you never encounter an IndexOutOfBoundsException."
            }
        ],
        code: `// Using a Switch Expression to return a value\nString result = switch (day) {\n    case 1, 5 -> "Busy Day";\n    case 6, 7 -> "Weekend";\n    default -> "Normal Working Day";\n};\n\nfor (int i = 1; i <= 10; i++) {\n    if (i % 2 != 0) continue; // Skip odds\n    System.out.println("Even: " + i);\n}`
    },
    3: {
        title: "Module 3: RESTful API Design with Spring",
        badge: "Free",
        description: "REST (Representational State Transfer) is the industry standard for web services. Learn to build scalable APIs using Spring Boot.",
        sections: [
            {
                heading: "The Controller Tier",
                text: "The @RestController is a specialized version of @Controller that automatically adds @ResponseBody to every method, ensuring data is returned as JSON or XML instead of a View template."
            },
            {
                heading: "HTTP Methods & Semantics",
                text: "REST relies on standard HTTP verbs: GET for fetching, POST for creating, PUT for full updates, PATCH for partial updates, and DELETE for removal."
            },
            {
                heading: "Path Variables vs. Request Parameters",
                text: "Use @PathVariable for resource IDs (e.g., /users/5) and @RequestParam for filtering or searching (e.g., /users?role=admin)."
            }
        ],
        code: `@RestController\n@RequestMapping("/api/v1/products")\npublic class ProductController {\n\n    @GetMapping("/{id}")\n    public ResponseEntity<Product> getProduct(@PathVariable Long id) {\n        // Logic to find product\n        return ResponseEntity.ok(new Product(id, "Java Book"));\n    }\n}`
    },
    4: {
        title: "Module 4: Spring Data JPA & ORM",
        badge: "Free",
        description: "Object-Relational Mapping (ORM) bridges the gap between Java objects and relational database tables.",
        sections: [
            {
                heading: "Entities and Persistence",
                text: "The @Entity annotation maps a Java class to a database table. Each instance of the class represents a row, and fields represent columns."
            },
            {
                heading: "JpaRepository Power",
                text: "By extending JpaRepository<Entity, ID>, you gain access to powerful methods like save(), findById(), and delete() without writing a single line of SQL code."
            },
            {
                heading: "Derived Query Methods",
                text: "Spring Data can generate SQL based on method names. For example, 'findByEmail(String email)' automatically generates a 'SELECT * FROM users WHERE email = ?' query."
            }
        ],
        code: `@Entity\npublic class User {\n    @Id\n    @GeneratedValue(strategy = GenerationType.IDENTITY)\n    private Long id;\n    private String username;\n}\n\n@Repository\npublic interface UserRepository extends JpaRepository<User, Long> {\n    Optional<User> findByUsername(String name);\n}`
    },
    5: {
        title: "Module 5: MySQL & Database Connectivity",
        badge: "Free",
        description: "Configure your application to persist data in a production-ready MySQL environment.",
        sections: [
            {
                heading: "The Datasource Connection",
                text: "Spring Boot uses HikariCP by default for connection pooling, which manages a pool of database connections to improve performance and resource utilization."
            },
            {
                heading: "Hibernate DDL-Auto Strategies",
                text: "The 'ddl-auto' property controls how Hibernate handles schema changes. 'update' modifies the existing schema, while 'validate' only checks if the schema matches the entities."
            },
            {
                heading: "MySQL Dialects",
                text: "Specifying the MySQL8Dialect ensures that Hibernate generates SQL syntax optimized specifically for modern MySQL features."
            }
        ],
        code: `# application.properties\nspring.datasource.url=jdbc:mysql://localhost:3306/edustack_db\nspring.datasource.username=root\nspring.datasource.password=secret\nspring.jpa.hibernate.ddl-auto=update\nspring.jpa.show-sql=true`
    },
    6: {
        title: "Module 6: Enterprise Service Layer",
        badge: "Basic",
        description: "Organize your application logic into a dedicated service layer to ensure reusability and maintainability.",
        sections: [
            {
                heading: "Separation of Concerns",
                text: "The Service layer acts as a buffer between the Web Controller and the Data Repository. Controllers should only handle requests; Services should handle the actual business rules."
            },
            {
                heading: "The @Service Annotation",
                text: "Marking a class with @Service makes it a Spring-managed Bean, allowing it to be easily injected into other components using Dependency Injection."
            },
            {
                heading: "Transactional Boundaries",
                text: "Using @Transactional on a service method ensures that all database operations within that method either succeed together or fail together (Rollback)."
            }
        ],
        code: `@Service\npublic class EnrollmentService {\n    @Autowired\n    private CourseRepository repo;\n\n    @Transactional\n    public void enrollUser(Long userId, Long courseId) {\n        // Business logic: check eligibility, update balance, etc.\n        repo.saveEnrollment(userId, courseId);\n    }\n}`
    },
    7: {
        title: "Module 7: Global Exception Handling",
        badge: "Basic",
        description: "Implement a robust error-handling strategy to ensure your API always returns meaningful feedback to clients.",
        sections: [
            {
                heading: "The @ControllerAdvice Pattern",
                text: "This annotation allows you to write a single class that handles exceptions globally across all your @RestControllers, centralizing your error logic."
            },
            {
                heading: "Custom Exception Classes",
                text: "Instead of throwing generic RuntimeExceptions, create domain-specific ones like UserNotFoundException or InsufficientFundsException for better clarity."
            },
            {
                heading: "Standardized Error Responses",
                text: "Always return a consistent JSON structure for errors, including a timestamp, status code, and descriptive message."
            }
        ],
        code: `@RestControllerAdvice\npublic class GlobalErrorHandler {\n    @ExceptionHandler(UserNotFoundException.class)\n    public ResponseEntity<ErrorLog> handleUserEmpty(UserNotFoundException ex) {\n        ErrorLog error = new ErrorLog("NOT_FOUND", ex.getMessage());\n        return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);\n    }\n}`
    },
    8: {
        title: "Module 8: Security & Authentication",
        badge: "Basic",
        description: "Secure your endpoints using Spring Security, including form-based login and Role-Based Access Control (RBAC).",
        sections: [
            {
                heading: "Security Filter Chain",
                text: "Spring Security works through a series of filters. You can configure which URLs are 'permitted all' (like login/register) and which require 'authenticated' status."
            },
            {
                heading: "Password Encoding",
                text: "Never store passwords in plain text. Use BCryptPasswordEncoder to hash passwords with a salt before saving them to the database."
            },
            {
                heading: "Method Level Security",
                text: "Use @PreAuthorize(\"hasRole('ADMIN')\") to protect specific service methods from being called by users with insufficient privileges."
            }
        ],
        code: `@Configuration\n@EnableWebSecurity\npublic class SecurityConfig {\n    @Bean\n    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {\n        return http.csrf().disable()\n            .authorizeHttpRequests()\n            .requestMatchers("/api/admin/**").hasRole("ADMIN")\n            .anyRequest().authenticated().and().build();\n    }\n}`
    },
    9: {
        title: "Module 9: Performance & Memory Optimization",
        badge: "Basic",
        description: "Dive deep into the JVM Heap and Stack to understand how Java manages Strings and object life cycles.",
        sections: [
            {
                heading: "Immutable Strings",
                text: "Strings in Java are immutable. Every time you modify a String, a new object is created. For heavy manipulation, learn to use StringBuilder or StringBuffer."
            },
            {
                heading: "The String Constant Pool",
                text: "To save memory, Java stores string literals in a special pool. Reusing the same literal points to the same memory address, saving significant overhead."
            },
            {
                heading: "Stack vs. Heap",
                text: "Primitive variables and method calls live on the Stack (fast, short-lived), while all objects live on the Heap (slower, managed by Garbage Collector)."
            }
        ],
        code: `// StringBuilder is much faster for loops\nStringBuilder sb = new StringBuilder();\nfor(int i=0; i<1000; i++) {\n    sb.append("data").append(i);\n}\nString finalResult = sb.toString();\n\n// String interning\nString s1 = "Java";\nString s2 = "Java";\nSystem.out.println(s1 == s2); // Output: true`
    },
    10: {
        title: "Module 10: Master the Collections Framework",
        badge: "Basic",
        description: "Learn to choose the right data structure for your specific use case to maximize application efficiency.",
        sections: [
            {
                heading: "List Hierarchy",
                text: "ArrayList offers fast O(1) access by index but is slow for insertions in the middle. LinkedList is better for frequent insertions but uses more memory."
            },
            {
                heading: "Sets and Uniqueness",
                text: "HashSet uses a Hash Table to ensure no duplicate elements exist. TreeSet sorts your elements automatically using their natural order."
            },
            {
                heading: "Maps and Key-Value Pairs",
                text: "HashMap is the king of data retrieval. Understand how 'hashCode()' and 'equals()' work together to store and find data in O(1) time."
            }
        ],
        code: `Map<Integer, String> userMap = new HashMap<>();\nuserMap.put(101, "Alice");\nuserMap.put(102, "Bob");\n\n// Streams API (Java 8+) integration\nList<String> activeUsers = userMap.values().stream()\n    .filter(name -> name.startsWith("A"))\n    .collect(Collectors.toList());`
    },
    11: {
        title: "Module 11: Microservices Architecture",
        badge: "Premium",
        description: "Transition from monolithic applications to a distributed system of independent, communicating services.",
        sections: [
            {
                heading: "What are Microservices?",
                text: "Microservices involve breaking a large app into small services that do one thing well. They communicate over the network, usually via REST or Messaging."
            },
            {
                heading: "Service Discovery with Eureka",
                text: "In a dynamic cloud environment, IP addresses change constantly. Eureka acts as a phone book where services register their location so others can find them."
            },
            {
                heading: "Configuration Management",
                text: "Spring Cloud Config allows you to manage the properties of all your services in one central Git repository, enabling updates without restarts."
            }
        ],
        code: `// Eureka Client configuration\n@EnableDiscoveryClient\n@SpringBootApplication\npublic class InventoryServiceApp {\n    public static void main(String[] args) {\n        SpringApplication.run(InventoryServiceApp.class, args);\n    }\n}`
    },
    12: {
        title: "Module 12: API Gateway & Load Balancing",
        badge: "Premium",
        description: "Control traffic and implement cross-cutting concerns like security and rate limiting at the edge of your network.",
        sections: [
            {
                heading: "Spring Cloud Gateway",
                text: "The Gateway is the single entry point for all clients. It routes requests to the appropriate microservice based on the URL path."
            },
            {
                heading: "Client-Side Load Balancing",
                text: "Using Spring Cloud LoadBalancer (formerly Ribbon), the gateway can distribute traffic across multiple instances of a service to ensure high availability."
            },
            {
                heading: "Edge Concerns",
                text: "Gateways are perfect for handling authentication (JWT validation), logging, and rate limiting (preventing DDoS) before traffic hits your internal services."
            }
        ],
        code: `spring:\n  cloud:\n    gateway:\n      routes:\n        - id: order-service\n          uri: lb://ORDER-SERVICE\n          predicates:\n            - Path=/api/orders/**\n          filters:\n            - AddRequestHeader=X-Source, EduStack`
    },
    13: {
        title: "Module 13: Docker & Containerization",
        badge: "Premium",
        description: "Package your Java application and all its dependencies into a single, portable container image.",
        sections: [
            {
                heading: "The Power of Containers",
                text: "Docker solves the 'it works on my machine' problem. A container includes the OS, the JRE, your JAR file, and your config, ensuring it runs exactly the same everywhere."
            },
            {
                heading: "Multi-Stage Builds",
                text: "Professional Dockerfiles use multi-stage builds: one stage to compile the code using Maven/JDK, and a second tiny stage to run the app using just a slim JRE."
            },
            {
                heading: "Docker Compose",
                text: "Use Compose to spin up your Spring Boot app, its MySQL database, and its Redis cache all with a single command: 'docker-compose up'."
            }
        ],
        code: `# Build Stage\nFROM maven:3.8-openjdk-17 AS build\nCOPY . .\nRUN mvn clean package -DskipTests\n\n# Run Stage\nFROM openjdk:17-slim\nCOPY --from=build /target/*.jar app.jar\nEXPOSE 8080\nENTRYPOINT ["java", "-jar", "app.jar"]`
    },
    14: {
        title: "Module 14: Event-Driven Systems with Kafka",
        badge: "Premium",
        description: "Build high-throughput, fault-tolerant systems using asynchronous event streaming.",
        sections: [
            {
                heading: "Asynchronous Communication",
                text: "Instead of Service A waiting for Service B to respond (Synchronous), Service A drops a message in Kafka and moves on. This decouples services and improves performance."
            },
            {
                heading: "Topics, Producers, and Consumers",
                text: "Producers send data to 'Topics'. Consumers subscribe to those topics. Kafka stores these messages on disk, allowing consumers to read them even if they were offline when sent."
            },
            {
                heading: "Fault Tolerance",
                text: "Kafka replicates data across multiple brokers. If one server fails, the data is still safe and the system keeps running."
            }
        ],
        code: `// Producer Example\n@Autowired\nprivate KafkaTemplate<String, String> kafkaTemplate;\n\npublic void sendMessage(String msg) {\n    kafkaTemplate.send("user-notifications", msg);\n}\n\n// Consumer Example\n@KafkaListener(topics = "user-notifications", groupId = "group_id")\npublic void consume(String message) {\n    System.out.println("Received Notification: " + message);\n}`
    },
    15: {
        title: "Module 15: CI/CD & Cloud Deployment",
        badge: "Premium",
        description: "Automate the entire lifecycle of your application from code commit to cloud production.",
        sections: [
            {
                heading: "Continuous Integration (CI)",
                text: "Every time you push code to GitHub, a runner automatically builds your project and runs all unit tests. If a test fails, the build is rejected, maintaining code quality."
            },
            {
                heading: "Continuous Deployment (CD)",
                text: "If the CI build passes, the code is automatically containerized and deployed to a cloud provider like AWS (Elastic Beanstalk) or Azure."
            },
            {
                heading: "Infrastructure as Code (IaC)",
                text: "Modern DevOps uses tools like Terraform or CloudFormation to define servers and databases using code, making environment setup repeatable and version-controlled."
            }
        ],
        code: `name: Java CI/CD with Maven\non: [push]\njobs:\n  build-and-deploy:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v3\n      - name: Set up JDK 17\n        uses: actions/setup-java@v3\n        with: { java-version: '17', distribution: 'temurin' }\n      - name: Build with Maven\n        run: mvn package\n      - name: Deploy to AWS\n        run: ./deploy-script.sh`
    }
};