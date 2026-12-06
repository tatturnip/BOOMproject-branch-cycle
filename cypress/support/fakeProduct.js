
import { faker } from '@faker-js/faker';

export function generateFakeProduct() {
  return {
    name: faker.commerce.productName(),
    price: Number(faker.commerce.price({
      min: 1,
      max: 100,
      dec: 2
    })),
    inventory: faker.number.int({
      min: 1,
      max: 100
    })
  };
}
