import * as viewModel from "./movement-list.vm";
import * as apiModel from "./api/movement-list.api-model";

export const mapMovementListFromApiToVm = (
  movementList: apiModel.MovementListAPI[]
): viewModel.MovementListVM[] =>
  movementList.map((movement) => ({
    id: movement.id,
    description: movement.description,
    amount: movement.amount.toString(),
    balance: movement.balance.toString(),
    transaction: new Date(movement.transaction),
    realTransaction: new Date(movement.realTransaction),
    accountId: movement.accountId,
  }));

export const mapMovementListHeaderInfoFromApiToVm = (
  headerInfo: apiModel.MovementListHeaderInfoAPI
): viewModel.MovementListHeaderInfo => ({
  name: headerInfo.name,
  iban: headerInfo.iban,
  balance: headerInfo.balance.toString(),
});
