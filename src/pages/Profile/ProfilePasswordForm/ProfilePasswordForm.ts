import BaseComponent from "../../../core/BaseComponent";
import type { EventListType } from "../../../types/eventTypes";
import tmpl from "./ProfilePasswordForm.hbs?raw";

export interface ProfilePasswordFormProps {
  currentPassword?: string;
}

export default class ProfilePasswordForm extends BaseComponent<ProfilePasswordFormProps> {
  static componentName: string = "ProfilePasswordForm";
  protected template: string = tmpl;

  protected events: EventListType = {
    submit: (e: SubmitEvent) => {
      e.preventDefault();
      // тут логика проверки данных и отправка
    },
  };
}
