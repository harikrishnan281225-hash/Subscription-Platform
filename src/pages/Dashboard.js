import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { allCourses } from '../data'; 
import '../App.css'; 

// Centralized structured programming problems matching all 6 platform paths
const allCourseQuests = {
    java: [
        { q: "Write a method framework to evaluate if an integer string represents a numeric palindrome. (Include loop controls, modulo, and validation checks).", placeholder: "public boolean isPalindrome(int x) {\n    // Type code logic here\n}", keywords: ["while", "%", "/", "=="] },
        { q: "Create a standard single-pass function mapping two element positions summation matching targets.", placeholder: "public int[] twoSum(int[] nums, int target) {\n    \n}", keywords: ["HashMap", "containsKey", "new int[]"] },
        { q: "Build a processing sequence checking code block enclosures validation using typical collection wrappers.", placeholder: "public boolean isValid(String s) {\n    \n}", keywords: ["Stack", "push", "pop", "isEmpty"] },
        { q: "Define a sorting runtime module consolidating two independent sorted source sequences array bounds.", placeholder: "public void merge(int[] nums1, int m, int[] nums2, int n) {\n    \n}", keywords: ["while", "System.arraycopy"] },
        { q: "Write a utility checking string inversion tracking elements iteration parameters manually.", placeholder: "public String reverseString(String s) {\n    \n}", keywords: ["StringBuilder", "append", "reverse"] },
        { q: "Track a frequency counter validation evaluating custom structures duplicates existence maps.", placeholder: "public boolean containsDuplicate(int[] nums) {\n    \n}", keywords: ["HashSet", "add", "contains"] },
        { q: "Create a sequential numeric array processing division routine returning standard text representations strings parsing conditions.", placeholder: "public List<String> fizzBuzz(int n) {\n    \n}", keywords: ["% 3", "% 5", "Fizz", "Buzz"] }
    ],
    mysql: [
        { q: "Select all custom records attributes context mapping data rows out of an 'employees' storage collection.", placeholder: "-- Write your SQL query here\nSELECT ", keywords: ["SELECT", "*", "FROM", "employees"] },
        { q: "Filter items rows matching an explicit category expression where product costs evaluate above 100 units limit rules.", placeholder: "SELECT * FROM products WHERE ", keywords: ["WHERE", "price", "> 100", "AND"] },
        { q: "Build a grouping collection evaluation summarizing total distinct counts of requests bound per client identity.", placeholder: "SELECT customer_id, COUNT(*) FROM orders ", keywords: ["GROUP BY", "customer_id", "COUNT"] },
        { q: "Compose a shared records compilation structural join cross referencing employee descriptions against departments mapping keys.", placeholder: "SELECT employee_name, department_name FROM employees ", keywords: ["INNER JOIN", "ON", "department_id"] },
        { q: "Isolate precise top-tier pricing metrics pulling only five absolute highest records indexes sequences safely.", placeholder: "SELECT * FROM salaries ", keywords: ["ORDER BY", "DESC", "LIMIT 5"] },
        { q: "Write an nested isolated relational evaluation pipeline extracting records whose balances track above systemic base averages.", placeholder: "SELECT * FROM employees WHERE salary > (", keywords: ["SELECT", "AVG", "FROM"] },
        { q: "Design a data operational updates declaration tweaking configuration statuses targeting user registrations dates context boundaries.", placeholder: "UPDATE users SET status = 'Active' ", keywords: ["UPDATE", "SET", "WHERE", "signup_date"] }
    ],
    javascript: [
        { q: "Write a cleaner high-order sequence screening block filtering array items strictly evaluating matching division remainders.", placeholder: "function filterEvenNumbers(arr) {\n    \n}", keywords: ["filter", "%", "===", "return"] },
        { q: "Design an execution delay interceptor mechanism managing function execution windows.", placeholder: "function debounce(func, delay) {\n    \n}", keywords: ["setTimeout", "clearTimeout", "apply"] },
        { q: "Convert deeply layered composite entity records structural fields mapping deep cloning operations recursively or natively.", placeholder: "function deepClone(obj) {\n    \n}", keywords: ["JSON.parse", "JSON.stringify", "structuredClone"] },
        { q: "Implement async pipeline structures collecting third-party resource responses tracking validation boundaries securely.", placeholder: "async function getData(url) {\n    \n}", keywords: ["fetch", "await", "json", "try", "catch"] },
        { q: "Flatten highly complex multidimensional variable element sequence groupings into unified single surface vectors.", placeholder: "function flattenArray(arr) {\n    \n}", keywords: ["flat", "reduce", "concat"] },
        { q: "Write an optimization test determining prime mathematical traits over scalar integers loops efficiently.", placeholder: "function isPrime(num) {\n    \n}", keywords: ["Math.sqrt", "for", "return"] },
        { q: "Construct an objects keys traversal configuration aggregator processing interior map counts dynamically.", placeholder: "function aggregateProps(obj) {\n    \n}", keywords: ["Object.keys", "reduce", "forEach"] }
    ],
    python: [
        { q: "Leverage a lightweight direct inline matrix comprehension computing element square operations list outputs directly.", placeholder: "def square_numbers(nums):\n    ", keywords: ["return", "[", "**2", "for", "in]"] },
        { q: "Create an adaptive payload dictionary update mapping step fusing disjoint keyword argument configurations expressions.", placeholder: "def merge_dicts(d1, d2):\n    ", keywords: ["**d1", "**d2", "update"] },
        { q: "Open resource streams checking absolute layout records length metrics automatically managing closing procedures tracking paths context.", placeholder: "def count_lines(filepath):\n    ", keywords: ["with open", "as", "readlines", "len"] },
        { q: "Write an anagram comparison layout testing element components counts equality matching simple standard string arrangements.", placeholder: "def is_anagram(s1, s2):\n    ", keywords: ["sorted", "=="] },
        { q: "Filter values iteratively isolating odd sequences leverage direct functional conditional definitions lambdas pipelines expressions.", placeholder: "def filter_odds(nums):\n    ", keywords: ["lambda", "filter", "% 2 !="] },
        { q: "Construct a generator processing stream mapping execution state pipelines to output continuous lazy loops markers components.", placeholder: "def infinite_sequence():\n    ", keywords: ["while True:", "yield"] },
        { q: "Wrap indexing lookup components inside local interception boundaries outputting fallbacks cleanly during array extraction failures.", placeholder: "def safe_get(lst, idx):\n    ", keywords: ["try:", "except", "IndexError:", "return"] }
    ],
    cpp: [
        { q: "Traverse a generic standard native structural continuous vector returning its absolute maximum integer item pointer cleanly.", placeholder: "int findMax(int arr[], int n) {\n    \n}", keywords: ["for", "arr[i]", "max"] },
        { q: "Implement variables address alterations exchanging parameters memory mappings directly passing pointers values references contexts.", placeholder: "void swapValues(int* a, int* b) {\n    \n}", keywords: ["*", "temp", "= *"] },
        { q: "Write standard public visibility properties tracking private properties variables definitions inside student tracking objects blueprints structures.", placeholder: "class Student {\nprivate:\n    int id;\npublic:\n    ", keywords: ["void setId", "int getId", "return"] },
        { q: "Inject element blocks sequentially tracking resizing templates vector buffers patterns directly tracking stack changes indicators.", placeholder: "void populateVector(std::vector<int>& v) {\n    \n}", keywords: ["push_back", "for", "vector<int>"] },
        { q: "Open systematic logging context streams writing records lines directly into explicit disk configuration outputs tracks.", placeholder: "void writeLog(std::string msg) {\n    \n}", keywords: ["ofstream", "open", "<<", "close"] },
        { q: "Evaluate structural indices sequence calculations matching standard numeric parameters indices outputs using classic recursive logic configurations.", placeholder: "int fibonacci(int n) {\n    \n}", keywords: ["if", "return", "fibonacci", "+"] },
        { q: "Implement standard mid-point slicing logic optimization scanning index arrays values sets systematically matching binary evaluation thresholds.", placeholder: "int binarySearch(int arr[], int low, int high, int x) {\n    \n}", keywords: ["while", "mid =", "low +", "high = mid"] }
    ],
    c: [
        { q: "Manually compute characters collection array length properties terminating loop procedures exactly upon meeting empty markers bytes elements strings.", placeholder: "int stringLength(char s[]) {\n    \n}", keywords: ["while", "'\\0'", "return"] },
        { q: "Dynamically instantiate continuous runtime memory blocks on system heap space frameworks evaluating dimensions scales bounds criteria explicitly.", placeholder: "int* allocateBuffer(int size) {\n    \n}", keywords: ["malloc", "sizeof", "return", "int*"] },
        { q: "Create tracking records metadata specifications defining book objects containing standard nested string layouts arrays structures contexts.", placeholder: "struct Book {\n    \n};", keywords: ["struct", "char", "int", ";"] },
        { q: "Instantiate stream pointer pointers evaluating text targets logs contents matching operational reading file permissions.", placeholder: "void parseDataFile() {\n    \n}", keywords: ["FILE", "fopen", "\"r\"", "fclose"] },
        { q: "Evaluate masking conditions querying integer flags bytes directly utilizing native shifts configurations patterns checks.", placeholder: "int verifyBit(int num, int bitPos) {\n    \n}", keywords: ["<<", "&", "return"] },
        { q: "Order structural element spaces iteratively tracking manual indices variations changes swaps bubbles configurations arrays tracks.", placeholder: "void bubbleSort(int arr[], int n) {\n    \n}", keywords: ["for", "if", "temp =", "arr[j]"] },
        { q: "Construct a clean functional recursion pipeline calculating factorial integer dimensions tracking product markers outputs recursively.", placeholder: "long long factorial(int n) {\n    \n}", keywords: ["if", "return 1", "* factorial"] }
    ]
};

