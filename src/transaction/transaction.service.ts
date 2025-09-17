import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Order } from '../schemas/order.schema';
import { OrderStatus } from '../schemas/order-status.schema';
import { Model, Types } from 'mongoose';

@Injectable()
export class TransactionService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<Order>,
    @InjectModel(OrderStatus.name) private orderStatusModel: Model<OrderStatus>,
  ) {}

  async getTransactions(query: any) {
    const { page = 1, limit = 10, sort = 'payment_time', order = 'desc', status, school_id } = query;
    const match: any = {};
    if (status) match['orderStatus.status'] = status;
    if (school_id) match['order.school_id'] = new Types.ObjectId(school_id);

    const pipeline = [
      {
        $lookup: {
          from: 'orderstatuses',
          localField: '_id',
          foreignField: 'collect_id',
          as: 'orderStatus',
        },
      },
      { $unwind: '$orderStatus' },
      { $match: match },
      {
        $project: {
          collect_id: '$_id',
          school_id: 1,
          gateway: '$gateway_name',
          order_amount: '$orderStatus.order_amount',
          transaction_amount: '$orderStatus.transaction_amount',
          status: '$orderStatus.status',
          custom_order_id: 1,
        },
      },
      { $sort: { [sort]: order === 'desc' ? -1 : 1 } },
      { $skip: (page - 1) * limit },
      { $limit: +limit },
    ];
    return this.orderModel.aggregate(pipeline);
  }

  async getTransactionsBySchool(schoolId: string) {
    return this.getTransactions({ school_id: schoolId });
  }

  async getTransactionStatus(custom_order_id: string) {
    const order = await this.orderModel.findOne({ custom_order_id });
    if (!order) return { status: 'not found' };
    const status = await this.orderStatusModel.findOne({ collect_id: order._id });
    return { status: status?.status || 'pending' };
  }
}