import BaseComponent from "../../../core/base-component";
import tmpl from "./chat-dialog.hbs?raw";

// пока не знаю какой формат будет у чатиков, составляю под свой мок
interface ChatMessage {
  sender: string;
  id: string | number;
  html: string;
}
export interface ChatData {
  avatar?: string;
  title: string;
  id: string | number;
  messages?: ChatMessage[];
}
export interface ChatDialogProps {
  dialog?: ChatData;
}

export default class ChatDialog extends BaseComponent<ChatDialogProps> {
  static componentName: string = "ChatDialog";
  protected template: string = tmpl;

  private activeEmojiTab: HTMLElement | null = null;
  private activeEmojiPanel: HTMLElement | null = null;
  private emojiTabs: NodeListOf<HTMLElement> | null = null;
  private emojiPanels: NodeListOf<HTMLElement> | null = null;
  private emojiItems: NodeListOf<HTMLElement> | null = null;
  private textArea: HTMLTextAreaElement | null = null;
  private chatSendMessageForm: HTMLFormElement | null = null;
  private dialog: ChatData | undefined = undefined;
  constructor(props: ChatDialogProps) {
    super(props);
    this.dialog = props.dialog;
  }

  private emojiTabClicker = (e: Event) => {
    e.preventDefault();
    const tab = e.target as HTMLButtonElement;
    if (tab.classList.contains("active")) return;

    this.activeEmojiTab?.classList.remove("active");
    tab.classList.add("active");
    this.activeEmojiTab = tab;
    this.activeEmojiPanel?.classList.remove("active");

    const targetPanel = Array.from(this.emojiPanels ?? []).find(
      panel => panel instanceof HTMLDivElement && panel.dataset.group === tab.dataset.group
    );

    if (targetPanel) {
      targetPanel.classList.add("active");
      this.activeEmojiPanel = targetPanel;
    }
  };

  private emojiButtonsClicker = (e: Event) => {
    e.preventDefault();
    const emoji = e.target as HTMLElement;
    if (this.textArea) {
      const cursorPos = this.textArea.selectionStart;
      let outValue = this.textArea.value.slice(0, cursorPos); //забрали первую часть текста
      outValue = outValue + emoji?.dataset.emoji + this.textArea.value.slice(cursorPos);
      this.textArea.value = outValue;
    }
  };

  private textAreaHolder = (e: KeyboardEvent) => {
    if (e.key == "Enter" && !e.shiftKey) {
      e.preventDefault();
      this.chatSendMessageForm?.requestSubmit();
    }
  };
  private submitHolder = (e: Event) => {
    e.preventDefault();
    if (this.textArea && this.textArea.value === "") return;
    if (this.textArea && this.dialog) {
      const message: ChatMessage = {
        sender: "self",
        id: window.crypto.randomUUID(),
        html: this.textArea?.value,
      };
      (this.dialog.messages ??= []).push(message);
      this.setProps({ dialog: this.dialog });
    }
  };

  protected onMount(): void {
    if (this.refs.chatSendMessageForm && this.refs.chatSendMessageForm instanceof HTMLFormElement) {
      this.chatSendMessageForm = this.refs.chatSendMessageForm;
      this.chatSendMessageForm.addEventListener("submit", this.submitHolder);
    }
    if (this.refs.chatTextArea && this.refs.chatTextArea instanceof HTMLTextAreaElement) {
      this.textArea = this.refs.chatTextArea;
      this.textArea.addEventListener("keydown", this.textAreaHolder);
    }
    if (this.refs.mainEmoji) {
      this.activeEmojiTab =
        this.refs.mainEmoji.querySelector<HTMLButtonElement>(".emoji-tab.active");
      this.activeEmojiPanel =
        this.refs.mainEmoji.querySelector<HTMLDivElement>(".emoji-panel.active");
      this.emojiTabs = this.refs.mainEmoji.querySelectorAll<HTMLButtonElement>(".emoji-tab");
      this.emojiPanels = this.refs.mainEmoji.querySelectorAll<HTMLButtonElement>(".emoji-panel");
      this.emojiItems = this.refs.mainEmoji.querySelectorAll<HTMLButtonElement>(".emoji-item");

      this.emojiTabs.forEach(tab => {
        tab.addEventListener("click", this.emojiTabClicker);
      });
      this.emojiItems.forEach(emoji => {
        emoji.addEventListener("click", this.emojiButtonsClicker);
      });
    }
  }
  protected onDestroy(): void {
    // здесь отпишемся от слушателей
    this.emojiTabs?.forEach(tab => {
      tab.removeEventListener("click", this.emojiTabClicker);
    });
    this.emojiItems?.forEach(tab => {
      tab.addEventListener("click", this.emojiButtonsClicker);
    });
    this.textArea?.removeEventListener("keydown", this.textAreaHolder);
    this.chatSendMessageForm?.removeEventListener("submit", this.submitHolder);
  }
}
