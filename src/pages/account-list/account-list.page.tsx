import { AppLayout } from "@/layouts";
import React from "react";
import { AccountVM } from "./account-list.vm";
import { AccountListTableComponent } from "./components";
import classes from "./account-list.page.module.css";
import { getAccountList } from "./api";
import { mapAccountListFromApiToVm } from "./account-list.mapper";
import { appRoutes } from "@/core/router";
import { useNavigate } from "react-router-dom";

export const AccountListPage: React.FC = () => {
  const [accountList, setAccountList] = React.useState<AccountVM[]>([]);
  const navigate = useNavigate();

  React.useEffect(() => {
    getAccountList().then((result) =>
      setAccountList(mapAccountListFromApiToVm(result))
    );
  }, []);
  return (
    <AppLayout>
      <div className={classes.root}>
        <div className={classes.headerContainer}>
          <h1>Mis Cuentas</h1>
          <button
            type="button"
            onClick={() => navigate(appRoutes.createAccount)}
          >
            AGREGAR NUEVA CUENTA
          </button>
        </div>
        <AccountListTableComponent accountList={accountList} />
      </div>
    </AppLayout>
  );
};
