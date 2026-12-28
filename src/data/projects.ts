import type { LocalizedText } from "./i18n";

export type ProjectCategory = "cnc" | "robotics" | "sheet-metal" | "thermal";
export type ModelKind = "procedural-robot" | "procedural-cabinet" | "stl-mesh";

export interface ProjectComponentNode {
  id: string;
  partNo: string;
  name: LocalizedText;
  material: string;
  defaultVisible?: boolean;
}

export interface ProjectMedia {
  type: "video" | "image";
  src: string;
  poster?: string;
  badge: LocalizedText;
  caption: LocalizedText;
}

export interface ProjectSpec {
  label: LocalizedText;
  value: string;
}

export interface CadProject {
  id: string;
  code: string;
  assemblyFile: string;
  category: ProjectCategory;
  modelKind?: ModelKind;
  stlUrl?: string;
  components: ProjectComponentNode[];
  year: string;
  statusTag: string;
  coverImage: string;
  coverVideo?: string;
  displayMode: string;
  partsCount: string;
  massOrSize: string;
  standard: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
  challenge: LocalizedText;
  dfmHighlights: Record<"en" | "fr" | "de", string[]>;
  deliverables: Record<"en" | "fr" | "de", string[]>;
  specs: ProjectSpec[];
  tags: string[];
  drawingPdfUrl?: string;
  media: ProjectMedia[];
}

