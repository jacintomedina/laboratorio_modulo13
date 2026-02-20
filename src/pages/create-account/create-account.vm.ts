export interface AccountVM {
  type: string;
  name: string;
}

export const createEmptyAccountVM = (): AccountVM => ({
  type: "",
  name: "",
});

export interface CreateAccountError {
  type: string;
  name: string;
}

export const createEmptyCreateAccountError = (): CreateAccountError => ({
  type: "",
  name: "",
});
