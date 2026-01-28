import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  Dna, 
  Globe, 
  History, 
  Brain, 
  Target, 
  Zap, 
  Layers, 
  BarChart3, 
  PieChart as PieIcon, 
  Compass,
  ChevronDown,
  BookOpen,
  Search,
  ExternalLink,
  Info,
  ArrowRight,
  Map as MapIcon,
  Clock,
  Menu,
  X
} from 'lucide-react';

const colors = {
  paleSky: '#c6d9dfff',
  antiqueWhite: '#f1e3d0ff',
  mutedTeal: '#94baadff',
  vintageLavender: '#706993ff',
  pacificBlue: '#70a0afff',
  autumnEmber: '#b85e25ff',
  sunlitClay: '#dfaf6aff',
  royalPlum: '#762852ff',
  deepSpaceBlue: '#04395eff'
};

// --- MODELS DATA (16 FULL CALCULATORS) ---
const models = {
    marques40: {
      testName: "Marques World K40",
      title: "Ultra-Detailed Global",
      label: "Modern | Specific | Ultra-Detailed Global",
      desc: "Highest resolution available to separate Central European pulses from the Italian core.",
      lore: "The Marques World K40 is widely considered the 'expert' choice for high-resolution ancestry mapping. While most models struggle with the genetic similarity between neighboring European countries, the K40 uses 40 distinct global categories to detect subtle regional variations. It is particularly adept at separating the 'Atlantic' component from the 'Central European' one, allowing users to see exactly where they fall on the gradient between the North Sea and the Mediterranean.",
      data: [
        { name: "North West Europe", value: 14.07, color: colors.pacificBlue },
        { name: "British Islanders", value: 10.50, color: colors.mutedTeal },
        { name: "East Europe", value: 8.52, color: colors.vintageLavender },
        { name: "Levant & Arabia", value: 6.78, color: colors.autumnEmber },
        { name: "South Central Asia", value: 6.69, color: colors.sunlitClay },
        { name: "Italy", value: 5.98, color: colors.royalPlum },
        { name: "North Africa", value: 4.89, color: colors.sunlitClay },
        { name: "Sardinia", value: 4.83, color: colors.mutedTeal },
        { name: "West Asia", value: 4.73, color: colors.autumnEmber },
        { name: "North Caucasus", value: 4.68, color: colors.mutedTeal },
        { name: "Greek & Albania", value: 4.39, color: colors.royalPlum },
        { name: "Central Asia Turkic", value: 4.03, color: colors.sunlitClay },
        { name: "Iberian", value: 3.77, color: colors.autumnEmber },
        { name: "Basque", value: 3.16, color: colors.mutedTeal },
        { name: "Baltic", value: 3.13, color: colors.paleSky },
        { name: "Scandinavia", value: 2.88, color: colors.pacificBlue },
        { name: "Volga & Oural", value: 1.86, color: colors.antiqueWhite },
        { name: "North Amerindian", value: 1.56, color: colors.autumnEmber },
        { name: "Balkans", value: 1.16, color: colors.royalPlum },
        { name: "Finnish", value: 1.07, color: colors.paleSky },
        { name: "North East Africa", value: 0.55, color: colors.vintageLavender },
        { name: "South Asia", value: 0.41, color: colors.mutedTeal },
        { name: "West Africa", value: 0.21, color: colors.pacificBlue },
        { name: "South Africa", value: 0.15, color: colors.royalPlum }
      ]
    },
    marques27: {
      testName: "Marques World K27",
      title: "Standard Global",
      label: "Modern | Specific | Standard Global",
      desc: "A clean snapshot of major global genetic pulses with reduced statistical noise.",
      lore: "The Marques calculators represent a newer generation of admixture tools designed to bridge the gap between stability and high resolution. The K27 model uses 27 modern reference populations to provide a comprehensive global breakdown while filtering out the 'statistical noise' that often plagues more complex models. It is particularly valued by users with mixed backgrounds because it offers a balanced view of major world regions.",
      data: [
        { name: "South West Europe", value: 15.92, color: colors.mutedTeal },
        { name: "Middle East", value: 10.37, color: colors.sunlitClay },
        { name: "Central Asia", value: 8.20, color: colors.autumnEmber },
        { name: "Greece & Balkans", value: 8.19, color: colors.royalPlum },
        { name: "Italy", value: 7.29, color: colors.vintageLavender },
        { name: "West Europe", value: 7.03, color: colors.pacificBlue },
        { name: "East Europe", value: 6.81, color: colors.paleSky },
        { name: "Sardinia", value: 5.41, color: colors.mutedTeal },
        { name: "South Asia", value: 5.34, color: colors.sunlitClay },
        { name: "British Islanders", value: 4.98, color: colors.pacificBlue },
        { name: "Baltic", value: 4.60, color: colors.paleSky },
        { name: "Scandinavia", value: 4.52, color: colors.mutedTeal },
        { name: "North Africa", value: 3.51, color: colors.autumnEmber },
        { name: "Volga & Oural", value: 2.92, color: colors.antiqueWhite },
        { name: "West Asia", value: 2.86, color: colors.sunlitClay },
        { name: "Finnish", value: 1.76, color: colors.paleSky }
      ]
    },
    k13: {
      testName: "Eurogenes K13",
      title: "Industry Standard",
      label: "Modern | Broad | Industry Standard",
      desc: "The essential baseline for modern ancestry comparison across all populations.",
      lore: "The Eurogenes K13 project revolutionized the field by shifting focus from broad continental categories to the subtle genetic differences within European populations. It is most famous for its ability to distinguish between 'North Atlantic' and 'Baltic' components, which are the two primary genetic poles of the European continent. While many commercial tests provide a country name, K13 reveals the underlying genetic recipe that makes up modern nationalities.",
      data: [
        { name: "North Atlantic", value: 35.66, color: colors.pacificBlue },
        { name: "Baltic", value: 21.47, color: colors.paleSky },
        { name: "West Med", value: 16.29, color: colors.mutedTeal },
        { name: "East Med", value: 12.48, color: colors.sunlitClay },
        { name: "West Asian", value: 8.82, color: colors.autumnEmber },
        { name: "Red Sea", value: 1.42, color: colors.royalPlum },
        { name: "Northeast African", value: 1.11, color: colors.vintageLavender },
        { name: "South Asian", value: 0.78, color: colors.mutedTeal },
        { name: "Siberian", value: 0.65, color: colors.paleSky },
        { name: "Oceanian", value: 0.59, color: colors.pacificBlue },
        { name: "East Asian", value: 0.34, color: colors.autumnEmber },
        { name: "Sub Saharan", value: 0.32, color: colors.royalPlum },
        { name: "Amerindian", value: 0.08, color: colors.antiqueWhite }
      ]
    },
    recent: {
      testName: "Tolan Recent Ancestors V2",
      title: "Recent Sub-Regional",
      label: "Modern | Specific | Recent Sub-Regional",
      desc: "Optimized for the last 5–6 generations to confirm specific ethnic links.",
      lore: "Designed to help users navigate the 'brick wall' of paper genealogy, this model filters out ancient migrations to focus on genetic clusters that have stayed relatively stable over the last 200 to 500 years. It is highly optimized for detecting specific regional identities, making it the perfect tool for confirming recent branches of a family tree.",
      data: [
        { name: "France", value: 25.48, color: colors.vintageLavender },
        { name: "Central Europe", value: 24.31, color: colors.antiqueWhite },
        { name: "British Irish", value: 20.73, color: colors.pacificBlue },
        { name: "South Italia", value: 12.45, color: colors.royalPlum },
        { name: "Scandinavia", value: 7.41, color: colors.paleSky },
        { name: "Iran & Assyria", value: 4.94, color: colors.sunlitClay },
        { name: "Caucasus", value: 3.01, color: colors.autumnEmber },
        { name: "North Africa", value: 1.68, color: colors.mutedTeal }
      ]
    },
    dodecad3: {
      testName: "Dodecad V3",
      title: "Eurasian Specialist",
      label: "Modern | Broad | Eurasian Specialist",
      desc: "Excellent for Mediterranean and West Asian roots with high stability.",
      lore: "The Dodecad Project was a landmark citizen-science initiative. The V3 model is legendary for its 'Mediterranean' component, which captures the distinct genetic pulse shared by Southern Europeans, North Africans, and West Asians. For users with Mediterranean roots, Dodecad often provides more stable results than broad commercial tests.",
      data: [
        { name: "West European", value: 40.71, color: colors.pacificBlue },
        { name: "Mediterranean", value: 26.97, color: colors.royalPlum },
        { name: "West Asian", value: 13.54, color: colors.autumnEmber },
        { name: "East European", value: 10.99, color: colors.vintageLavender },
        { name: "Southwest Asian", value: 3.37, color: colors.sunlitClay },
        { name: "Northwest African", value: 1.98, color: colors.mutedTeal },
        { name: "South Asian", value: 1.68, color: colors.paleSky },
        { name: "East African", value: 0.48, color: colors.autumnEmber }
      ]
    },
    mdlp22: {
      testName: "MDLP World 27",
      title: "Global Migration",
      label: "Modern | Broad | Global Migration",
      desc: "Capturing deep global migration pulses using 27 distinct categories.",
      lore: "The MDLP (Magnus Ducatus Lituaniae Project) World models capture the deep currents of human migration. The World 27 calculator is a 'Broad Global' tool that focuses on primary ancestral blocks. It is excellent for verifying whether trace results in complex tests are likely to be real or just statistical noise.",
      data: [
        { name: "South West European", value: 27.53, color: colors.mutedTeal },
        { name: "North European Baltic", value: 27.43, color: colors.pacificBlue },
        { name: "Caucasian Near Eastern", value: 17.15, color: colors.sunlitClay },
        { name: "Gedrosia Caucasian", value: 10.42, color: colors.royalPlum },
        { name: "Baltic Finnic", value: 5.92, color: colors.paleSky },
        { name: "North African", value: 2.87, color: colors.autumnEmber },
        { name: "Arabic", value: 2.14, color: colors.sunlitClay },
        { name: "Kalash", value: 1.83, color: colors.antiqueWhite },
        { name: "Uralic", value: 1.68, color: colors.vintageLavender },
        { name: "Australo Melanesian", value: 0.97, color: colors.mutedTeal },
        { name: "North Circumpolar", value: 0.59, color: colors.pacificBlue },
        { name: "Central African HG", value: 0.59, color: colors.royalPlum },
        { name: "Bushmen", value: 0.39, color: colors.autumnEmber },
        { name: "East Siberian", value: 0.31, color: colors.paleSky }
      ]
    },
    neolithic: {
      testName: "Tolan K16 Neolithic",
      title: "Foundations",
      label: "Ancient | Broad | Foundations",
      desc: "Tracing the original groups that built the European foundations.",
      lore: "The Neolithic foundations model is the 'History 101' of genetic testing. Instead of countries, it looks at the source groups that migrated into Europe after the Ice Age. This allows users to see their DNA as a mix of 'Anatolian Farmers' and 'Western Hunter-Gatherers.'",
      isAncient: true,
      history: [
        { term: "Anatolian Farmers", desc: "First farmers from Turkey who introduced agriculture to Europe ~8,000 years ago." },
        { term: "European WHG", desc: "Western Hunter-Gatherers—the indigenous Mesolithic inhabitants." }
      ],
      data: [
        { name: "European EHG", value: 34.20, color: colors.mutedTeal },
        { name: "Anatolian Farmers", value: 23.34, color: colors.sunlitClay },
        { name: "European WHG", value: 21.51, color: colors.pacificBlue },
        { name: "West Farmers", value: 7.39, color: colors.royalPlum },
        { name: "Caucasus", value: 6.55, color: colors.autumnEmber },
        { name: "Levant Neolithic", value: 4.85, color: colors.vintageLavender },
        { name: "Iran Neolithic", value: 1.54, color: colors.antiqueWhite },
        { name: "Iberomaurusian", value: 0.62, color: colors.paleSky }
      ]
    },
    bronze: {
      testName: "Tolan K20 Bronze Age",
      title: "Migration Era",
      label: "Ancient | Broad | Migration Era",
      desc: "DNA from the era of Indo-European expansions.",
      lore: "The Bronze Age Origins model shows your DNA during the era of massive expansions. Warriors from the Steppe (Yamnaya) swept across Europe with horses and metal, permanently changing the genetic landscape of the continent.",
      isAncient: true,
      history: [
        { term: "West Steppe", desc: "Yamnaya warriors who spread R1b haplogroups and horses across Europe." }
      ],
      data: [
        { name: "Central Euro", value: 31.05, color: colors.antiqueWhite },
        { name: "West Steppe", value: 26.43, color: colors.pacificBlue },
        { name: "West Euro", value: 22.74, color: colors.mutedTeal },
        { name: "East Steppe", value: 15.78, color: colors.sunlitClay },
        { name: "Armenia CHL", value: 2.70, color: colors.royalPlum },
        { name: "Jordan BA", value: 1.25, color: colors.autumnEmber }
      ]
    },
    eurasiaAncient: {
      testName: "Eurasia Ancient K13",
      title: "Archaic",
      label: "Ancient | Broad | Archaic",
      desc: "Direct comparisons to skeletons from archaeological sites.",
      lore: "The Ancient Eurasia model compares your code directly to sequenced DNA from actual archaeological digs. You aren't matching modern groups here, but individuals who lived thousands of years ago.",
      isAncient: true,
      history: [
        { term: "Natufian", desc: "Epipaleolithic Levantines who pioneered agriculture." }
      ],
      data: [
        { name: "CHG EEF", value: 40.49, color: colors.royalPlum },
        { name: "ANATOLIA NEOLITHIC", value: 16.91, color: colors.sunlitClay },
        { name: "EHG", value: 14.49, color: colors.mutedTeal },
        { name: "SHG WHG", value: 11.34, color: colors.pacificBlue },
        { name: "NATUFIAN", value: 9.08, color: colors.autumnEmber },
        { name: "IRAN NEOLITHIC", value: 4.76, color: colors.vintageLavender }
      ]
    },
    mldpk6: {
      testName: "MDLP K6",
      title: "History 101",
      label: "Ancient | Broad | History 101",
      desc: "Absolute primary sources tracing the deep human lineage.",
      lore: "MDLP K6 strips away minor regional details to reveal primary ancestral pulses defining West Eurasia. Labeled 'History 101,' it serves as the fundamental architecture of your genome.",
      isAncient: true,
      data: [
        { name: "Basal", value: 42.88, color: colors.royalPlum },
        { name: "WHG", value: 37.08, color: colors.pacificBlue },
        { name: "SEA", value: 6.57, color: colors.mutedTeal },
        { name: "Paleosiberian", value: 5.13, color: colors.paleSky },
        { name: "African", value: 5.02, color: colors.autumnEmber },
        { name: "Australo Melanesian", value: 3.33, color: colors.sunlitClay }
      ]
    },
    k36: {
      testName: "Eurogenes K36",
      title: "Regional Similarity Map",
      label: "Experimental | Specific | Similarity Map",
      desc: "Speculative regional mapping best for hotspots of similarity.",
      lore: "The K36 model is famous for the 'Genetic Similarity Maps' it can produce. Researchers use this granular data to create heatmaps showing where your DNA matches most closely.",
      data: [
        { name: "North Atlantic", value: 13.62, color: colors.pacificBlue },
        { name: "Italian", value: 12.87, color: colors.royalPlum },
        { name: "Iberian", value: 10.29, color: colors.autumnEmber },
        { name: "North Caucasian", value: 7.98, color: colors.mutedTeal },
        { name: "Central Euro", value: 7.62, color: colors.antiqueWhite },
        { name: "North Sea", value: 7.60, color: colors.pacificBlue },
        { name: "Fennoscandian", value: 7.40, color: colors.paleSky },
        { name: "East Central Euro", value: 6.10, color: colors.vintageLavender },
        { name: "French", value: 4.92, color: colors.mutedTeal },
        { name: "East Med", value: 4.25, color: colors.sunlitClay },
        { name: "West Med", value: 2.79, color: colors.autumnEmber },
        { name: "East Balkan", value: 2.55, color: colors.royalPlum },
        { name: "Near Eastern", value: 2.55, color: colors.vintageLavender },
        { name: "Eastern Euro", value: 2.28, color: colors.paleSky },
        { name: "Basque", value: 2.24, color: colors.mutedTeal }
      ]
    },
    mldp33: {
      testName: "MDLP World K33",
      title: "Simple World",
      label: "Experimental | Broad | Simple World",
      desc: "High-level consolidated global summary focusing on primary blocks.",
      lore: "A high-level summary of major continental ancestry blocks, designed for a quick snapshot identifying primary ancestral proportions.",
      data: [
        { name: "Westeuropean", value: 57.81, color: colors.pacificBlue },
        { name: "Southeuropean", value: 10.49, color: colors.royalPlum },
        { name: "Easteuropean", value: 10.42, color: colors.vintageLavender },
        { name: "Westasian", value: 9.40, color: colors.autumnEmber },
        { name: "Caucasian", value: 5.05, color: colors.sunlitClay },
        { name: "Neareast", value: 3.45, color: colors.mutedTeal },
        { name: "Northafrican", value: 3.26, color: colors.paleSky }
      ]
    },
    mldpk12: {
      testName: "MDLP K12",
      title: "Legacy Global",
      label: "Experimental | Broad | Legacy Global",
      desc: "Historic benchmark global calculator.",
      lore: "MDLP K12 remains a trusted reference for broad-stroke global ancestry used to verify findings in newer commercial tests.",
      data: [
        { name: "Westeuropean", value: 46.15, color: colors.pacificBlue },
        { name: "Neareast", value: 16.75, color: colors.autumnEmber },
        { name: "Easteuropean", value: 12.33, color: colors.vintageLavender },
        { name: "Caucasian", value: 10.51, color: colors.sunlitClay },
        { name: "Uralic", value: 7.99, color: colors.mutedTeal },
        { name: "Indian", value: 3.03, color: colors.paleSky },
        { name: "SEA", value: 1.66, color: colors.royalPlum }
      ]
    },
    mldp11c: {
      testName: "MDLP K11c",
      title: "Archaic Mix",
      label: "Experimental | Broad | Archaic Mix",
      desc: "Focusing on prehistoric farmers and specialized groups like the Saami.",
      lore: "A specialized calculator focusing on the transition signals between ancient and modern populations.",
      data: [
        { name: "Neolithic", value: 41.46, color: colors.royalPlum },
        { name: "EHG", value: 27.84, color: colors.mutedTeal },
        { name: "Saami", value: 11.02, color: colors.paleSky },
        { name: "WHG", value: 8.63, color: colors.pacificBlue },
        { name: "SHG", value: 4.09, color: colors.vintageLavender },
        { name: "African", value: 2.18, color: colors.autumnEmber }
      ]
    },
    eurasia20: {
      testName: "Eurasia K20",
      title: "Ancient/Modern Mix",
      label: "Experimental | Broad | Ancient/Modern Mix",
      desc: "Integrating ancient archetypes with modern regional labels.",
      lore: "Hybrid view mapping archetypes like 'Yamnaya' alongside modern tags to show how migrations laid today's foundations.",
      data: [
        { name: "EUROPEAN", value: 37.02, color: colors.pacificBlue },
        { name: "YAMNAYA", value: 18.40, color: colors.royalPlum },
        { name: "CAUCASUS GEDROSIA", value: 14.83, color: colors.autumnEmber },
        { name: "EEF", value: 12.92, color: colors.sunlitClay },
        { name: "SW ASIAN", value: 6.92, color: colors.mutedTeal }
      ]
    },
    marques19: {
      testName: "Marques Modern Europe/ME K19",
      title: "Modern Regional",
      label: "Experimental | Specific | Modern Regional",
      desc: "Focused analysis on the European and Middle Eastern nexus.",
      lore: "Targeted regional zooming to resolve complex Mediterranean overlaps.",
      data: [
        { name: "North West Europe", value: 14.09, color: colors.pacificBlue },
        { name: "West Asia", value: 12.91, color: colors.autumnEmber },
        { name: "South West Europe", value: 11.74, color: colors.mutedTeal },
        { name: "Italy", value: 10.41, color: colors.royalPlum },
        { name: "Middle East", value: 8.66, color: colors.sunlitClay },
        { name: "East Europe", value: 7.42, color: colors.vintageLavender }
      ]
    }
  };

