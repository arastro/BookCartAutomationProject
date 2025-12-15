import { test, expect } from '../../fixtures/master-fixture';
import { CartPage } from '../../pages/CartPage';
import { logger } from '../../utils/logger';
import type { OrderSummary } from '../../pages/CheckoutPage';
import bookcartInfo from '../../test-data/services/bookcartServices.json';

const { BASE_URL, LOGIN } = bookcartInfo;

test.describe('Books categories', () => {
    test('TC10: Complete purchase flow and validate order with backend', { tag: ['@ui', '@api', '@integration', '@regression'] }, async ({
        homePage,
        loginPage,
        checkoutPage,
        orderConfirmationPage,
        cartPage,
        navigateToApp,
        page
    }) => {
        logger.warn('▶️ TC-10: E2E Purchase and Backend Validation');
        const shippingInfo = {
            name: 'test',
            addressLine1: 'test',
            addressLine2: 'test',
            pincode: '123456',
            state: 'test'
        };

        await homePage.clickLoginButton();
        await loginPage.login('idflorez', 'SecurePass123');
        await homePage.clickAddToCartButton();
        await homePage.clickShoppingCartButton();
        await cartPage.clickCheckoutButton();
        
        const expectedOrder: OrderSummary = await checkoutPage.captureOrderSummary();
        logger.info(`Expected order captured with ${expectedOrder.items.length} items`);
        
        await checkoutPage.fillShippingInformation(shippingInfo);
        await checkoutPage.clickPlaceOrder();

        let orderId = await orderConfirmationPage.getFirstOrderId();
        orderId = orderId.trim();
        logger.info(`Order created with ID: ${orderId}`);

        const loginRes = await page.request.post(`${BASE_URL}${LOGIN.endpoint}`, {
            headers: { 'Content-Type': 'application/json' },
            data: { username: 'idflorez', password: 'SecurePass123' }
        });
        const loginBody = await loginRes.json();
        const token = loginBody.token;
        const userId = loginBody.userDetails.userId;
        logger.info(`Logged in as user ${userId}, obtained token`);

        const response = await page.request.get(`${BASE_URL}/api/Order/${userId}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        expect(response.ok()).toBeTruthy();
        
        const allOrders = await response.json();
        logger.info(`Backend returned ${allOrders.length} orders for user ${userId}`);

        const actualOrder = allOrders.find((order: any) => order.orderId === orderId);
        expect(actualOrder).toBeTruthy();
        logger.info(`Found order ${orderId} in backend response`);
        logger.info(`Backend order details: ${JSON.stringify(actualOrder)}`);

        expect(actualOrder.orderDetails?.length).toBe(expectedOrder.items.length);
        
        expectedOrder.items.forEach((expectedItem, index) => {
            const actualItem = actualOrder.orderDetails[index];
            expect(actualItem.book.title).toBe(expectedItem.title);
            expect(actualItem.quantity).toBe(expectedItem.quantity);
            expect(actualItem.book.price).toBeCloseTo(expectedItem.price, 2);
        });
        
        expect(actualOrder.cartTotal).toBeCloseTo(expectedOrder.grandTotal, 2);
        logger.info('✅ Order validation with backend completed successfully');
    });

});

