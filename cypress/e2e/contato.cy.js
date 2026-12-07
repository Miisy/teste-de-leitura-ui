describe('Funcionalidade: Contato', () => {

  beforeEach(() => {
    cy.visit('/index.html');
  });

  it('Deve preencher formulário de contato com sucesso', () => {
    cy.get('#name').type('Thamires Silva');
    cy.get('#email').type('thami@teste.com');
    cy.get('#subject').select('Parcerias')
    cy.get('#message').type('lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.');
    cy.get('#btn-submit').click();
    cy.contains('Contato enviado com sucesso!').should('be.visible');
  });
  it('Deve enviar a mensagem de erro ao enviar sem preencher o nome', () => {

    cy.get('#name').clear();
    cy.get('#email').type('thami@teste.com');
    cy.get('#subject').select('Parcerias')
    cy.get('#message').type('lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.');
    cy.get('#btn-submit').click();
    cy.contains('Por favor, preencha o campo Nome').should('be.visible');
  });
    it('Deve enviar a mensagem de erro ao enviar sem preencher o e-mail', () => {
    cy.get('#name').type('Thamires Silva');
    cy.get('#email').clear();
    cy.get('#subject').select('Parcerias')
    cy.get('#message').type('lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.');
    cy.get('#btn-submit').click();
    cy.get('#alert-container').should('contain.text', 'Por favor, preencha o campo E-mail');
    });

    it('Deve enviar a mensagem de erro ao enviar sem preencher o assunto', () => {
    cy.get('#name').type('Thamires Silva');
    cy.get('#email').type('thami@teste.com');
    cy.get('#subject').select('Selecione o assunto...');
    cy.get('#message').type('lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.');
    cy.get('#btn-submit').click();
    cy.get('#alert-container').should('contain.text', 'Por favor, selecione o Assunto.')  ;
    });

    it('Deve enviar a mensagem de erro ao enviar sem preencher a mensagem', () => {
    cy.get('#name').type('Thamires Silva');
    cy.get('#email').type('thami@teste.com');
    cy.get('#subject').select('Parcerias')
    cy.get('#message').clear();
    cy.get('#btn-submit').click();
    cy.get('#alert-container').should('contain.text', 'Por favor, escreva sua Mensagem');
});
});