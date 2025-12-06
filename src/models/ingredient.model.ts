import { Column, Model, DataType, HasMany, BelongsTo, ForeignKey, Table } from 'sequelize-typescript';
import { Category, ProductIngredient, OrderItemIngredient, CartItemIngredient } from './index';
@Table
export class Ingredient extends Model<Ingredient> {
    @Column({ allowNull: false, type: DataType.STRING })
    name: string;

    @Column({ allowNull: false, type: DataType.STRING })
    imageUrl: string;

    @Column({ type: DataType.TEXT })
    description: string;

    @Column({ defaultValue: 0, type: DataType.INTEGER })
    price: number;

    @Column({ defaultValue: true, type: DataType.BOOLEAN })
    isActive: boolean;

    @Column({ defaultValue: false, type: DataType.BOOLEAN })
    isRequired: boolean;

    //relation
    @ForeignKey(() => Category)
    @Column({ allowNull: false, type: DataType.INTEGER })
    CategoryId: number;
    @BelongsTo(() => Category)
    category: Category;

    //relations with product_ingredient
    @HasMany(() => ProductIngredient)
    productingredients: ProductIngredient[];

    //relation with order_item_ingredient
    @HasMany(() => OrderItemIngredient)
    orderItemIngredients: OrderItemIngredient[];

    @HasMany(() => CartItemIngredient)
    ingredients: CartItemIngredient[];

}