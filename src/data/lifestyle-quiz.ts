export type QuizAnswer = { id: string; text: string; points: 0 | 1 | 2 };
export type QuizQuestion = { id: string; title: string; area: string; prompt: string; advice: string; answers: readonly QuizAnswer[] };

/** Editorial planning rubric, not a validated behavioral or adoption test.
 * 0 = unresolved; 1 = partly planned; 2 = a workable plan, with equal weighting.
 */
export const lifestyleQuestions = [
  {
    id: "time", title: "Time at home", area: "daytime care",
    prompt: "What is your plan for companionship, toilet breaks, and care while you are away?",
    advice: "Map out a normal day and arrange reliable help before bringing a dog home.",
    answers: [
      { id: "unplanned", text: "I would be away for much of the day and do not yet have help.", points: 0 },
      { id: "arranging", text: "I have some flexibility or possible help, but the routine is not settled.", points: 1 },
      { id: "covered", text: "My household or reliable helpers can cover a predictable daily routine.", points: 2 },
    ],
  },
  {
    id: "exercise", title: "Exercise", area: "exercise and enrichment",
    prompt: "How will walks, suitable activity, and mental engagement fit into ordinary days?",
    advice: "Try a realistic weekly routine and discuss suitable activity with your vet and trainer.",
    answers: [
      { id: "little", text: "I am looking for a dog that needs very little daily activity.", points: 0 },
      { id: "adjusting", text: "I can make time, but my routine or backup plan needs work.", points: 1 },
      { id: "routine", text: "I have a daily activity plan and can adjust it to the individual dog.", points: 2 },
    ],
  },
  {
    id: "grooming", title: "Grooming & shedding", area: "coat care and household tolerance",
    prompt: "How do you feel about brushing, coat care, and dog hair in your home?",
    advice: "Spend time around Goldens and decide who will handle coat care and cleaning.",
    answers: [
      { id: "not-now", text: "Dog hair or regular coat care would be difficult for me right now.", points: 0 },
      { id: "learning", text: "I could adapt, but I want to learn what the routine involves.", points: 1 },
      { id: "comfortable", text: "I am comfortable with hair and have a practical coat-care plan.", points: 2 },
    ],
  },
  {
    id: "budget", title: "Budget readiness", area: "routine and unexpected costs",
    prompt: "Where are you with a budget for routine care and unexpected expenses?",
    advice: "Collect local quotes, build a budget, and decide how you would handle an unexpected bill.",
    answers: [
      { id: "not-ready", text: "I do not yet have room in my budget or a backup for unexpected costs.", points: 0 },
      { id: "researching", text: "I am collecting quotes and working out a contingency plan.", points: 1 },
      { id: "prepared", text: "I have researched routine costs and have a realistic contingency plan.", points: 2 },
    ],
  },
  {
    id: "household", title: "Family & children", area: "household agreement and safe interactions",
    prompt: "Is your household agreed on care, boundaries, and supervision around children or visitors?",
    advice: "Agree responsibilities and a supervision plan with everyone involved. A household without children still benefits from clear boundaries.",
    answers: [
      { id: "unresolved", text: "There are unresolved objections or no one available for needed supervision.", points: 0 },
      { id: "discussing", text: "We are discussing responsibilities and safe interactions.", points: 1 },
      { id: "agreed", text: "Everyone involved agrees on responsibilities and safe, supervised interactions.", points: 2 },
    ],
  },
  {
    id: "training", title: "Training commitment", area: "training and consistency",
    prompt: "How would you approach teaching skills and handling difficult behavior?",
    advice: "Choose a humane training resource and set aside time for consistent practice.",
    answers: [
      { id: "automatic", text: "I am hoping a friendly breed will not need much teaching.", points: 0 },
      { id: "some", text: "I am willing to train, but have not chosen resources or a routine.", points: 1 },
      { id: "committed", text: "I am ready for patient, consistent training and qualified help when needed.", points: 2 },
    ],
  },
  {
    id: "space", title: "Space & access", area: "housing and outdoor access",
    prompt: "Does your housing allow the dog, with a workable plan for rest, toilet breaks, and outdoor activity?",
    advice: "Confirm housing permission and plan safe outdoor access. This quiz does not award points for a large yard.",
    answers: [
      { id: "barrier", text: "Permission or safe access is unresolved.", points: 0 },
      { id: "planning", text: "The home could work, but I need to resolve access or setup details.", points: 1 },
      { id: "workable", text: "Permission, a resting area, and a realistic outdoor-access plan are in place.", points: 2 },
    ],
  },
  {
    id: "travel", title: "Travel & schedule changes", area: "backup care",
    prompt: "What happens when you travel, work late, or become unavailable?",
    advice: "Identify a trusted backup and discuss availability, costs, and the dog’s needs.",
    answers: [
      { id: "none", text: "I do not yet have a backup care option.", points: 0 },
      { id: "possible", text: "I have possibilities but need to confirm them.", points: 1 },
      { id: "confirmed", text: "I have reliable backup care and have considered the cost.", points: 2 },
    ],
  },
  {
    id: "experience", title: "Experience & support", area: "learning and support",
    prompt: "Whether you are new to dogs or experienced, how ready are you to learn and seek help?",
    advice: "Line up a vet, a trustworthy trainer, and people you can ask for practical help.",
    answers: [
      { id: "reluctant", text: "I am not ready to learn new care skills or seek outside help.", points: 0 },
      { id: "exploring", text: "I am open to learning and still finding good support.", points: 1 },
      { id: "supported", text: "I am ready to learn and know where to find support, even as a first-time owner.", points: 2 },
    ],
  },
  {
    id: "long-term", title: "Long-term commitment", area: "long-term care and life changes",
    prompt: "AKC lists a life expectancy of 10–12 years. How are you planning for care through moves, changing schedules, and later life?",
    advice: "Discuss long-term responsibilities and a backup plan for major life changes. A breed life-expectancy range is not a guarantee.",
    answers: [
      { id: "short-term", text: "I can only plan for a short period right now.", points: 0 },
      { id: "uncertain", text: "I want a long-term commitment, but important uncertainties need a plan.", points: 1 },
      { id: "long-view", text: "I am prepared for ongoing care and have considered major life changes.", points: 2 },
    ],
  },
] as const satisfies readonly QuizQuestion[];
