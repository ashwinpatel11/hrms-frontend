export const buildCompanyRequest = (company, selectedRoles = []) => {
  const clean = (value) => (typeof value === "string" ? value.trim() : value);

  return {
    id: Number(company.id || 0),
    companyName: clean(company.companyName),
    companyCode: clean(company.companyCode),
    companyType: company.companyType,
    registrationNo: clean(company.registrationNo),
    contactPerson: clean(company.contactPerson),
    email: clean(company.email),
    mobileNo: clean(company.mobileNo),
    address: clean(company.address),
    panNo: clean(company.panNo)?.toUpperCase(),
    description: clean(company.description),
    roleList: selectedRoles
      .map((role) => Number(role.id))
      .filter((id) => !Number.isNaN(id))
  };
};