// --- TRAITS CATALOG ---
const traitsList = [
    { cat: "NEURO", name: "Creativity (CACNA1C)", val: "Synthesist", icon: "🎨", detail: "Merge system logic with high-divergent creative lateral thinking." },
    { cat: "NEURO", name: "ADHD (GRM7)", val: "Scanning Mode", icon: "⚡", detail: "Genetic markers suggest high environmental scanning sensitivity." },
    { cat: "NEURO", name: "Focus Switch (RANBP1)", val: "Rapid Shift", icon: "🔄", detail: "Propensity for high-speed attention switching." },
    { cat: "NEURO", name: "Logic vs Creative", val: "Synthesist Bridge", icon: "🤝", detail: "Logic meets divergent logic—solving rigid problems with abstract methods." },
    { cat: "NEURO", name: "Stress Response", val: "Warrior (Val/Val)", icon: "⚔️", detail: "Fast dopamine clearance optimized for high-pressure environments." },
    { cat: "NEURO", name: "Memory Recall", val: "Optimized", icon: "🧠", detail: "Associated with strong spatial and working memory." },
    { cat: "NEURO", name: "Neuroplasticity", val: "Standard", icon: "🌱", detail: "Standard baseline for rapid skill acquisition." },
    { cat: "VISION", name: "Eye Dominance", val: "Right Lean", icon: "🔭", detail: "Latency markers bias toward right-eye dominance." },
    { cat: "SENSORY", name: "Sun Sneezing", val: "Present", icon: "🤧", detail: "ACHOO syndrome: Photic reflex sneezing detected." },
    { cat: "PIGMENT", name: "Eye Color", val: "Blue/Green Shift", icon: "👁️", detail: "HERC2-OCA2 variants favor Blue or Green iris pigmentation." },
    { cat: "PERFORM", name: "ACTN3 Variant", val: "Power (R/R)", icon: "🏃", detail: "The 'Sprinter' gene—optimized for explosive muscle power." },
    { cat: "PERFORM", name: "Recovery Rate", val: "Efficient", icon: "🌱", detail: "Inflammatory markers suggest fast post-exercise muscle repair." },
    { cat: "DIETARY", name: "Lactose Metabolism", val: "Persistent", icon: "🥛", detail: "MCM6 genotype allows adult dairy consumption." },
    { cat: "ARCHAIC", name: "Neanderthal DNA", val: "2.8%", icon: "🦴", detail: "Higher than 74% of modern Europeans. Remnants of ancient meetings." },
    { cat: "PHYSICAL", name: "Sleep Cycle", val: "Early Bird", icon: "☀️", detail: "CLOCK/PER2 signals favor morning productivity." }
  ];

