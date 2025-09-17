import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { OrderStatus } from '../schemas/order-status.schema';
import { WebhookLog } from '../schemas/webhook-log.schema';
import { Model } from 'mongoose';

@Injectable()
export class WebhookService {
  constructor(
    @InjectModel(OrderStatus.name) private orderStatusModel: Model<OrderStatus>,
    @InjectModel(WebhookLog.name) private webhookLogModel: Model<WebhookLog>,
  ) {}

  async handleWebhook(payload: any) {
    // Log webhook
    await this.webhookLogModel.create({ payload, receivedAt: new Date() });

    const info = payload.order_info;
    if (!info) return { message: 'No order_info' };

    // Update order status
    await this.orderStatusModel.findOneAndUpdate(
      { collect_id: info.order_id },
      {
        order_amount: info.order_amount,
        transaction_amount: info.transaction_amount,
        payment_mode: info.payment_mode,
        payment_details: info.payemnt_details,
        bank_reference: info.bank_reference,
        payment_message: info.Payment_message,
        status: info.status,
        error_message: info.error_message,
        payment_time: info.payment_time,
      },
      { new: true },
    );
    return { message: 'Order status updated' };
  }
}