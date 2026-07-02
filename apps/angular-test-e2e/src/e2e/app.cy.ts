import { getGreeting } from '../support/app.po';

describe('angular-test-e2e', () => {
  beforeEach(() => cy.visit('/'));

  it('should display welcome message', () => {
    // Custom command example, see `../support/commands.ts` file
    cy.login(
      Cypress.env('TEST_USER_EMAIL') || 'test@example.com',
      Cypress.env('TEST_USER_PASSWORD') || ''
    );

    // Function helper example, see `../support/app.po.ts` file
    getGreeting().contains(/Welcome/);
  });
});
