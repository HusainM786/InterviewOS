// Comprehensive Core Computer Science Question Banks for Campus Recruitment
// Covers DBMS, Operating Systems, Computer Networks, OOPs, and Digital Logic / Architecture

export const CORE_CS_QUESTION_BANKS = {
  dbms: [
    {
      id: "dbms-1",
      question: "Which normal form removes transitive dependencies?",
      options: ["1NF", "2NF", "3NF", "BCNF"],
      correct: 2,
      explanation: "3NF requires the table to be in 2NF and that no non-prime attribute is transitively dependent on any candidate key."
    },
    {
      id: "dbms-2",
      question: "How many clustered indexes can a single database table have?",
      options: ["Only 1", "Up to 5", "Unlimited", "Zero"],
      correct: 0,
      explanation: "A table can only have one clustered index because physical data rows on disk can only be stored in one sorted order."
    },
    {
      id: "dbms-3",
      question: "Which ACID property guarantees that once a transaction commits, it survives server crashes and power loss?",
      options: ["Atomicity", "Durability", "Isolation", "Consistency"],
      correct: 1,
      explanation: "Durability guarantees that committed transaction modifications are permanently recorded in non-volatile storage (WAL/disk)."
    },
    {
      id: "dbms-4",
      question: "What is the difference between TRUNCATE and DELETE in SQL?",
      options: [
        "DELETE is DDL while TRUNCATE is DML",
        "TRUNCATE can be rolled back without log files; DELETE cannot",
        "TRUNCATE is a DDL command that resets identity counters and cannot filter with WHERE; DELETE is DML",
        "Both operate identically in relational engines"
      ],
      correct: 2,
      explanation: "TRUNCATE is a DDL operation that deallocates entire data pages, resetting identity counters. DELETE is a DML row-by-row operation supporting WHERE clauses."
    },
    {
      id: "dbms-5",
      question: "In transaction concurrency, what phenomenon occurs when a transaction reads uncommitted changes from another concurrent transaction?",
      options: ["Dirty Read", "Non-Repeatable Read", "Phantom Read", "Lost Update"],
      correct: 0,
      explanation: "A Dirty Read occurs when Transaction A reads data modified by Transaction B before Transaction B has committed, and B subsequently rolls back."
    },
    {
      id: "dbms-6",
      question: "Which isolation level completely prevents Dirty Reads, Non-Repeatable Reads, and Phantom Reads?",
      options: ["Read Uncommitted", "Read Committed", "Repeatable Read", "Serializable"],
      correct: 3,
      explanation: "Serializable is the highest isolation level. It executes concurrent transactions as if they were executed serially one after another."
    },
    {
      id: "dbms-7",
      question: "What is a Foreign Key in a relational schema?",
      options: [
        "A key that uniquely identifies a row in its own table",
        "An attribute in one table that references the primary key of another table",
        "An encrypted hash key used for database authentication",
        "A secondary index created automatically for full-text search"
      ],
      correct: 1,
      explanation: "A Foreign Key enforces referential integrity by ensuring the value in child rows matches an existing Primary Key in the parent table."
    },
    {
      id: "dbms-8",
      question: "Which SQL clause is used to filter records AFTER an aggregation with GROUP BY has occurred?",
      options: ["WHERE", "HAVING", "ORDER BY", "FILTER"],
      correct: 1,
      explanation: "WHERE filters rows before aggregation. HAVING filters grouped rows after aggregate functions (SUM, COUNT, AVG) are computed."
    },
    {
      id: "dbms-9",
      question: "What is BCNF (Boyce-Codd Normal Form)?",
      options: [
        "A normal form where every determinant must be a candidate key",
        "A form that eliminates multi-valued dependencies",
        "The base 1NF representation",
        "A non-relational database normalization model"
      ],
      correct: 0,
      explanation: "BCNF is a stricter version of 3NF. For every functional dependency X -> Y, X must be a superkey/candidate key."
    },
    {
      id: "dbms-10",
      question: "What is the primary architectural purpose of a B+ Tree index over a standard Binary Search Tree in databases?",
      options: [
        "B+ Trees have fewer disk I/O operations because internal nodes store only keys, maximizing fanout",
        "Binary trees support range queries faster",
        "B+ Trees use less RAM during compilation",
        "B+ Trees do not require rebalancing"
      ],
      correct: 0,
      explanation: "B+ Trees have a very high branching factor (fanout), keeping the tree flat (height 3-4) and minimizing expensive disk block reads. Leaf nodes are linked for fast range scans."
    },
    {
      id: "dbms-11",
      question: "In Two-Phase Locking (2PL), what happens during the 'Shrinking Phase'?",
      options: [
        "New locks may be acquired, but no locks can be released",
        "Locks can only be released; no new locks can be acquired",
        "The database table size is reduced on disk",
        "Transactions are terminated automatically"
      ],
      correct: 1,
      explanation: "2PL consists of a Growing Phase (only acquire locks) and a Shrinking Phase (only release locks). Once a lock is released, no new locks can be obtained."
    },
    {
      id: "dbms-12",
      question: "Which SQL JOIN returns all rows from the left table, and matching rows from the right table (with NULLs for non-matches)?",
      options: ["INNER JOIN", "LEFT OUTER JOIN", "RIGHT OUTER JOIN", "FULL OUTER JOIN"],
      correct: 1,
      explanation: "LEFT OUTER JOIN preserves all records from the left table regardless of whether a matching record exists on the right."
    },
    {
      id: "dbms-13",
      question: "What does the 'A' in ACID stand for and what does it mandate?",
      options: [
        "Availability — the system must remain reachable 24/7",
        "Atomicity — either all operations in a transaction execute successfully, or none do",
        "Authentication — all transactions must be digitally signed",
        "Allocation — resources must be pre-allocated before execution"
      ],
      correct: 1,
      explanation: "Atomicity ('All or Nothing') mandates that if any statement in a transaction fails, the entire transaction rolls back to its initial state."
    },
    {
      id: "dbms-14",
      question: "What is Database Sharding?",
      options: [
        "Creating duplicate read-only replicas across multiple regions",
        "Horizontal partitioning of a database where rows are split across independent database instances",
        "Vertical partitioning where columns are moved to separate files",
        "Compressing historical backup tables"
      ],
      correct: 1,
      explanation: "Sharding is horizontal scaling where data is partitioned across multiple database nodes based on a shard key."
    },
    {
      id: "dbms-15",
      question: "What is an SQL View?",
      options: [
        "A physical table permanently stored on disk",
        "A virtual table based on the result set of an underlying SQL SELECT query",
        "A user dashboard UI component",
        "A database backup snapshot"
      ],
      correct: 1,
      explanation: "A View is a virtual table that contains no physical data of its own; it dynamically executes its defined SELECT query when queried."
    }
  ],

  os: [
    {
      id: "os-1",
      question: "What condition is NOT part of the four Coffman deadlock conditions?",
      options: ["Circular Wait", "Preemption allowed", "Hold and Wait", "Mutual Exclusion"],
      correct: 1,
      explanation: "The condition is 'No Preemption' (resources cannot be forcibly taken away). If preemption is allowed, deadlocks are prevented."
    },
    {
      id: "os-2",
      question: "What causes a 'Page Fault' in an operating system?",
      options: [
        "A corrupt hard drive sector",
        "Accessing virtual memory not currently mapped into physical RAM",
        "CPU overheating beyond thermal limits",
        "Division by zero in user code"
      ],
      correct: 1,
      explanation: "A Page Fault occurs when a program accesses a virtual memory address whose page table entry is marked invalid/not resident in physical RAM."
    },
    {
      id: "os-3",
      question: "What is the primary difference between a Process and a Thread?",
      options: [
        "A Process has its own virtual address space; Threads in the same process share memory space",
        "Processes share CPU registers; Threads have dedicated CPU chips",
        "Threads cannot run concurrently",
        "A Process cannot create more than 2 threads"
      ],
      correct: 0,
      explanation: "Processes are isolated with independent address spaces (heap, code, data). Threads within a process share the same heap and code, but have independent stacks and program counters."
    },
    {
      id: "os-4",
      question: "Which CPU scheduling algorithm can suffer from the 'Convoy Effect'?",
      options: ["Round Robin (RR)", "First-Come, First-Served (FCFS)", "Shortest Job First (SJF)", "Priority Scheduling"],
      correct: 1,
      explanation: "In FCFS, if a long CPU-bound process arrives first, all short I/O-bound processes are blocked waiting behind it, causing poor CPU and device utilization."
    },
    {
      id: "os-5",
      question: "What algorithm is used by operating systems for Deadlock Avoidance?",
      options: ["Dijkstra's Shortest Path", "Banker's Algorithm", "Kruskal's Algorithm", "Round Robin"],
      correct: 1,
      explanation: "The Banker's Algorithm simulates resource allocation to check whether granting requested resources leaves the system in a guaranteed 'Safe State'."
    },
    {
      id: "os-6",
      question: "What is the purpose of Belady's Anomaly?",
      options: [
        "Demonstrates that for FIFO page replacement, increasing page frames can increase the number of page faults",
        "Proves LRU is optimal in all scenarios",
        "Explains cache coherency failure in multi-core CPUs",
        "Shows disk head thrashing during random I/O"
      ],
      correct: 0,
      explanation: "Belady's Anomaly is a counter-intuitive phenomenon where allocating more physical page frames results in MORE page faults under the FIFO replacement policy."
    },
    {
      id: "os-7",
      question: "What is Thrashing in an operating system?",
      options: [
        "When the CPU spends more time swapping pages in and out of disk than executing instructions",
        "A hardware crash due to high fan speed",
        "A sudden surge of incoming network packets",
        "Corrupted kernel boot partitions"
      ],
      correct: 0,
      explanation: "Thrashing occurs when the active working set of running processes exceeds available physical memory, forcing continuous page faulting and disk swapping."
    },
    {
      id: "os-8",
      question: "What is the difference between a Mutex and a Counting Semaphore?",
      options: [
        "A Mutex is a locking mechanism with ownership (only the locker can unlock); a Semaphore is a signaling mechanism",
        "A Mutex can hold up to 10 threads; a Semaphore can only hold 1",
        "Semaphores only work on Linux kernels",
        "A Mutex does not prevent race conditions"
      ],
      correct: 0,
      explanation: "A Mutex (Mutual Exclusion) has ownership: only the thread that acquired the mutex can release it. A Counting Semaphore allows N concurrent accesses and can be signaled by any thread."
    },
    {
      id: "os-9",
      question: "What is a Zombie Process in Unix/Linux?",
      options: [
        "A process that has finished execution but still has an entry in the process table because its parent hasn't read its exit status via wait()",
        "A process infected by malware",
        "A process whose parent terminated, leaving it adopted by init/systemd",
        "A suspended background background task"
      ],
      correct: 0,
      explanation: "A Zombie process has completed execution via exit(), but its termination status and PID remain in the kernel process table until the parent process calls wait()."
    },
    {
      id: "os-10",
      question: "What is an Orphan Process?",
      options: [
        "A process whose parent process terminated before calling wait(), causing it to be adopted by init/systemd (PID 1)",
        "A process with 0 threads",
        "A process running with root privileges",
        "A failed fork() call"
      ],
      correct: 0,
      explanation: "When a parent terminates before its child, the child becomes an orphan. The operating system re-parents orphan processes to init/systemd (PID 1)."
    },
    {
      id: "os-11",
      question: "Which of the following is a non-preemptive CPU scheduling algorithm?",
      options: ["Round Robin", "Shortest Remaining Time First (SRTF)", "Non-preemptive SJF", "Priority Preemptive"],
      correct: 2,
      explanation: "In non-preemptive Shortest Job First, once CPU control is allocated to a process, it holds the CPU until it completes or voluntarily blocks for I/O."
    },
    {
      id: "os-12",
      question: "What is a Critical Section in concurrent programming?",
      options: [
        "A section of code that accesses shared resources and must not be executed by more than one thread simultaneously",
        "A critical bug in the Linux kernel",
        "The boot sector of the master hard drive",
        "The CPU interrupt service vector"
      ],
      correct: 0,
      explanation: "The Critical Section contains shared resources (variables, files, sockets). Synchronization primitives guarantee Mutual Exclusion in this block."
    },
    {
      id: "os-13",
      question: "What is Internal Fragmentation in memory management?",
      options: [
        "Unused memory inside an allocated fixed-size partition or memory page",
        "Unusable memory scattered in small holes between allocated blocks",
        "Hard drive sector degradation",
        "Cache line invalidation"
      ],
      correct: 0,
      explanation: "Internal fragmentation occurs when allocated memory blocks are larger than the requested size, leaving wasted space inside the assigned partition."
    },
    {
      id: "os-14",
      question: "What system call is used in Unix to create a new duplicate child process?",
      options: ["fork()", "exec()", "spawn()", "create()"],
      correct: 0,
      explanation: "fork() creates an exact duplicate child process with its own copy of the parent's address space. It returns 0 in the child and child's PID in the parent."
    },
    {
      id: "os-15",
      question: "What is Context Switching?",
      options: [
        "Saving the state/registers of the currently running process and restoring the state of another process to resume execution",
        "Switching between Wi-Fi and Ethernet",
        "Translating Python into bytecode",
        "Changing the active user session"
      ],
      correct: 0,
      explanation: "Context switching stores the active process's PCB (Program Counter, registers, stack pointer) and restores the target process's PCB, incurring pure CPU overhead."
    }
  ],

  cn: [
    {
      id: "cn-1",
      question: "Which layer of the OSI model handles IP routing across different networks?",
      options: ["Data Link Layer", "Transport Layer", "Network Layer", "Application Layer"],
      correct: 2,
      explanation: "The Network Layer (Layer 3) is responsible for logical IP addressing, packet forwarding, and path determination using routers."
    },
    {
      id: "cn-2",
      question: "What is the primary operational advantage of UDP over TCP?",
      options: [
        "Guaranteed packet delivery with retransmissions",
        "Lower latency & zero connection setup overhead",
        "Built-in SSL/TLS encryption",
        "Automatic congestion control window scaling"
      ],
      correct: 1,
      explanation: "UDP does not establish a 3-way handshake or wait for acknowledgments, providing minimal latency essential for real-time video, audio, and gaming."
    },
    {
      id: "cn-3",
      question: "What is the sequence of the TCP 3-Way Handshake connection establishment?",
      options: ["SYN -> SYN-ACK -> ACK", "ACK -> SYN -> SYN-ACK", "SYN -> ACK -> DATA", "HELLO -> ACK -> CONNECT"],
      correct: 0,
      explanation: "Client sends SYN; Server responds with SYN-ACK; Client acknowledges with ACK. The TCP connection is now established."
    },
    {
      id: "cn-4",
      question: "What is the function of the ARP (Address Resolution Protocol)?",
      options: [
        "Maps a known IP address to a physical MAC address on a local network",
        "Converts domain names to IP addresses",
        "Assigns dynamic IP addresses automatically",
        "Encodes HTML into binary packets"
      ],
      correct: 0,
      explanation: "ARP resolves a 32-bit IPv4 address into a 48-bit physical MAC address required for Data Link layer frame transmission."
    },
    {
      id: "cn-5",
      question: "What is the default port number used by HTTPS (HTTP Secure)?",
      options: ["80", "8080", "443", "22"],
      correct: 2,
      explanation: "HTTP uses port 80; HTTPS uses port 443; SSH uses port 22; DNS uses port 53."
    },
    {
      id: "cn-6",
      question: "What protocol automatically assigns dynamic IP addresses, subnet masks, and default gateways to client devices?",
      options: ["DNS", "DHCP", "ICMP", "BGP"],
      correct: 1,
      explanation: "DHCP (Dynamic Host Configuration Protocol) operates via DORA (Discover, Offer, Request, Acknowledge) to configure network clients."
    },
    {
      id: "cn-7",
      question: "What happens during a DNS lookup flow when you type 'google.com' into your browser?",
      options: [
        "Browser checks local cache -> Recursive Resolver -> Root Server -> TLD Server (.com) -> Authoritative Nameserver",
        "Browser connects directly to Google's physical server immediately",
        "Operating system bypasses DNS and guesses the IP",
        "Router assigns a random MAC address"
      ],
      correct: 0,
      explanation: "DNS resolution traverses: Browser/OS Cache -> ISP Recursive Resolver -> Root Nameserver (.) -> Top Level Domain Server (.com) -> Authoritative Nameserver."
    },
    {
      id: "cn-8",
      question: "What is the difference between a Hub, a Switch, and a Router?",
      options: [
        "Hub broadcasts to all ports (Layer 1); Switch forwards by MAC address (Layer 2); Router routes by IP address (Layer 3)",
        "Hub routes by IP; Switch broadcasts everywhere; Router is software only",
        "They are identical devices with different brand names",
        "Switch is wireless; Router is wired"
      ],
      correct: 0,
      explanation: "Hub operates at Physical Layer 1 (broadcasts to all pins); Switch operates at Data Link Layer 2 (inspects MAC tables); Router operates at Network Layer 3 (routes IP packets)."
    },
    {
      id: "cn-9",
      question: "How does TCP Congestion Control avoid overwhelming network routers?",
      options: [
        "Using Slow Start, Congestion Avoidance, Fast Retransmit, and Fast Recovery algorithms",
        "By dropping all incoming packets randomly",
        "By converting TCP packets into UDP datagrams",
        "By limiting file downloads to 1MB"
      ],
      correct: 0,
      explanation: "TCP dynamically adjusts its Congestion Window (cwnd) using Slow Start (exponential growth) and AIMD (Additive Increase, Multiplicative Decrease)."
    },
    {
      id: "cn-10",
      question: "What protocol is used by the 'ping' command to check network reachability?",
      options: ["TCP", "UDP", "ICMP", "ARP"],
      correct: 2,
      explanation: "The ping command sends ICMP (Internet Control Message Protocol) Echo Request packets and listens for ICMP Echo Reply packets."
    },
    {
      id: "cn-11",
      question: "What is the CIDR prefix for a subnet mask of 255.255.255.0?",
      options: ["/16", "/24", "/32", "/8"],
      correct: 1,
      explanation: "255.255.255.0 has 8 + 8 + 8 = 24 contiguous set bits, represented in CIDR notation as /24 (providing 254 usable host addresses)."
    },
    {
      id: "cn-12",
      question: "In symmetric vs asymmetric encryption, what is SSL/TLS's hybrid approach?",
      options: [
        "Asymmetric encryption (public/private key) securely exchanges a shared symmetric session key; symmetric encryption encrypts the actual data stream",
        "Asymmetric encryption is used for everything because it is 1000x faster",
        "Symmetric keys are transmitted in plain text across HTTP",
        "Only passwords are encrypted, HTML is plain text"
      ],
      correct: 0,
      explanation: "Asymmetric cryptography is computationally expensive, so TLS uses it only to negotiate a shared symmetric key, which encrypts bulk data at high speed."
    },
    {
      id: "cn-13",
      question: "What is the maximum segment lifetime (MSL) and TIME_WAIT state in TCP teardown?",
      options: [
        "Ensures lingering duplicate packets in the network expire and confirms the final ACK was received by the remote peer",
        "Terminates the connection immediately within 0ms",
        "Forces an automatic reboot of the client adapter",
        "Prevents the server from sending data"
      ],
      correct: 0,
      explanation: "TIME_WAIT (typically 2 * MSL) prevents delayed segments from an old connection from interfering with a newly opened connection on the same socket."
    },
    {
      id: "cn-14",
      question: "Which of the following is a non-routable Private IP address under RFC 1918?",
      options: ["192.168.1.1", "8.8.8.8", "172.217.16.206", "1.1.1.1"],
      correct: 0,
      explanation: "Private IP ranges: 10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16. 8.8.8.8 and 1.1.1.1 are public DNS servers."
    },
    {
      id: "cn-15",
      question: "What is NAT (Network Address Translation)?",
      options: [
        "Translates multiple private local IP addresses into a single public IP address to access the internet",
        "Converts audio into digital signals",
        "Encrypts database queries",
        "Assigns domain names to web servers"
      ],
      correct: 0,
      explanation: "NAT enables multiple devices inside a private LAN to share a single public IPv4 address, mitigating IPv4 exhaustion."
    }
  ],

  oops: [
    {
      id: "oops-1",
      question: "Which OOP concept involves bundling data variables and methods together while restricting direct unauthorized outside access?",
      options: ["Inheritance", "Encapsulation", "Polymorphism", "Abstraction"],
      correct: 1,
      explanation: "Encapsulation binds data and code together inside a class and enforces access control via private/protected modifiers and public getters/setters."
    },
    {
      id: "oops-2",
      question: "What is the difference between Method Overloading and Method Overriding?",
      options: [
        "Overloading is compile-time (same method name, different signatures); Overriding is runtime (subclass redefines parent method with identical signature)",
        "Overloading requires inheritance; Overriding does not",
        "Overloading is only supported in C++",
        "Both are identical concepts evaluated at link time"
      ],
      correct: 0,
      explanation: "Overloading provides multiple methods with the same name but different argument counts/types in the same class. Overriding replaces a base class implementation in a derived class."
    },
    {
      id: "oops-3",
      question: "What is a Pure Virtual Function in C++?",
      options: [
        "A virtual function declared with '= 0' that has no body in the base class, making the class abstract",
        "A function that returns void",
        "A function that runs faster than normal functions",
        "A constructor that cannot accept parameters"
      ],
      correct: 0,
      explanation: "A pure virtual function (e.g. virtual void draw() = 0;) forces derived classes to implement it, making the base class abstract (cannot be instantiated)."
    },
    {
      id: "oops-4",
      question: "What is the 'Diamond Problem' in Object-Oriented Programming?",
      options: [
        "Ambiguity arising in multiple inheritance when a class inherits from two classes that both inherit from a single common ancestor",
        "A memory leak caused by circular pointers",
        "A slow database query execution plan",
        "An error when allocating 4 child objects"
      ],
      correct: 0,
      explanation: "When Class D inherits from B and C, and both B and C inherit from A, D receives duplicate copies of A's members. C++ resolves this using virtual base classes."
    },
    {
      id: "oops-5",
      question: "What is the primary difference between an Abstract Class and an Interface in Java?",
      options: [
        "An Abstract Class can have state (instance variables) and concrete method implementations; an Interface defines a pure contract",
        "An Interface can be instantiated with 'new'",
        "Classes can only implement one interface, but inherit multiple abstract classes",
        "Abstract classes cannot contain abstract methods"
      ],
      correct: 0,
      explanation: "Abstract classes represent 'is-a' relationships and can maintain state and constructors. Interfaces represent 'can-do' contracts. Java supports multiple interface implementation."
    },
    {
      id: "oops-6",
      question: "What does the 'L' in the SOLID design principles stand for?",
      options: [
        "Liskov Substitution Principle",
        "Linear Inheritance Principle",
        "Layered Architecture Principle",
        "Logical Coupling Principle"
      ],
      correct: 0,
      explanation: "Liskov Substitution Principle mandates that objects of a superclass should be replaceable with objects of its subclasses without breaking program correctness."
    },
    {
      id: "oops-7",
      question: "What is a Virtual Destructor and why is it essential when using polymorphism?",
      options: [
        "Ensures derived class destructors are properly invoked when deleting a derived object through a base class pointer, preventing memory leaks",
        "Destroys virtual reality hardware",
        "Automatically clears CPU registers upon process exit",
        "Prevents classes from being deleted"
      ],
      correct: 0,
      explanation: "If a base class destructor is not virtual, calling 'delete basePtr' will only execute the base destructor, leaking memory allocated by the derived class."
    },
    {
      id: "oops-8",
      question: "What is the difference between Composition and Inheritance?",
      options: [
        "Composition represents a 'has-a' relationship (favor composition over inheritance for flexibility); Inheritance represents an 'is-a' relationship",
        "Composition is slower than inheritance",
        "Inheritance creates private copies of variables",
        "Composition can only be used with interfaces"
      ],
      correct: 0,
      explanation: "'Favor composition over inheritance' is a core design principle because composition reduces tight coupling and allows behavior to change dynamically at runtime."
    },
    {
      id: "oops-9",
      question: "What is the Singleton Design Pattern?",
      options: [
        "Ensures a class has only one single instance throughout application lifecycle and provides a global access point to it",
        "A class with only one method",
        "An array containing 1 element",
        "A function that returns single-precision floats"
      ],
      correct: 0,
      explanation: "Singleton enforces a private constructor and static getInstance() method so only one shared instance exists (e.g. database connection pool, logger)."
    },
    {
      id: "oops-10",
      question: "What happens during Runtime Polymorphism in C++ under the hood?",
      options: [
        "The compiler creates a vtable (virtual table) containing function pointers, and an object pointer (vptr) resolves the call dynamically",
        "The code is recompiled in RAM",
        "Operating system intercepts every function call via trap interrupts",
        "Methods are converted into strings and looked up in a hash map"
      ],
      correct: 0,
      explanation: "Each class with virtual functions has a vtable of function pointers. Each object stores a hidden `_vptr` pointing to its class's vtable to resolve calls at runtime."
    },
    {
      id: "oops-11",
      question: "What is Shallow Copy vs Deep Copy?",
      options: [
        "Shallow copy copies memory addresses (references); Deep copy allocates new memory and copies the actual underlying data",
        "Deep copy only works for integers",
        "Shallow copy creates 2 independent objects in heap",
        "They are identical in Python and C++"
      ],
      correct: 0,
      explanation: "Shallow copy points to the same underlying heap objects (modifying one affects both). Deep copy recursively duplicates all dynamically allocated members."
    },
    {
      id: "oops-12",
      question: "Can a constructor be declared 'private' in Java or C++?",
      options: [
        "Yes, commonly used in Singleton patterns or factory methods to prevent direct instantiation with 'new'",
        "No, compiler generates a syntax error",
        "Only if the class has no methods",
        "Only in Python"
      ],
      correct: 0,
      explanation: "Private constructors prevent external callers from instantiating the class directly. Static factory methods or Singletons call the private constructor internally."
    }
  ],

  de: [
    {
      id: "de-1",
      question: "Which of the following gates is considered a Universal Logic Gate?",
      options: ["AND", "OR", "NAND", "XOR"],
      correct: 2,
      explanation: "NAND and NOR gates are universal gates because any boolean function can be implemented using exclusively one of them."
    },
    {
      id: "de-2",
      question: "What is the boolean output of an XOR gate when both inputs A and B are 1?",
      options: ["0", "1", "High Impedance", "Undefined"],
      correct: 0,
      explanation: "XOR (Exclusive OR) outputs 1 only when inputs differ (0 and 1, or 1 and 0). When both inputs are 1, XOR outputs 0."
    },
    {
      id: "de-3",
      question: "What is the difference between Combinational and Sequential circuits?",
      options: [
        "Combinational circuit output depends purely on present inputs (no memory); Sequential circuit output depends on present inputs AND past states (has memory)",
        "Combinational circuits use clock pulses; Sequential do not",
        "Combinational circuits store data in flip-flops",
        "Sequential circuits cannot execute addition"
      ],
      correct: 0,
      explanation: "Combinational circuits (Adders, Multiplexers) have no memory elements. Sequential circuits (Flip-Flops, Registers, Counters) use feedback and clock signals to store state."
    },
    {
      id: "de-4",
      question: "What is the race-around condition in a JK Flip-Flop and how is it resolved?",
      options: [
        "Occurs when J=1, K=1 and clock pulse width is greater than propagation delay, toggling multiple times; resolved using Master-Slave JK Flip-Flop",
        "Occurs when power supply drops below 3V; resolved with capacitors",
        "Occurs during reset; resolved by inverting inputs",
        "A software race condition in OS threads"
      ],
      correct: 0,
      explanation: "When J=1 and K=1 with a level-triggered clock, the output toggles repeatedly within a single clock cycle. Master-Slave or edge-triggered JK flip-flops eliminate this."
    },
    {
      id: "de-5",
      question: "How many selection lines are required for an 8-to-1 Multiplexer (MUX)?",
      options: ["2", "3", "4", "8"],
      correct: 1,
      explanation: "For 2^n inputs, n select lines are required. Since 8 = 2^3, an 8-to-1 MUX requires 3 select lines (S0, S1, S2)."
    },
    {
      id: "de-6",
      question: "What is 2's complement of the binary number 1010?",
      options: ["0110", "0101", "1011", "1100"],
      correct: 0,
      explanation: "1's complement of 1010 is 0101. Adding 1 gives 0101 + 1 = 0110 (which represents -6 in signed 4-bit arithmetic)."
    },
    {
      id: "de-7",
      question: "What is a Karnaugh Map (K-Map) used for?",
      options: [
        "Minimizing boolean algebraic expressions visually using Gray code grouping to reduce gate count",
        "Mapping memory addresses to disk blocks",
        "Graphing network topology",
        "Sorting integers in hardware"
      ],
      correct: 0,
      explanation: "K-Maps organize truth tables into adjacent cells differing by a single bit (Gray code), facilitating visual grouping of 1s to derive minimal Sum-of-Products (SOP) expressions."
    },
    {
      id: "de-8",
      question: "What are the three main types of Pipeline Hazards in computer architecture?",
      options: [
        "Structural Hazards, Data Hazards, and Control/Branch Hazards",
        "Electrical, Thermal, and Acoustic Hazards",
        "Compiler, Linker, and Loader Hazards",
        "Bus, Memory, and Disk Hazards"
      ],
      correct: 0,
      explanation: "Structural hazards occur when hardware resources conflict. Data hazards occur when instructions depend on unwritten results (RAW, WAR, WAW). Control hazards arise from branches."
    },
    {
      id: "de-9",
      question: "What is Cache Locality (Temporal vs Spatial)?",
      options: [
        "Temporal: recently accessed data is likely to be accessed again soon; Spatial: data located nearby in memory is likely to be accessed soon",
        "Temporal refers to clock speed; Spatial refers to chip area",
        "Both refer to disk defragmentation",
        "Temporal is hardware; Spatial is operating system"
      ],
      correct: 0,
      explanation: "Caches leverage Temporal Locality (loops, repeated variables) and Spatial Locality (sequential array access, cache lines) to achieve 90%+ hit rates."
    },
    {
      id: "de-10",
      question: "What is the difference between RISC and CISC processor architectures?",
      options: [
        "RISC uses a small set of simple, single-cycle instructions with load/store architecture; CISC uses complex multi-cycle instructions with direct memory operands",
        "RISC is 8-bit; CISC is 64-bit",
        "CISC processors don't have registers",
        "RISC cannot execute floating point math"
      ],
      correct: 0,
      explanation: "RISC (ARM, RISC-V) focuses on high pipeline throughput with uniform instructions. CISC (x86) focuses on code density with complex instructions executed by microcode."
    }
  ]
};

// Helper: Pick N randomized questions from a subject bank
export function getRandomSubjectQuiz(subjectKey, count = 5) {
  const bank = CORE_CS_QUESTION_BANKS[subjectKey] || CORE_CS_QUESTION_BANKS.dbms;
  const shuffled = [...bank].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(count, shuffled.length));
}
