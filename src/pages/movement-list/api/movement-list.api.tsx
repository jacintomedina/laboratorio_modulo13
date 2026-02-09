import axios from "axios";
import {
  MovementListAPI,
  MovementListHeaderInfoAPI,
} from "./movement-list.api-model";

const urlMovements = `${import.meta.env.VITE_BASE_API_URL}/movements`;

export const getMovementList = (
  accountId: string
): Promise<MovementListAPI[]> =>
  axios
    .get<MovementListAPI[]>(urlMovements, { params: { accountId } })
    .then(({ data }) => data);

const urlAccountList = `${import.meta.env.VITE_BASE_API_URL}/account-list`;

export const getMovementListHeaderInfo = (
  id: string
): Promise<MovementListHeaderInfoAPI> =>
  axios
    .get<MovementListHeaderInfoAPI[]>(urlAccountList, {
      params: { id },
    })
    .then(({ data }) => data[0]);
