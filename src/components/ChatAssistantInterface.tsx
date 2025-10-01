
import { NutritionChatInterface } from "./NutritionChatInterface";

interface ChatAssistantInterfaceProps {
  initialPrompt?: string;
  onPromptUsed?: () => void;
}

export function ChatAssistantInterface({ initialPrompt, onPromptUsed }: ChatAssistantInterfaceProps) {
  return <NutritionChatInterface initialPrompt={initialPrompt} onPromptUsed={onPromptUsed} />;
}
