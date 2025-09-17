import { Controller, Get, Query, Param } from '@nestjs/common';
import { TransactionService } from './transaction.service';

@Controller('transactions')
export class TransactionController {
  constructor(private transactionService: TransactionService) {}

  @Get()
  async getAll(@Query() query: any) {
    return this.transactionService.getTransactions(query);
  }

  @Get('school/:schoolId')
  async getBySchool(@Param('schoolId') schoolId: string) {
    return this.transactionService.getTransactionsBySchool(schoolId);
  }

  @Get('/status/:custom_order_id')
  async getStatus(@Param('custom_order_id') custom_order_id: string) {
    return this.transactionService.getTransactionStatus(custom_order_id);
  }
}