import Handlebars from "handlebars";
import type { EventListType } from "../types/eventtypes";

export type ChildEntities = {
  component: BaseComponent<BaseComponentProps>;
  embed: (node: DocumentFragment) => void;
};

export interface BaseComponentProps {
  __children?: ChildEntities[];
  __refs?: Record<string, BaseComponent<BaseComponentProps>>;
}

export type ComponentProps<P extends object> = Partial<P> & BaseComponentProps;

export type ComponentConstructor<P extends object = BaseComponentProps> = (new (
  props: ComponentProps<P>
) => BaseComponent<P>) & {
  componentName: string;
};

abstract class BaseComponent<P extends object = BaseComponentProps> {
  private compiledTemplate: HandlebarsTemplateDelegate | null = null;
  private domElement: Element | null = null;
  private componentDestroyed = false;

  protected abstract template: string;
  protected props: ComponentProps<P>;
  protected events: EventListType = {};
  protected refs: Record<string, Element> = {};
  protected childRefs: Record<string, BaseComponent> = {};
  protected children: BaseComponent<BaseComponentProps>[] = [];

  static componentName: string = "BaseComponent";

  constructor(props: ComponentProps<P>) {
    this.props = props;
  }

  private collectRefs(fragment: DocumentFragment) {
    this.refs = Array.from(fragment.querySelectorAll("[ref]")).reduce(
      (acc, el) => {
        const refValue = el.getAttribute("ref");
        if (refValue !== null) {
          acc[refValue] = el;
          el.removeAttribute("ref");
        }
        return acc;
      },
      {} as Record<string, Element>
    );

    this.childRefs = { ...(this.props.__refs ?? {}) };
  }

  private collectChildren(fragment: DocumentFragment) {
    if (this.props.__children) {
      this.children = this.props.__children.map(child => child.component);

      this.props.__children.forEach(child => {
        child.embed(fragment);
      });
    }
  }

  private addListeners() {
    for (const [eventType, eventCallBack] of Object.entries(this.events)) {
      if (typeof eventCallBack === "function" && this.domElement) {
        this.domElement.addEventListener(eventType, eventCallBack as EventListener);
      }
    }
  }

  private removeListeners() {
    for (const [eventType, eventCallBack] of Object.entries(this.events)) {
      if (typeof eventCallBack === "function" && this.domElement) {
        this.domElement.removeEventListener(eventType, eventCallBack as EventListener);
      }
    }
  }

  private compile(): Element | null {
    if (!this.compiledTemplate) {
      this.compiledTemplate = Handlebars.compile(this.template);
    }

    this.props.__children = [];
    this.props.__refs = {};

    const html = this.compiledTemplate(this.props);

    if (!html) return null;

    const tmpl = document.createElement("template");
    tmpl.innerHTML = html;

    this.collectRefs(tmpl.content);
    this.collectChildren(tmpl.content);

    return tmpl.content.firstElementChild ?? null;
  }
  private mount() {
    this.addListeners();
    this.onMount();
  }
  private cleaning() {
    [...this.children].reverse().forEach(child => child.destroy());

    this.removeListeners();
    this.onDestroy();
    this.children = [];
    this.refs = {};
    this.childRefs = {};
    this.componentDestroyed = false;
  }

  protected render() {
    const oldElement = this.domElement;

    this.cleaning();

    const fragment = this.compile();

    if (oldElement) {
      if (fragment) {
        oldElement.replaceWith(fragment);
      } else {
        oldElement.remove();
      }
    }

    this.domElement = fragment;
    this.mount();
  }

  protected onMount() {}

  protected onDestroy() {}

  public getElement(): Element | null {
    if (!this.domElement) {
      this.render();
    }
    return this.domElement;
  }

  public setProps(props: ComponentProps<P>) {
    this.props = { ...this.props, ...props };
    this.render();
  }

  public destroy() {
    if (this.componentDestroyed) return;
    this.componentDestroyed = true;
    if (this.domElement) {
      this.domElement.remove();
      this.domElement = null;
    }
    this.cleaning();
  }
}

export default BaseComponent;
