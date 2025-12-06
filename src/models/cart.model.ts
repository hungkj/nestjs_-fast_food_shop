import { Column, Model, ForeignKey, HasMany, DataType, BelongsTo, Table } from 'sequelize-typescript';
import { User, CartItem } from './index';

@Table
export class Cart extends Model<Cart> {
    @ForeignKey(() => User)
    @Column({ type: DataType.INTEGER, allowNull: true })
    userId: number;

    @BelongsTo(() => User)
    user: User;

    @HasMany(() => CartItem)
    items: CartItem[];


}