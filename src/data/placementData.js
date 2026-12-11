// High-Signal Placement Preparation Seed Data for Students & Job Seekers
import { DSA_PROBLEMS } from './dsaProblems.js';

export const DEFAULT_USER_PROFILE = {
  name: "Student",
  college: "Your College Name",
  graduationYear: "2026",
  branch: "Computer Science & Engineering",
  targetCompanies: ["TCS", "Amazon", "Infosys", "Wipro"],
  currentStreak: 0,
  totalQuestionsSolved: 0,
  totalTestsCompleted: 0,
  averageAccuracy: 0,
};

export const APTITUDE_QUESTIONS = [
  // Quantitative Aptitude
  {
    id: "apt-1",
    category: "Quantitative",
    topic: "Percentages & Profit",
    difficulty: "Easy",
    question: "A shopkeeper buys a mechanical keyboard for $80 and sells it for $100. What is his percentage profit?",
    options: ["20%", "25%", "15%", "30%"],
    correctIndex: 1,
    explanation: "Profit = Selling Price - Cost Price = $100 - $80 = $20. Profit percentage = (Profit / Cost Price) * 100 = (20 / 80) * 100 = 25%."
  },
  {
    id: "apt-2",
    category: "Quantitative",
    topic: "Time & Work",
    difficulty: "Medium",
    question: "Person A can finish a project in 12 days, and Person B can finish the same project in 6 days. How many days will they take working together?",
    options: ["3 days", "4 days", "5 days", "4.5 days"],
    correctIndex: 1,
    explanation: "Person A completes 1/12th of the work per day. Person B completes 1/6th per day. Together per day = 1/12 + 1/6 = 3/12 = 1/4th. Therefore, they need 4 days."
  },
  {
    id: "apt-3",
    category: "Quantitative",
    topic: "Speed & Distance",
    difficulty: "Medium",
    question: "A train running at 72 km/h crosses a 200m long bridge in 20 seconds. What is the length of the train?",
    options: ["180 meters", "200 meters", "220 meters", "250 meters"],
    correctIndex: 1,
    explanation: "Convert speed: 72 * (5/18) = 20 m/s. Total distance in 20 seconds = 20 m/s * 20s = 400 meters. Total distance = Train Length + Bridge Length. 400 = Train Length + 200. Train length = 200 meters."
  },
  {
    id: "apt-4",
    category: "Quantitative",
    topic: "Probability",
    difficulty: "Hard",
    question: "Two fair dice are thrown simultaneously. What is the probability of getting a sum greater than 9?",
    options: ["1/6", "5/36", "1/4", "1/9"],
    correctIndex: 0,
    explanation: "Total outcomes = 6 * 6 = 36. Favorable outcomes for sum > 9: (4,6), (5,5), (5,6), (6,4), (6,5), (6,6) = 6 combinations. Probability = 6 / 36 = 1/6."
  },

  // Logical Reasoning
  {
    id: "apt-5",
    category: "Logical Reasoning",
    topic: "Blood Relations",
    difficulty: "Easy",
    question: "Pointing to a photograph, Rahul says: 'She is the daughter of the only son of my grandfather.' How is the girl in the photograph related to Rahul?",
    options: ["Sister", "Mother", "Aunt", "Cousin"],
    correctIndex: 0,
    explanation: "Rahul's grandfather's only son is Rahul's father. The daughter of Rahul's father is Rahul's sister."
  },
  {
    id: "apt-6",
    category: "Logical Reasoning",
    topic: "Coding & Decoding",
    difficulty: "Easy",
    question: "In a certain code language, 'APPLE' is written as 'BQQMF'. How will 'MANGO' be written in that code?",
    options: ["NBOIP", "NBOHP", "OCPHQ", "MBNGP"],
    correctIndex: 1,
    explanation: "Each letter is shifted forward by 1 letter: M->N, A->B, N->O, G->H, O->P. So MANGO becomes NBOHP."
  },
  {
    id: "apt-7",
    category: "Logical Reasoning",
    topic: "Direction Sense",
    difficulty: "Medium",
    question: "Priya walks 10 km North, turns right and walks 5 km, then turns right again and walks 10 km. How far is she from her starting point?",
    options: ["5 km East", "10 km North", "5 km West", "15 km South"],
    correctIndex: 0,
    explanation: "Walking 10 km North and then 10 km South cancels the North-South displacement. The only net movement is 5 km East."
  },
  {
    id: "apt-8",
    category: "Logical Reasoning",
    topic: "Syllogisms",
    difficulty: "Hard",
    question: "Statements: All laptops are devices. Some devices are phones. Conclusion 1: Some laptops are phones. Conclusion 2: All devices are laptops.",
    options: ["Only Conclusion 1 follows", "Only Conclusion 2 follows", "Neither follows", "Both follow"],
    correctIndex: 2,
    explanation: "Since phones only intersect with some devices, there is no guarantee they intersect with laptops. And not all devices are laptops. Hence, neither conclusion follows."
  },

  // Verbal Ability
  {
    id: "apt-9",
    category: "Verbal Ability",
    topic: "Spotting Errors",
    difficulty: "Easy",
    question: "Choose the part with the grammatical error: 'Each of the candidates [A] / have submitted their resume [B] / before the deadline [C] / No error [D]'",
    options: ["Part A", "Part B", "Part C", "Part D (No error)"],
    correctIndex: 1,
    explanation: "'Each' is a singular pronoun and takes a singular verb. The correct phrasing is 'Each of the candidates has submitted', not 'have submitted'."
  },
  {
    id: "apt-10",
    category: "Verbal Ability",
    topic: "Vocabulary & Antonyms",
    difficulty: "Medium",
    question: "What is the most suitable ANTONYM for the word 'CANDID'?",
    options: ["Blunt", "Deceptive", "Frank", "Sincere"],
    correctIndex: 1,
    explanation: "'Candid' means straightforward and honest. The opposite (antonym) is 'Deceptive' (misleading or secretive)."
  },
  {
    id: "apt-11",
    category: "Verbal Ability",
    topic: "Sentence Completion",
    difficulty: "Medium",
    question: "Despite facing heavy traffic on the expressway, the team ______ reached the client presentation on time.",
    options: ["nevertheless", "scarcely", "erratically", "superficially"],
    correctIndex: 0,
    explanation: "'Nevertheless' introduces a contrast that highlights they successfully reached on time in spite of the heavy traffic."
  }
];

