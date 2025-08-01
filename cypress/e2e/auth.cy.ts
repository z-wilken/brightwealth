
describe('Authentication', () => {
  it('should allow a user to log in and out', () => {
    cy.visit('/');

    // Log in
    cy.get('a.cta-button').contains('Login').click();
    cy.get('#loginEmail').type('test@example.com');
    cy.get('#loginPassword').type('password');
    cy.get('#loginModal button[type="submit"]').click();

    // Verify that the user is logged in
    cy.contains('Logout').should('be.visible');
    cy.contains('Profile').should('be.visible');

    // Log out
    cy.contains('Logout').click();

    // Verify that the user is logged out
    cy.contains('Login').should('be.visible');
    cy.contains('Profile').should('not.exist');
  });
});
