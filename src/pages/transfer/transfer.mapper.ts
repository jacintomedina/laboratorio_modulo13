import * as apiModel from "./api";
import * as viewModel from "./transfer.vm";

export const mapAccountFromApiToVM = (
  accountApi: apiModel.AccountApi
): viewModel.AccountVM => ({
  id: accountApi.id,
  alias: accountApi.name,
  iban: accountApi.iban,
});

export const mapTransferFromVMToApi = (
  transfer: viewModel.TransferVM
): apiModel.Transfer => ({
  accountId: transfer.accountId,
  iban: transfer.iban,
  name: transfer.name,
  amount: transfer.amount,
  concept: transfer.concept,
  notes: transfer.notes,
  transferDate: new Date().toDateString(),
  realTransferDate: transfer.realDateTransfer?.toDateString() ?? "",
});
