import type { Exam } from "@/lib/types";

const makeResource = (
  id: string,
  title: string,
  url: string,
  description: string,
  type: "youtube" | "pdf" | "website",
  tags: string[],
  isOfficial = false
) => ({
  id,
  title,
  url,
  description,
  type,
  tags,
  isOfficial,
  isFree: true
});

export const examCatalog: Exam[] = [
  {
    id: "rrb-je-electronics",
    name: "RRB JE Electronics",
    slug: "rrb-je-electronics",
    category: "Railway Recruitment",
    description:
      "Flagship launch exam with a fuller syllabus map, subject-first topic flow, and curated free resources for electronics preparation.",
    coverage: "full",
    officialLinks: [
      makeResource(
        "rrb-official",
        "Railway Recruitment Board Portal",
        "https://www.rrbcdg.gov.in/",
        "Primary official railway recruitment portal for notices and exam updates.",
        "website",
        ["Website", "Official"],
        true
      ),
      makeResource(
        "rrb-je-syllabus-reference",
        "RRB JE Syllabus Reference",
        "https://railwayexams.com/rrb-je-syllabus/",
        "A publicly accessible topic-wise syllabus reference for CBT-1 and CBT-2, including electronics coverage.",
        "website",
        ["Website", "Notes"]
      )
    ],
    subjects: [
      {
        id: "electronic-devices",
        name: "Electronic Devices & Circuits",
        summary:
          "Cover semiconductor basics, diode applications, transistor amplifiers, feedback, and oscillators in sequence.",
        topics: [
          { id: "semiconductors", title: "Semiconductor fundamentals and PN junction" },
          { id: "diodes", title: "Rectifiers, filters, zener regulation, and clipping circuits" },
          { id: "bjt-fet", title: "BJT and FET characteristics, biasing, and small-signal models" },
          { id: "amplifiers", title: "CE, CB, CC amplifiers, multistage amplifiers, and frequency response" },
          { id: "feedback-oscillators", title: "Feedback, oscillators, and power amplifiers" }
        ],
        resources: [
          makeResource(
            "edc-nptel",
            "NPTEL Analog Electronic Circuit",
            "https://onlinecourses-archive.nptel.ac.in/noc18_ee45/course",
            "Free structured lectures and notes for analog electronics foundations.",
            "website",
            ["Website", "Official", "Notes"],
            true
          ),
          makeResource(
            "edc-youtube",
            "YouTube Search: Analog Electronics by NPTEL",
            "https://www.youtube.com/results?search_query=NPTEL+analog+electronic+circuit",
            "Free lecture discovery link for full NPTEL video sessions on analog circuits.",
            "youtube",
            ["YouTube", "Official", "Notes"],
            true
          ),
          makeResource(
            "edc-allaboutcircuits",
            "All About Circuits Textbook",
            "https://www.allaboutcircuits.com/textbook/",
            "Open educational electronics textbook with circuit explanations and reference material.",
            "website",
            ["Website", "Notes"]
          )
        ]
      },
      {
        id: "network-theory",
        name: "Network Theory",
        summary:
          "Build problem-solving speed on circuit laws, theorems, transient analysis, resonance, and two-port networks.",
        topics: [
          { id: "network-laws", title: "Ohm, Kirchhoff, source transformation, and mesh/nodal analysis" },
          { id: "network-theorems", title: "Thevenin, Norton, superposition, reciprocity, and maximum power transfer" },
          { id: "transients", title: "RL, RC, and RLC transients" },
          { id: "ac-circuits", title: "Resonance, power factor, and AC bridge basics" },
          { id: "two-port", title: "Two-port parameters and filter basics" }
        ],
        resources: [
          makeResource(
            "network-nptel",
            "NPTEL Network Analysis",
            "https://nptel.ac.in/courses/108105159",
            "Free NPTEL course for network analysis and circuit-solving methods.",
            "website",
            ["Website", "Official", "Practice"],
            true
          ),
          makeResource(
            "network-youtube",
            "YouTube Search: Network Theory NPTEL",
            "https://www.youtube.com/results?search_query=NPTEL+network+theory",
            "Free lecture discovery link for network theory revision and examples.",
            "youtube",
            ["YouTube", "Official", "Practice"],
            true
          ),
          makeResource(
            "network-gfg",
            "GeeksforGeeks Network Theorems Notes",
            "https://www.geeksforgeeks.org/electrical-engineering/network-theorems/",
            "Concise free notes for quick revision of core network theorems.",
            "website",
            ["Website", "Notes"]
          )
        ]
      },
      {
        id: "digital-electronics",
        name: "Digital Electronics",
        summary:
          "Study number systems, logic gates, combinational design, sequential circuits, and memory devices.",
        topics: [
          { id: "number-systems", title: "Binary, octal, hexadecimal, and Boolean algebra basics" },
          { id: "logic-gates", title: "Logic gates, De Morgan, SOP/POS, and Karnaugh map simplification" },
          { id: "combinational", title: "Adders, subtractors, encoders, decoders, and multiplexers" },
          { id: "sequential", title: "Flip-flops, counters, shift registers, and sequence design" },
          { id: "logic-families", title: "Memories, logic families, ADC/DAC basics" }
        ],
        resources: [
          makeResource(
            "digital-nptel",
            "NPTEL Digital Circuits",
            "https://nptel.ac.in/courses/108105132",
            "Free digital circuits course aligned with logic design fundamentals.",
            "website",
            ["Website", "Official", "Notes"],
            true
          ),
          makeResource(
            "digital-youtube",
            "YouTube Search: Digital Electronics Playlist",
            "https://www.youtube.com/results?search_query=digital+electronics+playlist+free",
            "Free playlist discovery for digital electronics revision and problem practice.",
            "youtube",
            ["YouTube", "Practice", "Notes"]
          ),
          makeResource(
            "digital-archive",
            "Digital Electronics Open Notes",
            "https://archive.org/details/digital-electronics-notes",
            "Public archive-based notes source for supplementary digital electronics reading.",
            "website",
            ["Website", "Notes"]
          )
        ]
      },
      {
        id: "communication-systems",
        name: "Communication Systems",
        summary:
          "Focus on modulation methods, transmission concepts, antennas, and digital communication basics.",
        topics: [
          { id: "analog-communication", title: "Amplitude, frequency, and phase modulation concepts" },
          { id: "noise", title: "Noise, SNR, and receiver characteristics" },
          { id: "digital-communication", title: "Sampling, PCM, digital modulation, and multiplexing" },
          { id: "transmission", title: "Wave propagation, transmission lines, and antennas" },
          { id: "satellite-optical", title: "Microwave, satellite, and optical communication basics" }
        ],
        resources: [
          makeResource(
            "comm-nptel",
            "NPTEL Analog Communication",
            "https://nptel.ac.in/courses/117104074",
            "Free NPTEL course for analog communication concepts and systems.",
            "website",
            ["Website", "Official", "Notes"],
            true
          ),
          makeResource(
            "comm-youtube",
            "YouTube Search: Communication Systems Free Lectures",
            "https://www.youtube.com/results?search_query=communication+systems+free+lectures",
            "Video discovery link for communication systems basics and numericals.",
            "youtube",
            ["YouTube", "Practice", "Notes"]
          ),
          makeResource(
            "comm-gfg",
            "GeeksforGeeks Communication Notes",
            "https://www.geeksforgeeks.org/electrical-engineering/communication-system/",
            "Free concept notes for quick revision of communication system terms and ideas.",
            "website",
            ["Website", "Notes"]
          )
        ]
      },
      {
        id: "general-aptitude",
        name: "General Aptitude & Reasoning",
        summary:
          "Maintain accuracy on arithmetic, data interpretation, reasoning, and everyday general awareness for CBT-1.",
        topics: [
          { id: "quant", title: "Percentages, ratio, averages, SI/CI, time and work" },
          { id: "reasoning", title: "Series, analogy, coding-decoding, puzzles, and syllogism" },
          { id: "general-awareness", title: "Static GK, current affairs, science, and Indian polity basics" },
          { id: "revision-sets", title: "Previous-year style mixed practice" }
        ],
        resources: [
          makeResource(
            "quant-khan",
            "Khan Academy Arithmetic",
            "https://www.khanacademy.org/math/arithmetic-home",
            "Free arithmetic foundation for strengthening the quant base.",
            "website",
            ["Website", "Practice", "Notes"]
          ),
          makeResource(
            "ncert-textbooks",
            "NCERT Textbook Library",
            "https://ncert.nic.in/textbook.php",
            "Official free textbook access for history, geography, science, and polity basics.",
            "website",
            ["Website", "Official", "Notes"],
            true
          ),
          makeResource(
            "aptitude-youtube",
            "YouTube Search: RRB JE Aptitude Practice",
            "https://www.youtube.com/results?search_query=RRB+JE+aptitude+practice+free",
            "Free video practice discovery for quant and reasoning revision.",
            "youtube",
            ["YouTube", "Practice"]
          )
        ]
      }
    ]
  },
  {
    id: "upsc-cse",
    name: "UPSC Civil Services",
    slug: "upsc-civil-services",
    category: "Central Civil Services",
    description:
      "Starter syllabus-first workspace for prelims-focused preparation with official entry points and free foundational resources.",
    coverage: "starter",
    officialLinks: [
      makeResource(
        "upsc-official",
        "UPSC Examinations Portal",
        "https://upsc.gov.in/examinations",
        "Official UPSC exam announcements and notices.",
        "website",
        ["Website", "Official"],
        true
      )
    ],
    subjects: [
      {
        id: "gs-foundation",
        name: "General Studies Foundation",
        summary: "Build NCERT-based coverage across history, polity, geography, economy, and environment.",
        topics: [
          { id: "history-ncert", title: "Ancient, medieval, and modern history basics" },
          { id: "polity", title: "Constitution, rights, parliament, and governance" },
          { id: "geography", title: "Physical geography, India geography, and mapping basics" },
          { id: "economy", title: "Basic macroeconomics, budgeting, inflation, and banking" }
        ],
        resources: [
          makeResource(
            "upsc-ncert",
            "NCERT Textbook Library",
            "https://ncert.nic.in/textbook.php",
            "Official free source for foundation books used widely in UPSC prep.",
            "website",
            ["Website", "Official", "Notes"],
            true
          ),
          makeResource(
            "upsc-pib",
            "PIB Government Updates",
            "https://pib.gov.in/",
            "Official government news source useful for current affairs coverage.",
            "website",
            ["Website", "Official"],
            true
          ),
          makeResource(
            "upsc-youtube",
            "YouTube Search: UPSC NCERT Strategy",
            "https://www.youtube.com/results?search_query=UPSC+NCERT+strategy+free",
            "Free starter videos on structuring a syllabus-first UPSC workflow.",
            "youtube",
            ["YouTube", "Notes"]
          )
        ]
      },
      {
        id: "csat",
        name: "CSAT",
        summary: "Practice comprehension, numeracy, reasoning, and decision-making regularly.",
        topics: [
          { id: "comprehension", title: "Reading comprehension and inference" },
          { id: "numeracy", title: "Basic numeracy and data interpretation" },
          { id: "logical-reasoning", title: "Logical reasoning and analytical ability" }
        ],
        resources: [
          makeResource(
            "csat-khan",
            "Khan Academy Arithmetic",
            "https://www.khanacademy.org/math/arithmetic-home",
            "Useful free practice for arithmetic and numeracy fundamentals.",
            "website",
            ["Website", "Practice"]
          )
        ]
      }
    ]
  },
  {
    id: "ssc-cgl",
    name: "SSC CGL",
    slug: "ssc-cgl",
    category: "Staff Selection Commission",
    description:
      "Starter workspace for tier-wise syllabus coverage, aptitude practice, and free revision resources.",
    coverage: "starter",
    officialLinks: [
      makeResource(
        "ssc-official",
        "SSC Official Website",
        "https://ssc.gov.in/",
        "Official SSC portal for notices, exam calendars, and notifications.",
        "website",
        ["Website", "Official"],
        true
      )
    ],
    subjects: [
      {
        id: "quantitative-aptitude",
        name: "Quantitative Aptitude",
        summary: "Prioritize arithmetic, algebra, geometry, mensuration, and DI for speed.",
        topics: [
          { id: "ssc-arithmetic", title: "Arithmetic core topics" },
          { id: "ssc-algebra", title: "Algebra and coordinate geometry basics" },
          { id: "ssc-mensuration", title: "Geometry and mensuration" }
        ],
        resources: [
          makeResource(
            "ssc-quant-khan",
            "Khan Academy Math Foundations",
            "https://www.khanacademy.org/math",
            "Free math refreshers that map well to quantitative aptitude basics.",
            "website",
            ["Website", "Practice", "Notes"]
          ),
          makeResource(
            "ssc-quant-youtube",
            "YouTube Search: SSC CGL Quant Free Classes",
            "https://www.youtube.com/results?search_query=SSC+CGL+quant+free+classes",
            "Free video discovery for quant shortcuts and mixed practice.",
            "youtube",
            ["YouTube", "Practice"]
          )
        ]
      },
      {
        id: "reasoning-english-gk",
        name: "Reasoning, English & GK",
        summary: "Study reasoning alongside grammar and general awareness in short revision blocks.",
        topics: [
          { id: "ssc-reasoning", title: "Verbal and non-verbal reasoning" },
          { id: "ssc-english", title: "Grammar, vocabulary, and comprehension" },
          { id: "ssc-gk", title: "Static GK and current affairs" }
        ],
        resources: [
          makeResource(
            "ssc-ncert-gk",
            "NCERT Textbook Library",
            "https://ncert.nic.in/textbook.php",
            "Free official source for school-level history, geography, science, and polity basics.",
            "website",
            ["Website", "Official", "Notes"],
            true
          )
        ]
      }
    ]
  },
  {
    id: "ssc-chsl",
    name: "SSC CHSL",
    slug: "ssc-chsl",
    category: "Staff Selection Commission",
    description:
      "Starter setup focused on the tier-1 mix of quant, reasoning, English, and general awareness.",
    coverage: "starter",
    officialLinks: [
      makeResource(
        "ssc-chsl-official",
        "SSC Official Website",
        "https://ssc.gov.in/",
        "Official portal for SSC CHSL notifications and syllabus references.",
        "website",
        ["Website", "Official"],
        true
      )
    ],
    subjects: [
      {
        id: "chsl-core",
        name: "Tier 1 Core Subjects",
        summary: "Keep the daily plan focused on quant, reasoning, English, and general awareness rotation.",
        topics: [
          { id: "chsl-quant", title: "Arithmetic and speed-building" },
          { id: "chsl-reasoning", title: "Reasoning patterns and puzzle basics" },
          { id: "chsl-english", title: "Grammar, vocabulary, and sentence usage" },
          { id: "chsl-ga", title: "Static GK and current affairs" }
        ],
        resources: [
          makeResource(
            "chsl-youtube",
            "YouTube Search: SSC CHSL Full Preparation",
            "https://www.youtube.com/results?search_query=SSC+CHSL+free+preparation",
            "Free video discovery for complete CHSL strategy and topic practice.",
            "youtube",
            ["YouTube", "Practice"]
          ),
          makeResource(
            "chsl-ncert",
            "NCERT Textbook Library",
            "https://ncert.nic.in/textbook.php",
            "Official free books for GA foundations.",
            "website",
            ["Website", "Official", "Notes"],
            true
          )
        ]
      }
    ]
  },
  {
    id: "rrb-ntpc",
    name: "RRB NTPC",
    slug: "rrb-ntpc",
    category: "Railway Recruitment",
    description:
      "Starter coverage for railway aptitude, reasoning, and general awareness with official discovery links.",
    coverage: "starter",
    officialLinks: [
      makeResource(
        "rrb-ntpc-official",
        "RRB Official Portal",
        "https://www.rrbcdg.gov.in/",
        "Official recruitment portal for RRB notices and updates.",
        "website",
        ["Website", "Official"],
        true
      )
    ],
    subjects: [
      {
        id: "ntpc-core",
        name: "General Awareness, Math & Reasoning",
        summary: "Use a balanced daily plan across aptitude, reasoning, and railway general awareness.",
        topics: [
          { id: "ntpc-qa", title: "Arithmetic and data interpretation" },
          { id: "ntpc-reasoning", title: "Reasoning and mental ability" },
          { id: "ntpc-ga", title: "General awareness and current affairs" }
        ],
        resources: [
          makeResource(
            "ntpc-youtube",
            "YouTube Search: RRB NTPC Preparation",
            "https://www.youtube.com/results?search_query=RRB+NTPC+preparation+free",
            "Free topic-wise and mock-oriented preparation videos.",
            "youtube",
            ["YouTube", "Practice"]
          ),
          makeResource(
            "ntpc-ncert",
            "NCERT Textbook Library",
            "https://ncert.nic.in/textbook.php",
            "Official free textbooks for the GA component.",
            "website",
            ["Website", "Official", "Notes"],
            true
          )
        ]
      }
    ]
  },
  {
    id: "ibps-po",
    name: "IBPS PO",
    slug: "ibps-po",
    category: "Banking",
    description:
      "Starter workspace for banking aptitude, English, reasoning, and basic finance awareness.",
    coverage: "starter",
    officialLinks: [
      makeResource(
        "ibps-official",
        "IBPS Official Website",
        "https://www.ibps.in/",
        "Official banking recruitment portal for notifications and exam notices.",
        "website",
        ["Website", "Official"],
        true
      )
    ],
    subjects: [
      {
        id: "po-core",
        name: "Aptitude, Reasoning & English",
        summary: "Cover prelims speed first, then add finance and banking awareness for mains.",
        topics: [
          { id: "po-quant", title: "Quantitative aptitude and DI" },
          { id: "po-reasoning", title: "Reasoning and puzzles" },
          { id: "po-english", title: "Reading comprehension, grammar, and vocabulary" },
          { id: "po-banking", title: "Banking awareness and current affairs" }
        ],
        resources: [
          makeResource(
            "ibps-youtube",
            "YouTube Search: IBPS PO Free Classes",
            "https://www.youtube.com/results?search_query=IBPS+PO+free+classes",
            "Free video discovery link for prelims and mains preparation.",
            "youtube",
            ["YouTube", "Practice"]
          ),
          makeResource(
            "ibps-rbi-faq",
            "RBI Financial Education",
            "https://financialeducation.rbi.org.in/",
            "Free official material for finance and banking awareness basics.",
            "website",
            ["Website", "Official", "Notes"],
            true
          )
        ]
      }
    ]
  }
];

export const examSearchIndex = examCatalog.map((exam) => ({
  id: exam.id,
  name: exam.name,
  slug: exam.slug,
  coverage: exam.coverage,
  category: exam.category
}));
