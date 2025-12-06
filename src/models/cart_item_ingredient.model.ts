import { Column, Model, DataType, ForeignKey, BelongsTo, Table } from 'sequelize-typescript';
import { CartItem, Ingredient } from './index';
@Table
export class CartItemIngredient extends Model<CartItemIngredient> {
    @ForeignKey(() => CartItem)
    @Column({ type: DataType.INTEGER, allowNull: false })
    cartItemId: number;

    @ForeignKey(() => Ingredient)
    @Column({ type: DataType.INTEGER, allowNull: false })
    ingredientId: number;

    @Column({ type: DataType.INTEGER, defaultValue: 1 })
    quantity: number;

    @BelongsTo(() => CartItem)
    cartItem: CartItem;

    @BelongsTo(() => Ingredient)
    ingredient: Ingredient;
}