import { quiz, words as w, type Question, type Text } from "./content.ts";

const question = (prompt: Text, choices: Text[], correct: number, note: Text): Question =>
  ({ prompt, choices, correct, note });

export const flowDescription = w(
  "Two diagrams: A shows dots with gaps between them on a wide path. B shows dots packed together before a narrow opening.",
  "రెండు చిత్రాలు: Aలో వెడల్పైన దారిలో చుక్కల మధ్య ఖాళీ ఉంది. Bలో ఇరుకైన ద్వారం ముందు చుక్కలు దగ్గరగా ఉన్నాయి.",
);

const identifyFlow = {
  ...question(
    w("Which diagram shows a bottleneck?", "ఏ చిత్రం ఇరుకైన చోట రద్దీని చూపుతోంది?"),
    [w("Diagram A", "చిత్రం A"), w("Diagram B", "చిత్రం B"), w("Both diagrams", "రెండు చిత్రాలు")],
    1,
    w("In B the path narrows and people bunch up before the opening. A has room between people and no narrow point.", "Bలో దారి ఇరుకవుతుంది, ద్వారం ముందు జనం గుమిగూడతారు. Aలో అంతరం ఉంది, ఇరుకైన చోటు లేదు."),
  ),
  visual: { src: "/crowd-flow.svg", alt: flowDescription },
};

