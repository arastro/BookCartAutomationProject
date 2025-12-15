import { test, expect } from "@playwright/test";
import bookcartInfo from "../../test-data/services/bookcartServices.json";
import { logger } from "../../utils/logger";


const { BASE_URL, LOGIN, ADD_TO_CART } = bookcartInfo;
const tokenSesion = {
  token: "",
};


test.describe.serial("BookCart API", () => {
  test("POST Login -> guardar token", { tag: ['@api', '@integration', '@smoke'] }, async ({ request }) => {
    
    const res = await request.post(`${BASE_URL}${LOGIN.endpoint}`, {
      headers: { "Content-Type": "application/json" },
      data: LOGIN.requestBody,
    });

    expect(res.status()).toBe(LOGIN.expectedStatus);
    const body = await res.json();
    expect(body.token).toBeTruthy();
    tokenSesion.token = body.token;

    logger.info(`[Precondition OK] User is authenticated -> Login status: ${res.status()}`);
    logger.info(`[Precondition OK] A valid authorization token is available -> token: ${tokenSesion.token}`);
  });

  test("TC-05 – Add a book to the cart using a valid API request", { tag: ['@api', '@integration', '@regression'] }, async ({ request }) => {
    
    logger.warn('▶️ TC-05: Add a book to the cart using a valid API request');
    expect(tokenSesion.token).toBeTruthy();

    logger.info(`[Precondition OK] User is authenticated`);
    logger.info(`[Precondition OK] A valid authorization token is available -> token: ${tokenSesion.token}`);

    
    const url = `${BASE_URL}${ADD_TO_CART.endpoint}/${ADD_TO_CART.userId}/${ADD_TO_CART.bookId}`;
    const res = await request.post(url, {
      headers: { Authorization: `Bearer ${tokenSesion.token}` },
    });

    logger.info(`[Step OK] POST AddToCart sent -> url: ${url} | Authorization: Bearer <token> | bookId: ${ADD_TO_CART.bookId} | userId: ${ADD_TO_CART.userId}`);

    
    expect(ADD_TO_CART.expectedStatus).toContain(res.status());
    logger.info(`[Expected OK] Successful status code -> received: ${res.status()} (expected: ${ADD_TO_CART.expectedStatus.join(" or ")})`);
    const body = await res.json();
    expect(Array.isArray(body)).toBe(true);

    let itemFound: any = null;

    for (const item of body) {
      if (item && item.book && item.book.bookId === ADD_TO_CART.bookId) {
        itemFound = item;
        break;
      }
    }

    expect(itemFound).toBeTruthy();
    expect(itemFound.book.bookId).toBe(ADD_TO_CART.bookId);
    expect(itemFound.quantity).toBeGreaterThan(0);

    logger.info(`[Expected OK] Book added to cart -> bookId: ${itemFound.book.bookId} | title: ${itemFound.book.title} | quantity: ${itemFound.quantity}`);
  });
});