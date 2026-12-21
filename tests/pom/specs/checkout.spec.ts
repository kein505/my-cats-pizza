import { authorizedTest as test } from '../../fixtures/app.fixture';

test('Authorized user sees validation error for empty required address fiels', async ({
  checkoutPage,
  homePage,
}) => {
  await homePage.open();
  await homePage.addFirstCatToCart();
  await homePage.goToCheckoutFromCart();
  await checkoutPage.submitWithoutAdress();
  await checkoutPage.assertValidationError('Пожалуйста, заполните обязательные поля адреса.');
});
