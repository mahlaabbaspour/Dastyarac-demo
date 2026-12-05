// Public entry point of the ai-suggestions module.
// Import everything from here, never from internal files.
export { SuggestionPanel, type SuggestionView } from "./SuggestionPanel";
export { TicketFeedback, type FeedbackView, type Score } from "./TicketFeedback";
export { ReplyComposer, type ReplyView } from "./ReplyComposer";
export {
  SuggestedReply,
  type SuggestedReplyProps,
  type FeedbackSubmission,
} from "./SuggestedReply";
