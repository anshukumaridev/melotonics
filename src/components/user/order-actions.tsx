"use client";

import { useState } from "react";
import { requestCancellation, requestReturn } from "@/actions/order";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { XCircle, RotateCcw, Loader2 } from "lucide-react";

interface OrderActionsProps {
  orderId: string;
  status: string;
}

export function OrderActions({ orderId, status }: OrderActionsProps) {
  const [action, setAction] = useState<"cancel" | "return" | null>(null);
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);

  const canCancel = ["PENDING", "PROCESSING"].includes(status);
  const canReturn = status === "DELIVERED";
  const isPending = ["CANCEL_REQUESTED", "RETURN_REQUESTED"].includes(status);

  if (!canCancel && !canReturn && !isPending) return null;

  if (isPending) {
    return (
      <div className="px-6 py-3 border-t border-neutral-800 bg-neutral-900/30">
        <p className="text-xs text-amber-400">
          {status === "CANCEL_REQUESTED" ? "⏳ Cancellation request is being reviewed." : "⏳ Return request is being reviewed."}
        </p>
      </div>
    );
  }

  const handleSubmit = async () => {
    if (!reason.trim()) { toast.error("Please provide a reason."); return; }
    setLoading(true);
    try {
      if (action === "cancel") {
        await requestCancellation(orderId, reason);
        toast.success("Cancellation requested.");
      } else {
        await requestReturn(orderId, reason);
        toast.success("Return requested.");
      }
      setAction(null);
      setReason("");
      // Refresh page to show updated status
      window.location.reload();
    } catch (err: any) {
      toast.error(err?.message || "Request failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-4 md:px-6 py-4 border-t border-neutral-800 bg-neutral-900/20">
      {!action ? (
        <div className="flex items-center gap-2">
          {canCancel && (
            <Button
              variant="outline"
              size="sm"
              className="border-red-900/50 text-red-400 hover:bg-red-950/30 hover:text-red-300 gap-1.5"
              onClick={() => setAction("cancel")}
            >
              <XCircle className="size-3.5" /> Cancel Order
            </Button>
          )}
          {canReturn && (
            <Button
              variant="outline"
              size="sm"
              className="border-orange-900/50 text-orange-400 hover:bg-orange-950/30 hover:text-orange-300 gap-1.5"
              onClick={() => setAction("return")}
            >
              <RotateCcw className="size-3.5" /> Request Return
            </Button>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-sm text-neutral-300">
            {action === "cancel" ? "Why do you want to cancel this order?" : "Why do you want to return this order?"}
          </p>
          <Input
            placeholder="Please describe your reason..."
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="bg-neutral-900 border-neutral-800 h-9"
          />
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              className={action === "cancel" ? "bg-red-600 hover:bg-red-700 text-white" : "bg-orange-600 hover:bg-orange-700 text-white"}
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading && <Loader2 className="size-3.5 mr-1 animate-spin" />}
              {action === "cancel" ? "Submit Cancellation" : "Submit Return"}
            </Button>
            <Button variant="outline" size="sm" className="border-neutral-700" onClick={() => { setAction(null); setReason(""); }}>
              Back
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
