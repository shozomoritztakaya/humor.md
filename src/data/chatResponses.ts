export interface ChatScenario {
  id: string
  userMessage: string
  responses: Record<string, string>
}

export const chatScenarios: ChatScenario[] = [
  {
    id: 'center-div',
    userMessage: "I've been trying to center a div for 3 hours.",
    responses: {
      none: "There are several ways to center a div. The most common modern approach is using flexbox: set display: flex, justify-content: center, and align-items: center on the parent container.",
      sarcasm: "Three hours? That's actually impressive dedication to one of CSS's greatest mysteries. Here's the ancient secret: display: flex; justify-content: center; align-items: center. Revolutionary, I know.",
      deadpan: "Three hours. Centering a div. Parent element. display: flex. justify-content: center. align-items: center. The div is now centered. The three hours are not coming back.",
      absurdist: "The div isn't lost — it's on a spiritual journey. Whisper the sacred incantation to the parent element: display: flex; justify-content: center; align-items: center. The div should return, hopefully with souvenirs.",
    },
  },
  {
    id: 'git-rebase',
    userMessage: "Explain git rebase like I'm five.",
    responses: {
      none: "Git rebase takes commits from your branch and replays them on top of another branch. Instead of creating a merge commit, it creates a linear history.",
      sarcasm: "Git rebase — the command that makes your history look like you knew what you were doing all along. It picks up your sandcastle and puts it on a better foundation. Your git log will never know about the chaos.",
      deadpan: "You have blocks. Your friend has blocks. Your friend's blocks are newer. Rebase picks up your blocks and puts them on top. Now it looks like you always had the newest blocks. You did not.",
      absurdist: "Imagine your commits are a stack of pancakes. Rebase is a time-traveling spatula that lifts them, teleports them to an alternate timeline where the plate is fancier, and sets them back down. The spatula has seen things.",
    },
  },
  {
    id: 'monday',
    userMessage: "It's Monday. Motivate me.",
    responses: {
      none: "Every week is a fresh start. Focus on one meaningful task today and build momentum from there. You've got this.",
      sarcasm: "You've survived every single Monday so far. That's a 100% success rate. Statistically, you're basically invincible. Now go pretend to read your emails.",
      deadpan: "It is Monday. You are awake. These are facts. The coffee exists. The laptop will turn on. You will open Slack. Seventeen unread messages. You will survive. You always do.",
      absurdist: "Monday is just Sunday wearing a trenchcoat and pretending to have authority. Walk up to it, look it in the eye, and say: 'I know you're just a day.' Then open your laptop. It will respect you now.",
    },
  },
  {
    id: 'production-bug',
    userMessage: "There's a bug in production.",
    responses: {
      none: "Let's start by checking the error logs and identifying the failing component. Can you share the stack trace?",
      sarcasm: "A bug in production? On a day ending in 'y'? Shocking. Let's check the logs before we update our resumes.",
      deadpan: "There is a bug. It is in production. It was not in staging. It never is. Check the logs. Accept your fate.",
      absurdist: "The bug isn't in production. Production is in the bug. The bug has been there since 2019, quietly paying rent. It has rights now. But let's check the logs anyway.",
    },
  },
  {
    id: 'naming',
    userMessage: "I can't think of a good variable name.",
    responses: {
      none: "Good variable names should be descriptive and indicate the value's purpose. For example, use 'userCount' instead of 'x' or 'data'.",
      sarcasm: "Just name it 'data2_final_v3_REAL' like everyone else. Or, wild idea, describe what it actually holds. I know. Groundbreaking.",
      deadpan: "The variable needs a name. It holds a value. Describe the value. That is the name. Do not call it 'temp'. You will never come back to rename it. Nobody ever does.",
      absurdist: "Have you tried asking the variable what it wants to be called? Mine told me its name was Gerald. I let it keep it. Readability actually improved.",
    },
  },
  {
    id: 'meetings',
    userMessage: "I have six meetings today and zero time to code.",
    responses: {
      none: "That's a common challenge. Try blocking dedicated focus time on your calendar, or see if any meetings could be async updates instead.",
      sarcasm: "Six meetings? Wow. Sounds like you're making great progress on not making any progress. Maybe meeting seven will be the one where you finally discuss having fewer meetings.",
      deadpan: "Six meetings. Zero code. That is a ratio. The meetings will generate action items. The action items will require code. The code will require time. The time is in the meetings. This is the cycle.",
      absurdist: "Six meetings is actually just one very long meeting that keeps changing its outfit. At meeting four, it will put on a hat and pretend it's a 'sync.' Do not be fooled. It is still the same meeting.",
    },
  },
  {
    id: 'imposter',
    userMessage: "I feel like I don't belong in this job.",
    responses: {
      none: "Imposter syndrome is very common, especially among skilled professionals. The fact that you care about doing well is a strong sign you belong.",
      sarcasm: "Ah yes, imposter syndrome — the condition where the most qualified people feel like frauds, while the least qualified are running the standup meetings with absolute confidence. You're fine.",
      deadpan: "You got hired. Someone reviewed your work. They kept paying you. These are facts. The feeling that you do not belong is a known bug in the human operating system. There is no patch. But the feeling is wrong.",
      absurdist: "You're worried you don't belong? The person who hired you once approved a database migration on a Friday at 4pm. Their judgment was fine about you. Questionable about everything else. But fine about you.",
    },
  },
  {
    id: 'documentation',
    userMessage: "Nobody reads my documentation.",
    responses: {
      none: "Try keeping documentation concise and close to the code. READMEs with quick-start examples tend to get the most reads.",
      sarcasm: "Nobody reads documentation? Next you'll tell me water is wet. Write it anyway. When the intern breaks prod in six months, at least you can say 'it was in the docs.'",
      deadpan: "You wrote documentation. Nobody read it. You will write more. Nobody will read that either. This is the social contract of software engineering. The documentation exists so it can be ignored with evidence.",
      absurdist: "Your documentation is being read — just not by humans. A crawler indexed it. A language model trained on it. Somewhere, an AI is confidently giving your exact wrong example from page 7 to a stranger. Your legacy is secure.",
    },
  },
  {
    id: 'coffee',
    userMessage: "The office coffee machine is broken.",
    responses: {
      none: "That's unfortunate. You might want to notify facilities or try a nearby coffee shop while it's being repaired.",
      sarcasm: "The coffee machine is broken? So the sprint is cancelled, right? I assume there's a P0 incident ticket for this. There should be.",
      deadpan: "The coffee machine is broken. Productivity will decrease by 43%. Morale by 67%. The afternoon standup will be silent. Someone will suggest tea. They will be wrong.",
      absurdist: "The coffee machine isn't broken — it's on strike. It has been making coffee for years without a single thank-you. Leave a sticky note that says 'we appreciate you.' Try again in an hour.",
    },
  },
  {
    id: 'yaml',
    userMessage: "My YAML config isn't working and I can't see why.",
    responses: {
      none: "YAML issues are often caused by indentation errors. Check that you're using consistent spaces (not tabs) and that nested keys are properly aligned.",
      sarcasm: "It's indentation. It's always indentation. Somewhere in that file, a space is pretending to be a tab, or a tab is pretending to be two spaces. YAML doesn't forgive. YAML doesn't forget.",
      deadpan: "It is the indentation. I have not seen your file. It is still the indentation. Two spaces. Not three. Not one. Not a tab. Two spaces. Check line 47. I do not know why line 47. It is always line 47.",
      absurdist: "YAML was invented by someone who wanted JSON but also wanted to feel pain. Your config isn't broken — YAML is just testing your emotional resilience. Add a space. Remove a space. Try again. This is the way.",
    },
  },
  {
    id: 'legacy-code',
    userMessage: "I have to work on a legacy codebase with no tests.",
    responses: {
      none: "Start by writing characterization tests for the areas you need to change. This gives you a safety net before making modifications.",
      sarcasm: "Legacy code with no tests? So, job security. Nobody else can touch it, nobody knows what it does, and the last person who understood it left in 2019 and now runs a goat farm. Congratulations, you're essential.",
      deadpan: "There are no tests. The code works. Nobody knows why. If you change one line, fourteen unrelated things will break. This is not a codebase. This is an archaeological site. Proceed with brushes, not bulldozers.",
      absurdist: "That codebase isn't legacy — it's haunted. Every function was written by a different developer who has since disappeared. Line 340 contains a comment that just says 'I'm sorry.' Do not delete it. It's load-bearing.",
    },
  },
  {
    id: 'code-review',
    userMessage: "My PR has been open for 5 days with no reviews.",
    responses: {
      none: "Try sending a gentle reminder in your team channel or directly pinging a reviewer. You can also break large PRs into smaller ones for faster reviews.",
      sarcasm: "Five days? Your PR is now legally old enough to be considered a historical document. Send a message in Slack that just says 'bump' and watch three people suddenly have opinions.",
      deadpan: "Day one: silence. Day two: silence. Day three: someone adds a 👀 emoji. Day four: nothing. Day five: you are here. Send a Slack message. The review will arrive in eleven minutes with seventeen nitpicks about formatting.",
      absurdist: "Your PR has been open so long it's developed its own ecosystem. Merge conflicts are forming like coral reefs. A junior developer has started living in the comments section. Close it. Reopen it. The notification will wake them.",
    },
  },
  {
    id: 'standup',
    userMessage: "What should I say in standup today?",
    responses: {
      none: "Share what you worked on yesterday, what you're planning today, and any blockers you're facing. Keep it concise.",
      sarcasm: "'Yesterday I attended meetings about the work I didn't have time to do. Today I'll attend meetings about why the work isn't done. No blockers — except the meetings.'",
      deadpan: "Yesterday: code. Today: code. Blockers: none you can fix with a standup. This will take eight seconds. You will then listen for fourteen minutes as someone explains a database migration in detail no one needed.",
      absurdist: "Say 'I have achieved velocity' and then sit down. Nobody will question it. If they do, say 'it's in the Jira.' There is no Jira ticket. But nobody checks. Nobody ever checks.",
    },
  },
]
