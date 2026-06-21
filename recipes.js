export const RECIPES = [
  {
    id: "blackstone-filet-salmon-4zone",
    title: "Blackstone Filet Mignon + Salmon",
    category: "Blackstone / 4-zone griddle",
    protein: ["filet mignon", "salmon"],
    method: ["sear", "baste", "finish"],
    summary: "A timed multi-zone cook that sears filets, finishes them to different doneness targets, and lands salmon later so everything serves together.",
    yield: "Serves 4-6",
    totalTime: "~22 min cook time",
    prepTime: "30-60 min prep",
    tags: ["blackstone", "multi-zone", "salmon", "steak"],
    heatZones: [
      { name: "Zone 1 - Sear", temp: "High - 450-500 F", level: "high" },
      { name: "Zone 2 - Sear/Salmon", temp: "Med-High - 400 F", level: "high" },
      { name: "Zone 3 - Rest/Finish", temp: "Med-Low - 300 F", level: "medium" },
      { name: "Zone 4 - Butter/Hold", temp: "Low - 200-225 F", level: "low" }
    ],
    ingredients: [
      {
        title: "Filet mignon",
        items: [
          "Filets (1.5 in thick ideally)",
          "Kosher salt + cracked black pepper",
          "Avocado or grapeseed oil",
          "1 stick unsalted butter",
          "4-6 garlic cloves, pressed",
          "Fresh rosemary or thyme sprigs",
          "Small foil pan for butter bath"
        ]
      },
      {
        title: "Salmon fillets",
        items: [
          "Center-cut fillets, skin-on",
          "Kosher salt + black pepper",
          "1 tsp garlic powder",
          "Avocado oil",
          "2 lemons (wedges + charring)",
          "Optional: soy sauce, brown sugar, fresh dill"
        ]
      }
    ],
    prep: [
      "Pull filets from the fridge 45-60 min before cooking so they come closer to room temperature.",
      "Pat all proteins dry with paper towels.",
      "Season filets on all sides with salt and pepper.",
      "Season salmon on both sides with salt, pepper, and garlic powder.",
      "Do not oil the griddle in advance; add oil right before proteins go on."
    ],
    timeline: [
      {
        time: "T+0:00",
        title: "Preheat complete - add oil to zones 1 and 2",
        desc: "Drizzle avocado oil across zones 1 and 2 just as you are ready to place steaks. Wait until it shimmers or just begins to smoke. Place filets on zone 1.",
        tags: ["steaks on", "zone 1"],
        heat: "sear"
      },
      {
        time: "T+0:00 to T+3:30",
        title: "Sear side 1 - do not move",
        desc: "Let filets sear undisturbed for 3-4 min until a deep brown crust forms. Meanwhile, set your foil pan on zone 4 and add butter plus pressed garlic to start melting.",
        tags: ["do not touch", "butter starts"],
        heat: "high"
      },
      {
        time: "T+3:30",
        title: "Flip steaks - sear side 2",
        desc: "Flip to a clean spot on zone 1. Sear side 2 for 3-4 min. Begin the edge roll: use tongs to rotate steaks on their sides every 30-60 sec to sear the edges evenly.",
        tags: ["zone 1", "edge roll"],
        heat: "high"
      },
      {
        time: "T+7:00",
        title: "Move steaks to zone 3 - start basting",
        desc: "Once steaks hit about 100-110 F internal, move all to zone 3. Baste generously with garlic butter from zone 4 and check temp every 60-90 sec.",
        tags: ["watch temps closely", "basting"],
        heat: "medium"
      },
      {
        time: "T+9:00",
        title: "Pull rare filet first",
        desc: "When the rare filet hits 115 F, pull it off and tent loosely. It will carry to about 125 F while the others continue on zone 3.",
        tags: ["rare off at 115 F"],
        heat: "low"
      },
      {
        time: "T+10:30",
        title: "Pull medium-rare filet(s)",
        desc: "When medium-rare filets hit 120-125 F, pull and tent. They will carry to 130-135 F during rest.",
        tags: ["med-rare off at 120-125 F"],
        heat: "low"
      },
      {
        time: "T+12:00",
        title: "Salmon goes on zone 2 - skin side down",
        desc: "Oil zone 2 right now, then place salmon skin-side down. Also place lemon halves cut-side down on zone 2 to char alongside. Do not move salmon for the first 5-6 min.",
        tags: ["salmon on", "do not touch"],
        heat: "high"
      },
      {
        time: "T+12:30",
        title: "Pull medium filets",
        desc: "Medium filets should be approaching 130 F. Pull at 130 F and rest them; they will carry to 140-145 F under the foil tent.",
        tags: ["medium off at 130 F"],
        heat: "low"
      },
      {
        time: "T+17:30",
        title: "Flip salmon - flesh side down",
        desc: "After 5-6 min skin-side down, the color change should be visible about halfway up the fillet. Use two spatulas to flip carefully and cook flesh-side down 3-4 min more.",
        tags: ["flip salmon"],
        heat: "high"
      },
      {
        time: "T+21:00",
        title: "Pull salmon - check temp + rest",
        desc: "Pull salmon when internal temp hits 125 F for a moist finish. Remove charred lemon halves, rest 2-3 min, and squeeze charred lemon over the top.",
        tags: ["off at 125 F", "lemon finish"],
        heat: "low"
      },
      {
        time: "T+22:00",
        title: "Serve",
        desc: "All steaks have been resting 8-12 min. Salmon just rested 2-3 min. Everything hits the table at the same time. Finish steaks with a drizzle of remaining garlic butter.",
        tags: ["all proteins ready"],
        heat: "off"
      }
    ],
    doneness: [
      { label: "Rare", pull: "115 F", finish: "120-125 F", zoneTime: "~2 min on zone 3", tone: "high" },
      { label: "Medium-rare", pull: "120-125 F", finish: "130-135 F", zoneTime: "~3-4 min on zone 3", tone: "medium" },
      { label: "Medium", pull: "130 F", finish: "140-145 F", zoneTime: "~5-6 min on zone 3", tone: "low" }
    ],
    notes: [
      "Salmon target: pull at 125 F internal; it carries to about 130 F at rest.",
      "For well-done salmon, add 2-3 min to flesh-side cook time.",
      "Never press down on salmon with a spatula or it can fall apart.",
      "Use two wide spatulas to flip the fish safely."
    ]
  }
];