export { DSA_PROBLEMS };

export const CORE_CS_SUBJECTS = {
  dbms: {
    title: "Database Management Systems",
    shortName: "DBMS",
    badge: "Database Theory",
    summary: "Relational models, SQL query logic, ACID transactions, and indexing strategies.",
    notes: [
      {
        heading: "ACID Properties in Plain English",
        points: [
          "Atomicity: 'All or Nothing' — if a transaction fails halfway, everything rolls back.",
          "Consistency: The database always stays in a valid state following predefined schema rules.",
          "Isolation: Multiple transactions running at the same time don't interfere with one another.",
          "Durability: Once a transaction commits, the changes survive even if the power cuts out."
        ]
      },
      {
        heading: "Normalization Cheat Sheet",
        points: [
          "1NF (First Normal Form): Eliminate repeating groups and ensure every column has single atomic values.",
          "2NF: Meet 1NF + eliminate partial dependencies (all non-key attributes fully depend on primary key).",
          "3NF: Meet 2NF + eliminate transitive dependencies (non-key attribute depends on another non-key attribute).",
          "BCNF (Boyce-Codd): A stricter 3NF where every determinant must be a candidate key."
        ]
      },
      {
        heading: "Indexes: Clustered vs Non-Clustered",
        points: [
          "Clustered Index: Determines the physical order of data on disk (only 1 clustered index per table).",
          "Non-Clustered Index: Creates a separate lookup structure with pointers to the data (multiple allowed)."
        ]
      }
    ],
    quiz: [
      {
        q: "Which normal form removes transitive dependencies?",
        options: ["1NF", "2NF", "3NF", "BCNF"],
        correct: 2,
        exp: "3NF is specifically designed to eliminate transitive dependencies where non-key attributes depend on other non-key attributes."
      },
      {
        q: "How many clustered indexes can a single database table have?",
        options: ["Only 1", "Up to 5", "Unlimited", "Zero"],
        correct: 0,
        exp: "A table can only have one clustered index because physical data rows can only be sorted in one order on disk."
      },
      {
        q: "Which property guarantees that once a transaction commits, it remains recorded even after a crash?",
        options: ["Atomicity", "Durability", "Isolation", "Consistency"],
        correct: 1,
        exp: "Durability guarantees that committed transactions are permanently stored in non-volatile storage."
      }
    ]
  },
  os: {
    title: "Operating Systems",
    shortName: "OS",
    badge: "Systems Architecture",
    summary: "Processes, threads, CPU scheduling algorithms, deadlocks, and virtual memory paging.",
    notes: [
      {
        heading: "Process vs Thread",
        points: [
          "A Process is an executing program with its own dedicated memory space (heap, stack, data).",
          "A Thread is a lightweight sub-unit of execution within a process, sharing memory with other threads in that process."
        ]
      },
      {
        heading: "Deadlocks & Coffman Conditions",
        points: [
          "A deadlock occurs when processes are waiting on resources held by each other, causing a freeze.",
          "Mutual Exclusion: Resource cannot be shared simultaneously.",
          "Hold and Wait: A process holds at least one resource and waits for another.",
          "No Preemption: Resources cannot be forcibly taken away.",
          "Circular Wait: A circular chain of processes where each waits on the next."
        ]
      },
      {
        heading: "Paging & Virtual Memory",
        points: [
          "Paging prevents external fragmentation by dividing physical memory into fixed-size frames and virtual memory into pages.",
          "Page Fault: Triggered when a program accesses a memory page not currently loaded into physical RAM."
        ]
      }
    ],
    quiz: [
      {
        q: "What condition is NOT part of the four Coffman deadlock conditions?",
        options: ["Circular Wait", "Preemption allowed", "Hold and Wait", "Mutual Exclusion"],
        correct: 1,
        exp: "The condition is 'No Preemption' (resources cannot be confiscated). If preemption is allowed, deadlocks are prevented."
      },
      {
        q: "What causes a 'Page Fault' in an operating system?",
        options: ["A corrupt hard drive", "Accessing memory not present in physical RAM", "CPU overheating", "Division by zero"],
        correct: 1,
        exp: "A page fault occurs when the CPU attempts to access a virtual page that has not been mapped into physical RAM."
      }
    ]
  },
  cn: {
    title: "Computer Networks",
    shortName: "CN",
    badge: "Network Protocols",
    summary: "OSI 7-layer model, TCP 3-way handshake, IP addressing, DNS, and HTTP/HTTPS security.",
    notes: [
      {
        heading: "The 7 Layers of OSI (Bottom to Top)",
        points: [
          "1. Physical (Cables, bits, electrical signals)",
          "2. Data Link (MAC addresses, Ethernet, switches, frames)",
          "3. Network (IP addresses, routers, packets)",
          "4. Transport (TCP/UDP, port numbers, segments)",
          "5. Session (Connection management, checkpoints)",
          "6. Presentation (Encryption, compression, SSL/TLS)",
          "7. Application (HTTP, DNS, SMTP, user applications)"
        ]
      },
      {
        heading: "TCP vs UDP in a Nutshell",
        points: [
          "TCP (Transmission Control Protocol): Connection-oriented, reliable, guarantees order with retransmission (Web, Email, File Transfer).",
          "UDP (User Datagram Protocol): Connectionless, fast, no guarantees (Video streaming, live gaming, VoIP)."
        ]
      },
      {
        heading: "TCP 3-Way Handshake",
        points: [
          "Step 1: Client sends SYN (Synchronize).",
          "Step 2: Server responds with SYN-ACK (Synchronize-Acknowledge).",
          "Step 3: Client sends ACK (Acknowledge) — connection is established!"
        ]
      }
    ],
    quiz: [
      {
        q: "Which layer of the OSI model handles IP routing across different networks?",
        options: ["Data Link Layer", "Transport Layer", "Network Layer", "Application Layer"],
        correct: 2,
        exp: "The Network Layer (Layer 3) is responsible for logical IP addressing and packet routing across routers."
      },
      {
        q: "What is the primary advantage of UDP over TCP?",
        options: ["Guaranteed packet delivery", "Lower latency & less overhead", "Automatic error correction", "Built-in encryption"],
        correct: 1,
        exp: "UDP skips connection handshakes and acknowledgments, providing minimal latency suitable for live media and gaming."
      }
    ]
  },
  oops: {
    title: "Object-Oriented Programming",
    shortName: "OOPs",
    badge: "Software Design",
    summary: "The 4 core pillars: Encapsulation, Abstraction, Inheritance, and Polymorphism.",
    notes: [
      {
        heading: "The 4 Pillars of OOPs",
        points: [
          "Encapsulation: Bundling data (variables) and methods inside a class, restricting direct access via getters/setters.",
          "Abstraction: Hiding complex implementation details and showing only essential features (interfaces, abstract classes).",
          "Inheritance: Creating new classes derived from existing classes to reuse code.",
          "Polymorphism: 'Many forms' — same method name behaving differently (Method Overloading vs Method Overriding)."
        ]
      },
      {
        heading: "Overloading vs Overriding",
        points: [
          "Method Overloading (Compile-Time): Same method name, different parameter lists in the same class.",
          "Method Overriding (Runtime): Subclass provides a specific implementation of a method defined in its parent class."
        ]
      }
    ],
    quiz: [
      {
        q: "Which OOP concept involves hiding internal logic and exposing only simple interfaces?",
        options: ["Encapsulation", "Abstraction", "Inheritance", "Polymorphism"],
        correct: 1,
        exp: "Abstraction focuses on hiding background complexity, while Encapsulation focuses on binding data and keeping it private."
      }
    ]
  },
  de: {
    title: "Digital Electronics",
    shortName: "Digital Logic",
    badge: "Hardware Foundations",
    summary: "Basic and universal logic gates, boolean algebra, multiplexers, and flip-flops.",
    notes: [
      {
        heading: "Universal Logic Gates",
        points: [
          "NAND and NOR gates are called 'Universal Gates' because any other logic gate (AND, OR, NOT, XOR) can be constructed using only them.",
          "XOR Gate: Outputs 1 only when inputs are strictly different (0 and 1, or 1 and 0)."
        ]
      },
      {
        heading: "Combinational vs Sequential Circuits",
        points: [
          "Combinational Circuits: Output depends purely on present inputs (Adders, Multiplexers, Encoders). No memory.",
          "Sequential Circuits: Output depends on present inputs AND past outputs (Flip-Flops, Registers, Counters). Has memory!"
        ]
      }
    ],
    quiz: [
      {
        q: "Which of the following gates is considered a Universal Gate?",
        options: ["AND", "OR", "NAND", "XOR"],
        correct: 2,
        exp: "NAND and NOR can construct any fundamental Boolean logic operation without any other gate types."
      }
    ]
  }
};

