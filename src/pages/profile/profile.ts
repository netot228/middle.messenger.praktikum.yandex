import "./profile.scss";
import BaseComponent, { type ComponentProps } from "../../core/base-component";
import type { EventListType } from "../../types/eventtypes";
import tmpl from "./profile.hbs?raw";
import formValidator from "../../helpers/form-validator";

export interface ProfileProps {
  id: string;
  email: string;
  login: string;
  display_name: string;
  first_name: string;
  second_name?: string;
  phone?: string; // надо заменить на number и добавить форматирование значения на выводе
  avatar?: string;
  currentPassword?: string;
}

// tmp profileData
const profileData: ProfileProps = {
  id: "121313",
  email: "eric.cartman@gmail.com",
  login: "Cartman",
  display_name: "Eric Theodore Cartman",
  first_name: "Eric",
  second_name: "Cartman",
  phone: "+7 (977) 123-45-67",
  avatar: "/img/tmp_avatars/profile.jpg",
  currentPassword: "123456798Aqwert",
};

export default class Profile extends BaseComponent<ProfileProps> {
  static componentName: string = "Profile";
  protected template: string = tmpl;

  private profileEl: HTMLDivElement | null = null;
  private ProfileAvatarForm: HTMLFormElement | null = null;
  private ProfileDataForm: HTMLFormElement | null = null;
  // private ProfilePasswordForm: HTMLFormElement | null = null;

  private editAvatarBtn: HTMLButtonElement | null = null;
  private modalChangeAvatar: HTMLDivElement | null = null;
  private modalCloseArea: HTMLDivElement | null = null;

  constructor(props: ComponentProps<ProfileProps>) {
    super(props);
  }

  private toggledAvatarModal = () => {
    // if (this.modalChangeAvatar?.classList.contains("show")) {
    //   this.modalChangeAvatar?.classList.remove("show");
    // } else {
    //   this.modalChangeAvatar?.classList.add("show");
    // }
    this.modalChangeAvatar?.classList.toggle("show");
  };

  protected onMount(): void {
    this.profileEl = this.getElement() as HTMLDivElement;
    this.ProfileAvatarForm = this.childRefs.ProfileAvatarForm.getElement() as HTMLFormElement;
    this.ProfileDataForm = this.childRefs.ProfileDataForm.getElement() as HTMLFormElement;
    // this.ProfilePasswordForm = this.childRefs.ProfilePasswordForm.getElement() as HTMLFormElement;

    this.editAvatarBtn = this.ProfileAvatarForm.querySelector(".photo-change-btn");
    this.modalChangeAvatar = this.ProfileAvatarForm.querySelector(".photo-modal");
    this.modalCloseArea = this.ProfileAvatarForm.querySelector(".photo-modal .modal-curtain");

    if (this.profileEl) {
      const searchParams = new URLSearchParams(window.location.hash.replace("#", ""));

      if (searchParams.has("edit")) {
        this.profileEl.classList.add("form-edit");

        if (this.ProfileDataForm) {
          this.ProfileDataForm.querySelectorAll<HTMLInputElement>(".input-field").forEach(
            (input, i) => {
              input.classList.add("editable");
              input.removeAttribute("disabled");
              if (i == 0) {
                requestAnimationFrame(() => input.focus());
              }
            }
          );
        }
      } else if (searchParams.has("change_pass")) {
        this.profileEl.classList.add("form-change-pass");
      }
    }
    if (this.editAvatarBtn) {
      this.editAvatarBtn.addEventListener("click", this.toggledAvatarModal);
    }
    if (this.modalCloseArea) {
      this.modalCloseArea.addEventListener("click", this.toggledAvatarModal);
    }
  }
  protected onDestroy(): void {
    this.editAvatarBtn?.removeEventListener("click", this.toggledAvatarModal);
    this.modalCloseArea?.removeEventListener("click", this.toggledAvatarModal);
  }
  protected events: EventListType = {
    submit: (e: SubmitEvent) => {
      e.preventDefault();
      // тут логика проверки данных и отправка
      const form = e.target as HTMLFormElement;

      formValidator(form)
        .then(formData => {
          this.setProps({ ...Object.fromEntries(formData.entries()) });

          window.location.href = "/#page=profile";
        })
        .catch(err => {
          console.error(err);
        });
    },
  };
}

export function renderProfile() {
  return new Profile(profileData).getElement();
}
