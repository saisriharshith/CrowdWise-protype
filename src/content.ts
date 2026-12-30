export type Text = [string, string];
export const words = (en: string, te: string): Text => [en, te];
const w = words;

export const lessons = [
  {
    title: w("Understanding crowd crushes", "జనసందోహ ఒత్తిడి అంటే ఏమిటి?"),
    intro: w(
      "A crowd crush can happen when people are packed so tightly that they lose the ability to move independently. Pressure on the chest can make it difficult to breathe, even while standing.",
      "మనుషులు స్వతంత్రంగా కదలలేనంత దగ్గరగా ఉన్నప్పుడు జనసందోహ ఒత్తిడి ఏర్పడవచ్చు. నిలబడి ఉన్నప్పటికీ ఛాతీపై ఒత్తిడి వల్ల శ్వాస తీసుకోవడం కష్టమవుతుంది.",
    ),
    tips: [
      w(
        "A crowd does not need to be running or panicking for a crush to occur.",
        "పరుగులు లేదా భయాందోళనలు లేకుండానే ఒత్తిడి ఏర్పడవచ్చు.",
      ),
      w(
        "At a narrow entrance, people behind may not see the pressure building ahead.",
        "ఇరుకైన ప్రవేశం వద్ద ముందు పెరుగుతున్న ఒత్తిడి వెనుక వారికి కనిపించకపోవచ్చు.",
      ),
    ],
    example: w(
      "Near the stage people are standing close together. The image alone cannot tell us how much pressure they feel.",
      "వేదిక దగ్గర ప్రజలు దగ్గరగా ఉన్నారు. చిత్రంతో మాత్రమే ఒత్తిడిని నిర్ణయించలేం.",
    ),
  },
  {
    title: w("Early warning signs", "ముందస్తు హెచ్చరిక సంకేతాలు"),
    intro: w(
      "Pay attention when movement becomes stop-and-go, people press against you continuously, or the crowd starts moving you without your control. A surge or someone falling is an urgent warning.",
      "కదలిక పదే పదే ఆగినా, నిరంతరం ఒత్తిడి అనిపించినా, మీ నియంత్రణ లేకుండా జనం మిమ్మల్ని కదిలించినా గమనించండి. ఒక్కసారిగా తోపులాట లేదా ఎవరైనా పడిపోవడం అత్యవసర హెచ్చరిక.",
    ),
    tips: [
      w(
        "Watch density at stairs, gates, and narrow passages.",
        "మెట్లు, గేట్లు, ఇరుకైన మార్గాల వద్ద జనసాంద్రతను గమనించండి.",
      ),
      w(
        "If there is still space, move toward a less crowded area before movement becomes restricted.",
        "ఇంకా స్థలం ఉంటే కదలిక పరిమితం కాకముందే తక్కువ రద్దీ ఉన్న ప్రదేశానికి వెళ్లండి.",
      ),
    ],
    example: w(
      "Visual example: Flow slows at a gate and the space between people closes.",
      "దృశ్య ఉదాహరణ: గేటు వద్ద నడక నెమ్మదించి మనుషుల మధ్య ఖాళీ తగ్గుతుంది.",
    ),
  },
  {
    title: w("Crowd density and movement", "జనసాంద్రత మరియు కదలిక"),
    intro: w(
      "Density describes how many people share a space. Movement can slow when paths merge, even if the rest of the venue looks quiet. Watch how much room people have to change direction.",
      "ఒక ప్రదేశంలో ఎంతమంది ఉన్నారో జనసాంద్రత సూచిస్తుంది. రెండు దారులు కలిసే చోట కదలిక తగ్గవచ్చు. దిశ మార్చడానికి ఎంత స్థలం ఉందో గమనించండి.",
    ),
    tips: [
      w(
        "Compare the space around the stage with the space at the edges.",
        "వేదిక దగ్గరి స్థలాన్ని అంచుల్లో స్థలంతో పోల్చండి.",
      ),
      w(
        "Numbers alone cannot tell you if an area is safe. Look for changes in movement and listen to staff.",
        "సంఖ్యలతో మాత్రమే భద్రతను నిర్ణయించలేం. కదలికల్లో మార్పులు గమనించి సిబ్బంది సూచనలు వినండి.",
      ),
    ],
    example: w(
      "The middle is packed while the outer paths still have space.",
      "మధ్యలో రద్దీ ఉన్నా పక్క దారుల్లో ఖాళీ ఉంది.",
    ),
  },
  {
    title: w("Preventive measures and safe behaviour", "నివారణ చర్యలు, సురక్షిత ప్రవర్తన"),
    intro: w(
      "Notice exits and staffed areas when you arrive. If crowding builds, use an open route early, follow event staff instructions, and avoid forcing your way against the flow.",
      "చేరుకున్న వెంటనే నిష్క్రమణ మార్గాలు, సిబ్బంది ఉన్న ప్రదేశాలను గుర్తించండి. రద్దీ పెరిగితే ముందుగానే తెరిచిన మార్గాన్ని ఉపయోగించండి, సిబ్బంది సూచనలు పాటించండి, ప్రవాహానికి ఎదురుగా బలవంతంగా వెళ్లవద్దు.",
    ),
    tips: [
      w(
        "Pushing can add pressure. Alert staff to crowding if you can do so safely and listen for instructions.",
        "తోస్తే ఒత్తిడి పెరుగుతుంది. సురక్షితమైతే సిబ్బందికి చెప్పి సూచనలు వినండి.",
      ),
      w(
        "Do not bend down for a dropped item in a tightly packed crowd.",
        "దట్టమైన జనసందోహంలో పడిపోయిన వస్తువు కోసం వంగవద్దు.",
      ),
    ],
    example: w(
      "Look for exit signs before the venue fills up.",
      "రద్దీ పెరగకముందు నిష్క్రమణ గుర్తులను చూడండి.",
    ),
  },
  {
    title: w("Emergency awareness and response", "వైద్య అత్యవసర పరిస్థితులు, తక్షణ స్పందన"),
    intro: w(
      "Trouble breathing, collapse, or unresponsiveness can indicate a medical emergency. Alert event staff and contact local emergency services as soon as it is safe.",
      "శ్వాస తీసుకోవడంలో ఇబ్బంది, కుప్పకూలడం లేదా స్పందన లేకపోవడం వైద్య అత్యవసర సంకేతాలు. సురక్షితమైన వెంటనే సిబ్బందిని, స్థానిక అత్యవసర సేవలను సంప్రదించండి.",
    ),
    tips: [
      w(
        "Give the exact location, what happened, and whether the person is responsive or breathing.",
        "ఖచ్చితమైన ప్రదేశం, ఏమి జరిగిందో, వ్యక్తి స్పందిస్తున్నారా లేదా శ్వాస తీసుకుంటున్నారా చెప్పండి.",
      ),
      w(
        "Do not put yourself in danger. Seek trained help and follow the dispatcher’s instructions.",
        "మిమ్మల్ని ప్రమాదంలోకి నెట్టుకోవద్దు. శిక్షణ పొందిన వారి సహాయం తీసుకుని అత్యవసర సూచనలు పాటించండి.",
      ),
    ],
    example: w(
      "Visual example: A nearby steward can relay the location and guide responders.",
      "దృశ్య ఉదాహరణ: దగ్గరలోని సిబ్బంది ప్రదేశాన్ని తెలియజేసి సహాయకులకు దారి చూపగలరు.",
    ),
  },
];

