import axios from "axios";
import { AccountApi, Transfer } from "./transfer.api-model";

const urlAccount = `${import.meta.env.VITE_BASE_API_URL}/account-list`;

export const getAccountList = (): Promise<AccountApi[]> =>
  axios.get<AccountApi[]>(urlAccount).then(({ data }) => data);

const urlTransfer = `${import.meta.env.VITE_BASE_API_URL}/transfer`;

export const saveTransfer = (transferInfo: Transfer): Promise<boolean> =>
  axios.post(urlTransfer, transferInfo).then(({ data }) => data);
