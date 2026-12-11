import registerComponents from "./registerComponents";
import Link from "../components/ui/Link/Link";
import Button from "../components/ui/Button/Button";
import Input from "../components/ui/Input/Input";
import InputPhone from "../components/ui/Input/InputPhone/InputPhone";
import RegistrationForm from "../templates/blocks/RegistrationForm/RegistrationForm";
import LoginForm from "../templates/blocks/LoginForm/LoginForm";

// pages
import Login from "../templates/pages/Login/login";
import Registration from "../templates/pages/Registration/Registration";

registerComponents(Link);
registerComponents(Button);
registerComponents(Input);
registerComponents(InputPhone);
registerComponents(LoginForm);
registerComponents(RegistrationForm);

// pages
registerComponents(Login);
registerComponents(Registration);
