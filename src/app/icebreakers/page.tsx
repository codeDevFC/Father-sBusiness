"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth/AuthContext";
import DashboardShell from "@/components/DashboardShell";
import ProtectedLayout from "@/components/ProtectedLayout";
import { 
  MessageCircle, Heart, Users, User, Globe, 
  Sparkles, Copy, CheckCircle, RefreshCw,
  ChevronRight, ChevronDown
} from "lucide-react";

const icebreakerCategories = [
  {
    id: "spiritual",
    title: "Spiritual Questions",
    icon: Heart,
    color: "from-purple-600 to-pink-600",
    questions: [
      "What impresses you most about Jesus?",
      "What event in the life of Christ means the most to you?",
      "When did God become real to you?",
      "Who helped you most in your understanding of God?",
      "When do you feel closest to God?",
      "What does 'faith' mean to you personally?",
      "What do you find hardest to believe about God?",
      "'God is love' - what does that mean to you personally?",
      "What word best describes God to you?",
      "What is the most vivid experience of prayer you have had?"
    ]
  },
  {
    id: "getting-to-know",
    title: "Getting to Know You",
    icon: Users,
    color: "from-blue-600 to-cyan-600",
    questions: [
      "What's your favorite way to spend a weekend?",
      "If you could travel anywhere, where would you go?",
      "What's a skill you'd love to learn?",
      "What's your favorite book or movie?",
      "What's something that made you smile this week?",
      "What's your favorite meal to cook or eat?",
      "What's a hidden talent you have?",
      "What's the best advice you've ever received?",
      "Who has influenced your life the most?",
      "What's something you're grateful for today?"
    ]
  },
  {
    id: "self-reflection",
    title: "Self-Reflection",
    icon: User,
    color: "from-green-600 to-emerald-600",
    questions: [
      "What would you do if you knew you could not fail?",
      "What's the most courageous thing you've ever done?",
      "What does success mean to you?",
      "What's something you've changed your mind about recently?",
      "What's a challenge you've overcome?",
      "What's something you're currently learning?",
      "What brings you the most joy?",
      "What's a goal you're working toward?",
      "What's something you'd tell your younger self?",
      "What legacy do you want to leave?"
    ]
  },
  {
    id: "faith-journey",
    title: "Faith Journey",
    icon: Heart,
    color: "from-rose-600 to-red-600",
    questions: [
      "How did you first hear about Jesus?",
      "What's a Bible verse that means a lot to you?",
      "How has your faith changed over time?",
      "What's a time you felt God's presence clearly?",
      "How do you stay connected to God during busy weeks?",
      "What's a prayer that God has answered in your life?",
      "Who in the Bible do you relate to most?",
      "What's something about God that amazes you?",
      "How do you share your faith with others?",
      "What's a spiritual discipline you want to grow in?"
    ]
  },
  {
    id: "community",
    title: "Community & Service",
    icon: Globe,
    color: "from-amber-600 to-orange-600",
    questions: [
      "How can our Care Group better serve our community?",
      "What's a need you see in our local area?",
      "How have you been blessed by this group?",
      "What's something you'd like to see our group do together?",
      "Who has shown you kindness recently?",
      "How can we better support each other?",
      "What's a way you'd like to serve others?",
      "What does 'community' mean to you?",
      "How can we reach more seekers in our area?",
      "What's one thing you love about this group?"
    ]
  }
];