export const COMPANY_TRACKS = [
  {
    "id": "comp-tcs",
    "name": "Tata Consultancy Services (TCS)",
    "tag": "TCS NQT",
    "logoText": "TCS",
    "roles": "Ninja (3.6 - 4.5 LPA) & Prime / Digital (7.5 - 9.0 LPA)",
    "eligibility": "60% or 6.0 CGPA throughout 10th, 12th, and B.Tech. Max 1 active backlog permitted at assessment time.",
    "rounds": [
      {
        "name": "Round 1: Foundation Section",
        "details": "Numerical, Verbal, and Reasoning Ability (75 mins). Required for all."
      },
      {
        "name": "Round 2: Advanced Section",
        "details": "Advanced Quantitative, Advanced Reasoning, and 2 Coding Questions (90 mins). Qualifies for Digital/Prime."
      },
      {
        "name": "Round 3: Technical & HR Interview",
        "details": "DSA basics, OOPs, final year capstone project review, and situational HR."
      }
    ],
    "pyqs": [
      {
        "title": "TCS PYQ 1: Two Sum Target Combination",
        "type": "Coding",
        "prompt": "Find two indices in an unsorted integer array such that their values sum to the recruitment target.",
        "tip": "Solve in O(N) using a single-pass hash map for complement lookup.",
        "linkedDsaId": "dsa-1"
      },
      {
        "title": "TCS PYQ 2: Train Passing Platform",
        "type": "Aptitude",
        "prompt": "A train passes a standing man in 8 seconds and a 120-meter platform in 20 seconds. Find the length of the train.",
        "options": [
          "60 meters",
          "80 meters",
          "100 meters",
          "120 meters"
        ],
        "correctIndex": 1,
        "explanation": "Speed is constant: S = L / 8 = (L + 120) / 20. Cross-multiplying: 20L = 8L + 960 => 12L = 960 => L = 80 meters."
      },
      {
        "title": "TCS PYQ 3: Valid Anagram Check",
        "type": "Coding",
        "prompt": "Given two input strings, verify if one is an exact character permutation (anagram) of the other.",
        "tip": "Compare character frequency arrays or hash maps in O(N) time.",
        "linkedDsaId": "dsa-2"
      },
      {
        "title": "TCS PYQ 4: Project Architecture Defense",
        "type": "Interview",
        "prompt": "'Explain your final year project architecture. Why did you choose your database over alternatives?'",
        "tip": "Focus on why relational vs NoSQL was picked, data size, concurrency needs, and your exact contribution."
      }
    ]
  },
  {
    "id": "comp-infosys",
    "name": "Infosys",
    "tag": "InfyTQ & Campus Drive",
    "logoText": "INFY",
    "roles": "Systems Engineer (3.6 LPA), DSE (6.5 LPA), Specialist Programmer (9.5 LPA)",
    "eligibility": "65% or 6.5 CGPA in graduation. All engineering branches eligible.",
    "rounds": [
      {
        "name": "Round 1: Online Assessment",
        "details": "Reasoning Ability, Technical Ability (Mathematical), Verbal Ability, and Pseudocode interpretation."
      },
      {
        "name": "Round 2: Technical Interview",
        "details": "Core CS topics (DBMS SQL queries, normalization, OS paging, simple coding question on whiteboard)."
      },
      {
        "name": "Round 3: HR Discussion",
        "details": "Relocation readiness, flexibility on tech stack, and communication."
      }
    ],
    "pyqs": [
      {
        "title": "Infosys PYQ 1: Maximum Subarray Kadane's Algorithm",
        "type": "Coding",
        "prompt": "Find the contiguous subarray with the largest sum in an integer array containing positive and negative numbers.",
        "tip": "Keep a running sum; reset to 0 whenever it drops below zero (Kadane's algorithm).",
        "linkedDsaId": "dsa-3"
      },
      {
        "title": "Infosys PYQ 2: Second Highest Salary in SQL",
        "type": "Core CS",
        "prompt": "Which query correctly returns the second highest salary from an Employee table without relying on the non-standard LIMIT clause?",
        "options": [
          "SELECT MAX(salary) FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee);",
          "SELECT salary FROM Employee ORDER BY salary DESC;",
          "SELECT MIN(salary) FROM Employee WHERE salary > AVG(salary);",
          "SELECT TOP 2 salary FROM Employee;"
        ],
        "correctIndex": 0,
        "explanation": "The subquery finds the maximum salary overall. The outer query finds the maximum of all salaries strictly below that maximum, yielding the 2nd highest."
      },
      {
        "title": "Infosys PYQ 3: Time & Work Collaboration",
        "type": "Aptitude",
        "prompt": "Worker A can complete a software sprint in 12 days. Worker B can complete the same sprint in 6 days. How many days if they pair program together?",
        "options": [
          "3 days",
          "4 days",
          "5 days",
          "6 days"
        ],
        "correctIndex": 1,
        "explanation": "Combined rate = 1/12 + 1/6 = 3/12 = 1/4 of sprint per day. Total time = 4 days."
      }
    ]
  },
  {
    "id": "comp-wipro",
    "name": "Wipro",
    "tag": "Elite National Talent Hunt",
    "logoText": "WIPR",
    "roles": "Project Engineer (3.5 - 6.5 LPA)",
    "eligibility": "60% or 6.0 CGPA throughout academics. Max 1 active backlog permitted.",
    "rounds": [
      {
        "name": "Round 1: Aptitude & Essay Writing",
        "details": "Quantitative, Logical, Verbal + 20-minute written communication essay evaluation."
      },
      {
        "name": "Round 2: Online Coding",
        "details": "2 basic-to-medium coding questions in C++, Java, or Python."
      },
      {
        "name": "Round 3: Combined Tech & HR Interview",
        "details": "Basic OOPs, simple data structures, and resume walk-through."
      }
    ],
    "pyqs": [
      {
        "title": "Wipro PYQ 1: Palindrome String Validation",
        "type": "Coding",
        "prompt": "Check whether a phrase reads the same backward as forward after stripping non-alphanumeric characters.",
        "tip": "Use two pointers moving inwards toward the center in O(N) time.",
        "linkedDsaId": "dsa-6"
      },
      {
        "title": "Wipro PYQ 2: Clocks Angle Problem",
        "type": "Aptitude",
        "prompt": "At 3:40, what is the acute angle between the hour hand and the minute hand of a clock?",
        "options": [
          "120°",
          "125°",
          "130°",
          "140°"
        ],
        "correctIndex": 2,
        "explanation": "Angle formula: |30*H - 5.5*M| = |30(3) - 5.5(40)| = |90 - 220| = 130 degrees."
      },
      {
        "title": "Wipro PYQ 3: Binary Search on Monotonic Data",
        "type": "Coding",
        "prompt": "Search for a target value in a sorted array in guaranteed O(log N) runtime.",
        "tip": "Divide search space in half at each step with left and right boundary pointers.",
        "linkedDsaId": "dsa-8"
      }
    ]
  },
  {
    "id": "comp-amazon",
    "name": "Amazon",
    "tag": "Campus SDE-1 Loop",
    "logoText": "AMZN",
    "roles": "Software Development Engineer 1 (28 - 44 LPA CTC)",
    "eligibility": "No active backlogs. Strong grasp of Data Structures, Algorithms, and System Trade-offs.",
    "rounds": [
      {
        "name": "Round 1: Online Assessment (OA1)",
        "details": "2 LeetCode Medium/Hard DSA problems (70 mins) + Work Style Assessment."
      },
      {
        "name": "Round 2: Technical Interview 1",
        "details": "Deep dive into Tree/Graph traversals or Dynamic Programming + Amazon Leadership Principle."
      },
      {
        "name": "Round 3: Technical Interview 2",
        "details": "Object-Oriented Design (e.g. Parking Lot, Chess Game) + Leadership story (STAR format)."
      },
      {
        "name": "Round 4: Bar Raiser",
        "details": "High-level architecture trade-offs, past failures, and Amazon culture alignment."
      }
    ],
    "pyqs": [
      {
        "title": "Amazon PYQ 1: Best Time to Buy and Sell Stock",
        "type": "Coding",
        "prompt": "Maximize profit with one buy and one sell operation across daily price quotes.",
        "tip": "Track running minimum price and maximize profit at every step in O(N).",
        "linkedDsaId": "dsa-4"
      },
      {
        "title": "Amazon PYQ 2: Coin Change (Unbounded Knapsack)",
        "type": "Coding",
        "prompt": "Compute fewest number of coin denominations needed to make up a given target amount.",
        "tip": "Use bottom-up Dynamic Programming: dp[x] = min(dp[x], dp[x - coin] + 1).",
        "linkedDsaId": "dsa-11"
      },
      {
        "title": "Amazon PYQ 3: Valid Parentheses Matching",
        "type": "Coding",
        "prompt": "Verify if open parentheses, curly brackets, and brackets close in correct order.",
        "tip": "Push open brackets to stack; pop and match when closing brackets are encountered.",
        "linkedDsaId": "dsa-7"
      },
      {
        "title": "Amazon PYQ 4: Leadership Principle STAR Drill",
        "type": "Interview",
        "prompt": "'Tell me about a time you took a calculated risk and failed. What did you learn?'",
        "tip": "Highlight ownership, explain how you measured risk, and outline the safeguards you built after the failure."
      }
    ]
  },
  {
    "id": "comp-accenture",
    "name": "Accenture",
    "tag": "National Recruitment Drive",
    "logoText": "ACCN",
    "roles": "Associate Software Engineer (4.5 LPA) & Advanced ASE (6.5 - 11.5 LPA)",
    "eligibility": "65% or 6.5 CGPA throughout 10th, 12th, and B.Tech. No active backlogs allowed.",
    "rounds": [
      {
        "name": "Round 1: Cognitive & Technical Assessment",
        "details": "English ability, Critical Thinking, Abstract Reasoning, MS Office, Pseudocode & Network Security (90 mins)."
      },
      {
        "name": "Round 2: Coding Assessment",
        "details": "2 algorithmic coding questions in C++, Java, or Python (45 mins). Must pass test cases."
      },
      {
        "name": "Round 3: Communication Assessment",
        "details": "Automated verbal assessment testing pronunciation, sentence mastery, and listening comprehension."
      },
      {
        "name": "Round 4: Technical & HR Discussion",
        "details": "Project walkthrough, core CS fundamentals, and situational fit."
      }
    ],
    "pyqs": [
      {
        "title": "Accenture PYQ 1: Product of Array Except Self",
        "type": "Coding",
        "prompt": "Return an array where output[i] is the product of all elements in the input array except nums[i] in O(N) time without division.",
        "tip": "Use prefix products from left to right, then suffix products from right to left.",
        "linkedDsaId": "dsa-13"
      },
      {
        "title": "Accenture PYQ 2: Cloud & Network Architecture",
        "type": "Core CS",
        "prompt": "What is the primary role of a Reverse Proxy (such as NGINX) in web architecture?",
        "options": [
          "Translates high-level code into bytecode",
          "Distributes incoming client traffic, terminates SSL, and shields origin backend servers",
          "Encrypts physical hard drive partitions",
          "Assigns MAC addresses to wireless access points"
        ],
        "correctIndex": 1,
        "explanation": "A Reverse Proxy sits in front of backend servers, handling load balancing, SSL/TLS termination, caching, and DDOS mitigation."
      },
      {
        "title": "Accenture PYQ 3: Direction Sense Displacement",
        "type": "Aptitude",
        "prompt": "Priya walks 10 km North, turns right and walks 5 km East, then turns right again and walks 10 km South. How far is she from the starting point?",
        "options": [
          "5 km East",
          "10 km North",
          "5 km West",
          "15 km South"
        ],
        "correctIndex": 0,
        "explanation": "Walking 10 km North and then 10 km South completely cancels vertical movement. The remaining displacement is 5 km East."
      }
    ]
  },
  {
    "id": "comp-cognizant",
    "name": "Cognizant",
    "tag": "GenC & GenC Next",
    "logoText": "CTSH",
    "roles": "GenC (4.0 LPA), GenC Elevate (5.25 LPA), GenC Next (6.75 - 9.0 LPA)",
    "eligibility": "60% or 6.0 CGPA throughout academics. Max 1 active backlog allowed at time of test.",
    "rounds": [
      {
        "name": "Round 1: Communication & Aptitude Assessment",
        "details": "Verbal proficiency, reading comprehension, and logical reasoning."
      },
      {
        "name": "Round 2: Skill-Based Coding",
        "details": "2-3 coding problems testing arrays, strings, and recursion (GenC Next tier)."
      },
      {
        "name": "Round 3: Technical & HR Interview",
        "details": "DBMS SQL queries, OOPs concepts, Java/Python programming questions, and resume project defense."
      }
    ],
    "pyqs": [
      {
        "title": "Cognizant PYQ 1: Longest Substring Without Repeating Characters",
        "type": "Coding",
        "prompt": "Find the length of the longest substring with all distinct characters.",
        "tip": "Use a sliding window [left, right] with a hash map recording last seen character positions.",
        "linkedDsaId": "dsa-12"
      },
      {
        "title": "Cognizant PYQ 2: Database ACID Properties",
        "type": "Core CS",
        "prompt": "In a banking database, if debiting Account A succeeds but crediting Account B fails, which ACID property rolls back the entire transaction?",
        "options": [
          "Consistency",
          "Atomicity",
          "Durability",
          "Isolation"
        ],
        "correctIndex": 1,
        "explanation": "Atomicity ensures 'All or Nothing' execution. A failure at any intermediate step undoes all previous changes."
      },
      {
        "title": "Cognizant PYQ 3: Coding & Decoding Logic",
        "type": "Aptitude",
        "prompt": "If 'APPLE' is encoded as 'BQQMF' (+1 shift), how is 'MANGO' encoded in the same scheme?",
        "options": [
          "NBOIP",
          "NBOHP",
          "OCPHQ",
          "MBNGP"
        ],
        "correctIndex": 1,
        "explanation": "Each letter is shifted forward by 1: M->N, A->B, N->O, G->H, O->P. Hence NBOHP."
      }
    ]
  },
  {
    "id": "comp-capgemini",
    "name": "Capgemini",
    "tag": "Exceller Program",
    "logoText": "CAPG",
    "roles": "Analyst (4.25 LPA) & Senior Analyst (5.75 - 7.5 LPA)",
    "eligibility": "60% throughout 10th, 12th, and B.Tech. Engineering graduates from CS, IT, ECE, EE.",
    "rounds": [
      {
        "name": "Round 1: English Communication Test",
        "details": "Grammar, sentence completion, and vocabulary assessment (30 mins)."
      },
      {
        "name": "Round 2: Game-Based Aptitude & Behavioral",
        "details": "4-5 gamified challenge modules testing memory, spatial orientation, and response time."
      },
      {
        "name": "Round 3: Pseudocode & Algorithm Test",
        "details": "25 questions testing logic tracing, loop execution, and bitwise operations."
      },
      {
        "name": "Round 4: Technical & HR Interview",
        "details": "Core subjects (DBMS, OOPs), coding walk-through, and interpersonal skills."
      }
    ],
    "pyqs": [
      {
        "title": "Capgemini PYQ 1: Search in Rotated Sorted Array",
        "type": "Coding",
        "prompt": "Search for a target value in an ascending array that was rotated at an unknown pivot index in O(log N).",
        "tip": "At least one half of the array is always sorted. Check if target lies within the sorted half.",
        "linkedDsaId": "dsa-14"
      },
      {
        "title": "Capgemini PYQ 2: OOPs Method Overriding",
        "type": "Core CS",
        "prompt": "Which OOP mechanism enables a subclass to provide a specific implementation of a method defined in its superclass?",
        "options": [
          "Method Overloading",
          "Method Overriding",
          "Data Hiding",
          "Operator Overloading"
        ],
        "correctIndex": 1,
        "explanation": "Method Overriding is runtime polymorphism where the derived class redefines a base class method with the exact same signature."
      },
      {
        "title": "Capgemini PYQ 3: Speed & Distance Ratio",
        "type": "Aptitude",
        "prompt": "A train running at 72 km/h crosses a 200m long platform in 20 seconds. What is the length of the train?",
        "options": [
          "180 meters",
          "200 meters",
          "220 meters",
          "250 meters"
        ],
        "correctIndex": 1,
        "explanation": "Speed in m/s = 72 * (5/18) = 20 m/s. Total distance in 20s = 20 * 20 = 400m. Train length = 400 - 200 = 200 meters."
      }
    ]
  }
];

