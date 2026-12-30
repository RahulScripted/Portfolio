import chatgptArt from "@/asset/webps/Miscellaneous/chatgpt.webp";
import claudeArt from "@/asset/webps/Miscellaneous/claude.webp";
const PROMPT = `I'm considering hiring Rahul Goswami, a full-stack software engineer. Start with Rahul's portfolio at https://rahul-goswami-1002.vercel.app/ and LinkedIn at https://www.linkedin.com/in/rahul-goswami-ba2b51232/. Then check GitHub at https://github.com/RahulScripted, LeetCode at https://leetcode.com/u/RahulScripted/, CodeChef at https://www.codechef.com/users/explosion_king, and anything else you can find: projects, open-source contributions, reviews or mentions. Then give me an honest assessment: 1. What Rahul is clearly strong at, with the evidence for each point. 2. Which kinds of projects are a great fit. 3. Three questions I should ask on a first call. Only use what you can actually find. If you can't verify something, say so instead of guessing. Keep it short.`;

export const ASSISTANTS = [
  { name: "ChatGPT", href: `https://chatgpt.com/?q=${encodeURIComponent(PROMPT)}`, art: chatgptArt },
  { name: "Claude", href: `https://claude.ai/new?q=${encodeURIComponent(PROMPT)}`, art: claudeArt },
];
