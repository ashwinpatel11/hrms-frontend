import { buildCompanyRequest } from "./companyPayload";

describe("buildCompanyRequest", () => {
  it("maps selected roles to roleList as numeric ids", () => {
    const company = {
      id: 1,
      companyName: " Acme ",
      companyCode: "ACM-01",
      companyType: "PRIVATE",
      registrationNo: "REG-123",
      contactPerson: "Jane Doe",
      email: " jane@example.com ",
      mobileNo: " 9876543210 ",
      address: " 12 Main St ",
      panNo: "abcde1234f",
      description: " Test description "
    };

    const selectedRoles = [
      { id: 2, name: "ADMIN" },
      { id: 5, name: "MANAGER" }
    ];

    expect(buildCompanyRequest(company, selectedRoles)).toEqual({
      id: 1,
      companyName: "Acme",
      companyCode: "ACM-01",
      companyType: "PRIVATE",
      registrationNo: "REG-123",
      contactPerson: "Jane Doe",
      email: "jane@example.com",
      mobileNo: "9876543210",
      address: "12 Main St",
      panNo: "ABCDE1234F",
      description: "Test description",
      roleList: [2, 5]
    });
  });
});