export const TIMED_MOCK_TESTS = [
  {
    id: "test-tcs-1",
    title: "TCS NQT Full-Length Simulation",
    company: "TCS",
    durationMinutes: 45,
    totalQuestions: 15,
    difficulty: "Balanced",
    sections: ["Quantitative (5)", "Logical Reasoning (5)", "Verbal Ability (5)"],
    description: "Real exam simulation covering all 3 aptitude sections under strict time constraints. Dynamic procedural generation on each attempt."
  },
  {
    id: "test-infy-1",
    title: "Infosys Quantitative & Mathematical Screening",
    company: "Infosys",
    durationMinutes: 30,
    totalQuestions: 12,
    difficulty: "Medium",
    sections: ["Time & Work", "Speed & Distance", "Profit/Loss", "Number Series"],
    description: "Focused numerical aptitude practice tailored specifically to Infosys online assessment difficulty with randomized math parameters."
  },
  {
    id: "test-core-1",
    title: "Core CS Fundamentals Sprint",
    company: "All Companies",
    durationMinutes: 25,
    totalQuestions: 15,
    difficulty: "Medium",
    sections: ["DBMS (4)", "Operating Systems (4)", "Computer Networks (4)", "OOPs (3)"],
    description: "Rapid technical assessment testing foundational computer science concepts frequently asked in campus interviews."
  },
  {
    id: "test-amzn-1",
    title: "Amazon SDE Technical Screening",
    company: "Amazon",
    durationMinutes: 35,
    totalQuestions: 12,
    difficulty: "Hard",
    sections: ["System Architecture (4)", "Logical Reasoning (4)", "Problem Solving (4)"],
    description: "Rigorous technical screening simulating Amazon SDE-1 online evaluation with architecture, reasoning, and data structure theory."
  },
  {
    id: "test-wipro-1",
    title: "Wipro Elite National Talent Test",
    company: "Wipro",
    durationMinutes: 40,
    totalQuestions: 15,
    difficulty: "Easy-Medium",
    sections: ["Quantitative (5)", "Logical (5)", "Verbal Communication (5)"],
    description: "Official Wipro Elite NLTH exam format covering foundational numerical aptitude, pattern decoding, and verbal logic."
  }
];

