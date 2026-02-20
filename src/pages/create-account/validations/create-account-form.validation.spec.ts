import { REQUIRED_FIELD_MESSAGE } from "@/common";
import { validateForm } from "./create-account-form.validation";

describe("validateForm", () => {
  it("should return succeeded true when all fields are correct", () => {
    // Arrange
    const accountInfo = {
      type: "1",
      name: "Nombre",
    };

    // Act
    const result = validateForm(accountInfo);

    // Assert
    expect(result.succeeded).toBeTruthy();
  });

  it("should return succeeded false when type field is not informed", () => {
    // Arrange
    const accountInfo = {
      type: "",
      name: "Nombre",
    };

    // Act
    const result = validateForm(accountInfo);

    // Assert
    expect(result.succeeded).toBeFalsy();
    expect(result.errors.type).toEqual(REQUIRED_FIELD_MESSAGE);
  });

  it("should return succeeded false when name field is not informed", () => {
    // Arrange
    const accountInfo = {
      type: "1",
      name: "",
    };

    // Act
    const result = validateForm(accountInfo);

    // Assert
    expect(result.succeeded).toBeFalsy();
    expect(result.errors.name).toEqual(REQUIRED_FIELD_MESSAGE);
  });

  it("should return succeeded false when all fields are not informed", () => {
    // Arrange
    const accountInfo = {
      type: "",
      name: "",
    };

    // Act
    const result = validateForm(accountInfo);

    // Assert
    expect(result.succeeded).toBeFalsy();
    expect(result.errors.type).toEqual(REQUIRED_FIELD_MESSAGE);
    expect(result.errors.name).toEqual(REQUIRED_FIELD_MESSAGE);
  });
});
