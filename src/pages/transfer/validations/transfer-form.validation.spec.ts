import { vi } from "vitest";
import { TransferVM } from "../transfer.vm";
import * as transferFieldValidation from "./transfer-field.validation";
import { validateForm } from "./transfer-form.validation";

describe("transfer-form.validation specs", () => {
  describe("validateForm", () => {
    it("should return succeeded true when all fields are valid", () => {
      // Arrange
      const transfer: TransferVM = {
        accountId: "123456789",
        iban: "ES7620770024003102575766",
        name: "John Doe",
        amount: 100,
        concept: "Payment",
        notes: "Test transfer",
        dateTransfer: "2024-12-31",
        realDateTransfer: undefined,
        email: "",
      };

      vi.spyOn(transferFieldValidation, "validateIBANField").mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(
        transferFieldValidation,
        "validateAccountIdField"
      ).mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(transferFieldValidation, "validateNameField").mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(transferFieldValidation, "validateAmountField").mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(transferFieldValidation, "validateConceptField").mockReturnValue(
        {
          succeeded: true,
        }
      );

      vi.spyOn(transferFieldValidation, "validateNotesField").mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(
        transferFieldValidation,
        "validateRealDateTransferField"
      ).mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(transferFieldValidation, "validateEmailField").mockReturnValue({
        succeeded: true,
      });

      // Act
      const result = validateForm(transfer);

      // Assert
      expect(result.succeeded).toBe(true);
      expect(result.errors).toEqual({
        accountId: "",
        iban: "",
        name: "",
        amount: "",
        concept: "",
        notes: "",
        realDateTransfer: "",
        email: "",
        dateTransfer: "",
      });
    });

    it("should return false when validateAccountIdField is incorrect", () => {
      // Arrange
      const transfer: TransferVM = {
        accountId: "",
        iban: "ES7620770024003102575766",
        name: "John Doe",
        amount: 100,
        concept: "Payment",
        notes: "Test transfer",
        dateTransfer: "2024-12-31",
        realDateTransfer: undefined,
        email: "",
      };

      vi.spyOn(transferFieldValidation, "validateIBANField").mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(
        transferFieldValidation,
        "validateAccountIdField"
      ).mockReturnValue({
        succeeded: false,
        errorMessage: "Account ID is required",
      });

      vi.spyOn(transferFieldValidation, "validateNameField").mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(transferFieldValidation, "validateAmountField").mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(transferFieldValidation, "validateConceptField").mockReturnValue(
        {
          succeeded: true,
        }
      );

      vi.spyOn(transferFieldValidation, "validateNotesField").mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(
        transferFieldValidation,
        "validateRealDateTransferField"
      ).mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(transferFieldValidation, "validateEmailField").mockReturnValue({
        succeeded: true,
      });

      // Act
      const result = validateForm(transfer);

      // Assert
      expect(result.succeeded).toBe(false);
      expect(result.errors).toEqual({
        accountId: "Account ID is required",
        iban: "",
        name: "",
        amount: "",
        concept: "",
        notes: "",
        realDateTransfer: "",
        email: "",
        dateTransfer: "",
      });
    });

    it("should return false when validateIBANField is incorrect", () => {
      // Arrange
      const transfer: TransferVM = {
        accountId: "123456789",
        iban: "INVALID_IBAN",
        name: "John Doe",
        amount: 100,
        concept: "Payment",
        notes: "Test transfer",
        dateTransfer: "2024-12-31",
        realDateTransfer: undefined,
        email: "",
      };

      vi.spyOn(transferFieldValidation, "validateIBANField").mockReturnValue({
        succeeded: false,
        errorMessage: "Invalid IBAN",
      });

      vi.spyOn(
        transferFieldValidation,
        "validateAccountIdField"
      ).mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(transferFieldValidation, "validateNameField").mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(transferFieldValidation, "validateAmountField").mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(transferFieldValidation, "validateConceptField").mockReturnValue(
        {
          succeeded: true,
        }
      );

      vi.spyOn(transferFieldValidation, "validateNotesField").mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(
        transferFieldValidation,
        "validateRealDateTransferField"
      ).mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(transferFieldValidation, "validateEmailField").mockReturnValue({
        succeeded: true,
      });

      // Act
      const result = validateForm(transfer);

      // Assert
      expect(result.succeeded).toBe(false);
      expect(result.errors).toEqual({
        accountId: "",
        iban: "Invalid IBAN",
        name: "",
        amount: "",
        concept: "",
        notes: "",
        realDateTransfer: "",
        email: "",
        dateTransfer: "",
      });
    });

    it("should return false when validateNameFieldAmount is incorrect", () => {
      // Arrange
      const transfer: TransferVM = {
        accountId: "123456789",
        iban: "ES7620770024003102575766",
        name: "",
        amount: 100,
        concept: "Payment",
        notes: "Test transfer",
        dateTransfer: "2024-12-31",
        realDateTransfer: undefined,
        email: "",
      };

      vi.spyOn(transferFieldValidation, "validateIBANField").mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(
        transferFieldValidation,
        "validateAccountIdField"
      ).mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(transferFieldValidation, "validateNameField").mockReturnValue({
        succeeded: false,
        errorMessage: "Name is required",
      });

      vi.spyOn(transferFieldValidation, "validateAmountField").mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(transferFieldValidation, "validateConceptField").mockReturnValue(
        {
          succeeded: true,
        }
      );

      vi.spyOn(transferFieldValidation, "validateNotesField").mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(
        transferFieldValidation,
        "validateRealDateTransferField"
      ).mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(transferFieldValidation, "validateEmailField").mockReturnValue({
        succeeded: true,
      });

      // Act
      const result = validateForm(transfer);

      // Assert
      expect(result.succeeded).toBe(false);
      expect(result.errors).toEqual({
        accountId: "",
        iban: "",
        name: "Name is required",
        amount: "",
        concept: "",
        notes: "",
        realDateTransfer: "",
        email: "",
        dateTransfer: "",
      });
    });

    it("should return false when validateAmountField is incorrect", () => {
      // Arrange
      const transfer: TransferVM = {
        accountId: "123456789",
        iban: "ES7620770024003102575766",
        name: "John Doe",
        amount: -100,
        concept: "Payment",
        notes: "Test transfer",
        dateTransfer: "2024-12-31",
        realDateTransfer: undefined,
        email: "",
      };

      vi.spyOn(transferFieldValidation, "validateIBANField").mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(
        transferFieldValidation,
        "validateAccountIdField"
      ).mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(transferFieldValidation, "validateNameField").mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(transferFieldValidation, "validateAmountField").mockReturnValue({
        succeeded: false,
        errorMessage: "Amount must be greater than 0",
      });

      vi.spyOn(transferFieldValidation, "validateConceptField").mockReturnValue(
        {
          succeeded: true,
        }
      );

      vi.spyOn(transferFieldValidation, "validateNotesField").mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(
        transferFieldValidation,
        "validateRealDateTransferField"
      ).mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(transferFieldValidation, "validateEmailField").mockReturnValue({
        succeeded: true,
      });

      // Act
      const result = validateForm(transfer);

      // Assert
      expect(result.succeeded).toBe(false);
      expect(result.errors).toEqual({
        accountId: "",
        iban: "",
        name: "",
        amount: "Amount must be greater than 0",
        concept: "",
        notes: "",
        realDateTransfer: "",
        email: "",
        dateTransfer: "",
      });
    });

    it("should return false when validateConceptField is incorrect", () => {
      // Arrange
      const transfer: TransferVM = {
        accountId: "123456789",
        iban: "ES7620770024003102575766",
        name: "John Doe",
        amount: 100,
        concept: "",
        notes: "Test transfer",
        dateTransfer: "2024-12-31",
        realDateTransfer: undefined,
        email: "",
      };

      vi.spyOn(transferFieldValidation, "validateIBANField").mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(
        transferFieldValidation,
        "validateAccountIdField"
      ).mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(transferFieldValidation, "validateNameField").mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(transferFieldValidation, "validateAmountField").mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(transferFieldValidation, "validateConceptField").mockReturnValue(
        {
          succeeded: false,
          errorMessage: "Concept is required",
        }
      );

      vi.spyOn(transferFieldValidation, "validateNotesField").mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(
        transferFieldValidation,
        "validateRealDateTransferField"
      ).mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(transferFieldValidation, "validateEmailField").mockReturnValue({
        succeeded: true,
      });

      // Act
      const result = validateForm(transfer);

      // Assert
      expect(result.succeeded).toBe(false);
      expect(result.errors).toEqual({
        accountId: "",
        iban: "",
        name: "",
        amount: "",
        concept: "Concept is required",
        notes: "",
        realDateTransfer: "",
        email: "",
        dateTransfer: "",
      });
    });

    it("should return false when validateEmailField is incorrect", () => {
      // Arrange
      const transfer: TransferVM = {
        accountId: "123456789",
        iban: "ES7620770024003102575766",
        name: "John Doe",
        amount: 100,
        concept: "Payment",
        notes: "Test transfer",
        dateTransfer: "2024-12-31",
        realDateTransfer: undefined,
        email: "invalid_email",
      };

      vi.spyOn(transferFieldValidation, "validateIBANField").mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(
        transferFieldValidation,
        "validateAccountIdField"
      ).mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(transferFieldValidation, "validateNameField").mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(transferFieldValidation, "validateAmountField").mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(transferFieldValidation, "validateConceptField").mockReturnValue(
        {
          succeeded: true,
        }
      );

      vi.spyOn(transferFieldValidation, "validateNotesField").mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(
        transferFieldValidation,
        "validateRealDateTransferField"
      ).mockReturnValue({
        succeeded: true,
      });

      vi.spyOn(transferFieldValidation, "validateEmailField").mockReturnValue({
        succeeded: false,
        errorMessage: "Invalid email address",
      });

      // Act
      const result = validateForm(transfer);

      // Assert
      expect(result.succeeded).toBe(false);
      expect(result.errors).toEqual({
        accountId: "",
        iban: "",
        name: "",
        amount: "",
        concept: "",
        notes: "",
        realDateTransfer: "",
        email: "Invalid email address",
        dateTransfer: "",
      });
    });
  });
});