export const curriculum = [
  {
    minutes: 2,
    objectives: [
      w("Explain what a crowd crush is.", "జనసందోహ ఒత్తిడి అంటే ఏమిటో వివరించండి."),
      w("Recognise why a crowd can become dangerous even when nobody is running.", "ఎవరూ పరుగెత్తకున్నా రద్దీ ఎలా ప్రమాదకరం అవుతుందో గుర్తించండి."),
    ],
    concept: w("A packed crowd and a crush are not the same. The danger is pressure: when bodies press tightly together, someone may lose room to move or breathe. People arriving from behind may not see what is happening ahead.", "దట్టమైన గుంపు, జనసందోహ ఒత్తిడి ఒకటే కాదు. శరీరాలు బిగుతుగా నొక్కుకున్నప్పుడు కదలడానికి లేదా శ్వాసకు ఇబ్బంది కలగవచ్చు. వెనుక నుంచి వచ్చేవారికి ముందు పరిస్థితి కనిపించకపోవచ్చు."),
    scenario: w("At a concert, the front rows stop moving while more people arrive from behind. No one is running, but the people at the front can no longer turn or step back.", "కచేరీలో ముందు వరుసలు ఆగిపోయినా వెనుక నుంచి జనం వస్తూనే ఉన్నారు. ఎవరూ పరుగెత్తడం లేదు, కానీ ముందు ఉన్నవారు తిరగలేరు లేదా వెనక్కి అడుగు వేయలేరు."),
    action: w("If you are still in a less crowded area, avoid joining the packed section. Alert venue staff if you can do so safely.", "మీరు ఇంకా తక్కువ రద్దీ ఉన్న చోట ఉంటే దట్టమైన గుంపులోకి వెళ్లవద్దు. సురక్షితంగా చేయగలిగితే సిబ్బందికి తెలియజేయండి."),
    assessment: [
      question(w("Why can someone struggle to breathe while still standing?", "నిలబడి ఉన్నా శ్వాస తీసుకోవడం ఎందుకు కష్టమవుతుంది?"), [w("Pressure on their chest", "ఛాతీపై ఒత్తిడి"), w("Because everyone is running", "అందరూ పరుగెత్తడం వల్ల"), w("Because the lights are dim", "వెలుతురు తక్కువగా ఉండటం వల్ల")], 0, w("Chest pressure can restrict breathing without a fall. Running and lighting do not explain the pressure.", "పడిపోకున్నా ఛాతీపై ఒత్తిడి శ్వాసను అడ్డుకోవచ్చు. పరుగు లేదా వెలుతురు దీనికి కారణం కాదు.")),
      question(w("The front rows cannot turn and people are still arriving. What matters most?", "ముందు వరుసలు తిరగలేకపోతున్నా జనం వస్తున్నారు. ముఖ్యంగా ఏది గమనించాలి?"), [w("Whether the concert is indoors", "కచేరీ భవనం లోపల జరుగుతోందా"), w("Whether people are shouting", "జనం అరుస్తున్నారా"), w("People have lost the space to move", "జనం కదిలే స్థలం కోల్పోయారు")], 2, w("Loss of independent movement is a sign that pressure can build even without noise or panic.", "అరుపులు లేదా భయాందోళనలు లేకపోయినా స్వతంత్ర కదలిక లేకపోవడం ఒత్తిడి పెరగవచ్చని సూచిస్తుంది.")),
    ],
  },
  {
    minutes: 2,
    objectives: [
      w("Spot stop-and-go movement and shrinking gaps.", "ఆగుతూ సాగే కదలికను, తగ్గుతున్న ఖాళీలను గుర్తించండి."),
      w("Decide when to move toward more space or alert staff.", "ఎప్పుడు ఖాళీ ప్రదేశానికి వెళ్లాలో, సిబ్బందికి చెప్పాలో నిర్ణయించండి."),
    ],
    concept: w("Look for several changes together: gaps close, walking becomes stop-and-go, and people can no longer choose their own pace. Someone falling or a sudden surge needs urgent attention.", "మార్పులను కలిపి చూడండి: ఖాళీలు తగ్గుతాయి, నడక ఆగుతూ సాగుతుంది, జనం తమ వేగాన్ని ఎంచుకోలేరు. ఎవరైనా పడిపోతే లేదా ఒక్కసారిగా తోపులాట జరిగితే వెంటనే గమనించాలి."),
    scenario: w("A queue by the festival gate advances a step, stops, and bunches up again. People in a less crowded space outside the queue still have room to choose where to go.", "పండుగ గేటు వద్ద వరుస ఒక అడుగు ముందుకు వేసి ఆగుతుంది, మళ్లీ గుమిగూడుతుంది. వరుస బయట తక్కువ రద్దీ ఉన్న చోట ఇంకా దిశ ఎంచుకోవచ్చు."),
    action: w("If you have space and an open route, move toward a less crowded area early. If movement is already restricted, avoid pushing and alert staff if safe.", "స్థలం, తెరిచిన దారి ఉంటే ముందుగానే తక్కువ రద్దీ ఉన్న చోటుకు వెళ్లండి. కదలిక ఇప్పటికే పరిమితమైతే తోసుకోవద్దు, సురక్షితమైతే సిబ్బందికి చెప్పండి."),
    assessment: [
      question(w("Which pair of changes deserves attention at a gate?", "గేటు వద్ద ఏ రెండు మార్పులు గమనించాలి?"), [w("Lights dim and music starts", "వెలుతురు తగ్గి సంగీతం మొదలవుతుంది"), w("Walking repeatedly stops and gaps are closing", "నడక పదేపదే ఆగి ఖాళీలు తగ్గుతున్నాయి"), w("People spread out and walk freely", "జనం విస్తరించి స్వేచ్ఛగా నడుస్తున్నారు")], 1, w("Stopping and shrinking gaps together suggest movement is becoming restricted. Sound and lighting do not show how the crowd is moving.", "ఆగడం, ఖాళీలు తగ్గడం కలిసి కదలిక పరిమితమవుతోందని సూచిస్తాయి. శబ్దం, వెలుతురు కదలికను చూపవు.")),
      question(w("The queue is bunching up. You are outside it and still have a clear route. What can you do?", "వరుస గుమిగూడుతోంది. మీరు బయట ఉన్నారు, దారి ఖాళీగా ఉంది. ఏమి చేయవచ్చు?"), [w("Move toward a less crowded area early", "ముందుగానే తక్కువ రద్దీ ఉన్న చోటుకు వెళ్లండి"), w("Enter the queue to see why it stopped", "ఎందుకు ఆగిందో చూడటానికి వరుసలోకి వెళ్లండి"), w("Wait until you can no longer move", "కదలలేనంత వరకు ఆగండి")], 0, w("An open route lets you move away before movement becomes restricted. Entering or waiting can reduce your options.", "కదలిక పరిమితం కాకముందే తెరిచిన దారిలో వెళ్లవచ్చు. వరుసలో చేరడం లేదా ఆగడం వల్ల అవకాశాలు తగ్గవచ్చు.")),
    ],
  },
  {
    minutes: 3,
    objectives: [
      w("Tell density and flow apart.", "జనసాంద్రత, ప్రవాహం మధ్య తేడా తెలుసుకోండి."),
      w("Identify a bottleneck and explain why space can vary within the same venue.", "ఇరుకైన చోట రద్దీని గుర్తించి, ఒకే ప్రాంగణంలో ఖాళీ ఎందుకు మారుతుందో వివరించండి."),
    ],
    concept: w("Density means how many people share a space. Flow is how people move through it. When two paths merge or a lane narrows, people may arrive faster than they can pass. The point where they bunch up is a bottleneck.", "జనసాంద్రత అంటే ఒక చోట ఎంతమంది ఉన్నారు. ప్రవాహం అంటే వారు ఎలా కదులుతున్నారు. దారులు కలిస్తే లేదా ఇరుకైతే, దాటేవారికంటే వచ్చేవారు ఎక్కువ కావచ్చు. గుమిగూడే ఇరుకైన చోటే అడ్డంకి."),
    scenario: w("At an arena, the back of the hall is clear while two lines merge at a small gate. Both conditions can exist at the same time.", "అరేనాలో వెనుక భాగం ఖాళీగా ఉన్నా రెండు వరుసలు చిన్న గేటు వద్ద కలుస్తాయి. రెండు పరిస్థితులు ఒకేసారి ఉండవచ్చు."),
    action: w("Look at how people are moving where you plan to go. Do not assume that an open space elsewhere means your route is clear. Follow staff directions.", "మీరు వెళ్లే చోట జనం ఎలా కదులుతున్నారో గమనించండి. వేరే చోట ఖాళీ ఉందని మీ దారి ఖాళీగా ఉందనుకోవద్దు. సిబ్బంది సూచనలు పాటించండి."),
    diagram: true,
    assessment: [
      identifyFlow,
      question(w("Two groups arrive at a narrow gate faster than they can pass. What happens to the flow?", "రెండు గుంపులు ఇరుకైన గేటు దాటే వేగం కంటే ఎక్కువ వేగంగా చేరుతున్నాయి. ప్రవాహం ఎలా మారుతుంది?"), [w("The gate becomes wider", "గేటు వెడల్పవుతుంది"), w("Everyone moves at their own pace", "అందరూ తమ వేగంతో కదులుతారు"), w("People can bunch up before the gate", "గేటు ముందు జనం గుమిగూడవచ్చు")], 2, w("A narrow gate limits how quickly people get through, so a queue can build up before it.", "ఇరుకైన గేటు దాటే వేగాన్ని పరిమితం చేస్తుంది, అందుకే ముందు వరుస పెరుగుతుంది.")),
    ],
  },
  {
    minutes: 2,
    objectives: [
      w("Plan routes and find staff on arrival.", "చేరుకున్నప్పుడు దారులను, సిబ్బందిని గుర్తించండి."),
      w("Make safer choices when walking space starts to shrink.", "కదిలే స్థలం తగ్గినప్పుడు సురక్షిత నిర్ణయాలు తీసుకోండి."),
    ],
    concept: w("Find more than one marked exit and locate event staff. An alternate route is useful only if it is open, appropriate for your needs, and staff say it can be used.", "ఒకటి కంటే ఎక్కువ గుర్తించిన నిష్క్రమణలను, సిబ్బందిని గుర్తించండి. తెరిచి ఉండి, మీకు అనువుగా ఉండి, సిబ్బంది అనుమతిస్తేనే ప్రత్యామ్నాయ దారి ఉపయోగపడుతుంది."),
    scenario: w("At a match, you notice the main concourse crowding after the whistle. A steward directs people along an open corridor before it fills.", "మ్యాచ్ ముగిశాక ప్రధాన దారిలో రద్దీ పెరుగుతుంది. ఖాళీ దారి నిండకముందే సిబ్బంది ప్రజలను ఆ దారిలో పంపుతున్నారు."),
    action: w("Follow staff directions while you have room to move. If space is already limited, avoid pushing or bending down for a dropped item.", "కదలడానికి స్థలం ఉన్నప్పుడే సిబ్బంది సూచనలు పాటించండి. స్థలం పరిమితమైతే తోసుకోవద్దు లేదా పడిపోయిన వస్తువు కోసం వంగవద్దు."),
    assessment: [
      question(w("What should you check when you first enter a venue?", "ప్రాంగణంలోకి మొదట ప్రవేశించినప్పుడు ఏది చూడాలి?"), [w("Only the entrance you used", "మీరు ఉపయోగించిన ప్రవేశం మాత్రమే"), w("Marked exits and where to find staff", "గుర్తించిన నిష్క్రమణలు, సిబ్బంది ఉన్న చోటు"), w("Only where the stage is", "వేదిక ఉన్న చోటు మాత్రమే")], 1, w("Knowing more than one exit and where staff are gives you another option if the original route becomes crowded.", "మొదటి దారి రద్దీగా మారితే మరో నిష్క్రమణ, సిబ్బంది ఉన్న చోటు తెలుసుకోవడం ఉపయోగపడుతుంది.")),
      question(w("Your phone drops while you are in a tightly packed crowd. What should you avoid?", "దట్టమైన గుంపులో మీ ఫోన్ పడిపోయింది. ఏది చేయకూడదు?"), [w("Listening for staff directions", "సిబ్బంది సూచనలు వినడం"), w("Leaving the phone where it fell", "ఫోన్ పడిన చోటే వదలడం"), w("Bending down to pick it up", "తీసుకోవడానికి వంగడం")], 2, w("Bending down in tightly packed conditions can make it harder to stay upright. Keep your attention on safety rather than the item.", "దట్టమైన రద్దీలో వంగితే నిలబడటం కష్టమవచ్చు. వస్తువు కంటే భద్రతపై దృష్టి పెట్టండి.")),
    ],
  },
  {
    minutes: 2,
    objectives: [
      w("Recognise signs that someone may need urgent help.", "ఎవరికైనా అత్యవసర సహాయం అవసరమయ్యే సంకేతాలను గుర్తించండి."),
      w("Tell responders where you are and what you can observe.", "సహాయకులకు ప్రదేశం, మీరు గమనించిన విషయాలు చెప్పండి."),
    ],
    concept: w("Collapse, unresponsiveness, and trouble breathing are reasons to seek urgent help. If the area is unsafe, do not put yourself in danger to reach someone. Alert staff and contact local emergency services as soon as it is safe.", "కుప్పకూలడం, స్పందన లేకపోవడం, శ్వాస ఇబ్బంది అత్యవసర సహాయం అవసరమయ్యే సంకేతాలు. ప్రదేశం సురక్షితం కాకపోతే మీరే ప్రమాదంలోకి వెళ్లవద్దు. సురక్షితమైన వెంటనే సిబ్బందికి, స్థానిక అత్యవసర సేవలకు తెలియజేయండి."),
    scenario: w("A person collapses near the east gate. A nearby steward can reach the response team. Naming the gate or another landmark helps them find the person faster.", "తూర్పు గేటు దగ్గర ఒకరు కుప్పకూలారు. దగ్గరలోని సిబ్బంది సహాయక బృందాన్ని పిలవగలరు. గేటు లేదా గుర్తించగల ప్రదేశాన్ని చెబితే త్వరగా కనుగొంటారు."),
    action: w("Give the exact location, what happened, and whether the person is responsive or breathing if you know. Follow the dispatcher’s instructions.", "ఖచ్చితమైన ప్రదేశం, ఏమి జరిగిందో, మీకు తెలిస్తే వ్యక్తి స్పందిస్తున్నారా లేదా శ్వాస తీసుకుంటున్నారా చెప్పండి. అత్యవసర సిబ్బంది సూచనలు పాటించండి."),
    assessment: [
      question(w("Which message gives a responder useful information?", "సహాయకులకు ఏ సందేశం ఉపయోగపడుతుంది?"), [w("Someone collapsed by the east gate and is not responding", "తూర్పు గేటు దగ్గర ఒకరు కుప్పకూలి స్పందించడం లేదు"), w("Something happened somewhere inside", "లోపల ఎక్కడో ఏదో జరిగింది"), w("It is crowded, but I did not say where", "రద్దీగా ఉంది, కానీ ఎక్కడో చెప్పలేదు")], 0, w("The gate identifies the location, and the collapse and lack of response describe the emergency.", "గేటు ప్రదేశాన్ని తెలియజేస్తుంది. కుప్పకూలడం, స్పందన లేకపోవడం అత్యవసర పరిస్థితిని వివరిస్తాయి.")),
      question(w("A person is down beyond a dangerously crowded area. What should you do?", "ప్రమాదకర రద్దీకి అవతల ఒకరు పడిపోయారు. ఏమి చేయాలి?"), [w("Push through to reach them alone", "ఒంటరిగా తోసుకుంటూ వారి వద్దకు వెళ్లండి"), w("Seek trained help without putting yourself in danger", "మీరే ప్రమాదంలో పడకుండా శిక్షణ పొందిన సహాయం కోరండి"), w("Assume everyone else has called", "మరెవరో పిలిచారని భావించండి")], 1, w("Alert staff and contact emergency services when safe. Pushing can put you and others at risk, and someone may not have called yet.", "సురక్షితమైతే సిబ్బందికి, అత్యవసర సేవలకు చెప్పండి. తోసుకోవడం ప్రమాదకరం, ఇంకా ఎవరూ పిలవకపోయి ఉండవచ్చు.")),
    ],
  },
];

// One comprehensive assessment, with one distinct question for each module.
export const finalQuiz: Question[] = [
  quiz[3], quiz[0],
  question(w("The back of the hall is open. What can you conclude about the front rows?", "హాలు వెనుక ఖాళీగా ఉంది. ముందు వరుసల గురించి ఏం చెప్పగలం?"), [w("They must also have room", "అక్కడ కూడా ఖాళీ ఉండాలి"), w("You cannot tell; density varies within a venue", "చెప్పలేం; ప్రాంగణంలో జనసాంద్రత మారుతుంది"), w("There cannot be a bottleneck", "ఇరుకైన చోట రద్దీ ఉండదు")], 1, w("Crowding can be local. An open area at the back does not rule out crowding or restricted movement elsewhere.", "రద్దీ ఒక చోటే ఉండవచ్చు. వెనుక ఖాళీ ఉందని మిగతా చోట్ల రద్దీ లేదా పరిమిత కదలిక లేదని కాదు.")),
  quiz[1], quiz[2],
];
