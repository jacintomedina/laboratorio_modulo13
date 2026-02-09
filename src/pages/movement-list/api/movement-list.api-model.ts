export interface MovementListAPI {
  id: string;
  description: string;
  amount: number;
  balance: number;
  transaction: string;
  realTransaction: string;
  accountId: string;
}

export interface MovementListHeaderInfoAPI {
  id: string;
  name: string;
  iban: string;
  balance: string;
}
