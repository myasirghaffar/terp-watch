 const differenceData = [
  {
    id: 1,
    title: "Chemical Structure and Mechanism of Action",
    description:
      `Both CBD and THC have a similar chemical structure, but slight variations result in different effects when they interact with the body.`,
    conditions: [
      {
        id: 101,
        name: "CBD",
        detail:
          " Chemically, CBD has the molecular formula C21H30O2. It does not bind directly to cannabinoid receptors in the brain (CB1 or CB2). Instead, it influences these receptors indirectly, and may even act as a modulator for other receptors (like serotonin receptors), contributing to its various effects",
      },
      {
        id: 102,
        name: "THC",
        detail:
          "THC also has the molecular formula C21H30O2, but it binds directly to the CB1 receptors in the brain, particularly those in areas related to memory, pleasure, and pain. This binding is responsible for the psychoactive effects associated with THC",
      },
    ],
  },
  {
    id: 2,
    title: " Psychoactive Effects",
    description:
      `The most significant difference between CBD and THC lies in their psychoactive properties.`,
    conditions: [
      {
        id: 103,
        name: "THC",
        detail:
          `Tetrahydrocannabinol is psychoactive, meaning it can alter your state of mind. When THC binds to CB1 receptors in the brain, it can produce feelings of euphoria, relaxation, and altered sensory perception. It’s the compound responsible for the "high" associated with marijuana. Cannabidiol, on the other hand, is non-psychoactive. It does not cause a high, and it’s not associated with any significant alteration of cognitive or sensory perception. CBD can actually counteract some of the psychoactive effects of THC, which is why it’s sometimes used in combination with THC to reduce anxiety or paranoia that THC may cause.`,
      },
    ],
  },
 {
  id: 3,
  title: "Therapeutic Uses",
  description: "Both CBD and THC are used for medicinal purposes, but they tend to be utilized for different conditions and effects.",
  conditions: [
    {
      id: 105,
      name: "CBD",
      detail: "Pain and Inflammation: CBD has anti-inflammatory properties and is used in managing chronic pain, arthritis, and inflammation-based conditions."
    },
    {
      id: 106,
      name: "Anxiety and Stress Relief",
      detail: "It is widely known for its calming effects and can help reduce anxiety, social anxiety, and stress."
    },
    {
      id: 107,
      name: "Seizures",
      detail: "CBD has been shown to reduce the frequency and severity of seizures in certain conditions, like epilepsy. This has been one of its most studied therapeutic applications."
    },
    {
      id: 108,
      name: "Neuroprotective Properties",
      detail: "Some studies suggest CBD could help protect the brain from neurodegenerative diseases like Alzheimer’s and Parkinson’s disease."
    },
    {
      id: 109,
      name: "Pain Management",
      detail: "THC is effective in managing pain, particularly in conditions like cancer pain, multiple sclerosis, and nerve pain."
    },
    {
      id: 110,
      name: "Appetite Stimulation",
      detail: "THC is known to increase appetite, which can be useful for people undergoing treatments like chemotherapy, where appetite loss is a common side effect."
    },
    {
      id: 111,
      name: "Nausea and Vomiting",
      "detail": "THC has antiemetic properties, meaning it can help alleviate nausea and vomiting, especially in chemotherapy patients."
    },
    {
      id: 112,
      name: "Sleep",
      detail: "THC may help promote sleep by relaxing the body and inducing drowsiness. It’s sometimes used to treat insomnia."
    }
  ]
},
  {
  id: 4,
  title: "Side Effects",
  description: "Both cannabinoids come with their own set of potential side effects, though they are generally considered safe when used appropriately.",
  conditions: [
    {
      id: 107,
      name: "Mild Side Effects",
      detail: "While generally well-tolerated, CBD can cause mild side effects such as dizziness, fatigue, dry mouth, and changes in appetite."
    },
    {
      id: 108,
      name: "Depression",
      detail: "Some studies suggest that THC might help with symptoms of depression, although the relationship between cannabis and mood disorders is still being explored."
    },
    {
      id: 113,
      name: "Drug Interactions",
      detail: "CBD can interfere with certain medications, especially those processed by the liver (like blood thinners). It can inhibit enzymes (CYP450) that metabolize other drugs, leading to higher levels of these drugs in the body."
    },
    {
      id: 114,
      name: "Psychoactive Effects",
      detail: "The most common side effects of THC are psychoactive ones, including euphoria, impaired motor coordination, altered judgment, and sometimes paranoia or anxiety. These effects are dose-dependent."
    },
    {
      id: 115,
      name: "Dry Mouth and Red Eyes",
      detail: "Commonly known as 'cottonmouth' and bloodshot eyes."
    },
    {
      id: 116,
      name: "Memory Impairment",
      detail: "THC can impair short-term memory, making tasks like learning and concentration more difficult while under its influence."
    },
    {
      id: 117,
      name: "Long-Term Use",
      detail: "Chronic THC use may be linked to mental health issues like anxiety, depression, or in rare cases, psychosis, particularly in individuals who are predisposed to these conditions."
    }
  ]
}
,
  {
    id: 5,
    title: "Legality and Regulation",
    description:
      `The legal status of CBD and THC varies significantly by region and is subject to change over time.`,
    conditions: [
      {
        id: 109,
        name: "CBD",
        detail:
          "In many places, CBD derived from hemp (which contains less than 0.3% THC) is legal and widely available in various forms, including oils, edibles, creams, and more. CBD is legal in the U.S. under the 2018 Farm Bill, provided it is sourced from hemp and contains less than 0.3% THC",
      },
      {
        id: 110,
        name: "THC",
        detail:
          "THC is more regulated and, in many places, still illegal, especially in countries or regions where cannabis remains prohibited. In areas where cannabis is legalized for medicinal or recreational use (such as certain U.S. states, Canada, and parts of Europe), THC is legal for medical or recreational use, subject to certain regulations.",
      },
    ],
  },
  {
    id: 6,
    title: "Source and Extraction",
    description:
      `Both CBD and THC are extracted from the cannabis plant, but the methods of extraction and the type of cannabis used may vary.`,
    conditions: [
      {
        id: 112,
        name: "CBD",
        detail:
          "CBD can be extracted from both marijuana and hemp plants. Hemp is the preferred source in regions where marijuana is illegal or highly regulated due to its low THC content. Hemp-derived CBD products must contain less than 0.3% THC to be considered legal in many regions.",
      },
      {
        id: 113,
        name: "THC",
        detail:
          "THC is primarily derived from marijuana, a variety of cannabis that contains higher concentrations of THC. Marijuana is grown specifically for its psychoactive properties, and products containing high levels of THC are often labeled as “full-spectrum” or “THC-rich.”",
      },
    ],
  },
    {
    id: 7,
    title: "Combination Products",
    description:
      `In many cases, CBD and THC are used together in products for therapeutic purposes, as their effects can complement one another.`,
    conditions: [
      {
        id: 117,
        name: "Entourage Effect",
        detail:
          "The “entourage effect” is a term used to describe how cannabinoids, terpenes, and other compounds in the cannabis plant work synergistically to enhance each other’s effects. For example, CBD may help mitigate the anxiety or paranoia that some people experience when using THC, while THC may boost the pain-relieving effects of CBD.",
      },
      {
        id: 118,
        name: "Balanced Formulas",
        detail:
          "Some medical cannabis products are formulated to provide a balanced ratio of CBD to THC, such as 1:1 or 2:1, to offer the benefits of both cannabinoids while minimizing the adverse effects of THC.",
      },
    ],
  },
];
export default differenceData