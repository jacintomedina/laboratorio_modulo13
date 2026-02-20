import { REQUIRED_FIELD_MESSAGE } from "@/common";
import {
  validateAccountTypeField,
  validateAliasField,
} from "./create-account-field.validation";

describe("create-account-field.validation specs", () => {
  describe("validateAccountTypeField", () => {
    it("should return false when value is empty", () => {
      // Arrange
      const value = "";

      // Act
      const result = validateAccountTypeField(value);

      // Assert
      expect(result.succeeded).toBeFalsy();
      expect(result.errorMessage).toEqual(REQUIRED_FIELD_MESSAGE);
    });

    it("should return true when value is informed", () => {
      // Arrange
      const value = "1";

      // Act
      const result = validateAccountTypeField(value);

      // Assert
      expect(result.succeeded).toBeTruthy();
    });
  });

  describe("validateAliasField", () => {
    it("should return false when value is empty", () => {
      // Arrange
      const value = "";

      // Act
      const result = validateAliasField(value);

      // Assert
      expect(result.succeeded).toBeFalsy();
      expect(result.errorMessage).toEqual(REQUIRED_FIELD_MESSAGE);
    });

    it("should return true when value is informed", () => {
      // Arrange
      const value = "Nombre";

      // Act
      const result = validateAliasField(value);

      // Assert
      expect(result.succeeded).toBeTruthy();
    });
  });
});