export type Question = {
  prompt: Text;
  choices: Text[];
  correct: number;
  note: Text;
  area?: number;
  visual?: { src: string; alt: Text };
};
export const quiz: Question[] = [
  {
    prompt: w(
      "Which change is an early warning of dangerous crowd pressure?",
      "ప్రమాదకర జనసందోహ ఒత్తిడికి ముందస్తు సంకేతం ఏది?",
    ),
    choices: [
      w("The music gets louder", "సంగీతం బిగ్గరగా వినిపించడం"),
      w("People can no longer choose their own pace", "జనం తమ వేగంతో కదలలేకపోవడం"),
      w("A second exit is opened", "మరో నిష్క్రమణ ద్వారం తెరవడం"),
      w("People spread into an open area", "జనం ఖాళీ ప్రాంతంలో విస్తరించడం"),
    ],
    correct: 1,
    area: 0,
    note: w(
      "Losing control of your movement means crowd pressure is building.",
      "మీ కదలికపై నియంత్రణ కోల్పోవడం ఒత్తిడి పెరుగుతోందని సూచిస్తుంది.",
    ),
  },
  {
    prompt: w(
      "A narrow gate is getting crowded. A staffed alternate route is open. What should you do?",
      "ఇరుకైన గేటు వద్ద రద్దీ పెరుగుతోంది. సిబ్బంది ఉన్న మరో మార్గం తెరిచి ఉంది. ఏం చేస్తారు?",
    ),
    choices: [
      w("Wait until the crowd stops moving", "జనం పూర్తిగా ఆగేవరకు వేచి ఉండడం"),
      w("Push through the main gate", "ప్రధాన గేటు వైపు తోసుకుంటూ వెళ్లడం"),
      w("Use the open route while you have space", "స్థలం ఉండగానే తెరిచిన మార్గాన్ని ఉపయోగించడం"),
      w("Climb a barrier", "అడ్డంకిని ఎక్కడం"),
    ],
    correct: 2,
    area: 1,
    note: w(
      "Use a staffed, open route early rather than entering a bottleneck.",
      "ఇరుకైన మార్గంలోకి వెళ్లకుండా ముందుగానే సిబ్బంది ఉన్న తెరిచిన మార్గాన్ని వాడండి.",
    ),
  },
  {
    prompt: w(
      "Someone nearby collapses and does not respond. What is the safest first response?",
      "దగ్గరలో ఒకరు కుప్పకూలి స్పందించడం లేదు. సురక్షితమైన తొలి చర్య ఏది?",
    ),
    choices: [
      w(
        "Alert staff and emergency services with the exact location",
        "ఖచ్చితమైన ప్రదేశాన్ని సిబ్బందికి, అత్యవసర సేవలకు తెలియజేయడం",
      ),
      w("Assume someone else has called", "మరెవరో ఫోన్ చేశారని అనుకోవడం"),
      w("Give the person food or drink", "ఆహారం లేదా పానీయం ఇవ్వడం"),
      w("Push through the crowd to move them alone", "జనాన్ని తోసుకుంటూ ఒంటరిగా వారిని తరలించడం"),
    ],
    correct: 0,
    area: 2,
    note: w(
      "Get trained help quickly, describe the person’s condition, and follow official instructions.",
      "శిక్షణ పొందిన సహాయం త్వరగా పొందండి, వ్యక్తి పరిస్థితిని వివరించండి, అధికారిక సూచనలు పాటించండి.",
    ),
  },
  {
    prompt: w(
      "Can a crowd crush happen if no one is running?",
      "ఎవరూ పరుగెత్తకపోయినా జనసందోహ ఒత్తిడి ఏర్పడగలదా?",
    ),
    choices: [
      w("No, it requires a stampede", "లేదు, తొక్కిసలాట అవసరం"),
      w("Only at indoor events", "భవనాల్లో జరిగే కార్యక్రమాల్లో మాత్రమే"),
      w("Yes, pressure can build in a stationary crowd", "అవును, కదలని గుంపులోనూ ఒత్తిడి పెరగవచ్చు"),
      w("Only if people have already fallen", "ఎవరైనా పడిపోయిన తర్వాత మాత్రమే"),
    ],
    correct: 2,
    area: 0,
    note: w(
      "Crowd pressure can build even if people are standing still.",
      "జనం కదలకుండా నిలబడ్డా ఒత్తిడి పెరగవచ్చు.",
    ),
  },
];

