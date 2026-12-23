// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Dismiss the contact dropdown after a selection, outside click, or Escape.
const contactTab = document.querySelector('.contact-tab');
if (contactTab) {
    contactTab.querySelectorAll('.contact-link').forEach(link => {
        link.addEventListener('click', () => {
            contactTab.open = false;
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    document.addEventListener('click', (event) => {
        if (!contactTab.contains(event.target)) contactTab.open = false;
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && contactTab.open) {
            contactTab.open = false;
            contactTab.querySelector('summary').focus();
        }
    });
}

// Projects data - Add your projects here
const projects = [
    {
        title: "Multi-Modal Edge Computing Platform (Senior Design)",
        description: "Architected and deployed a real-time edge AI inspection system for pharmaceutical vial analysis as Team Lead, reducing latency, minimizing cloud dependency, and lowering the carbon footprint associated with centralized inference. Integrated Hailo AI hardware accelerator to offload YOLOv8 inference, improving throughput and power efficiency on the edge device. Implemented a custom client-server communication layer in C using POSIX TCP sockets with length-prefixed JSON framing. Contributed to a trigger-based OpenCV image capture pipeline and implemented parallel MLX90614 thermal sensor logging to enable synchronized multimodal defect analysis.",
        tags: ["C", "TCP/IP", "I2C", "Edge AI", "YOLOv8", "Hailo", "OpenCV", "Embedded Systems"],
        backgroundImage: "images/113project.png",
        youtubeCardVideo: true,
        links: {
            demo: { name: "View Argus's Website", url: "https://noahmathew.github.io/SeniorWeb_EdgeCompute/" },
            pdfs: [
                { name: "Project Poster", url: "docs/MEC_Poster_EECS159B.pdf" }
            ],
            youtube: {
                videoId: "OcZIMFXcgA0",
                startTime: 13,
                name: "Watch Demo"
            }
        }
    },
    {
        title: "Wireless Pulse Monitoring System",
        description: "Led the project and end-to-end integration of a wireless pulse monitoring system using two Raspberry Pi 5 boards connected over Bluetooth RFCOMM. Owned the receiver-side design and C++ implementation, organizing the software into Server, Processor, and GUI modules. Built the Bluetooth socket server and processing pipeline to parse timestamped ADC samples and calculate beats per minute, instantaneous pulse rate, heart rate standard deviation, and RMSSD. Chose std::deque to maintain calibration samples and pulse intervals with constant-time insertion and removal. Integrated the processing pipeline with a GTK GUI to display live metrics and the raw pulse waveform, and helped validate the complete sensor-to-display system with the team's MCP3008/SPI sender.",
        tags: ["C++", "Raspberry Pi 5", "Bluetooth RFCOMM", "Socket Programming", "Signal Processing", "GTK", "Embedded Systems"],
        youtubeCardVideo: true,
        links: {
            github: "https://github.com/noahmathew/Wireless-Pulse-Monitoring-System",
            pdfs: [
                { name: "ECPS 205 Project Report", url: "ECPS 205 _ Final Project Report.pdf" }
            ],
            youtube: {
                videoId: "RnvQrsGd2VM",
                startTime: 0,
                name: "Watch Demo"
            }
        }
    },
    {
        title: "Real-Time Subtitle Smart Glasses System",
        description: "Built a real-time subtitle pipeline capturing smartphone speech, translating text through a C++ server backend, and streaming translated subtitles to an ESP32-based wearable display system. Implemented UDP networking between the C++ server and ESP32 to deliver translated subtitle packets and render them on an SSD1306 OLED near-eye display integrated with an optical beam splitter.",
        tags: ["C++", "ESP32", "UDP", "Speech-to-Text", "OLED", "Embedded Systems", "IoT"],
        backgroundImage: "images/smartglasses_flowchart.png?v=2",
        links: {
            github: "https://github.com/noahmathew/SmartGlasses_LiveTranslation",
            pdfs: [
                { name: "Presentation", url: "docs/Smart Glasses Presentation.pdf" }
            ]
        }
    },
    {
        title: "4-Bit Up/Down Counter in Cadence Virtuoso",
        description: "Designed, implemented, and verified a hierarchical 4-bit synchronous up/down counter using custom CMOS logic in Cadence Virtuoso. The design was built from the transistor level upward, beginning with inverter, NAND, OR, and JK flip-flop building blocks, which were then hierarchically integrated to form the complete counter. A single global clock drives all flip-flops, while combinational gating logic controls synchronous up/down counting behavior. Full-custom physical layouts were created for each sub-block with proper transistor sizing, well placement, power routing, and interconnect strategy. The complete design passed Design Rule Check (DRC) and Layout Versus Schematic (LVS) verification, confirming correct device connectivity, pin definitions, and net consistency across hierarchical levels. Parasitic extraction was performed to evaluate post-layout effects. Functional correctness was validated through transient simulations, demonstrating correct binary counting from 0000 → 1111 during up-count mode and 1111 → 0000 during down-count mode, synchronized to the clock signal.",
        tags: ["Cadence Virtuoso", "CMOS", "VLSI", "Digital Design", "DRC", "LVS", "JK Flip-Flop", "Synchronous Design"],
        backgroundImage: "images/updownproject.png",
        links: {
            pdfs: [
                { name: "See Report", url: "docs/EECS 119 _ Report #4.pdf" }
            ]
        }
    },
    {
        title: "4-Bit Full Adder/Subtractor in Cadence Virtuoso",
        description: "Designed and implemented a hierarchical 4-bit CMOS ripple-carry full adder in Cadence Virtuoso. Developed transistor-level schematics and layouts for inverters, NAND, and XOR gates, then instantiated them to form a multi-bit adder. Achieved full DRC/LVS clean verification. Simulations validated correct sum and carry propagation, highlighting ripple-carry delay and parasitic effects.",
        tags: ["Cadence Virtuoso", "CMOS", "VLSI", "Digital Design", "DRC", "LVS", "Circuit Design"],
        backgroundImage: "images/4faproject.png",
        links: {
            pdfs: [
                { name: "See Report", url: "docs/_EECS 119 _ Report #3.pdf" }
            ]
        }
    },
    {
        title: "Autonomous Sign Detection Drone",
        description: `<ul class="project-description-list">
<li>Used ArduPilot's Mission Planner to setup geofencing, and setup waypoints to coordinate autonomous flights.</li>
<li>Post-processed videos from the FPV Monitor to detect text from public signages using OpenCV and OCR, scripted in Python.</li>
<li>Configured using an STM32 as the flight controller and ESP32 for antenna WIFI support.</li>
</ul>`,
        tags: ["ArduPilot", "OpenCV", "OCR", "Python", "STM32", "ESP32", "Drones", "Embedded Systems"],
        youtubeCardVideo: true,
        links: {
            github: "https://github.com/noahmathew/Drone_Sign_Detection",
            youtube: {
                videoId: "6jjfGAVwbCo",
                startTime: 0,
                name: "Watch Demo"
            }
        }
    },
    {
        title: "UST Hackathon - Smart Healthcare Optimizer",
        description: "Developed a Smart Healthcare Optimizer Website that uses both Quantum Computing and AI to help patients schedule their appointments efficiently. Implemented Random Forest Models along with TensorFlow frameworks to forecast the traffic for appointment scheduling for patients and a quantum-scheduler by using Grover's algorithm to minimize on-going delays that come from change of staff, patients that are in critical conditions, medical inventory, and more to ensure every patient is directed to the right doctor, room, and treatment at an efficient rate all while ensuring that the data is within HIPPA compliance. Showcased the scalability of our prototype and the potential problem-solving that can positively impact the healthcare industry.",
        tags: ["Quantum Computing", "AI", "Machine Learning", "TensorFlow", "Random Forest", "Grover's Algorithm", "Healthcare", "Web Development"],
        backgroundImage: "d3image.png",
        youtubeCardVideo: true,
        links: {
            pdfs: [
                { name: "Hackathon Presentation", url: "docs/2025 D3CODE - Hackathon Presentation Template.pptx.pdf" }
            ],
            youtube: {
                videoId: "ZiYhyOfSrfo",
                startTime: 0,
                name: "Watch Demo"
            }
        }
    },
    {
        title: "Building Management System HVAC",
        description: "Constructed a makeshift Building Management System that included HVAC functionalities - desired temperature, determining when to turn heater/ac on/off, using API call from OpenWeatherApp to retrieve humidity data and then to calculate the feels like temperature. Implemented Ambient Lighting for when someone enters the room, and a security system for when the door is open/closed and for potential fires. All constructed onto a Raspberry Pi 5, with the freenove kit and implemented using python programming.",
        tags: ["Python", "Raspberry Pi", "IoT", "HVAC", "API Integration", "Embedded Systems", "Sensors"],
        backgroundImage: "images/113project.png",
        links: {
            pdfs: [
                { name: "See BMS Report", url: "docs/Noah EECS 113 _ Final Project Report.pdf" }
            ]
        }
    },
    {
        title: "Controlling TurtleBot via Imitation Learning in ROS",
        description: "Built an imitation learning pipeline in ROS to control a TurtleBot using a neural network trained from expert demonstrations. Collected navigation data via RViz and rosbag, converted to CSV, trained an NN controller in Python/Keras, and deployed it in Gazebo. Evaluated performance against MPC using trajectory plots and loss curves.",
        tags: ["ROS", "Python", "Keras", "Neural Networks", "Imitation Learning", "Robotics", "Gazebo", "RViz"],
        backgroundImage: "images/rosproject.png",
        links: {
            pdfs: [
                { name: "See Report", url: "docs/EECS 195 _ Lab 8 Report.pdf" }
            ]
        }
    },
    {
        title: "ALU Design on Basys 3 FPGA",
        description: "Implemented a 32-bit arithmetic logic unit on the Basys 3 FPGA and validated its outputs across 15 hardware test cases, checking result values and zero, carry-out, and overflow flags. Used the board's switches and LEDs to test the ALU in hardware. Analyzed timing constraints, FPGA resource utilization, power consumption, and synthesized schematics for counter and MIPS pipelined processor designs as part of the lab.",
        tags: ["FPGA", "Basys 3", "Digital Logic", "ALU", "Hardware Validation", "Synthesis"],
        backgroundImage: "images/alu-basys3.jpg",
        links: {
            pdfs: [
                { name: "See Lab Report", url: "docs/ALU Design on Basys 3 FPGA - Lab Report.pdf" }
            ]
        }
    },
    {
        title: "Software Engineering Team Project in C",
        description: "Chess Game: Was responsible in creating Computer decision-making logic. Implemented using the minimax algorithm and alpha-beta pruning. Online Poker Game: Was responsible in establishing client-server communication. Applied socket programming skills and the fundamentals of TCP protocols.",
        tags: ["C", "Algorithms", "Minimax", "Alpha-Beta Pruning", "Socket Programming", "TCP", "Client-Server"],
        backgroundImage: "images/softwarecprojects.png",
        links: {
            pdfs: [
                { name: "Chess User Manual", url: "docs/Chess_UserManual v0.0.pdf" },
                { name: "Poker User Manual", url: "docs/Poker_UserManual.pdf" },
                { name: "Poker Software Spec", url: "docs/Poker_SoftwareSpec (1).pdf" }
            ]
        }
    },
    {
        title: "RISC-V Single Cycle Processor",
        description: "Created a RISC-V Single Cycle Processor programmed in Verilog. Created submodules involving the ALU (Arithmetic Logic Unit), Register File, Multiplexer, Flip Flop, Instruction Memory, Data Memory, and more. Used Vivado software environment. (Feb 2024 - Mar 2024)",
        tags: ["Verilog", "Xilinx Vivado", "Computer Architecture", "RISC-V", "FPGA"],
        backgroundImage: "images/riscvproject.png",
        links: {
            pdfs: [
                { name: "Control Signals", url: "docs/ RegWrite, ALUSrc_ALUCC_MemRead_MemWrite.pdf" },
                { name: "Controller & ALU Controller", url: "docs/Controller_ALUController.pdf" },
                { name: "Data Memory", url: "docs/DataMemory.pdf" }
            ]
        }
    },
    {
        title: "Games Developed in Unity",
        description: "Created 2D and 3D games both platformer and shooter games. Used the Unity engine and C# scripting using Unity documentation and .NET libraries. (Sep 2021 - Jan 2022)",
        tags: ["Unity", "C#", "Game Development", "2D", "3D", ".NET"],
        backgroundImage: "images/unityprojects.png",
        links: {
            demo: { name: "Unity Projects Tab", url: "https://noahmathew14.itch.io/" }
        }
    }
];

// Helper function to create a URL-safe project id from title
function projectSlug(title) {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

// Helper function to encode URL paths properly
function encodeUrlPath(url) {
    // Split by '/' and encode each part separately
    return url.split('/').map(part => {
        // Encode the filename part but keep '/' separators
        // Use encodeURIComponent for proper encoding of spaces and special chars
        return encodeURIComponent(part).replace(/%2F/g, '/');
    }).join('/');
}

// Function to create project card
function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.id = `project-${projectSlug(project.title)}`;
    
    // Use video for display if available, otherwise background image
    const hasVideo = project.video;
    const hasYoutubeCard = project.youtubeCardVideo && project.links?.youtube?.videoId;
    if (hasVideo) {
        card.setAttribute('data-has-video', 'true');
        card.setAttribute('data-video-url', encodeUrlPath(project.video));
        card.setAttribute('data-video-poster', project.videoPoster ? encodeUrlPath(project.videoPoster) : '');
    } else if (hasYoutubeCard) {
        card.setAttribute('data-has-youtube-card', 'true');
    } else if (project.backgroundImage) {
        const style = document.createElement('style');
        style.textContent = `
            .project-card[data-bg="${project.backgroundImage}"]::before {
                background-image: url('${project.backgroundImage}');
            }
        `;
        document.head.appendChild(style);
        card.setAttribute('data-bg', project.backgroundImage);
    }

    let tagsHTML = '';
    if (project.tags && project.tags.length > 0) {
        tagsHTML = `
            <div class="project-tags">
                ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
            </div>
        `;
    }

    let linksHTML = '';
    if (project.links) {
        const linkElements = [];
        
        if (project.links.github) {
            linkElements.push(`
                <a href="${project.links.github}" target="_blank" class="project-link">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    GitHub
                </a>
            `);
        }
        
        if (project.video) {
            linkElements.push(`
                <a href="#" class="project-link secondary video-modal-trigger" data-video-url="${encodeUrlPath(project.video)}" data-video-poster="${project.videoPoster ? encodeUrlPath(project.videoPoster) : ''}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                    </svg>
                    Watch Demo
                </a>
            `);
        }
        if (project.links.youtube && !project.youtubeCardVideo) {
            const yt = project.links.youtube;
            const videoId = yt.videoId || (yt.url && yt.url.match(/(?:v=|\/)([\w-]{11})(?:[\?&]|$)/)?.[1]);
            const startTime = yt.startTime || 0;
            const ytName = yt.name || 'Watch Demo';
            if (videoId) {
                linkElements.push(`
                    <a href="#" class="project-link secondary youtube-modal-trigger" data-youtube-id="${videoId}" data-youtube-start="${startTime}">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polygon points="5 3 19 12 5 21 5 3"></polygon>
                        </svg>
                        ${ytName}
                    </a>
                `);
            }
        }
        if (project.links.demo) {
            // Support both string URL and object with custom name
            const demoUrl = typeof project.links.demo === 'string' ? project.links.demo : project.links.demo.url;
            const demoName = typeof project.links.demo === 'string' ? 'Demo' : (project.links.demo.name || 'Demo');
            linkElements.push(`
                <a href="${demoUrl}" target="_blank" class="project-link secondary">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                        <polyline points="15 3 21 3 21 9"></polyline>
                        <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                    ${demoName}
                </a>
            `);
        }
        
        // Handle single PDF (backward compatibility)
        if (project.links.pdf && typeof project.links.pdf === 'string') {
            linkElements.push(`
                <a href="${encodeUrlPath(project.links.pdf)}" target="_blank" class="project-link secondary">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                        <polyline points="14 2 14 8 20 8"></polyline>
                        <line x1="16" y1="13" x2="8" y2="13"></line>
                        <line x1="16" y1="17" x2="8" y2="17"></line>
                        <polyline points="10 9 9 9 8 9"></polyline>
                    </svg>
                    PDF
                </a>
            `);
        }
        
        // Handle multiple PDFs
        if (project.links.pdfs && Array.isArray(project.links.pdfs)) {
            project.links.pdfs.forEach((pdf, index) => {
                const pdfName = pdf.name || `Document ${index + 1}`;
                const rawUrl = pdf.url;
                const fileUrl = encodeUrlPath(rawUrl);
                // Check original URL - .pdf takes priority (e.g. "file.pptx.pdf" is a PDF)
                const isPdf = rawUrl.toLowerCase().endsWith('.pdf');
                const isPptx = !isPdf && rawUrl.toLowerCase().endsWith('.pptx');
                let finalUrl = fileUrl;
                
                if (isPdf) {
                    finalUrl = '#';
                } else if (isPptx) {
                    const absoluteUrl = new URL(fileUrl, window.location.origin).href;
                    finalUrl = `https://view.officeapps.live.com/op/view.aspx?src=${encodeURIComponent(absoluteUrl)}`;
                }
                
                const pdfDataAttr = isPdf ? ` data-pdf-url="${fileUrl}"` : '';
                const linkClass = isPdf ? 'project-link secondary pdf-viewer-link' : 'project-link secondary';
                const targetAttr = isPdf ? '' : ' target="_blank" rel="noopener noreferrer"';
                
                linkElements.push(`
                    <a href="${finalUrl}" class="${linkClass}"${pdfDataAttr}${targetAttr}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                            <polyline points="14 2 14 8 20 8"></polyline>
                            <line x1="16" y1="13" x2="8" y2="13"></line>
                            <line x1="16" y1="17" x2="8" y2="17"></line>
                            <polyline points="10 9 9 9 8 9"></polyline>
                        </svg>
                        ${pdfName}
                    </a>
                `);
            });
        }

        if (linkElements.length > 0) {
            linksHTML = `<div class="project-links">${linkElements.join('')}</div>`;
        }
    }

    const videoHTML = hasVideo ? `
        <div class="project-card-video">
            <video poster="${project.videoPoster ? encodeUrlPath(project.videoPoster) : ''}" preload="none" muted loop playsinline>
                <source src="${encodeUrlPath(project.video)}" type="video/mp4">
            </video>
            <div class="project-card-video-overlay">
                <button type="button" class="project-card-video-play video-modal-trigger" data-video-url="${encodeUrlPath(project.video)}" data-video-poster="${project.videoPoster ? encodeUrlPath(project.videoPoster) : ''}" aria-label="Watch demo video">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                    </svg>
                </button>
            </div>
        </div>
    ` : '';

    const yt = hasYoutubeCard ? project.links.youtube : null;
    const youtubeCardHTML = hasYoutubeCard && yt ? `
        <div class="project-card-youtube">
            <iframe src="https://www.youtube.com/embed/${yt.videoId}?autoplay=1&cc_load_policy=1&loop=1&playlist=${yt.videoId}&mute=1&start=${yt.startTime || 0}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
        </div>
    ` : '';

    const descriptionHTML = project.description.includes('<ul')
        ? `<div class="project-description">${project.description}</div>`
        : `<p class="project-description">${project.description}</p>`;

    card.innerHTML = `
        <div class="project-card-content">
            ${tagsHTML}
            <h3 class="project-title">${project.title}</h3>
            ${descriptionHTML}
            ${linksHTML}
        </div>
        ${videoHTML}
        ${youtubeCardHTML}
    `;

    return card;
}

// Function to render projects
function renderProjects() {
    const projectsGrid = document.getElementById('projectsGrid');
    
    if (projects.length === 0) {
        projectsGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--text-secondary);">
                <p style="font-size: 1.125rem; margin-bottom: 1rem;">No projects added yet.</p>
                <p style="font-size: 0.875rem;">Add your projects to the <code>projects</code> array in <code>script.js</code></p>
            </div>
        `;
        return;
    }

    projectsGrid.innerHTML = '';
    const sortedProjects = [...projects].sort((a, b) => {
        const featuredOrder = [
            'Multi-Modal Edge Computing Platform (Senior Design)',
            'Wireless Pulse Monitoring System',
            'Autonomous Sign Detection Drone'
        ];
        const aIndex = featuredOrder.indexOf(a.title);
        const bIndex = featuredOrder.indexOf(b.title);
        if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex;
        if (aIndex !== -1) return -1;
        if (bIndex !== -1) return 1;
        return 0;
    });
    sortedProjects.forEach(project => {
        const card = createProjectCard(project);
        projectsGrid.appendChild(card);
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]:not(.hero-grid-item)').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        navbar.style.boxShadow = 'none';
    } else {
        navbar.style.boxShadow = 'var(--shadow)';
    }
    
    lastScroll = currentScroll;
});

// Email Modal functionality
const emailLink = document.getElementById('emailLink');
const emailModal = document.getElementById('emailModal');
const emailModalClose = document.querySelector('.email-modal-close');
const copyButtons = document.querySelectorAll('.copy-btn');

// Open email modal
if (emailLink) {
    emailLink.addEventListener('click', (e) => {
        e.preventDefault();
        emailModal.classList.add('active');
    });
}

// Close email modal
if (emailModalClose) {
    emailModalClose.addEventListener('click', () => {
        emailModal.classList.remove('active');
    });
}

// Close modal when clicking outside
emailModal.addEventListener('click', (e) => {
    if (e.target === emailModal) {
        emailModal.classList.remove('active');
    }
});

// Close modals with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (emailModal && emailModal.classList.contains('active')) {
            emailModal.classList.remove('active');
        }
        const interestModal = document.getElementById('interestModal');
        if (interestModal && interestModal.classList.contains('active')) {
            interestModal.classList.remove('active');
        }
        const pdfModal = document.getElementById('pdfModal');
        if (pdfModal && pdfModal.classList.contains('active')) {
            pdfModal.classList.remove('active');
            const pdfModalFrame = document.getElementById('pdfModalFrame');
            if (pdfModalFrame) pdfModalFrame.src = '';
        }
        const videoModal = document.getElementById('videoModal');
        if (videoModal && videoModal.classList.contains('active')) {
            videoModal.classList.remove('active');
            const videoPlayer = document.getElementById('videoModalPlayer');
            if (videoPlayer) {
                videoPlayer.pause();
                videoPlayer.currentTime = 0;
            }
            const videoSource = document.getElementById('videoModalSource');
            if (videoSource) videoSource.src = '';
        }
        const youtubeModal = document.getElementById('youtubeModal');
        if (youtubeModal && youtubeModal.classList.contains('active')) {
            youtubeModal.classList.remove('active');
            const youtubeFrame = document.getElementById('youtubeModalFrame');
            if (youtubeFrame) youtubeFrame.src = '';
        }
    }
});

// Copy to clipboard functionality
copyButtons.forEach(button => {
    button.addEventListener('click', async () => {
        const email = button.getAttribute('data-email');
        const originalText = button.innerHTML;
        
        try {
            await navigator.clipboard.writeText(email);
            
            // Visual feedback
            button.classList.add('copied');
            button.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                Copied!
            `;
            
            // Reset after 2 seconds
            setTimeout(() => {
                button.classList.remove('copied');
                button.innerHTML = originalText;
            }, 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = email;
            textArea.style.position = 'fixed';
            textArea.style.opacity = '0';
            document.body.appendChild(textArea);
            textArea.select();
            try {
                document.execCommand('copy');
                button.classList.add('copied');
                button.innerHTML = `
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    Copied!
                `;
                setTimeout(() => {
                    button.classList.remove('copied');
                    button.innerHTML = originalText;
                }, 2000);
            } catch (fallbackErr) {
                console.error('Fallback copy failed:', fallbackErr);
                alert('Failed to copy email. Please copy manually: ' + email);
            }
            document.body.removeChild(textArea);
        }
    });
});

