import BaseComponent from "../../../core/base-component";
import type { EventListType } from "../../../types/eventTypes";
import tmpl from "./profile-avatar-form.hbs?raw";

export interface ProfileAvatarFormProps {
  currentPassword?: string;
}

export default class ProfileAvatarForm extends BaseComponent<ProfileAvatarFormProps> {
  static componentName: string = "ProfileAvatarForm";
  protected template: string = tmpl;

  protected events: EventListType = {
    submit: (e: SubmitEvent) => {
      e.preventDefault();
      // тут логика проверки данных и отправка
    },
  };
}
