import { test, expect } from "@playwright/test";
import bookcartInfo from "../../test-data/services/bookcartServices.json";
import { logger } from "../../utils/logger";


const { BASE_URL, LOGIN, ADD_TO_CART_INVALID_BOOKID } = bookcartInfo;
const tokenSesion = {
  token: "",
};

test.describe.serial("BookCart API - TC-06 Negative", () => {
  test("Preconditions - Login y token disponible", { tag: ['@api', '@integration'] }, async ({ request }) => {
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

  test("TC-06 – Add a book to the cart using an invalid bookId", { tag: ['@api', '@integration', '@regression'] }, async ({ request }) => {
    
    logger.warn('▶️ TC-06: Add a book to the cart using an invalid bookId');
    expect(tokenSesion.token).toBeTruthy();

    const url = `${BASE_URL}${ADD_TO_CART_INVALID_BOOKID.endpoint}/${ADD_TO_CART_INVALID_BOOKID.userId}/${ADD_TO_CART_INVALID_BOOKID.invalidBookId}`;
    const res = await request.post(url, {
      headers: { Authorization: `Bearer ${tokenSesion.token}` },
    });

    logger.info(`[Step OK] POST AddToCart sent (invalid bookId) -> url: ${url} | userId: ${ADD_TO_CART_INVALID_BOOKID.userId} | invalidBookId: ${ADD_TO_CART_INVALID_BOOKID.invalidBookId}`);

    
    expect(ADD_TO_CART_INVALID_BOOKID.expectedStatus).toContain(res.status());
    logger.info(`[Expected OK] Error status code received -> received: ${res.status()} (expected: ${ADD_TO_CART_INVALID_BOOKID.expectedStatus.join(" or ")})`);

    
    let responseJson: any = null;
    let responseText = "";

    try {
      responseJson = await res.json();
    } catch {
      responseText = await res.text();
    }

    if (Array.isArray(responseJson)) {
      let foundInvalid = false;

      for (const item of responseJson) {
        if (item && item.book && item.book.bookId === ADD_TO_CART_INVALID_BOOKID.invalidBookId) {
          foundInvalid = true;
          break;
        }
      }

      expect(foundInvalid).toBe(false);
      logger.info(`[Expected OK] Book not added to cart -> invalidBookId not present in response array: ${ADD_TO_CART_INVALID_BOOKID.invalidBookId}`);
    } else {
      logger.info(`[Expected OK] Book not added to cart -> API returned error payload (no cart item created). Payload: ${
        responseJson ? JSON.stringify(responseJson) : responseText
      }`);
    }
  });
});
