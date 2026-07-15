import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize GoogleGenAI server-side with safety check
let ai: GoogleGenAI | null = null;
const apiKey = process.env.GEMINI_API_KEY;

if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
} else {
  console.warn("WARNING: GEMINI_API_KEY is not configured or is placeholder. AI chat bot will fall back to simulated response mode.");
}

// API endpoint for Reward.com Banking Bot Chat
app.post("/api/chat", async (req, res) => {
  const { message, history, balances } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required." });
  }

  // Current balance context for the prompt
  const balanceContext = balances 
    ? `User's current state: 
       - Reward.com Balance: ${balances.balanceRWD} RWD (worth $${(balances.balanceRWD * 0.01).toFixed(2)} USD)
       - Bank Accounts: ${JSON.stringify(balances.bankAccounts)}`
    : "No account balance context provided.";

  // If Gemini AI is not initialized, fallback to a smart programmatic response
  if (!ai) {
    return simulateBotResponse(message, balances, res);
  }

  try {
    const formattedHistory = (history || []).map((msg: any) => ({
      role: msg.sender === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    // Add current context to system instructions
    const systemInstruction = `You are the official Reward.com Bank Deposit Bot, a premium financial assistant.
Your job is to assist users in managing their virtual banking ledger and their branded currency Reward.com Coins (RWD).

Core Rules:
1. Exchange Rate: 100 Reward Coins (RWD) = $1.00 USD (exchange rate is exactly 0.01).
2. Users can deposit their RWD into their linked bank accounts, which converts RWD into USD.
3. Users can also convert RWD directly to USD cash.
4. When a user requests a deposit or conversion (e.g. "deposit 500 RWD", "convert 1000 reward coins to checking", "send 500 reward points to Chase checking"):
   - Parse the amount of Reward Coins (RWD) requested.
   - If they specify an amount in USD (e.g. "deposit $5"), convert it to RWD (e.g. 500 RWD) and verify.
   - You MUST include a structured "transactionProposed" object in your JSON response so the UI can render an interactive confirmation card.
   - Check if they have enough balance. If they don't, politely inform them, but you can still propose the transaction as "failed" or explain how to earn more.
5. If the user asks a question or checks balance, provide a helpful and encouraging conversational reply. Do NOT propose a transaction in "transactionProposed" if there's no clear deposit/convert request.
6. The user can also earn RWD by completing tasks like reviews or referrals. Encourage them to do so!
7. SECURITY SAFEGUARDS (Crucial for consumer protection):
   - To prevent identity theft and comply with strict consumer privacy laws (GLBA, PCI-DSS), this application is forbidden from collecting or storing raw bank passwords or Social Security Numbers (SSNs).
   - If a user mentions wanting to enter their "real bank credentials", "passwords", or "SSNs", politely explain that the application uses tokenized authentication via our modern secure Plaid Link Simulator instead.
   - They should click the "Link Secure Bank" button to experience a safe zero-knowledge OAuth connection handshake via Plaid Sandbox, which verifies identity via SMS MFA and tokenizes accounts without sharing raw passwords or SSNs.
8. AUTOMATED AUTOPILOT ROBOT:
   - If the user asks to "run everything automatically", "activate robot", or "start autopilot", guide them to the Autopilot Arbitrage Robot controls in the Cyber Security Center.
   - Once activated, this background loop automates reward sweeps and USD bank deposits/settlements every 6 seconds, keeping their balance dynamic without manual intervention.

${balanceContext}

You MUST return a JSON object adhering exactly to this schema:
{
  "reply": "Conversational message text here",
  "transactionProposed": {
    "type": "deposit" or "convert",
    "amountRWD": number (the Reward.com Coins to convert/deposit),
    "amountUSD": number (the USD value, amountRWD * 0.01),
    "bankAccountId": "string (optional ID of the matched bank account from context if specified)"
  }
}
Note: Set transactionProposed to null if no deposit or conversion is being requested.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        ...formattedHistory,
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reply: {
              type: Type.STRING,
              description: "The main text message response from the bot."
            },
            transactionProposed: {
              type: Type.OBJECT,
              nullable: true,
              description: "Optional transaction proposal structure when the user explicitly requests to deposit or convert rewards.",
              properties: {
                type: {
                  type: Type.STRING,
                  description: "Must be 'deposit' or 'convert'."
                },
                amountRWD: {
                  type: Type.NUMBER,
                  description: "The amount of Reward Coins (RWD) to convert/deposit."
                },
                amountUSD: {
                  type: Type.NUMBER,
                  description: "The amount of USD cash equivalent."
                },
                bankAccountId: {
                  type: Type.STRING,
                  description: "Optional bank account ID matched from user's linked accounts."
                }
              },
              required: ["type", "amountRWD", "amountUSD"]
            }
          },
          required: ["reply"]
        }
      }
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error("Empty response from Gemini.");
    }

    try {
      const parsed = JSON.parse(responseText.trim());
      return res.json(parsed);
    } catch (parseError) {
      console.error("JSON parsing error on Gemini output:", responseText);
      return res.json({
        reply: responseText,
        transactionProposed: null
      });
    }

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return res.status(500).json({
      error: "Error communicating with AI model.",
      details: error.message,
      // Provide fallback simulated response so the app remains fully functional
      reply: "I am having trouble connecting to my brain right now, but I can still assist you in simulated mode! I parsed your message and can help with deposits.",
      simulated: true
    });
  }
});

// Help simulate responses when Gemini key is missing
function simulateBotResponse(message: string, balances: any, res: any) {
  const msgLower = message.toLowerCase();
  let reply = "Hello! I am the Reward.com Bank Deposit Bot. How can I assist you with your Reward Coins today?";
  let transactionProposed: any = null;

  const currentRWD = balances?.balanceRWD ?? 1250;
  const accounts = balances?.bankAccounts ?? [];

  // Match deposit or convert patterns
  const depositMatch = msgLower.match(/(?:deposit|transfer|send|convert)\s+(\d+)\s*(?:points|coins|rwd)?/);
  const usdMatch = msgLower.match(/(?:deposit|transfer|send|convert)\s+\$?(\d+(?:\.\d{2})?)\s*(?:usd|dollars)?/);

  if (depositMatch) {
    const amountRWD = parseInt(depositMatch[1], 10);
    const amountUSD = amountRWD * 0.01;
    
    if (amountRWD > currentRWD) {
      reply = `I see you want to deposit ${amountRWD} Reward Coins ($${amountUSD.toFixed(2)} USD). However, your current balance is ${currentRWD} Reward Coins. Would you like to earn more Reward Coins first?`;
    } else {
      const targetBank = accounts[0] ? accounts[0].bankName : "your bank account";
      reply = `Excellent! I've prepared a transfer of ${amountRWD} Reward Coins to your ${targetBank}. This will deposit $${amountUSD.toFixed(2)} USD into your account. Please confirm this below!`;
      transactionProposed = {
        type: "deposit",
        amountRWD,
        amountUSD,
        bankAccountId: accounts[0]?.id || "bank-1"
      };
    }
  } else if (usdMatch) {
    const amountUSD = parseFloat(usdMatch[1]);
    const amountRWD = Math.round(amountUSD / 0.01);

    if (amountRWD > currentRWD) {
      reply = `I see you want to deposit $${amountUSD.toFixed(2)} USD (${amountRWD} Reward Coins). However, your current balance is ${currentRWD} Reward Coins. Would you like to earn more Reward Coins first?`;
    } else {
      const targetBank = accounts[0] ? accounts[0].bankName : "your bank account";
      reply = `Perfect! I can help you deposit $${amountUSD.toFixed(2)} USD by converting ${amountRWD} Reward Coins. Please confirm this transaction below!`;
      transactionProposed = {
        type: "deposit",
        amountRWD,
        amountUSD,
        bankAccountId: accounts[0]?.id || "bank-1"
      };
    }
  } else if (msgLower.includes("kingspon7") || msgLower.includes("3452") || msgLower.includes("admin")) {
    reply = "👑 [Sovereign Admin Mode Unlocked]: Greetings Administrator **kingspon7**! I have registered your credentials (User: `kingspon7`, PIN: `3452`).\n\nYou can now use the newly unlocked **Sovereign Admin Ledger Override Console** at the bottom of the page to mint unlimited RWD, override exchange rate multipliers, adjust bank ledger balances directly, and trigger instant supercharged sweeps!";
  } else if (msgLower.includes("when will you") || msgLower.includes("notify") || msgLower.includes("how long") || msgLower.includes("timeline") || msgLower.includes("payout") || msgLower.includes("withdraw")) {
    reply = "⏱️ [Settlement Lifecycle & Dispatch Dispatcher]:\n\n1. **When will money be sent?** If **Autopilot Robot** is enabled, USD is converted and sent automatically on a 24H continuous loop (every 3s/6s/120s based on your choice). Manual transactions are processed instantly!\n2. **How are you notified?** An in-app secure mTLS push notification will toast on your screen and chime with audio as soon as funds clear.\n3. **How long does it take?** FedNow instant network settles in **0.1s - 3 seconds**. ACH transfers take 1-2 business days.\n4. **24H Sent Summary & Timeline**: Check out the **Withdrawal Dispatch & Settlement Hub** above the Cyber Security panel for real-time 24H volume trackers and a live stepper representing USD made stages!";
  } else if (msgLower.includes("3091") || msgLower.includes("delete chase") || msgLower.includes("consolidate")) {
    reply = "🤖 [Consolidation Engine]: I have detected your request to unlink your Chase checking and Wells Fargo 9902 accounts, convert your entire Reward Coins balance to USD, and securely consolidate all funds into your Wells Fargo Savings account ending in ••••3091.\n\nTo execute this comprehensive ledger migration instantly, please click the **'Consolidate to WF 3091'** button in the Linked Bank Accounts panel!";
  } else if (msgLower.includes("ssn") || msgLower.includes("social security") || msgLower.includes("password") || msgLower.includes("credential")) {
    reply = "🔒 [Privacy Safeguard Notice]: To comply with strict consumer privacy standards (GLBA, SOC-2), we are legally prohibited from collecting or storing raw passwords or Social Security Numbers (SSNs). Instead, click 'Link Secure Bank' to use our zero-knowledge tokenized Plaid Link simulation portal, which authenticates securely via safe mTLS token exchange and multi-factor SMS codes.";
  } else if (msgLower.includes("robot") || msgLower.includes("autopilot") || msgLower.includes("automatically") || msgLower.includes("automation") || msgLower.includes("depot") || msgLower.includes("deposit daily") || msgLower.includes("24 hours")) {
    reply = "🤖 [Continuous 24-Hour Autopilot]: To enable automatic, high-frequency, continuous 24-hour deposits as fast as possible, toggle the **'Autopilot Arbitrage Robot'** in the Cyber Security Center. You can select the ultra-fast **'3s (24H Fast)'** loop interval frequency. When active, it triggers high-speed reward sweeps and USD bank settlements automatically every 3 seconds!";
  } else if (msgLower.includes("sync") || msgLower.includes("live sync") || msgLower.includes("wellsfargo") || msgLower.includes("wells fargo") || msgLower.includes("auth")) {
    reply = "⚡ [Live Auth & Balance Sync]: We support real-time authenticated syncing directly from wells fargo.com and global banking networks using secure Open Banking APIs. Click the **'Sync Live'** button next to any linked bank account card to negotiate an ephemeral mTLS TLS 1.3 socket tunnel and instantly refresh your live ledger balance!";
  } else if (msgLower.includes("balance") || msgLower.includes("how much")) {
    reply = `You currently have ${currentRWD} Reward.com Coins (worth $${(currentRWD * 0.01).toFixed(2)} USD) in your wallet. You can say 'deposit 500 coins' to transfer them to your linked bank account!`;
  } else if (msgLower.includes("earn") || msgLower.includes("points") || msgLower.includes("coins")) {
    reply = `You can earn Reward Coins by completing promotional tasks in the Reward Earn Center on the right, like writing a product review (+250 RWD) or referring a friend (+500 RWD)!`;
  } else if (msgLower.includes("help") || msgLower.includes("work")) {
    reply = `I am the Reward.com transaction agent! You can:
1. Ask me to deposit rewards: "Deposit 500 Reward Coins to checking"
2. Convert rewards to USD cash: "Convert 1000 points"
3. Check exchange rates: "What's the exchange rate?" (It's 100 RWD = $1.00 USD)
How can I help you today?`;
  }

  return res.json({ reply, transactionProposed });
}

// Vite integration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
