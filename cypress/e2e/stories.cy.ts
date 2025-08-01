
describe('Stories', () => {
  it('should allow a user to submit a new story', () => {
    cy.visit('/');

    // Navigate to the new story page
    cy.get('[data-cy="share-story-button"]').click();

    // Fill out the form
    cy.get('#title').type('My New Story');
    cy.get('#category').select('growth');
    cy.get('#content').type('This is the content of my new story.');

    // Submit the form
    cy.get('button[type="submit"]').click();

    // Verify that the story was submitted successfully
    cy.contains('Thank you for sharing!', { timeout: 10000 }).should('be.visible');
  });
});
