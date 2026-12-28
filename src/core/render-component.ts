import {
  type ComponentConstructor,
  type BaseComponentProps,
  type ComponentProps,
} from "./base-component";

interface RenderComponentProps<P extends object = BaseComponentProps> {
  Component: ComponentConstructor<P>;
  data?: ComponentProps<P>;
  tagName?: string;
}
export default function renderComponent<P extends object = BaseComponentProps>(
  props: RenderComponentProps<P>
): HTMLElement {
  const { Component, data = {}, tagName = "main" } = props;

  const container = document.createElement(tagName);
  const content = new Component(data).getElement();
  if (content && content instanceof HTMLElement) {
    container.append(content);
  } else {
    container.className = "component-error";
    const notice = document.createElement("div");
    notice.className = "component-error-message";
    notice.textContent = "Что-то пошло не так...";
    container.append(notice);
  }
  return container;
}
