"use client";

import { useEffect, useState, useCallback } from "react";
import { Heart, MessageCircle, Loader2, Send, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  createSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";

interface Post {
  id: string;
  author_id: string;
  content: string;
  created_at: string;
  author_name?: string;
  likes_count?: number;
  user_liked?: boolean;
}

interface Comment {
  id: string;
  post_id: string;
  author_id: string;
  content: string;
  created_at: string;
  author_name?: string;
}

export default function CommunityPage() {
  const supabase = createSupabaseBrowserClient();
  const demoMode = !isSupabaseConfigured();
  const [posts, setPosts] = useState<Post[]>([]);
  const [comments, setComments] = useState<Record<string, Comment[]>>({});
  const [loading, setLoading] = useState(true);
  const [newPost, setNewPost] = useState("");
  const [newComments, setNewComments] = useState<Record<string, string>>({});
  const [userId, setUserId] = useState<string | null>(null);
  const [expandedPost, setExpandedPost] = useState<string | null>(null);

  const fetchPosts = useCallback(async () => {
    if (!supabase) { setLoading(false); return; }
    const { data: userData } = await supabase.auth.getUser();
    const currentUserId = userData?.user?.id || null;
    setUserId(currentUserId);

    const { data: postsData } = await supabase
      .from("posts")
      .select("*")
      .order("created_at", { ascending: false });

    if (!postsData) { setLoading(false); return; }

    const authorIds = [...new Set((postsData as any[]).map((p: any) => p.author_id))];
    const { data: usersData } = await supabase
      .from("users")
      .select("id, name")
      .in("id", authorIds);
    const nameMap = new Map((usersData || []).map((u: any) => [u.id, u.name]));

    const postIds = (postsData as any[]).map((p: any) => p.id);
    const { data: likesData } = await supabase
      .from("likes")
      .select("post_id, user_id")
      .in("post_id", postIds);

    const likesCount: Record<string, number> = {};
    const userLiked: Record<string, boolean> = {};
    (likesData || []).forEach((l: any) => {
      likesCount[l.post_id] = (likesCount[l.post_id] || 0) + 1;
      if (currentUserId && l.user_id === currentUserId) {
        userLiked[l.post_id] = true;
      }
    });

    setPosts((postsData as any[]).map((p) => ({
      ...p,
      author_name: nameMap.get(p.author_id) || "Użytkownik",
      likes_count: likesCount[p.id] || 0,
      user_liked: userLiked[p.id] || false,
    })));
    setLoading(false);
  }, [supabase]);

  useEffect(() => { fetchPosts(); }, [fetchPosts]);

  const fetchComments = useCallback(async (postId: string) => {
    if (!supabase) return;
    const { data } = await supabase
      .from("comments")
      .select("*")
      .eq("post_id", postId)
      .order("created_at", { ascending: true });

    if (!data) return;
    const authorIds = [...new Set((data as any[]).map((c: any) => c.author_id))];
    const { data: usersData } = await supabase
      .from("users")
      .select("id, name")
      .in("id", authorIds);
    const nameMap = new Map((usersData || []).map((u: any) => [u.id, u.name]));

    setComments((prev) => ({
      ...prev,
      [postId]: (data as any[]).map((c) => ({
        ...c,
        author_name: nameMap.get(c.author_id) || "Użytkownik",
      })),
    }));
  }, [supabase]);

  useEffect(() => {
    if (expandedPost) fetchComments(expandedPost);
  }, [expandedPost, fetchComments]);

  async function addPost() {
    if (!supabase || !newPost.trim()) return;
    const { data: userData } = await supabase.auth.getUser();
    if (!userData?.user) return;

    await supabase.from("posts").insert({
      author_id: userData.user.id,
      content: newPost.trim(),
    });
    setNewPost("");
    fetchPosts();
  }

  async function deletePost(postId: string, authorId: string) {
    if (!supabase) return;
    if (authorId !== userId) return;
    if (!confirm("Usunąć ten post?")) return;
    await supabase.from("posts").delete().eq("id", postId);
    fetchPosts();
    if (expandedPost === postId) setExpandedPost(null);
  }

  async function addComment(postId: string) {
    if (!supabase || !newComments[postId]?.trim()) return;
    const { data: userData } = await supabase.auth.getUser();
    if (!userData?.user) return;

    await supabase.from("comments").insert({
      post_id: postId,
      author_id: userData.user.id,
      content: newComments[postId].trim(),
    });
    setNewComments((prev) => ({ ...prev, [postId]: "" }));
    fetchComments(postId);
  }

  async function toggleLike(postId: string, currentlyLiked: boolean) {
    if (!supabase || !userId) return;
    if (currentlyLiked) {
      await supabase.from("likes").delete().eq("user_id", userId).eq("post_id", postId);
    } else {
      await supabase.from("likes").insert({ user_id: userId, post_id: postId });
    }
    fetchPosts();
  }

  if (demoMode) {
    return (
      <main className="h-full overflow-y-auto p-6 lg:p-8">
        <p className="text-muted-foreground">Tryb demo: skonfiguruj Supabase, aby korzystać ze społeczności.</p>
      </main>
    );
  }

  return (
    <main className="h-full overflow-y-auto p-6 lg:p-8">
      <div>
        <p className="text-sm text-muted-foreground">Społeczność</p>
        <h1 className="text-3xl font-bold">Tablica społeczności</h1>
      </div>

      <div className="mt-6 rounded-lg border bg-card p-5">
        <Textarea
          placeholder="Co słychać w Twojej hodowli?"
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
          rows={3}
        />
        <div className="mt-3 flex justify-end">
          <Button onClick={addPost} disabled={!newPost.trim()}>
            <Send className="h-4 w-4" /> Opublikuj
          </Button>
        </div>
      </div>

      {loading ? (
        <div className="mt-6 flex justify-center"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
      ) : posts.length === 0 ? (
        <p className="mt-6 text-sm text-muted-foreground">Brak postów. Bądź pierwszy!</p>
      ) : (
        <div className="mt-6 space-y-4">
          {posts.map((post) => (
            <div key={post.id} className="rounded-lg border bg-card p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold">{post.author_name}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(post.created_at).toLocaleDateString("pl-PL")}
                  </p>
                </div>
                {post.author_id === userId ? (
                  <button onClick={() => deletePost(post.id, post.author_id)} className="text-muted-foreground hover:text-destructive transition-colors">
                    <Trash2 className="h-4 w-4" />
                  </button>
                ) : null}
              </div>
              <p className="mt-3 whitespace-pre-wrap">{post.content}</p>
              <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
                <button onClick={() => toggleLike(post.id, post.user_liked || false)} className={`flex items-center gap-1 transition-colors ${post.user_liked ? "text-red-500" : "hover:text-foreground"}`}>
                  <Heart className={`h-4 w-4 ${post.user_liked ? "fill-current" : ""}`} />
                  {post.likes_count || 0}
                </button>
                <button onClick={() => setExpandedPost(expandedPost === post.id ? null : post.id)} className="flex items-center gap-1 hover:text-foreground transition-colors">
                  <MessageCircle className="h-4 w-4" />
                  {comments[post.id]?.length || 0}
                </button>
              </div>

              {expandedPost === post.id && (
                <div className="mt-4 space-y-3 border-t pt-4">
                  {comments[post.id]?.map((comment) => (
                    <div key={comment.id} className="rounded-md bg-secondary p-3">
                      <p className="text-xs font-medium">{comment.author_name}</p>
                      <p className="mt-1 text-sm">{comment.content}</p>
                    </div>
                  ))}
                  <div className="flex gap-2">
                    <Textarea
                      placeholder="Napisz komentarz..."
                      value={newComments[post.id] || ""}
                      onChange={(e) => setNewComments((prev) => ({ ...prev, [post.id]: e.target.value }))}
                      rows={2}
                    />
                    <Button size="sm" onClick={() => addComment(post.id)} disabled={!newComments[post.id]?.trim()}>
                      <MessageCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
