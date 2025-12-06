import { Column, Model, DataType, ForeignKey, BelongsTo, HasMany, Table } from 'sequelize-typescript';
import { Cart, Product, ProductVariant, CartItemIngredient } from './index';

@Table
export class CartItem extends Model<CartItem> {
    @Column({ type: DataType.INTEGER, defaultValue: 1 })
    quantity: number;

    @ForeignKey(() => Cart)
    @Column({ type: DataType.INTEGER, allowNull: false })
    cartId: number;

    @ForeignKey(() => Product)
    @Column({ type: DataType.INTEGER, allowNull: false })
    productId: number;

    @ForeignKey(() => ProductVariant)
    @Column({ type: DataType.INTEGER, allowNull: true })
    variantId: number;

    @BelongsTo(() => Cart)
    cart: Cart;

    @BelongsTo(() => Product)
    product: Product;

    @BelongsTo(() => ProductVariant)
    variant: ProductVariant;

    @HasMany(() => CartItemIngredient)
    ingredients: CartItemIngredient[];
}