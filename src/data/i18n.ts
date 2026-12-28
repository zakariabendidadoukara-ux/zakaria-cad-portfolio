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
    bench: string;
    archive: string;
    lab: string;
    practice: string;
    credentials: string;
    contact: string;
    themeLight: string;
    themeDark: string;
  };
  hero: {
    sheetLabel: string;
    mastheadLine1: string;
    mastheadItalic: string;
    mastheadLine2: string;
    role: string;
    intro: string;
    primaryCta: string;
    certCta: string;
    contactCta: string;
    dragHint: string;
    caliperLabel: string;
    modeShaded: string;
    modeWireframe: string;
    stages: {
      overview: string;
      joint: string;
      exploded: string;
    };
    titleBlock: {
      titleLabel: string;
      titleValue: string;
      drawnLabel: string;
      softwareLabel: string;
      scopeLabel: string;
      scopeValue: string;
      auditLabel: string;
      auditValue: string;
      standardLabel: string;
      standardValue: string;
      sheetLabel: string;
      sheetValue: string;
    };
  };
  workstation: {
    viewModes: {
      live3d: string;
    };
    shaders: {
      metallic: string;
      wireframe: string;
      xray: string;
      fea: string;
    };
    controls: {
      explode: string;
      orbitHint: string;
      loadingMesh: string;
    };
    compare: {
      eyebrow: string;
      title: string;
      assembled: string;
      exploded: string;
      cabinetLabel: string;
      robotLabel: string;
    };
    gearLab: {
      eyebrow: string;
      title: string;
      sub: string;
      rpmLabel: string;
      reverseBtn: string;
    };
  };
  lab: {
    eyebrow: string;
    title: string;
    subtitle: string;
    sheetMetal: {
      eyebrow: string;
      title: string;
      sub: string;
      materialLabel: string;
      angleLabel: string;
      punchLabel: string;
      radiusLabel: string;
      allowanceLabel: string;
      vDieLabel: string;
      flatLengthLabel: string;
      flangeNote: string;
    };
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      cnc: string;
      robotics: string;
      sheetMetal: string;
      thermal: string;
    };
    ledgerCols: {
      no: string;
      assembly: string;
      parts: string;
      standard: string;
      action: string;
    };
    inspectBtn: string;
    drawingBtn: string;
    partsLabel: string;
    massLabel: string;
    standardLabel: string;
    previewLabel: string;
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
    deliverablesLabel: string;
    deliverablesSummary: string[];
    items: CapabilityItem[];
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
      stamp: string;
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
    invitation: string;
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
      title: "Zakaria Bendida Doukara — Mechanical Design & SolidWorks Portfolio",
      description:
        "Mechanical design dossiers authored in SolidWorks 2026: multi-part kinematic assemblies, press-brake sheet metal enclosures, 1:1 laser DXF blanks, and ISO 128 drawing packets.",
    },
    nav: {
      bench: "Bench",
      archive: "Archive",
      lab: "Lab",
      practice: "Practice",
      credentials: "Papers",
      contact: "Contact",
      themeLight: "Vellum",
      themeDark: "Dark",
    },
    hero: {
      sheetLabel: "DIN A1 · Dossier 2026 · Oran, Algeria",
      mastheadLine1: "Mechanical assemblies",
      mastheadItalic: "built for the shop floor,",
      mastheadLine2: "not just the screen.",
      role: "Mechanical Design · SolidWorks 2026",
      intro:
        "I am Zakaria Bendida Doukara, a mechanical construction graduate (USTO-MB, 2026). I model assemblies around real sheet gauges, press-brake tooling, bearing fits, and ISO 128 drawings — checked to 0.00 mm³ interference before anything reaches a laser table or mill.",
      primaryCta: "Inspect five dossiers",
      certCta: "Certificate PDF",
      contactCta: "Write directly",
      dragHint: "Drag to orbit model",
      caliperLabel: "Explode caliper",
      modeShaded: "Shaded",
      modeWireframe: "Wireframe",
      stages: {
        overview: "Assembled",
        joint: "Joint section",
        exploded: "Exploded",
      },
      titleBlock: {
        titleLabel: "TITLE",
        titleValue: "6-DOF Arm & Planetary Hub",
        drawnLabel: "AUTHOR",
        softwareLabel: "KERNEL",
        scopeLabel: "ARCHIVE",
        scopeValue: "05 Assemblies · 110+ Parts",
        auditLabel: "CLASH AUDIT",
        auditValue: "0.00 mm³",
        standardLabel: "PROJECTION",
        standardValue: "ISO 128 · 1st Angle · MMGS",
        sheetLabel: "STATUS",
        sheetValue: "Remote & relocation open",
      },
    },
    workstation: {
      viewModes: {
        live3d: "Live 3D View",
      },
      shaders: {
        metallic: "Shaded",
        wireframe: "Wireframe",
        xray: "X-Ray",
        fea: "Stress View",
      },
      controls: {
        explode: "Explode",
        orbitHint: "Drag to orbit · Scroll to zoom",
        loadingMesh: "Loading SolidWorks STL mesh…",
      },
      compare: {
        eyebrow: "Section & Explode Check",
        title: "Assembled state against exploded BOM",
        assembled: "Assembled",
        exploded: "Exploded",
        cabinetLabel: "IP65 Cabinet",
        robotLabel: "6-DOF Robot",
      },
      gearLab: {
        eyebrow: "Instrument 02",
        title: "Spur Gear-Train Bench",
        sub: "Fixed-center mesh (Z₁ = 16 / Z₂ = 24 / Z₃ = 12)",
        rpmLabel: "Input",
        reverseBtn: "Reverse",
      },
    },
    lab: {
      eyebrow: "Shop-Floor Bench",
      title: "Two small instruments I keep on my desk.",
      subtitle:
        "Before exporting flat patterns or meshing shafts, I verify bend allowances against real V-dies and confirm stage ratios directly. Both controls below compute live.",
      sheetMetal: {
        eyebrow: "Instrument 01",
        title: "Air-Bending & K-Factor Fold",
        sub: "60 × 40 mm flange reference, Rᵢ = t",
        materialLabel: "Stock & Tooling",
        angleLabel: "Bend Angle",
        punchLabel: "Punch",
        radiusLabel: "Inside Radius Rᵢ",
        allowanceLabel: "Bend Allowance",
        vDieLabel: "V-Die Opening",
        flatLengthLabel: "Flat Blank (60+40)",
        flangeNote: "Dashed cobalt line marks the neutral axis at K · t from the inner face.",
      },
    },
    projects: {
      eyebrow: "Archive · 01 — 05",
      title: "Five native SolidWorks assemblies.",
      subtitle:
        "Every image, cutaway, flat pattern, and PDF below comes straight from SolidWorks 2026. No conceptual mockups, no generated renders.",
      filters: {
        all: "All (05)",
        cnc: "CNC & Machinery",
        robotics: "Robotics",
        sheetMetal: "Sheet Metal",
        thermal: "Thermal",
      },
      ledgerCols: {
        no: "No.",
        assembly: "Assembly & Title",
        parts: "Scope",
        standard: "Standard",
        action: "Dossier",
      },
      inspectBtn: "Open dossier",
      drawingBtn: "ISO PDF",
      partsLabel: "Parts",
      massLabel: "Mass / Envelope",
      standardLabel: "Standard",
      previewLabel: "Plate Preview",
      modal: {
        close: "Close",
        challengeTitle: "Design Brief & Geometry",
        dfmTitle: "Manufacturing & Audit Notes",
        specsTitle: "Verified Specifications",
        deliverablesTitle: "Delivered Files",
        openDrawing: "Open ISO 128 PDF",
        whatsappSimilar: "Discuss via WhatsApp",
        mediaTabVideo: "Motion Video",
        zoomHint: "Click to enlarge",
        assemblyLabel: "FILE",
      },
    },
    capabilities: {
      eyebrow: "How a part leaves my desk",
      title: "Practice & deliverables.",
      subtitle:
        "I treat CAD as shop documentation, not decoration. Feature trees stay editable, bend tables match real dies, and every drawing carries the tolerances an operator actually needs.",
      deliverablesLabel: "Standard handoff pack",
      deliverablesSummary: [
        "Native .SLDASM / .SLDPRT with clean equations",
        "Neutral STEP AP214 / AP242 assemblies",
        "Laser-ready 1:1 DXF flat blanks (no text layers)",
        "ISO 128 First-Angle PDFs, Section A-A & BOM",
        "Static & 360° interference check reports",
      ],
      items: [
        {
          code: "01",
          icon: "box",
          title: "Parametric 3D & Kinematic Assemblies",
          description:
            "Top-down master skeleton architecture, equation-driven parts, named angle mates, and full sweep clearance checks before fabrication.",
          tags: ["SolidWorks 2026", "Master Skeleton", "STEP AP214/242"],
        },
        {
          code: "02",
          icon: "layers",
          title: "Sheet Metal & Press-Brake DFM",
          description:
            "Air-bending gauge tables (K-factor locked to tooling), normal cuts, closed TIG corners, PEM self-clinching hardware, and clean 1:1 DXF blanks.",
          tags: ["DC01 / AISI 304", "IP65 / IK10", "1:1 DXF"],
        },
        {
          code: "03",
          icon: "ruler",
          title: "ISO 128 Technical Drawings & GD&T",
          description:
            "European First-Angle drawing packs with A-A section cuts, live BOMs, bend tables, functional dimensioning, and ISO 2768-mK general tolerances.",
          tags: ["ISO 128", "ISO 2768-mK", "GD&T & BOM"],
        },
        {
          code: "04",
          icon: "cpu",
          title: "SolidWorks VBA & API Automation",
          description:
            "Small, practical macros to drive mate sweeps, batch-export STEP/DXF/PDF packages, and eliminate repetitive drafting setup.",
          tags: ["SolidWorks API", "VBA Macros", "Batch Export"],
        },
      ],
      workflowTitle: "Desk sequence",
      workflow: [
        {
          num: "01",
          title: "Sizing & standards",
          detail: "Lock materials, clearances, K-factors, and target manufacturing method up front.",
        },
        {
          num: "02",
          title: "Parametric model",
          detail: "Build editable feature trees around named equations and stable datum planes.",
        },
        {
          num: "03",
          title: "DFM & clash check",
          detail: "Verify mass properties and run static plus 360° dynamic interference audits.",
        },
        {
          num: "04",
          title: "Shop drawings",
          detail: "Issue ISO 128 PDF sheets, BOMs, bend tables, 1:1 DXF blanks, and STEP files.",
        },
      ],
    },
    credentials: {
      eyebrow: "Background & Papers",
      title: "Education, certificate & working languages.",
      subtitle:
        "Formal grounding in mechanical construction from Oran, paired with direct documentation ready for European engineering teams.",
      education: {
        label: "Degree · 2026",
        degree: "B.Sc. (Licence) in Mechanical Engineering",
        field: "Construction Mécanique",
        institution: "USTO-MB — University of Science and Technology of Oran",
        location: "Oran, Algeria",
        year: "Class of 2026",
        highlights: [
          "3D CAD modeling, mechanical assemblies, and ISO 128 drafting standards",
          "Machine elements, functional dimensioning, GD&T, and material selection",
          "Thermodynamic and kinematic sizing applied to heat-recovery engines",
        ],
      },
      certificates: {
        label: "Archive Copy",
        stamp: "Verified PDF",
        title: "Official Certificate",
        description:
          "Read my English certificate directly on Google Drive, or open the folder containing the French and German copies.",
        primaryBtn: "Open English PDF",
        folderBtn: "All certificate files",
        badge: "Public Drive Link",
      },
      languages: {
        label: "Languages",
        title: "Working Languages",
        items: [
          { name: "Arabic", level: "Native", percent: 100 },
          { name: "French", level: "Working fluent", percent: 90 },
          { name: "English", level: "Technical & B2B", percent: 82 },
          { name: "German", level: "A1 / A2 · Active study", percent: 35 },
        ],
      },
    },
    contact: {
      eyebrow: "Correspondence",
      title: "Available for roles and CAD packages.",
      subtitle:
        "If you need a mechanical designer to clean up sheet-metal assemblies, build ISO 128 drawing packets, or join your engineering team remotely or on site, send a note below.",
      invitation: "Let’s talk about the part, not a slide deck.",
      locationLabel: "Base",
      locationValue: "Oran, Algeria (CET / UTC+1)",
      availabilityLabel: "Status",
      availabilityValue: "Open to full-time & contract work",
      phoneLabel: "Telephone",
      emailLabel: "Email",
      whatsappLabel: "WhatsApp",
      linkedinLabel: "LinkedIn",
      copyEmail: "Copy",
      copiedEmail: "Copied",
      form: {
        title: "Direct inquiry slip",
        nameLabel: "Name",
        namePlaceholder: "Thomas Weber",
        orgLabel: "Company or workshop",
        orgPlaceholder: "Bauer Metallbau GmbH",
        typeLabel: "Subject",
        types: [
          "Full-time design role",
          "Freelance SolidWorks package",
          "Sheet metal / DXF prep",
          "ISO 128 drawing backlog",
        ],
        msgLabel: "Brief note",
        msgPlaceholder: "Scope, target timeline, material gauge, or file formats needed (SLDPRT, STEP, DXF, PDF).",
        sendEmail: "Send email",
        sendWhatsapp: "Send on WhatsApp",
        emailSubjectPrefix: "Mechanical CAD Inquiry",
      },
    },
    footer: {
      tagline: "SolidWorks 2026 · Sheet Metal DFM · ISO 128",
      rights: "All renders, flat patterns, and drawings authored directly in SolidWorks.",
      datum: "MMGS · First-Angle · ISO 2768-mK",
    },
  },
  fr: {
    meta: {
      title: "Zakaria Bendida Doukara — Portfolio Conception Mécanique & SolidWorks",
      description:
        "Dossiers de conception mécanique réalisés sous SolidWorks 2026 : assemblages cinématiques, tôlerie industrielle DFM, DXF laser 1:1 et plans ISO 128.",
    },
    nav: {
      bench: "Établi",
      archive: "Archives",
      lab: "Atelier",
      practice: "Méthode",
      credentials: "Diplômes",
      contact: "Contact",
      themeLight: "Calque",
      themeDark: "Sombre",
    },
    hero: {
      sheetLabel: "DIN A1 · Dossier 2026 · Oran, Algérie",
      mastheadLine1: "Des assemblages mécaniques",
      mastheadItalic: "pensés pour l’atelier,",
      mastheadLine2: "pas seulement l’écran.",
      role: "Conception Mécanique · SolidWorks 2026",
      intro:
        "Je suis Zakaria Bendida Doukara, licencié en Construction Mécanique (USTO-MB, 2026). Je conçois à partir des épaisseurs réelles, de l’outillage de pliage, des ajustements et des normes ISO 128 — avec vérification à 0,00 mm³ d’interférence avant toute découpe.",
      primaryCta: "Consulter les 5 dossiers",
      certCta: "Certificat PDF",
      contactCta: "Écrire directement",
      dragHint: "Glisser pour pivoter",
      caliperLabel: "Éclatement pied à coulisse",
      modeShaded: "Rendu",
      modeWireframe: "Filaire",
      stages: {
        overview: "Assemblé",
        joint: "Articulation",
        exploded: "Éclaté",
      },
      titleBlock: {
        titleLabel: "TITRE",
        titleValue: "Bras 6 Axes & Moyeu Planétaire",
        drawnLabel: "AUTEUR",
        softwareLabel: "NOYAU",
        scopeLabel: "ARCHIVES",
        scopeValue: "05 Assemblages · 110+ Pièces",
        auditLabel: "INTERFÉRENCE",
        auditValue: "0,00 mm³",
        standardLabel: "PROJECTION",
        standardValue: "ISO 128 · 1er Dièdre · MMGS",
        sheetLabel: "STATUT",
        sheetValue: "Télétravail & mobilité",
      },
    },
    workstation: {
      viewModes: {
        live3d: "Vue 3D Live",
      },
      shaders: {
        metallic: "Ombré",
        wireframe: "Filaire",
        xray: "Rayons X",
        fea: "Contraintes",
      },
      controls: {
        explode: "Éclater",
        orbitHint: "Glisser pour pivoter · Molette pour zoomer",
        loadingMesh: "Chargement du maillage STL SolidWorks…",
      },
      compare: {
        eyebrow: "Contrôle Éclaté",
        title: "État assemblé face à la vue éclatée",
        assembled: "Assemblé",
        exploded: "Éclaté",
        cabinetLabel: "Armoire IP65",
        robotLabel: "Robot 6 Axes",
      },
      gearLab: {
        eyebrow: "Instrument 02",
        title: "Train d’Engrenages Droits",
        sub: "Entraxe fixe (Z₁ = 16 / Z₂ = 24 / Z₃ = 12)",
        rpmLabel: "Entrée",
        reverseBtn: "Inverser",
      },
    },
    lab: {
      eyebrow: "Établi d’Atelier",
      title: "Deux petits instruments que je garde sous la main.",
      subtitle:
        "Avant d’exporter un développé laser ou d’accoupler des arbres, je vérifie les pertes au pli sur les matrices V réelles et le rapport cinématique direct.",
      sheetMetal: {
        eyebrow: "Instrument 01",
        title: "Pliage à l’Air & Facteur K",
        sub: "Pli de référence 60 × 40 mm, Rᵢ = t",
        materialLabel: "Matière & Vé",
        angleLabel: "Angle de pli",
        punchLabel: "Poinçon",
        radiusLabel: "Rayon interne Rᵢ",
        allowanceLabel: "Longueur neutre BA",
        vDieLabel: "Ouverture Vé",
        flatLengthLabel: "Développé (60+40)",
        flangeNote: "Le trait pointillé bleu indique la fibre neutre à K · t de la face interne.",
      },
    },
    projects: {
      eyebrow: "Archives · 01 — 05",
      title: "Cinq assemblages natifs SolidWorks.",
      subtitle:
        "Chaque vue, coupe, développé à plat et plan PDF ci-dessous provient directement de SolidWorks 2026. Aucun visuel généré par IA.",
      filters: {
        all: "Tous (05)",
        cnc: "CNC & Machines",
        robotics: "Robotique",
        sheetMetal: "Tôlerie",
        thermal: "Thermique",
      },
      ledgerCols: {
        no: "N°",
        assembly: "Assemblage & Titre",
        parts: "Portée",
        standard: "Norme",
        action: "Dossier",
      },
      inspectBtn: "Ouvrir le dossier",
      drawingBtn: "PDF ISO",
      partsLabel: "Pièces",
      massLabel: "Masse / Format",
      standardLabel: "Norme",
      previewLabel: "Aperçu Planche",
      modal: {
        close: "Fermer",
        challengeTitle: "Contexte & Architecture",
        dfmTitle: "Notes DFM & Vérifications",
        specsTitle: "Spécifications Vérifiées",
        deliverablesTitle: "Fichiers Livrés",
        openDrawing: "Ouvrir le PDF ISO 128",
        whatsappSimilar: "Échanger sur WhatsApp",
        mediaTabVideo: "Vidéo Cinématique",
        zoomHint: "Cliquer pour agrandir",
        assemblyLabel: "FICHIER",
      },
    },
    capabilities: {
      eyebrow: "De mon écran à l’atelier",
      title: "Méthode & livrables.",
      subtitle:
        "Je considère la CAO comme un dossier de fabrication, pas une image. Les arbres restent éditables, les tables de pliage correspondent aux matrices d’atelier et chaque cote a une raison.",
      deliverablesLabel: "Contenu d’un dossier type",
      deliverablesSummary: [
        "Fichiers natifs .SLDASM / .SLDPRT avec équations propres",
        "Assemblages neutres STEP AP214 / AP242",
        "Développés laser DXF 1:1 épurés",
        "Plans PDF ISO 128 1er dièdre, coupe A-A et BOM",
        "Rapports d’audit d’interférence statique & 360°",
      ],
      items: [
        {
          code: "01",
          icon: "box",
          title: "CAO Paramétrique & Cinématique",
          description:
            "Architecture par squelette maître, pièces pilotées par équations, contraintes angulaires nommées et vérification d’enveloppe avant fabrication.",
          tags: ["SolidWorks 2026", "Squelette Maître", "STEP AP214/242"],
        },
        {
          code: "02",
          icon: "layers",
          title: "Tôlerie Industrielle & Pliage CNC",
          description:
            "Tables de pliage (facteur K calé sur les matrices V), enlèvements normaux, coins fermés TIG, inserts sertis PEM et DXF 1:1.",
          tags: ["DC01 / AISI 304", "IP65 / IK10", "DXF 1:1"],
        },
        {
          code: "03",
          icon: "ruler",
          title: "Plans ISO 128 & Cotation GPS",
          description:
            "Projection européenne du 1er dièdre, coupes A-A, nomenclatures dynamiques, tableaux de pliage et tolérances ISO 2768-mK.",
          tags: ["ISO 128", "ISO 2768-mK", "GPS & BOM"],
        },
        {
          code: "04",
          icon: "cpu",
          title: "Automatisation SolidWorks VBA",
          description:
            "Macros pratiques pour piloter les courses, exporter en lot STEP/DXF/PDF et éviter les tâches répétitives de mise en plan.",
          tags: ["API SolidWorks", "Macros VBA", "Export Batch"],
        },
      ],
      workflowTitle: "Déroulé habituel",
      workflow: [
        {
          num: "01",
          title: "Normes & calculs",
          detail: "Verrouiller matières, jeux fonctionnels, facteurs K et procédé d’atelier.",
        },
        {
          num: "02",
          title: "Modèle paramétrique",
          detail: "Construire des arbres éditables sur équations nommées et plans de référence stables.",
        },
        {
          num: "03",
          title: "Audit DFM & jeux",
          detail: "Vérifier masse, collisions statiques et interférences dynamiques sur 360°.",
        },
        {
          num: "04",
          title: "Dossier atelier",
          detail: "Livrer plans PDF ISO 128, BOM, tableaux de pliage, DXF 1:1 et STEP.",
        },
      ],
    },
    credentials: {
      eyebrow: "Parcours & Justificatifs",
      title: "Formation, certificat & langues de travail.",
      subtitle:
        "Socle académique en construction mécanique à Oran et documentation vérifiable prête pour les bureaux d’études européens.",
      education: {
        label: "Diplôme · 2026",
        degree: "Licence en Génie Mécanique",
        field: "Construction Mécanique",
        institution: "USTO-MB — Université des Sciences et de la Technologie d’Oran",
        location: "Oran, Algérie",
        year: "Promotion 2026",
        highlights: [
          "Modélisation CAO 3D, assemblages mécaniques et plans ISO 128",
          "Éléments de machines, cotation fonctionnelle, GPS et matériaux",
          "Dimensionnement thermodynamique et cinématique de moteurs Stirling",
        ],
      },
      certificates: {
        label: "Copie d’archive",
        stamp: "PDF Vérifié",
        title: "Certificat Officiel",
        description:
          "Consultez directement mon certificat en français sur Google Drive ou accédez au dossier contenant les versions EN / DE.",
        primaryBtn: "Ouvrir le PDF français",
        folderBtn: "Tous les certificats",
        badge: "Lien Drive public",
      },
      languages: {
        label: "Langues",
        title: "Langues de Travail",
        items: [
          { name: "Arabe", level: "Langue maternelle", percent: 100 },
          { name: "Français", level: "Courant professionnel", percent: 90 },
          { name: "Anglais", level: "Technique & B2B", percent: 82 },
          { name: "Allemand", level: "A1 / A2 · En cours", percent: 35 },
        ],
      },
    },
    contact: {
      eyebrow: "Correspondance",
      title: "Disponible pour poste ou dossier CAO.",
      subtitle:
        "Pour reprendre une armoire en tôlerie, préparer des plans ISO 128 ou renforcer votre bureau d’études en télétravail ou sur site, écrivez-moi directement.",
      invitation: "Parlons de vos pièces plutôt que d’un diaporama.",
      locationLabel: "Base",
      locationValue: "Oran, Algérie (CET / UTC+1)",
      availabilityLabel: "Statut",
      availabilityValue: "Ouvert aux postes & missions",
      phoneLabel: "Téléphone",
      emailLabel: "E-mail",
      whatsappLabel: "WhatsApp",
      linkedinLabel: "LinkedIn",
      copyEmail: "Copier",
      copiedEmail: "Copié",
      form: {
        title: "Fiche de demande directe",
        nameLabel: "Nom",
        namePlaceholder: "Karim Benali",
        orgLabel: "Entreprise ou atelier",
        orgPlaceholder: "Tôlerie Industrielle SAS",
        typeLabel: "Objet",
        types: [
          "Poste de concepteur mécanique",
          "Mission SolidWorks freelance",
          "Tôlerie / Préparation DXF",
          "Rattrapage plans ISO 128",
        ],
        msgLabel: "Message bref",
        msgPlaceholder: "Délai, épaisseur matière, formats souhaités (SLDPRT, STEP, DXF, PDF).",
        sendEmail: "Envoyer par e-mail",
        sendWhatsapp: "Envoyer sur WhatsApp",
        emailSubjectPrefix: "Demande CAO Mécanique",
      },
    },
    footer: {
      tagline: "SolidWorks 2026 · Tôlerie DFM · ISO 128",
      rights: "Tous les rendus, développés et plans sont produits directement sous SolidWorks.",
      datum: "MMGS · 1er Dièdre · ISO 2768-mK",
    },
  },
  de: {
    meta: {
      title: "Zakaria Bendida Doukara — Maschinenbau & SolidWorks Portfolio",
      description:
        "Konstruktionsdossiers aus SolidWorks 2026: kinematische Baugruppen, Blechgehäuse (DFM), 1:1-Laser-DXF-Abwicklungen und ISO-128-Zeichnungssätze.",
    },
    nav: {
      bench: "Werkbank",
      archive: "Archiv",
      lab: "Labor",
      practice: "Praxis",
      credentials: "Zeugnisse",
      contact: "Kontakt",
      themeLight: "Papier",
      themeDark: "Dunkel",
    },
    hero: {
      sheetLabel: "DIN A1 · Dossier 2026 · Oran, Algerien",
      mastheadLine1: "Mechanische Baugruppen,",
      mastheadItalic: "für die Werkstatt gebaut,",
      mastheadLine2: "nicht nur den Bildschirm.",
      role: "Maschinenbau-Konstruktion · SolidWorks 2026",
      intro:
        "Ich bin Zakaria Bendida Doukara, Absolvent der Konstruktionstechnik (USTO-MB, 2026). Meine Modelle entstehen rund um reale Blechstärken, Abkantwerkzeuge, Passungen und ISO-128-Zeichnungen — auf 0,00 mm³ Kollision geprüft.",
      primaryCta: "Fünf Dossiers prüfen",
      certCta: "Zertifikat PDF",
      contactCta: "Direkt schreiben",
      dragHint: "Ziehen zum Drehen",
      caliperLabel: "Explosions-Messschieber",
      modeShaded: "Schattiert",
      modeWireframe: "Drahtgitter",
      stages: {
        overview: "Montiert",
        joint: "Gelenkschnitt",
        exploded: "Explosion",
      },
      titleBlock: {
        titleLabel: "TITEL",
        titleValue: "6-Achs-Arm & Planetengetriebe",
        drawnLabel: "AUTOR",
        softwareLabel: "KERN",
        scopeLabel: "ARCHIV",
        scopeValue: "05 Baugruppen · 110+ Teile",
        auditLabel: "KOLLISION",
        auditValue: "0,00 mm³",
        standardLabel: "PROJEKTION",
        standardValue: "ISO 128 · 1. Winkel · MMGS",
        sheetLabel: "STATUS",
        sheetValue: "Remote & umzugsbereit",
      },
    },
    workstation: {
      viewModes: {
        live3d: "Live 3D-Ansicht",
      },
      shaders: {
        metallic: "Schattiert",
        wireframe: "Drahtgitter",
        xray: "Röntgen",
        fea: "Spannung",
      },
      controls: {
        explode: "Explosion",
        orbitHint: "Ziehen zum Drehen · Scrollen zum Zoomen",
        loadingMesh: "Lade SolidWorks-STL-Netz…",
      },
      compare: {
        eyebrow: "Schnitt- & Explosionsprüfung",
        title: "Montierter Zustand gegen Explosionsansicht",
        assembled: "Montiert",
        exploded: "Explosion",
        cabinetLabel: "IP65-Schrank",
        robotLabel: "6-Achs-Arm",
      },
      gearLab: {
        eyebrow: "Instrument 02",
        title: "Stirnradgetriebe-Prüfstand",
        sub: "Fester Achsabstand (Z₁ = 16 / Z₂ = 24 / Z₃ = 12)",
        rpmLabel: "Eingang",
        reverseBtn: "Umkehren",
      },
    },
    lab: {
      eyebrow: "Werkstatt-Tisch",
      title: "Zwei kleine Werkzeuge für den Alltag.",
      subtitle:
        "Vor dem DXF-Export oder der Wellenauslegung prüfe ich Biegeverkürzungen an realen V-Gesenken sowie Übersetzungen direkt hier.",
      sheetMetal: {
        eyebrow: "Instrument 01",
        title: "Luftbiegen & K-Faktor",
        sub: "Referenzschenkel 60 × 40 mm, Rᵢ = t",
        materialLabel: "Werkstoff & Gesenk",
        angleLabel: "Biegewinkel",
        punchLabel: "Stempel",
        radiusLabel: "Innenradius Rᵢ",
        allowanceLabel: "Ausgleich BA",
        vDieLabel: "Gesenkweite V",
        flatLengthLabel: "Zuschnitt (60+40)",
        flangeNote: "Die gestrichelte Linie zeigt die neutrale Faser bei K · t ab der Innenseite.",
      },
    },
    projects: {
      eyebrow: "Archiv · 01 — 05",
      title: "Fünf native SolidWorks-Baugruppen.",
      subtitle:
        "Jede Ansicht, jeder Schnitt, jede Abwicklung und jedes PDF unten stammt direkt aus SolidWorks 2026. Keine KI-generierten Bilder.",
      filters: {
        all: "Alle (05)",
        cnc: "CNC & Maschinen",
        robotics: "Robotik",
        sheetMetal: "Blech",
        thermal: "Thermik",
      },
      ledgerCols: {
        no: "Nr.",
        assembly: "Baugruppe & Titel",
        parts: "Umfang",
        standard: "Norm",
        action: "Dossier",
      },
      inspectBtn: "Dossier öffnen",
      drawingBtn: "ISO PDF",
      partsLabel: "Teile",
      massLabel: "Masse / Maß",
      standardLabel: "Norm",
      previewLabel: "Tafelvorschau",
      modal: {
        close: "Schließen",
        challengeTitle: "Aufgabe & Architektur",
        dfmTitle: "Fertigungs- & Prüfnotizen",
        specsTitle: "Geprüfte Daten",
        deliverablesTitle: "Lieferumfang",
        openDrawing: "ISO-128-PDF öffnen",
        whatsappSimilar: "Per WhatsApp anfragen",
        mediaTabVideo: "Bewegungsvideo",
        zoomHint: "Klicken zum Vergrößern",
        assemblyLabel: "DATEI",
      },
    },
    capabilities: {
      eyebrow: "Vom Schreibtisch in die Fertigung",
      title: "Praxis & Lieferumfang.",
      subtitle:
        "CAD ist für mich Fertigungsdokumentation, keine Dekoration. Feature-Bäume bleiben editierbar, Biegetabellen passen zum Werkzeugpark und jede Toleranz hat einen Grund.",
      deliverablesLabel: "Übliches Übergabepaket",
      deliverablesSummary: [
        "Native .SLDASM- / .SLDPRT-Daten mit klaren Gleichungen",
        "Neutrale STEP-AP214-/AP242-Baugruppen",
        "Laserfertige 1:1-DXF-Abwicklungen ohne Textebenen",
        "ISO-128-PDFs (1. Winkel), Schnitt A-A & Stückliste",
        "Statische & 360°-Kollisionsprüfberichte",
      ],
      items: [
        {
          code: "01",
          icon: "box",
          title: "Parametrisches 3D & Kinematik",
          description:
            "Top-Down-Master-Skelett, gleichungsgesteuerte Teile, benannte Winkelverknüpfungen und Hüllkurvenprüfung vor der Fertigung.",
          tags: ["SolidWorks 2026", "Master-Skelett", "STEP AP214/242"],
        },
        {
          code: "02",
          icon: "layers",
          title: "Blechkonstruktion & CNC-Abkanten",
          description:
            "Luftbiegetabellen (K-Faktor je V-Gesenk), Normalschnitte, WIG-geschlossene Ecken, PEM-Muttern und saubere 1:1-DXF.",
          tags: ["DC01 / 1.4301", "IP65 / IK10", "1:1 DXF"],
        },
        {
          code: "03",
          icon: "ruler",
          title: "ISO-128-Zeichnungen & GPS",
          description:
            "Europäische Projektion (1. Winkel), Schnittansichten A-A, dynamische Stücklisten, Biegetabellen und ISO 2768-mK.",
          tags: ["ISO 128", "ISO 2768-mK", "GPS & BOM"],
        },
        {
          code: "04",
          icon: "cpu",
          title: "SolidWorks-VBA-Automatisierung",
          description:
            "Praxisnahe Makros für Bewegungsdurchläufe, Batch-Exporte (STEP/DXF/PDF) und weniger Routinearbeit beim Zeichnen.",
          tags: ["SolidWorks API", "VBA-Makros", "Batch-Export"],
        },
      ],
      workflowTitle: "Ablauf am Tisch",
      workflow: [
        {
          num: "01",
          title: "Normen & Auslegung",
          detail: "Werkstoffe, Spiele, K-Faktoren und Fertigungsverfahren vorab festlegen.",
        },
        {
          num: "02",
          title: "Parametrisches Modell",
          detail: "Saubere Feature-Bäume mit benannten Gleichungen und stabilen Bezugsebenen.",
        },
        {
          num: "03",
          title: "DFM & Kollisionscheck",
          detail: "Massen prüfen sowie statische und 360°-Kollisionsanalysen fahren.",
        },
        {
          num: "04",
          title: "Werkstattunterlagen",
          detail: "ISO-128-PDFs, Stücklisten, Biegetabellen, 1:1-DXF und STEP liefern.",
        },
      ],
    },
    credentials: {
      eyebrow: "Werdegang & Nachweise",
      title: "Abschluss, Zertifikat & Arbeitssprachen.",
      subtitle:
        "Fundierte Ausbildung in der Konstruktionstechnik in Oran mit geprüften Unterlagen für europäische Ingenieurteams.",
      education: {
        label: "Abschluss · 2026",
        degree: "B.Sc. (Licence) in Maschinenbau",
        field: "Konstruktionstechnik (Construction Mécanique)",
        institution: "USTO-MB — Universität für Wissenschaft und Technologie Oran",
        location: "Oran, Algerien",
        year: "Jahrgang 2026",
        highlights: [
          "3D-CAD-Konstruktion, mechanische Baugruppen und ISO-128-Zeichnungen",
          "Maschinenelemente, Funktionsbemaßung, GPS und Werkstoffkunde",
          "Thermodynamische & kinematische Auslegung an Stirlingmotoren",
        ],
      },
      certificates: {
        label: "Archivkopie",
        stamp: "Geprüftes PDF",
        title: "Offizielles Zertifikat",
        description:
          "Lesen Sie mein deutsches Zertifikat direkt bei Google Drive oder öffnen Sie den Ordner mit den EN-/FR-Fassungen.",
        primaryBtn: "Deutsches PDF öffnen",
        folderBtn: "Alle Zertifikatsdateien",
        badge: "Öffentlicher Drive-Link",
      },
      languages: {
        label: "Sprachen",
        title: "Arbeitssprachen",
        items: [
          { name: "Arabisch", level: "Muttersprache", percent: 100 },
          { name: "Französisch", level: "Fließend", percent: 90 },
          { name: "Englisch", level: "Technisch & B2B", percent: 82 },
          { name: "Deutsch", level: "A1 / A2 · Im Ausbau", percent: 35 },
        ],
      },
    },
    contact: {
      eyebrow: "Korrespondenz",
      title: "Verfügbar für Stellen & CAD-Pakete.",
      subtitle:
        "Wenn Sie Blechbaugruppen bereinigen, ISO-128-Zeichnungen abbauen oder Ihr Konstruktionsteam verstärken möchten, schreiben Sie mir direkt.",
      invitation: "Sprechen wir über Ihre Bauteile statt über Folien.",
      locationLabel: "Standort",
      locationValue: "Oran, Algerien (MEZ / UTC+1)",
      availabilityLabel: "Status",
      availabilityValue: "Offen für Festanstellung & Projekte",
      phoneLabel: "Telefon",
      emailLabel: "E-Mail",
      whatsappLabel: "WhatsApp",
      linkedinLabel: "LinkedIn",
      copyEmail: "Kopieren",
      copiedEmail: "Kopiert",
      form: {
        title: "Direktes Anfrageblatt",
        nameLabel: "Name",
        namePlaceholder: "Lukas Meyer",
        orgLabel: "Firma oder Werkstatt",
        orgPlaceholder: "Metallbau Meyer GmbH",
        typeLabel: "Betreff",
        types: [
          "Stelle als CAD-Konstrukteur",
          "Freelance SolidWorks-Paket",
          "Blech / DXF-Vorbereitung",
          "ISO-128-Zeichnungsrückstand",
        ],
        msgLabel: "Kurze Nachricht",
        msgPlaceholder: "Umfang, Termin, Blechstärke oder benötigte Formate (SLDPRT, STEP, DXF, PDF).",
        sendEmail: "Per E-Mail senden",
        sendWhatsapp: "Per WhatsApp senden",
        emailSubjectPrefix: "CAD-Konstruktionsanfrage",
      },
    },
    footer: {
      tagline: "SolidWorks 2026 · Blech-DFM · ISO 128",
      rights: "Alle Renderings, Abwicklungen und Zeichnungen stammen direkt aus SolidWorks.",
      datum: "MMGS · 1. Winkel · ISO 2768-mK",
    },
  },
};
