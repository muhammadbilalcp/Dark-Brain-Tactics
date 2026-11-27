export const BRAND_INFO = {
  name: 'DARK BRAIN TACTICS',
  handle: '@darkbrain.tactics',
  instagramUrl:
    'https://www.instagram.com/darkbrain.tactics?jplx=MTVkMjJkYjBjaWIwdQ%3D%3D&utm_source=qr',
  email: 'muhammadbilalcp@gmail.com',
  whatsappDisplay: '8714123879',
  whatsappUrl: 'https://wa.me/918714123879',
  logoSrc: '/assets/aistudio/IMG_2728_5f45f4ba.jpeg',
} as const;

export type TacticCategory =
  | 'Persuasion'
  | 'Body Language'
  | 'Cognitive Biases'
  | 'Defense Moves';

export interface DailyEdgeCard {
  id: string;
  code: string;
  category: string;
  title: string;
  principle: string;
  signal: string;
  counterMove: string;
}

export interface VaultTactic {
  id: string;
  code: string;
  name: string;
  category: TacticCategory;
  howItWorks: string;
  realWorldExample: string;
  howToCounter: string;
}

export interface QuizOption {
  id: string;
  label: string;
  text: string;
  points: number;
  feedback: string;
  isOptimal?: boolean;
}

export interface QuizQuestion {
  id: string;
  scenarioNumber: number;
  context: string;
  scenario: string;
  options: QuizOption[];
}

export interface QuizArchetype {
  minScore: number;
  maxScore: number;
  title: string;
  tagline: string;
  summary: string;
  strengths: string;
  blindSpot: string;
}

export interface MediaBreakdown {
  id: string;
  subject: string;
  source: string;
  tacticTitle: string;
  summary: string;
  corePrinciple: string;
  signatureMove: string;
  realLifeDefense: string;
}

