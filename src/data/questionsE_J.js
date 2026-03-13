export const questionsEtoJ = [
  // ─────────────────────────────────────────────
  // CATEGORY E: APPLIED/TRANSFER THINKING (56–64)
  // ─────────────────────────────────────────────

  // #56 Modern Parallel Identification
  {
    id: 56,
    type: "short-answer",
    category: "E",
    title: "Modern Parallel Identification",
    component: "ShortAnswer",
    prompt:
      "Identify a modern event or policy that parallels the New Deal's expansion of federal power during a crisis. Explain at least two specific similarities between the modern example and the New Deal as described in the passage.",
    sampleAnswer:
      "The COVID-19 pandemic relief packages (e.g., the CARES Act of 2020) parallel the New Deal in several ways. First, both involved massive federal spending and direct government intervention in the economy during an unprecedented crisis — just as FDR launched agencies like the CCC, WPA, and TVA to combat Depression-era unemployment, Congress authorized stimulus checks, expanded unemployment benefits, and the Paycheck Protection Program to address pandemic job losses. Second, both sparked debate about the proper scope of federal power: the New Deal was criticized as socialist overreach by the right and as insufficient by figures like Huey Long on the left, while pandemic relief similarly drew criticism from those who saw it as government overreach and from those who argued it did not go far enough to protect workers and small businesses.",
    guidelines:
      "Look for a clear modern parallel with at least two well-explained similarities rooted in passage details.",
  },

  // #57 Policy Recommendation from Precedent
  {
    id: 57,
    type: "short-answer",
    category: "E",
    title: "Policy Recommendation from Precedent",
    component: "ShortAnswer",
    prompt:
      "Based on the successes and failures of the New Deal described in the passage, recommend a specific modern economic policy for addressing a future recession. Your recommendation should explicitly address at least one success to replicate and one failure to avoid.",
    sampleAnswer:
      "A future recession policy should include large-scale public works programs modeled on the WPA and CCC, which successfully reduced unemployment from 24.9% in 1933 to 14.3% by 1937. However, unlike New Deal programs that excluded African Americans, women, and agricultural and domestic workers, any modern program must include universal eligibility protections to ensure equitable access. The policy should also incorporate a long-term safety net component (building on the Social Security model) while being designed to withstand judicial review — learning from FDR's experience with the Supreme Court striking down early programs.",
    guidelines:
      "Response should reference specific passage details for both a success to replicate and a failure to avoid.",
  },

  // #58 Perspective Shift (Re-narration)
  {
    id: 58,
    type: "short-answer",
    category: "E",
    title: "Perspective Shift (Re-narration)",
    component: "ShortAnswer",
    prompt:
      "Rewrite three sentences about the New Deal from the perspective of an African American agricultural worker in the 1930s South who was excluded from its benefits. Use first person and draw on specific details from the passage.",
    sampleAnswer:
      "I heard President Roosevelt on the radio talking about his 'New Deal' and how the government was going to put Americans back to work through agencies like the CCC and WPA, but when I went to sign up, I found out that agricultural workers like me were left out of most of those programs. They passed the Social Security Act in 1935 and called it a safety net for all Americans, but domestic and agricultural workers — most of us Black folks in the South — were excluded from its protections. The newspapers say the New Deal is changing the relationship between the people and their government, but from where I stand, it seems like it's only changing things for some people while reinforcing the same inequalities we've always known.",
    guidelines:
      "Must use first person, reference specific exclusions from the passage, and convey the emotional reality of being left out of 'universal' programs.",
  },

  // #59 Stakeholder Mapping
  {
    id: 59,
    type: "short-answer",
    category: "E",
    title: "Stakeholder Mapping",
    component: "ShortAnswer",
    prompt:
      "Map the stakeholders of the Social Security Act of 1935 as described in the passage. Identify: (a) who directly benefited, (b) who was harmed or burdened, and (c) who was excluded. For each group, cite specific evidence from the passage.",
    sampleAnswer:
      "(a) Benefited: The elderly, unemployed, and disabled received a new federal safety net — the passage states the Social Security Act 'established a federal safety net for the elderly, unemployed, and disabled.' (b) Harmed/burdened: Conservative critics and those on the political right saw it as socialist overreach and an expansion of federal power they opposed. Taxpayers and employers also bore new financial obligations. (c) Excluded: African Americans, women, and agricultural and domestic workers were excluded from benefits, as the passage notes 'many New Deal programs excluded African Americans, women, and agricultural and domestic workers from their benefits, reinforcing existing racial and gender inequalities.'",
    guidelines:
      "All three stakeholder categories must be addressed with specific passage evidence. Accept reasonable inferences for the 'harmed' category.",
  },

  // #60 Historical Role-Play Response
  {
    id: 60,
    type: "short-answer",
    category: "E",
    title: "Historical Role-Play Response",
    component: "ShortAnswer",
    prompt:
      "You are Franklin D. Roosevelt in 1935. A political opponent has just publicly called your New Deal 'socialist overreach that will destroy the American way of life.' Write a 4–6 sentence response in character, drawing on details from the passage and Source A.",
    sampleAnswer:
      "My fellow Americans, when I took office, unemployment stood at nearly 25 percent, thousands of banks had failed, and industrial production had fallen by half — this was no time for timidity or blind adherence to policies that had already failed. I told this nation that the only thing we have to fear is fear itself, and I meant it. The CCC has put young men to work restoring our forests and parks. The TVA is bringing electricity to some of the poorest communities in our nation. The Social Security Act will ensure that our elderly citizens never again face destitution. To call this 'socialism' is to say that caring whether Americans eat, work, and live with dignity is somehow un-American — and I reject that notion entirely.",
    guidelines:
      "Must stay in character as FDR, reference at least two specific programs or facts from the passage, and address the socialist critique directly.",
  },

  // #61 Counterfactual Scenario Essay
  {
    id: 61,
    type: "essay",
    category: "E",
    title: "Counterfactual Scenario Essay",
    component: "EssayResponse",
    prompt:
      "What if FDR had lost the 1932 election and Hoover had won a second term? Construct a plausible alternative chain of events, considering Hoover's philosophy of 'limited government intervention and voluntary cooperation' (as described in the passage) and the economic conditions of 1932–1933. Your essay should address: what policies Hoover might have pursued, how unemployment might have changed, and what the long-term impact on federal power might have been.",
    rubric: [
      "Uses specific evidence from the passage about Hoover's philosophy and economic conditions",
      "Constructs a logically coherent alternative timeline",
      "Addresses economic consequences with reference to unemployment data",
      "Considers long-term implications for the role of federal government",
      "Acknowledges uncertainty inherent in counterfactual reasoning",
    ],
    sampleThesis:
      "Had Hoover won reelection in 1932, his continued commitment to 'rugged individualism' and limited federal intervention would likely have prolonged the Depression, potentially radicalizing American politics and delaying the expansion of the federal safety net by a generation.",
  },

  // #62 Cross-Discipline Transfer
  {
    id: 62,
    type: "short-answer",
    category: "E",
    title: "Cross-Discipline Transfer",
    component: "ShortAnswer",
    prompt:
      "The economic concept of 'moral hazard' refers to the idea that people or institutions may take greater risks when they are protected from consequences. Apply this concept to analyze at least one New Deal program described in the passage. Does the concept illuminate a genuine tension in the New Deal? Why or why not?",
    sampleAnswer:
      "The Social Security Act of 1935, which established a federal safety net for the elderly, unemployed, and disabled, could be analyzed through the lens of moral hazard. Critics on the right, who condemned the New Deal as 'socialist overreach,' might argue that guaranteeing unemployment benefits could reduce workers' incentive to seek employment quickly. However, with unemployment at nearly 25% in 1933 and thousands of banks having failed, the moral hazard concern had limited applicability — there simply were no jobs to take greater risks with. The concept illuminates a genuine ideological tension between Hoover's belief in 'rugged individualism' and voluntary cooperation and FDR's approach of direct government intervention, but the severity of the Depression made the theoretical risk of moral hazard far less pressing than the immediate need for relief.",
    guidelines:
      "Must correctly define moral hazard, apply it to a specific passage-referenced program, and evaluate whether the concept genuinely applies in context.",
  },

  // #63 Historical Analogy Construction
  {
    id: 63,
    type: "short-answer",
    category: "E",
    title: "Historical Analogy Construction",
    component: "ShortAnswer",
    prompt:
      "Using the passage, construct an analogy that compares one aspect of the New Deal to another concept or situation (it can be modern or hypothetical). Your analogy should follow the form: 'The New Deal's [feature X] is analogous to [Y] because [reasons].' Then explain where the analogy breaks down.",
    sampleAnswer:
      "The New Deal's relationship with its critics is analogous to a doctor treating a patient while family members argue about the treatment plan. FDR (the doctor) diagnosed the Depression as requiring aggressive federal intervention — programs like the CCC, WPA, and Social Security were the prescription. Left-wing critics like Huey Long demanded stronger medicine (the treatment didn't go far enough), while right-wing critics called it malpractice (socialist overreach that would harm the patient). The Supreme Court acted as a medical review board, striking down treatments as unconstitutional before eventually relenting. The analogy breaks down because, unlike a doctor who treats all patients equally, the New Deal excluded African Americans, women, and agricultural and domestic workers — meaning the 'doctor' was selectively choosing which patients deserved treatment.",
    guidelines:
      "Analogy must reference specific passage details. Must explain both the parallel and where it breaks down. All claims should be grounded in the passage.",
  },

  // #64 Prediction from Pattern
  {
    id: 64,
    type: "short-answer",
    category: "E",
    title: "Prediction from Pattern",
    component: "ShortAnswer",
    prompt:
      "The passage describes how the Great Depression led to a dramatic expansion of federal power. Based on this pattern of crisis-driven federal expansion, predict how a future major economic crisis might similarly reshape the government's role. What new responsibilities might Americans expect from the federal government?",
    sampleAnswer:
      "Following the pattern described in the passage — where the Depression led to agencies like the CCC, TVA, WPA, and the Social Security Act, fundamentally reshaping 'the relationship between the American people and their government' — a future major crisis (such as a severe climate-related economic collapse) could lead to similar expansion. Americans might come to expect federal responsibility for universal healthcare, guaranteed employment programs (echoing the WPA/CCC model), or climate adaptation infrastructure (paralleling the TVA). Just as the New Deal 'established expectations of federal responsibility for economic welfare that persist to the present day,' a future crisis response could permanently expand expectations to include housing, digital infrastructure, or a universal basic income. However, the pattern also suggests such expansion would face opposition from both sides and could exclude vulnerable populations unless explicitly designed to be inclusive.",
    guidelines:
      "Must identify the historical pattern from the passage, make a specific and plausible prediction, and connect it to passage evidence.",
  },

  // ─────────────────────────────────────────────
  // CATEGORY G: METACOGNITIVE/SELF-ASSESSMENT (73–80)
  // ─────────────────────────────────────────────

  // #73 Know/Don't Know Sort
  {
    id: 73,
    type: "self-assessment",
    category: "G",
    title: "Know/Don't Know Sort",
    component: "SelfAssessment",
    assessmentType: "sort",
    items: [
      "Causes of the Great Depression",
      "Hoover's economic philosophy",
      "FDR's first hundred days",
      "Key New Deal agencies (CCC, TVA, WPA)",
      "The Social Security Act of 1935",
      "Left-wing critics of the New Deal (Huey Long, Father Coughlin)",
      "Right-wing criticism of the New Deal",
      "Exclusion of African Americans and women from New Deal programs",
      "Roosevelt's court-packing plan",
      "The role of WWII in ending the Depression",
    ],
    categories: ["Confident", "Somewhat Familiar", "Not Sure"],
  },

  // #74 Error Analysis
  {
    id: 74,
    type: "error-analysis",
    category: "G",
    title: "Error Analysis",
    component: "ErrorAnalysis",
    flawedContent: "USE_FLAWED_ESSAY",
    prompt:
      "Identify at least three specific historical errors in this paragraph and provide the correct information for each.",
    errors: [
      {
        error:
          "The essay claims 'The New Deal was a complete success that ended the Great Depression.'",
        correction:
          "The passage states the New Deal did NOT end the Depression — 'full economic recovery came only with the mobilization for World War II.'",
      },
      {
        error:
          "The essay claims CCC and WPA 'eliminated unemployment entirely.'",
        correction:
          "Unemployment was never eliminated. Data shows it dropped from 24.9% (1933) to 14.3% (1937) but spiked back to 19.0% in 1938 and was still 9.9% in 1941.",
      },
      {
        error:
          "The essay claims 'All Americans benefited equally from New Deal legislation.'",
        correction:
          "The passage explicitly states that 'many New Deal programs excluded African Americans, women, and agricultural and domestic workers from their benefits, reinforcing existing racial and gender inequalities.'",
      },
      {
        error:
          "The essay claims 'The Supreme Court fully supported Roosevelt's agenda from the start.'",
        correction:
          "The passage states the opposite: 'The Supreme Court initially struck down several New Deal programs as unconstitutional,' prompting the controversial court-packing plan.",
      },
      {
        error:
          "The essay claims the Constitution gave the president 'unlimited power to address economic crises.'",
        correction:
          "The Constitution grants no such unlimited power. The Supreme Court's striking down of New Deal programs demonstrates that presidential power was constitutionally limited.",
      },
    ],
  },

  // #75 Evidence Sufficiency Check
  {
    id: 75,
    type: "short-answer",
    category: "G",
    title: "Evidence Sufficiency Check",
    component: "ShortAnswer",
    prompt:
      "Claim: 'The New Deal ended the Great Depression.' Evidence: Unemployment dropped from 24.9% in 1933 to 14.3% in 1937. Is this evidence sufficient to support the claim? What additional evidence would strengthen or weaken the claim?",
    sampleAnswer:
      "This evidence is NOT sufficient to support the claim. While the unemployment drop from 24.9% to 14.3% shows improvement, it has critical limitations: (1) 14.3% unemployment is still extremely high and does not constitute 'ending' the Depression. (2) The data is cherry-picked — unemployment spiked back to 19.0% in 1938, undermining the narrative of steady recovery. (3) The passage explicitly states that 'full economic recovery came only with the mobilization for World War II,' with unemployment not dropping to single digits (9.9%) until 1941. Evidence that would weaken the claim: the 1938 spike to 19.0% and the fact that recovery coincided with WWII, not New Deal programs alone. Evidence that would strengthen the claim: data on GDP growth, bank stability, or poverty reduction during the New Deal years — though even these likely wouldn't overcome the passage's own conclusion.",
    guidelines:
      "Must clearly state the evidence is insufficient, explain why, reference additional data points from the passage, and identify what additional evidence could strengthen or weaken the claim.",
  },

  // #76 Difficulty Prediction
  {
    id: 76,
    type: "self-assessment",
    category: "G",
    title: "Difficulty Prediction",
    component: "SelfAssessment",
    assessmentType: "rating",
    items: [
      "Identifying causes of the Great Depression",
      "Comparing Hoover's and FDR's approaches",
      "Explaining how specific New Deal agencies worked",
      "Analyzing why the New Deal excluded certain groups",
      "Evaluating the Supreme Court conflict and court-packing plan",
      "Assessing whether the New Deal ended the Depression",
      "Connecting the New Deal to modern government programs",
      "Analyzing primary sources from the era",
    ],
    prompt:
      "Rate your expected difficulty (1 = very easy, 5 = very hard) for each of these New Deal subtopics before studying further.",
  },

  // #77 Retrieval Practice (Brain Dump)
  {
    id: 77,
    type: "short-answer",
    category: "G",
    title: "Retrieval Practice (Brain Dump)",
    component: "ShortAnswer",
    prompt:
      "Without looking at the passage, write down everything you remember about the New Deal: causes of the Depression, key programs, major critics, outcomes, and long-term legacy.",
    sampleAnswer:
      "Causes: Stock market crash of October 1929; by 1933 unemployment was nearly 25%, thousands of banks failed, industrial production fell by almost half. Hoover's limited government approach failed. Programs: FDR won 1932 election in a landslide, launched programs in first hundred days — CCC (conservation work), TVA (Tennessee Valley development), WPA (public works). Social Security Act of 1935 created safety net for elderly, unemployed, and disabled. Critics: Left — Huey Long and Father Coughlin said it didn't go far enough. Right — called it socialist overreach. Supreme Court struck down programs as unconstitutional. Outcomes: Did NOT end the Depression; recovery came with WWII mobilization. Excluded African Americans, women, agricultural/domestic workers. Court-packing plan failed but pressured Court. Legacy: Fundamentally reshaped relationship between Americans and government; established expectations of federal responsibility for economic welfare.",
    guidelines:
      "This is a retrieval exercise — evaluate completeness and accuracy of recall. Key areas: causes, programs (CCC, TVA, WPA, Social Security), critics (left and right), outcomes (didn't end Depression, WWII did), exclusions, court conflict, legacy.",
  },

  // #78 Elaborative Interrogation
  {
    id: 78,
    type: "short-answer",
    category: "G",
    title: "Elaborative Interrogation",
    component: "ShortAnswer",
    prompt:
      "Fact: The Supreme Court struck down several New Deal programs. WHY did the Court take this stance? Explain the legal and political logic, drawing on the passage and your understanding of constitutional principles.",
    sampleAnswer:
      "The Supreme Court struck down New Deal programs because they viewed them as exceeding the constitutional powers of the federal government. The Constitution enumerates specific federal powers, and many New Deal programs represented an unprecedented expansion of federal authority into areas traditionally left to the states or the private sector. The passage describes how the New Deal 'dramatically expanded the role of the federal government in the economy and in citizens' daily lives' — this expansion clashed with existing legal interpretations of the Commerce Clause and the separation of powers. Politically, the Court's conservative majority reflected the pre-Depression legal consensus closer to Hoover's philosophy of limited government. Roosevelt's response — the court-packing plan to add sympathetic justices — 'ultimately failed but pressured the Court to adopt a more permissive stance,' suggesting the Court eventually shifted not because the legal arguments changed but because of political pressure.",
    guidelines:
      "Must explain both legal reasoning (constitutional limits on federal power) and political context. Should reference specific passage details about the Court conflict and its resolution.",
  },

  // #79 Teach-Back
  {
    id: 79,
    type: "short-answer",
    category: "G",
    title: "Teach-Back",
    component: "ShortAnswer",
    prompt:
      "Explain the New Deal to someone who has never studied American history. Use no jargon — write as if explaining to a curious 12-year-old.",
    sampleAnswer:
      "Imagine the whole country suddenly lost almost all its money. In 1929, something called the stock market crashed — think of it like a giant piggy bank that everyone was sharing, and it suddenly broke. Millions of people lost their jobs. Almost 1 in 4 adults couldn't find work. The president at the time, Herbert Hoover, thought people and businesses should fix things on their own, but it just kept getting worse. So in 1932, Americans voted for a new president named Franklin Roosevelt — FDR for short. He had a big plan called the 'New Deal.' He created programs that gave people jobs: some planted trees and built parks (the CCC), some built bridges and schools (the WPA), and one brought electricity to a whole region that didn't have it (the TVA). He also started Social Security, which is like a promise that the government would help take care of old people and folks who couldn't work. Not everyone liked it — some said he wasn't doing enough, and others said the government was doing too much. Also, it wasn't fair to everyone: Black Americans and women were often left out. The New Deal helped a lot, but the hard times didn't fully end until the country had to build tons of equipment for World War II. The biggest thing the New Deal changed was that after it, Americans started expecting the government to help when times get really tough.",
    guidelines:
      "Must avoid jargon, use accessible analogies, and still cover key facts: the crash, Hoover's failure, FDR's election, major programs, critics, exclusions, and legacy. Tone should be warm and clear.",
  },

  // #80 Reflection on Wrong Answer
  {
    id: 80,
    type: "short-answer",
    category: "G",
    title: "Reflection on Wrong Answer",
    component: "ShortAnswer",
    prompt:
      "Suppose you answered on a test that 'the New Deal ended the Great Depression.' The correct answer is that WWII mobilization brought full economic recovery. Explain: (1) why someone might choose that wrong answer, (2) why it's incorrect, and (3) what you should remember next time.",
    sampleAnswer:
      "(1) Why someone might choose this: The New Deal is the most prominent government response to the Depression, and unemployment did decline significantly from 24.9% in 1933 to 14.3% in 1937 — so it's easy to assume the programs 'fixed' the problem. The New Deal is also the focus of most textbook discussions of the Depression era, which can create a false association between the response and the recovery. (2) Why it's incorrect: The passage explicitly states that 'the New Deal did not end the Depression — full economic recovery came only with the mobilization for World War II.' The unemployment data confirms this: after dropping to 14.3% in 1937, unemployment spiked back to 19.0% in 1938, and it didn't fall below 10% until 1941, when wartime production ramped up. (3) What to remember: The New Deal improved conditions and fundamentally reshaped government's role, but improving is not the same as solving. The key distinction is between 'reduced suffering' and 'ended the Depression.' A useful memory aid: New Deal = new role for government; WWII = actual economic recovery.",
    guidelines:
      "All three parts must be addressed. Explanation should use specific data from the passage. The reflection should demonstrate genuine metacognitive awareness, not just restate facts.",
  },

  // ─────────────────────────────────────────────
  // CATEGORY H: GAMIFIED/NOVEL FORMATS (81–90)
  // ─────────────────────────────────────────────

  // #81 Two Truths and a Lie
  {
    id: 81,
    type: "two-truths-lie",
    category: "H",
    title: "Two Truths and a Lie",
    component: "TwoTruthsLie",
    statements: [
      {
        id: 1,
        text: "The Social Security Act of 1935 established a federal safety net for the elderly, unemployed, and disabled.",
        isLie: false,
      },
      {
        id: 2,
        text: "Roosevelt's court-packing plan was passed by Congress and successfully expanded the Supreme Court.",
        isLie: true,
      },
      {
        id: 3,
        text: "Many New Deal programs excluded African Americans, women, and agricultural and domestic workers from their benefits.",
        isLie: false,
      },
    ],
  },

  // #82 Odd One Out
  {
    id: 82,
    type: "odd-one-out",
    category: "H",
    title: "Odd One Out",
    component: "OddOneOut",
    prompt: "Which one does NOT belong with the others?",
    items: [
      "Civilian Conservation Corps (CCC)",
      "Tennessee Valley Authority (TVA)",
      "Works Progress Administration (WPA)",
      "Federal Reserve System",
    ],
    correctIndex: 3,
    explanation:
      "The CCC, TVA, and WPA were all New Deal agencies created under FDR to put Americans to work on public projects, as described in the passage. The Federal Reserve System was established in 1913, nearly two decades before the New Deal.",
  },

  // #83 Ranking/Prioritization
  {
    id: 83,
    type: "ranking",
    category: "H",
    title: "Ranking/Prioritization",
    component: "RankingQuestion",
    prompt:
      "Rank these New Deal programs and outcomes from most to least impactful on American society. Defend your top and bottom choices with evidence from the passage.",
    items: [
      "Social Security Act of 1935",
      "Civilian Conservation Corps (CCC)",
      "Tennessee Valley Authority (TVA)",
      "Works Progress Administration (WPA)",
      "The court-packing plan",
    ],
  },

  // #84 Historical Headlines
  {
    id: 84,
    type: "short-answer",
    category: "H",
    title: "Historical Headlines",
    component: "ShortAnswer",
    prompt:
      "Write a newspaper headline for FDR's first hundred days — one from a supportive newspaper and one from a critical newspaper. Each headline should reflect perspectives described in the passage.",
    sampleAnswer:
      "Supportive headline: 'HOPE RETURNS: President Roosevelt Launches Bold New Deal — CCC, TVA, and WPA to Put Millions Back to Work in First 100 Days.' Critical headline: 'SOCIALIST OVERREACH: Roosevelt Seizes Unprecedented Federal Power in Radical First 100 Days — Critics Warn of Government Tyranny.'",
    guidelines:
      "Must provide two contrasting headlines. The supportive one should reference specific programs; the critical one should reflect the 'socialist overreach' criticism from the passage.",
  },

  // #85 Social Media Post (In Character)
  {
    id: 85,
    type: "short-answer",
    category: "H",
    title: "Social Media Post (In Character)",
    component: "ShortAnswer",
    prompt:
      "Write a tweet (under 280 characters) as Huey Long reacting to the New Deal. Stay in character based on how the passage describes his position.",
    sampleAnswer:
      "The President's 'New Deal' is a RAW DEAL for the working man! While Wall Street gets rescued, ordinary families still can't feed their children. We need to SHARE THE WEALTH — not hand out scraps and call it progress! #EveryManAKing",
    guidelines:
      "Must be under 280 characters, stay in character as a left-wing critic who felt the New Deal 'did not go far enough' (as the passage describes), and use an authentic voice.",
  },

  // #86 Mystery Source (Who Said It?)
  {
    id: 86,
    type: "mcq",
    category: "H",
    title: "Mystery Source (Who Said It?)",
    component: "MultipleChoice",
    prompt:
      "Who said the following? 'The American system of rugged individualism... is not free from its faults, but it has yielded a degree of well-being unparalleled in all the world.'",
    options: [
      { id: "A", text: "Franklin D. Roosevelt" },
      { id: "B", text: "Herbert Hoover" },
      { id: "C", text: "Huey Long" },
      { id: "D", text: "Father Coughlin" },
    ],
    correctAnswer: "B",
  },

  // #87 Would They Agree? (Figure × Issue Matrix)
  {
    id: 87,
    type: "short-answer",
    category: "H",
    title: "Would They Agree? (Figure × Issue Matrix)",
    component: "ShortAnswer",
    prompt:
      "Would FDR support a modern universal basic income (UBI) program? Would Hoover? Justify each answer using their documented positions from the passage and sources.",
    sampleAnswer:
      "FDR would likely support a UBI in principle, though perhaps with conditions. The passage shows he believed in direct federal action to address economic hardship — he created the CCC, WPA, and TVA to provide jobs, and the Social Security Act to provide a safety net. His inaugural address (Source A) emphasized overcoming fear through action, not passivity. However, he might prefer a jobs-oriented program over unconditional cash. Hoover would almost certainly oppose a UBI. Source B reveals his belief in 'rugged individualism' and his conviction that the American system hadn't failed — only the people practicing it had. The passage notes he 'believed in limited government intervention and voluntary cooperation.' A UBI represents exactly the kind of direct government provision Hoover philosophically rejected.",
    guidelines:
      "Must address both figures with specific evidence from the passage and/or sources. Arguments should be logically consistent with each figure's documented positions.",
  },

  // #88 Historical Playlist/Soundtrack
  {
    id: 88,
    type: "short-answer",
    category: "H",
    title: "Historical Playlist/Soundtrack",
    component: "ShortAnswer",
    prompt:
      "Create a 3-song 'playlist' for the New Deal era. For each song title you invent, explain what aspect of the era it represents and connect it to specific details from the passage.",
    sampleAnswer:
      "Song 1: 'Nothing Left to Fear' — An upbeat, hopeful anthem inspired by FDR's inaugural declaration that 'the only thing we have to fear is fear itself.' Represents the shift in national mood from Hoover's failed approach to FDR's energetic first hundred days. Song 2: 'Twenty-Five Percent Blues' — A slow, mournful blues song representing the human cost of the Depression, when unemployment hit 24.9% in 1933, thousands of banks had failed, and industrial production had fallen by half. Song 3: 'Left Out of the Deal' — A protest folk song from the perspective of excluded African American and female workers, reflecting how 'many New Deal programs excluded African Americans, women, and agricultural and domestic workers from their benefits, reinforcing existing racial and gender inequalities.'",
    guidelines:
      "Must have 3 songs with invented titles. Each must connect to specific passage details. Songs should represent different aspects or perspectives of the era.",
  },

  // #89 Speed Round
  {
    id: 89,
    type: "speed-round",
    category: "H",
    title: "Speed Round",
    component: "SpeedRound",
    timeLimit: 60,
    questions: [
      {
        prompt: "What year did the stock market crash?",
        correctAnswer: "1929",
      },
      {
        prompt: "What was the unemployment rate in 1933?",
        correctAnswer: "24.9%",
      },
      {
        prompt: "Name one New Deal agency.",
        correctAnswer: "CCC, TVA, or WPA",
      },
      {
        prompt: "Who believed in 'rugged individualism'?",
        correctAnswer: "Herbert Hoover",
      },
      {
        prompt: "What act established a federal safety net in 1935?",
        correctAnswer: "The Social Security Act",
      },
      {
        prompt: "Name one left-wing critic of the New Deal.",
        correctAnswer: "Huey Long or Father Coughlin",
      },
      {
        prompt: "What was FDR's controversial 1937 plan called?",
        correctAnswer: "The court-packing plan",
      },
      {
        prompt: "What finally brought full economic recovery?",
        correctAnswer: "Mobilization for World War II",
      },
    ],
  },

  // #90 Jigsaw Evidence Assembly
  {
    id: 90,
    type: "short-answer",
    category: "H",
    title: "Jigsaw Evidence Assembly",
    component: "ShortAnswer",
    prompt:
      "You have five pieces of evidence: (1) unemployment data showing a drop from 24.9% in 1933 to 14.3% in 1937 then a spike to 19.0% in 1938, (2) FDR's inaugural quote about fearing 'fear itself,' (3) Hoover's 'rugged individualism' quote, (4) the Social Security Act's exclusion of African Americans and agricultural/domestic workers, (5) the court-packing plan. Using all five pieces, construct a thesis about the New Deal's legacy.",
    sampleAnswer:
      "Thesis: The New Deal represented a bold but imperfect transformation of American governance that achieved partial economic relief, established lasting federal institutions, but ultimately fell short of both its own ideals and full recovery. Evidence integration: The unemployment data (1) shows the New Deal reduced but did not eliminate economic suffering — the 1938 spike proves its gains were fragile. FDR's inaugural address (2) captures the psychological and political revolution the New Deal represented: replacing Hoover's passive 'rugged individualism' (3) with active federal intervention. However, the Social Security Act's exclusions (4) reveal that this transformation reinforced existing inequalities even as it expanded government power. The court-packing plan (5) demonstrates both the ambition and the constitutional limits of New Deal reform — FDR was willing to challenge the separation of powers to advance his agenda, yet even he could not remake the government unilaterally. Together, these five pieces show a legacy that is transformative but deeply complicated.",
    guidelines:
      "All five evidence pieces must be explicitly used and integrated into a coherent thesis. The thesis should be arguable and nuanced, not a simple summary.",
  },

];
