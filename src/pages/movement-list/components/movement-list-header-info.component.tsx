import React from "react";
import { MovementListHeaderInfo } from "../movement-list.vm";
import classes from "./movement-list-header-info.component.module.css";

interface Props {
  headerInfo: MovementListHeaderInfo;
}

export const MovementListHeaderInfoComponent: React.FC<Props> = (props) => {
  const { headerInfo } = props;

  return (
    <>
      <div className={classes.headerContainer}>
        <h1>Saldos y últimos movimientos</h1>
        <div className={classes.headerAmount}>
          <span>SALDO DISPONIBLE</span>
          <h2>{headerInfo.balance} €</h2>
        </div>
      </div>
      <div className={`${classes.headerInfo} ${classes.bold}`}>
        <h2>Alias: {headerInfo.name}</h2>
        <h2>IBAN: {headerInfo.iban}</h2>
      </div>
    </>
  );
};
