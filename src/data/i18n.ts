export type Lang = "en" | "fr" | "de";

export interface LocalizedText {
  en: string;
  fr: string;
  de: string;
}

export const CONTACT = {
  fullName: "Zakaria Bendida Doukara",
  shortMark: "ZBD",
  email: "zakariabendidadoukara@gmail.com",
  phoneDisplay: "+213 776 13 67 99",
  phoneHref: "tel:+213776136799",
  whatsappHref: "https://wa.me/213776136799",
  whatsappNumber: "213776136799",
  linkedinHref: "https://www.linkedin.com/in/zakaria-bendida-doukara",
  certificatesFolder:
    "https://drive.google.com/drive/folders/1cDHqryIGica9KgoOqS-f5FaSsldfUBPP",
  certificateByLang: {
    en: "https://drive.google.com/file/d/1aqel8JA6t0lb46jyPfdghWX0_ucbn3gA/view",
    fr: "https://drive.google.com/file/d/1R4tZskITJfZeatqgv1EuHyvh6xFw2wPs/view",
    de: "https://drive.google.com/file/d/1XmfR-XXQpkQyHPOQ91Xf8cRZN6bshYRT/view",
  } satisfies Record<Lang, string>,
};

export interface CapabilityItem {
  code: string;
  icon: "box" | "layers" | "ruler" | "cpu";
  title: string;
  description: string;
  tags: string[];
}

export interface WorkflowStep {
  num: string;
  title: string;
  detail: string;
}

export interface LanguageProficiency {
  name: string;
  level: string;
  percent: number;
}

export interface Translation {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    projects: string;
    capabilities: string;
    credentials: string;
    contact: string;
    cta: string;
  };
  hero: {
    badge: string;
    role: string;
    kineticWords: string[];
    headlineLine1: string;
    headlineAccent: string;
    headlineLine2: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    certCta: string;
    kpis: { value: string; label: string; sub: string }[];
    viewportHint: string;
    switcherLabels: {
      robot: string;
      stirling: string;
      cabinet: string;
    };
  };
  workstation: {
    brandTitle: string;
    brandSub: string;
    nav: {
      studio: string;
      projects: string;
      drawings: string;
      capabilities: string;
      credentials: string;
      contact: string;
    };
    assembliesLabel: string;
    viewModes: {
      live3d: string;
      video: string;
      renders: string;
    };
    shaders: {
      metallic: string;
      wireframe: string;
      xray: string;
      fea: string;
    };
    controls: {
      motionPlay: string;
      motionPause: string;
      explode: string;
      reset: string;
      orbitHint: string;
      loadingMesh: string;
      realStlBadge: string;
      liveRigBadge: string;
      showAll: string;
    };
    inspector: {
      componentsTitle: string;
      telemetryTitle: string;
      interference: string;
      openDossier: string;
      openPdf: string;
      loadInStudio: string;
    };
    blueprints: {
      front: string;
      top: string;
      side: string;
      iso: string;
    };
    compare: {
      eyebrow: string;
      title: string;
      assembled: string;
      exploded: string;
      dragHint: string;
      cabinetLabel: string;
      robotLabel: string;
    };
    gearLab: {
      title: string;
      sub: string;
      rpmLabel: string;
      ratioLabel: string;
      reverseBtn: string;
    };
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      robotics: string;
      sheetMetal: string;
      thermal: string;
    };
    inspectBtn: string;
    drawingBtn: string;
    partsLabel: string;
    massLabel: string;
    standardLabel: string;
    modal: {
      close: string;
      challengeTitle: string;
      dfmTitle: string;
      specsTitle: string;
      deliverablesTitle: string;
      openDrawing: string;
      whatsappSimilar: string;
      mediaTabVideo: string;
      zoomHint: string;
      assemblyLabel: string;
    };
  };
  capabilities: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: CapabilityItem[];
    workflowEyebrow: string;
    workflowTitle: string;
    workflow: WorkflowStep[];
  };
  credentials: {
    eyebrow: string;
    title: string;
    subtitle: string;
    education: {
      label: string;
      degree: string;
      field: string;
      institution: string;
      location: string;
      year: string;
      highlights: string[];
    };
    certificates: {
      label: string;
      title: string;
      description: string;
      primaryBtn: string;
      folderBtn: string;
      badge: string;
    };
    languages: {
      label: string;
      title: string;
      items: LanguageProficiency[];
    };
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    locationLabel: string;
    locationValue: string;
    availabilityLabel: string;
    availabilityValue: string;
    phoneLabel: string;
    emailLabel: string;
    whatsappLabel: string;
    linkedinLabel: string;
    copyEmail: string;
    copiedEmail: string;
    form: {
      title: string;
      nameLabel: string;
      namePlaceholder: string;
      orgLabel: string;
      orgPlaceholder: string;
      typeLabel: string;
      types: string[];
      msgLabel: string;
      msgPlaceholder: string;
      sendEmail: string;
      sendWhatsapp: string;
      emailSubjectPrefix: string;
    };
  };
  footer: {
    tagline: string;
    rights: string;
    datum: string;
  };
}

