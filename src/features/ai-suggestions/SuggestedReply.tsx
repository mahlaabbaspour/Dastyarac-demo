import { useState } from "react";
import { ReplyComposer, type ReplyView } from "./ReplyComposer";
import { SuggestionPanel, type SuggestionView } from "./SuggestionPanel";
import type { FeedbackView, Score } from "./TicketFeedback";

export type FeedbackSubmission = {
  score: Score;
  reason?: string;
  comment?: string;
};

export type SuggestedReplyProps = {
  suggestion?: SuggestionView;
  reply?: ReplyView;
  onOpenNotes?: () => void;
  onSendReply?: (text: string) => void;
  onFeedbackSubmit?: (feedback: FeedbackSubmission) => void;
};

// Workflow container: owns the suggestion/reply/feedback state and wires
// accept/edit into the reply composer. The host app only receives callbacks.
export function SuggestedReply({
  suggestion,
  reply,
  onOpenNotes,
  onSendReply,
  onFeedbackSubmit,
}: SuggestedReplyProps) {
  const [stage, setStage] = useState<NonNullable<SuggestionView["stage"]>>(
    suggestion?.stage ?? "draft",
  );
  const [replyText, setReplyText] = useState(reply?.text ?? "");
  const [sent, setSent] = useState(false);
  const [score, setScore] = useState<Score | undefined>(
    suggestion?.feedback?.score,
  );
  const [reason, setReason] = useState(suggestion?.feedback?.reason ?? "");
  const [comment, setComment] = useState(suggestion?.feedback?.comment ?? "");
  const [reasonError, setReasonError] = useState(false);
  const [feedbackSummary, setFeedbackSummary] = useState(
    suggestion?.feedback?.summary,
  );

  if (!suggestion) {
    return <ReplyComposer {...reply} onOpenNotes={onOpenNotes} />;
  }

  const showDetails = score != null && score <= 3

  const recordFeedback = () => {
    if (score == null || feedbackSummary != null) return;
    if (showDetails && !reason) {
      setReasonError(true);
      return;
    }
    setFeedbackSummary("بازخورد شما ثبت شد.");
    setStage("reviewed");
    onFeedbackSubmit?.({
      score,
      reason: reason || undefined,
      comment: comment || undefined,
    });
  };

  const handleAccept = () => {
    setStage("accepted");
    handleSend(suggestion.text);
  };

  const handleEdit = () => {
    setReplyText(suggestion.text);
    setStage("editing");
    setScore((current) => current ?? 3);
  };

  const handleSend = (textToSend?: string) => {
    const sendingText = textToSend ?? replyText;
    if (!sendingText.trim()) return;
    setSent(true);
    onSendReply?.(sendingText);
    // A given rating is recorded together with the reply, as the form promises.
    recordFeedback();
  };

  const feedback: FeedbackView = {
    reason,
    comment,
    reasonError,
    showDetails,
    summary: feedbackSummary,
    saveDisabled: score == null || feedbackSummary != null,
    onScoreChange: setScore,
    onReasonChange: (value) => {
      setReason(value);
      if (value) setReasonError(false);
    },
    onCommentChange: setComment,
    onSaveFeedback: recordFeedback,
  };
  if (score != null) feedback.score = score;

  return (
    <ReplyComposer
      {...reply}
      text={replyText}
      sent={reply?.sent || sent}
      sendDisabled={reply?.sendDisabled ?? replyText.trim() === ""}
      onTextChange={setReplyText}
      onSend={() => handleSend()}
      onOpenNotes={onOpenNotes}
    >
      <SuggestionPanel
        text={suggestion.text}
        stage={stage}
        feedback={feedback}
        onAccept={handleAccept}
        onEdit={handleEdit}
      />
    </ReplyComposer>
  );
}
