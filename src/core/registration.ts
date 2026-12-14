import Handlebars from "handlebars";
import registerComponents from "./register-components";
import Link from "../components/ui/link/link";
import Button from "../components/ui/button/button";
import Input from "../components/ui/input/input";
import InputPhone from "../components/ui/input/input-phone/input-phone";
import InputPassword from "../components/ui/input/input-password/input-password";
import RegistrationForm from "../pages/registration/registration-form/registration-form";
import LoginForm from "../pages/login/login-form/login-form";
import ChatItem from "../pages/chat/chat-item/chat-item";
import ChatDialog from "../pages/chat/chat-dialog/chat-dialog";
import ProfileAvatarForm from "../pages/profile/profile-avatar-form/profile-avatar-form";
import ProfileDataForm from "../pages/profile/profile-data-form/profile-data-form";
import ProfilePasswordForm from "../pages/profile/profile-password-form/profile-password-form";

// pages
import Login from "../pages/login/login";
import Registration from "../pages/registration/registration";
import Chat from "../pages/chat/chat";
import Profile from "../pages/profile/profile";
import Page404 from "../pages/profile/profile";
import Page5xx from "../pages/profile/profile";

registerComponents(Link);
registerComponents(Button);
registerComponents(Input);
registerComponents(InputPhone);
registerComponents(InputPassword);
registerComponents(LoginForm);
registerComponents(RegistrationForm);
registerComponents(ChatItem);
registerComponents(ChatDialog);
registerComponents(ProfileAvatarForm);
registerComponents(ProfileDataForm);
registerComponents(ProfilePasswordForm);

// pages
registerComponents(Login);
registerComponents(Registration);
registerComponents(Chat);
registerComponents(Profile);
registerComponents(Page404);
registerComponents(Page5xx);

// регистрируем паршелы шаблонизатора, элементы и хелперы, которые не являются компонентами
import Avatar from "../components/ui/avatar/avatar.hbs?raw";
import EmojiSet from "../components/ui/emoji-set/emoji-set.hbs?raw";
Handlebars.registerPartial({
  // ui
  Avatar,
  EmojiSet,
  // components
});

import getInitials from "../helpers/get-initials";

Handlebars.registerHelper({
  getInitials,
});
