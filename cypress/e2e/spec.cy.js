
describe('Products list', () => {
  it('displays seeded products with price and inventory', () => {
    cy.visit('http://localhost:5173');

    cy.get('h1').should('contain.text', 'Products:');

    cy.get('ul[name="products-list"]')
      .find('li')
      .should('have.length.at.least', 2);

    cy.contains('li', 'Blue Backpack - $29.99 - Inventory: 12')
      .should('be.visible');

    cy.contains('li', 'Wireless Mouse - $19.99 - Inventory: 8')
      .should('be.visible');
  });
});
