
import { generateFakeProduct } from '../support/fakeProduct.js';

describe('Products list', () => {

  // Test Case 1: Display existing products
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

  // Test Case 2: Create a new product
  it('creates a product successfully', () => {
    const product = generateFakeProduct();

    cy.visit('http://localhost:5173');

    cy.get('#new-product-button').click();

    cy.get('#product-name').type(product.name);
    cy.get('#product-price').clear().type(product.price.toFixed(2));
    cy.get('#product-inventory').clear().type(String(product.inventory));

    cy.get('#product-form').submit();

    cy.contains('Product Created').should('be.visible');

    cy.get('#return-link')
      .should('be.visible')
      .and('have.attr', 'href', '/');

    cy.get('body').should('contain.text', product.name);
    cy.get('body').should('contain.text', `$${product.price.toFixed(2)}`);
    cy.get('body').should('contain.text', `Inventory: ${product.inventory}`);
  });

});
