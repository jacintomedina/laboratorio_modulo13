import {
  FieldValidationResult,
  buildRequiredFieldValidationFailedResult,
  buildValidationSucceededResult,
  isStringValueInformed,
} from "@/common";

export const validateAccountTypeField = (
  value: string
): FieldValidationResult => {
  if (!isStringValueInformed(value)) {
    return buildRequiredFieldValidationFailedResult();
  }

  return buildValidationSucceededResult();
};

export const validateAliasField = (value: string): FieldValidationResult => {
  if (!isStringValueInformed(value)) {
    return buildRequiredFieldValidationFailedResult();
  }

  return buildValidationSucceededResult();
};
