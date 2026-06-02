"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  createSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";

interface Conversation {
  id: string;
  user_a: string;
  user_b: string;
  created_at: string;
  other_name: string;
  last_message?: string;
  unread: boolean;
}

interface Message {
  id: string;
  conversation_id: string;
  sender_id: string;
  body: string;
  created_at: string;
  read_at: string | null;
  is_mine: boolean;
}

export default function MessagesPage() {
  const supabase = createSupabaseBrowserClient();
  const demoMode = !isSupabaseConfigured();
  const [userId, setUserId] = useState<string | null>(null);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [activeConv, setActiveConv] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const fetchConversations = useCallback(async () => {
    if (!supabase || !userId) return;
    const { data: userData } = await supabase.auth.getUser();
    if (!userData?.user) return;
    const uid = userData.user.id;
    setUserId(uid);

    const { data: convData } = await supabase
      .from("conversations")
      .select("*")
      .or(`user_a.eq.${uid},user_b.eq.${uid}`)
      .order("created_at", { ascending: false });

    if (!convData) return;

    const otherIds = convData.map((c: any) =>
      c.user_a === uid ? c.user_b : c.user_a
    );

    const { data: userProfiles } = await supabase
      .from("users")
      .select("id, name")
      .in("id", otherIds);

    const nameMap = new Map((userProfiles || []).map((u: any) => [u.id, u.name]));

    const enriched: Conversation[] = convData.map((c: any) => ({
      id: c.id,
      user_a: c.user_a,
      user_b: c.user_b,
      created_at: c.created_at,
      other_name: nameMap.get(c.user_a === uid ? c.user_b : c.user_a) || "Użytkownik",
      unread: false,
    }));

    setConversations(enriched);
    if (enriched.length > 0 && !activeConv) {
      setActiveConv(enriched[0].id);
    }
    setLoading(false);
  }, [supabase, userId, activeConv]);

  useEffect(() => {
    if (!supabase || demoMode) { setLoading(false); return; }
    fetchConversations();
  }, [fetchConversations, supabase, demoMode]);

  const fetchMessages = useCallback(async (convId: string) => {
    if (!supabase || !userId) return;
    const { data } = await supabase
      .from("messages")
      .select("*")
      .eq("conversation_id", convId)
      .order("created_at", { ascending: true });

    if (!data) return;
    setMessages(
      (data as any[]).map((m) => ({
        ...m,
        is_mine: m.sender_id === userId,
      }))
    );
  }, [supabase, userId]);

  useEffect(() => {
    if (activeConv) fetchMessages(activeConv);
  }, [activeConv, fetchMessages]);

  useEffect(() => {
    if (!supabase || !activeConv || !userId) return;
    const channel = supabase
      .channel(`messages:${activeConv}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `conversation_id=eq.${activeConv}`,
        },
        (payload: any) => {
          const msg = payload.new;
          setMessages((prev) => {
            if (prev.some((m) => m.id === msg.id)) return prev;
            return [
              ...prev,
              { ...msg, is_mine: msg.sender_id === userId },
            ];
          });
        }
      )
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [supabase, activeConv, userId]);

  async function sendMessage() {
    if (!supabase || !activeConv || !newMessage.trim() || sending) return;
    setSending(true);
    const { data: userData } = await supabase.auth.getUser();
    if (!userData?.user) { setSending(false); return; }

    const { error } = await supabase.from("messages").insert({
      conversation_id: activeConv,
      sender_id: userData.user.id,
      body: newMessage.trim(),
    });

    setSending(false);
    if (!error) setNewMessage("");
  }

  if (demoMode) {
    return (
      <main className="h-full overflow-y-auto p-6 lg:p-8">
        <p className="text-muted-foreground">Tryb demo: skonfiguruj Supabase, aby korzystać z czatu.</p>
      </main>
    );
  }

  if (loading) {
    return (
      <main className="flex h-full items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </main>
    );
  }

  return (
    <main className="grid h-full overflow-hidden lg:grid-cols-[360px_1fr]">
      <aside className="border-r bg-card p-5">
        <p className="text-sm text-muted-foreground">Czat prywatny</p>
        <h1 className="text-3xl font-bold">Wiadomości</h1>
        <div className="mt-5 space-y-3">
          {conversations.length > 0 ? conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setActiveConv(conv.id)}
              className={`w-full rounded-md border p-4 text-left transition-colors hover:bg-muted ${
                activeConv === conv.id ? "border-primary bg-muted" : "bg-background"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold">{conv.other_name}</p>
                {conv.unread ? <span className="h-2 w-2 rounded-full bg-primary" /> : null}
              </div>
              {conv.last_message && (
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{conv.last_message}</p>
              )}
            </button>
          )) : (
            <p className="text-sm text-muted-foreground">Brak rozmów.</p>
          )}
        </div>
      </aside>

      <section className="flex min-h-0 flex-col">
        {activeConv && conversations.find((c) => c.id === activeConv) ? (
          <>
            <header className="border-b p-5">
              <p className="text-sm text-muted-foreground">Rozmowa z</p>
              <h2 className="text-2xl font-semibold">
                {conversations.find((c) => c.id === activeConv)?.other_name}
              </h2>
            </header>
            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              {messages.length > 0 ? messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`max-w-xl rounded-lg p-4 ${
                    msg.is_mine
                      ? "ml-auto bg-primary text-primary-foreground"
                      : "border bg-card"
                  }`}
                >
                  <p>{msg.body}</p>
                </div>
              )) : (
                <p className="text-sm text-muted-foreground">Brak wiadomości. Rozpocznij rozmowę.</p>
              )}
              <div ref={messagesEndRef} />
            </div>
            <form
              className="flex gap-2 border-t p-5"
              onSubmit={(e) => { e.preventDefault(); sendMessage(); }}
            >
              <Input
                placeholder="Napisz wiadomość..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
              />
              <Button type="submit" size="icon" disabled={sending || !newMessage.trim()} aria-label="Wyślij">
                {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              </Button>
            </form>
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center">
            <p className="text-muted-foreground">Wybierz rozmowę z listy.</p>
          </div>
        )}
      </section>
    </main>
  );
}
