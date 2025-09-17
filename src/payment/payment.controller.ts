import { Controller, Post, Body, Req } from '@nestjs/common';
import { PaymentService } from './payment.service';

@Controller('payment')
export class PaymentController {
  constructor(private paymentService: PaymentService) {}

  @Post('create-payment')
  async createPayment(@Body() body: any, @Req() req: any) {
    return this.paymentService.createPayment(body, req.user);
  }
}