// Typewriter animation function
function typeWriter(element, text, speed = 80) {
    let i = 0;
    element.textContent = '';
    element.classList.add('typing');
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else {
            // Remove typing class and add complete class when done
            element.classList.remove('typing');
            element.classList.add('complete');
        }
    }
    
    type();
}

// Interest Modal functionality
const interestData = {
    iot: {
        title: "IoT Technologies/Embedded Software",
        description: "My interests center on IoT technologies and embedded software with a focus on building low power real time systems that integrate sensing computation and intelligent decision making at the edge. Through academic coursework and industry experience I have worked close to the hardware developing firmware interfacing sensors and peripherals and optimizing performance under resource constraints. I am particularly interested in embedded Linux microcontroller based systems and distributed computing architectures optimized for deploying AI applications."
    },
    firmware: {
        title: "Firmware Engineering",
        description: "My interests center on firmware engineering with a focus on designing reliable low power real time software that operates close to the hardware. Through academic coursework and industry experience I have developed embedded firmware for microcontrollers and embedded Linux systems including device configuration peripheral control and sensor interfacing. I am particularly interested in writing efficient maintainable firmware that manages memory timing and hardware resources while supporting scalable and intelligent system level behavior."
    },
    pcb: {
        title: "PCB & IC Design",
        description: "My interests center on PCB and integrated circuit design, with a focus on building reliable hardware for embedded systems. Through academic coursework and hands-on projects, I have designed CMOS circuits using Cadence and explored transistor behavior using LTSpice. I am particularly interested in circuit design, board layout, and the tradeoffs between power, performance, manufacturability, and hardware integration."
    },
    architecture: {
        title: "Computer Architecture; Semiconductors",
        description: "My interests center on computer architecture and semiconductor systems with a focus on understanding how hardware organization impacts performance efficiency and reliability. Through academic coursework and hands-on projects I have designed CMOS circuits using Cadence observed transistor behavior using LTSpice and developed a RISC V processor at the architectural level using Verilog and Vivado. I am particularly interested in system on chip architectures where architectural decisions circuit level tradeoffs and semiconductor constraints converge to enable scalable high performance computing platforms."
    },
    ai: {
        title: "AI/ML",
        description: "My interests center on artificial intelligence and machine learning with a focus on building practical models that integrate data driven learning with real world systems. Through academic coursework and industry experience I have trained and evaluated machine learning models for classification regression and prediction tasks including work on a tumor classification project that combined language based models with medical imaging analysis as well as academic projects applying imitation learning in ROS for robotic control. I am particularly interested in applying AI models in resource constrained and edge computing environments where efficiency interpretability and system integration are critical to deploying reliable intelligent systems."
    }
};

