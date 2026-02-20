import { AccountVM, CreateAccountError } from "../create-account.vm";
import { FormValidationResult } from "@/common";
import {
  validateAccountTypeField,
  validateAliasField,
} from "./create-account-field.validation";

export const validateForm = (
  accountInfo: AccountVM
): FormValidationResult<CreateAccountError> => {
  const fieldValidationResults = [
    validateAccountTypeField(accountInfo.type),
    validateAliasField(accountInfo.name),
  ];

  return {
    succeeded: fieldValidationResults.every((f) => f.succeeded),
    errors: {
      type: fieldValidationResults[0].errorMessage ?? "",
      name: fieldValidationResults[1].errorMessage ?? "",
    },
  };
};
