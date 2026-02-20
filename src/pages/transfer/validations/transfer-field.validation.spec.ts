import { isValueNotNullOrUndefined } from "@/common";
import {
  validateAccountIdField,
  validateAmountField,
  validateConceptField,
  validateEmailField,
  validateIBANField,
  validateNameField,
  validateRealDateTransferField,
} from "./transfer-field.validation";
import {
  INVALID_AMOUNT_MESSAGE,
  INVALID_EMAIL_MESSAGE,
  INVALID_IBAN_MESSAGE,
  INVALID_REAL_DATE_TRANSFER_MESSAGE,
  REQUIRED_FIELD_MESSAGE,
} from "../../../common/validations/validation.const";

describe("transfer-field.validation specs", () => {
  describe("validateEmailField", () => {
    it("should return true result when the field is empty", () => {
      // Arrange
      const value = "";

      // Act
      const result = validateEmailField(value);

      // Assert
      expect(result.succeeded).toBeTruthy();
    });

    it("should return false result when the field is not a valid email", () => {
      // Arrange
      const value = "john@";

      // Act
      const result = validateEmailField(value);

      // Assert
      expect(result.succeeded).toBeFalsy();
      expect(result.errorMessage).toEqual(INVALID_EMAIL_MESSAGE);
    });

    it("should return true result when the field is a valid email", () => {
      // Arrange
      const value = "john@mail.com";

      // Act
      const result = validateEmailField(value);

      // Assert
      expect(result.succeeded).toBeTruthy();
    });
  });

  describe("validateRealDateTransfeField", () => {
    it("should return true result when the date is after today", () => {
      // Arrange
      const value = new Date();
      value.setDate(value.getDate() + 1);

      // Act
      const result = validateRealDateTransferField(value);

      // Assert
      expect(result.succeeded).toBeTruthy();
    });

    it("should return true result when the date is not informed", () => {
      // Arrange
      const value = undefined;

      // Act
      const result = validateRealDateTransferField(value);

      // Assert
      expect(result.succeeded).toBeTruthy();
    });

    it("should return false result when the date is before today", () => {
      // Arrange
      const value = new Date();
      value.setDate(value.getDate() - 1);

      // Act
      const result = validateRealDateTransferField(value);

      // Assert
      expect(result.succeeded).toBeFalsy();
      expect(result.errorMessage).toEqual(INVALID_REAL_DATE_TRANSFER_MESSAGE);
    });
  });

  describe("isValueNotNullOrUndefined", () => {
    it("should return false when the value is null", () => {
      // Arrange
      const value = null;

      // Act
      const result = isValueNotNullOrUndefined(value);

      // Assert
      expect(result).toBeFalsy();
    });

    it("should return false when the value is undefined", () => {
      // Arrange
      const value = undefined;

      // Act
      const result = isValueNotNullOrUndefined(value);

      // Assert
      expect(result).toBeFalsy();
    });

    it("should return true when the value is not null or undefined", () => {
      // Arrange
      const value = "test";

      // Act
      const result = isValueNotNullOrUndefined(value);

      // Assert
      expect(result).toBeTruthy();
    });
  });

  describe("validateConceptField", () => {
    it("should return false result when the field Concept is empty", () => {
      // Arrange
      const value = "";

      // Act
      const result = validateConceptField(value);

      // Assert
      expect(result.succeeded).toBeFalsy();
      expect(result.errorMessage).toEqual(REQUIRED_FIELD_MESSAGE);
    });

    it("should return true result when the field Concept is informed", () => {
      // Arrange
      const value = "Payment for services";

      // Act
      const result = validateConceptField(value);

      // Assert
      expect(result.succeeded).toBeTruthy();
    });
  });

  describe("validateAmountField", () => {
    it("should return false result when the field Amount is not a positive number", () => {
      // Arrange
      const value = -10;

      // Act
      const result = validateAmountField(value);

      // Assert
      expect(result.succeeded).toBeFalsy();
      expect(result.errorMessage).toEqual(INVALID_AMOUNT_MESSAGE);
    });

    it("should return true result when the field Amount is a positive number", () => {
      // Arrange
      const value = 100;

      // Act
      const result = validateAmountField(value);

      // Assert
      expect(result.succeeded).toBeTruthy();
    });
  });

  describe("validateNameField", () => {
    it("should return false result when the field Name is empty", () => {
      // Arrange
      const value = "";

      // Act
      const result = validateNameField(value);

      // Assert
      expect(result.succeeded).toBeFalsy();
      expect(result.errorMessage).toEqual(REQUIRED_FIELD_MESSAGE);
    });

    it("should return true result when the field Name is informed", () => {
      // Arrange
      const value = "John Doe";

      // Act
      const result = validateNameField(value);

      // Assert
      expect(result.succeeded).toBeTruthy();
    });
  });

  describe("validateAccountIdField", () => {
    it("should return false result when the field Account is empty", () => {
      // Arrange
      const value = "";

      // Act
      const result = validateAccountIdField(value);

      // Assert
      expect(result.succeeded).toBeFalsy();
      expect(result.errorMessage).toEqual(REQUIRED_FIELD_MESSAGE);
    });

    it("should return true result when the field Account is informed", () => {
      // Arrange
      const value = "1";

      // Act
      const result = validateAccountIdField(value);

      // Assert
      expect(result.succeeded).toBeTruthy();
    });
  });

  describe("validateIBANField", () => {
    it("should return false result when the field is empty", () => {
      // Arrange
      const iban = "";

      // Act
      const result = validateIBANField(iban);

      // Assert
      expect(result.succeeded).toBeFalsy();
      expect(result.errorMessage).toEqual(REQUIRED_FIELD_MESSAGE);
    });

    it("should return false result when the field is not a valid IBAN", () => {
      // Arrange
      const iban = "invalid-iban";

      // Act
      const result = validateIBANField(iban);

      // Assert
      expect(result.succeeded).toBeFalsy();
      expect(result.errorMessage).toEqual(INVALID_IBAN_MESSAGE);
    });
  });
});
