export type Category =
  | "Hardware"
  | "VLSI"
  | "AI / ML"
  | "Software"
  | "Signal Processing";

export type DiagramKey =
  | "riscv"
  | "aes"
  | "tomato"
  | "weather"
  | "causal"
  | "seva"
  | "voice"
  | "fsm"
  | "modulation";

export type CaseSection = {
  /** Section heading, rendered as a mono label */
  label: string;
  /** Paragraphs */
  body?: string[];
  /** Bulleted technical points */
  points?: string[];
};

export type Project = {
  slug: string;
  /** Two-line display title for the card / hero */
  title: string;
  titleLines: [string, string?];
  subtitle?: string;
  /** One sentence — the "why it is interesting" */
  blurb: string;
  categories: Category[];
  year: string;
  /** Larger tile in the editorial gallery */
  featured?: boolean;
  tech: string[];
  github: string;
  /** Public deployment, when there is one */
  live?: string;
  diagram: DiagramKey;
  /** Short pipeline shown on the card visual */
  flow: string[];
  /** Skill ids this project is highlighted by */
  skills: string[];
  sections: CaseSection[];
};

export const projects: Project[] = [
  {
    slug: "riscv-5stage-processor",
    title: "RISC-V 5-Stage Pipelined Processor",
    titleLines: ["RISC-V", "5-Stage Pipelined Processor"],
    blurb:
      "A classic five-stage RISC-V datapath written from the register file up — where software finally becomes logic.",
    categories: ["Hardware", "VLSI"],
    year: "2026",
    featured: true,
    tech: ["Verilog HDL", "RISC-V", "RTL", "Computer Architecture"],
    github: "https://github.com/hackmayu/riscv-5stage-processor",
    diagram: "riscv",
    flow: ["IF", "ID", "EX", "MEM", "WB"],
    skills: ["verilog", "rtl", "riscv", "architecture", "digital-logic"],
    sections: [
      {
        label: "Overview",
        body: [
          "A 5-stage pipelined RISC-V processor implemented in Verilog HDL, covering the full classical datapath: Instruction Fetch, Instruction Decode, Execute, Memory Access and Write Back.",
          "The design is built from discrete RTL modules rather than a single behavioural block, so each architectural idea maps to a file you can read, simulate and waveform-trace on its own.",
        ],
      },
      {
        label: "Problem / Motivation",
        body: [
          "Computer architecture is usually taught as diagrams. Diagrams hide the hard parts — what actually happens to an instruction when the stage in front of it has not finished writing back yet.",
          "Building the pipeline in RTL forces every one of those questions into the open: register timing, control signal propagation, and what a hazard really costs.",
        ],
      },
      {
        label: "Architecture",
        points: [
          "Instruction Fetch — program counter and instruction ROM supply the next instruction each cycle",
          "Instruction Decode — register file read, immediate generation via the sign/zero extension unit",
          "Execute — ALU operations driven by execute-stage control logic",
          "Memory — data RAM access for load and store instructions",
          "Write Back — result multiplexing back into the register file",
          "Pipeline registers carry state and control between adjacent stages",
        ],
      },
      {
        label: "Implementation",
        points: [
          "riscv_top.v — top-level datapath integration",
          "ALU.v — arithmetic and logic unit",
          "regfile.v / Reg.v / RegP.v — register file and pipeline registers",
          "PC.v — program counter",
          "Control_E.v — execute-stage control logic",
          "EXT.v — sign / zero immediate extension",
          "HazardUnit.v — data and control hazard detection",
          "rom.v / ram.v — instruction and data memory",
          "mux4.v — datapath multiplexing",
          "riscvtest.v — testbench, with waveform-driven verification",
        ],
      },
      {
        label: "Engineering Challenges",
        body: [
          "The interesting work sits between the stages, not inside them. Getting control signals to arrive with the data they belong to means every pipeline register has to carry more than the obvious payload.",
          "Hazard handling is isolated into a dedicated unit so the detection logic stays legible instead of being smeared across the datapath.",
        ],
      },
    ],
  },

  {
    slug: "aes-128-verilog",
    title: "AES-128 Cryptographic Hardware",
    titleLines: ["AES-128", "Cryptographic Hardware"],
    blurb:
      "A cipher implemented as silicon-shaped logic — ten rounds of byte substitution, permutation and key mixing in RTL.",
    categories: ["Hardware", "VLSI"],
    year: "2026",
    featured: true,
    tech: ["Verilog HDL", "RTL", "Cryptographic Hardware"],
    github: "https://github.com/hackmayu/aes-128-verilog",
    diagram: "aes",
    flow: ["PLAINTEXT", "AES CORE", "CIPHERTEXT"],
    skills: ["verilog", "rtl", "vlsi", "digital-logic"],
    sections: [
      {
        label: "Overview",
        body: [
          "A Verilog HDL implementation of AES-128, the symmetric block cipher, built at RTL level. The design operates on a 128-bit block with a 128-bit key across ten transformation rounds.",
        ],
      },
      {
        label: "Problem / Motivation",
        body: [
          "AES in software is a library call. AES in hardware is a set of decisions: how state is held, how round keys are produced and staged, and how the final round differs from the nine before it.",
          "Implementing it in RTL makes the cryptographic structure visible as datapath rather than as an API.",
        ],
      },
      {
        label: "Architecture",
        points: [
          "Key Expansion generates round keys 0 through 10 from the 128-bit encryption key",
          "An initial AddRoundKey mixes the plaintext with round key 0",
          "Nine full rounds: SubBytes → ShiftRows → MixColumns → AddRoundKey",
          "A final round omits MixColumns: SubBytes → ShiftRows → AddRoundKey",
          "Output is the 128-bit ciphertext block",
        ],
      },
      {
        label: "Technology",
        points: [
          "Modular Verilog RTL, one module per cryptographic transformation",
          "Repository organised into hdl/ and test/ with a Makefile-driven flow",
          "Structured for functional verification, RTL synthesis and timing analysis",
        ],
      },
    ],
  },

  {
    slug: "india-weather-forecast",
    title: "India Weather Forecast Explorer",
    titleLines: ["India Weather", "Forecast Explorer"],
    blurb:
      "Raw ECMWF model output turned into a map anyone can read — rain, temperature, cloud and wind, with the bookkeeping done honestly.",
    categories: ["Software"],
    year: "2026",
    featured: true,
    tech: [
      "React.js",
      "TypeScript",
      "Python",
      "FastAPI",
      "NumPy",
      "MapLibre GL",
      "GitHub Actions",
    ],
    github: "https://github.com/hackmayu/india-weather-forecast",
    live: "https://india-weather-forecast.vercel.app",
    diagram: "weather",
    flow: ["ECMWF", "PIPELINE", "API / STATIC", "MAP"],
    skills: ["python", "react", "apis"],
    sections: [
      {
        label: "Overview",
        body: [
          "A full-stack explorer for ECMWF open forecast data over India. It maps five model variables on a 0.25-degree grid up to 144 hours ahead, with search across 13,000+ places.",
          "Built with AI assistance using Claude Code; the repository documents how.",
        ],
      },
      {
        label: "Problem / Motivation",
        body: [
          "Forecast files are hard to read. Rain is stored as a running total since the start of the forecast, units differ between models, and each file carries far more than one map needs.",
        ],
      },
      {
        label: "Architecture",
        points: [
          "Python pipeline — reads each file's index and downloads only the needed fields with HTTP range requests",
          "Processing — unit conversion, cropping and differencing in NumPy, with checks that raise an error instead of guessing",
          "Delivery — a FastAPI service, or static files the browser reads directly",
          "Frontend — React, TypeScript and MapLibre GL for the map, timeline and place summaries",
          "Automation — a GitHub Actions workflow that processes and publishes newer forecast runs",
        ],
      },
      {
        label: "Results",
        points: [
          "About 95% less data downloaded than fetching the full forecast files",
          "Map step time cut from 1,672 ms to about 390 ms in a lab test with the CPU slowed 4x",
          "186 automated tests: 87 backend and 99 frontend",
        ],
      },
      {
        label: "Engineering Challenges",
        body: [
          "The app can run with a server or as static files, and both must give the same answer. Parity tests compare the browser's results with recorded responses from the real API.",
        ],
      },
    ],
  },

  {
    slug: "causaltwin",
    title: "CausalTwin",
    titleLines: ["CausalTwin", "Root-Cause & What-If Analysis"],
    blurb:
      "Most models predict that a machine will fail. This one looks for the cause, then recommends the smallest change that lowers the risk.",
    categories: ["AI / ML"],
    year: "2026",
    featured: true,
    tech: ["Python", "Scikit-Learn", "SciPy", "Pandas", "Streamlit"],
    github: "https://github.com/hackmayu/causaltwin",
    diagram: "causal",
    flow: ["SENSOR DATA", "CAUSAL GRAPH", "WHAT-IF", "SMALLEST FIX"],
    skills: ["python", "ml"],
    sections: [
      {
        label: "Overview",
        body: [
          "A Streamlit dashboard that learns cause-and-effect links from sensor data, simulates interventions, and recommends the smallest change that meets a risk goal.",
          "Built with AI assistance. The headline results come from a simulated pump plant, where the true causes are known and every answer can be scored.",
        ],
      },
      {
        label: "Problem / Motivation",
        body: [
          "A sensor can track failure closely without causing it. Vibration rises before a breakdown, but damping the reading fixes nothing. Acting on correlation alone means changing the wrong thing.",
        ],
      },
      {
        label: "Architecture",
        points: [
          "Causal discovery — a lag-aware PC algorithm finds links between variables over time",
          "Structural model — fitted equations estimate what happens when a variable is deliberately changed",
          "Recommender — searches each lever within its limits for the smallest change that meets the goal",
          "Confidence — bootstrap models give an interval and a grade for each recommendation",
        ],
      },
      {
        label: "Results",
        points: [
          "Met the 50% risk-reduction goal (within 2 points) in 32 of 32 simulated failure cases",
          "61% average risk reduction; changes suggested by a gradient boosting baseline met the goal in none",
          "Recovered the simulator's true causal graph with an F1-score of 0.99",
          "3.1-point average error when predicting the effect of an intervention",
        ],
      },
      {
        label: "Limitations",
        body: [
          "On SKAB, a public pump and valve dataset, it found the strong physical link reliably but not the weaker valve effect. It has not been validated on a working industrial plant.",
        ],
      },
    ],
  },

  {
    slug: "tomato-leaf-disease-detection",
    title: "Tomato Leaf Disease Detection",
    titleLines: ["Tomato Leaf", "Disease Detection"],
    blurb:
      "Five deep learning architectures benchmarked head-to-head on 16,000+ leaf images — with Grad-CAM to check the model is looking at the lesion, not the background.",
    categories: ["AI / ML"],
    year: "2026",
    featured: true,
    tech: ["Python", "PyTorch", "OpenCV", "Scikit-Learn", "Computer Vision"],
    github: "https://github.com/hackmayu/Tomato-Leaf-Disease-Detection",
    diagram: "tomato",
    flow: ["IMAGE", "PREPROCESS", "MODEL", "CLASSIFICATION"],
    skills: ["python", "pytorch", "opencv", "cv", "ml", "dl"],
    sections: [
      {
        label: "Overview",
        body: [
          "An end-to-end PyTorch pipeline for automated crop disease identification from leaf imagery, built during a research internship at NIT Calicut.",
          "The work compares classical machine learning baselines against modern convolutional and transformer architectures on the same preprocessed data.",
        ],
      },
      {
        label: "Problem / Motivation",
        body: [
          "Plant disease classification is a problem where a model can be right for the wrong reason — background, lighting or dataset artefacts are easy shortcuts.",
          "The project therefore pairs raw evaluation metrics with Grad-CAM explainability, so a prediction can be inspected rather than trusted.",
        ],
      },
      {
        label: "Architecture",
        points: [
          "Data preparation — cleaning, transformation and augmentation of 16,000+ images with OpenCV and PyTorch",
          "Datasets — PlantVillage and PlantDoc, used as two benchmark sources",
          "Classical baselines — SVM, Random Forest, KNN",
          "Deep architectures — CNN, ResNet50, DenseNet121, EfficientNetB0, Vision Transformer",
          "Transfer learning applied across the pretrained backbones",
          "Explainability — Grad-CAM activation maps over predictions",
        ],
      },
      {
        label: "Technology",
        points: [
          "PyTorch for model definition, training and evaluation",
          "OpenCV for image preprocessing and augmentation",
          "Scikit-Learn for classical models and metric computation",
        ],
      },
      {
        label: "Results",
        points: [
          "ResNet50 reached 99.42% accuracy on 2,405 PlantVillage test images (F1-score 0.994)",
          "SVM was the best classical model at 77.38% on the same images",
          "On 2,081 PlantDoc field images, Vision Transformer performed best at 78.04%",
        ],
      },
      {
        label: "Engineering Challenges",
        body: [
          "Comparing five deep architectures fairly means the preprocessing and evaluation harness has to be identical across all of them — the pipeline, not the model, is the real deliverable.",
          "Models were assessed with Accuracy, Precision, Recall, F1-score and confusion matrices across both benchmark datasets to test generalisation rather than single-dataset fit.",
        ],
      },
    ],
  },

  {
    slug: "sevastream",
    title: "SevaStream",
    titleLines: ["SevaStream"],
    subtitle: "Stream Hope. Create Impact.",
    blurb:
      "A full-stack donation platform built around continuous micro-transfers instead of one-off payments, with live metrics over WebSockets.",
    categories: ["Software"],
    year: "2025",
    featured: true,
    tech: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT",
      "WebSockets",
    ],
    github: "https://github.com/hackmayu/SevaStream-Stream-Hope-Create-Impact",
    diagram: "seva",
    flow: ["CLIENT", "API", "SYSTEM", "REAL-TIME"],
    skills: ["react", "node", "apis", "python"],
    sections: [
      {
        label: "Overview",
        body: [
          "A full-stack platform that reframes donation as a stream rather than a transaction — small transfers made continuously, with the resulting impact surfaced live.",
        ],
      },
      {
        label: "Architecture",
        points: [
          "Frontend — React with TypeScript and Tailwind CSS, built with Vite",
          "Backend — Node.js and Express.js API services in TypeScript, with JWT authentication",
          "AI services — a separate Python FastAPI service for needs detection and impact analysis",
          "Real-time layer — WebSocket connections streaming live metrics to the dashboard",
          "Payments — USDC micro-transfers via the x402 protocol",
        ],
      },
      {
        label: "Technology",
        points: [
          "React 18, TypeScript, Tailwind CSS, Socket.IO",
          "Node.js, Express.js, JWT",
          "Python FastAPI with Uvicorn for the AI services",
          "Vite and ESBuild for the build pipeline",
        ],
      },
      {
        label: "Engineering Challenges",
        body: [
          "A streaming donation model turns a single request into a long-lived session, so state has to stay consistent between the REST surface, the WebSocket channel and the dashboard reading both.",
        ],
      },
    ],
  },

  {
    slug: "ai-voice-interview",
    title: "AI Voice Interview",
    titleLines: ["AI Voice", "Interview"],
    blurb:
      "Speak an answer, get it evaluated. Browser speech capture feeds an LLM that scores delivery across five dimensions — not just content.",
    categories: ["AI / ML", "Software"],
    year: "2025",
    tech: ["React.js", "Google Gemini", "Web Speech API", "Web Audio API"],
    github: "https://github.com/hackmayu/ai-voice-interview",
    diagram: "voice",
    flow: ["VOICE", "SPEECH", "LLM", "FEEDBACK"],
    skills: ["react", "llms", "ml", "apis"],
    sections: [
      {
        label: "Overview",
        body: [
          "An AI interview practice application that conducts a spoken interview in the browser and returns structured feedback on how the answer was delivered.",
          "Interview modes cover General, Technical and Behavioural rounds.",
        ],
      },
      {
        label: "Problem / Motivation",
        body: [
          "Most interview practice tools grade the text of an answer. The parts candidates actually lose on — pace, hesitation, energy — never make it into the transcript.",
          "Capturing audio in the browser makes those dimensions measurable alongside the content.",
        ],
      },
      {
        label: "Architecture",
        points: [
          "Web Speech API for speech recognition and text-to-speech",
          "Web Audio API for real-time analysis of the captured signal",
          "Google Gemini conducts the interview and produces the assessment",
          "React frontend rendering live metrics and the final report",
        ],
      },
      {
        label: "Implementation",
        points: [
          "Evaluation across five dimensions: confidence, clarity, pace, tone and energy",
          "Confidence scored on a 1–10 scale, with tone classified as confident, enthusiastic, calm or neutral",
          "Final report gives an overall score with category breakdowns, plus strengths, improvements and recommendations",
          "Audio is processed locally in the browser with no permanent storage; only transcriptions reach Gemini",
        ],
      },
    ],
  },

  {
    slug: "smart-vending-machine",
    title: "Smart Vending Machine Controller",
    titleLines: ["Smart Vending", "Machine Controller"],
    blurb:
      "An everyday machine modelled honestly as a finite state machine — with the unglamorous hardware realities of debouncing and clock division included.",
    categories: ["Hardware"],
    year: "2026",
    tech: ["Verilog HDL", "FSM", "FPGA", "Digital Logic"],
    github: "https://github.com/hackmayu/smart-vending-machine",
    diagram: "fsm",
    flow: ["IDLE", "SELECT", "PAY", "DISPENSE"],
    skills: ["verilog", "fpga", "digital-logic", "rtl"],
    sections: [
      {
        label: "Overview",
        body: [
          "An FSM-based vending machine controller in Verilog, handling product selection and transaction control, and integrated to run on an FPGA board.",
        ],
      },
      {
        label: "Architecture",
        points: [
          "vending_machine.v — core FSM implementing transaction and dispensing logic",
          "vending_machine_board.v — board-level integration for the FPGA target",
          "debouncer.v — input conditioning for physical buttons and switches",
          "clk_divider.v — clock division for the display and control domains",
          "ssd.v — seven-segment display driver",
          "A UCF constraints file maps the design onto board pins",
        ],
      },
      {
        label: "Engineering Challenges",
        body: [
          "The FSM is the easy half. The half that decides whether the design works on real hardware is everything around it — a bouncing mechanical button will walk the state machine through three transitions on a single press unless it is conditioned first.",
        ],
      },
    ],
  },

  {
    slug: "modulation-classifier",
    title: "Modulation Classifier",
    titleLines: ["Modulation", "Classifier"],
    blurb:
      "Identifying the modulation scheme behind a noisy baseband signal from its statistical fingerprint — seven classes, classical ML, deployed as an app.",
    categories: ["Signal Processing", "AI / ML"],
    year: "2025",
    tech: ["Python", "Scikit-Learn", "NumPy", "Streamlit"],
    github: "https://github.com/hackmayu/Modulation-Classifier-",
    diagram: "modulation",
    flow: ["SIGNAL", "FEATURES", "MODEL", "CLASS"],
    skills: ["python", "ml", "dsp"],
    sections: [
      {
        label: "Overview",
        body: [
          "A machine learning application that predicts which modulation scheme was used to produce a given noisy complex baseband signal.",
          "Seven classes are supported: BPSK, QPSK, 8PSK, 16QAM, 64QAM, 4ASK and FSK.",
        ],
      },
      {
        label: "Problem / Motivation",
        body: [
          "Modulation recognition sits exactly between signal processing and machine learning: the raw samples are useless to a classifier, and the classifier is useless without the right statistical view of them.",
        ],
      },
      {
        label: "Architecture",
        points: [
          "Feature extraction from signal statistics — mean, standard deviation, skew and kurtosis",
          "Classical models — Random Forest and SVM trained on the extracted features",
          "Evaluation with confusion matrices and ROC curves",
          "Training and model export handled in a Google Colab notebook",
        ],
      },
      {
        label: "Implementation",
        points: [
          "Streamlit application for real-time classification of uploaded .npy signal files",
          "Trained Random Forest exported as a serialised model and loaded by the app",
          "Input format: complex-valued baseband signal arrays",
        ],
      },
    ],
  },
];

export const categories: ("All" | Category)[] = [
  "All",
  "Hardware",
  "VLSI",
  "AI / ML",
  "Software",
  "Signal Processing",
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
