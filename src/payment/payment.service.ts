import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Order } from '../schemas/order.schema';
import { OrderStatus } from '../schemas/order-status.schema';
import { Model } from 'mongoose';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class PaymentService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<Order>,
    @InjectModel(OrderStatus.name) private orderStatusModel: Model<OrderStatus>,
    private config: ConfigService,
  ) {}

  async createPayment(body: any, user: any) {
    // Validate input as needed
    const { school_id, trustee_id, student_info, gateway_name, order_amount } = body;
    if (!school_id || !student_info || !order_amount) throw new BadRequestException('Missing fields');

    // Create order
    const custom_order_id = `ORD-${Date.now()}`;
    const order = await this.orderModel.create({
      school_id,
      trustee_id,
      student_info,
      gateway_name,
      custom_order_id,
    });

    // Prepare payload for payment API
    const payload = {
      orderId: order._id,
      amount: order_amount,
      school_id,
      custom_order_id,
      // ...other fields as required by payment API
    };

    // Sign payload if required
    const apiKey = this.config.get('PAYMENT_API_KEY');
    const pgKey = this.config.get('PG_KEY');
    const jwtPayload = jwt.sign(payload, apiKey);

    // Call payment API (mocked here)
    // Replace with actual API call as per docs
    // const response = await axios.post('https://payment-api-url', { ...payload, jwt: jwtPayload }, { headers: { 'x-api-key': apiKey } });
    // const paymentPageUrl = response.data.payment_url;

    // For demo, mock payment page URL
    const paymentPageUrl = `https://payment-gateway.com/pay/${order._id}`;

    // Save order status
    await this.orderStatusModel.create({
      collect_id: order._id,
      order_amount,
      status: 'pending',
      payment_time: new Date(),
    });

    return { paymentPageUrl, custom_order_id };
  }
}