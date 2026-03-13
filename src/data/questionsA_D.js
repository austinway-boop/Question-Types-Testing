export const questionsAtoD = [
  // ─────────────────────────────────────────────
  // CATEGORY A: SELECTED-RESPONSE (Questions 1–21)
  // ─────────────────────────────────────────────

  // #1 Standard MCQ
  {
    id: 1,
    type: "mcq",
    category: "A",
    title: "Standard MCQ",
    component: "MultipleChoice",
    prompt:
      "According to the passage, which of the following was a New Deal agency that put Americans to work on public projects?",
    options: [
      { id: "A", text: "The National War Labor Board" },
      { id: "B", text: "The Works Progress Administration" },
      { id: "C", text: "The Federal Trade Commission" },
      { id: "D", text: "The Reconstruction Finance Corporation" },
    ],
    correctAnswer: "B",
  },

  // #2 Best-Answer MCQ
  {
    id: 2,
    type: "mcq",
    category: "A",
    title: "Best-Answer MCQ",
    component: "MultipleChoice",
    prompt:
      "Which BEST explains why the New Deal faced opposition from BOTH the political left and right?",
    options: [
      {
        id: "A",
        text: "The left said it didn't go far enough; the right called it socialist overreach.",
      },
      {
        id: "B",
        text: "Both left and right opposed Roosevelt personally and wanted him replaced as leader.",
      },
      {
        id: "C",
        text: "The left demanded higher tariffs on imported goods, while the right wanted tariffs lowered to boost international trade.",
      },
      {
        id: "D",
        text: "Both sides believed the Supreme Court should set economic policy.",
      },
    ],
    correctAnswer: "A",
  },

  // #3 Negative-Stem MCQ
  {
    id: 3,
    type: "mcq",
    category: "A",
    title: "Negative-Stem MCQ",
    component: "MultipleChoice",
    prompt: "All of the following are true about the New Deal EXCEPT:",
    options: [
      {
        id: "A",
        text: "It created agencies like the CCC and WPA.",
      },
      {
        id: "B",
        text: "It ended the Great Depression before World War II.",
      },
      {
        id: "C",
        text: "It expanded the federal government's role in the economy.",
      },
      {
        id: "D",
        text: "It established the Social Security Act in 1935.",
      },
    ],
    correctAnswer: "B",
  },

  // #4 Stimulus-Based MCQ
  {
    id: 4,
    type: "mcq",
    category: "A",
    title: "Stimulus-Based MCQ",
    component: "MultipleChoice",
    prompt:
      "Read Source A in the tab above. The speaker of that passage would most likely support which of the following?",
    options: [
      { id: "A", text: "Relying solely on voluntary cooperation among businesses and citizens" },
      {
        id: "B",
        text: "Bold federal action",
      },
      { id: "C", text: "Reducing the size of the federal government" },
      { id: "D", text: "Maintaining the status quo of the Hoover era" },
    ],
    correctAnswer: "B",
  },

  // #5 Image/Visual-Based MCQ — REMOVED (no visual stimulus)

  // #6 Map-Based MCQ — REMOVED (no actual map stimulus available)

  // #7 Data/Graph-Based MCQ
  {
    id: 7,
    type: "mcq",
    category: "A",
    title: "Data/Graph-Based MCQ",
    component: "MultipleChoice",
    prompt:
      "Review the unemployment data in the Data tab above. Which of the following conclusions is BEST supported by the data?",
    options: [
      {
        id: "A",
        text: "The New Deal eliminated unemployment by 1936.",
      },
      {
        id: "B",
        text: "Unemployment declined steadily after 1933, with no setbacks or reversals at any point during the decade.",
      },
      {
        id: "C",
        text: "Unemployment fell but rose again in 1938, showing uneven recovery.",
      },
      {
        id: "D",
        text: "Unemployment was higher in 1941 than in 1929.",
      },
    ],
    correctAnswer: "C",
  },

  // #8 Double-Stimulus Comparison MCQ
  {
    id: 8,
    type: "mcq",
    category: "A",
    title: "Double-Stimulus Comparison MCQ",
    component: "MultipleChoice",
    prompt:
      "Read Source A and Source B in the tabs above. How do the views expressed in these two sources MOST fundamentally differ?",
    options: [
      {
        id: "A",
        text: "Roosevelt favors government action; Hoover champions self-reliance.",
      },
      {
        id: "B",
        text: "Roosevelt blames the public for their fear; Hoover blames structural economic failures.",
      },
      {
        id: "C",
        text: "Both agree the system is broken and needs to be replaced entirely.",
      },
      {
        id: "D",
        text: "Hoover urges bold action while Roosevelt counsels patience.",
      },
    ],
    correctAnswer: "A",
  },

  // #9 Sequencing/Chronological MCQ
  {
    id: 9,
    type: "mcq",
    category: "A",
    title: "Sequencing/Chronological MCQ",
    component: "MultipleChoice",
    prompt: "Which of the following occurred FIRST?",
    options: [
      { id: "A", text: "The Social Security Act was passed." },
      { id: "B", text: "The stock market crashed." },
      { id: "C", text: "Roosevelt proposed the court-packing plan." },
      { id: "D", text: "Roosevelt won the 1932 election." },
    ],
    correctAnswer: "B",
  },

  // #10 Causation-Chain MCQ
  {
    id: 10,
    type: "mcq",
    category: "A",
    title: "Causation-Chain MCQ",
    component: "MultipleChoice",
    prompt:
      "The stock market crash of 1929 most directly led to which of the following?",
    options: [
      { id: "A", text: "Roosevelt's election in 1932" },
      { id: "B", text: "The passage of the Social Security Act" },
      {
        id: "C",
        text: "Bank failures and mass unemployment",
      },
      { id: "D", text: "Criticism of the New Deal as socialist overreach" },
    ],
    correctAnswer: "C",
  },

  // #11 Counterfactual MCQ
  {
    id: 11,
    type: "mcq",
    category: "A",
    title: "Counterfactual MCQ",
    component: "MultipleChoice",
    prompt:
      "If Roosevelt had NOT introduced the New Deal, which outcome is most likely based on the passage?",
    options: [
      {
        id: "A",
        text: "Federal power would have stayed limited.",
      },
      {
        id: "B",
        text: "The Supreme Court would have independently expanded federal power on its own.",
      },
      {
        id: "C",
        text: "Left-wing critics like Huey Long would have lost public support.",
      },
      {
        id: "D",
        text: "The Depression would have ended sooner without government interference.",
      },
    ],
    correctAnswer: "A",
  },

  // #12 Historiographical MCQ
  {
    id: 12,
    type: "mcq",
    category: "A",
    title: "Historiographical MCQ",
    component: "MultipleChoice",
    prompt:
      'A historian argues: "The New Deal, while expanding federal power, deliberately excluded marginalized groups and reinforced structural inequality." Which interpretive approach does this BEST represent?',
    options: [
      { id: "A", text: "An interpretation emphasizing shared American values and national unity" },
      { id: "B", text: "An economic interpretation focusing on class conflict between elites and workers" },
      {
        id: "C",
        text: "A social history approach highlighting experiences of marginalized groups",
      },
      { id: "D", text: "An interpretation defending traditional institutions and free-market principles" },
    ],
    correctAnswer: "C",
  },

  // #13 Analogy/Parallel MCQ
  {
    id: 13,
    type: "mcq",
    category: "A",
    title: "Analogy/Parallel MCQ",
    component: "MultipleChoice",
    prompt:
      "Hoover's 'rugged individualism' is to limited government intervention as Roosevelt's New Deal is to ___.",
    options: [
      { id: "A", text: "Isolationism in foreign affairs" },
      { id: "B", text: "Expanded federal responsibility" },
      { id: "C", text: "A commitment to states' rights over federal authority" },
      { id: "D", text: "Laissez-faire economics" },
    ],
    correctAnswer: "B",
  },

  // #14 Context-Identification MCQ
  {
    id: 14,
    type: "mcq",
    category: "A",
    title: "Context-Identification MCQ",
    component: "MultipleChoice",
    prompt:
      '"We must act, and act quickly." Suppose this statement was made by a U.S. president addressing the economic crisis. Based on the passage, when was it most likely said?',
    options: [
      { id: "A", text: "1928, during Hoover's presidential campaign promoting rugged individualism" },
      {
        id: "B",
        text: "Early 1933, as Roosevelt took office",
      },
      { id: "C", text: "1937, after the court-packing controversy" },
      { id: "D", text: "1941, as the U.S. entered World War II" },
    ],
    correctAnswer: "B",
  },

  // #15 Misconception-Trap MCQ
  {
    id: 15,
    type: "mcq",
    category: "A",
    title: "Misconception-Trap MCQ",
    component: "MultipleChoice",
    prompt:
      "Which of the following is a historically accurate statement about the New Deal?",
    options: [
      {
        id: "A",
        text: "It ended the Great Depression entirely before World War II began, restoring full employment.",
      },
      {
        id: "B",
        text: "All Americans benefited equally from New Deal programs.",
      },
      {
        id: "C",
        text: "The Supreme Court supported every New Deal program.",
      },
      {
        id: "D",
        text: "Many programs excluded African Americans and other groups.",
      },
    ],
    correctAnswer: "D",
  },

  // #16 Confidence-Weighted MCQ
  {
    id: 16,
    type: "confidence-weighted",
    category: "A",
    title: "Confidence-Weighted MCQ",
    component: "ConfidenceWeighted",
    prompt:
      "What did the Social Security Act of 1935 establish?",
    options: [
      {
        id: "A",
        text: "A safety net for the elderly, unemployed, and disabled",
      },
      { id: "B", text: "Federal jobs programs building roads and infrastructure" },
      { id: "C", text: "Insurance protecting bank deposits from future crashes" },
      { id: "D", text: "Regulations preventing another stock market collapse" },
    ],
    correctAnswer: "A",
  },

  // #17 True/False/Justify
  {
    id: 17,
    type: "true-false-justify",
    category: "A",
    title: "True/False/Justify",
    component: "TrueFalseJustify",
    statement: "The New Deal ended the Great Depression.",
    correctAnswer: false,
    correctJustification:
      "According to the passage, the New Deal did not end the Depression; full economic recovery came only with the mobilization for World War II.",
  },

  // #18 Multiple-Select
  {
    id: 18,
    type: "multiple-select",
    category: "A",
    title: "Multiple-Select",
    component: "MultipleSelect",
    prompt:
      "Which of the following groups were EXCLUDED from many New Deal program benefits? Select all that apply.",
    options: [
      { id: "A", text: "African Americans" },
      { id: "B", text: "Bank executives" },
      { id: "C", text: "Women" },
      { id: "D", text: "Agricultural workers" },
      { id: "E", text: "Domestic workers" },
    ],
    correctAnswers: ["A", "C", "D", "E"],
  },

  // #19 Matching/Pairing
  {
    id: 19,
    type: "matching",
    category: "A",
    title: "Matching/Pairing",
    component: "MatchingPairs",
    prompt: "Match each New Deal program or law to its primary function.",
    pairs: [
      {
        left: "Civilian Conservation Corps (CCC)",
        right: "Put workers on public projects",
      },
      {
        left: "Tennessee Valley Authority (TVA)",
        right: "Regional public development authority",
      },
      {
        left: "Works Progress Administration (WPA)",
        right: "Employed millions on a wide range of public works projects",
      },
      {
        left: "Social Security Act",
        right: "Established a federal safety net for the elderly, unemployed, and disabled",
      },
    ],
    leftItems: [
      "Social Security Act",
      "Tennessee Valley Authority (TVA)",
      "Civilian Conservation Corps (CCC)",
      "Works Progress Administration (WPA)",
    ],
    rightItems: [
      "Employed millions on a wide range of public works projects",
      "Established a federal safety net for the elderly, unemployed, and disabled",
      "Put workers on public projects",
      "Regional public development authority",
    ],
  },

  // #20 Drag-and-Drop Sequencing
  {
    id: 20,
    type: "sequencing",
    category: "A",
    title: "Drag-and-Drop Sequencing",
    component: "DragDropSequence",
    prompt: "Place the following events in chronological order from earliest to latest.",
    items: [
      "Stock market crash of October 1929",
      "Unemployment reaches nearly 25% by 1933",
      "Roosevelt wins the 1932 presidential election",
      "New Deal programs launched during Roosevelt's first hundred days",
      "Social Security Act passed in 1935",
      "Roosevelt proposes the court-packing plan in 1937",
    ],
  },

  // #21 Categorization/Sorting
  {
    id: 21,
    type: "categorization",
    category: "A",
    title: "Categorization/Sorting",
    component: "CategorizationSort",
    prompt:
      "Sort the following criticisms of the New Deal into the correct category.",
    categories: [
      {
        name: "Left critics",
        items: [
          "The New Deal did not go far enough to redistribute wealth",
          "Huey Long argued for more radical economic reform",
          "Father Coughlin demanded greater government action for the poor",
        ],
      },
      {
        name: "Right critics",
        items: [
          "The New Deal was socialist overreach",
          "Roosevelt's programs were condemned as going too far in expanding federal control",
          "New Deal policies were criticized as pushing the country toward socialism",
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────
  // CATEGORY B: SHORT CONSTRUCTED-RESPONSE (Questions 22–37)
  // ─────────────────────────────────────────────

  // #22 Define and Explain Significance
  {
    id: 22,
    type: "short-answer",
    category: "B",
    title: "Define and Explain Significance",
    component: "ShortAnswer",
    prompt:
      "Define the term 'New Deal' and explain its historical significance in 2–3 sentences.",
    sampleAnswer:
      "The New Deal was a series of unprecedented federal programs, regulations, and reforms launched by President Franklin D. Roosevelt beginning in 1933 to combat the Great Depression. Its significance lies in the dramatic expansion of the federal government's role in the economy and in establishing lasting expectations — such as Social Security — that the government bears responsibility for citizens' economic welfare.",
    guidelines:
      "A strong answer defines the New Deal as Roosevelt's program of federal intervention during the Depression and identifies at least one lasting consequence (e.g., expanded government role, Social Security, reshaped citizen-government relationship).",
  },

  // #23 One-Sentence Thesis
  {
    id: 23,
    type: "short-answer",
    category: "B",
    title: "One-Sentence Thesis",
    component: "ShortAnswer",
    prompt:
      "Write a one-sentence thesis statement evaluating the extent to which the New Deal transformed the role of the federal government.",
    sampleAnswer:
      "Although the New Deal failed to end the Great Depression or benefit all Americans equally, it fundamentally transformed the federal government from a largely hands-off institution into one expected to provide economic security and public welfare.",
    guidelines:
      "A strong thesis takes a clear position, addresses 'extent,' and includes at least one qualifier or nuance (e.g., acknowledging limitations).",
  },

  // #24 Evidence Identification
  {
    id: 24,
    type: "short-answer",
    category: "B",
    title: "Evidence Identification",
    component: "ShortAnswer",
    prompt:
      "A classmate claims: 'The New Deal expanded the federal government's role in the economy.' Identify TWO specific pieces of evidence from the passage that support this claim.",
    sampleAnswer:
      "First, agencies like the CCC, TVA, and WPA put millions to work on federally funded public projects, representing direct government intervention in employment. Second, the Social Security Act of 1935 established a federal safety net for the elderly, unemployed, and disabled — a permanent expansion of government responsibility.",
    guidelines:
      "Answer must cite two specific programs, laws, or facts from the passage that demonstrate expanded federal involvement in the economy.",
  },

  // #25 Evidence Against (Counter-Evidence)
  {
    id: 25,
    type: "short-answer",
    category: "B",
    title: "Evidence Against (Counter-Evidence)",
    component: "ShortAnswer",
    prompt:
      "A classmate claims: 'The New Deal was a complete success.' Provide TWO pieces of counter-evidence from the passage.",
    sampleAnswer:
      "First, the New Deal did not end the Depression — full economic recovery came only with mobilization for World War II. Second, many New Deal programs excluded African Americans, women, and agricultural and domestic workers, reinforcing existing inequalities rather than helping all Americans.",
    guidelines:
      "Answer must provide two distinct pieces of evidence from the passage that challenge the claim of complete success.",
  },

  // #26 Periodization Snap
  {
    id: 26,
    type: "short-answer",
    category: "B",
    title: "Periodization Snap",
    component: "ShortAnswer",
    prompt:
      'Does the New Deal better fit the period label "Interwar Period" or "The Rise of Modern America"? Defend your choice in 2–3 sentences.',
    sampleAnswer:
      "The New Deal best fits 'The Rise of Modern America' because it fundamentally reshaped the relationship between citizens and the federal government, establishing expectations of government responsibility for economic welfare that persist to the present day. While the New Deal occurred during the interwar years chronologically, its lasting significance lies in creating the modern American welfare state rather than in its connection to international conflicts.",
    guidelines:
      "Answer must choose one period label, defend the choice with specific evidence from the passage, and explain why the alternative label is less fitting.",
  },

  // #27 Quick Comparison
  {
    id: 27,
    type: "short-answer",
    category: "B",
    title: "Quick Comparison",
    component: "ShortAnswer",
    prompt:
      "Identify ONE similarity and ONE difference between Hoover's and Roosevelt's approaches to the economic crisis, based on the passage and sources.",
    sampleAnswer:
      "Similarity: Both leaders acknowledged that the American economic system faced serious problems requiring a response. Difference: Hoover believed in limited government intervention and voluntary cooperation (his 'rugged individualism'), while Roosevelt launched unprecedented direct federal programs like the CCC and WPA to provide jobs and relief.",
    guidelines:
      "Answer must include one clearly stated similarity and one clearly stated difference, supported by the passage or sources.",
  },

  // #28 Cause→Effect Chain
  {
    id: 28,
    type: "short-answer",
    category: "B",
    title: "Cause→Effect Chain",
    component: "ShortAnswer",
    prompt:
      "Trace a three-step cause-and-effect chain from the stock market crash of 1929 to the expanded role of the federal government.",
    sampleAnswer:
      "Step 1: The stock market crash of October 1929 triggered the Great Depression, causing mass unemployment (nearly 25% by 1933) and thousands of bank failures. Step 2: President Hoover's limited-government approach failed to address the crisis, leading to Roosevelt's landslide victory in 1932 on a promise of a 'New Deal.' Step 3: Roosevelt launched unprecedented federal programs (CCC, TVA, WPA, Social Security), dramatically expanding the government's role in the economy and citizens' daily lives.",
    guidelines:
      "Answer must present three linked steps that logically connect the 1929 crash to expanded federal power, using evidence from the passage.",
  },

  // #29 Continuity and Change
  {
    id: 29,
    type: "short-answer",
    category: "B",
    title: "Continuity and Change",
    component: "ShortAnswer",
    prompt:
      "Identify ONE change and ONE continuity in the federal government's role between 1929 and 1939.",
    sampleAnswer:
      "Change: The federal government shifted from Hoover's philosophy of limited intervention to Roosevelt's massive direct involvement through New Deal agencies and the Social Security Act. Continuity: Despite the New Deal's expansion of federal power, structural racial and gender inequalities persisted, as many programs excluded African Americans, women, and agricultural and domestic workers from their benefits.",
    guidelines:
      "Answer must identify one specific change and one specific continuity, both supported by the passage.",
  },

  // #30 Turn the Question
  {
    id: 30,
    type: "short-answer",
    category: "B",
    title: "Turn the Question",
    component: "ShortAnswer",
    prompt:
      "Read Source A in the tab above. Write ONE historical research question that this source could help answer.",
    sampleAnswer:
      "How did Roosevelt use rhetoric to build public confidence and political support for unprecedented federal intervention during the Great Depression?",
    guidelines:
      "The question should be open-ended, historically focused, and clearly connected to what Source A can reveal (e.g., presidential rhetoric, public morale, political strategy during the Depression).",
  },

  // #31 Caption Writing — REMOVED (no visual stimulus)

  // #32 Misconception Correction
  {
    id: 32,
    type: "short-answer",
    category: "B",
    title: "Misconception Correction",
    component: "ShortAnswer",
    prompt:
      'Correct the following statement: "The New Deal gave equal benefits to all Americans."',
    sampleAnswer:
      "This statement is incorrect. According to the passage, many New Deal programs excluded African Americans, women, and agricultural and domestic workers from their benefits, reinforcing existing racial and gender inequalities rather than helping all Americans equally.",
    guidelines:
      "Answer must clearly state the statement is wrong and provide specific evidence from the passage about which groups were excluded.",
  },

  // #33 Timeline Insertion + Justification
  {
    id: 33,
    type: "sequencing",
    category: "B",
    title: "Timeline Insertion + Justification",
    component: "DragDropSequence",
    prompt:
      "The Social Security Act (1935) needs to be placed into the following timeline. Drag all events into the correct chronological order.",
    items: [
      "Stock market crash (October 1929)",
      "Roosevelt wins the 1932 election",
      "Roosevelt's first hundred days in office (1933)",
      "Social Security Act (1935)",
      "Roosevelt's court-packing plan (1937)",
      "Mobilization for World War II brings full economic recovery",
    ],
  },

  // #34 Vocabulary in Context
  {
    id: 34,
    type: "short-answer",
    category: "B",
    title: "Vocabulary in Context",
    component: "ShortAnswer",
    prompt:
      'What did Herbert Hoover mean by "rugged individualism" in Source B, and how does it relate to his approach to the Depression?',
    sampleAnswer:
      "By 'rugged individualism,' Hoover meant a belief that American prosperity came from self-reliance and individual enterprise rather than government aid. This philosophy directly shaped his approach to the Depression: he favored limited government intervention and voluntary cooperation over the kind of direct federal programs Roosevelt later created.",
    guidelines:
      "Answer must define the term in Hoover's context and connect it to his policy approach as described in the passage.",
  },

  // #35 Scale Shift
  {
    id: 35,
    type: "short-answer",
    category: "B",
    title: "Scale Shift",
    component: "ShortAnswer",
    prompt:
      "The passage focuses on the New Deal as a domestic policy. In 1–2 sentences, connect the New Deal to the broader global context of the 1930s.",
    sampleAnswer:
      "The New Deal was one of several responses by industrialized nations to the worldwide Great Depression, which destabilized economies and governments globally. While Roosevelt chose democratic reform through federal programs, the same economic crisis fueled the rise of authoritarian regimes in Europe, and ultimately it was the global conflict of World War II — not domestic policy alone — that brought full economic recovery to the United States.",
    guidelines:
      "Answer must connect New Deal domestic policy to at least one global development of the 1930s (e.g., worldwide depression, rise of authoritarianism, World War II).",
  },

  // #36 Fill-in-the-Blank
  {
    id: 36,
    type: "fill-in-blank",
    category: "B",
    title: "Fill-in-the-Blank",
    component: "FillInBlank",
    prompt: "Complete the following summary using information from the passage.",
    template:
      "By 1933, unemployment had soared to nearly ___BLANK___, and President ___BLANK___ was blamed for failing to address the crisis. Franklin D. Roosevelt promised a '___BLANK___' and launched agencies like the ___BLANK___ and the WPA to put millions to work.",
    blanks: [
      { id: 1, correctAnswer: "25%" },
      { id: 2, correctAnswer: "Hoover" },
      { id: 3, correctAnswer: "New Deal" },
      { id: 4, correctAnswer: "CCC" },
    ],
  },

  // #37 CER Micro-Paragraph
  {
    id: 37,
    type: "short-answer",
    category: "B",
    title: "CER Micro-Paragraph",
    component: "ShortAnswer",
    prompt:
      "Write a short Claim-Evidence-Reasoning (CER) paragraph (3–5 sentences) arguing whether the New Deal was revolutionary or merely reformist.",
    sampleAnswer:
      "Claim: The New Deal was revolutionary in that it fundamentally redefined the relationship between the American people and their federal government. Evidence: The passage states that the New Deal 'dramatically expanded the role of the federal government in the economy and in citizens' daily lives' and established programs like Social Security that created lasting expectations of federal responsibility for economic welfare. Reasoning: Before the New Deal, the prevailing philosophy — exemplified by Hoover's 'rugged individualism' — held that government should play a minimal role in economic life. By creating a federal safety net and employing millions directly, Roosevelt permanently shifted these expectations, making the New Deal a revolutionary transformation rather than a temporary reform.",
    guidelines:
      "Answer must contain a clear claim, at least one piece of specific evidence from the passage, and reasoning that logically connects the evidence to the claim.",
  },

  // ─────────────────────────────────────────────
  // CATEGORY C: EXTENDED CONSTRUCTED-RESPONSE (Questions 38–46)
  // ─────────────────────────────────────────────

  // #38 DBQ
  {
    id: 38,
    type: "essay",
    category: "C",
    title: "Document-Based Question (DBQ)",
    component: "EssayResponse",
    prompt:
      "Using the passage, Source A, Source B, and the unemployment data provided, evaluate the extent to which the New Deal transformed the role of the federal government in American life. In your response, analyze at least two of the provided sources and incorporate specific evidence.",
    rubric: [
      "Thesis: Presents a historically defensible thesis that addresses the extent of transformation.",
      "Contextualization: Situates the argument within the broader historical context (e.g., the Great Depression, Hoover's approach).",
      "Evidence (from sources): Accurately uses at least two sources to support the argument.",
      "Evidence (outside sources): Incorporates specific evidence from the passage beyond the sources.",
      "Analysis & Reasoning: Demonstrates complex understanding — e.g., addresses both achievements and limitations of the New Deal, considers multiple perspectives.",
      "Addresses counterarguments or alternative interpretations.",
    ],
    sampleThesis:
      "While the New Deal fundamentally expanded the federal government's responsibility for economic welfare — establishing agencies, public works programs, and Social Security — its transformation was incomplete, as it excluded marginalized groups and failed to end the Depression without wartime mobilization.",
  },

  // #39 LEQ
  {
    id: 39,
    type: "essay",
    category: "C",
    title: "Long Essay Question (LEQ)",
    component: "EssayResponse",
    prompt:
      "Evaluate the extent to which the New Deal was revolutionary in reshaping the lives of different groups in American society. Consider both the intended beneficiaries and those excluded from New Deal programs.",
    rubric: [
      "Thesis: Takes a clear, evaluative position on the extent of revolutionary change.",
      "Contextualization: Places the New Deal within the context of the Depression and prior government philosophy.",
      "Evidence: Uses multiple specific examples from the passage (e.g., CCC, WPA, Social Security, excluded groups).",
      "Analysis: Explains HOW evidence supports the argument, not just listing facts.",
      "Complexity: Addresses both the revolutionary and limited aspects of the New Deal; considers multiple groups.",
    ],
    sampleThesis:
      "The New Deal was revolutionary for many white, male, industrial workers who gained employment and a social safety net, but its exclusion of African Americans, women, and agricultural and domestic workers reveals that it reinforced rather than overturned existing inequalities.",
  },

  // #40 CCOT Essay
  {
    id: 40,
    type: "essay",
    category: "C",
    title: "Continuity and Change Over Time (CCOT) Essay",
    component: "EssayResponse",
    prompt:
      "Analyze the continuities and changes in the federal government's role in the American economy from 1929 to 1945.",
    rubric: [
      "Thesis: Clearly identifies both continuities and changes in the federal role.",
      "Contextualization: Establishes the pre-1929 status quo of limited government intervention.",
      "Evidence of Change: Cites specific New Deal programs and policies as changes.",
      "Evidence of Continuity: Identifies what persisted (e.g., racial/gender exclusions, capitalist system).",
      "Analysis: Explains the significance of both continuities and changes.",
      "Periodization: Addresses turning points (e.g., 1933, 1935, WWII mobilization).",
    ],
    sampleThesis:
      "Between 1929 and 1945, the federal government's economic role changed dramatically — from Hoover's limited intervention to Roosevelt's sweeping New Deal programs and wartime mobilization — yet continuities persisted in the exclusion of marginalized groups and the preservation of the capitalist system itself.",
  },

  // #41 Comparative Essay
  {
    id: 41,
    type: "essay",
    category: "C",
    title: "Comparative Essay",
    component: "EssayResponse",
    prompt:
      "Compare the approaches of Herbert Hoover and Franklin D. Roosevelt in responding to the Great Depression. What were the key similarities and differences in their philosophies and policies?",
    rubric: [
      "Thesis: Clearly compares the two approaches with an evaluative claim.",
      "Evidence for Hoover: Uses specific details about Hoover's philosophy (rugged individualism, limited intervention, voluntary cooperation).",
      "Evidence for Roosevelt: Uses specific New Deal programs and policies.",
      "Direct Comparison: Draws explicit parallels and contrasts, not just two separate descriptions.",
      "Analysis: Explains WHY their approaches differed and the consequences of each.",
    ],
    sampleThesis:
      "While both Hoover and Roosevelt sought to restore American prosperity, Hoover's reliance on rugged individualism and voluntary cooperation contrasted sharply with Roosevelt's unprecedented expansion of federal programs, revealing a fundamental disagreement over the proper role of government in a capitalist democracy.",
  },

  // #42 Causation Essay
  {
    id: 42,
    type: "essay",
    category: "C",
    title: "Causation Essay",
    component: "EssayResponse",
    prompt:
      "Evaluate the relative importance of economic, political, and social factors in causing the Great Depression and shaping the federal response to it.",
    rubric: [
      "Thesis: Assesses relative importance of multiple causal factors.",
      "Economic Factors: Discusses the stock market crash, bank failures, decline in industrial production.",
      "Political Factors: Addresses Hoover's philosophy, Roosevelt's election, New Deal legislation.",
      "Social Factors: Considers impact on different groups, public demand for action, criticism from left and right.",
      "Causation Analysis: Clearly explains cause-and-effect relationships rather than just listing events.",
      "Evaluative Judgment: Makes a defensible argument about which factors were most significant.",
    ],
    sampleThesis:
      "Although the economic collapse of 1929 was the immediate cause of the Great Depression, it was political factors — Hoover's ideological commitment to limited government followed by Roosevelt's willingness to experiment with unprecedented federal programs — that most significantly shaped the nation's response and its lasting consequences.",
  },

  // #43 Defend/Refute/Modify
  {
    id: 43,
    type: "essay",
    category: "C",
    title: "Defend/Refute/Modify Essay",
    component: "EssayResponse",
    prompt:
      'Evaluate the following statement: "The New Deal was merely a conservative attempt to preserve capitalism, not a genuine effort to help ordinary Americans." Defend, refute, or modify this interpretation using evidence from the passage and sources.',
    rubric: [
      "Thesis: Clearly defends, refutes, or modifies the statement with a nuanced position.",
      "Evidence Supporting the Statement: Addresses ways the New Deal preserved existing structures (e.g., maintained capitalism, excluded marginalized groups).",
      "Evidence Against the Statement: Addresses ways the New Deal genuinely helped people (e.g., jobs programs, Social Security).",
      "Modification (if applicable): Offers a more nuanced interpretation than simple defense or refutation.",
      "Use of Sources: Incorporates Source A, Source B, or the data to strengthen the argument.",
    ],
    sampleThesis:
      "The claim that the New Deal was merely conservative requires modification: while it preserved the capitalist system and excluded many marginalized groups, its creation of Social Security, massive public employment, and permanent expansion of federal responsibility represented genuine — if incomplete — efforts to help ordinary Americans.",
  },

  // #44 Contextualization Essay
  {
    id: 44,
    type: "essay",
    category: "C",
    title: "Contextualization Essay",
    component: "EssayResponse",
    prompt:
      "Using only the passage, place the Social Security Act of 1935 within the broader context of the New Deal's transformation of American government. What conditions led to its creation, what did it accomplish, and what does the passage suggest about its lasting significance?",
    rubric: [
      "Thesis: Explains how the Social Security Act fits within the New Deal's expansion of federal power.",
      "Causes: Identifies Depression-era conditions (unemployment, bank failures, Hoover's failures) that made Social Security necessary.",
      "Content: Accurately describes what the Act established — a safety net for the elderly, unemployed, and disabled.",
      "Limitations: Acknowledges the exclusion of African Americans, women, and agricultural/domestic workers.",
      "Significance: Connects the Act to the passage's argument about lasting expectations of federal responsibility.",
    ],
    sampleThesis:
      "The Social Security Act of 1935, born from the catastrophic failures of limited government during the Depression, established a permanent federal safety net that — despite excluding many marginalized groups — fundamentally redefined Americans' expectations of their government's role in economic welfare.",
  },

  // #45 Synthesis Across Periods
  {
    id: 45,
    type: "essay",
    category: "C",
    title: "Synthesis Across Periods Essay",
    component: "EssayResponse",
    prompt:
      "The passage describes a shift from Hoover's philosophy of 'limited government intervention and voluntary cooperation' to Roosevelt's unprecedented federal programs. Using evidence from the passage, analyze how the relationship between the American people and the federal government changed between 1929 and the end of the New Deal era. What tensions and contradictions existed within this transformation?",
    rubric: [
      "Thesis: Articulates a clear argument about how the government-citizen relationship changed.",
      "Hoover Era: Describes Hoover's limited-government philosophy and its perceived failure.",
      "New Deal Expansion: Uses specific programs (CCC, TVA, WPA, Social Security) as evidence of federal growth.",
      "Tensions: Addresses criticism from left (not far enough) and right (socialist overreach), plus Supreme Court conflicts.",
      "Contradictions: Discusses the exclusion of African Americans, women, and agricultural/domestic workers from New Deal benefits.",
      "Legacy: Connects to the passage's conclusion about lasting expectations of federal responsibility.",
    ],
    sampleThesis:
      "The New Deal era fundamentally transformed the federal government from Hoover's model of voluntary cooperation into an active guarantor of economic welfare, yet this transformation was riddled with contradictions — excluding the most vulnerable Americans while facing opposition from both those who demanded more intervention and those who saw any intervention as overreach.",
  },

  // #46 Evaluative Ranking Essay
  {
    id: 46,
    type: "essay",
    category: "C",
    title: "Evaluative Ranking Essay",
    component: "EssayResponse",
    prompt:
      "Rank the following New Deal programs by their long-term historical significance: the Civilian Conservation Corps (CCC), the Tennessee Valley Authority (TVA), the Works Progress Administration (WPA), and the Social Security Act. Justify your ranking with evidence from the passage.",
    rubric: [
      "Thesis: Presents a clear ranking with a defensible justification.",
      "Evidence: Uses specific details from the passage about each program's function and impact.",
      "Criteria: Establishes clear criteria for ranking (e.g., lasting impact, number of people affected, precedent set).",
      "Justification: Explains why the top-ranked program is most significant and why others rank lower.",
      "Complexity: Acknowledges the value of lower-ranked programs while defending the chosen hierarchy.",
    ],
    sampleThesis:
      "Of the major New Deal programs, the Social Security Act ranks as the most historically significant because it alone established a permanent federal safety net whose expectations of government responsibility persist to the present day, whereas the CCC, TVA, and WPA — though vital for immediate relief — were primarily temporary responses to the Depression crisis.",
  },

  // ─────────────────────────────────────────────
  // CATEGORY D: SOURCE ANALYSIS (Questions 47–55)
  // ─────────────────────────────────────────────

  // #47 HIPP Analysis
  {
    id: 47,
    type: "source-analysis",
    category: "D",
    title: "HIPP Analysis",
    component: "SourceAnalysis",
    prompt:
      "Analyze Source A using the HIPP framework: Historical context, Intended audience, Purpose, and Point of view.",
    sourceLabel: "Source A",
    fields: [
      {
        label: "Historical Context",
        placeholder:
          "What was happening at the time this source was created?",
      },
      {
        label: "Intended Audience",
        placeholder: "Who was the speaker addressing?",
      },
      {
        label: "Purpose",
        placeholder: "Why was this statement made?",
      },
      {
        label: "Point of View",
        placeholder:
          "How does the speaker's position shape the message?",
      },
    ],
    sampleAnswer:
      "Historical Context: Roosevelt delivered this address on March 4, 1933, as the nation was in the depths of the Great Depression with nearly 25% unemployment and thousands of bank failures. Intended Audience: The American public, who were demoralized by years of economic hardship and had just elected Roosevelt in a landslide seeking change. Purpose: To rally public confidence, reduce panic, and build support for the bold federal action Roosevelt was about to launch during his first hundred days. Point of View: As the newly inaugurated president who had promised a 'New Deal,' Roosevelt had a political interest in framing the crisis as solvable through government action and in contrasting his activist approach with Hoover's.",
  },

  // #48 Sourcing Challenge
  {
    id: 48,
    type: "source-analysis",
    category: "D",
    title: "Sourcing Challenge",
    component: "SourceAnalysis",
    prompt:
      "Assess the reliability and limitations of Source B for understanding the causes and severity of the Great Depression. Consider who created it, when, and for what purpose.",
    sourceLabel: "Source B",
    fields: [
      {
        label: "Reliability Assessment",
        placeholder:
          "How reliable is this source for understanding the Depression?",
      },
      {
        label: "Limitations",
        placeholder:
          "What are the key limitations of this source?",
      },
      {
        label: "Useful For",
        placeholder:
          "What CAN this source reliably tell us?",
      },
    ],
    sampleAnswer:
      "Reliability Assessment: Source B is of limited reliability for understanding the Depression's causes because it was a campaign speech from October 1928 — before the crash even occurred — designed to promote Hoover's political philosophy rather than analyze economic conditions objectively. Limitations: As a campaign speech, it is inherently partisan and optimistic, defending 'rugged individualism' without acknowledging the economic vulnerabilities that would soon cause the Depression. Hoover had every incentive to praise the existing system. Useful For: While unreliable as economic analysis, Source B is highly useful for understanding the prevailing philosophy of limited government that shaped (and constrained) Hoover's response to the Depression once it began.",
  },

  // #49 Corroboration
  {
    id: 49,
    type: "source-analysis",
    category: "D",
    title: "Corroboration",
    component: "SourceAnalysis",
    prompt:
      "Do Sources A and B corroborate each other regarding the state of America and the proper role of government? Explain where they agree and disagree.",
    sourceLabel: "Source A and Source B",
    fields: [
      {
        label: "Areas of Agreement",
        placeholder:
          "On what points, if any, do the two sources agree?",
      },
      {
        label: "Areas of Disagreement",
        placeholder: "Where do they fundamentally differ?",
      },
      {
        label: "Significance",
        placeholder:
          "What does the comparison reveal about the period?",
      },
    ],
    sampleAnswer:
      "Areas of Agreement: Both sources implicitly acknowledge that the American system faces challenges; Roosevelt references 'terror' and 'retreat,' while Hoover admits the system 'is not free from its faults.' Areas of Disagreement: They fundamentally disagree on the solution. Hoover champions 'rugged individualism' and implies the system is sound if people practice it correctly, while Roosevelt frames the crisis as demanding bold collective action to 'convert retreat into advance.' Significance: The contrast reveals the major ideological shift between 1928 and 1933 — from confidence in limited government to demand for active federal intervention — which defined the political landscape of the Depression era.",
  },

  // #50 Close Reading
  {
    id: 50,
    type: "source-analysis",
    category: "D",
    title: "Close Reading",
    component: "SourceAnalysis",
    prompt:
      'Perform a close reading of Source A. Analyze Roosevelt\'s specific word choices — particularly "fear itself," "nameless, unreasoning, unjustified terror," and "paralyzes" — and explain what they reveal about his rhetorical strategy.',
    sourceLabel: "Source A",
    fields: [
      {
        label: "Word Choice Analysis",
        placeholder:
          "What do these specific words and phrases reveal?",
      },
      {
        label: "Rhetorical Strategy",
        placeholder:
          "What effect was Roosevelt trying to achieve?",
      },
      {
        label: "Historical Significance",
        placeholder:
          "Why do these choices matter in the context of 1933?",
      },
    ],
    sampleAnswer:
      "Word Choice Analysis: Roosevelt personifies fear as 'nameless, unreasoning, unjustified terror,' using three adjectives that systematically delegitimize the public's panic — it has no rational basis ('unreasoning'), no specific cause ('nameless'), and no justification ('unjustified'). The word 'paralyzes' frames fear as the true enemy that prevents recovery. Rhetorical Strategy: By making fear — not the Depression itself — the enemy, Roosevelt reframes the crisis as psychological rather than purely economic, implying that bold action (which he is about to propose) can overcome it. This empowers his audience and builds support for intervention. Historical Significance: In March 1933, with banks failing and unemployment at nearly 25%, this rhetoric was essential for building the public confidence needed to support Roosevelt's unprecedented first hundred days of legislation.",
  },

  // #51 Provenance Guess
  {
    id: 51,
    type: "source-analysis",
    category: "D",
    title: "Provenance Guess",
    component: "SourceAnalysis",
    prompt:
      "Read the following unattributed quote and determine who most likely said it and when, based on the passage and sources.",
    stimulus: '"It is not the system that has failed; it is the men who have failed to practice it."',
    sourceLabel: "Source B",
    fields: [
      {
        label: "Likely Author",
        placeholder: "Who most likely said this?",
      },
      {
        label: "Likely Date/Context",
        placeholder: "When and where was this likely said?",
      },
      {
        label: "Reasoning",
        placeholder:
          "What clues in the language and content support your identification?",
      },
    ],
    sampleAnswer:
      "Likely Author: Herbert Hoover. Likely Date/Context: October 1928, during a campaign speech. Reasoning: The quote defends the existing economic system and blames its failures on individuals rather than structural problems — this aligns perfectly with Hoover's philosophy of 'rugged individualism' as described in Source B. The defensive tone toward 'the system' and the focus on personal responsibility are hallmarks of Hoover's pre-Depression rhetoric, before the crash revealed the system's deeper structural vulnerabilities.",
  },

  // #52 Gap Analysis
  {
    id: 52,
    type: "source-analysis",
    category: "D",
    title: "Gap Analysis",
    component: "SourceAnalysis",
    prompt:
      "What perspectives or information are MISSING from Source B? Identify significant gaps and explain why they matter for understanding the Great Depression.",
    sourceLabel: "Source B",
    fields: [
      {
        label: "Missing Perspectives",
        placeholder:
          "Whose voices or viewpoints are absent from this source?",
      },
      {
        label: "Missing Information",
        placeholder: "What key facts or context does the source omit?",
      },
      {
        label: "Why It Matters",
        placeholder:
          "How do these gaps affect our understanding if we rely on this source alone?",
      },
    ],
    sampleAnswer:
      "Missing Perspectives: Source B omits the experiences of workers, the unemployed, farmers, African Americans, and women — the groups most devastated by the Depression. It presents only the viewpoint of a political leader invested in defending the status quo. Missing Information: Hoover's 1928 speech ignores the structural economic weaknesses (speculation, bank instability, overproduction) that would cause the crash just a year later. It also cannot account for the severity of the Depression that followed. Why It Matters: Relying on Source B alone would produce a distorted picture of the era, suggesting that individual moral failings — not systemic economic problems — caused the Depression, and that limited government was an adequate response.",
  },

  // #53 Source Comparison
  {
    id: 53,
    type: "source-analysis",
    category: "D",
    title: "Source Comparison",
    component: "SourceAnalysis",
    prompt:
      "Compare the perspectives presented in Source A and Source B. How do the authors' differing contexts shape their messages?",
    sourceLabel: "Source A and Source B",
    fields: [
      {
        label: "Source A Perspective",
        placeholder:
          "What is Roosevelt's perspective and how is it shaped by his context?",
      },
      {
        label: "Source B Perspective",
        placeholder:
          "What is Hoover's perspective and how is it shaped by his context?",
      },
      {
        label: "Key Differences",
        placeholder:
          "What are the most significant differences and why?",
      },
    ],
    sampleAnswer:
      "Source A Perspective: Roosevelt speaks in March 1933, at the Depression's lowest point, as a newly elected president with a mandate for change. His context — mass unemployment, bank failures, and public desperation — shapes his call for bold action and his framing of fear as the primary obstacle. Source B Perspective: Hoover speaks in October 1928, during a period of apparent prosperity, as a candidate defending the existing system. His context — pre-crash confidence — enables his celebration of 'rugged individualism' and his belief that the system works if people practice it correctly. Key Differences: The fundamental difference is that Hoover's pre-Depression optimism led him to champion self-reliance, while Roosevelt's post-crash reality demanded collective government action. The five years between these sources witnessed the total collapse of Hoover's worldview.",
  },

  // #54 Source Typology
  {
    id: 54,
    type: "source-analysis",
    category: "D",
    title: "Source Typology",
    component: "SourceAnalysis",
    prompt:
      "Identify the genre/type of Source A (e.g., political speech, diary entry, newspaper editorial, etc.) and explain how its type affects how historians should use it as evidence.",
    sourceLabel: "Source A",
    fields: [
      {
        label: "Source Type/Genre",
        placeholder:
          "What kind of document is this?",
      },
      {
        label: "Characteristics of This Genre",
        placeholder:
          "What are typical features and purposes of this type of source?",
      },
      {
        label: "Implications for Historical Use",
        placeholder:
          "How should historians account for the source type when using it as evidence?",
      },
    ],
    sampleAnswer:
      "Source Type/Genre: Source A is a presidential inaugural address — a formal political speech delivered to the nation at a moment of transition. Characteristics of This Genre: Inaugural addresses are crafted for maximum rhetorical impact, intended to inspire confidence, set a policy agenda, and unify the public. They are public, performative, and carefully written — not spontaneous reflections. Implications for Historical Use: Historians should recognize that Source A reveals Roosevelt's public messaging strategy and political goals rather than his private beliefs. It is excellent evidence of how leaders sought to shape public opinion during the Depression, but it should not be taken as an objective description of conditions. Its rhetorical flourishes ('fear itself') are deliberate persuasive choices, not neutral analysis.",
  },

  // #55 Secondary Source Critique
  {
    id: 55,
    type: "source-analysis",
    category: "D",
    title: "Secondary Source Critique",
    component: "SourceAnalysis",
    prompt:
      "Treat the following flawed essay excerpt as a secondary source and critique its accuracy and reasoning.",
    stimulus: '"The New Deal was a complete success that ended the Great Depression. Roosevelt\'s programs like the CCC and WPA eliminated unemployment entirely. All Americans benefited equally from New Deal legislation, which is why Roosevelt won reelection in 1936. The Supreme Court fully supported Roosevelt\'s agenda from the start, recognizing that the Constitution gave the president unlimited power to address economic crises."',
    sourceLabel: "Flawed Essay",
    fields: [
      {
        label: "Factual Errors",
        placeholder:
          "Identify specific claims that are factually incorrect.",
      },
      {
        label: "Logical Flaws",
        placeholder:
          "What reasoning errors does the essay contain?",
      },
      {
        label: "Corrections",
        placeholder:
          "Provide the accurate version of the key claims using the passage.",
      },
    ],
    sampleAnswer:
      "Factual Errors: (1) The New Deal did not end the Depression — full recovery came only with WWII mobilization. (2) The CCC and WPA did not eliminate unemployment entirely — the data shows unemployment remained above 14% throughout the 1930s. (3) Not all Americans benefited equally — African Americans, women, and agricultural and domestic workers were excluded from many programs. (4) The Supreme Court did NOT fully support Roosevelt's agenda — it initially struck down several New Deal programs as unconstitutional. Logical Flaws: The essay assumes that Roosevelt's 1936 reelection proves all Americans benefited equally, which is a false cause fallacy. It also claims the Constitution gave the president 'unlimited power,' which contradicts the separation of powers and the Court's actual rulings. Corrections: The New Deal reduced but did not eliminate unemployment, expanded federal power significantly but not without constitutional challenges, benefited many Americans but systematically excluded marginalized groups, and faced opposition from the Supreme Court that prompted the controversial 1937 court-packing plan.",
  },
];
