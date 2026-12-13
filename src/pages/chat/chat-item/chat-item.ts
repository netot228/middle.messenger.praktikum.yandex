import BaseComponent from "../../../core/base-component";
import tmpl from "./chat-item.hbs?raw";

interface ShortMessageProps {
  author: string;
  text: string;
  time: string;
}
interface AvatarProps {
  name: string;
  avatarUrl?: string;
}

export interface ChatItemProps extends AvatarProps {
  id: string | number;
  unreadCount?: number;
  lastMessage?: ShortMessageProps;
  members?: AvatarProps[];
}
export interface ChatItemData {
  data: ChatItemProps;
}

export default class ChatItem extends BaseComponent<ChatItemData> {
  static componentName = "ChatItem";
  protected template = tmpl;
}