const mythFact = [w("Myth", "అపోహ"), w("Fact", "నిజం")];
export const myths: Question[] = [
  {
    prompt: w(
      "Crowd crushes only happen when people panic.",
      "ప్రజలు భయపడినప్పుడు మాత్రమే జనసందోహ ఒత్తిడి ఏర్పడుతుంది.",
    ),
    choices: mythFact,
    correct: 0,
    note: quiz[3].note,
  },
  {
    prompt: w(
      "It helps to identify more than one exit when you arrive.",
      "చేరుకున్నప్పుడు ఒకటి కంటే ఎక్కువ నిష్క్రమణ మార్గాలను గుర్తించడం ఉపయోగకరం.",
    ),
    choices: mythFact,
    correct: 1,
    note: w(
      "An alternate exit gives you another option if your original route becomes crowded or closed.",
      "మొదటి మార్గం రద్దీగా మారినా లేదా మూసుకున్నా మరో నిష్క్రమణ మార్గం ఉపయోగపడుతుంది.",
    ),
  },
  {
    prompt: w(
      "It is safe to bend down for your phone whenever you drop it.",
      "ఫోన్ పడిపోయినప్పుడల్లా వంగి తీసుకోవడం సురక్షితం.",
    ),
    choices: mythFact,
    correct: 0,
    note: lessons[3].tips[1],
  },
];