// --- MAP CONFIG (>= 3%) ---
const mapConfig = {
    marques27: {
      time: "Modern | 200–500 Years Ago",
      regions: [
        { name: "South West Europe", val: 15.92, lat: 40.46, lng: -3.75 },
        { name: "Middle East", val: 10.37, lat: 33.31, lng: 44.36 },
        { name: "Central Asia", val: 8.20, lat: 41.20, lng: 64.00 },
        { name: "Greece & Balkans", val: 8.19, lat: 41.00, lng: 21.00 },
        { name: "Italy", val: 7.29, lat: 42.50, lng: 12.50 },
        { name: "West Europe", val: 7.03, lat: 48.00, lng: 5.00 },
        { name: "East Europe", val: 6.81, lat: 50.45, lng: 30.52 },
        { name: "Sardinia", val: 5.41, lat: 40.12, lng: 9.01 },
        { name: "South Asia", val: 5.34, lat: 22.00, lng: 79.00 },
        { name: "British Islanders", val: 4.98, lat: 54.00, lng: -2.00 },
        { name: "Baltic", val: 4.60, lat: 56.88, lng: 24.60 },
        { name: "Scandinavia", val: 4.52, lat: 61.00, lng: 14.00 },
        { name: "North Africa", val: 3.51, lat: 34.00, lng: 5.00 }
      ]
    },
    recent: {
      time: "Historical | 100–300 Years Ago",
      regions: [
        { name: "France", val: 25.48, lat: 46.22, lng: 2.21 },
        { 
          name: "Central Europe", 
          val: 24.31, 
          lat: 51.16, 
          lng: 10.45,
          desc: "Central Europe is generally defined as the region situated between Western and Eastern Europe, primarily comprising Germany, Poland, the Czech Republic, Slovakia, Austria, Hungary, Slovenia, Switzerland, and Liechtenstein"
        },
        { name: "British Irish", val: 20.73, lat: 53.40, lng: -2.00 },
        { name: "South Italia", val: 12.45, lat: 40.85, lng: 14.26 },
        { name: "Scandinavia", val: 7.41, lat: 60.47, lng: 8.46 },
        { name: "Iran & Assyria", val: 4.94, lat: 32.42, lng: 53.68 },
        { name: "Caucasus", val: 3.01, lat: 42.31, lng: 43.35 },
        { name: "North Africa", val: 1.68, lat: 34.00, lng: 3.00 }
      ]
    },
    bronze: {
      time: "Bronze Age | 3,000–5,000 Years Ago",
      regions: [
        { name: "Central Euro", val: 31.05, lat: 51.00, lng: 10.00 },
        { name: "West Steppe", val: 26.43, lat: 48.00, lng: 35.00 },
        { name: "West Euro", val: 22.74, lat: 47.00, lng: 2.00 },
        { name: "East Steppe", val: 15.78, lat: 50.00, lng: 60.00 },
        { name: "Armenia CHL", val: 2.70, lat: 40.00, lng: 45.00 },
        { name: "Jordan BA", val: 1.25, lat: 31.00, lng: 36.00 }
      ]
    },
    eurasiaAncient: {
      time: "Archaic | 5,000–10,000+ Years Ago",
      regions: [
        { name: "CHG EEF", val: 40.49, lat: 42.00, lng: 43.00 },
        { name: "Anatolia Neolithic", val: 16.91, lat: 39.00, lng: 32.00 },
        { name: "EHG", val: 14.49, lat: 55.00, lng: 40.00 },
        { name: "SHG WHG", val: 11.34, lat: 50.00, lng: 10.00 },
        { name: "Natufian", val: 9.08, lat: 31.50, lng: 35.00 },
        { name: "Iran Neolithic", val: 4.76, lat: 32.00, lng: 53.00 }
      ]
    }
  };

