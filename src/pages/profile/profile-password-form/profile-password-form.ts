import BaseComponent from "../../../core/base-component";
import type { EventListType } from "../../../types/eventtypes";
import tmpl from "./profile-password-form.hbs?raw";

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
