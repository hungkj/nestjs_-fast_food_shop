import { Column, Model, DataType, ForeignKey, BelongsTo, Table } from 'sequelize-typescript';
import { OrderItem, Ingredient } from './index';

@Table
export class OrderItemIngredient extends Model<OrderItemIngredient> {
    @ForeignKey(() => OrderItem)
    @Column({ type: DataType.INTEGER, allowNull: false })
    orderItemId: number;

    @ForeignKey(() => Ingredient)
    @Column({ type: DataType.INTEGER, allowNull: false })
    ingredientId: number;

    @Column({ type: DataType.INTEGER, defaultValue: 1 })
    quantity: number;

    @BelongsTo(() => OrderItem)
    orderItem: OrderItem;

    @BelongsTo(() => Ingredient)
    ingredient: Ingredient;
}