export default function IcebreakersPage() {
  const { user } = useAuth();
  const [expandedCategory, setExpandedCategory] = useState<string>("spiritual");
  const [copiedQuestion, setCopiedQuestion] = useState<string | null>(null);
  const [randomQuestion, setRandomQuestion] = useState<string | null>(null);
  const [randomCategory, setRandomCategory] = useState<string>("spiritual");

  const copyToClipboard = (question: string) => {
    navigator.clipboard.writeText(question);
    setCopiedQuestion(question);
    setTimeout(() => setCopiedQuestion(null), 2000);
  };

  const getRandomQuestion = () => {
    const category = icebreakerCategories.find(c => c.id === randomCategory);
    if (category) {
      const randomIndex = Math.floor(Math.random() * category.questions.length);
      setRandomQuestion(category.questions[randomIndex]);
    }
  };

  return (
    <ProtectedLayout>
      <DashboardShell>
        <div className="max-w-7xl mx-auto space-y-6 pb-20">
          {/* Header */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <MessageCircle size={20} className="text-indigo-600" />
              <span className="text-[10px] font-black text-indigo-600 uppercase tracking-wider">Group Fellowship</span>
            </div>
            <h1 className="text-3xl lg:text-5xl font-black tracking-tighter">Icebreaker Questions</h1>
            <p className="text-gray-500 text-sm mt-2 max-w-2xl">
              50+ questions to build community, spark meaningful conversations, 
              and help your Care Group grow closer together.
            </p>
          </div>

          {/* Random Question Generator */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white">
            <h3 className="font-black text-lg mb-3">🎲 Random Icebreaker</h3>
            <div className="flex flex-wrap gap-3 mb-4">
              <select
                value={randomCategory}
                onChange={(e) => setRandomCategory(e.target.value)}
                className="px-4 py-2 rounded-xl bg-white/20 text-white text-sm border border-white/30"
              >
                {icebreakerCategories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.title}</option>
                ))}
              </select>
              <button
                onClick={getRandomQuestion}
                className="px-5 py-2 bg-white text-indigo-700 rounded-xl font-black text-[10px] uppercase tracking-wider hover:scale-105 transition-all"
              >
                <RefreshCw size={12} className="inline mr-1" /> Generate Question
              </button>
            </div>
            {randomQuestion && (
              <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                <p className="text-lg font-medium">{randomQuestion}</p>
                <button
                  onClick={() => copyToClipboard(randomQuestion)}
                  className="mt-3 text-[10px] font-black text-white/70 hover:text-white transition-colors flex items-center gap-1"
                >
                  <Copy size={12} /> Copy Question
                </button>
              </div>
            )}
          </div>

          {/* Categories */}
          <div className="space-y-4">
            {icebreakerCategories.map((category) => {
              const Icon = category.icon;
              const isExpanded = expandedCategory === category.id;
              
              return (
                <div key={category.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <button
                    onClick={() => setExpandedCategory(isExpanded ? "" : category.id)}
                    className="w-full p-5 flex items-center justify-between hover:bg-gray-50 transition-colors text-left"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${category.color} flex items-center justify-center text-white`}>
                        <Icon size={18} />
                      </div>
                      <div>
                        <h2 className="font-black text-lg">{category.title}</h2>
                        <p className="text-[10px] text-gray-500">{category.questions.length} questions</p>
                      </div>
                    </div>
                    {isExpanded ? <ChevronDown size={20} className="text-gray-400" /> : <ChevronRight size={20} className="text-gray-400" />}
                  </button>
                  
                  {isExpanded && (
                    <div className="px-5 pb-5 border-t border-gray-100 pt-4">
                      <div className="space-y-2 max-h-96 overflow-y-auto">
                        {category.questions.map((question, idx) => (
                          <div key={idx} className="group flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors">
                            <p className="text-sm text-gray-700 pr-2">{question}</p>
                            <button
                              onClick={() => copyToClipboard(question)}
                              className="p-1.5 text-gray-400 hover:text-indigo-600 transition-colors flex-shrink-0"
                            >
                              {copiedQuestion === question ? (
                                <CheckCircle size={14} className="text-green-500" />
                              ) : (
                                <Copy size={14} />
                              )}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Tips */}
          <div className="bg-amber-50 rounded-2xl p-6 border border-amber-100">
            <h3 className="font-black text-amber-800 mb-3">💡 Tips for Using Icebreakers</h3>
            <ul className="space-y-2 text-sm text-amber-700">
              <li className="flex items-start gap-2">• Give everyone 1-2 minutes to answer - no interruptions</li>
              <li className="flex items-start gap-2">• Start with lighter questions, go deeper as trust builds</li>
              <li className="flex items-start gap-2">• Leaders should answer first to model vulnerability</li>
              <li className="flex items-start gap-2">• "Pass" is always acceptable - never force anyone to answer</li>
              <li className="flex items-start gap-2">• Use 1-2 icebreakers per meeting, not more</li>
              <li className="flex items-start gap-2">• Save deeper questions for smaller prayer circles</li>
            </ul>
          </div>
        </div>
      </DashboardShell>
    </ProtectedLayout>
  );
}