export const TRANSLATIONS: Record<Lang, Translation> = {
  en: {
    meta: {
      title: "Zakaria Bendida Doukara — Mechanical Design & SolidWorks CAD Portfolio",
      description:
        "Interactive trilingual mechanical engineering portfolio showcasing SolidWorks 2026 assemblies, sheet metal DFM, ISO 128 drawings, and kinematic simulations.",
    },
    nav: {
      projects: "Projects",
      capabilities: "Capabilities",
      credentials: "Credentials",
      contact: "Contact",
      cta: "Hire / Connect",
    },
    hero: {
      badge: "AVAILABLE · REMOTE & RELOCATION READY",
      role: "Mechanical Design Engineer · SolidWorks CAD Specialist",
      kineticWords: [
        "SolidWorks CAD",
        "Sheet Metal DFM",
        "6-DOF Kinematics",
        "ISO 128 Drafting",
      ],
      headlineLine1: "Precision",
      headlineAccent: "SolidWorks",
      headlineLine2: "Engineering & DFM.",
      subheadline:
        "B.Sc. in Mechanical Construction (USTO-MB, 2026). Designing production-ready multi-part assemblies, sheet metal enclosures for laser cutting & CNC press brakes, and ISO 128 manufacturing documentation — verified at zero interference.",
      primaryCta: "Explore CAD Projects",
      secondaryCta: "WhatsApp Direct",
      certCta: "View Certificate (PDF)",
      kpis: [
        { value: "04", label: "Flagship Assemblies", sub: "100% Native .SLDASM" },
        { value: "70+", label: "Parametric Parts", sub: "Master Skeleton / DFM" },
        { value: "0.00", label: "Clash Volume (mm³)", sub: "Verified 360° Audits" },
        { value: "ISO 128", label: "Drafting Standard", sub: "First-Angle · MMGS" },
      ],
      viewportHint: "REAL SOLIDWORKS 2026 OUTPUTS",
      switcherLabels: {
        robot: "6-DOF Arm",
        stirling: "Stirling 360°",
        cabinet: "IP65 Cabinet",
      },
    },
    workstation: {
      brandTitle: "CAD Workstation",
      brandSub: "SOLIDWORKS 2026 · LIVE 3D",
      nav: {
        studio: "3D Studio",
        projects: "Projects",
        drawings: "ISO Drawings",
        capabilities: "Capabilities",
        credentials: "Credentials",
        contact: "Contact",
      },
      assembliesLabel: "ASSEMBLIES",
      viewModes: {
        live3d: "3D Live",
        video: "SW Video",
        renders: "Renders",
      },
      shaders: {
        metallic: "Metallic",
        wireframe: "Wireframe",
        xray: "X-Ray",
        fea: "FEA Stress",
      },
      controls: {
        motionPlay: "Play",
        motionPause: "Pause",
        explode: "Explode",
        reset: "Reset",
        orbitHint: "DRAG TO ORBIT · SCROLL TO ZOOM",
        loadingMesh: "Loading SolidWorks STL mesh...",
        realStlBadge: "NATIVE STL MESH",
        liveRigBadge: "KINEMATIC 3D RIG",
        showAll: "Show all",
      },
      inspector: {
        componentsTitle: "Components",
        telemetryTitle: "Audit Telemetry",
        interference: "Interference",
        openDossier: "Inspect Full Dossier",
        openPdf: "ISO 2D PDF",
        loadInStudio: "Open in 3D Studio",
      },
      blueprints: {
        front: "FRONT ELEVATION",
        top: "TOP PLAN",
        side: "SECTION A-A",
        iso: "ISOMETRIC ISO",
      },
      compare: {
        eyebrow: "INTERACTIVE DFM INSPECTION",
        title: "Drag to Compare: Assembled ↔ Exploded",
        assembled: "ASSEMBLED",
        exploded: "EXPLODED VIEW",
        dragHint: "DRAG SLIDER",
        cabinetLabel: "IP65 Cabinet",
        robotLabel: "6-DOF Robot",
      },
      gearLab: {
        title: "Live Spur Gear-Train Lab",
        sub: "Real meshing kinematics (Z₁=16 / Z₂=24 / Z₃=12)",
        rpmLabel: "Input Speed",
        ratioLabel: "Ratio i",
        reverseBtn: "Reverse",
      },
    },
    projects: {
      eyebrow: "SELECTED CAD DOSSIERS",
      title: "SolidWorks Engineering Projects",
      subtitle:
        "Every model shown below is a real parametric SolidWorks 2026 assembly verified for interference, manufacturability, and ISO technical documentation — zero AI-generated renders.",
      filters: {
        all: "All Projects",
        robotics: "Robotics & Kinematics",
        sheetMetal: "Sheet Metal & DFM",
        thermal: "Thermal Machinery",
      },
      inspectBtn: "Inspect Dossier",
      drawingBtn: "ISO Drawing PDF",
      partsLabel: "Components",
      massLabel: "Mass / Envelope",
      standardLabel: "Standard",
      modal: {
        close: "Close dossier",
        challengeTitle: "Engineering Context & Architecture",
        dfmTitle: "Key DFM & Verification Highlights",
        specsTitle: "Verified Technical Specifications",
        deliverablesTitle: "Delivered Manufacturing Artifacts",
        openDrawing: "Open ISO 2D Drawing (PDF)",
        whatsappSimilar: "Discuss Similar Project",
        mediaTabVideo: "Live Animation",
        zoomHint: "Click image to enlarge",
        assemblyLabel: "ASSEMBLY",
      },
    },
    capabilities: {
      eyebrow: "ENGINEERING DISCIPLINES",
      title: "Core CAD & Manufacturing Capabilities",
      subtitle:
        "Structured top-down engineering from initial thermodynamic or kinematic sizing to shop-floor DXF flat patterns and ISO-compliant drawing packages.",
      items: [
        {
          code: "CAP-01",
          icon: "box",
          title: "Parametric 3D & Kinematic Assemblies",
          description:
            "Hybrid Master Skeleton modeling, equation-driven parts, multi-part assemblies with mechanical mates, motion sweeps, and full 360° interference audits.",
          tags: ["SolidWorks 2026", "Master Skeleton", "STEP AP214/242"],
        },
        {
          code: "CAP-02",
          icon: "layers",
          title: "Sheet Metal & Press-Brake DFM",
          description:
            "Air-bending K-factor gauge tables, V-die tooling alignment, normal cuts, closed TIG corners, PEM self-clinching hardware, and laser-ready 1:1 DXF flat patterns.",
          tags: ["DC01 / AISI 304", "IP65 / IK10", "1:1 DXF Flat"],
        },
        {
          code: "CAP-03",
          icon: "ruler",
          title: "ISO 128 Technical Drawings & GD&T",
          description:
            "First-Angle European projection drawing packs, section views (A-A), live BOM tables, bend tables, functional dimensioning, and ISO 2768-mK tolerancing.",
          tags: ["ISO 128", "ISO 2768-mK", "GD&T & BOM"],
        },
        {
          code: "CAP-04",
          icon: "cpu",
          title: "SolidWorks VBA Macro Automation",
          description:
            "Custom SolidWorks API / VBA automation macros to accelerate repetitive part generation, mate controllers, batch STEP/PDF/DXF exports, and motion-study captures.",
          tags: ["SolidWorks API", "VBA Macros", "Batch Export"],
        },
      ],
      workflowEyebrow: "EXECUTION PIPELINE",
      workflowTitle: "From Brief to Production-Ready Files",
      workflow: [
        {
          num: "01",
          title: "Specs & Sizing",
          detail: "Standards, loads, clearances, K-factors, and kinematic targets locked upfront.",
        },
        {
          num: "02",
          title: "Parametric CAD",
          detail: "Clean feature trees, named equations, and robust mating architecture.",
        },
        {
          num: "03",
          title: "DFM & Clash Audit",
          detail: "Mass properties, static & 360° dynamic interference detection to 0.00 mm³.",
        },
        {
          num: "04",
          title: "ISO Deliverables",
          detail: "2D PDF drawings, live BOMs, bend tables, 1:1 DXF blanks, and STEP files.",
        },
      ],
    },
    credentials: {
      eyebrow: "ACADEMIC & VERIFIED CREDENTIALS",
      title: "Education, Certificates & Languages",
      subtitle:
        "Formal grounding in mechanical construction combined with multilingual readiness for international industrial engineering teams.",
      education: {
        label: "DEGREE · 2026",
        degree: "B.Sc. (Licence) in Mechanical Engineering",
        field: "Option: Mechanical Construction (Construction Mécanique)",
        institution: "USTO-MB — University of Science and Technology of Oran",
        location: "Mohamed Boudiaf · Oran, Algeria",
        year: "Class of 2026",
        highlights: [
          "3D CAD modeling, mechanical assemblies, and ISO 128 drafting standards",
          "Machine elements, functional dimensioning, tolerancing (GD&T), and materials",
          "Thermodynamic & kinematic sizing applied to heat-recovery machinery",
        ],
      },
      certificates: {
        label: "VERIFIED DOCUMENTS",
        title: "Official Certificates (Direct PDF)",
        description:
          "Access my verified English certificate directly as a single PDF on Google Drive, or browse the complete trilingual credentials archive.",
        primaryBtn: "Open English Certificate (PDF)",
        folderBtn: "Browse All Certificates",
        badge: "GOOGLE DRIVE · PUBLIC VIEW",
      },
      languages: {
        label: "COMMUNICATION",
        title: "Working Languages",
        items: [
          { name: "Arabic", level: "Native", percent: 100 },
          { name: "French", level: "Fluent", percent: 90 },
          { name: "English", level: "Professional", percent: 82 },
          { name: "German", level: "A1 / A2 (Advancing)", percent: 35 },
        ],
      },
    },
    contact: {
      eyebrow: "START A CONVERSATION",
      title: "Ready for Your Engineering Team",
      subtitle:
        "Available for Mechanical Design / SolidWorks CAD roles, internships, and industrial freelance modeling projects. Reach out directly on WhatsApp or Email.",
      locationLabel: "Location",
      locationValue: "Oran, Algeria (Remote / Relocation)",
      availabilityLabel: "Status",
      availabilityValue: "Open to full-time & project work",
      phoneLabel: "Phone",
      emailLabel: "Email",
      whatsappLabel: "WhatsApp Direct",
      linkedinLabel: "LinkedIn Profile",
      copyEmail: "Copy",
      copiedEmail: "Copied!",
      form: {
        title: "Quick Engineering Inquiry",
        nameLabel: "Your Name",
        namePlaceholder: "e.g., Thomas Weber",
        orgLabel: "Company / Studio",
        orgPlaceholder: "e.g., Precision Robotics GmbH",
        typeLabel: "Inquiry Type",
        types: [
          "Mechanical Design Role",
          "SolidWorks Freelance Project",
          "Sheet Metal / DFM Package",
          "Technical Drawing (ISO 128)",
        ],
        msgLabel: "Project Brief or Message",
        msgPlaceholder: "Share timeline, scope, file formats needed (SLDPRT, STEP, DXF, ISO PDF)...",
        sendEmail: "Send via Email",
        sendWhatsapp: "Send via WhatsApp",
        emailSubjectPrefix: "CAD Engineering Inquiry",
      },
    },
    footer: {
      tagline: "SolidWorks 2026 · Mechanical Design · Sheet Metal DFM · ISO 128",
      rights: "All technical renders & drawings authored in SolidWorks.",
      datum: "MMGS · FIRST-ANGLE · ISO 2768-mK",
    },
  },
  fr: {
    meta: {
      title: "Zakaria Bendida Doukara — Portfolio Conception Mécanique & SolidWorks",
      description:
        "Portfolio trilingue en génie mécanique présentant des assemblages SolidWorks 2026, de la tôlerie industrielle DFM, des plans ISO 128 et des animations cinématiques.",
    },
    nav: {
      projects: "Projets",
      capabilities: "Compétences",
      credentials: "Parcours",
      contact: "Contact",
      cta: "Me contacter",
    },
    hero: {
      badge: "DISPONIBLE · TÉLÉTRAVAIL & MOBILITÉ",
      role: "Conception Mécanique · Spécialiste CAO SolidWorks",
      kineticWords: [
        "CAO SolidWorks",
        "Tôlerie & DFM",
        "Cinématique 6 Axes",
        "Plans ISO 128",
      ],
      headlineLine1: "Ingénierie",
      headlineAccent: "SolidWorks",
      headlineLine2: "de Précision & DFM.",
      subheadline:
        "Licencié en Construction Mécanique (USTO-MB, 2026). Je conçois des assemblages industriels paramétriques, des enveloppes en tôlerie prêtes pour la découpe laser et le pliage CNC, ainsi que des dossiers de fabrication ISO 128 — vérifiés à zéro interférence.",
      primaryCta: "Explorer les projets CAO",
      secondaryCta: "WhatsApp Direct",
      certCta: "Voir mon certificat (PDF)",
      kpis: [
        { value: "04", label: "Assemblages Phares", sub: "100% Natif .SLDASM" },
        { value: "70+", label: "Pièces Paramétriques", sub: "Squelette Maître / DFM" },
        { value: "0,00", label: "Interférence (mm³)", sub: "Contrôle 360° vérifié" },
        { value: "ISO 128", label: "Norme de Plan", sub: "1er Dièdre · MMGS" },
      ],
      viewportHint: "RENDUS RÉELS SOLIDWORKS 2026",
      switcherLabels: {
        robot: "Bras 6 Axes",
        stirling: "Stirling 360°",
        cabinet: "Armoire IP65",
      },
    },
    workstation: {
      brandTitle: "Station CAO",
      brandSub: "SOLIDWORKS 2026 · 3D LIVE",
      nav: {
        studio: "Studio 3D",
        projects: "Projets",
        drawings: "Plans ISO",
        capabilities: "Compétences",
        credentials: "Parcours",
        contact: "Contact",
      },
      assembliesLabel: "ASSEMBLAGES",
      viewModes: {
        live3d: "3D Live",
        video: "Vidéo SW",
        renders: "Rendus",
      },
      shaders: {
        metallic: "Métallique",
        wireframe: "Filaire",
        xray: "Rayons X",
        fea: "Contrainte FEA",
      },
      controls: {
        motionPlay: "Animer",
        motionPause: "Pause",
        explode: "Éclater",
        reset: "Reset",
        orbitHint: "GLISSER POUR PIVOTER · MOLETTE POUR ZOOMER",
        loadingMesh: "Chargement du maillage STL SolidWorks...",
        realStlBadge: "MAILLAGE STL NATIF",
        liveRigBadge: "RIG 3D CINÉMATIQUE",
        showAll: "Tout afficher",
      },
      inspector: {
        componentsTitle: "Composants",
        telemetryTitle: "Audit Métrologique",
        interference: "Interférence",
        openDossier: "Ouvrir le dossier complet",
        openPdf: "Plan ISO PDF",
        loadInStudio: "Ouvrir en Studio 3D",
      },
      blueprints: {
        front: "VUE DE FACE",
        top: "VUE DE DESSUS",
        side: "COUPE A-A",
        iso: "ISOMÉTRIQUE ISO",
      },
      compare: {
        eyebrow: "INSPECTION DFM INTERACTIVE",
        title: "Glisser pour comparer : Assemblé ↔ Éclaté",
        assembled: "ASSEMBLÉ",
        exploded: "VUE ÉCLATÉE",
        dragHint: "GLISSER",
        cabinetLabel: "Armoire IP65",
        robotLabel: "Robot 6 Axes",
      },
      gearLab: {
        title: "Mini-Labo Train d'Engrenages",
        sub: "Cinématique réelle (Z₁=16 / Z₂=24 / Z₃=12)",
        rpmLabel: "Vitesse d'entrée",
        ratioLabel: "Rapport i",
        reverseBtn: "Inverser",
      },
    },
    projects: {
      eyebrow: "DOSSIERS CAO SÉLECTIONNÉS",
      title: "Projets d'Ingénierie SolidWorks",
      subtitle:
        "Chaque modèle ci-dessous est un assemblage SolidWorks 2026 paramétrique réel, contrôlé en interférences, fabricabilité et mise en plan ISO — aucun rendu généré par IA.",
      filters: {
        all: "Tous les projets",
        robotics: "Robotique & Cinématique",
        sheetMetal: "Tôlerie & DFM",
        thermal: "Machines Thermiques",
      },
      inspectBtn: "Ouvrir le dossier",
      drawingBtn: "Plan ISO PDF",
      partsLabel: "Composants",
      massLabel: "Masse / Encombr.",
      standardLabel: "Norme",
      modal: {
        close: "Fermer le dossier",
        challengeTitle: "Contexte Technique & Architecture",
        dfmTitle: "Décisions DFM & Vérifications",
        specsTitle: "Spécifications Techniques Vérifiées",
        deliverablesTitle: "Livrables de Fabrication",
        openDrawing: "Ouvrir le Plan d'Ensemble ISO (PDF)",
        whatsappSimilar: "Discuter d'un projet similaire",
        mediaTabVideo: "Animation 3D",
        zoomHint: "Cliquer pour agrandir",
        assemblyLabel: "ASSEMBLAGE",
      },
    },
    capabilities: {
      eyebrow: "DISCIPLINES D'INGÉNIERIE",
      title: "Compétences Clés CAO & Fabrication",
      subtitle:
        "Méthodologie descendante rigoureuse : du dimensionnement cinématique ou thermodynamique jusqu'aux DXF à l'échelle 1:1 et aux dossiers de plans ISO.",
      items: [
        {
          code: "CAP-01",
          icon: "box",
          title: "Modélisation 3D & Assemblages Cinématiques",
          description:
            "Architecture hybride par squelette maître, pièces pilotées par équations, contraintes mécaniques, études de mouvement et audit d'interférences sur 360°.",
          tags: ["SolidWorks 2026", "Squelette Maître", "STEP AP214/242"],
        },
        {
          code: "CAP-02",
          icon: "layers",
          title: "Tôlerie Industrielle & DFM Pliage CNC",
          description:
            "Tables de pliage facteur K, outillage V12/V16/V24, enlèvements normaux, coins fermés TIG, inserts PEM sertis et développés DXF 1:1 prêts pour le laser.",
          tags: ["DC01 / AISI 304", "IP65 / IK10", "DXF 1:1"],
        },
        {
          code: "CAP-03",
          icon: "ruler",
          title: "Mise en Plan ISO 128 & Cotation GPS",
          description:
            "Projection européenne du 1er dièdre, coupes (A-A), nomenclatures dynamiques (BOM), tableaux de pliage, cotation fonctionnelle et tolérances ISO 2768-mK.",
          tags: ["ISO 128", "ISO 2768-mK", "GPS & BOM"],
        },
        {
          code: "CAP-04",
          icon: "cpu",
          title: "Automatisation SolidWorks par Macros VBA",
          description:
            "Scripts API SolidWorks / macros VBA pour automatiser la création de pièces, le pilotage de contraintes, l'export groupé STEP/PDF/DXF et les captures vidéo.",
          tags: ["API SolidWorks", "Macros VBA", "Export Batch"],
        },
      ],
      workflowEyebrow: "MÉTHODOLOGIE",
      workflowTitle: "Du Cahier des Charges aux Fichiers Atelier",
      workflow: [
        {
          num: "01",
          title: "Calculs & Normes",
          detail: "Fixation des normes, jeux fonctionnels, facteurs K et contraintes mécaniques.",
        },
        {
          num: "02",
          title: "CAO Paramétrique",
          detail: "Arbres de création propres, équations nommées et contraintes robustes.",
        },
        {
          num: "03",
          title: "Audit DFM & Collisions",
          detail: "Propriétés massiques et détection d'interférences statiques/360° à 0,00 mm³.",
        },
        {
          num: "04",
          title: "Livrables ISO",
          detail: "Plans PDF, nomenclatures, tableaux de pliage, DXF 1:1 et exports STEP.",
        },
      ],
    },
    credentials: {
      eyebrow: "FORMATION & JUSTIFICATIFS",
      title: "Diplôme, Certificat & Langues",
      subtitle:
        "Socle universitaire solide en construction mécanique allié à une capacité de travail multilingue pour les équipes industrielles internationales.",
      education: {
        label: "DIPLÔME · 2026",
        degree: "Licence en Génie Mécanique",
        field: "Option : Construction Mécanique",
        institution: "USTO-MB — Université des Sciences et de la Technologie d'Oran",
        location: "Mohamed Boudiaf · Oran, Algérie",
        year: "Promotion 2026",
        highlights: [
          "Modélisation CAO 3D, assemblages mécaniques et mise en plan normalisée ISO 128",
          "Éléments de machines, cotation fonctionnelle, tolérances GPS et matériaux",
          "Dimensionnement thermodynamique et cinématique appliqué aux moteurs Stirling",
        ],
      },
      certificates: {
        label: "DOCUMENTS VÉRIFIÉS",
        title: "Certificat Officiel (PDF Direct)",
        description:
          "Consultez directement mon certificat vérifié en français au format PDF sur Google Drive, ou parcourez l'archive complète trilingue.",
        primaryBtn: "Ouvrir le certificat FR (PDF)",
        folderBtn: "Tous mes certificats",
        badge: "GOOGLE DRIVE · ACCÈS LECTURE",
      },
      languages: {
        label: "COMMUNICATION",
        title: "Langues de Travail",
        items: [
          { name: "Arabe", level: "Langue maternelle", percent: 100 },
          { name: "Français", level: "Courant", percent: 90 },
          { name: "Anglais", level: "Professionnel", percent: 82 },
          { name: "Allemand", level: "A1 / A2 (En cours)", percent: 35 },
        ],
      },
    },
    contact: {
      eyebrow: "ENTRER EN CONTACT",
      title: "Prêt à Rejoindre Votre Équipe",
      subtitle:
        "Disponible pour un poste en conception mécanique / CAO SolidWorks, stage industriel ou mission freelance. Contactez-moi directement via WhatsApp ou Email.",
      locationLabel: "Localisation",
      locationValue: "Oran, Algérie (Télétravail / Mobilité)",
      availabilityLabel: "Statut",
      availabilityValue: "Ouvert aux postes & missions CAO",
      phoneLabel: "Téléphone",
      emailLabel: "E-mail",
      whatsappLabel: "WhatsApp Direct",
      linkedinLabel: "Profil LinkedIn",
      copyEmail: "Copier",
      copiedEmail: "Copié !",
      form: {
        title: "Message Technique Rapide",
        nameLabel: "Votre Nom",
        namePlaceholder: "ex. Karim Benali",
        orgLabel: "Entreprise / Bureau d'études",
        orgPlaceholder: "ex. Atelier Mécanique SARL",
        typeLabel: "Objet de la demande",
        types: [
          "Poste Concepteur Mécanique",
          "Mission Freelance SolidWorks",
          "Tôlerie & Dossier DFM",
          "Mise en plan ISO 128",
        ],
        msgLabel: "Détails du projet ou message",
        msgPlaceholder: "Précisez vos délais, livrables souhaités (SLDPRT, STEP, DXF, PDF ISO)...",
        sendEmail: "Envoyer par E-mail",
        sendWhatsapp: "Envoyer via WhatsApp",
        emailSubjectPrefix: "Demande Ingénierie CAO",
      },
    },
    footer: {
      tagline: "SolidWorks 2026 · Conception Mécanique · Tôlerie DFM · ISO 128",
      rights: "Tous les rendus et plans techniques sont issus de SolidWorks.",
      datum: "MMGS · 1ER DIÈDRE · ISO 2768-mK",
    },
  },
  de: {
    meta: {
      title: "Zakaria Bendida Doukara — Portfolio Maschinenbau & SolidWorks CAD",
      description:
        "Dreisprachiges Maschinenbau-Portfolio mit SolidWorks-2026-Baugruppen, Blechkonstruktion (DFM), ISO-128-Zeichnungen und kinematischen Animationen.",
    },
    nav: {
      projects: "Projekte",
      capabilities: "Kompetenzen",
      credentials: "Profil",
      contact: "Kontakt",
      cta: "Kontakt aufnehmen",
    },
    hero: {
      badge: "VERFÜGBAR · REMOTE & UMZUGSBEREIT",
      role: "Maschinenbau-Konstrukteur (B.Sc.) · SolidWorks CAD-Spezialist",
      kineticWords: [
        "SolidWorks CAD",
        "Blech & DFM",
        "6-Achs-Kinematik",
        "ISO-128-Pläne",
      ],
      headlineLine1: "Präzise",
      headlineAccent: "SolidWorks",
      headlineLine2: "Konstruktion & DFM.",
      subheadline:
        "Bachelor (Licence) in Maschinenbau – Konstruktionstechnik (USTO-MB, 2026). Ich entwickle fertigungsgerechte 3D-Baugruppen, Blechgehäuse für Laserschneiden und CNC-Abkantpressen sowie normgerechte ISO-128-Zeichnungen — kollisionsfrei geprüft.",
      primaryCta: "CAD-Projekte ansehen",
      secondaryCta: "WhatsApp Direkt",
      certCta: "Zertifikat ansehen (PDF)",
      kpis: [
        { value: "04", label: "Leitprojekte", sub: "100% Nativ .SLDASM" },
        { value: "70+", label: "Parametrische Teile", sub: "Master-Skelett / DFM" },
        { value: "0,00", label: "Kollision (mm³)", sub: "360°-Prüfung bestanden" },
        { value: "ISO 128", label: "Zeichnungsnorm", sub: "1. Winkel · MMGS" },
      ],
      viewportHint: "ECHTE SOLIDWORKS-2026-AUSGABEN",
      switcherLabels: {
        robot: "6-Achs-Arm",
        stirling: "Stirling 360°",
        cabinet: "IP65-Schrank",
      },
    },
    workstation: {
      brandTitle: "CAD-Workstation",
      brandSub: "SOLIDWORKS 2026 · LIVE 3D",
      nav: {
        studio: "3D-Studio",
        projects: "Projekte",
        drawings: "ISO-Pläne",
        capabilities: "Kompetenzen",
        credentials: "Profil",
        contact: "Kontakt",
      },
      assembliesLabel: "BAUGRUPPEN",
      viewModes: {
        live3d: "3D Live",
        video: "SW-Video",
        renders: "Renderings",
      },
      shaders: {
        metallic: "Metall",
        wireframe: "Drahtgitter",
        xray: "Röntgen",
        fea: "FEA-Spannung",
      },
      controls: {
        motionPlay: "Start",
        motionPause: "Pause",
        explode: "Explosion",
        reset: "Reset",
        orbitHint: "ZIEHEN ZUM DREHEN · SCROLLEN ZUM ZOOMEN",
        loadingMesh: "Lade SolidWorks-STL-Netz...",
        realStlBadge: "NATIVES STL-NETZ",
        liveRigBadge: "KINEMATIK-3D-RIG",
        showAll: "Alle zeigen",
      },
      inspector: {
        componentsTitle: "Komponenten",
        telemetryTitle: "Prüf-Telemetrie",
        interference: "Kollision",
        openDossier: "Dossier öffnen",
        openPdf: "ISO-Plan PDF",
        loadInStudio: "Im 3D-Studio öffnen",
      },
      blueprints: {
        front: "VORDERANSICHT",
        top: "DRAUFSICHT",
        side: "SCHNITT A-A",
        iso: "ISOMETRIE ISO",
      },
      compare: {
        eyebrow: "INTERAKTIVE DFM-INSPEKTION",
        title: "Ziehen zum Vergleich: Montiert ↔ Explosion",
        assembled: "MONTIERT",
        exploded: "EXPLOSION",
        dragHint: "ZIEHEN",
        cabinetLabel: "IP65-Schrank",
        robotLabel: "6-Achs-Arm",
      },
      gearLab: {
        title: "Live-Zahnradgetriebe-Labor",
        sub: "Echte Kinematik (Z₁=16 / Z₂=24 / Z₃=12)",
        rpmLabel: "Eingangsdrehzahl",
        ratioLabel: "Übersetzung i",
        reverseBtn: "Umkehren",
      },
    },
    projects: {
      eyebrow: "AUSGEWÄHLTE CAD-DOSSIERS",
      title: "SolidWorks-Konstruktionsprojekte",
      subtitle:
        "Jedes Modell ist eine echte parametrische SolidWorks-2026-Baugruppe — geprüft auf Kollisionsfreiheit, Fertigungsgerechtigkeit und ISO-Normung. Keine KI-generierten Bilder.",
      filters: {
        all: "Alle Projekte",
        robotics: "Robotik & Kinematik",
        sheetMetal: "Blech & DFM",
        thermal: "Thermische Maschinen",
      },
      inspectBtn: "Dossier öffnen",
      drawingBtn: "ISO-Zeichnung PDF",
      partsLabel: "Bauteile",
      massLabel: "Masse / Größe",
      standardLabel: "Norm",
      modal: {
        close: "Dossier schließen",
        challengeTitle: "Technischer Kontext & Architektur",
        dfmTitle: "DFM-Entscheidungen & Prüfung",
        specsTitle: "Geprüfte Technische Daten",
        deliverablesTitle: "Fertigungsunterlagen",
        openDrawing: "ISO-Gesamtzeichnung öffnen (PDF)",
        whatsappSimilar: "Ähnliches Projekt anfragen",
        mediaTabVideo: "3D-Animation",
        zoomHint: "Zum Vergrößern klicken",
        assemblyLabel: "BAUGRUPPE",
      },
    },
    capabilities: {
      eyebrow: "INGENIEURDISZIPLINEN",
      title: "Kernkompetenzen in CAD & Fertigung",
      subtitle:
        "Durchgängige Top-Down-Konstruktion: von der thermodynamischen oder kinematischen Auslegung bis zu 1:1-DXF-Abwicklungen und ISO-Zeichnungssätzen.",
      items: [
        {
          code: "CAP-01",
          icon: "box",
          title: "Parametrische 3D-Baugruppen & Kinematik",
          description:
            "Hybride Master-Skelett-Methodik, gleichungsgesteuerte Bauteile, komplexe Baugruppen mit mechanischen Verknüpfungen und 360°-Kollisionsprüfung.",
          tags: ["SolidWorks 2026", "Master-Skelett", "STEP AP214/242"],
        },
        {
          code: "CAP-02",
          icon: "layers",
          title: "Blechkonstruktion & CNC-Abkant-DFM",
          description:
            "Biegetabellen mit K-Faktor, V-Gesenk-Abstimmung, Normalschnitte, geschlossene WIG-Ecken, PEM-Einpressbefestiger und laserfertige 1:1-DXF-Abwicklungen.",
          tags: ["DC01 / AISI 304", "IP65 / IK10", "1:1 DXF"],
        },
        {
          code: "CAP-03",
          icon: "ruler",
          title: "ISO-128-Zeichnungen & Form-/Lagetoleranzen",
          description:
            "Europäische Projektion (1. Winkel), Schnittansichten (A-A), dynamische Stücklisten (BOM), Biegetabellen, Funktionsbemaßung und ISO 2768-mK.",
          tags: ["ISO 128", "ISO 2768-mK", "GPS & BOM"],
        },
        {
          code: "CAP-04",
          icon: "cpu",
          title: "SolidWorks-Automatisierung (VBA-Makros)",
          description:
            "Maßgeschneiderte SolidWorks-API-/VBA-Makros zur Beschleunigung wiederkehrender Konstruktionen, Verknüpfungssteuerung sowie Batch-STEP/PDF/DXF-Exporte.",
          tags: ["SolidWorks API", "VBA-Makros", "Batch-Export"],
        },
      ],
      workflowEyebrow: "ARBEITSABLAUF",
      workflowTitle: "Vom Lastenheft zur fertigen Zeichnung",
      workflow: [
        {
          num: "01",
          title: "Vorgaben & Auslegung",
          detail: "Normen, Lasten, Spiele, K-Faktoren und Kinematik vorab definieren.",
        },
        {
          num: "02",
          title: "Parametrisches CAD",
          detail: "Saubere Feature-Bäume, benannte Gleichungen und stabile Verknüpfungen.",
        },
        {
          num: "03",
          title: "DFM & Kollisionscheck",
          detail: "Masseneigenschaften sowie statische & 360°-Kollisionsprüfung auf 0,00 mm³.",
        },
        {
          num: "04",
          title: "ISO-Unterlagen",
          detail: "2D-PDF-Zeichnungen, Stücklisten, Biegetabellen, 1:1-DXF und STEP-Daten.",
        },
      ],
    },
    credentials: {
      eyebrow: "AUSBILDUNG & NACHWEISE",
      title: "Studium, Zertifikat & Sprachen",
      subtitle:
        "Fundierte Ausbildung in der Konstruktionstechnik kombiniert mit mehrsprachiger Einsatzbereitschaft für internationale Ingenieurteams.",
      education: {
        label: "ABSCHLUSS · 2026",
        degree: "Bachelor of Science (Licence) in Maschinenbau",
        field: "Schwerpunkt: Konstruktionstechnik (Construction Mécanique)",
        institution: "USTO-MB — Universität für Wissenschaft und Technologie Oran",
        location: "Mohamed Boudiaf · Oran, Algerien",
        year: "Jahrgang 2026",
        highlights: [
          "3D-CAD-Konstruktion, mechanische Baugruppen und Zeichnungen nach ISO 128",
          "Maschinenelemente, Funktionsbemaßung, Toleranzen (GPS) und Werkstofftechnik",
          "Thermodynamische & kinematische Auslegung am Beispiel von Stirlingmotoren",
        ],
      },
      certificates: {
        label: "GEPRÜFTE DOKUMENTE",
        title: "Offizielles Zertifikat (Direkt-PDF)",
        description:
          "Öffnen Sie mein geprüftes deutsches Zertifikat direkt als PDF auf Google Drive oder durchsuchen Sie das vollständige dreisprachige Archiv.",
        primaryBtn: "Deutsches Zertifikat öffnen (PDF)",
        folderBtn: "Alle Zertifikate ansehen",
        badge: "GOOGLE DRIVE · LESEZUGRIFF",
      },
      languages: {
        label: "KOMMUNIKATION",
        title: "Sprachkenntnisse",
        items: [
          { name: "Arabisch", level: "Muttersprache", percent: 100 },
          { name: "Französisch", level: "Fließend", percent: 90 },
          { name: "Englisch", level: "Sehr gute Kenntnisse", percent: 82 },
          { name: "Deutsch", level: "A1 / A2 (im Ausbau)", percent: 35 },
        ],
      },
    },
    contact: {
      eyebrow: "KONTAKT AUFNEHMEN",
      title: "Bereit für Ihr Konstruktionsteam",
      subtitle:
        "Verfügbar für Stellen in der mechanischen Konstruktion / SolidWorks CAD, Praktika oder freiberufliche CAD-Projekte. Direkter Kontakt per WhatsApp oder E-Mail.",
      locationLabel: "Standort",
      locationValue: "Oran, Algerien (Remote / Umzugsbereit)",
      availabilityLabel: "Status",
      availabilityValue: "Offen für Festanstellung & Projekte",
      phoneLabel: "Telefon",
      emailLabel: "E-Mail",
      whatsappLabel: "WhatsApp Direkt",
      linkedinLabel: "LinkedIn-Profil",
      copyEmail: "Kopieren",
      copiedEmail: "Kopiert!",
      form: {
        title: "Schnelle Projektanfrage",
        nameLabel: "Ihr Name",
        namePlaceholder: "z. B. Lukas Meyer",
        orgLabel: "Unternehmen / Büro",
        orgPlaceholder: "z. B. Metallbau GmbH",
        typeLabel: "Anfrageart",
        types: [
          "Stelle als CAD-Konstrukteur",
          "Freelance SolidWorks-Projekt",
          "Blechkonstruktion / DFM",
          "Technische Zeichnung (ISO 128)",
        ],
        msgLabel: "Projektbeschreibung oder Nachricht",
        msgPlaceholder: "Zeitrahmen, Umfang und benötigte Formate (SLDPRT, STEP, DXF, ISO PDF)...",
        sendEmail: "Per E-Mail senden",
        sendWhatsapp: "Per WhatsApp senden",
        emailSubjectPrefix: "CAD-Konstruktionsanfrage",
      },
    },
    footer: {
      tagline: "SolidWorks 2026 · Konstruktionstechnik · Blech-DFM · ISO 128",
      rights: "Alle technischen Renderings & Zeichnungen stammen aus SolidWorks.",
      datum: "MMGS · 1. WINKEL · ISO 2768-mK",
    },
  },
};