export const DAILY_EDGE_CARDS: DailyEdgeCard[] = [
  {
    id: 'edge-01',
    code: 'DBT-01',
    category: 'Power Law',
    title: 'Strategic Ambiguity',
    principle:
      'Never commit to a rigid position before the other party reveals their true leverage and bottom line.',
    signal:
      'Someone answers a direct question with a broader philosophical framing or asks what you think first.',
    counterMove:
      'Respond with calm precision: "Before I weigh in, what outcome are you specifically trying to reach?"',
  },
  {
    id: 'edge-02',
    code: 'DBT-02',
    category: 'Persuasion',
    title: 'The Contrast Principle',
    principle:
      'A moderate request feels cheap or effortless immediately after an extreme request is rejected.',
    signal:
      'A counterparty opens with an absurd demand, watches you flinch, then "generously" drops to what they wanted all along.',
    counterMove:
      'Evaluate every proposal on standalone market value, completely ignoring the initial anchor they threw out.',
  },
  {
    id: 'edge-03',
    code: 'DBT-03',
    category: 'Cognitive Bias',
    title: 'Scarcity Compression',
    principle:
      'Artificial deadlines hijack the prefrontal cortex, forcing fast emotional compliance over analytical review.',
    signal:
      'Phrases like "This offer expires tonight" or "Two other people are already ready to sign."',
    counterMove:
      'Slow the tempo intentionally: "If it requires an instant decision right now, my default answer is no."',
  },
  {
    id: 'edge-04',
    code: 'DBT-04',
    category: 'Defense Move',
    title: 'Tactical Silence (4-Second Hold)',
    principle:
      'Humans instinctively rush to fill conversational vacuums—often leaking their real motive or conceding terms.',
    signal:
      'A person delivers a half-truth or unfair offer and watches your face closely for quick validation.',
    counterMove:
      'Hold steady eye contact and wait four full seconds without nodding. Let the silence force them to clarify.',
  },
  {
    id: 'edge-05',
    code: 'DBT-05',
    category: 'Persuasion',
    title: 'Pre-Suasion Framing',
    principle:
      'What you focus someone’s attention on right before making an ask silently dictates how they judge the ask.',
    signal:
      'Someone brings up loyalty, past favors, or an urgent crisis minutes before requesting an inconvenient favor.',
    counterMove:
      'Separate the emotional warm-up from the transaction: "I appreciate our history—now let’s look at the request on its own terms."',
  },
  {
    id: 'edge-06',
    code: 'DBT-06',
    category: 'Cognitive Bias',
    title: 'Intermittent Reinforcement',
    principle:
      'Unpredictable rewards create far stronger psychological fixation than consistent kindness ever could.',
    signal:
      'Cycles of intense warmth and sudden cold withdrawal that leave you constantly guessing where you stand.',
    counterMove:
      'Judge patterns over a 30-day baseline, not peak moments. Consistency is respect; unpredictability is leverage.',
  },
  {
    id: 'edge-07',
    code: 'DBT-07',
    category: 'Power Law',
    title: 'The Zeigarnik Hook',
    principle:
      'The brain obsesses over unfinished loops and unresolved tension far longer than completed conversations.',
    signal:
      'Vague teasers like "We need to talk later about something serious" designed to occupy your mental bandwidth all day.',
    counterMove:
      'Close the loop immediately or refuse the bait: "Share the topic in one sentence now, or we can address it when we meet."',
  },
  {
    id: 'edge-08',
    code: 'DBT-08',
    category: 'Body Language',
    title: 'Feet Direction Tell',
    principle:
      'While people tightly control their facial smile, their feet subconsciously point toward where they want to exit or who holds authority.',
    signal:
      'Someone’s torso faces you politely, but one foot is pivoted cleanly toward the doorway or another person.',
    counterMove:
      'Deliver your key point in one crisp sentence and end the interaction on your own terms before their attention drifts.',
  },
  {
    id: 'edge-09',
    code: 'DBT-09',
    category: 'Defense Move',
    title: 'Fogging (Non-Defensive Agreement)',
    principle:
      'Manipulators feed on defensive resistance; agreeing with the sliver of truth in a critique starves an argument instantly.',
    signal:
      'Provocative exaggerations like "You never listen to anyone else’s schedule."',
    counterMove:
      'Respond calmly without absorbing false blame: "You’re right that Tuesday’s meeting ran late. Here is how I’m handling tomorrow."',
  },
  {
    id: 'edge-10',
    code: 'DBT-10',
    category: 'Cognitive Bias',
    title: 'The Halo Spillover',
    principle:
      'Confidence, sharp grooming, or articulate delivery tricks the mind into assuming competence and integrity.',
    signal:
      'A polished speaker skips concrete numbers or verifiable proof and relies heavily on poise and certainty.',
    counterMove:
      'Strip away delivery charisma and audit the facts on paper: "What are the exact metrics behind that claim?"',
  },
  {
    id: 'edge-11',
    code: 'DBT-11',
    category: 'Persuasion',
    title: 'Guilt-Debt Reciprocity',
    principle:
      'An unsolicited small favor creates an unconscious psychological debt that manipulators cash in for a much larger ask later.',
    signal:
      'Someone insists on covering a minor cost or doing an unasked favor, then reminds you of it when asking for a boundary compromise.',
    counterMove:
      'Decline unrequested favors that carry unspoken strings, or name the separation cleanly if reciprocity is weaponized.',
  },
  {
    id: 'edge-12',
    code: 'DBT-12',
    category: 'Defense Move',
    title: 'Mirror Questioning',
    principle:
      'Repeating the last 2–3 critical words of someone’s claim with an upward tone forces them to reveal hidden assumptions.',
    signal:
      'Vague pressure statements like "Everyone on the team thinks you should take this on."',
    counterMove:
      'Ask softly: "Everyone on the team?" Watch vague generalizations collapse into specifics.',
  },
];

