import { Page, Locator } from '@playwright/test';
import { BasePage } from './base/BasePage';
import { logger } from '../utils/logger';

export interface ShippingInfo {
  name: string,
  addressLine1: string,
  addressLine2: string,
  pincode: string,
  state: string
}

export interface OrderSummaryItem {
  title: string;
  quantity: number;
  price: number;
  total: number;
}

export interface OrderSummary {
  items: OrderSummaryItem[];
  grandTotal: number;
}
export class CheckoutPage extends BasePage {
  readonly shippingAddressTitle: Locator;
  readonly nameInput: Locator;
  readonly addressLine1Input: Locator;
  readonly addressLine2Input: Locator;
  readonly pincodeInput: Locator;
  readonly stateInput: Locator;
  readonly placeOrderButton: Locator;
  readonly orderSummaryTable: Locator;
  readonly orderSummaryItems: Locator;
  readonly grandTotalAmount: Locator;

  constructor(page: Page) {
    super(page);
    this.shippingAddressTitle = page.locator('text=Shipping address');
    this.nameInput = page.getByRole('textbox', { name: 'Name' });
    this.addressLine1Input = page.getByRole('textbox', { name: 'Address Line 1' });
    this.addressLine2Input = page.getByRole('textbox', { name: 'Address Line 2' });
    this.pincodeInput = page.getByRole('textbox', { name: 'Pincode' });
    this.stateInput = page.getByRole('textbox', { name: 'State' });
    this.placeOrderButton = page.getByRole('button', { name: 'Place Order' });
    this.orderSummaryTable = page.locator('text=Order Summary').locator('..').locator('table');
    this.orderSummaryItems = this.orderSummaryTable.locator('tbody').first().locator('tr');
    this.grandTotalAmount = this.orderSummaryTable.locator('tfoot th').last();
  }

  async fillName(name: string): Promise<void> {
    logger.info(`Filling name: ${name}`);
    await this.fill(this.nameInput, name);
  }

  async fillAddressLine1(address: string): Promise<void> {
    logger.info(`Filling address line 1: ${address}`);
    await this.fill(this.addressLine1Input, address);
  }

  async fillAddressLine2(address: string): Promise<void> {
    logger.info(`Filling address line 2: ${address}`);
    await this.fill(this.addressLine2Input, address);
  }

  async fillPincode(pincode: string): Promise<void> {
    logger.info(`Filling pincode: ${pincode}`);
    await this.fill(this.pincodeInput, pincode);
  }

  async fillState(state: string): Promise<void> {
    logger.info(`Filling state: ${state}`);
    await this.fill(this.stateInput, state);
  }

  async fillShippingInformation(data: ShippingInfo): Promise<void> {
    logger.info('Filling complete shipping information');
    await this.fillName(data.name);
    await this.fillAddressLine1(data.addressLine1);
    await this.fillAddressLine2(data.addressLine2);
    await this.fillPincode(data.pincode);
    await this.fillState(data.state);
  }

  async clickPlaceOrder(): Promise<void> {
    logger.info('Clicking Place Order button');
    await this.click(this.placeOrderButton);
  }

  async captureOrderSummary(): Promise<OrderSummary> {
    logger.info('Capturing order summary before placing order');
    
    const items: OrderSummaryItem[] = [];
    const itemRows = await this.orderSummaryItems.all();
    
    for (const row of itemRows) {
      const cells = await row.locator('td').all();
      
      const title = await cells[0].textContent();
      const quantityText = await cells[1].textContent();
      const priceText = await cells[2].textContent();
      const totalText = await cells[3].textContent();
      
      items.push({
        title: title?.trim() || '',
        quantity: parseInt(quantityText?.trim() || '0'),
        price: parseFloat(priceText?.replace(/[^\d.]/g, '') || '0'),
        total: parseFloat(totalText?.replace(/[^\d.]/g, '') || '0')
      });
      
      logger.info(`Captured item: ${title?.trim()} - Qty: ${quantityText?.trim()} - Price: ${priceText?.trim()}`);
    }
    
    const grandTotalText = await this.grandTotalAmount.textContent();
    const grandTotal = parseFloat(grandTotalText?.replace(/[^\d.]/g, '') || '0');
    
    logger.info(`Order Summary captured - ${items.length} items, Grand Total: ₹${grandTotal}`);
    
    return {
      items,
      grandTotal
    };
  }

}
