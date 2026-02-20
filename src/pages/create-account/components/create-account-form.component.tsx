import React from "react";
import classes from "./create-account-form.component.module.css";
import {
  AccountVM,
  createEmptyAccountVM,
  CreateAccountError,
  createEmptyCreateAccountError,
} from "../create-account.vm";
import {
  ACTION_NONE,
  CUENTA_AHORRO,
  CUENTA_CORRIENTE,
  CUENTA_NOMINA,
} from "./create-account-form.component.const";
import { validateForm } from "../validations";

interface Props {
  onCreateAccount: (accountInfo: AccountVM) => void;
}

export const CreateAccountFormComponent: React.FC<Props> = (props) => {
  const { onCreateAccount } = props;
  const [createAccount, setCreateAccount] = React.useState<AccountVM>(
    createEmptyAccountVM()
  );
  const [errors, setErrors] = React.useState<CreateAccountError>(
    createEmptyCreateAccountError()
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formValidationResult = validateForm(createAccount);
    setErrors(formValidationResult.errors);
    if (formValidationResult.succeeded) {
      onCreateAccount(createAccount);
    }
  };

  const handleFieldChange = (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLSelectElement>
  ) => {
    setCreateAccount({ ...createAccount, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div className={classes.mainContainer}>
          <div>
            <label>Tipo de cuenta:</label>
            <select
              name="type"
              onChange={handleFieldChange}
              value={createAccount.type}
            >
              <option value={ACTION_NONE}>Seleccionar</option>
              <option value={CUENTA_CORRIENTE}>Cuenta Corriente</option>
              <option value={CUENTA_AHORRO}>Cuenta de Ahorro</option>
              <option value={CUENTA_NOMINA}>Cuenta Nómina</option>
            </select>
            <p className={classes.error}>{errors.type}</p>
          </div>
          <div>
            <label>Alias:</label>
            <input type="text" name="name" onChange={handleFieldChange} />
            <p className={classes.error}>{errors.name}</p>
          </div>
        </div>
        <div className={classes.buttonContainer}>
          <button type="submit">CREAR CUENTA</button>
        </div>
      </form>
    </div>
  );
};