export const stages = [
  {
    title: w("Room to move", "కదలడానికి స్థలం"),
    label: w("Normal crowd", "సాధారణ రద్దీ"),
    desc: w(
      "You arrive at an outdoor concert. People can walk freely and stewards are visible.",
      "మీరు బహిరంగ సంగీత కార్యక్రమానికి వచ్చారు. జనం స్వేచ్ఛగా నడుస్తున్నారు, సిబ్బంది కనిపిస్తున్నారు.",
    ),
    question: {
      prompt: w(
        "What can you do now to prepare, while the crowd is still moving freely?",
        "జనం స్వేచ్ఛగా కదులుతున్నప్పుడే ఎలా సిద్ధం కావచ్చు?",
      ),
      choices: [
        w("Locate exits and note where the stewards are", "నిష్క్రమణలు, సిబ్బంది ఉన్న ప్రదేశాలను గుర్తించడం"),
        w("Assume the entrance is the only way out", "ప్రవేశమే ఏకైక నిష్క్రమణ అనుకోవడం"),
        w("Wait for an emergency before looking around", "అత్యవసరం వచ్చే వరకు వేచి ఉండడం"),
        w("Ignore the venue announcements", "ప్రాంగణ ప్రకటనలను పట్టించుకోకపోవడం"),
      ],
      correct: 0,
      note: myths[1].note,
    },
  },
  {
    title: w("Space is closing in", "ఖాళీ తగ్గుతోంది"),
    label: w("Density rising", "పెరుగుతున్న జనసాంద్రత"),
    desc: w(
      "Another group arrives and the main gate begins to bottleneck. A staffed side route is still clear.",
      "మరో గుంపు వస్తోంది, ప్రధాన గేటు ఇరుకవుతోంది. సిబ్బంది ఉన్న పక్క మార్గం ఇంకా ఖాళీగా ఉంది.",
    ),
    question: quiz[1],
  },
  {
    title: w("Movement is restricted", "కదలిక పరిమితమైంది"),
    label: w("Restricted movement", "పరిమిత కదలిక"),
    desc: w(
      "The crowd comes to a stop. You can no longer move at your own pace, and pressure is building.",
      "జనం ఆగిపోయారు. మీ వేగంతో కదలలేరు, ఒత్తిడి పెరుగుతోంది.",
    ),
    question: {
      prompt: w(
        "What is the safer response when you cannot move freely?",
        "స్వేచ్ఛగా కదలలేనప్పుడు సురక్షితమైన చర్య ఏది?",
      ),
      choices: [
        w("Force your way through", "బలవంతంగా తోసుకుంటూ వెళ్లడం"),
        w("Bend down to look for a gap", "ఖాళీ కోసం వంగి చూడడం"),
        w("Avoid pushing and alert staff if safe", "తోసుకోకుండా సురక్షితమైతే సిబ్బందికి చెప్పడం"),
        w("Hold tightly to a rigid barrier", "గట్టి అడ్డంకిని గట్టిగా పట్టుకోవడం"),
      ],
      correct: 2,
      note: lessons[3].tips[0],
    },
  },
  {
    title: w("Someone needs help", "ఒకరికి సహాయం అవసరం"),
    label: w("Danger conditions", "ప్రమాదకర పరిస్థితి"),
    desc: w(
      "Someone has collapsed near the gate. Stewards are within calling distance.",
      "గేటు దగ్గర ఒకరు కుప్పకూలారు. పిలిస్తే వినగల దూరంలో సిబ్బంది ఉన్నారు.",
    ),
    question: quiz[2],
  },
];

