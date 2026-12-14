import type { ChildEntities, ComponentConstructor } from "./base-component.ts";
import Handlebars, { type HelperOptions } from "handlebars";

export default function registerComponents(Component: ComponentConstructor) {
  Handlebars.registerHelper(Component.componentName, function (options: HelperOptions) {
    const { hash, data } = options;
    const dataPlug = `data-handlebar-plug="handle_id_${window.crypto.randomUUID()}"`;
    const { ref, ...restProps } = hash;

    const component = new Component(restProps);

    const children: ChildEntities[] = (data.root.__children ??= []);

    children.push({
      component,
      embed(node: DocumentFragment) {
        const plug = node.querySelector(`[${dataPlug}]`);
        if (!plug) {
          throw new Error(`Не найдена заглушка для компонента ${Component.componentName}`);
        }

        const element = component.getElement();
        if (!element) {
          throw new Error(`Компонент ${Component.componentName} вернул пустую строку или null`);
        }
        plug.replaceWith(element);
      },
    });

    if (typeof ref === "string") {
      (data.root.__refs ??= {})[ref] = component;
    }

    return `<div ${dataPlug}></div>`;
  });
}
