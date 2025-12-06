import { Column, Model, DataType, ForeignKey, BelongsTo, Table } from 'sequelize-typescript';
import { User, Product, Order } from './index';

@Table
export class Review extends Model<Review> {
    @Column({
        type: DataType.INTEGER, allowNull: false, validate: {
            min: 1,
            max: 5,
        },
    })
    rating: number;

    @Column({ type: DataType.TEXT, allowNull: true })
    comment: string;

    @ForeignKey(() => User)
    @Column({ type: DataType.INTEGER, allowNull: false })
    userId: number;

    @ForeignKey(() => Product)
    @Column({ type: DataType.INTEGER, allowNull: false })
    productId: number;

    @ForeignKey(() => Order)
    @Column({ type: DataType.INTEGER, allowNull: false })
    orderId: number;

    @BelongsTo(() => User)
    user: User;

    @BelongsTo(() => Product)
    product: Product;

    @BelongsTo(() => Order)
    order: Order;
}