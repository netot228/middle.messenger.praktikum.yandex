
export default {
  extends: ["stylelint-config-standard-scss"],
  ignoreFiles: ["dist/**", "node_modules/**"],
  "rules": {
    "scss/dollar-variable-pattern": "^([a-z][a-z0-9]*)([A-Z][a-z0-9]+)*$",
    "scss/at-mixin-pattern": "^[a-z][a-zA-Z0-9]*$",
    "scss/percent-placeholder-pattern": "^[a-z][a-zA-Z0-9]*$",
  }
};