const Dashboard = ({ user, setUser }) => {
    const navigate = useNavigate();
    
    // Separated Home from Course listing dashboard tab hooks. Defaults directly to 'home'
    const [activeTab, setActiveTab] = useState('home');
    const [selectedCourse, setSelectedCourse] = useState('java');
    const [currentModuleIdx, setCurrentModuleIdx] = useState(0);
    const [showMotivation, setShowMotivation] = useState(false);
    const [quote, setQuote] = useState("");
    const [viewingCode, setViewingCode] = useState(null);

    const [projects] = useState([
        { 
            id: "dice-roller", 
            title: "Dice Roller App", 
            tech: "JavaScript", 
            difficulty: "Easy", 
            icon: "🎲", 
            path: "/project/dice-roller", 
            color: "#f72585",
            code: `// Full Dice Roller Implementation\n\nfunction rollDice() {\n  const dice = document.getElementById('dice');\n  dice.classList.add('shake');\n  \n  setTimeout(() => {\n    const result = Math.floor(Math.random() * 6) + 1;\n    dice.innerText = result;\n    dice.classList.remove('shake');\n    console.log("User rolled a: " + result);\n  }, 500);\n}\n\n// Add CSS shake animation to complete the effect\n/* .shake { animation: shake 0.5s; } */`
        },
        { 
            id: "todo-list", 
            title: "Smart To-Do List", 
            tech: "Java", 
            difficulty: "Simple", 
            icon: "📝", 
            path: "/project/todo-list", 
            color: "#4cc9f0",
            code: `// Full Java Todo Logic\nimport java.util.ArrayList;\nimport java.util.List;\n\npublic class TodoManager {\n    private List<Task> tasks = new ArrayList<>();\n\n    public void addTask(String desc) {\n        tasks.add(new Task(desc));\n    }\n\n    public void completeTask(int index) {\n        if (index >= 0 && index < tasks.size()) {\n            tasks.get(index).setCompleted(true);\n        }\n    }\n\n    class Task {\n        private String description;\n        private boolean completed = false;\n        public Task(String d) { this.description = d; }\n        // Standard Getters/Setters...\n    }\n}`
        },
        { 
            id: "weather-dashboard", 
            title: "Weather Dashboard", 
            tech: "JavaScript", 
            difficulty: "Medium", 
            icon: "☁️", 
            path: "/project/weather-dashboard", 
            color: "#4895ef",
            code: `// Full Weather API Fetch Logic\nconst API_KEY = 'your_api_key_here';\n\nasync function fetchWeather(city) {\n    try {\n        const response = await fetch(\n            \`https://api.openweathermap.org/data/2.5/weather?q=\${city}&units=metric&appid=\${API_KEY}\`\n        );\n        if (!response.ok) throw new Error("City not found");\n        \n        const data = await response.json();\n        displayWeather(data);\n    } catch (err) {\n        console.error("Fetch error:", err.message);\n    }\n}\n\nfunction displayWeather(data) {\n    document.getElementById('temp').innerText = \`\${data.main.temp}°C\`;\n    document.getElementById('desc').innerText = data.weather[0].description;\n}`
        },
        { 
            id: "personal-portfolio", 
            title: "Personal Portfolio", 
            tech: "HTML/CSS", 
            difficulty: "Easy", 
            icon: "📁", 
            path: "/project/personal-portfolio", 
            color: "#560bad",
            code: `\n<!DOCTYPE html>\n<html lang="en">\n<head>\n    <style>\n        :root { --main-color: #4361ee; }\n        body { font-family: 'Segoe UI', sans-serif; margin: 0; }\n        nav { background: #1a1a2e; padding: 1rem; color: white; }\n        .hero { height: 80vh; display: flex; align-items: center; justify-content: center; }\n    </style>\n</head>\n<body>\n    <nav><h1>DevName</h1></nav>\n    <section class="hero">\n        <div>\n            <h2>Building digital experiences.</h2>\n            <p>Full-stack developer focused on React and Java.</p>\n        </div>\n    </section>\n</body>\n</html>`
        },
        { 
            id: "currency-converter", 
            title: "Currency Converter", 
            tech: "JavaScript", 
            difficulty: "Medium", 
            icon: "💱", 
            path: "/project/currency-converter", 
            color: "#f3722c",
            code: `// Full Conversion Logic with Exchange Rates\nconst rates = { "USD": 1.0, "EUR": 0.92, "INR": 83.15 };\n\nfunction performConversion() {\n    const amount = parseFloat(document.getElementById('amount').value);\n    const from = document.getElementById('from').value;\n    const to = document.getElementById('to').value;\n\n    if (isNaN(amount)) return;\n\n    // Convert to Base (USD) then to Target\n    const baseValue = amount / rates[from];\n    const result = baseValue * rates[to];\n\n    document.getElementById('output').innerText = \n        \`\${amount} \${from} = \${result.toFixed(2)} \${to}\`;\n}`
        },
        { 
            id: "password-generator", 
            title: "Password Generator", 
            tech: "JavaScript", 
            difficulty: "Easy", 
            icon: "🔐", 
            path: "/project/password-generator", 
            color: "#3a0ca3",
            code: `// Full Secure Password Generator\nfunction generatePassword(length = 12) {\n    const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";\n    let password = "";\n    \n    const array = new Uint32Array(length);\n    window.crypto.getRandomValues(array);\n\n    for (let i = 0; i < length; i++) {\n        password += charset[array[i] % charset.length];\n    }\n    \n    return password;\n}\n\n// Implementation\nconst newSecurePass = generatePassword(16);\nconsole.log("Generated:", newSecurePass);`
        }
    ]);
    
    const [chatInput, setChatInput] = useState("");
    const [chatHistory, setChatHistory] = useState([{ role: 'ai', text: 'Hello! I am your EduStack Study Assistant. Ask me anything about your current course.' }]);
    
    const [questStep, setQuestStep] = useState(0);
    const [userAnswer, setUserAnswer] = useState("");
    const [feedback, setFeedback] = useState("");

    const modulesMetadata = [{ id: 1, tier: "Free" }, { id: 2, tier: "Free" }, { id: 3, tier: "Free" }, { id: 4, tier: "Free" }, { id: 5, tier: "Free" }, { id: 6, tier: "Basic" }, { id: 7, tier: "Basic" }, { id: 8, tier: "Basic" }, { id: 9, tier: "Basic" }, { id: 10, tier: "Basic" }, { id: 11, tier: "Premium" }, { id: 12, tier: "Premium" }, { id: 13, tier: "Premium" }, { id: 14, tier: "Premium" }, { id: 15, tier: "Premium" }];
    const quotes = ["Clean code always looks like it was written by someone who cares.", "The only way to learn a new programming language is by writing programs in it.", "Don't comment bad code—rewrite it."];

    const currentCourseTrackKey = selectedCourse || 'java';
    const activeQuestsList = allCourseQuests[currentCourseTrackKey] || allCourseQuests['java'];
    const currentQuestIndex = questStep % activeQuestsList.length;
    const currentQuestItem = activeQuestsList[currentQuestIndex];

    useEffect(() => { window.scrollTo(0, 0); }, [currentModuleIdx, activeTab]);
    useEffect(() => { if (user && user.currentModule) { setCurrentModuleIdx(user.currentModule - 1); } }, [user]);
    
    useEffect(() => { 
        setQuestStep(0); 
        setUserAnswer(""); 
        setFeedback(""); 
    }, [selectedCourse]);

    useEffect(() => {
        if (currentQuestItem) {
            setUserAnswer(currentQuestItem.placeholder || "");
        }
    }, [questStep, selectedCourse]);

    const updateProgressInDB = async (newModuleValue) => {
        try {
            const response = await axios.put(`http://localhost:8080/api/users/${user.email}/progress`, { currentModule: newModuleValue });
            if (response.status === 200) { setUser({ ...user, currentModule: newModuleValue }); }
        } catch (error) { console.error("Sync Error:", error); }
    };

    const handleAIChat = () => {
        if (!chatInput) return;
        const newHistory = [...chatHistory, { role: 'user', text: chatInput }];
        setChatHistory(newHistory);
        setChatInput("");
        setTimeout(() => {
            setChatHistory([...newHistory, { role: 'ai', text: `Tutor: Great question! To dive deeper into "${chatInput}", please check the Module ${currentModuleIdx + 1} documentation below.` }]);
        }, 600);
    };

    const handleQuestSubmit = () => {
        if (!currentQuestItem) return;
        
        const answerText = userAnswer || "";
        const allKeywordsMatch = currentQuestItem.keywords.every(kw => answerText.includes(kw));

        if (allKeywordsMatch && answerText.trim().length > currentQuestItem.placeholder.trim().length) {
            setFeedback("✅ Correct code solution! Proceeding to next challenge...");
            setTimeout(() => { 
                setQuestStep(prev => prev + 1); 
                setFeedback(""); 
            }, 1500);
        } else { 
            setFeedback(`❌ Logic or Syntax structure verification failed. Make sure you use the necessary syntax parts.`); 
        }
    };

    const checkAccess = (tier) => {
        if (tier === "Free") return true;
        if (tier === "Basic" && (user.plan === "Basic" || user.plan === "Premium")) return true;
        if (tier === "Premium" && user.plan === "Premium") return true;
        return false;
    };

    if (!user) return <div style={{padding: '40px', textAlign: 'center', backgroundColor: '#1a1a2e', height: '100vh', color: '#fff'}}><Link to="/" style={{color: '#4cc9f0'}}>Session expired. Please Login</Link></div>;

    const currentCourseContent = allCourses[selectedCourse] || allCourses['java'];
    const currentModuleData = currentCourseContent[currentModuleIdx + 1] || currentCourseContent[1];
    const currentTier = modulesMetadata[currentModuleIdx]?.tier || "Free";
    const progressPercentage = ((currentModuleIdx + 1) / modulesMetadata.length) * 100;
    const hasAccess = checkAccess(currentTier);

    return (
        <div className="dashboard-container" style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#0f0f1a' }}>
            <style>
                {`
                @keyframes popUp3D {
                    0% { transform: perspective(1000px) rotateX(20deg) scale(0.8); opacity: 0; }
                    100% { transform: perspective(1000px) rotateX(0deg) scale(1); opacity: 1; }
                }
                .quest-card-3d { animation: popUp3D 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
                `}
            </style>

            <div className="sidebar" style={sidebarStyle}>
                <h2 style={{ color: '#4361ee', marginBottom: '10px' }}>EduStack Pro</h2>
                <p style={{ fontSize: '12px', color: '#888', marginBottom: '30px' }}>{user.plan} Plan Member</p>
                
                {/* Independent separated sidebar links */}
                <button onClick={() => {setActiveTab('home'); setShowMotivation(false);}} style={navBtnStyle(activeTab === 'home')}>🏠 Home Base</button>
                <button onClick={() => {setActiveTab('courses'); setShowMotivation(false);}} style={navBtnStyle(activeTab === 'courses')}>🧭 Browse Courses</button>
                <button onClick={() => {setActiveTab('lessons'); setShowMotivation(false);}} style={navBtnStyle(activeTab === 'lessons')}>📚 {selectedCourse.toUpperCase()} Lessons</button>
                <button onClick={() => {setActiveTab('lab'); setShowMotivation(false);}} style={navBtnStyle(activeTab === 'lab')}>📁 Project Lab</button>
                <button onClick={() => {setActiveTab('quest'); setShowMotivation(false);}} style={navBtnStyle(activeTab === 'quest')}>⚔️ Quests</button>
                <button onClick={() => {setActiveTab('ai-chat'); setShowMotivation(false);}} style={navBtnStyle(activeTab === 'ai-chat')}>🤖 Study Assistant</button>
                <button onClick={() => {setQuote(quotes[Math.floor(Math.random() * quotes.length)]); setShowMotivation(true);}} style={navBtnStyle(false)}>🔥 Motivation</button>
                
                <div style={{ marginTop: 'auto', borderTop: '1px solid #333', paddingTop: '20px' }}>
                    <p style={{ fontSize: '13px', color: '#bbb' }}>Active: <strong>{selectedCourse.toUpperCase()}</strong></p>
                    <button onClick={() => setUser(null)} style={logoutBtnStyle}>Logout</button>
                </div>
            </div>

            <div className="main-content" style={{ flex: 1, padding: '40px', overflowY: 'auto' }}>
                <div style={{ marginBottom: '30px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                        <span style={{ fontWeight: 'bold', color: '#fff' }}>Overall {selectedCourse.toUpperCase()} Progress</span>
                        <span style={{ color: '#4361ee', fontWeight: 'bold' }}>{Math.round(progressPercentage)}%</span>
                    </div>
                    <div style={{ width: '100%', height: '10px', backgroundColor: '#252545', borderRadius: '5px' }}>
                        <div style={{ width: `${progressPercentage}%`, height: '100%', backgroundColor: '#4361ee', borderRadius: '5px', transition: 'width 0.5s ease' }}></div>
                    </div>
                </div>

                {showMotivation && (
                    <div style={{ backgroundColor: '#1e1e38', borderLeft: '4px solid #f72585', padding: '20px', borderRadius: '5px', marginBottom: '30px', color: '#fff' }}>
                        <h4 style={{ margin: '0 0 5px 0', color: '#f72585' }}>Daily Dev Spark ✨</h4>
                        <p style={{ fontStyle: 'italic', margin: 0 }}>"{quote}"</p>
                    </div>
                )}

                {/* TAB 1: INDEPENDENT SCROLLABLE HOME PLATFORM OVERVIEW (Default View) */}
                {activeTab === 'home' && (
                    <div className="home-platform-info-layout" style={{ color: '#fff', paddingBottom: '40px' }}>
                        <div style={welcomeHeaderStyle}>
                            <h1 style={{ fontSize: '36px', marginBottom: '10px' }}>Welcome to EduStack Pro, {user.username}! 🚀</h1>
                            <p style={{ fontSize: '16px', color: '#ccc' }}>Your interactive software engineering ecosystem and code validation terminal.</p>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px', marginBottom: '30px' }}>
                            <div style={{ backgroundColor: '#111122', padding: '30px', borderRadius: '12px', border: '1px solid #222', lineHeight: '1.7' }}>
                                <h2 style={{ color: '#4361ee', marginTop: 0, marginBottom: '20px' }}>Our Core Learning Methodology</h2>
                                <p>EduStack Pro is built on the foundation of <strong>Interactive Muscle Memory</strong>. We believe reading docs and viewing pre-recorded tutorial videos provides false confidence. Real code comprehension comes from breaking systems down and debugging script outputs live.</p>
                                <p style={{ marginTop: '15px' }}>Our sandbox layout maps distinct architectural objectives across your roadmap. As you unlock modules, you will interface directly with relational data persistence layouts, modern script closures, algorithmic thresholds, and asynchronous event streams mirroring real production fields.</p>
                                
                                <h3 style={{ color: '#4cc9f0', marginTop: '30px' }}>Comprehensive Technical Specializations</h3>
                                <p>The platform aggregates multi-tiered roadmaps for full-stack paths: build safe application backends using strict compilation variables in <strong>Java</strong>, model optimal schemas inside <strong>MySQL Relational Databases</strong>, build dynamic web controllers with <strong>JavaScript</strong>, or learn core systems optimization in <strong>C / C++</strong>.</p>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                <div style={{ backgroundColor: '#1e1e38', padding: '25px', borderRadius: '12px', border: '1px solid #333', textAlign: 'center' }}>
                                    <h3 style={{ margin: '0 0 10px 0', color: '#f72585', fontSize: '32px' }}>15</h3>
                                    <p style={{ color: '#aaa', margin: 0, fontSize: '14px', fontWeight: 'bold' }}>Progressive Module Tiers</p>
                                </div>
                                <div style={{ backgroundColor: '#1e1e38', padding: '25px', borderRadius: '12px', border: '1px solid #333', textAlign: 'center' }}>
                                    <h3 style={{ margin: '0 0 10px 0', color: '#4cc9f0', fontSize: '32px' }}>6</h3>
                                    <p style={{ color: '#aaa', margin: 0, fontSize: '14px', fontWeight: 'bold' }}>Engineering Tracks Available</p>
                                </div>
                                <div style={{ backgroundColor: '#1e1e38', padding: '25px', borderRadius: '12px', border: '1px solid #333', textAlign: 'center' }}>
                                    <h3 style={{ margin: '0 0 10px 0', color: '#a8dadc', fontSize: '32px' }}>AI Live</h3>
                                    <p style={{ color: '#aaa', margin: 0, fontSize: '14px', fontWeight: 'bold' }}>Contextual Study Assistance</p>
                                </div>
                            </div>
                        </div>

                        {/* Additional Content Blocks to Force an Immersive, Deep Scrolling Viewport */}
                        <div style={{ backgroundColor: '#111122', padding: '35px', borderRadius: '12px', border: '1px solid #222', marginBottom: '30px' }}>
                            <h2 style={{ color: '#7209b7', marginTop: 0, marginBottom: '15px' }}>Platform Capabilities & Lab Workspaces</h2>
                            <p style={{ color: '#bbb', lineHeight: '1.6', marginBottom: '25px' }}>
                                EduStack matches each track configuration with comprehensive learning modules divided securely into Tier spaces (Free, Basic, and Premium boundaries). This lets you scale your development habits in a sustainable path, leveling up your profile with real validation metrics.
                            </p>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '25px' }}>
                                <div style={{ backgroundColor: '#090911', padding: '20px', borderRadius: '8px', border: '1px solid #222' }}>
                                    <h4 style={{ color: '#ffd43b', margin: '0 0 10px 0', fontSize: '16px' }}>📚 Production-Ready Lessons</h4>
                                    <p style={{ color: '#888', fontSize: '13px', margin: 0, lineHeight: '1.5' }}>Granular lessons containing structured snippets, deep explanation blocks, and interactive runtime outputs built directly inside your profile space.</p>
                                </div>
                                <div style={{ backgroundColor: '#090911', padding: '20px', borderRadius: '8px', border: '1px solid #222' }}>
                                    <h4 style={{ color: '#4cc9f0', margin: '0 0 10px 0', fontSize: '16px' }}>📁 Project Lab Sandbox</h4>
                                    <p style={{ color: '#888', fontSize: '13px', margin: 0, lineHeight: '1.5' }}>Build complete portfolios including real-world tools like Currency Converters, secure Password Generators, and Weather API dashboards with full display blueprints.</p>
                                </div>
                                <div style={{ backgroundColor: '#090911', padding: '20px', borderRadius: '8px', border: '1px solid #222' }}>
                                    <h4 style={{ color: '#f72585', margin: '0 0 10px 0', fontSize: '16px' }}>⚔️ Algorithmic Logic Quests</h4>
                                    <p style={{ color: '#888', fontSize: '13px', margin: 0, lineHeight: '1.5' }}>Gamified logic terminals verifying syntactic keyword structures. Solve live code puzzles to complete running milestones across database paths.</p>
                                </div>
                            </div>

                            <div style={{ textAlign: 'center', marginTop: '40px', borderTop: '1px solid #222', paddingTop: '30px' }}>
                                <button onClick={() => setActiveTab('courses')} style={{ padding: '15px 40px', backgroundColor: '#4361ee', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '15px', transition: 'background-color 0.2s' }}>
                                    Explore Active Tracks & Catalogs →
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* TAB 2: INDEPENDENT SEPARATED COURSES CATALOG DISPLAY */}
                {activeTab === 'courses' && (
                    <div className="catalog-section">
                        <div style={welcomeHeaderStyle}>
                            <h1>Explore Learning Tracks Catalog 🧭</h1>
                            <p>Select an engineering track catalog below to reconfigure your live tracking modules.</p>
                        </div>
                        <div style={courseGridStyle}>
                            {[
                                { id: 'java', name: 'Java & Spring Boot', desc: 'Backend mastery from core Java to professional microservices.', color: '#4361ee' },
                                { id: 'mysql', name: 'MySQL Mastery', desc: 'Relational database design and complex query optimization.', color: '#2d6a4f' },
                                { id: 'python', name: 'Python for Devs', desc: 'Versatile programming for automation and data structures.', color: '#ffd43b' },
                                { id: 'c', name: 'C Fundamentals', desc: 'Deep dive into memory management and system architecture.', color: '#a8dadc' },
                                { id: 'cpp', name: 'C++ Programming', desc: 'Object-oriented programming and high-performance applications.', color: '#7209b7' },
                                { id: 'javascript', name: 'JavaScript Mastery', desc: 'Master the language of the web, from DOM manipulation to async programming.', color: '#f3722c' }
                            ].map((course) => (
                                <div key={course.id} style={courseCardStyle(course.color)}>
                                    <div>
                                        <span style={statusBadgeStyle}>Available</span>
                                        <h3 style={{color: '#fff', marginTop: '10px'}}>{course.name}</h3>
                                        <p style={{color: '#aaa', fontSize: '14px'}}>{course.desc}</p>
                                    </div>
                                    <button onClick={() => { setSelectedCourse(course.id); setCurrentModuleIdx(0); setActiveTab('lessons'); }} style={{ ...startBtnStyle, backgroundColor: course.color, color: '#fff' }}>Start Learning</button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* PROJECT LAB SECTION */}
                {activeTab === 'lab' && (
                    <div className="lab-section">
                        <div style={{...welcomeHeaderStyle, background: 'linear-gradient(135deg, #4361ee 0%, #1a1a2e 100%)'}}>
                            <h1>Project Lab 🚀</h1>
                            <p>Build real-world applications to master your skills.</p>
                        </div>
                        <div style={courseGridStyle}>
                            {projects.map((project) => (
                                <div key={project.id} style={courseCardStyle(project.color)}>
                                    <div style={{textAlign: 'center'}}>
                                        <span style={{fontSize: '40px'}}>{project.icon}</span>
                                        <h3 style={{color: '#fff', marginTop: '10px'}}>{project.title}</h3>
                                        <p style={{color: '#aaa', fontSize: '13px'}}>{project.tech} • {project.difficulty}</p>
                                    </div>
                                    <div style={{display: 'flex', gap: '10px', marginTop: '20px'}}>
                                        <button onClick={() => navigate(project.path)} style={{...startBtnStyle, backgroundColor: project.color, flex: 1, marginTop: 0}}>Open Sandbox</button>
                                        <button onClick={() => setViewingCode(project)} style={{...startBtnStyle, backgroundColor: 'transparent', border: `1px solid ${project.color}`, color: project.color, flex: 1, marginTop: 0}}>Code Display</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'lessons' && (
                    <div className="lesson-card" style={cardStyle}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ backgroundColor: currentTier === 'Free' ? '#4cc9f0' : '#4361ee', color: '#fff', padding: '6px 15px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>{currentTier.toUpperCase()}</span>
                            <p style={{ color: '#666', fontWeight: '500' }}>Module {currentModuleIdx + 1} of 15</p>
                        </div>
                        <h1 style={{ fontSize: '32px', color: '#1a1a2e', marginTop: '15px' }}>{currentModuleData?.title || "Loading Module Title..."}</h1>
                        <hr style={{ margin: '25px 0', opacity: 0.1, borderColor: '#000' }} />
                        {hasAccess ? (
                            <div className="lesson-content">
                                <p style={{ fontSize: '18px', color: '#444', marginBottom: '25px' }}>{currentModuleData?.description}</p>
                                {currentModuleData?.sections?.map((section, i) => (
                                    <div key={i} style={{ marginBottom: '25px' }}>
                                        <h3 style={{ color: '#4361ee', marginBottom: '10px' }}>{section.heading}</h3>
                                        <p style={{ color: '#555', lineHeight: '1.6' }}>{section.text}</p>
                                    </div>
                                ))}
                                <div className="code-example-box" style={codeBoxStyle}>
                                    <p style={{ fontWeight: 'bold', marginBottom: '10px', color: '#888' }}>{selectedCourse.toUpperCase()} Example:</p>
                                    <pre style={{ margin: 0, overflowX: 'auto' }}>
                                        <code style={{ fontFamily: 'Fira Code, monospace', fontSize: '14px', color: '#4cc9f0' }}>{currentModuleData?.code}</code>
                                    </pre>
                                </div>
                            </div>
                        ) : (
                            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                                <div style={{ fontSize: '50px', marginBottom: '20px' }}>🔒</div>
                                <h2 style={{color: '#333'}}>Locked Module</h2>
                                <p style={{ color: '#666', marginBottom: '25px' }}>Upgrade your plan to access {currentTier} content.</p>
                                <Link to="/plans" style={upgradeBtnStyle}>Upgrade Now</Link>
                            </div>
                        )}
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px', paddingTop: '20px', borderTop: '1px solid #eee' }}>
                            <button disabled={currentModuleIdx === 0} onClick={() => setCurrentModuleIdx(prev => prev - 1)} style={actionBtnStyle(currentModuleIdx === 0)}>← Previous</button>
                            <button disabled={currentModuleIdx === 14 || !hasAccess} onClick={() => { const nextIdx = currentModuleIdx + 1; setCurrentModuleIdx(nextIdx); if (nextIdx + 1 > user.currentModule) updateProgressInDB(nextIdx + 1); }} style={actionBtnStyle(currentModuleIdx === 14 || !hasAccess)}>Next Module →</button>
                        </div>
                    </div>
                )}

                {activeTab === 'quest' && (
                    <div className="quest-card-3d" style={{ backgroundColor: '#111126', padding: '35px', borderRadius: '15px', color: '#fff', border: '1px solid #222' }}>
                        <h2 style={{ color: '#f72585', marginBottom: '10px' }}>Active Coding Quest #{currentQuestIndex + 1}</h2>
                        <p style={{ color: '#aaa', fontSize: '15px', marginBottom: '20px' }}>{currentQuestItem?.q}</p>
                        
                        <div style={{ marginBottom: '10px', fontSize: '13px', color: '#777' }}>
                            Required structure signatures: {currentQuestItem?.keywords.map(kw => <span key={kw} style={{ background: '#222', color: '#4cc9f0', padding: '3px 8px', margin: '0 4px', borderRadius: '4px', fontFamily: 'monospace' }}>{kw}</span>)}
                        </div>

                        <textarea 
                            value={userAnswer}
                            onChange={(e) => setUserAnswer(e.target.value)}
                            style={{ width: '100%', height: '220px', backgroundColor: '#05050f', color: '#a8dadc', fontFamily: 'Fira Code, Courier, monospace', padding: '15px', borderRadius: '8px', border: '1px solid #333', fontSize: '14px', resize: 'vertical', lineHeight: '1.5' }}
                        />

                        {feedback && <div style={{ marginTop: '15px', fontWeight: '500', color: feedback.startsWith('✅') ? '#4cc9f0' : '#ff4d4d' }}>{feedback}</div>}

                        <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'flex-end' }}>
                            <button onClick={handleQuestSubmit} style={{ padding: '12px 30px', background: 'linear-gradient(90deg, #f72585, #7209b7)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Submit Verification</button>
                        </div>
                    </div>
                )}

                {activeTab === 'ai-chat' && (
                    <div className="chat-card" style={{ ...cardStyle, backgroundColor: '#111125', display: 'flex', flexDirection: 'column', height: '550px', border: '1px solid #222' }}>
                        <h2 style={{ color: '#fff', margin: '0 0 15px 0' }}>EduStack AI Tutor</h2>
                        <div style={{ flex: 1, overflowY: 'auto', padding: '15px', backgroundColor: '#090911', borderRadius: '8px', marginBottom: '15px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {chatHistory.map((msg, idx) => (
                                <div key={idx} style={{ alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start', backgroundColor: msg.role === 'user' ? '#4361ee' : '#222', color: '#fff', padding: '10px 15px', borderRadius: '12px', maxWidth: '75%', fontSize: '14px', lineHeight: '1.4' }}>
                                    {msg.text}
                                </div>
                            ))}
                        </div>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <input 
                                type="text" 
                                value={chatInput} 
                                onChange={(e) => setChatInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleAIChat()}
                                placeholder="Ask a question about your current development track..." 
                                style={{ flex: 1, padding: '12px', borderRadius: '6px', border: '1px solid #333', backgroundColor: '#1a1a35', color: '#fff' }}
                            />
                            <button onClick={handleAIChat} style={{ padding: '12px 25px', backgroundColor: '#4361ee', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>Send</button>
                        </div>
                    </div>
                )}
            </div>

            {/* SOURCE CODE BLUEPRINT MODAL */}
            {viewingCode && (
                <div style={modalOverlayStyle}>
                    <div style={modalContentStyle}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h2 style={{ color: '#fff', margin: 0 }}>{viewingCode.title} Source Code Reference</h2>
                            <button onClick={() => setViewingCode(null)} style={closeModalBtnStyle}>✕</button>
                        </div>
                        <pre style={modalCodeStyle}>
                            <code>{viewingCode.code}</code>
                        </pre>
                    </div>
                </div>
            )}
        </div>
    );
};

// --- CSS Style Layout Configuration Blueprints ---
const sidebarStyle = {
    width: '280px',
    backgroundColor: '#111122',
    padding: '30px 20px',
    display: 'flex',
    flexDirection: 'column',
    borderRight: '1px solid #222'
};

const navBtnStyle = (isActive) => ({
    display: 'block',
    width: '100%',
    padding: '13px 15px',
    textAlign: 'left',
    marginBottom: '10px',
    backgroundColor: isActive ? '#1e1e38' : 'transparent',
    color: isActive ? '#4cc9f0' : '#bbb',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
    transition: 'all 0.2s ease'
});

const logoutBtnStyle = {
    width: '100%',
    padding: '10px',
    backgroundColor: 'transparent',
    color: '#ff4d4d',
    border: '1px solid #ff4d4d',
    borderRadius: '6px',
    cursor: 'pointer',
    marginTop: '15px'
};

const welcomeHeaderStyle = {
    background: 'linear-gradient(135deg, #1e1e38 0%, #111122 100%)',
    padding: '30px',
    borderRadius: '12px',
    color: '#fff',
    marginBottom: '35px',
    border: '1px solid #222'
};

const courseGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '25px'
};

const courseCardStyle = (edgeColor) => ({
    backgroundColor: '#111122',
    borderRadius: '12px',
    padding: '25px',
    borderTop: `4px solid ${edgeColor}`,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: '220px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
});

const statusBadgeStyle = {
    backgroundColor: '#2d6a4f',
    color: '#fff',
    padding: '4px 10px',
    borderRadius: '4px',
    fontSize: '11px',
    fontWeight: 'bold',
    textTransform: 'uppercase'
};

const startBtnStyle = {
    width: '100%',
    padding: '12px',
    borderRadius: '6px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: 'bold',
    marginTop: '20px',
    textAlign: 'center'
};

const cardStyle = {
    backgroundColor: '#fff',
    borderRadius: '12px',
    padding: '40px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
};

const codeBoxStyle = {
    backgroundColor: '#0f0f1a',
    padding: '20px',
    borderRadius: '8px',
    marginTop: '25px',
    border: '1px solid #252545'
};

const upgradeBtnStyle = {
    display: 'inline-block',
    padding: '12px 30px',
    backgroundColor: '#4361ee',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '6px',
    fontWeight: 'bold'
};

const actionBtnStyle = (isDisabled) => ({
    padding: '12px 25px',
    backgroundColor: isDisabled ? '#e0e0e0' : '#1a1a2e',
    color: isDisabled ? '#999' : '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: isDisabled ? 'not-allowed' : 'pointer',
    fontWeight: 'bold'
});

const modalOverlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0,0,0,0.85)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
    padding: '20px'
};

const modalContentStyle = {
    backgroundColor: '#111122',
    borderRadius: '12px',
    width: '100%',
    maxWidth: '800px',
    padding: '30px',
    border: '1px solid #333',
    boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
};

const closeModalBtnStyle = {
    backgroundColor: 'transparent',
    color: '#888',
    border: 'none',
    fontSize: '20px',
    cursor: 'pointer'
};

const modalCodeStyle = {
    backgroundColor: '#05050f',
    padding: '20px',
    borderRadius: '8px',
    color: '#4cc9f0',
    fontFamily: 'Fira Code, monospace',
    fontSize: '14px',
    overflowX: 'auto',
    maxHeight: '450px',
    lineHeight: '1.5'
};

export default Dashboard;