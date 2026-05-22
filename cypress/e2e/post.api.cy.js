/// <reference types="cypress" />

describe("Cadastro de dispositivos", () => {
  const body = require("../fixtures/cadastrar_device_sucesso.json");
  it("Cadastrar um novo dispositivo", () => {
    cy.cadastrarDevice(body).then((response) => {
      expect(response.status).to.equal(200);
      expect(response.body).not.empty;
      expect(response.body.name).to.equal("Celular da QAZANDO");
      expect(response.body.createdAt).not.string;

      console.log(response.body.createdAt);
      console.log(new Date().toISOString);
    });
  });
});
