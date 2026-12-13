import Handlebars from "handlebars";
import registerComponents from "./registerComponents";
import Link from "../components/ui/Link/Link";
import Button from "../components/ui/Button/Button";
import Input from "../components/ui/Input/Input";
import InputPhone from "../components/ui/Input/InputPhone/InputPhone";
import InputPassword from "../components/ui/Input/InputPassword/InputPassword";
import RegistrationForm from "../pages/Registration/RegistrationForm/RegistrationForm";
import LoginForm from "../pages/Login/LoginForm/LoginForm";
import ChatItem from "../pages/Chat/ChatItem/ChatItem";
import ChatDialog from "../pages/Chat/ChatDialog/ChatDialog";
import ProfileAvatarForm from "../pages/Profile/ProfileAvatarForm/ProfileAvatarForm";
import ProfileDataForm from "../pages/Profile/ProfileDataForm/ProfileDataForm";
import ProfilePasswordForm from "../pages/Profile/ProfilePasswordForm/ProfilePasswordForm";

// pages
import Login from "../pages/Login/Login";
import Registration from "../pages/Registration/Registration";
import Chat from "../pages/Chat/Chat";
import Profile from "../pages/Profile/Profile";
import Page404 from "../pages/Profile/Profile";
import Page5xx from "../pages/Profile/Profile";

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

import getInitials from "../helpers/getInitials";

Handlebars.registerHelper({
  getInitials,
});