export const TACTICS_VAULT: VaultTactic[] = [
  {
    id: 'tactic-01',
    code: 'PRS-01',
    name: 'Door-in-the-Face Technique',
    category: 'Persuasion',
    howItWorks:
      'A persuader opens with an unreasonably large request they expect you to reject, then immediately retreats to a smaller target request—making you feel obligated to meet them halfway.',
    realWorldExample:
      'A colleague asks you to take over their entire weekend shift; when you say no, they immediately ask if you can at least cover their 3-hour Friday afternoon report.',
    howToCounter:
      'Decouple the second ask from the first. Ask yourself: "If they had started with this smaller request, would I have agreed?" If not, decline cleanly without guilt.',
  },
  {
    id: 'tactic-02',
    code: 'PRS-02',
    name: 'Forced Teaming',
    category: 'Persuasion',
    howItWorks:
      'Creating an artificial sense of shared identity ("we", "us", "people like us") to bypass your natural skepticism toward a stranger or competitor.',
    realWorldExample:
      'A pushy salesperson or acquaintance says, "Look, we’re both sharp people trying to beat the system here—let’s just wrap this up quietly."',
    howToCounter:
      'Break the premature "we" immediately with neutral boundaries: "I handle my decisions independently—walk me through the terms."',
  },
  {
    id: 'tactic-03',
    code: 'PRS-03',
    name: 'Strategic Labeling',
    category: 'Persuasion',
    howItWorks:
      'Assigning a flattering or identity-bound trait to someone right before testing their behavior so they bend over backward to prove the label true.',
    realWorldExample:
      '"You’re the most reliable person on this floor—nobody else could handle cleaning up this mess by tonight."',
    howToCounter:
      'Recognize flattery as leverage. Thank them for the compliment without accepting the workload: "Appreciate that, though my bandwidth is locked today."',
  },
  {
    id: 'tactic-04',
    code: 'BDY-01',
    name: 'Limbic Freeze & Micro-Distancing',
    category: 'Body Language',
    howItWorks:
      'When someone is concealing intent or bracing against a hard question, their upper body suddenly goes unnaturally still and they lean back a fraction of an inch.',
    realWorldExample:
      'You ask a partner or business contact a specific timeline question, and their gesturing abruptly stops while their blinking rate drops.',
    howToCounter:
      'Do not rush to soften your question. Keep your posture relaxed and follow up gently: "Walk me through that part again step by step."',
  },
  {
    id: 'tactic-05',
    code: 'BDY-02',
    name: 'Calculated Mirroring & Pacing',
    category: 'Body Language',
    howItWorks:
      'Subtly matching another person’s vocal tempo, breathing rhythm, and posture to trigger subconscious rapport—before slowly shifting pace to lead their emotional state.',
    realWorldExample:
      'In a heated negotiation, a skilled strategist matches the speaker’s focused intensity for 30 seconds, then gradually slows their speech and drops their shoulders to pull the room calm.',
    howToCounter:
      'Stay aware of sudden rapport spikes with people you barely know. Ask yourself whether you trust their track record or simply feel comfortable with their cadence.',
  },
  {
    id: 'tactic-06',
    code: 'BDY-03',
    name: 'Ventral Denial (Blocking)',
    category: 'Body Language',
    howItWorks:
      'Placing subtle barriers—a phone, coffee cup, crossed forearm, or laptop angle—between the chest and the speaker signals disagreement or guardedness even while smiling.',
    realWorldExample:
      'A client nods warmly during your pitch while shifting their notebook and clasping hands tightly across their torso.',
    howToCounter:
      'Pause the pitch and invite the unspoken objection: "I get the sense something in the structure feels off—what is your biggest concern?"',
  },
  {
    id: 'tactic-07',
    code: 'COG-01',
    name: 'Numerical & Value Anchoring',
    category: 'Cognitive Biases',
    howItWorks:
      'The first number or benchmark introduced in a negotiation disproportionately pulls every counteroffer toward its gravity—even when the initial number is arbitrary.',
    realWorldExample:
      'A recruiter asks your current salary early or opens with a low base range so every counteroffer stays anchored near their starting figure.',
    howToCounter:
      'Reject the anchor explicitly before negotiating: "That range doesn’t reflect the scope of this role. Based on market benchmarks, I’m targeting X."',
  },
  {
    id: 'tactic-08',
    code: 'COG-02',
    name: 'The Sunk Cost Trap',
    category: 'Cognitive Biases',
    howItWorks:
      'Manipulators remind you of how much time, money, or emotional investment you have already poured in so you keep tolerating deteriorating terms.',
    realWorldExample:
      '"After two years of building this together, you’re really going to walk away over one boundary issue?"',
    howToCounter:
      'Apply the zero-based test: "Knowing what I know today, would I choose to enter this exact arrangement from scratch?" If no, exit.',
  },
  {
    id: 'tactic-09',
    code: 'DEF-01',
    name: 'The Gray Rock Protocol',
    category: 'Defense Moves',
    howItWorks:
      'Becoming emotionally uninteresting, brief, and unreactive when dealing with someone who feeds on drama, provocation, or emotional escalation.',
    realWorldExample:
      'A toxic coworker sends passive-aggressive messages hoping for a defensive paragraph; you reply solely with factual logistics: "Noted. Files are in the shared folder."',
    howToCounter:
      'Use deliberately rather than permanently—keep answers short, factual, low-affect, and strictly tied to necessary logistics.',
  },
  {
    id: 'tactic-10',
    code: 'DEF-02',
    name: 'Label & Pause (Tactical Empathy)',
    category: 'Defense Moves',
    howItWorks:
      'Naming the emotion or pressure tactic behind someone’s behavior neutrally ("It sounds like...") strips away its covert power and forces rational dialogue.',
    realWorldExample:
      'When someone tries to rush you into a bad agreement, you say calmly: "It sounds like there’s heavy pressure on your end to lock this down tonight."',
    howToCounter:
      'Pair the label with silence. Avoid defending yourself or arguing—let them explain the real constraint behind their urgency.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    scenarioNumber: 1,
    context: 'Workplace · Scope Creep',
    scenario:
      'Your manager pulls you aside after hours and says: "Honestly, you’re the only person on this team sharp enough to fix Marcus’s client deck before 8 AM. Everyone else would botch it." You already have two critical deadlines.',
    options: [
      {
        id: 'q1-a',
        label: 'A',
        text: 'Take it on anyway because being seen as the top performer protects your reputation.',
        points: 0,
        feedback:
          'You just bit on Strategic Labeling—flattery was used to transfer someone else’s failure onto your calendar.',
      },
      {
        id: 'q1-b',
        label: 'B',
        text: 'Acknowledge the compliment, state your current deliverables, and ask which priority they want paused.',
        points: 100,
        isOptimal: true,
        feedback:
          'Clean defense. You refused false flattery leverage and forced the manager to own the trade-off.',
      },
      {
        id: 'q1-c',
        label: 'C',
        text: 'Complain that Marcus always slacks off and explain in detail why it isn’t fair.',
        points: 35,
        feedback:
          'Emotional venting shifts the frame onto your frustration instead of objectively managing workload priorities.',
      },
    ],
  },
  {
    id: 'q2',
    scenarioNumber: 2,
    context: 'Negotiation · Artificial Urgency',
    scenario:
      'A freelance client sends a below-market contract and writes: "We need this signed in the next 45 minutes or we’re moving on to another agency on standby."',
    options: [
      {
        id: 'q2-a',
        label: 'A',
        text: 'Sign quickly with a minor tweak so you don’t lose the deal.',
        points: 0,
        feedback:
          'Scarcity Compression worked as intended—forcing fast compliance before you audited the downside.',
      },
      {
        id: 'q2-b',
        label: 'B',
        text: 'Send a long paragraph defending your rates and begging for until tomorrow morning.',
        points: 30,
        feedback:
          'Over-explaining signals scarcity on your side, inviting the counterparty to press harder.',
      },
      {
        id: 'q2-c',
        label: 'C',
        text: 'Reply calmly: "I don’t sign agreements without a full review. I can send revisions by 10 AM tomorrow if that works for your timeline."',
        points: 100,
        isOptimal: true,
        feedback:
          'Textbook frame control. Real opportunities survive a 12-hour review; manipulative traps rarely do.',
      },
    ],
  },
  {
    id: 'q3',
    scenarioNumber: 3,
    context: 'Social & Dating · DARVO Inversion',
    scenario:
      'You calmly bring up a broken promise to a close friend. Instead of addressing it, they snap: "Wow, after everything I’ve done for you, you’re attacking me right when I’m stressed? You always keep score."',
    options: [
      {
        id: 'q3-a',
        label: 'A',
        text: 'Immediately apologize for bringing it up at a bad time and drop the issue.',
        points: 0,
        feedback:
          'DARVO (Deny, Attack, Reverse Victim and Offender) succeeded—you ended up apologizing for their broken promise.',
      },
      {
        id: 'q3-b',
        label: 'B',
        text: 'Stay calm and redirect: "I know you’re stressed, and I value our friendship. Right now I’m talking about Friday’s commitment."',
        points: 100,
        isOptimal: true,
        feedback:
          'Strong boundary anchor. You validated their emotion without surrendering the original topic.',
      },
      {
        id: 'q3-c',
        label: 'C',
        text: 'Start listing every favor you’ve ever done for them to prove you aren’t keeping score.',
        points: 25,
        feedback:
          'Getting dragged into defending your character shifts the conversation completely away from accountability.',
      },
    ],
  },
  {
    id: 'q4',
    scenarioNumber: 4,
    context: 'Career · Anchoring Trap',
    scenario:
      'In a compensation discussion, an executive smiles warmly and says: "Look, we’re like family here—most people starting in this seat take $58K while they prove themselves. Where are you sitting?"',
    options: [
      {
        id: 'q4-a',
        label: 'A',
        text: 'Reject the "family" framing and anchor at $62K so it feels close to their number.',
        points: 35,
        feedback:
          'Better than accepting $58K, yet their initial anchor still pulled your counteroffer down toward their number.',
      },
      {
        id: 'q4-b',
        label: 'B',
        text: 'Accept $58K assuming rapid raises once they see your work ethic.',
        points: 0,
        feedback:
          'Forced Teaming ("we’re family") paired with low anchoring traps your baseline for years.',
      },
      {
        id: 'q4-c',
        label: 'C',
        text: 'Reset the frame cleanly: "I appreciate the culture, though for this scope and market rate I’m targeting $78K–$84K."',
        points: 100,
        isOptimal: true,
        feedback:
          'Decisive counter-anchoring. You dismissed the irrelevant low anchor and introduced verified market territory.',
      },
    ],
  },
  {
    id: 'q5',
    scenarioNumber: 5,
    context: 'Group Dynamics · Vague Consensus',
    scenario:
      'During a team debate, a rival colleague interrupts and states loudly: "Everyone in this room already knows your approach won’t scale." Nobody else has spoken yet.',
    options: [
      {
        id: 'q5-a',
        label: 'A',
        text: 'Raise your voice and insist your plan is better while defending every detail.',
        points: 25,
        feedback:
          'Reacting defensively validates the illusion that the whole room is against you.',
      },
      {
        id: 'q5-b',
        label: 'B',
        text: 'Pause calmly and ask: "Which specific risk are you seeing, and does anyone else want to weigh in on that point?"',
        points: 100,
        isOptimal: true,
        feedback:
          'Surgical move. You dismantled fabricated consensus and forced them to produce concrete evidence.',
      },
      {
        id: 'q5-c',
        label: 'C',
        text: 'Go silent for the rest of the meeting to avoid looking confrontational.',
        points: 0,
        feedback:
          'Conceding the floor lets unchallenged claims solidify as group truth.',
      },
    ],
  },
  {
    id: 'q6',
    scenarioNumber: 6,
    context: 'Personal Boundaries · Sunk Cost Guilt',
    scenario:
      'You decide to step back from an unbalanced partnership. The other person says: "We’ve put 18 months into this. Walking away now means all that effort was for nothing."',
    options: [
      {
        id: 'q6-a',
        label: 'A',
        text: 'Give it another six months so the past 18 months don’t feel wasted.',
        points: 0,
        feedback:
          'Classic Sunk Cost Trap—investing more future time to avoid admitting past time is unrecoverable.',
      },
      {
        id: 'q6-b',
        label: 'B',
        text: 'Acknowledge the past work without letting it dictate the future: "Those 18 months taught us a lot, and based on today’s reality, stepping back is the right call."',
        points: 100,
        isOptimal: true,
        feedback:
          'Mastery of zero-based decision making. Past investment never obligates future self-sabotage.',
      },
      {
        id: 'q6-c',
        label: 'C',
        text: 'Ghost them completely without closing the loop so you don’t have to hear the guilt trip.',
        points: 40,
        feedback:
          'Avoidance prevents manipulation in the moment, but clean closure demonstrates unshakeable composure.',
      },
    ],
  },
];

