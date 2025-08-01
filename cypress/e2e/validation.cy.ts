
describe('Form Validation', () => {
  it('should display validation errors for the join community form', () => {
    cy.visit('/');

    // Open the join community modal
    cy.get('a.cta-button').contains('Join Community').click();
    cy.get('#joinModal').should('be.visible');

    // Submit the form with empty fields
    cy.get('#joinModal button[type="submit"]').click();

    // Verify that the validation errors are displayed
    cy.get('.error-message').should('be.visible');
  });

  it('should display validation errors for the share story form', () => {
    cy.visit('/');

    // Open the share story modal
    cy.get('.about-text a.cta-button').click();
    cy.get('#storyModal').should('be.visible');

    // Submit the form with empty fields
    cy.get('#storyModal button[type="submit"]').click();

    // Verify that the validation errors are displayed
    cy.get('.error-message').should('be.visible');
  });

  it('should display validation errors for the newsletter form', () => {
    cy.visit('/');

    // Submit the form with an invalid email address
    cy.get('.newsletter-input').type('invalid-email');
    cy.get('.newsletter-submit').click();

    // Verify that the validation error is displayed
    cy.get('.error-message').should('be.visible');
  });
});
