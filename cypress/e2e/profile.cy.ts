
describe('Profile', () => {
  it('should allow a user to edit their profile', () => {
    cy.visit('/');

    // Log in
    cy.get('a.cta-button').contains('Login').click();
    cy.get('#loginEmail').type('test@example.com');
    cy.get('#loginPassword').type('password');
    cy.get('#loginModal button[type="submit"]').click();

    // Wait for the login to complete and the modal to close
    cy.contains('Logout').should('be.visible');

    // Navigate to the profile page
    cy.contains('Profile').click();

    // Edit the profile
    cy.contains('Edit Profile').click();
    cy.get('#name').clear().type('Jane Doe');
    cy.get('#email').clear().type('jane.doe@example.com');
    cy.get('#goals').clear().type('My new goals');
    cy.contains('Save').click();

    // Verify that the profile was updated
    cy.contains('Jane Doe').should('be.visible');
    cy.contains('jane.doe@example.com').should('be.visible');
    cy.contains('My new goals').should('be.visible');
  });
});
