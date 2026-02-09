import { mapCredentialsFromVmToApi } from "./login.mapper";
import * as apiModel from "./api";
import * as viewModel from "./login.vm";

describe("login.mapper specs", () => {
  it("mapCredentialsFromVmToApi: should map credentials from vm to api", () => {
    // Arrange
    const vmCredentials: viewModel.Credentials = {
      user: "myUser",
      password: "myPassword",
    };

    const expectedApiCredentials: apiModel.Credentials = {
      user: "myUser",
      password: "myPassword",
    };

    // Act
    const result: apiModel.Credentials =
      mapCredentialsFromVmToApi(vmCredentials);

    // Assert
    expect(result).toEqual(expectedApiCredentials);
  });
});
