import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles, X, Send, RotateCcw } from "lucide-react";
import { answerQuestion } from "@/lib/matchTopic";
import { suggestedQuestions } from "@/data/assistantKnowledge";
import { cn } from "@/lib/utils";
import { EDITORIAL_EASE } from "@/lib/motion";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const initialMessage: Message = {
  role: "assistant",
  content:
    "Hi! I'm Spoorthi AI. Ask me about MediMind AI (her main project), her collaborative hackathon work, her Future Interns internship, Engineering in Kannada, her tech stack, or what she's currently learning.",
};

export function AskSpoorthiAI() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [isTyping, setIsTyping] = useState(false);
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [isScrollingMobile, setIsScrollingMobile] = useState(false);
  const [hideOverContactForm, setHideOverContactForm] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  }, [messages, isTyping, shouldReduceMotion]);

  useEffect(() => {
    let scrollTimer: number | undefined;
    let rafId = 0;

    const checkOverlapAndScroll = () => {
      rafId = 0;
      const isCompactViewport = window.innerWidth < 1024;

      if (isCompactViewport) {
        const contactForm = document.querySelector("#contact form");
        if (contactForm) {
          const rect = contactForm.getBoundingClientRect();
          const vh = window.innerHeight;
          setHideOverContactForm(rect.top < vh && rect.bottom > vh - 88);
        } else {
          setHideOverContactForm(false);
        }
      } else {
        setHideOverContactForm(false);
      }
    };

    const handleScroll = () => {
      if (window.innerWidth < 1024) {
        setIsScrollingMobile(true);
        window.clearTimeout(scrollTimer);
        scrollTimer = window.setTimeout(() => {
          setIsScrollingMobile(false);
        }, 260);
      }
      if (!rafId) {
        rafId = window.requestAnimationFrame(checkOverlapAndScroll);
      }
    };

    const handleFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const isFormField = target.matches("input, textarea, select");
      const insideDrawer = drawerRef.current?.contains(target) ?? false;
      if (isFormField && !insideDrawer) {
        setIsInputFocused(true);
      }
    };

    const handleFocusOut = () => {
      window.setTimeout(() => {
        const active = document.activeElement as HTMLElement | null;
        const isFormField = active?.matches("input, textarea, select") ?? false;
        const insideDrawer =
          (active && drawerRef.current?.contains(active)) ?? false;
        setIsInputFocused(Boolean(isFormField && !insideDrawer));
      }, 40);
    };

    checkOverlapAndScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", checkOverlapAndScroll, { passive: true });
    document.addEventListener("focusin", handleFocusIn);
    document.addEventListener("focusout", handleFocusOut);

    return () => {
      window.clearTimeout(scrollTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", checkOverlapAndScroll);
      document.removeEventListener("focusin", handleFocusIn);
      document.removeEventListener("focusout", handleFocusOut);
    };
  }, []);

  const showTrigger =
    !open && !isInputFocused && !isScrollingMobile && !hideOverContactForm;

  const sendMessage = (question?: string) => {
    const text = (question ?? input).trim();
    if (!text || isTyping) return;

    const answer = answerQuestion(text);
    setMessages((previous) => [...previous, { role: "user", content: text }]);
    setInput("");
    setIsTyping(true);

    window.setTimeout(() => {
      setMessages((previous) => [
        ...previous,
        { role: "assistant", content: answer },
      ]);
      setIsTyping(false);
    }, shouldReduceMotion ? 0 : 380);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([initialMessage]);
    setInput("");
    setIsTyping(false);
  };

  return (
    <>
      <AnimatePresence>
        {showTrigger && (
          <motion.button
            type="button"
            onClick={() => setOpen(true)}
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 8 }}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.03, y: -2 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="fixed bottom-3 right-3 z-50 inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[#9D86F7]/50 bg-[#101424]/95 font-tag text-xs font-semibold text-ink shadow-[0_12px_35px_rgba(0,0,0,0.6)] backdrop-blur-md transition-colors hover:border-[#E6C68E] lg:bottom-5 lg:right-5 lg:h-auto lg:w-auto lg:gap-2 lg:px-5 lg:py-3"
            aria-label="Open Ask Spoorthi AI"
            title="Ask Spoorthi AI"
          >
            <Sparkles size={15} className="text-[#E6C68E]" />
            <span className="hidden lg:inline">Ask Spoorthi AI</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={drawerRef}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="fixed bottom-4 left-4 right-4 z-50 flex max-h-[calc(100vh-32px)] flex-col overflow-hidden rounded-2xl border border-border-strong bg-[#080A12]/95 shadow-2xl backdrop-blur-xl sm:bottom-6 sm:left-auto sm:right-6 sm:w-[375px]"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-border bg-surface px-4 py-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#9D86F7]/40 bg-[#9D86F7]/15 text-[#E6C68E]">
                  <Sparkles size={15} />
                </div>
                <div className="min-w-0">
                  <h2 className="truncate font-display text-sm font-bold text-ink">
                    Ask Spoorthi AI
                  </h2>
                  <p className="font-tag text-[11px] font-medium uppercase tracking-[0.1em] text-muted">
                    Verified Portfolio Knowledge
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={clearChat}
                  className="rounded-lg p-2 text-muted transition-colors hover:bg-surface-2 hover:text-ink"
                  aria-label="Clear chat"
                >
                  <RotateCcw size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg p-2 text-muted transition-colors hover:bg-surface-2 hover:text-ink"
                  aria-label="Close assistant"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex min-h-[220px] max-h-[min(400px,48vh)] flex-col gap-3 overflow-y-auto p-4">
              {messages.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  className={cn(
                    "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px]",
                    message.role === "user"
                      ? "ml-auto bg-[#9D86F7] font-medium text-[#080A12]"
                      : "mr-auto border border-border bg-surface text-secondary"
                  )}
                >
                  {message.content}
                </div>
              ))}

              {isTyping && (
                <div
                  className="mr-auto flex items-center gap-1 rounded-2xl border border-border bg-surface px-4 py-3"
                  aria-label="Spoorthi AI is typing"
                >
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#E6C68E]" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#9D86F7]" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted" />
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Suggested Prompts */}
            {messages.length === 1 && !isTyping && (
              <div className="flex max-h-32 shrink-0 flex-wrap gap-1.5 overflow-y-auto border-t border-border bg-surface/40 px-4 py-3">
                {suggestedQuestions.map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => sendMessage(question)}
                    className="rounded-full border border-border bg-bg px-2.5 py-1 text-[11px] text-muted transition-colors hover:border-[#9D86F7] hover:text-ink"
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="shrink-0 border-t border-border bg-surface p-3">
              <div className="flex items-center gap-2 rounded-xl border border-border bg-[#080A12] px-3 py-1.5">
                <input
                  type="text"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about projects, skills, open source..."
                  disabled={isTyping}
                  className="min-w-0 flex-1 bg-transparent text-xs text-ink outline-none placeholder:text-muted-dim disabled:opacity-50 sm:text-sm"
                  aria-label="Ask Spoorthi AI"
                />

                <button
                  type="button"
                  onClick={() => sendMessage()}
                  disabled={!input.trim() || isTyping}
                  className="shrink-0 rounded-lg bg-[#9D86F7] p-2 text-[#080A12] transition-colors hover:bg-[#B5A3FA] disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Send message"
                >
                  <Send size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
