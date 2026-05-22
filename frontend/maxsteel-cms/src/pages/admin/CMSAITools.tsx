import { useState } from "react";
import { Bot, Sparkles, Send, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { aiAPI } from "../../api/client";
import { PageHeader, Select, Textarea, Button } from "../../components/ui/index";

interface Recommendation {
  productId: string;
  productName: string;
  matchScore: number;
  reason: string;
  suggestedQuantity: number;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export default function CMSAITools() {
  const [industry, setIndustry] = useState("Healthcare");
  const [requirements, setRequirements] = useState("");
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [recLoading, setRecLoading] = useState(false);

  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [chatLoading, setChatLoading] = useState(false);

  async function handleRecommend() {
    if (!requirements.trim()) return;
    setRecLoading(true);
    setRecommendations([]);
    try {
      const data = await aiAPI.recommend({ industry, requirements });
      setRecommendations((data.recommendations || []) as Recommendation[]);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Recommendation failed");
    }
    setRecLoading(false);
  }

  async function handleChat() {
    const message = chatInput.trim();
    if (!message) return;
    const userMsg: ChatMessage = { role: "user", content: message };
    const nextHistory = [...chatHistory, userMsg];
    setChatHistory(nextHistory);
    setChatInput("");
    setChatLoading(true);
    try {
      const data = await aiAPI.chat({ message, history: chatHistory });
      setChatHistory((h) => [...h, { role: "assistant", content: data.reply || "No response" }]);
    } catch {
      setChatHistory((h) => [...h, { role: "assistant", content: "AI service unavailable." }]);
    }
    setChatLoading(false);
  }

  return (
    <div>
      <PageHeader title="AI Tools" subtitle="Powered by Gemini 2.0 Flash" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-5">
            <Sparkles size={18} className="text-[#006875]" />
            <h2 className="font-bold uppercase tracking-widest text-sm">Product Recommender</h2>
          </div>

          <div className="space-y-4">
            <Select label="Industry" value={industry} onChange={(e) => setIndustry(e.target.value)}>
              {["Healthcare", "Institutional", "Hospitality", "Commercial", "Laboratory", "Workshop"].map((i) => (
                <option key={i}>{i}</option>
              ))}
            </Select>

            <Textarea
              label="Client Requirements"
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              rows={4}
              placeholder="Describe client needs..."
            />

            <Button onClick={handleRecommend} disabled={recLoading || !requirements.trim()}>
              {recLoading ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
              {recLoading ? "Analysing..." : "Get Recommendations"}
            </Button>
          </div>

          {recommendations.length > 0 && (
            <div className="mt-6 space-y-3">
              <p className="text-[10px] font-mono uppercase tracking-widest text-gray-400">Results</p>
              {recommendations.map((rec, i) => (
                <div key={i} className="border border-gray-200 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-bold text-sm">{rec.productName}</p>
                    <span className="text-[10px] font-mono bg-[#000101] text-[#00e3fd] px-2 py-1">
                      {rec.matchScore}% match
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 mb-2">{rec.reason}</p>
                  <p className="text-[10px] font-mono text-gray-400">
                    Suggested qty: {rec.suggestedQuantity} units
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white border border-gray-200 rounded-lg flex flex-col" style={{ minHeight: 520 }}>
          <div className="flex items-center gap-2 px-6 py-4 border-b border-gray-200">
            <Bot size={18} className="text-[#006875]" />
            <h2 className="font-bold uppercase tracking-widest text-sm">MaxBot Chat</h2>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4" style={{ maxHeight: 360 }}>
            {chatHistory.length === 0 && (
              <div className="text-center py-8">
                <Bot size={32} className="text-gray-300 mx-auto mb-3" />
                <p className="text-sm text-gray-400">
                  Ask MaxBot about products, specs, lead times, or MaxSteel.
                </p>
              </div>
            )}
            {chatHistory.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] px-4 py-2.5 text-sm leading-relaxed ${
                    msg.role === "user" ? "bg-[#000101] text-white" : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {chatLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 px-4 py-2.5 flex gap-1 items-center">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="px-6 py-4 border-t border-gray-200 flex gap-3">
            <input
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleChat()}
              placeholder="Ask about products, specs, pricing..."
              className="flex-1 border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-[#00e3fd]"
            />
            <button
              onClick={handleChat}
              disabled={chatLoading || !chatInput.trim()}
              className="bg-[#000101] text-white px-4 py-2.5 hover:bg-[#00e3fd] hover:text-black transition-all disabled:opacity-50"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