export const QUIZ_ARCHETYPES: QuizArchetype[] = [
  {
    minScore: 85,
    maxScore: 100,
    title: 'The Unshakeable Tactician',
    tagline: 'High frame control · Low emotional reactivity',
    summary:
      'You spot hidden leverage before most people notice a conversation has shifted. Flattery, artificial urgency, and guilt traps bounce off because you separate emotion from structure.',
    strengths: 'Calm silence under pressure, clean counter-anchoring, strong zero-based boundaries.',
    blindSpot:
      'Watch out for over-analyzing genuine goodwill—not every warm gesture is a covert maneuver.',
  },
  {
    minScore: 60,
    maxScore: 84,
    title: 'The Alert Observer',
    tagline: 'Strong pattern recognition · Occasional hesitation',
    summary:
      'You sense when something feels off in power dynamics, even if you occasionally explain too much when pushed. With sharper verbal brevity, you become nearly impossible to corner.',
    strengths: 'Good instinct for fake consensus and manipulation red flags.',
    blindSpot:
      'Over-explaining your "no" gives persistent persuaders extra surface area to negotiate.',
  },
  {
    minScore: 35,
    maxScore: 59,
    title: 'The Conditioning Target',
    tagline: 'Politeness bias · Reactive under urgency',
    summary:
      'Your instinct to stay agreeable and keep the peace makes you vulnerable to artificial deadlines, guilt-debt, and subtle scope creep.',
    strengths: 'High empathy and strong collaborative instincts in healthy environments.',
    blindSpot:
      'Assuming others play by the same fairness rules you do leaves your boundaries exposed.',
  },
  {
    minScore: 0,
    maxScore: 34,
    title: 'The Vulnerable Empath',
    tagline: 'High openness · Unfiltered emotional absorption',
    summary:
      'Manipulators actively look for people with your level of goodwill and patience. Mastering two rules—slowing down urgency and dropping over-explanations—will transform your leverage overnight.',
    strengths: 'Deep sincerity and genuine relational care.',
    blindSpot:
      'Absorbing blame when someone gets defensive (DARVO) and confusing flattery with respect.',
  },
];

