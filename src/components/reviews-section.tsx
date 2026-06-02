"use client";

import { useEffect, useState } from "react";
import { Star, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

type Review = {
  id: string;
  reviewer_id: string;
  target_id: string;
  target_type: string;
  rating: number;
  comment: string | null;
  created_at: string;
  reviewer_name: string;
  reviewer_avatar: string | null;
};

export function ReviewsSection({
  targetId,
  targetType = "kennel",
}: {
  targetId: string;
  targetType?: string;
}) {
  const supabase = createSupabaseBrowserClient();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [average, setAverage] = useState(0);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [hoverRating, setHoverRating] = useState(0);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!supabase) { setLoading(false); return; }
    supabase.auth.getUser().then(({ data }) => setUserId(data.user?.id || null));

    fetch(`/api/reviews?target_id=${targetId}&target_type=${targetType}`)
      .then((res) => res.json())
      .then((data) => {
        setReviews(data.reviews || []);
        setAverage(data.average || 0);
        setCount(data.count || 0);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [targetId, targetType, supabase]);

  async function submitReview() {
    if (!supabase || !userId || rating < 1) return;
    setSending(true);
    setError(null);

    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ target_id: targetId, target_type: targetType, rating, comment: comment.trim() || null }),
    });

    const data = await res.json();
    setSending(false);

    if (!res.ok) {
      setError(data.error);
      return;
    }

    setReviews((prev) => [data.review, ...prev]);
    setCount((prev) => prev + 1);
    setAverage((prev) => (prev * count + rating) / (count + 1));
    setRating(0);
    setComment("");
  }

  const userReview = reviews.find((r) => r.reviewer_id === userId);

  return (
    <div className="rounded-lg border bg-card p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Opinie</h2>
        {count > 0 ? (
          <div className="flex items-center gap-2">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-5 w-5 ${star <= average ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`}
                />
              ))}
            </div>
            <span className="text-sm font-medium">{average.toFixed(1)}</span>
            <span className="text-sm text-muted-foreground">({count})</span>
          </div>
        ) : null}
      </div>

      {loading ? (
        <div className="mt-6 flex justify-center">
          <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {reviews.length === 0 ? (
            <p className="text-sm text-muted-foreground">Brak opinii. Bądź pierwszy!</p>
          ) : (
            reviews.map((review) => (
              <div key={review.id} className="rounded-lg border bg-secondary/30 p-4">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-sm">{review.reviewer_name}</p>
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-4 w-4 ${star <= review.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`}
                      />
                    ))}
                  </div>
                </div>
                {review.comment ? (
                  <p className="mt-2 text-sm text-muted-foreground">{review.comment}</p>
                ) : null}
                <p className="mt-1 text-xs text-muted-foreground">
                  {new Date(review.created_at).toLocaleDateString("pl-PL")}
                </p>
              </div>
            ))
          )}

          {userId && !userReview ? (
            <div className="mt-6 rounded-lg border p-4">
              <h3 className="font-medium">Dodaj opinię</h3>
              <div className="mt-3 flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setRating(star)}
                  >
                    <Star
                      className={`h-6 w-6 cursor-pointer transition-colors ${
                        star <= (hoverRating || rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-muted-foreground"
                      }`}
                    />
                  </button>
                ))}
              </div>
              <Textarea
                className="mt-3"
                placeholder="Komentarz (opcjonalny)..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={2}
              />
              {error ? <p className="mt-2 text-sm text-destructive">{error}</p> : null}
              <Button
                className="mt-3"
                size="sm"
                onClick={submitReview}
                disabled={rating < 1 || sending}
              >
                {sending ? "Wysyłanie..." : "Dodaj opinię"}
              </Button>
            </div>
          ) : null}

          {!userId ? (
            <p className="mt-4 text-sm text-muted-foreground">
              Zaloguj się, aby dodać opinię.
            </p>
          ) : null}
        </div>
      )}
    </div>
  );
}