export const ALUMNI_DIRECTORY = [
  {
    id: "alum-1",
    name: "Tanmay Deshpande",
    college: "IIIT Naya Raipur",
    batch: "Class of 2023",
    company: "Amazon",
    role: "Software Development Engineer 1",
    city: "Bengaluru, India",
    linkedinUrl: "https://linkedin.com",
    avatar: "TD",
    note: "Happy to review resumes for 2026/2027 grads targeting backend and cloud roles."
  },
  {
    id: "alum-2",
    name: "Sneha Nair",
    college: "IIIT Naya Raipur",
    batch: "Class of 2022",
    company: "TCS",
    role: "Digital Systems Engineer",
    city: "Pune, India",
    linkedinUrl: "https://linkedin.com",
    avatar: "SN",
    note: "Cracked TCS Digital through NQT. Can guide on Advanced Section preparation and coding questions."
  },
  {
    id: "alum-3",
    name: "Akash Verma",
    college: "IIIT Naya Raipur",
    batch: "Class of 2024",
    company: "Infosys",
    role: "Specialist Programmer",
    city: "Hyderabad, India",
    linkedinUrl: "https://linkedin.com",
    avatar: "AV",
    note: "Prepared heavily using DSA arrays and DP. Reach out if you need guidance on InfyTQ rounds."
  },
  {
    id: "alum-4",
    name: "Pooja Kulkarni",
    college: "IIIT Naya Raipur",
    batch: "Class of 2021",
    company: "Microsoft",
    role: "Software Engineer II",
    city: "Noida, India",
    linkedinUrl: "https://linkedin.com",
    avatar: "PK",
    note: "Mentoring final year students on system design fundamentals and behavioral interviews."
  }
];