export const MEDIA_BREAKDOWNS: MediaBreakdown[] = [
  {
    id: 'media-shelby',
    subject: 'Thomas Shelby',
    source: 'Peaky Blinders · Field Study',
    tacticTitle: 'Strategic Silence & Controlled Volatility',
    summary:
      'Shelby never fights for airtime in a loud room. By speaking softly, holding unblinking pauses, and revealing only one move ahead, he forces louder rivals to expose their anxiety.',
    corePrinciple:
      'Whoever needs the silence broken first holds less leverage in the room.',
    signatureMove:
      'Listening without facial feedback while a rival over-promises, then delivering a single calm condition.',
    realLifeDefense:
      'In tense meetings, resist filling awkward pauses after you state your number or boundary.',
  },
  {
    id: 'media-greene',
    subject: 'The 48 Laws of Power',
    source: 'Robert Greene · Law 3 & Law 44',
    tacticTitle: 'Tactical Mirroring & Concealed Intent',
    summary:
      'Power rarely announces its final objective upfront. Greene demonstrates how reflecting an opponent’s own vanity and habits back at them disarms suspicion far faster than confrontation.',
    corePrinciple:
      'Always say less than necessary; people project their own assumptions onto calm ambiguity.',
    signatureMove:
      'Holding back your true reaction while mirroring the other party’s tone to map their real insecurities.',
    realLifeDefense:
      'Separate warm rapport from verified actions—never mistake someone matching your vibe for shared loyalty.',
  },
  {
    id: 'media-specter',
    subject: 'Harvey Specter',
    source: 'Suits · Negotiation Study',
    tacticTitle: 'Frame Control & Preemptive Leverage',
    summary:
      'Specter refuses to argue inside terms set by his opponent. Before sitting at the table, he reframes what is actually at stake so the counterparty negotiates inside his reality.',
    corePrinciple:
      'Never play someone else’s game when you can redefine the board before the opening move.',
    signatureMove:
      'Walking away from bad premises cleanly: "I don’t take odds—I change the rules of the deal."',
    realLifeDefense:
      'When presented with two bad options ("either A or B"), reject the false dilemma and introduce option C.',
  },
];
