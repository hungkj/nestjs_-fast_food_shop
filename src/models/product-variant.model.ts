import { Column, Model, DataType, HasMany, ForeignKey, BelongsTo, Table } from 'sequelize-typescript';
import { Product, OrderItem, CartItem } from './index';
export enum Size {
    NHO = '13cm',
    VUA = '23cm',
    LON = '33cm',

}
export enum Type {
    MONG = 'Mỏng',
    VUA = 'Bình Thường',
    DAY = 'Dày',
}
@Table
export class ProductVariant extends Model<ProductVariant> {
    @Column({ allowNull: false, type: DataType.STRING })
    name: string;

    @Column({ allowNull: false, type: DataType.ENUM(...Object.values(Size)) })
    size: Size;

    @Column({ allowNull: false, type: DataType.ENUM(...Object.values(Type)) })
    type: Type;

    @Column({ allowNull: true, type: DataType.TEXT })
    description: string;

    @Column({ defaultValue: 0, type: DataType.INTEGER })
    modifiedPrice: number;

    @Column({ defaultValue: true, type: DataType.BOOLEAN })
    isActive: boolean;

    //relations
    @ForeignKey(() => Product)
    @Column({ allowNull: false, type: DataType.INTEGER })
    ProductId: number;

    @BelongsTo(() => Product)
    product: Product;

    //relation with Order_item
    @HasMany(() => OrderItem)
    orderItems: OrderItem[];

    @HasMany(() => CartItem)
    items: CartItem[];

} 