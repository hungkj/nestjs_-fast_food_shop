import { Column, Model, DataType, ForeignKey, BelongsTo, Table } from 'sequelize-typescript';
import { Product, Ingredient } from './index';
@Table
export class ProductIngredient extends Model<ProductIngredient> {
    @Column({ defaultValue: false, type: DataType.BOOLEAN })
    isDefault: boolean;

    @Column({ defaultValue: 1, type: DataType.INTEGER })
    quantity: number;

    //relations
    @ForeignKey(() => Product)
    @Column({ allowNull: false, type: DataType.INTEGER })
    ProductId: number;


    @ForeignKey(() => Ingredient)
    @Column({ allowNull: false, type: DataType.INTEGER })
    IngredientId: number;

    @BelongsTo(() => Product)
    product: Product;

    @BelongsTo(() => Ingredient)
    ingredient: Ingredient;

}