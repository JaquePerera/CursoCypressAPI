/// <reference types="cypress" />

describe("Exclusão de dispositivos", () => {
  it("Deletar um dispositivo que não existe", () => {
    const device_id = 9999; // ID que não existe na base
    cy.deletarDevice(device_id).then((deleteResponse) => {
      expect(deleteResponse.status).to.equal(404);
      expect(deleteResponse.body.error).to.equal(
        `Object with id = ${device_id} doesn't exist.`,
      );
    });
  });

  it("Excluir um dispositivo existente", () => {
    const body = {
      name: "Celular da QAZANDO",
      data: {
        year: 2019,
        price: 1849.99,
        "CPU model": "Intel Core i9",
        "Hard disk size": "1 TB",
      },
    };
    //pegando o result do cadastro para obter o ID do dispositivo criado
    // e usar no delete
    cy.cadastrarDevice(body).then((response) => {
      expect(response.status).to.equal(200);

      cy.deletarDevice(response.body.id).then((deleteResponse) => {
        expect(deleteResponse.status).to.equal(200);
        expect(deleteResponse.body.message).to.equal(
          `Object with id = ${response.body.id} has been deleted.`,
        );
      });
    });
  });
});