const MapContainer = ({ modelKey, leafletLoaded }) => {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const config = mapConfig[modelKey];

  if (!config) return null;

  // Cleanup map on unmount
  useEffect(() => {
    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!leafletLoaded || !mapRef.current) return;

    if (!mapInstance.current) {
      mapInstance.current = window.L.map(mapRef.current, {
        center: [45, 10],
        zoom: 3,
        zoomControl: false,
        attributionControl: false
      });

      // Satellite View (Esri World Imagery)
      window.L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 19
      }).addTo(mapInstance.current);
    }

    mapInstance.current.eachLayer((layer) => {
      if (layer instanceof window.L.Circle) {
        mapInstance.current.removeLayer(layer);
      }
    });

    config.regions.forEach(reg => {
      const radius = Math.sqrt(reg.val) * 60000;
      window.L.circle([reg.lat || 0, reg.lng || 0], {
        color: colors.autumnEmber,
        fillColor: colors.autumnEmber,
        fillOpacity: 0.3,
        weight: 2,
        radius: radius,
        dashArray: '5, 5'
      }).addTo(mapInstance.current)
        .bindTooltip(
          `<div class="flex flex-col items-center text-center">
             <div class="font-bold text-[#f1e3d0ff] uppercase tracking-wider text-xs">${reg.name} <span class="text-[#dfaf6aff] ml-1">${reg.val}%</span></div>
             ${reg.desc ? `<div class="text-[9px] text-[#c6d9dfff] mt-1.5 max-w-[200px] whitespace-normal leading-relaxed opacity-80">${reg.desc}</div>` : ''}
           </div>`, 
          { direction: 'top', className: 'custom-tooltip', opacity: 1 }
        );
    });

    const bounds = config.regions.map(r => [r.lat || 0, r.lng || 0]);
    if (bounds.length > 0) {
      mapInstance.current.fitBounds(bounds, { padding: [30, 30] });
    }

  }, [leafletLoaded, modelKey]);

  return (
    <div className="relative w-full aspect-[16/9] md:aspect-[2/1] rounded-[2rem] md:rounded-[3rem] overflow-hidden border border-[#70a0afff]/10 shadow-2xl bg-[#04395eff]">
      <div ref={mapRef} className="w-full h-full" />
      {!leafletLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#04395eff]/80 backdrop-blur-md">
          <div className="flex flex-col items-center gap-4">
            <Dna className="w-12 h-12 text-[#dfaf6aff] animate-spin" />
            <span className="text-[10px] font-black text-[#f1e3d0ff] uppercase tracking-widest text-center px-4">Constructing Map Overlays...</span>
          </div>
        </div>
      )}
      <div className="absolute top-4 left-4 md:top-8 md:left-8 z-[1000] pointer-events-none">
         <div className="flex items-center gap-2 bg-[#04395eff]/90 backdrop-blur-md px-4 py-2 md:px-6 md:py-3 rounded-xl md:rounded-2xl border border-[#70a0afff]/20 shadow-2xl">
            <Clock className="w-3 h-3 md:w-4 md:h-4 text-[#dfaf6aff]" />
            <span className="text-[8px] md:text-[10px] font-black text-[#f1e3d0ff] uppercase tracking-widest">{String(config.time)}</span>
         </div>
      </div>
    </div>
  );
};

