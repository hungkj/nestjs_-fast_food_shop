import { Column, Model, DataType, ForeignKey, BelongsTo, HasMany, Table } from 'sequelize-typescript';
import { Order, Product, ProductVariant, OrderItemIngredient } from './index'
@Table
export class OrderItem extends Model<OrderItem> {
    @ForeignKey(() => Order)
    @Column({ type: DataType.INTEGER, allowNull: false })
    orderId: number;

    @ForeignKey(() => Product)
    @Column({ type: DataType.INTEGER, allowNull: false })
    productId: number;

    @Column({ type: DataType.INTEGER, defaultValue: 1 })
    quantity: number;

    @ForeignKey(() => ProductVariant)
    @Column({ type: DataType.INTEGER, allowNull: true })
    productVariantId: number;

    @BelongsTo(() => Order)
    order: Order;

    @BelongsTo(() => Product)
    product: Product;

    @BelongsTo(() => ProductVariant)
    variant: ProductVariant;


    //relation with Order_item_ingredient
    @HasMany(() => OrderItemIngredient)
    orderItemIngredients: OrderItemIngredient[];
}