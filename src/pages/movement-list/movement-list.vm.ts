export interface MovementListVM {
  id: string;
  transaction: Date;
  realTransaction: Date;
  description: string;
  amount: string;
  balance: string;
  accountId: string;
}

export interface MovementListHeaderInfo {
  name: string;
  iban: string;
  balance: string;
}

export const createEmptyMovementListHeaderInfo =
  (): MovementListHeaderInfo => ({
    name: "",
    iban: "",
    balance: "",
  });
