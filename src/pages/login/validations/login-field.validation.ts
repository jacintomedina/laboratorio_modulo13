import {
  FieldValidationResult,
  buildRequiredFieldValidationFailedResult,
  buildValidationSucceededResult,
  isStringValueInformed,
} from "@/common";

export const validateUserField = (value: string): FieldValidationResult => {
  if (!isStringValueInformed(value)) {
    return buildRequiredFieldValidationFailedResult();
  }

  return buildValidationSucceededResult();
};

export const validatePasswordField = (value: string): FieldValidationResult => {
  if (!isStringValueInformed(value)) {
    return buildRequiredFieldValidationFailedResult();
  }

  return buildValidationSucceededResult();
};
