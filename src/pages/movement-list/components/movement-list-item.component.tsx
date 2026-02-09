import React from "react";
import { MovementListVM } from "../movement-list.vm";
import classes from "./movement-list-item.component.module.css";

export interface Props {
  movementItem: MovementListVM;
}

export const MovementListItemComponent: React.FC<Props> = (props) => {
  const { movementItem } = props;

  return (
    <div className={classes.row}>
      <span className={classes.dataCell}>
        {movementItem.transaction.toLocaleString()}
      </span>
      <span className={classes.dataCell}>
        {movementItem.realTransaction.toLocaleString()}
      </span>
      <span className={classes.dataCell}>{movementItem.description}</span>
      <span
        className={`${classes.dataCell} ${
          movementItem.amount.startsWith("-") ? classes.error : ""
        } ${classes.alignRight}`}
      >
        {movementItem.amount}
      </span>
      <span className={`${classes.dataCell} ${classes.alignRight}`}>
        {movementItem.balance}
      </span>
    </div>
  );
};