// Hero grid item click handlers - scroll to specific project
document.addEventListener('DOMContentLoaded', () => {
    renderProjects();
    
    // Typewriter effect for hero title
    const heroTitle = document.getElementById('heroTitle');
    if (heroTitle) {
        const titleText = "Noah Mathew's Portfolio";
        typeWriter(heroTitle, titleText, 180); // Slower (120ms * 1.5 = 180ms)
    }
    
    // Add click handlers for hero grid items
    const heroGridItems = document.querySelectorAll('.hero-grid-item[data-project]');
    heroGridItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const projectTitle = item.getAttribute('data-project');
            const href = item.getAttribute('href');
            const projectId = href && href.startsWith('#project-')
                ? href.slice(1)
                : `project-${projectSlug(projectTitle)}`;
            const projectCard = document.getElementById(projectId);

            if (projectCard) {
                projectCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
                projectCard.style.transition = 'all 0.3s ease';
                projectCard.style.transform = 'scale(1.05)';
                projectCard.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.3)';
                setTimeout(() => {
                    projectCard.style.transform = 'scale(1)';
                    projectCard.style.boxShadow = '';
                }, 1000);
                return;
            }

            // Scroll to projects section
            const projectsSection = document.getElementById('projects');
            if (projectsSection) {
                projectsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                
                // After scrolling, highlight the specific project
                setTimeout(() => {
                    const projectCards = document.querySelectorAll('.project-card');
                    projectCards.forEach(card => {
                        const titleElement = card.querySelector('.project-title');
                        if (titleElement && titleElement.textContent.trim() === projectTitle) {
                            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            card.style.transition = 'all 0.3s ease';
                            card.style.transform = 'scale(1.05)';
                            card.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.3)';
                            setTimeout(() => {
                                card.style.transform = 'scale(1)';
                                card.style.boxShadow = '';
                            }, 1000);
                        }
                    });
                }, 500);
            }
        });
    });
    
    // Interest Modal functionality
    const interestModal = document.getElementById('interestModal');
    const interestModalClose = document.querySelector('.interest-modal-close');
    const interestModalTitle = document.getElementById('interestModalTitle');
    const interestModalText = document.getElementById('interestModalText');
    
    // Add click handlers for interest items
    const interestItems = document.querySelectorAll('.interests-list li[data-interest]');
    interestItems.forEach(item => {
        item.addEventListener('click', () => {
            const interestKey = item.getAttribute('data-interest');
            const interest = interestData[interestKey];
            
            if (interest) {
                interestModalTitle.textContent = interest.title;
                interestModalText.textContent = interest.description;
                interestModal.classList.add('active');
            }
        });
    });
    
    // Close interest modal
    if (interestModalClose) {
        interestModalClose.addEventListener('click', () => {
            interestModal.classList.remove('active');
        });
    }
    
    // Close modal when clicking outside
    if (interestModal) {
        interestModal.addEventListener('click', (e) => {
            if (e.target === interestModal) {
                interestModal.classList.remove('active');
            }
        });
    }
    
    // Close modal with Escape key (already handled globally, but ensure it works)
    
    // PDF Viewer Modal - use event delegation for dynamically created links
    const pdfModal = document.getElementById('pdfModal');
    const pdfModalFrame = document.getElementById('pdfModalFrame');
    const pdfModalClose = document.querySelector('.pdf-modal-close');
    
    document.addEventListener('click', (e) => {
        const pdfLink = e.target.closest('.pdf-viewer-link');
        if (pdfLink) {
            e.preventDefault();
            const pdfUrl = pdfLink.getAttribute('data-pdf-url');
            if (pdfUrl && pdfModal && pdfModalFrame) {
                pdfModalFrame.src = pdfUrl;
                pdfModal.classList.add('active');
            }
            return;
        }
        const videoTrigger = e.target.closest('.video-modal-trigger');
        if (videoTrigger) {
            e.preventDefault();
            const videoUrl = videoTrigger.getAttribute('data-video-url');
            const videoModal = document.getElementById('videoModal');
            const videoPlayer = document.getElementById('videoModalPlayer');
            const videoSource = document.getElementById('videoModalSource');
            if (videoUrl && videoModal && videoPlayer && videoSource) {
                videoSource.src = videoUrl;
                videoPlayer.load();
                videoModal.classList.add('active');
                videoPlayer.play();
            }
            return;
        }
        const youtubeTrigger = e.target.closest('.youtube-modal-trigger');
        if (youtubeTrigger) {
            e.preventDefault();
            const videoId = youtubeTrigger.getAttribute('data-youtube-id');
            const startTime = youtubeTrigger.getAttribute('data-youtube-start') || 0;
            const youtubeModal = document.getElementById('youtubeModal');
            const youtubeFrame = document.getElementById('youtubeModalFrame');
            if (videoId && youtubeModal && youtubeFrame) {
                youtubeFrame.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&cc_load_policy=1&start=${startTime}&mute=1`;
                youtubeModal.classList.add('active');
            }
        }
    });
    
    if (pdfModalClose) {
        pdfModalClose.addEventListener('click', () => {
            pdfModal.classList.remove('active');
            if (pdfModalFrame) pdfModalFrame.src = '';
        });
    }
    
    if (pdfModal) {
        pdfModal.addEventListener('click', (e) => {
            if (e.target === pdfModal) {
                pdfModal.classList.remove('active');
                if (pdfModalFrame) pdfModalFrame.src = '';
            }
        });
    }
    
    // Video modal close
    const videoModal = document.getElementById('videoModal');
    const videoModalClose = document.querySelector('.video-modal-close');
    const videoModalPlayer = document.getElementById('videoModalPlayer');
    
    function closeVideoModal() {
        if (videoModal) videoModal.classList.remove('active');
        if (videoModalPlayer) {
            videoModalPlayer.pause();
            videoModalPlayer.currentTime = 0;
            const src = document.getElementById('videoModalSource');
            if (src) src.src = '';
        }
    }
    
    if (videoModalClose) {
        videoModalClose.addEventListener('click', closeVideoModal);
    }
    if (videoModal) {
        videoModal.addEventListener('click', (e) => {
            if (e.target === videoModal) closeVideoModal();
        });
    }
    
    // YouTube modal close
    const youtubeModal = document.getElementById('youtubeModal');
    const youtubeModalClose = document.querySelector('.youtube-modal-close');
    const youtubeModalFrame = document.getElementById('youtubeModalFrame');
    
    function closeYoutubeModal() {
        if (youtubeModal) youtubeModal.classList.remove('active');
        if (youtubeModalFrame) youtubeModalFrame.src = '';
    }
    
    if (youtubeModalClose) {
        youtubeModalClose.addEventListener('click', closeYoutubeModal);
    }
    if (youtubeModal) {
        youtubeModal.addEventListener('click', (e) => {
            if (e.target === youtubeModal) closeYoutubeModal();
        });
    }
});

// Add click handlers for interest items
document.addEventListener('DOMContentLoaded', () => {
    const interestItems = document.querySelectorAll('.interests-list li[data-interest]');
    interestItems.forEach(item => {
        item.addEventListener('click', () => {
            const interestKey = item.getAttribute('data-interest');
            const interest = interestData[interestKey];
            
            if (interest) {
                interestModalTitle.textContent = interest.title;
                interestModalText.textContent = interest.description;
                interestModal.classList.add('active');
            }
        });
    });
});

// Close interest modal
if (interestModalClose) {
    interestModalClose.addEventListener('click', () => {
        interestModal.classList.remove('active');
    });
}

// Close modal when clicking outside
if (interestModal) {
    interestModal.addEventListener('click', (e) => {
        if (e.target === interestModal) {
            interestModal.classList.remove('active');
        }
    });
}

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && interestModal.classList.contains('active')) {
        interestModal.classList.remove('active');
    }
});

// Export function to add projects dynamically (useful for future enhancements)
window.addProject = function(project) {
    projects.push(project);
    renderProjects();
};
