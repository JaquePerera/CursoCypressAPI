/// <reference types="cypress" />

describe("Alteração de dispositivos", () => {
  //variáveis globais para armazenar o token e o ID do dispositivo criado
  var token = null;
  var bookingId = null;

  //importando os corpos dos arquivos de fixture
  const body_cadastro = require("../fixtures/cadastrar_device_sucesso.json");
  const body_put = require("../fixtures/alterar_device.json");
  const newbooking = require("../fixtures/booking.json");
  const newUser = require("../fixtures/newUser.json");

  //Realizando o login para obter o token de autenticação
  before("Login", () => {
    cy.request({
      method: "POST",
      url: "https://restful-booker.herokuapp.com/auth",
      body: newUser,
    }).then((response) => {
      token = response.body.token;
    });
  });

  //Criando uma reserva para depois realizar a alteração
  beforeEach("Create booking", () => {
    cy.request({
      method: "POST",
      url: "https://restful-booker.herokuapp.com/booking",
      body: newbooking,
    }).then((response) => {
      bookingId = response.body.bookingid;
    });
  });

  //Teste de alteração de reserva
  it("Alterar uma reserva existente", () => {
    cy.request({
      method: "PUT",
      url: `https://restful-booker.herokuapp.com/booking/${bookingId}`,
      body: newbooking,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Cookie: `token=${token}`,
      },
    }).then((response) => {
      expect(response.status).to.equal(200);
    });
  });

  //Teste de alteração de dispositivo
  it("Alterar um dispositivo existente", () => {
    cy.request({
      method: "POST",
      url: "/objects/",
      failOnStatusCode: false,
      body: body_cadastro,
    }).as("postDeviceResult");

    //pegando o result do cadastro para obter o ID do dispositivo criado
    // e usar no delete
    cy.get("@postDeviceResult").then((postresponse) => {
      expect(postresponse.status).to.equal(200);
      expect(postresponse.body.name).to.equal(body_cadastro.name);

      cy.request({
        method: "PUT",
        url: `/objects/${postresponse.body.id}`,
        failOnStatusCode: false,
        body: body_put,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Cookie: `token=${token}`,
        },
      }).as("PutDeviceResult");

      //validações
      cy.get("@PutDeviceResult").then((putResponse) => {
        expect(putResponse.status).to.equal(200);
        expect(putResponse.body.name).to.equal(body_put.name);
      });
    });
    console.log("Executou todos os testes " + token);
  });
});