export const CAD_PROJECTS: CadProject[] = [
  {
    id: "rigid-3020-ci-cnc-mill",
    code: "CAD-01",
    assemblyFile: "RIGID-3020-CI_Master.SLDASM",
    category: "cnc",
    components: [
      { id: "sa01", partNo: "SA01", name: { en: "Base Frame (Fixed)", fr: "Bâti Fixe", de: "Grundrahmen (Fix)" }, material: "Cast Iron (CI)" },
      { id: "sa02", partNo: "SA02", name: { en: "Y Table Unit", fr: "Unité Table Y", de: "Y-Tischeinheit" }, material: "T-Slot Cast Iron" },
      { id: "sa03", partNo: "SA03", name: { en: "X Saddle Unit", fr: "Chariot X", de: "X-Schlitten" }, material: "Machined Steel" },
      { id: "sa04", partNo: "SA04", name: { en: "Z Spindle Head", fr: "Tête Broche Z", de: "Z-Spindelkopf" }, material: "Steel / Al Clamp" },
      { id: "rails", partNo: "10–12", name: { en: "HGR20 Linear Rails", fr: "Rails HGR20", de: "HGR20-Schienen" }, material: "Hardened Steel" },
      { id: "screws", partNo: "14–16", name: { en: "SFU1605 Ballscrews", fr: "Vis à Billes SFU1605", de: "KGT SFU1605" }, material: "Bearing Steel" },
      { id: "drives", partNo: "19", name: { en: "NEMA 23 Drives", fr: "Moteurs NEMA 23", de: "NEMA-23-Motoren" }, material: "Stepper / Anod." },
      { id: "spindle", partNo: "21", name: { en: "2.2 kW ER20 Spindle", fr: "Broche 2,2 kW ER20", de: "2,2-kW-Spindel ER20" }, material: "Stainless / Cu" },
    ],
    year: "2026",
    statusTag: "3-AXIS CNC MILL",
    coverImage: "/media/cnc-rigid-3020-hero.webp",
    coverVideo: "/media/cnc-rigid-3020-motion.mp4",
    displayMode: "Motion Study · 1080p",
    partsCount: "40 Parts · 4 Sub-Asm",
    massOrSize: "Fixed-Bridge CI",
    standard: "MMGS · Equations",
    title: {
      en: "RIGID-3020-CI 3-Axis Cast-Iron CNC Mill",
      fr: "Fraiseuse CNC 3 Axes RIGID-3020-CI en Fonte",
      de: "RIGID-3020-CI 3-Achs-CNC-Fräse (Gussrahmen)",
    },
    subtitle: {
      en: "Fixed-bridge, moving-table CNC mill architecture with HGR20 guides, SFU1605 ballscrews & 2.2 kW ER20 spindle",
      fr: "Architecture à pont fixe et table mobile avec rails HGR20, vis SFU1605 et broche ER20 2,2 kW",
      de: "Steife Festportal-Bauweise mit beweglichem T-Nutentisch, HGR20-Führungen, SFU1605 & 2,2-kW-ER20-Spindel",
    },
    summary: {
      en: "Modular, equation-driven SolidWorks 2026 master assembly comprising 4 sub-assemblies and 40 part files. Designed around a rigid fixed-bridge cast-iron layout, HGR20 linear guides, SFU1605 ballscrews, rear-mounted Y-axis drive, and a validated 3-axis pocket toolpath motion study.",
      fr: "Assemblage maître modulaire SolidWorks 2026 piloté par équations (4 sous-assemblages, 40 pièces). Architecture fonte à pont fixe avec guidages HGR20, vis à billes SFU1605, moteur Y arrière et étude de mouvement 3 axes validée.",
      de: "Modulare, gleichungsgesteuerte SolidWorks-2026-Hauptbaugruppe aus 4 Unterbaugruppen und 40 Einzelteilen. Mit Festportal-Gussrahmen, HGR20-Linearführungen, SFU1605-Kugelgewindetrieben, rückseitigem Y-Antrieb und 3-Achs-Bewegungsstudie.",
    },
    challenge: {
      en: "Maximize structural stiffness in a compact 3-axis mill concept by choosing a fixed-bridge / moving-table topology instead of a lighter moving gantry — organized into four fully defined sub-assemblies driven by global Equations for rapid scaling and downstream detailing.",
      fr: "Maximiser la rigidité structurelle d'une fraiseuse 3 axes compacte grâce à une architecture à pont fixe / table mobile plutôt qu'un portique mobile, organisée en 4 sous-assemblages totalement contraints et pilotés par équations.",
      de: "Maximale Struktursteifigkeit in einer kompakten 3-Achs-Fräse durch eine Festportal-/Kreuztisch-Topologie statt eines beweglichen Portals — sauber gegliedert in 4 vollständig definierte Unterbaugruppen mit globalen Gleichungen.",
    },
    dfmHighlights: {
      en: [
        "4 modular, fully defined sub-assemblies (SA01_Base_Frame, SA02_Y_Table_Unit, SA03_X_Saddle_Unit, SA04_Z_Spindle_Head) across 40 .SLDPRT files",
        "Linear motion: HGR20 rails (480 mm, 490 mm, 290 mm) paired with HGH20CA carriage blocks",
        "Transmission: SFU1605 ballscrews on X/Y/Z with BK12 fixed / BF12 floating support blocks and D25L30 jaw couplings",
        "Drive & spindle: NEMA 23 steppers on all 3 axes (rear-mounted Y drive) and a 2200W (2.2 kW) ER20 spindle with dedicated split clamp",
        "Structural hardware: Cast-iron bed/columns/bridge, T-slot table, M12 leveling feet, M10×35 and M8×30 SHCS fasteners; Phase 2 planned for CNC vise workholding, ISO 128 drawings & FEA stiffness check",
      ],
      fr: [
        "4 sous-assemblages modulaires totalement contraints (SA01_Base_Frame à SA04_Z_Spindle_Head) totalisant 40 fichiers .SLDPRT",
        "Guidage linéaire : rails HGR20 (480 mm, 490 mm, 290 mm) avec chariots HGH20CA",
        "Transmission : vis à billes SFU1605 sur X/Y/Z, paliers BK12 fixe / BF12 libre et accouplements à mâchoires D25L30",
        "Motorisation & broche : moteurs NEMA 23 (moteur Y arrière) et broche 2200W (2,2 kW) ER20 avec collier fendu dédié",
        "Quincaillerie & suite : bâti fonte, table rainurée en T, pieds M12, vis CHC M10×35 et M8×30 ; Phase 2 prévue : étau CNC, plans ISO 128 et calcul FEA",
      ],
      de: [
        "4 modulare, vollständig definierte Unterbaugruppen (SA01_Base_Frame bis SA04_Z_Spindle_Head) mit 40 .SLDPRT-Dateien",
        "Linearführung: HGR20-Schienen (480 mm, 490 mm, 290 mm) gepaart mit HGH20CA-Wagen",
        "Antriebsstrang: SFU1605-Kugelgewindetriebe (X/Y/Z), BK12-Fest-/BF12-Loslager und D25L30-Klauenkupplungen",
        "Antrieb & Spindel: NEMA-23-Schrittmotoren (Y-Motor hinten) und 2200W (2,2 kW) ER20-Spindel mit Klemmblock",
        "Aufbau & Ausblick: Gussrahmen, T-Nutentisch, M12-Stellfüße, Zylinderschrauben M10×35 & M8×30; Phase 2: CNC-Schraubstock, ISO-128-Zeichnungen & FEA",
      ],
    },
    deliverables: {
      en: [
        "RIGID-3020-CI_Master.SLDASM + 4 modular sub-assemblies",
        "40 parametric .SLDPRT part files (incl. COTS motion hardware)",
        "1080×1080 H.264 3-axis Motion Study showcase video",
        "Orthographic Front/Right elevations & full-envelope stills",
      ],
      fr: [
        "RIGID-3020-CI_Master.SLDASM + 4 sous-assemblages modulaires",
        "40 fichiers pièces .SLDPRT paramétriques",
        "Vidéo Motion Study 3 axes H.264 1080×1080",
        "Planches orthographiques Face/Droite et vues d'enveloppe",
      ],
      de: [
        "RIGID-3020-CI_Master.SLDASM + 4 modulare Unterbaugruppen",
        "40 parametrische .SLDPRT-Bauteildateien",
        "1080×1080 H.264-3-Achs-Bewegungsstudien-Video",
        "Orthografische Front-/Seitenansichten & Hüllkurvenbilder",
      ],
    },
    specs: [
      { label: { en: "Architecture", fr: "Architecture", de: "Bauart" }, value: "Fixed-Bridge · Moving Table" },
      { label: { en: "Assembly Structure", fr: "Structure", de: "Struktur" }, value: "4 Sub-Asm · 40 .SLDPRT" },
      { label: { en: "Linear Guides", fr: "Guidage linéaire", de: "Linearführungen" }, value: "HGR20 (480 / 490 / 290 mm)" },
      { label: { en: "Transmission", fr: "Transmission", de: "Antriebsstrang" }, value: "SFU1605 · BK12/BF12 · D25L30" },
      { label: { en: "Drives & Spindle", fr: "Moteurs & broche", de: "Antriebe & Spindel" }, value: "NEMA 23 · 2.2 kW ER20" },
      { label: { en: "Fastening & Feet", fr: "Fixations & appuis", de: "Befestigung & Füße" }, value: "M12 Feet · M10×35 / M8×30 SHCS" },
    ],
    tags: ["SolidWorks 2026", "CNC Mill", "Fixed-Bridge", "HGR20 / SFU1605", "Motion Study"],
    media: [
      {
        type: "video",
        src: "/media/cnc-rigid-3020-motion.mp4",
        poster: "/media/cnc-rigid-3020-hero.webp",
        badge: { en: "1080×1080 · Motion Study", fr: "1080×1080 · Cinématique", de: "1080×1080 · Bewegung" },
        caption: {
          en: "Centered 1080×1080 3-axis SolidWorks motion study validating pocket toolpath travel inside the master assembly.",
          fr: "Étude cinématique SolidWorks 3 axes (1080×1080) validant le parcours poche dans l'assemblage maître.",
          de: "Zentrierte 1080×1080 3-Achs-Bewegungsstudie zur Prüfung des Taschen-Verfahrwegs in der Hauptbaugruppe.",
        },
      },
      {
        type: "image",
        src: "/media/cnc-rigid-3020-hero.webp",
        badge: { en: "Hero Machining Pose", fr: "Vue Isométrique", de: "Hero-Isometrie" },
        caption: {
          en: "Isometric studio view showing the 2.2 kW ER20 spindle engaging the workpiece pocket over the T-slot table.",
          fr: "Vue isométrique montrant la broche ER20 2,2 kW engagée dans la poche au-dessus de la table en T.",
          de: "Isometrische Studioansicht der 2,2-kW-ER20-Spindel über dem T-Nutentisch.",
        },
      },
      {
        type: "image",
        src: "/media/cnc-rigid-3020-ortho.webp",
        badge: { en: "Front & Right Elevations", fr: "Vues Face & Droite", de: "Front- & Seitenansicht" },
        caption: {
          en: "Orthographic front and right elevations highlighting the rigid bridge column, rear-mounted Y motor, and leveling feet.",
          fr: "Vues orthographiques de face et de droite illustrant la colonne rigide, le moteur Y arrière et les pieds M12.",
          de: "Orthografische Front- und Seitenansicht mit Portalständer, hinterem Y-Motor und M12-Stellfüßen.",
        },
      },
      {
        type: "image",
        src: "/media/cnc-rigid-3020-tree.webp",
        badge: { en: "Feature Tree & Equations", fr: "Arbre & Équations", de: "Feature-Baum" },
        caption: {
          en: "Modular SolidWorks FeatureManager tree showing Equations, fixed SA01_Base_Frame, SA02–SA04, and Mates.",
          fr: "Arbre SolidWorks affichant les équations globales, SA01_Base_Frame fixe, SA02–SA04 et les contraintes.",
          de: "Modularer SolidWorks-FeatureManager mit Gleichungen, fixiertem SA01_Base_Frame, SA02–SA04 und Verknüpfungen.",
        },
      },
      {
        type: "image",
        src: "/media/cnc-rigid-3020-envelope.webp",
        badge: { en: "Full Envelope Pose", fr: "Enveloppe Complète", de: "Verfahrbereich" },
        caption: {
          en: "Opposite travel extreme confirming linear rail clearance across the T-slot table and cast-iron bed.",
          fr: "Fin de course opposée confirmant le dégagement des rails linéaires sur la table en T et le bâti.",
          de: "Gegenüberliegende Endlage zur Prüfung der Linearführungs-Freigängigkeit auf Tisch und Bett.",
        },
      },
    ],
  },
  {
    id: "robot-arm-6dof-v2",
    code: "CAD-02",
    assemblyFile: "RobotArm_6DOF_v2.SLDASM",
    category: "robotics",
    modelKind: "procedural-robot",
    components: [
      { id: "base", partNo: "01", name: { en: "Base Pedestal", fr: "Socle Base", de: "Grundsockel" }, material: "Al 6061-T6" },
      { id: "bearing", partNo: "03", name: { en: "Slewing Bearing", fr: "Couronne", de: "Drehlager" }, material: "100Cr6 Steel" },
      { id: "turret", partNo: "04", name: { en: "Waist Turret", fr: "Tourelle", de: "Drehturm" }, material: "Al 6061-T6" },
      { id: "motors", partNo: "05", name: { en: "NEMA & Servo Drives", fr: "Moteurs NEMA", de: "NEMA-/Servos" }, material: "Anodized / Cu" },
      { id: "lowerArm", partNo: "07", name: { en: "Lower Arm", fr: "Bras Inférieur", de: "Unterarm" }, material: "Al 7075-T6" },
      { id: "upperArm", partNo: "08", name: { en: "Forearm Link", fr: "Avant-bras", de: "Vorderarm" }, material: "Al 7075-T6" },
      { id: "wrist", partNo: "09", name: { en: "Wrist Housing", fr: "Poignet", de: "Handgelenk" }, material: "Machined Steel" },
      { id: "gripper", partNo: "11", name: { en: "4-Bar Gripper", fr: "Pince 4 Barres", de: "4-Bar-Greifer" }, material: "Hard Anodized" },
    ],
    year: "2026",
    statusTag: "KINEMATIC RIG",
    coverImage: "/media/robot-hero.webp",
    coverVideo: "/media/robot-arm-v2.mp4",
    displayMode: "Shaded With Edges",
    partsCount: "15 Parts",
    massOrSize: "6-DOF + 4-Bar",
    standard: "MMGS · STEP",
    title: {
      en: "6-DOF Articulated Industrial Robot Arm",
      fr: "Bras Robotique Industriel Articulé à 6 Axes",
      de: "6-Achs-Industrieroboterarm (Artikuliert)",
    },
    subtitle: {
      en: "Parametric v2 kinematic assembly with dual NEMA/Servo rear drives & parallel 4-bar gripper",
      fr: "Assemblage cinématique v2 avec moteurs NEMA/Servo arrière et pince parallèle 4 barres",
      de: "Parametrische v2-Kinematik mit hinteren NEMA-/Servo-Antrieben & 4-Gelenk-Greifer",
    },
    summary: {
      en: "End-to-end 15-part articulated robot arm featuring machined structural arms, waist slewing bearing, dual rear actuators, protective hub caps, 7 angle-driven kinematic mates, and a Full HD Shaded With Edges motion showcase.",
      fr: "Bras robotique articulé complet de 15 pièces comprenant structure nervurée, couronne d'orientation, actionneurs arrière, capots de moyeux, 7 contraintes angulaires motorisables et animation Full HD Shaded With Edges.",
      de: "Vollständiger 15-teiliger Knickarmroboter mit verrippter Armstruktur, Großwälzlager, hinteren Antrieben, Nabenkappen, 7 winkelgesteuerten Verknüpfungen und Full-HD-Kantenanimation.",
    },
    challenge: {
      en: "Engineered from a conceptual visual reference into a mechanically consistent, parametric SolidWorks 2026 assembly with real joint axes, rear counterweight motor placement, synchronized 4-bar gripper jaws, and clean exploded presentation choreography.",
      fr: "Conçu à partir d'une référence visuelle pour aboutir à un assemblage SolidWorks 2026 mécaniquement cohérent et paramétrique : axes d'articulation réels, moteurs équilibrés à l'arrière, pince parallèle synchronisée et vue éclatée.",
      de: "Von einer visuellen Konzeptvorlage in eine mechanisch konsistente, parametrische SolidWorks-2026-Baugruppe überführt: echte Gelenkachsen, ausbalancierte Antriebslage, synchronisierter Greifer und Explosionsdarstellung.",
    },
    dfmHighlights: {
      en: [
        "15 individually modeled parametric .SLDPRT components (pedestal, slewing bearing, lower/upper arms, wrist housing, hub caps)",
        "7 named kinematic Angle mates (Axis1_Waist through Gripper_Left / Gripper_Right) for live motion control",
        "Synchronized 4-bar linkage parallel jaw gripper with opposing serrated contact pads",
        "Rear-mounted NEMA stepper & large servo actuator arrangement balancing shoulder inertia",
        "Automated SolidWorks VBA macro pipeline generating turntable orbit, exploded sequence & Shaded With Edges video",
      ],
      fr: [
        "15 composants .SLDPRT paramétriques distincts (socle, couronne d'orientation, bras, poignet, capots)",
        "7 contraintes angulaires nommées (Axis1_Waist à Gripper_Left / Gripper_Right) pour pilotage en temps réel",
        "Pince parallèle à mécanisme 4 barres synchronisé avec mors crantés opposés",
        "Architecture d'actionneurs NEMA et servomoteur placés à l'arrière pour équilibrer l'épaule",
        "Chaîne d'automatisation par macros VBA SolidWorks (orbite 160°, vue éclatée et vidéo HD)",
      ],
      de: [
        "15 eigenständig konstruierte parametrische .SLDPRT-Bauteile (Sockel, Lager, Armglieder, Handgelenk, Kappen)",
        "7 benannte Winkelverknüpfungen (Axis1_Waist bis Gripper_Left / Gripper_Right) für Live-Bewegung",
        "Synchronisierter 4-Gelenk-Parallelgreifer mit gegenüberliegenden verzahnten Backen",
        "Hintere NEMA-Schrittmotor- und Servoanordnung zum Ausgleich der Schulterträgheit",
        "Automatisierte SolidWorks-VBA-Makro-Pipeline für Orbits, Explosionssequenz und HD-Video",
      ],
    },
    deliverables: {
      en: [
        "Native RobotArm_6DOF_v2.SLDASM + 15 .SLDPRT",
        "Neutral RobotArm_6DOF_v2.STEP export",
        "Full HD 1080p Shaded With Edges MP4 showcase",
        "Exploded & multi-angle engineering renders",
      ],
      fr: [
        "Assemblage natif RobotArm_6DOF_v2.SLDASM + 15 .SLDPRT",
        "Export neutre RobotArm_6DOF_v2.STEP",
        "Vidéo portfolio Full HD 1080p Shaded With Edges",
        "Rendus multi-angles et vue éclatée",
      ],
      de: [
        "Nativbaugruppe RobotArm_6DOF_v2.SLDASM + 15 .SLDPRT",
        "Neutralexport RobotArm_6DOF_v2.STEP",
        "Full-HD-1080p-Showreel (Shaded With Edges)",
        "Explosions- und Mehrwinkel-Renderings",
      ],
    },
    specs: [
      { label: { en: "Degrees of Freedom", fr: "Degrés de liberté", de: "Freiheitsgrade" }, value: "6-DOF + Parallel Gripper" },
      { label: { en: "Unique CAD Parts", fr: "Pièces CAO uniques", de: "Eindeutige CAD-Teile" }, value: "15 .SLDPRT" },
      { label: { en: "Kinematic Mates", fr: "Contraintes cinématiques", de: "Kinematik-Verknüpfungen" }, value: "7 Named Angle Mates" },
      { label: { en: "Gripper Mechanism", fr: "Mécanisme de pince", de: "Greifermechanik" }, value: "4-Bar Parallel Linkage" },
      { label: { en: "Neutral Exchange", fr: "Format d'échange", de: "Austauschformat" }, value: "STEP (2.23 MB)" },
      { label: { en: "Display Mode", fr: "Mode d'affichage", de: "Darstellungsmodus" }, value: "Shaded With Edges · 1080p" },
    ],
    tags: ["6-DOF Kinematics", "Mate Controller", "STEP Export", "VBA Automation"],
    media: [
      {
        type: "video",
        src: "/media/robot-arm-v2.mp4",
        poster: "/media/robot-hero.webp",
        badge: { en: "1080p · Shaded With Edges", fr: "1080p · Arêtes ombrées", de: "1080p · Kantenansicht" },
        caption: {
          en: "Hero stance, wrist & 4-bar gripper articulation, 160° rear-drive orbit, and exploded assembly sequence.",
          fr: "Posture principale, articulation poignet/pince 4 barres, orbite arrière 160° et séquence éclatée.",
          de: "Hero-Position, Handgelenk- & Greiferbewegung, 160°-Heckorbit und Explosionssequenz.",
        },
      },
      {
        type: "image",
        src: "/media/robot-hero.webp",
        badge: { en: "Hero Isometric", fr: "Vue Isométrique", de: "Hero-Isometrie" },
        caption: {
          en: "Assembled 6-axis industrial robot arm showing base pedestal, slewing bearing, and arm silhouette.",
          fr: "Bras assemblé montrant le socle, la couronne d'orientation et la cinématique complète.",
          de: "Montierter 6-Achs-Roboterarm mit Sockel, Drehlager und vollständiger Armgeometrie.",
        },
      },
      {
        type: "image",
        src: "/media/robot-rear.webp",
        badge: { en: "Rear Orbit", fr: "Vue Arrière", de: "Rückansicht" },
        caption: {
          en: "Rear drive layout revealing black NEMA steppers, large servo actuators, and counterweight geometry.",
          fr: "Implantation arrière révélant les moteurs NEMA noirs, servomoteurs et équilibrage.",
          de: "Rückseitiges Antriebskonzept mit schwarzen NEMA-Motoren und Servos.",
        },
      },
      {
        type: "image",
        src: "/media/robot-side.webp",
        badge: { en: "Profile View", fr: "Vue de Profil", de: "Seitenansicht" },
        caption: {
          en: "Front-side profile validating joint alignment, shoulder hub caps, and gripper jaw parallelism.",
          fr: "Profil latéral validant l'alignement des axes, capots d'épaule et parallélisme de la pince.",
          de: "Seitenprofil zur Prüfung der Achsflucht, Schulterkappen und Greiferparallelität.",
        },
      },
      {
        type: "image",
        src: "/media/robot-exploded.webp",
        badge: { en: "Exploded View", fr: "Vue Éclatée", de: "Explosionsansicht" },
        caption: {
          en: "Exploded sub-assemblies illustrating fastener zones, drive hubs, wrist actuator, and gripper links.",
          fr: "Vue éclatée illustrant les moyeux, actionneurs de poignet et biellettes de pince.",
          de: "Explodierte Baugruppe zur Darstellung von Naben, Antrieben und Greifergestänge.",
        },
      },
    ],
  },
  {
    id: "ip65-control-cabinet",
    code: "CAD-03",
    assemblyFile: "ECC-000-ASM.SLDASM",
    category: "sheet-metal",
    modelKind: "procedural-cabinet",
    components: [
      { id: "body", partNo: "101", name: { en: "Enclosure Body", fr: "Corps Armoire", de: "Schrankkorpus" }, material: "1.5 mm DC01" },
      { id: "door", partNo: "201", name: { en: "Flush Hinged Door", fr: "Porte Affleurante", de: "Flächenbünd. Tür" }, material: "1.5 mm DC01" },
      { id: "mplate", partNo: "301", name: { en: "Galvanized M-Plate", fr: "Platine Galva", de: "Montageplatte" }, material: "2.0 mm DX51D" },
      { id: "gasket", partNo: "406", name: { en: "2K PU FIPFG Gasket", fr: "Joint PU 2K", de: "2K-PU-Dichtung" }, material: "Closed-Cell PU" },
      { id: "latches", partNo: "402", name: { en: "Compression Latches", fr: "Verrous Compr.", de: "Spannverschlüsse" }, material: "AISI 304 / EPDM" },
      { id: "gland", partNo: "202", name: { en: "Cable Gland Plate", fr: "Plaque Câbles", de: "Kabeleinführung" }, material: "1.5 mm DC01" },
      { id: "brackets", partNo: "401", name: { en: "Wall-Mount Brackets", fr: "Pattes Murales", de: "Wandhalter" }, material: "3.0 mm S235JR" },
    ],
    year: "2026",
    statusTag: "SHEET METAL DFM",
    coverImage: "/media/ip65-hero.webp",
    displayMode: "Sheet Metal · IP65",
    partsCount: "29 Components",
    massOrSize: "30.436 kg",
    standard: "IEC 60529 · ISO 128",
    title: {
      en: "Industrial IP65 / IK10 Control Cabinet",
      fr: "Armoire de Commande Industrielle IP65 / IK10",
      de: "Industrie-Schaltschrank IP65 / IK10 (Blech)",
    },
    subtitle: {
      en: "800×600×300 mm sheet metal enclosure engineered for fiber laser cutting, CNC press brake & TIG",
      fr: "Enveloppe tôlerie 800×600×300 mm conçue pour découpe laser fibre, pliage CNC et soudage TIG",
      de: "800×600×300 mm Blechgehäuse für Faserlaserschneiden, CNC-Abkantpresse & WIG-Schweißen",
    },
    summary: {
      en: "Production-grade wall-mounted electrical enclosure built on a Hybrid Master Skeleton architecture. Verified at 30.436 kg with zero interferences, integral triple-bend rain gutter, 2K PU FIPFG gasket, PEM clinching hardware, 1:1 DXF flat patterns, and ISO First-Angle drawings.",
      fr: "Armoire murale industrielle fondée sur un squelette maître hybride. Masse vérifiée à 30,436 kg sans interférence, gouttière triple pli intégrée, joint PU 2K comprimé à 4,0 mm, inserts PEM, DXF 1:1 et dossier de plans ISO.",
      de: "Serienreifes Wandgehäuse auf Basis einer hybriden Master-Skelett-Architektur. Geprüfte Masse 30,436 kg ohne Kollision, integrierte Regenrinne, 2K-PU-Dichtung, PEM-Befestiger, 1:1-DXF-Abwicklungen und ISO-Zeichnungen.",
    },
    challenge: {
      en: "Eliminate expensive progressive stamping dies and secondary bolted drip rails by designing strictly for soft-tooled European air bending (V12 / V16 / V24), unified 1.5 mm DC01 sheet stock, and continuous IP65/IK10 weather sealing.",
      fr: "Supprimer les outillages d'emboutissage coûteux et les rails rapportés en concevant exclusivement pour le pliage à l'air standard (V12 / V16 / V24), un stock unifié de tôle DC01 1,5 mm et une étanchéité IP65/IK10 continue.",
      de: "Vermeidung teurer Folgeverbundwerkzeuge und angeschraubter Regenleisten durch konsequente Auslegung für europäisches Luftbiegen (V12 / V16 / V24), einheitliches 1,5-mm-DC01-Blech und durchgängige IP65/IK10-Dichtung.",
    },
    dfmHighlights: {
      en: [
        "Integral triple-bend folded rain gutter with open hem eliminating sharp edges & 1 extra BOM SKU",
        "~30% mounting plate mass reduction: folded 2.0 mm DX51D+Z275 galvanized (6.74 kg) vs. flat 3.0 mm (9.41 kg)",
        "Strict press-brake rules: Rᵢ = t, K = 0.42 (AISI 304: 0.44), V12/V16/V24 dies, Normal Cut & 0.20 mm TIG corners",
        "PEM self-clinching nuts/studs (zero direct-tapped thin sheet) + 4× M6 bare-metal masked PE earthing studs",
        "Verified SolidWorks CreateMassProperty2: 30.436 kg, 0 clashes across 29 components, 4.0 mm gasket gap",
      ],
      fr: [
        "Gouttière de pluie intégrée à triple pli avec ourlet lisse supprimant arêtes vives et pièce additionnelle",
        "Gain de ~30% sur la platine : tôle galvanisée 2,0 mm pliée (6,74 kg) au lieu de 3,0 mm plate (9,41 kg)",
        "Règles strictes de pliage : Rᵢ = t, K = 0,42 (Inox 304 : 0,44), matrices V12/V16/V24, coins TIG 0,20 mm",
        "Inserts sertis PEM (zéro taraudage en tôle fine) + 4 goujons de terre M6 masqués au thermolaquage",
        "Audit massique SolidWorks : 30,436 kg, 0 interférence sur 29 composants, compression joint 4,0 mm",
      ],
      de: [
        "Integrierte dreifach gekantete Regenrinne mit Umschlag ohne scharfe Kanten & ohne Zusatzbauteil",
        "Ca. 30 % Gewichtsersparnis an der Montageplatte: 2,0 mm DX51D+Z275 gekantet (6,74 kg) statt 3,0 mm flach (9,41 kg)",
        "Strikte Abkantregeln: Rᵢ = t, K = 0,42 (1.4301: 0,44), V12/V16/V24, Normalschnitt & 0,20-mm-WIG-Ecken",
        "PEM-Einpressbefestiger (kein direktes Gewindeschneiden) + 4× M6-PE-Erdungsbolzen mit Maskiervorgabe",
        "Geprüfte SolidWorks-Masse: 30,436 kg, 0 Kollisionen über 29 Bauteile, 4,0-mm-Dichtungsspalt",
      ],
    },
    deliverables: {
      en: [
        "ECC-000-ASM.SLDASM + Master Skeleton + 10 .SLDPRT",
        "4× laser-ready 1:1 DXF flat patterns",
        "ISO First-Angle PDF drawing pack & live BOM",
        "Custom Excel Sheet Metal Gauge Table (K = 0.42)",
      ],
      fr: [
        "ECC-000-ASM.SLDASM + Squelette Maître + 10 .SLDPRT",
        "4× développés DXF 1:1 prêts pour découpe laser",
        "Plans PDF ISO 1er dièdre & nomenclature live",
        "Table de pliage Excel personnalisée (K = 0,42)",
      ],
      de: [
        "ECC-000-ASM.SLDASM + Master-Skelett + 10 .SLDPRT",
        "4× laserfertige 1:1-DXF-Abwicklungen",
        "ISO-PDF-Zeichnungssatz & Stückliste (BOM)",
        "Benutzerdefinierte Biegetabelle (K = 0,42)",
      ],
    },
    specs: [
      { label: { en: "External Envelope", fr: "Encombrement ext.", de: "Außenmaße (H×B×T)" }, value: "800 × 600 × 300 mm" },
      { label: { en: "Protection Rating", fr: "Indice protection", de: "Schutzart / Stoßfestigkeit" }, value: "IP65 / IK10 (20 J)" },
      { label: { en: "Verified Total Mass", fr: "Masse vérifiée", de: "Geprüfte Gesamtmasse" }, value: "30.436 kg (29 pcs)" },
      { label: { en: "Primary Sheet Stock", fr: "Tôle principale", de: "Hauptwerkstoff" }, value: "1.5 mm DC01 (K = 0.42)" },
      { label: { en: "Mounting Plate", fr: "Platine montage", de: "Montageplatte" }, value: "2.0 mm DX51D+Z275 (6.74 kg)" },
      { label: { en: "Clash Audit", fr: "Contrôle collisions", de: "Kollisionsprüfung" }, value: "0 Interferences · 28 Mates" },
    ],
    tags: ["Sheet Metal", "Laser / DXF", "IP65 / IK10", "PEM Hardware", "ISO 128"],
    drawingPdfUrl: "/docs/ECC-000-ASM-ISO.pdf",
    media: [
      {
        type: "image",
        src: "/media/ip65-hero.webp",
        badge: { en: "Hero Closed", fr: "Fermé · Isométrique", de: "Geschlossen · Iso" },
        caption: {
          en: "Closed IP65 cabinet envelope (600×800×300 mm) with dual compression latches and bottom gland plate.",
          fr: "Armoire IP65 fermée avec 2 verrous à compression et plaque passe-câbles inférieure.",
          de: "Geschlossener IP65-Schrank mit zwei Kompressionsverschlüssen und Boden-Kabelplatte.",
        },
      },
      {
        type: "image",
        src: "/media/ip65-exploded.webp",
        badge: { en: "Exploded BOM", fr: "Vue Éclatée", de: "Explosionsansicht" },
        caption: {
          en: "Full 29-component exploded view separating body, door, PU gasket, mounting plate, standoffs, hinges & PEM nuts.",
          fr: "Vue éclatée des 29 composants : corps, porte, joint PU, platine, entretoises, charnières et inserts PEM.",
          de: "29-teilige Explosionsansicht: Korpus, Tür, PU-Dichtung, Montageplatte, Bolzen, Scharniere & PEM-Muttern.",
        },
      },
      {
        type: "image",
        src: "/media/ip65-interior.webp",
        badge: { en: "Open Door", fr: "Intérieur Ouvert", de: "Innenansicht" },
        caption: {
          en: "Open-door interior detailing the folded galvanized mounting plate, 25 mm standoffs, and integral rain gutter.",
          fr: "Intérieur ouvert révélant la platine galvanisée pliée, entretoises 25 mm et gouttière de pluie.",
          de: "Geöffnete Innenansicht mit gekanteter verzinkter Montageplatte, 25-mm-Bolzen und Regenrinne.",
        },
      },
      {
        type: "image",
        src: "/media/ip65-flat-body.webp",
        badge: { en: "Flat · Body DXF", fr: "Déplié · Corps", de: "Abwicklung · Korpus" },
        caption: {
          en: "ECC-101-BODY flat pattern (1246.1 × 1446.1 × 1.5 mm) ready for CNC fiber laser cutting & V12 bending.",
          fr: "Développé à plat ECC-101-BODY (1246,1 × 1446,1 × 1,5 mm) prêt pour laser et pliage V12.",
          de: "Abwicklung ECC-101-BODY (1246,1 × 1446,1 × 1,5 mm) für Faserlaser & V12-Abkantpresse.",
        },
      },
      {
        type: "image",
        src: "/media/ip65-flat-mplate.webp",
        badge: { en: "Flat · M-Plate", fr: "Déplié · Platine", de: "Abwicklung · Platte" },
        caption: {
          en: "ECC-301-MPLATE flat pattern (562.9 × 762.9 × 2.0 mm) with unwelded 45° corner relief notches.",
          fr: "Développé ECC-301-MPLATE (562,9 × 762,9 × 2,0 mm) avec grugeages d'angle à 45° sans soudure.",
          de: "Abwicklung ECC-301-MPLATE (562,9 × 762,9 × 2,0 mm) mit schweißfreien 45°-Eckausschnitten.",
        },
      },
    ],
  },
  {
    id: "stirling-gamma-horizontal",
    code: "CAD-04",
    assemblyFile: "GammaStirling_Horizontal.SLDASM",
    category: "thermal",
    modelKind: "stl-mesh",
    stlUrl: "/models/stirling-horizontal.stl",
    components: [
      { id: "base", partNo: "H01", name: { en: "Base Plate", fr: "Plaque de Base", de: "Grundplatte" }, material: "PETG / Steel" },
      { id: "pedestal", partNo: "H02", name: { en: "Bearing Pedestal", fr: "Palier Support", de: "Lagerbock" }, material: "PETG-CF" },
      { id: "hotCap", partNo: "H04", name: { en: "Hot Collector Cap", fr: "Cylindre Chaud", de: "Heißkollektor" }, material: "Brass / Steel" },
      { id: "barrier", partNo: "H05", name: { en: "Thermal Barrier", fr: "Barrière Therm.", de: "Thermobarriere" }, material: "Inox 304" },
      { id: "coldEx", partNo: "H07", name: { en: "Cold Exchanger", fr: "Échangeur Froid", de: "Kaltwärmetauscher" }, material: "Al 6061 Fins" },
      { id: "piston", partNo: "H11", name: { en: "Power Piston", fr: "Piston Moteur", de: "Arbeitskolben" }, material: "PETG / Bronze" },
      { id: "crank", partNo: "H15", name: { en: "Crankshaft", fr: "Vilebrequin", de: "Kurbelwelle" }, material: "C45 Steel" },
      { id: "flywheel", partNo: "H16", name: { en: "Flywheel", fr: "Volant d'Inertie", de: "Schwungrad" }, material: "Cast Steel" },
    ],
    year: "2026",
    statusTag: "FULL ISO PACKAGE",
    coverImage: "/media/stirling-h-01.webp",
    coverVideo: "/media/stirling-horizontal.mp4",
    displayMode: "360° Real-Time Orbit",
    partsCount: "16 Parts",
    massOrSize: "Low-Cost Ind.",
    standard: "ISO 128 · Section A-A",
    title: {
      en: "Horizontal Industrial Gamma Stirling Engine",
      fr: "Moteur Stirling Gamma Horizontal Industriel",
      de: "Horizontaler Industrie-Gamma-Stirlingmotor",
    },
    subtitle: {
      en: "Low-cost functional redesign with 16 ISO part drawings, Section A-A & smooth 360° showcase",
      fr: "Architecture industrielle économique avec 16 plans ISO, coupe A-A et orbite 360° fluide",
      de: "Kostengünstiges Industriedesign mit 16 ISO-Teilzeichnungen, Schnitt A-A & 360°-Orbit",
    },
    summary: {
      en: "Second-generation horizontal Gamma Stirling engine engineered for low-cost workshop manufacturability. Features dedicated thermal barrier, finned cold heat exchanger, transfer manifold, full 16-part ISO 128 drawing package, and a jitter-free 360° real-time orbit animation.",
      fr: "Moteur Stirling Gamma horizontal de deuxième génération optimisé pour une fabrication économique. Barrière thermique dédiée, échangeur froid à ailettes, collecteur de transfert, dossier complet de 16 plans ISO 128 et animation 360° sans vibration.",
      de: "Horizontaler Gamma-Stirlingmotor der zweiten Generation, optimiert für günstige Werkstattfertigung. Mit thermischer Barriere, Rippen-Kaltwärmetauscher, Überströmkanal, 16 ISO-128-Zeichnungen und ruckfreiem 360°-Orbit.",
    },
    challenge: {
      en: "Transition from an academic L-type prototype to a rigid, horizontal industrial architecture with separated hot/cold zones, serviceable bearing pedestals, simplified machining envelopes, and zero camera jitter in the 360° SolidWorks animation.",
      fr: "Passer du prototype académique en L à une architecture horizontale rigide avec zones chaude/froide isolées, paliers démontables, usinages simplifiés et une orbite SolidWorks 360° analytiquement stabilisée.",
      de: "Weiterentwicklung vom akademischen L-Prototyp zur steifen Horizontal-Architektur mit getrennten Heiß-/Kaltzonen, wartungsfreundlichen Lagerböcken und analytisch stabilisiertem 360°-SolidWorks-Orbit.",
    },
    dfmHighlights: {
      en: [
        "16 individually documented parts (H01_BasePlate through H16_Flywheel) with native ISO PDF definition drawings",
        "Dedicated thermal barrier sleeve isolating the hot collector cap from the finned cold heat exchanger",
        "Horizontal Section A-A verifying internal piston clearances, manifold volume, and displacer stroke",
        "Analytical matrix-locked 360° orbit camera (120 frames, 3° step) eliminating viewport zoom-to-fit jitter",
        "Bilingual assembly & technical documentation package prepared for workshop prototyping",
      ],
      fr: [
        "16 pièces documentées individuellement (H01_BasePlate à H16_Flywheel) avec plans de définition ISO PDF",
        "Barrière thermique dédiée isolant le collecteur chaud de l'échangeur froid à ailettes",
        "Coupe horizontale A-A validant les jeux internes, le volume mort du collecteur et la course",
        "Caméra d'orbite 360° verrouillée analytiquement (120 images, pas de 3°) éliminant toute secousse",
        "Guide pratique de montage bilingue (FR/AR) et rapport final pour prototypage atelier",
      ],
      de: [
        "16 einzeln dokumentierte Bauteile (H01_BasePlate bis H16_Flywheel) mit nativen ISO-PDF-Zeichnungen",
        "Separate thermische Barriere zwischen Heißkollektor und verripptem Kaltwärmetauscher",
        "Horizontalschnitt A-A zur Prüfung der Innenspiele, Kanalvolumina und Verdrängerkolbenhub",
        "Analytisch fixierte 360°-Orbitkamera (120 Frames, 3°-Schritt) ohne Zoom-to-Fit-Ruckeln",
        "Vollständige Montageanleitung und technisches Dossier für den Werkstattaufbau",
      ],
    },
    deliverables: {
      en: [
        "Complete ISO 128 dossier (16 part PDFs + GA + Section A-A)",
        "1080p 24 FPS jitter-free 360° showcase MP4",
        "Practical workshop assembly guide (FR / AR)",
        "Final engineering report PDF",
      ],
      fr: [
        "Dossier ISO 128 complet (16 plans PDF + ensemble + coupe A-A)",
        "Vidéo vitrine 1080p 24 FPS avec orbite 360° fluide",
        "Guide pratique de montage atelier (FR / AR)",
        "Rapport final d'ingénierie PDF",
      ],
      de: [
        "Komplettes ISO-128-Dossier (16 Teil-PDFs + GA + Schnitt A-A)",
        "1080p-24-FPS-Showreel mit flüssigem 360°-Orbit",
        "Praktische Montageanleitung (FR / AR)",
        "Technischer Abschlussbericht (PDF)",
      ],
    },
    specs: [
      { label: { en: "Engine Architecture", fr: "Architecture", de: "Bauart" }, value: "Horizontal Gamma (γ)" },
      { label: { en: "Documented Parts", fr: "Pièces documentées", de: "Dokumentierte Teile" }, value: "16 (H01 – H16)" },
      { label: { en: "Drawing Package", fr: "Dossier de plans", de: "Zeichnungssatz" }, value: "ISO 128 + Section A-A" },
      { label: { en: "Thermal Separation", fr: "Isolation thermique", de: "Wärmetrennung" }, value: "Dedicated Barrier Sleeve" },
      { label: { en: "Showcase Video", fr: "Vidéo vitrine", de: "Präsentationsvideo" }, value: "1080p · 24 FPS · 360°" },
      { label: { en: "Target Process", fr: "Fabrication visée", de: "Fertigungsverfahren" }, value: "Low-Cost Machining / FDM" },
    ],
    tags: ["Gamma Stirling", "16 ISO Drawings", "Section A-A", "360° Animation"],
    drawingPdfUrl: "/docs/Stirling-Horizontal-ISO.pdf",
    media: [
      {
        type: "video",
        src: "/media/stirling-horizontal.mp4",
        poster: "/media/stirling-h-01.webp",
        badge: { en: "1080p · 360° Orbit", fr: "1080p · Orbite 360°", de: "1080p · 360°-Orbit" },
        caption: {
          en: "Full HD LinkedIn showcase featuring analytically stabilized 360° real-time orbit around the assembled engine.",
          fr: "Vidéo Full HD avec rotation 360° analytiquement stabilisée autour du moteur assemblé.",
          de: "Full-HD-Präsentation mit analytisch stabilisiertem 360°-Echtzeit-Orbit.",
        },
      },
      {
        type: "image",
        src: "/media/stirling-h-01.webp",
        badge: { en: "Showcase Frame 01", fr: "Vue Showcase 01", de: "Ansicht 01" },
        caption: {
          en: "Key frame extracted from the Full HD SolidWorks presentation video.",
          fr: "Image clé extraite de la vidéo de présentation SolidWorks Full HD.",
          de: "Schlüsselbild aus dem Full-HD-SolidWorks-Präsentationsvideo.",
        },
      },
      {
        type: "image",
        src: "/media/stirling-h-02.webp",
        badge: { en: "Showcase Frame 02", fr: "Vue Showcase 02", de: "Ansicht 02" },
        caption: {
          en: "Mid-sequence mechanism detail showing horizontal linkage and cooling fin array.",
          fr: "Détail en cours de séquence montrant la cinématique horizontale et les ailettes.",
          de: "Detailansicht des horizontalen Triebwerks und der Kühlrippen.",
        },
      },
      {
        type: "image",
        src: "/media/stirling-h-03.webp",
        badge: { en: "Showcase Frame 03", fr: "Vue Showcase 03", de: "Ansicht 03" },
        caption: {
          en: "Smooth 360° orbit frame highlighting flywheel side and rear bearing support.",
          fr: "Image de l'orbite 360° mettant en valeur le volant d'inertie et le palier arrière.",
          de: "360°-Orbit-Ansicht von Schwungrad und hinterer Lagerung.",
        },
      },
    ],
  },
  {
    id: "stirling-gamma-ltype",
    code: "CAD-05",
    assemblyFile: "Assemblage_Moteur_Stirling.SLDASM",
    category: "thermal",
    modelKind: "stl-mesh",
    stlUrl: "/models/stirling-gamma.stl",
    components: [
      { id: "frame", partNo: "01", name: { en: "L-Frame Base", fr: "Bâti en L", de: "L-Rahmen" }, material: "PETG / Anodized" },
      { id: "pyrex", partNo: "02", name: { en: "Pyrex Hot Tube", fr: "Tube Pyrex Ø32", de: "Pyrex-Heißrohr" }, material: "Borosilicate" },
      { id: "displacer", partNo: "04", name: { en: "Hollow Displacer", fr: "Déplaceur Creux", de: "Hohlverdränger" }, material: "Thin-Wall Al" },
      { id: "coldEx", partNo: "05", name: { en: "10-Fin Exchanger", fr: "Échangeur 10 Ail.", de: "10-Rippen-Kühler" }, material: "Al 6061" },
      { id: "piston", partNo: "09", name: { en: "Power Piston", fr: "Piston Moteur", de: "Arbeitskolben" }, material: "PETG / Graphite" },
      { id: "crank", partNo: "10", name: { en: "Crankshaft", fr: "Vilebrequin", de: "Kurbelwelle" }, material: "Steel Ø8" },
      { id: "flywheel", partNo: "11", name: { en: "M8-Weighted Wheel", fr: "Volant M8 Ø130", de: "M8-Schwungrad" }, material: "PETG + 36× M8" },
    ],
    year: "2026",
    statusTag: "THERMO + CAD AUDIT",
    coverImage: "/media/stirling-c-closeup.webp",
    coverVideo: "/media/stirling-gamma.mp4",
    displayMode: "Transparent Cutaway",
    partsCount: "13 Parts + Bearings",
    massOrSize: "1.441 kg",
    standard: "Schmidt · ISO 128",
    title: {
      en: "L-Type Gamma Stirling Heat-Recovery Engine",
      fr: "Moteur Stirling Gamma en L (Récupération Thermique)",
      de: "L-Typ Gamma-Stirlingmotor (Wärmerückgewinnung)",
    },
    subtitle: {
      en: "Academic Promo 2026 engine with natural 90° phase shift, Pyrex Ø32 mm tube & 360° clash audit",
      fr: "Mini-projet Promo 2026 avec déphasage naturel 90°, tube Pyrex Ø32 mm et audit 360°",
      de: "Promo-2026-Motor mit natürlicher 90°-Phasenverschiebung, Ø32-mm-Pyrexrohr & 360°-Prüfung",
    },
    summary: {
      en: "Complete thermodynamic, mechanical, and additive-manufacturing design of a waste-heat recovery Stirling engine (200 °C / 40 °C). Orthogonal L-layout delivers a natural 90° phase shift on a single crankpin, verified at 0.000000 mm³ interference across a full 360° crank rotation.",
      fr: "Conception complète (thermodynamique, mécanique et impression 3D hybride) d'un moteur Stirling de récupération de chaleur (200 °C / 40 °C). L'architecture en L produit un déphasage naturel de 90° sur un maneton unique, vérifié à 0,000000 mm³ d'interférence sur 360°.",
      de: "Komplette thermodynamische, mechanische und additive Auslegung eines Abwärme-Stirlingmotors (200 °C / 40 °C). Die orthogonale L-Anordnung erzeugt automatisch 90° Phasenverschiebung auf einem Hubzapfen — geprüft mit 0,000000 mm³ Kollision über 360°.",
    },
    challenge: {
      en: "Balance Schmidt-cycle performance, thermal isolation between the Pyrex hot zone and PETG power cylinder, FDM diametral clearance (0.20 mm), and flywheel energy smoothness (δ < 5%) using affordable off-the-shelf bearings and M8 hex nuts.",
      fr: "Concilier le cycle de Schmidt, le découplage thermique entre le tube Pyrex chaud et le cylindre PETG, le jeu diamétral FDM (0,20 mm) et l'irrégularité du volant d'inertie (δ < 5%) avec des roulements standards et écrous M8.",
      de: "Abstimmung von Schmidt-Zyklus, thermischer Trennung zwischen Pyrex-Heißzone und PETG-Zylinder, FDM-Spiel (0,20 mm) sowie Schwungrad-Ungleichförmigkeit (δ < 5 %) mit Standardlagern und M8-Muttern.",
    },
    dfmHighlights: {
      en: [
        "Natural 90° thermodynamic phase shift via orthogonal L-architecture on a single r = 10 mm crankpin",
        "Schmidt isothermal sizing (200 °C / 40 °C): Wᵢₙd = 136.32 mJ/cycle, Δp = 52.96 kPa, Pᵢₙd = 1.022 W @ 450 rpm",
        "10-fin aluminum heat exchanger delivering 9.41 W dissipation (×1.65 margin, η_f = 99.55%)",
        "Ø130 mm flywheel weighted with 36× M8 steel nuts: J = 989.7 kg·mm², speed fluctuation δ = 3.41% < 5%",
        "TDC/BDC transparent verification proving 2.00 mm axial safety clearance & 0.000000 mm³ interference",
      ],
      fr: [
        "Déphasage thermodynamique naturel de 90° par géométrie orthogonale en L sur maneton unique (r = 10 mm)",
        "Modèle de Schmidt (200 °C / 40 °C) : Wᵢₙd = 136,32 mJ/cycle, Δp = 52,96 kPa, Pᵢₙd = 1,022 W à 450 tr/min",
        "Échangeur aluminium à 10 ailettes : dissipation 9,41 W (marge ×1,65, rendement η_f = 99,55%)",
        "Volant Ø130 mm lesté par 36 écrous M8 : J = 989,7 kg·mm², irrégularité δ = 3,41% < 5%",
        "Vérifications transparentes PMH/PMB confirmant 2,00 mm de marge et 0,000000 mm³ d'interférence",
      ],
      de: [
        "Natürliche 90°-Phasenverschiebung durch orthogonale L-Geometrie auf einzelnem Hubzapfen (r = 10 mm)",
        "Schmidt-Zyklus (200 °C / 40 °C): Wᵢₙd = 136,32 mJ/Zyklus, Δp = 52,96 kPa, Pᵢₙd = 1,022 W bei 450 U/min",
        "10-Rippen-Alu-Wärmetauscher mit 9,41 W Kühlleistung (Sicherheitsfaktor ×1,65, η_f = 99,55 %)",
        "Ø130-mm-Schwungrad mit 36× M8-Muttern: J = 989,7 kg·mm², Ungleichförmigkeit δ = 3,41 % < 5 %",
        "Transparente OT/UT-Prüfung mit 2,00 mm Sicherheitsabstand und 0,000000 mm³ Kollision",
      ],
    },
    deliverables: {
      en: [
        "Assemblage_Moteur_Stirling.SLDASM + 13 .SLDPRT",
        "ISO 128 A3 General Assembly PDF & BOM",
        "Full thermodynamic & metrological audit report",
        "Hybrid FDM/metal assembly guide",
      ],
      fr: [
        "Assemblage_Moteur_Stirling.SLDASM + 13 .SLDPRT",
        "Plan d'ensemble ISO 128 A3 PDF & nomenclature",
        "Rapport d'audit thermodynamique et métrologique",
        "Guide pratique de montage hybride FDM/métal",
      ],
      de: [
        "Assemblage_Moteur_Stirling.SLDASM + 13 .SLDPRT",
        "ISO-128-A3-Gesamtzeichnung (PDF) & Stückliste",
        "Thermodynamischer & messtechnischer Prüfbericht",
        "Montageleitfaden für Hybrid-FDM-/Metallaufbau",
      ],
    },
    specs: [
      { label: { en: "Displacer / Power Bore", fr: "Alésages déplaceur / moteur", de: "Verdränger- / Arbeitsbohrung" }, value: "Ø28.0 / Ø22.0 mm" },
      { label: { en: "Stroke & Phase Shift", fr: "Course & déphasage", de: "Hub & Phasenwinkel" }, value: "20.0 mm · 90° Natural" },
      { label: { en: "Indicated Work (Schmidt)", fr: "Travail indiqué", de: "Indizierte Arbeit" }, value: "136.32 mJ/cycle" },
      { label: { en: "Flywheel Inertia", fr: "Inertie du volant", de: "Schwungradträgheit" }, value: "989.7 kg·mm² (δ = 3.41%)" },
      { label: { en: "Mass (incl. 36× M8)", fr: "Masse (avec 36× M8)", de: "Masse (inkl. 36× M8)" }, value: "1,441.45 g" },
      { label: { en: "Dynamic Clash Audit", fr: "Contrôle 360°", de: "360°-Kollisionsprüfung" }, value: "0.000000 mm³" },
    ],
    tags: ["Schmidt Cycle", "Pyrex Ø32", "608-2RS Bearings", "FDM Hybrid", "ISO 128"],
    drawingPdfUrl: "/docs/Stirling-Gamma-ISO.pdf",
    media: [
      {
        type: "video",
        src: "/media/stirling-gamma.mp4",
        poster: "/media/stirling-c-closeup.webp",
        badge: { en: "Motion Video", fr: "Vidéo Cinématique", de: "Bewegungsvideo" },
        caption: {
          en: "Final SolidWorks kinematic presentation demonstrating 90° out-of-phase displacer and power piston motion.",
          fr: "Présentation cinématique finale montrant le déphasage de 90° entre déplaceur et piston moteur.",
          de: "Finale kinematische Präsentation der 90°-phasenversetzten Kolbenbewegung.",
        },
      },
      {
        type: "image",
        src: "/media/stirling-c-closeup.webp",
        badge: { en: "Cutaway Close-Up", fr: "Gros Plan Coupe", de: "Schnitt-Detail" },
        caption: {
          en: "Transparent cylinder close-up confirming crankpin linkage, piston clearance, and cooling fin stack.",
          fr: "Gros plan transparent confirmant l'embiellage, le jeu piston et les 10 ailettes de refroidissement.",
          de: "Transparente Nahaufnahme von Kurbeltrieb, Kolbenspiel und Kühlrippenpaket.",
        },
      },
      {
        type: "image",
        src: "/media/stirling-c-tdc.webp",
        badge: { en: "TDC Check (90°)", fr: "Contrôle PMH (90°)", de: "OT-Prüfung (90°)" },
        caption: {
          en: "Top Dead Center audit confirming full piston containment inside the working cylinder.",
          fr: "Audit au point mort haut confirmant le confinement complet du piston dans le cylindre.",
          de: "Prüfung im oberen Totpunkt zur Sicherstellung vollständiger Kolbenführung.",
        },
      },
      {
        type: "image",
        src: "/media/stirling-c-bdc.webp",
        badge: { en: "BDC Check (270°)", fr: "Contrôle PMB (270°)", de: "UT-Prüfung (270°)" },
        caption: {
          en: "Bottom Dead Center check verifying 2.00 mm axial safety margin with zero interference.",
          fr: "Audit au point mort bas validant 2,00 mm de marge de sécurité sans interférence.",
          de: "Prüfung im unteren Totpunkt mit 2,00 mm Sicherheitsabstand ohne Kollision.",
        },
      },
      {
        type: "image",
        src: "/media/stirling-c-preview.webp",
        badge: { en: "Overall Isometric", fr: "Vue Globale", de: "Gesamtansicht" },
        caption: {
          en: "Full assembled view highlighting rigid L-frame, flywheel, and Pyrex hot-end assembly.",
          fr: "Vue d'ensemble mettant en avant le bâti en L, le volant d'inertie et le tube chaud Pyrex.",
          de: "Gesamtansicht mit L-Rahmen, Schwungrad und Pyrex-Heißseite.",
        },
      },
    ],
  },
];