const PieChart = ({ data }) => {
  if (!data) return null;
  let cumulativePercent = 0;
  const getCoordinates = (percent) => [Math.cos(2 * Math.PI * percent), Math.sin(2 * Math.PI * percent)];
  const total = data.reduce((acc, curr) => acc + curr.value, 0);

  return (
    <div className="flex flex-col items-center gap-8 md:gap-12">
      <div className="relative w-full max-w-[280px] md:max-w-[340px] aspect-square">
        <svg viewBox="-1 -1 2 2" className="transform -rotate-90">
          {data.map((slice, i) => {
            const [startX, startY] = getCoordinates(cumulativePercent / total);
            cumulativePercent += slice.value;
            const [endX, endY] = getCoordinates(cumulativePercent / total);
            const largeArc = slice.value / total > 0.5 ? 1 : 0;
            return <path key={i} d={`M ${startX} ${startY} A 1 1 0 ${largeArc} 1 ${endX} ${endY} L 0 0`} fill={slice.color} className="hover:opacity-80 transition-opacity stroke-[#04395eff] stroke-[0.01]" />;
          })}
        </svg>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="bg-[#04395eff]/90 backdrop-blur-md w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center border border-[#70a0afff]/20 shadow-2xl">
            <Dna className="w-5 h-5 md:w-6 md:h-6 text-[#dfaf6aff]/30" />
          </div>
        </div>
      </div>
      
      <div className="bg-[#c6d9dfff]/5 p-6 md:p-8 rounded-[2rem] md:rounded-[3rem] border border-[#70a0afff]/10 w-full max-w-4xl">
        <h4 className="text-[10px] font-black uppercase text-[#dfaf6aff] tracking-[0.4em] mb-4 md:mb-6 text-center">Ethnicity Legend</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-y-3 md:gap-y-4 gap-x-4 md:gap-x-8">
          {data.map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full shrink-0 shadow-sm" style={{ backgroundColor: item.color }}></div>
              <span className="text-[8px] md:text-[9px] font-black text-[#70a0afff] uppercase truncate">{String(item.name)}</span>
              <span className="text-[8px] md:text-[9px] font-mono text-[#f1e3d0ff] ml-auto">{String(item.value)}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const App = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [popModel, setPopModel] = useState('k13'); 
  const [mapModel, setMapModel] = useState('marques27');
  const [viewMode, setViewMode] = useState('bar'); 
  const [visibleTraits, setVisibleTraits] = useState(20);
  const [traitSearch, setTraitSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [leafletLoaded, setLeafletLoaded] = useState(false);

  const filteredTraits = useMemo(() => {
    return traitsList.filter(t => 
      t.name.toLowerCase().includes(traitSearch.toLowerCase()) || 
      t.cat.toLowerCase().includes(traitSearch.toLowerCase())
    );
  }, [traitSearch]);

  const loadMore = () => {
    setLoading(true);
    setTimeout(() => {
      setVisibleTraits(prev => prev + 10);
      setLoading(false);
    }, 400);
  };

  // --- LEAFLET INJECTION ---
  useEffect(() => {
    const injectLeaflet = () => {
      if (typeof window === 'undefined') return;

      if (window.L && typeof window.L.map === 'function') {
        setLeafletLoaded(true);
        return;
      }

      const existingScript = document.querySelector('script[src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"]');
      if (existingScript) return; // Script already added

      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);

      const script = document.createElement('script');
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.async = true;
      script.onload = () => setLeafletLoaded(true);
      document.head.appendChild(script);
    };
    injectLeaflet();
  }, []);

  return (
    <div className="min-h-screen bg-[#04395eff] text-[#c6d9dfff] font-sans selection:bg-[#dfaf6aff]/30 overflow-x-hidden">
      {/* Navbar - Mobile Aware */}
      <nav className="sticky top-0 z-[2000] bg-[#04395eff]/95 backdrop-blur-md border-b border-[#70a0afff]/20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center gap-3">
            <Dna className="w-6 h-6 md:w-8 md:h-8 text-[#dfaf6aff]" />
            <span className="font-black text-sm md:text-xl tracking-tighter text-[#f1e3d0ff] uppercase truncate">Story Of Me</span>
          </div>
          
          {/* Tabs Area - Horizontal Scroll on Mobile */}
          <div className="flex gap-4 md:gap-10 overflow-x-auto no-scrollbar mask-fade pl-4">
            {['home', 'population', 'map', 'neuro', 'traits'].map(tab => (
              <button 
                key={tab} 
                onClick={() => setActiveTab(tab)} 
                className={`text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em] transition-all whitespace-nowrap py-2 ${activeTab === tab ? 'text-[#dfaf6aff] border-b border-[#dfaf6aff]' : 'text-[#70a0afff] hover:text-[#f1e3d0ff]'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* HOME */}
        {activeTab === 'home' && (
          <div className="space-y-8 md:space-y-12 py-12 md:py-24 text-center animate-in fade-in duration-1000">
             <h1 className="text-5xl md:text-[10rem] font-black text-[#f1e3d0ff] leading-none tracking-tighter uppercase">WHERE I<br/><span className="text-[#dfaf6aff]">COME FROM.</span></h1>
             <p className="text-lg md:text-2xl text-[#70a0afff] max-w-3xl mx-auto font-medium leading-relaxed px-4">an analysis and deep dive into my genetic history</p>
          </div>
        )}

        {/* POPULATION */}
        {activeTab === 'population' && (
          <div className="space-y-8 md:space-y-16 animate-in slide-in-from-bottom-8 duration-700">
            <div className="bg-[#c6d9dfff]/5 p-6 md:p-10 rounded-[2.5rem] md:rounded-[4rem] border border-[#70a0afff]/20">
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 md:gap-10 mb-8">
                <div>
                  <h2 className="text-3xl md:text-5xl font-black text-[#f1e3d0ff]">Ethnicity Breakdown</h2>
                  <p className="text-[#dfaf6aff] text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] mt-2 italic">use dropdown menu to view populations</p>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch md:items-end gap-3 w-full lg:w-auto">
                  <div className="relative flex-1">
                    <select 
                      value={popModel} 
                      onChange={(e) => setPopModel(e.target.value)}
                      className="bg-[#04395eff] text-[#f1e3d0ff] px-6 py-3 md:px-10 md:py-4 rounded-2xl md:rounded-3xl border border-[#70a0afff]/30 text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] outline-none cursor-pointer appearance-none pr-12 focus:border-[#dfaf6aff]/50 transition-all w-full lg:w-[480px]"
                    >
                      {Object.keys(models).map(key => (
                        <option key={key} value={key}>{String(models[key].label)}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 w-4 h-4 text-[#70a0afff] pointer-events-none" />
                  </div>
                  <div className="flex gap-2 bg-[#04395eff] p-1.5 rounded-xl border border-[#70a0afff]/30 justify-center">
                    <button onClick={() => setViewMode('bar')} className={`p-2 rounded-lg transition-all ${viewMode === 'bar' ? 'bg-[#70a0afff]/20 text-[#f1e3d0ff]' : 'text-[#70a0afff]'}`}><BarChart3 size={18} /></button>
                    <button onClick={() => setViewMode('pie')} className={`p-2 rounded-lg transition-all ${viewMode === 'pie' ? 'bg-[#70a0afff]/20 text-[#f1e3d0ff]' : 'text-[#70a0afff]'}`}><PieIcon size={18} /></button>
                  </div>
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-8 md:gap-20 items-start mb-12 md:mb-16">
                <div className="min-h-[300px] md:min-h-[450px] flex items-center justify-center w-full">
                  {viewMode === 'pie' ? (
                    <PieChart data={models[popModel]?.data || []} />
                  ) : (
                    <div className="w-full space-y-4 md:space-y-6">
                      {(models[popModel]?.data || []).map((item, i) => (
                        <div key={i}>
                          <div className="flex justify-between mb-1.5 md:mb-2">
                            <span className="text-[#f1e3d0ff] font-bold text-sm md:text-lg truncate max-w-[70%]">{String(item.name)}</span>
                            <span className="text-[#dfaf6aff] font-black font-mono text-sm md:text-lg">{String(item.value)}%</span>
                          </div>
                          <div className="h-3 md:h-4 w-full bg-[#04395eff] rounded-full overflow-hidden border border-[#70a0afff]/10 shadow-inner">
                            <div className="h-full transition-all duration-1000 ease-out" style={{ width: `${item.value}%`, backgroundColor: item.color }}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                
                <div className="space-y-6 md:space-y-10 w-full">
                  <div className="bg-[#04395eff] p-8 md:p-12 rounded-[2rem] md:rounded-[4rem] border border-[#70a0afff]/10 shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 md:p-8 opacity-5"><Target className="w-20 h-20 md:w-32 md:h-32 text-[#dfaf6aff]" /></div>
                    <span className="inline-block px-3 py-1 bg-[#dfaf6aff]/20 text-[#dfaf6aff] text-[8px] md:text-[10px] font-black rounded-full uppercase tracking-widest mb-4 md:mb-6">{String(models[popModel]?.testName)}</span>
                    <h3 className="text-2xl md:text-4xl font-black text-[#f1e3d0ff] mb-2">{String(models[popModel]?.title)}</h3>
                    <p className="text-[#70a0afff] text-sm md:text-xl leading-relaxed">{String(models[popModel]?.desc)}</p>
                  </div>

                  {models[popModel]?.history && (
                    <div className="bg-[#c6d9dfff]/5 p-8 md:p-10 rounded-[2rem] md:rounded-[4rem] border border-[#70a0afff]/10 animate-in fade-in duration-1000">
                      <div className="flex items-center gap-3 mb-6 md:mb-8"><History className="text-[#dfaf6aff]" size={20}/><h4 className="text-[#f1e3d0ff] font-black uppercase text-[10px] md:text-xs tracking-widest">Ancient Source History</h4></div>
                      <div className="space-y-6 md:space-y-8">
                        {models[popModel].history.map((h, i) => (
                          <div key={i} className="group border-l-2 border-[#70a0afff]/20 pl-4 md:pl-6 py-1 md:py-2 hover:border-[#dfaf6aff]/50 transition-all">
                            <span className="text-[#dfaf6aff] font-black uppercase text-[10px] md:text-xs tracking-tighter mb-1 md:mb-2 block">{String(h.term)}</span>
                            <p className="text-[#f1e3d0ff] text-xs md:text-sm leading-relaxed font-medium">{String(h.desc)}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* DYNAMIC LORE SECTION */}
              <div className="border-t border-[#70a0afff]/10 pt-8 md:pt-16">
                 <div className="bg-[#04395eff] p-8 md:p-12 rounded-[2rem] md:rounded-[4rem] border border-[#70a0afff]/10 shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 md:p-12 opacity-5"><BookOpen className="w-32 h-32 md:w-48 md:h-48 text-[#dfaf6aff]" /></div>
                    <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-8">
                       <div className="bg-[#dfaf6aff]/10 p-2.5 rounded-xl"><BookOpen className="w-6 h-6 md:w-8 md:h-8 text-[#dfaf6aff]" /></div>
                       <div>
                          <h4 className="text-[8px] md:text-[10px] font-black uppercase text-[#dfaf6aff] tracking-[0.3em] md:tracking-[0.4em] mb-1">Further Reading</h4>
                          <h3 className="text-xl md:text-3xl font-black text-[#f1e3d0ff] truncate max-w-[250px] md:max-w-none">Deep Dive: {String(models[popModel]?.testName)}</h3>
                       </div>
                    </div>
                    <p className="text-[#70a0afff] text-sm md:text-xl leading-relaxed md:leading-loose font-medium italic relative z-10">
                       "{String(models[popModel]?.lore)}"
                    </p>
                 </div>
              </div>
            </div>
          </div>
        )}

        {/* ANCESTRY MAP */}
        {activeTab === 'map' && (
          <div className="space-y-8 md:space-y-12 animate-in slide-in-from-bottom-8 duration-700">
             <div className="bg-[#c6d9dfff]/5 p-6 md:p-12 rounded-[2.5rem] md:rounded-[4rem] border border-[#70a0afff]/20">
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 md:gap-10 mb-8 md:mb-12">
                   <div>
                      <h2 className="text-3xl md:text-5xl font-black text-[#f1e3d0ff]">Ancestry Map</h2>
                      <p className="text-[#dfaf6aff] text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] mt-2 italic">Interactive layers (Components ≥ 3%)</p>
                   </div>
                   <div className="relative group w-full lg:w-auto">
                      <select 
                        value={mapModel} 
                        onChange={(e) => setMapModel(e.target.value)}
                        className="bg-[#04395eff] text-[#f1e3d0ff] px-6 py-3 md:px-10 md:py-4 rounded-2xl md:rounded-3xl border border-[#70a0afff]/30 text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] outline-none cursor-pointer appearance-none pr-12 focus:border-[#dfaf6aff]/50 transition-all w-full md:w-[400px]"
                      >
                        <option value="marques27">Modern Global Snapshot</option>
                        <option value="recent">Recent Sub-Regional</option>
                        <option value="bronze">Bronze Age Expansion</option>
                        <option value="eurasiaAncient">Archaic Prehistory</option>
                      </select>
                      <ChevronDown className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 w-4 h-4 text-[#70a0afff] pointer-events-none" />
                   </div>
                </div>

                <MapContainer modelKey={mapModel} leafletLoaded={leafletLoaded} />

                <div className="mt-8 md:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                   {mapConfig[mapModel].regions.map((reg, i) => (
                     <div key={i} className="bg-[#04395eff] p-4 md:p-6 rounded-[1.5rem] md:rounded-[2rem] border border-[#70a0afff]/10 group hover:border-[#dfaf6aff]/30 transition-all">
                        <span className="text-[8px] md:text-[10px] font-black text-[#dfaf6aff] uppercase tracking-widest">{String(reg.val)}%</span>
                        <p className="text-base md:text-xl font-bold text-[#f1e3d0ff] uppercase mt-1 truncate">{String(reg.name)}</p>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        )}

        {/* NEURO */}
        {activeTab === 'neuro' && (
          <div className="space-y-8 animate-in fade-in duration-700">
             <div className="grid md:grid-cols-2 gap-6 md:gap-10 py-6 md:py-10">
                <div className="bg-[#04395eff] p-8 md:p-12 rounded-[2.5rem] md:rounded-[5rem] border border-[#706993ff]/30 shadow-2xl group relative overflow-hidden">
                   <div className="absolute -top-10 -right-10 w-32 h-32 md:w-48 md:h-48 bg-[#706993ff]/10 blur-[60px] md:blur-[80px] rounded-full group-hover:bg-[#706993ff]/20 transition-all"></div>
                   <Zap className="w-12 h-12 md:w-16 md:h-16 text-[#706993ff] mb-6 md:mb-8" />
                   <h3 className="text-2xl md:text-4xl font-black text-[#f1e3d0ff] mb-4">Scanning Mode</h3>
                   <p className="text-[#70a0afff] text-base md:text-xl leading-relaxed">High-bandwidth environmental intake. Framework: <span className="text-[#f1e3d0ff] font-bold">RANBP1</span> and <span className="text-[#f1e3d0ff] font-bold">GRM7</span> markers.</p>
                </div>
                <div className="bg-[#04395eff] p-8 md:p-12 rounded-[2.5rem] md:rounded-[5rem] border border-[#762852ff]/30 shadow-2xl group relative overflow-hidden">
                   <div className="absolute -top-10 -right-10 w-32 h-32 md:w-48 md:h-48 bg-[#762852ff]/10 blur-[60px] md:blur-[80px] rounded-full group-hover:bg-[#762852ff]/20 transition-all"></div>
                   <Layers className="w-12 h-12 md:w-16 md:h-16 text-[#762852ff] mb-6 md:mb-8" />
                   <h3 className="text-2xl md:text-4xl font-black text-[#f1e3d0ff] mb-4">Synthesist Bridge</h3>
                   <p className="text-[#70a0afff] text-base md:text-xl leading-relaxed">Systemizing meets divergent logic. Framework: <span className="text-[#f1e3d0ff] font-bold">CACNA1C</span> and <span className="text-[#f1e3d0ff] font-bold">CDH13</span> nexus.</p>
                </div>
             </div>
          </div>
        )}

        {/* TRAITS */}
        {activeTab === 'traits' && (
          <div className="space-y-8 animate-in fade-in duration-500">
             <div className="flex flex-col md:flex-row items-center justify-between gap-6 py-6 md:py-10">
                <div className="text-center md:text-left">
                  <h2 className="text-3xl md:text-5xl font-black text-[#f1e3d0ff]">Discovery Stream</h2>
                  <p className="text-[#dfaf6aff] font-bold uppercase tracking-[0.4em] mt-2 text-[10px] md:text-xs">Genetic Quarks & Signatures</p>
                </div>
                <div className="relative w-full md:w-80">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#70a0afff]" />
                  <input 
                    type="text" 
                    placeholder="Search signatures..." 
                    className="w-full bg-[#04395eff] border border-[#70a0afff]/30 rounded-2xl py-3 md:py-4 pl-12 pr-6 text-[10px] md:text-xs font-bold focus:outline-none focus:border-[#dfaf6aff]/50 transition-all" 
                    value={traitSearch} 
                    onChange={(e) => setTraitSearch(e.target.value)} 
                  />
                </div>
             </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
               {filteredTraits.slice(0, visibleTraits).map((t, idx) => (
                 <div key={idx} className="bg-[#c6d9dfff]/5 p-8 md:p-10 rounded-[2rem] md:rounded-[3rem] border border-[#70a0afff]/10 group hover:border-[#dfaf6aff]/30 transition-all">
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-[#04395eff] rounded-2xl flex items-center justify-center text-3xl md:text-4xl mb-6 md:mb-8 border border-[#70a0afff]/10 group-hover:scale-110 transition-transform">{t.icon}</div>
                    <span className="text-[8px] md:text-[10px] font-black text-[#dfaf6aff] uppercase tracking-[0.3em]">{String(t.cat)}</span>
                    <h4 className="text-xl md:text-3xl font-black text-[#f1e3d0ff] mt-2 uppercase tracking-tighter leading-none">{String(t.name)}</h4>
                    <p className="text-[#70a0afff] font-black text-[10px] md:text-sm pt-4 md:pt-8 uppercase border-b border-white/5 pb-4 md:pb-6 mb-4 md:mb-6 tracking-widest">{String(t.val)}</p>
                    <p className="text-[10px] md:text-xs text-[#70a0afff]/60 italic leading-relaxed">{String(t.detail)}</p>
                 </div>
               ))}
             </div>
             {visibleTraits < filteredTraits.length && (
               <div className="py-12 md:py-20 flex flex-col items-center gap-6">
                 <button 
                  onClick={loadMore} 
                  disabled={loading} 
                  className="group relative px-10 py-4 md:px-12 md:py-5 bg-[#dfaf6aff] text-[#04395eff] font-black text-[10px] md:text-xs uppercase tracking-[0.3em] rounded-full hover:bg-[#f1e3d0ff] transition-all disabled:opacity-50"
                 >
                   {loading ? "Decrypting code..." : "Load More Signatures"}
                 </button>
                 <p className="text-[#70a0afff] text-[9px] md:text-[10px] uppercase font-bold tracking-[0.2em]">Showing {Math.min(visibleTraits, filteredTraits.length)} of {filteredTraits.length} analyzed markers</p>
               </div>
             )}
          </div>
        )}
      </main>

      <footer className="border-t border-[#70a0afff]/10 py-20 md:py-32 bg-[#04395eff]/50 text-center">
        <div className="max-w-7xl mx-auto px-6 space-y-10 md:space-y-12">
          <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-10 text-[9px] md:text-[10px] font-black text-[#70a0afff] tracking-[0.6em] uppercase">
            <span>NE9587291</span>
            <span className="hidden md:inline">|</span>
            <span>NICK</span>
            <span className="hidden md:inline">|</span>
            <span>STORY OF ME</span>
          </div>
          <p className="text-[#70a0afff]/40 text-[8px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.4em] max-w-2xl mx-auto leading-loose px-4">
            Biological narrative synthesized from archaeological and modern population datasets. Non-clinical genomic research synthesis.
          </p>
        </div>
      </footer>

      {/* Global CSS for scrollbars and fades */}
      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .mask-fade {
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }
        .custom-tooltip {
          background: #04395eff !important;
          border: 1px solid #dfaf6aff !important;
          border-radius: 8px !important;
          padding: 8px 12px !important;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.5) !important;
        }
        .leaflet-container {
          background: #04395eff !important;
        }
      `}} />
    </div>
  );
};

export default App;