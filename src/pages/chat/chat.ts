import "./chat.scss";
import BaseComponent from "../../core/base-component";
import tmpl from "./chat.hbs?raw";
import { type ChatItemProps } from "./chat-item/chat-item";

import mockChatList from "../../mock/chats.json";
import mockChatDialog from "../../mock/tmp_chat.json";

import renderComponent from "../../core/render-component";

import { type ChatData } from "./chat-dialog/chat-dialog";

interface ChatProps {
  chats?: ChatItemProps[];
  dialog?: ChatData;
}

export default class Chat extends BaseComponent<ChatProps> {
  static componentName = "Chat";
  protected template = tmpl;

  private chatList: ChatItemProps[] | null = null;
  private search: HTMLInputElement | null = null;
  private searchForm: HTMLFormElement | null = null;
  private chatsElementList: NodeListOf<HTMLLIElement> | null = null;

  private searchInputHolder = (e: InputEvent) => {
    const input = e.currentTarget as HTMLInputElement;
    const reg = new RegExp(input.value, "gi");

    this.chatsElementList?.forEach(li => {
      const chatName = li.querySelector(".chat-item-text-name") as HTMLDivElement;
      if (!chatName?.innerText.match(reg)) {
        li.classList.add("hide");
      } else {
        li.classList.remove("hide");
      }
    });
  };
  private searchSubmitHolder = (e: SubmitEvent) => {
    e.preventDefault();
    // здесь какая-то логика запроса поиска чата вне текущего списка
  };

  protected onMount(): void {
    console.log("mounted");
    // здесь будет запрос к апи, пока эмулируем запрос
    if (!this.chatList) {
      setTimeout(() => {
        this.chatList = mockChatList;
        this.setProps({ chats: mockChatList });
      }, 10);
    }

    if (this.childRefs.search) {
      const searchComponentDom = this.childRefs.search.getElement();
      const searchInput = searchComponentDom?.querySelector("input");
      if (searchInput) {
        this.search = searchInput;
        this.search.addEventListener("input", this.searchInputHolder);
      }
    }
    if (this.refs.searchForm && this.refs.searchForm instanceof HTMLFormElement) {
      this.searchForm = this.refs.searchForm;
      this.searchForm.addEventListener("submit", this.searchSubmitHolder);
    }
    if (this.refs.chatListWrapper) {
      this.chatsElementList = this.refs.chatListWrapper.querySelectorAll("li");
    }
  }

  protected onDestroy(): void {
    this.search?.removeEventListener("input", this.searchInputHolder);
    this.searchForm?.addEventListener("submit", this.searchSubmitHolder);
  }

  protected events = {
    click: (e: Event) => {
      const target = e.target as HTMLElement;
      const parent = target?.closest(".chat-item") as HTMLElement;
      if (parent) {
        // здесь эмулируем запрос к апи, забираем ленту диалога по id чата
        const chatId = parent.dataset.chatId ?? null;
        if (chatId) {
          // забираем по чат айди, но пока прикладываем мок
          // здесь будет запрос к апи, пока эмулируем запрос

          setTimeout(() => {
            this.setProps({ dialog: mockChatDialog });
          }, 10);
        }
      }
    },
  };
}

export function renderChat(): HTMLElement {
  return renderComponent({ Component: Chat });
}
