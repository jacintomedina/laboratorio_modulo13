import { AppLayout } from "@/layouts";
import React from "react";
import classes from "./create-account.page.module.css";
import { CreateAccountFormComponent } from "./components";
import { AccountVM } from "./create-account.vm";
import { saveAccount } from "./api";
import { useNavigate } from "react-router-dom";
import { appRoutes } from "@/core/router";

export const CreateAccountPage: React.FC = () => {
  const [accountList, setAccountList] = React.useState<AccountVM[]>([]);
  const navigate = useNavigate();

  React.useEffect(() => {
    setAccountList(accountList);
  }, []);

  const handleSaveAccount = (accountInfo: AccountVM) => {
    saveAccount(accountInfo).then((result) => {
      if (result) {
        alert("Cuenta creada con éxito");
        navigate(appRoutes.accountList);
      } else {
        alert("Error al crear la cuenta");
      }
    });
  };

  return (
    <AppLayout>
      <div className={classes.root}>
        <div className={classes.headerContainer}>
          <h1>Cuenta Bancaria</h1>
        </div>
        <CreateAccountFormComponent onCreateAccount={handleSaveAccount} />
      </div>
    </AppLayout>
  );
};
