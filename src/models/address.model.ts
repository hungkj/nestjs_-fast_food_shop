import { Column, Model, DataType, HasMany, ForeignKey, BelongsTo, Table } from 'sequelize-typescript';
import { User, Order } from './index';

@Table
export class Address extends Model<Address> {
    @Column({ allowNull: true, type: DataType.STRING })
    street: string;

    @Column({ allowNull: false, type: DataType.STRING })
    city: string;

    @Column({ allowNull: false, type: DataType.STRING })
    district: string;

    @Column({ allowNull: false, type: DataType.FLOAT })
    longtitude: number;

    @Column({ allowNull: false, type: DataType.FLOAT })
    latitude: number;

    @Column({ defaultValue: false, type: DataType.BOOLEAN })
    isDefault: boolean;

    //relation with user
    @ForeignKey(() => User)
    @Column({ allowNull: false, type: DataType.INTEGER })
    userId: number;
    @BelongsTo(() => User)
    user: User;

    //relation with Order
    @HasMany(() => Order)
    orders: Order[];



}