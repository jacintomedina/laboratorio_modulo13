import { AppLayout } from "@/layouts";
import React from "react";
import {
  MovementListHeaderInfo,
  MovementListVM,
  createEmptyMovementListHeaderInfo,
} from "./movement-list.vm";
import classes from "./movement-list.page.module.css";
import { MovementListTableComponent } from "./components/movement-list-table.component";
import { useParams } from "react-router-dom";
import {
  getMovementList,
  getMovementListHeaderInfo,
} from "./api/movement-list.api";
import {
  mapMovementListFromApiToVm,
  mapMovementListHeaderInfoFromApiToVm,
} from "./movement-list.mapper";
import { MovementListHeaderInfoComponent } from "./components/movement-list-header-info.component";

export const MovementListPage: React.FC = () => {
  const [movementList, setMovementList] = React.useState<MovementListVM[]>([]);

  const { id } = useParams();

  const [accountInfo, setAccountInfo] = React.useState<MovementListHeaderInfo>(
    createEmptyMovementListHeaderInfo()
  );

  React.useEffect(() => {
    if (id) {
      Promise.all([getMovementList(id), getMovementListHeaderInfo(id)]).then(
        ([movementResult, headerInfoResult]) => {
          setMovementList(mapMovementListFromApiToVm(movementResult));
          setAccountInfo(
            mapMovementListHeaderInfoFromApiToVm(headerInfoResult)
          );
        }
      );
    }
  }, [id]);

  return (
    <AppLayout>
      <div className={classes.root}>
        <MovementListHeaderInfoComponent headerInfo={accountInfo} />
        <MovementListTableComponent movementList={movementList} />
      </div>
    </AppLayout>
  );
};
