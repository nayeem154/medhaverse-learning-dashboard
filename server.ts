import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

// Lazy initialize GoogleGenAI client to prevent startup failure if GEMINI_API_KEY is not defined
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== "MY_GEMINI_API_KEY") {
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware to parse JSON bodies
  app.use(express.json());

  // 1. API - Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", mode: process.env.NODE_ENV || "development" });
  });

  // 2. API - AI Study Plan Recommendation Endpoint
  app.post("/api/gemini/study-plan", async (req, res) => {
    const { studentName, subjectName, currentXp, weakTopics, streak } = req.body;

    const systemInstruction = 
      "You are the Lead Academic Advisor AI at MedhaVerse (Bangladeshi's premiere SaaS EdTech platform). " +
      "Your objective is to review a student's analytics report and provide a highly targeted, structured, " +
      "and motivating study strategy. Use realistic Bangladeshi educational terms (HSC, Board exams, MCQ, " +
      "BUET, Medical Admission, Dhaka College) and express yourself in an elegant, professional mixture " +
      "of English and occasional Bangla words (like 'Shobaike Shagoto', 'Porashona', 'Prostuti') to keep " +
      "the content premium and culturally engaging. Do not use markdown headers larger than h3.";

    const prompt = 
      `Create a customized study recommendation for student ${studentName || "Naim Bhuiyan"}.\n` +
      `Current Stats:\n` +
      `- Active Streak: ${streak || 67} Days\n` +
      `- Experience Points: ${currentXp || 14250} XP\n` +
      `- Subject of focus: ${subjectName || "Physics & Organic Chemistry"}\n\n` +
      `Current Weak Chapters identified:\n` +
      `${JSON.stringify(weakTopics || ["Newtonian Mechanics pulley friction", "Aldehydes reactions"])}\n\n` +
      `Please output an actionable, 3-step study milestone schedule that covers:\n` +
      `1. Concept revision specific to these chapters with recommended daily hours.\n` +
      `2. MCQ & Exam practice quota containing target accuracy percentages.\n` +
      `3. Recommended MedhaVerse resources (e.g., Apar Sen's mechanics videos, Grand Mock Exam rehearsals).\n` +
      `Make it feel incredibly supportive, authoritative, and direct.`;

    try {
      const client = getGeminiClient();
      if (!client) {
        // Fallback demo data if no GEMINI_API_KEY is found (keeps the app functional)
        return res.json({
          plan: 
            `### 🌟 Offline Mode Plan for ${studentName || "Naim Bhuiyan"}\n\n` +
            `*API Key is not configured. Displaying pre-compiled educational advice by MedhaVerse Board Advisors:*\n\n` +
            `**1. Concepts Revision (Daily Time: 2.5 Hours)**\n` +
            `Identify stress points in Organic Chemistry (specially *Aldol Condensation & Grignard Reagent* nucleophilic additions). "Mukhosto Kora" will not work here! Draw out electron shifting arrows repeatedly.\n\n` +
            `**2. High-Accuracy MCQ Run (Target: 90%+)**\n` +
            `Attempt 40 MCQs from MedhaVerse Practice Bank on *Newtonian Mechanics* with special focus on pulley acceleration and banking of roads. Keep track of average duration per question — aim for under 30 seconds.\n\n` +
            `**3. MedhaVerse Live Masterclass Action**\n` +
            `Join the upcoming *Apar Sen's Grand Board Masterclass* on Angular Momentum tonight and take the 20-question surprise mock test directly to test concepts under real-time exam distress. Stay consistent to protect your ${streak || 67}-day streak!`,
          isDemo: true
        });
      }

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      const planText = response.text || "Failed to generate plan. Please try again.";
      res.json({ plan: planText, isDemo: false });
    } catch (err: any) {
      console.error("Gemini API Study-Plan Error:", err);
      res.status(500).json({ error: "Gemini server-side calling failed.", message: err.message });
    }
  });

  // 3. API - General Learning Companion / Assistant Chat Bot Endpoint
  app.post("/api/gemini/chat", async (req, res) => {
    const { messages, studentInfo } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Missing messages list" });
    }

    const systemInstruction = 
      "You are 'MedhaBuddy', the premium interactive AI Coach built into MedhaVerse. " +
      "The user is reading their weekly exam analytics, MCQ drill report, and study hours heatmap. " +
      "Answer their doubts respectfully, clearly, and concisely, keeping responses very educational. " +
      "Provide exact exam prep tactics for HSC, Dhaka Board, and university admissions. Keep answers under 3-4 structural paragraphs! " +
      "Use friendly, top-tier advisor voice.";

    // Convert messages to history format if needed, or simply pass the latest chat content
    const latestMessage = messages[messages.length - 1]?.content || "Hello";
    const prompt = 
      `Student info: Name: ${studentInfo?.name || "Naim"}, Streak: ${studentInfo?.streak || 67}, ` +
      `Rank: ${studentInfo?.rank || 184}.\n` +
      `User query: "${latestMessage}"\n` +
      `Provide helpful assistance based on this context.`;

    try {
      const client = getGeminiClient();
      if (!client) {
        // Fallback response for offline sandbox environments
        let fallbackReply = `Hi ${studentInfo?.name || "Naim"}! MedhaBuddy is currently running in test sandbox mode. How can I help you excel in Physics, Chemistry or Coordinate Geometry? To excel in Organic reaction pathways, try classifying nucleophiles first. What general HSC advice or university admission strategy would you like to discuss?`;
        
        if (latestMessage.toLowerCase().includes("physics") || latestMessage.toLowerCase().includes("mechanics")) {
          fallbackReply = `Great focus on Physics! For Newtonian Mechanics coordinate calculations, remember that frictional force ($f_k = \\mu_k R$) opposes relative motion. For pulley systems, write clear equations of motion ($F_{net} = ma$) for each block separately before doing any substitution. Apar Sen's lecture notes in our E-Books tab are highly recommended!`;
        } else if (latestMessage.toLowerCase().includes("chemistry") || latestMessage.toLowerCase().includes("organic")) {
          fallbackReply = `Ah, Chemistry! Organic can seem overwhelming. Break it down: cover Aliphatic reactions first, focusing on Nucleophilic Substitution ($S_N1$ and $S_N2$). Draw reaction flow charts to connect Alkenes, Alcohols, and Aldehydes of the HSC syllabus. Try practicing 20 MCQs on aldehydes today!`;
        } else if (latestMessage.toLowerCase().includes("streak") || latestMessage.toLowerCase().includes("goal")) {
          fallbackReply = `Amazing commitment, ${studentInfo?.name || "Naim"}! Your ${studentInfo?.streak || 67}-day streak puts you in the top 2% of Chittagong & Dhaka batches. Keep it alive by attempting at least one quick MCQ practice capsule (takes 5 mins) or reading an E-Book chapter today!`;
        }

        return res.json({
          reply: fallbackReply,
          isDemo: true
        });
      }

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      res.json({ reply: response.text || "Let me think about that...", isDemo: false });
    } catch (err: any) {
      console.error("Gemini API Chat Error:", err);
      res.status(500).json({ error: "Gemini server-side calling failed.", message: err.message });
    }
  });

  // 4. Vite Dev Middleware setup / Production static hosting
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting Express on Development mode with Vite middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving compiled static assets from dist/");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  // PORT 3000 is externally bound and CANNOT be overridden
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server started successfully on http://0.0.0.0:${PORT}`);
  });
}

startServer();
