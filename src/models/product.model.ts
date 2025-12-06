import { Column, Model, DataType, ForeignKey, BelongsTo, HasMany, Table, BeforeValidate } from 'sequelize-typescript';
import { ProductVariant, ProductIngredient, OrderItem, CartItem, Category, Review } from './index';
@Table
export class Product extends Model<Product> {
    @Column({ allowNull: false, type: DataType.STRING })
    name: string;

    @Column({ allowNull: true, type: DataType.TEXT })
    description: string;

    @Column({ allowNull: false, type: DataType.INTEGER })
    basePrice: number;

    @Column({ allowNull: false, type: DataType.STRING })
    imageUrl: string;

    @Column({ allowNull: false, unique: true, type: DataType.STRING })
    slug: string;

    @Column({ defaultValue: true, type: DataType.BOOLEAN })
    isActive: boolean;

    @Column({ defaultValue: false, type: DataType.BOOLEAN })
    isFeatured: boolean;

    //virtual column for total price calculated in service
    @Column({ type: DataType.VIRTUAL(DataType.INTEGER) })
    variantPrice: number;

    //relations
    @ForeignKey(() => Category)
    @Column({ allowNull: false, type: DataType.INTEGER })
    CategoryId: number;
    @BelongsTo(() => Category)
    category: Category;

    //relation with product variant
    @HasMany(() => ProductVariant)
    productvariants: ProductVariant[];

    //relation with product_ingredient
    @HasMany(() => ProductIngredient)
    productingredients: ProductIngredient[];

    //relation with Order_item
    @HasMany(() => OrderItem)
    orderItems: OrderItem[];

    @HasMany(() => CartItem)
    items: CartItem[];

    @HasMany(() => Review)
    reviews: Review[];




}