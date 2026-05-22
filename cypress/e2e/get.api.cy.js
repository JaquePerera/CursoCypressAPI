/// <reference types="cypress" />

describe("Buscar dispositivos", () => {
  it("Buscar um dispositivo específico", () => {
    const device_id = "7";
    cy.buscarDeviceEspecifico(device_id).as("getDeviceResult");

    // Validações
    cy.get("@getDeviceResult").then((response) => {
      expect(response.status).to.equal(200);
      expect(response.body.id).to.equal("7");
      expect(response.body.name).to.equal("Apple MacBook Pro 16");
      expect(response.body).not.empty;
      //expect(response.body).to.have.property("name", "Device 7");
    });
  });
  it("Buscar um dispositivo inexistente", () => {
    const device_id = "xpto";
    cy.buscarDeviceEspecifico(device_id).then((response) => {
      expect(response.status).to.equal(404);
      expect(response.body.error).equal(
        `Object with id=${device_id} was not found.`,
      );
    });
  });
});