export const hotspots = [
  {
    x: 50,
    y: 36,
    title: w("Narrow gate", "ఇరుకైన గేటు"),
    note: w(
      "A narrow opening can slow people leaving while others continue arriving.",
      "ఇరుకైన ద్వారం నుంచి బయటకు వెళ్లడం నెమ్మదిస్తుంది, వెనుక నుంచి ఇంకా జనం రావచ్చు.",
    ),
  },
  {
    x: 43,
    y: 61,
    title: w("Dense crowd", "దట్టమైన జనసందోహం"),
    note: w(
      "When gaps close and people can no longer move independently, pressure can build.",
      "ఖాళీలు తగ్గి జనం స్వతంత్రంగా కదలలేనప్పుడు ఒత్తిడి పెరుగుతుంది.",
    ),
  },
  {
    x: 23,
    y: 83,
    title: w("Converging paths", "కలిసే దారులు"),
    note: w(
      "Two streams of people joining a narrow lane can increase crowding at the junction.",
      "రెండు వైపుల నుంచి జనం ఇరుకైన దారిలో కలిసినప్పుడు కూడలి వద్ద రద్దీ పెరుగుతుంది.",
    ),
  },
  {
    x: 86,
    y: 46,
    title: w("Open side exit", "తెరిచి ఉన్న పక్క ద్వారం"),
    note: w(
      "This clear exit is not a danger indicator. It offers another route away from the congestion.",
      "ఈ ఖాళీ ద్వారం ప్రమాద సంకేతం కాదు. ఇది రద్దీ నుంచి బయటకు వెళ్లేందుకు మరో దారి.",
    ),
  },
];

export const densityCheck: Question = {
  prompt: w(
    "Does an open area at the back rule out crowding at the stage?",
    "వెనుక ఖాళీ ఉంటే వేదిక వద్ద రద్దీ ఉండదా?",
  ),
  choices: [
    w("Yes, the whole venue is safe", "అవును, ప్రాంగణమంతా సురక్షితం"),
    w("No, density varies across the venue", "కాదు, ప్రాంతాన్ని బట్టి రద్దీ మారుతుంది"),
  ],
  correct: 1,
  note: lessons[2].example,
  area: 0,
};
export const checks: Question[] = [myths[0], quiz[0], densityCheck, myths[1], quiz[2]];

export const games = [
  {
    icon: "target",
    title: w("Spot the Danger", "ప్రమాదాన్ని గుర్తించండి"),
    text: w(
      "Find three warning signs in an illustrated event scene.",
      "కార్యక్రమ దృశ్యంలో మూడు హెచ్చరిక సంకేతాలను గుర్తించండి.",
    ),
  },
  {
    icon: "compass",
    title: w("What Would You Do?", "మీరు ఏం చేస్తారు?"),
    text: w(
      "Choose a safer response in three realistic situations.",
      "మూడు వాస్తవిక పరిస్థితుల్లో సురక్షితమైన స్పందనను ఎంచుకోండి.",
    ),
  },
  {
    icon: "alert",
    title: w("Myth or Fact?", "అపోహా, నిజమా?"),
    text: w(
      "Separate useful safety knowledge from common misconceptions.",
      "ఉపయోగకరమైన భద్రతా జ్ఞానాన్ని సాధారణ అపోహల నుంచి వేరు చేయండి.",
    ),
  },
] as const;
