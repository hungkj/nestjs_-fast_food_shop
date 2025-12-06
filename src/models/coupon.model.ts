import { Column, Model, DataType, HasMany, Table } from 'sequelize-typescript';
import { CouponUser } from './index';

export enum CouponType {
    FIXED = 'fixed',
    PERCENTAGE = 'percentage'
}
@Table
export class Coupon extends Model<Coupon> {
    @Column({ type: DataType.STRING, allowNull: false, unique: true })
    code: string;

    @Column({ type: DataType.STRING, allowNull: false })
    name: string;

    @Column({ type: DataType.TEXT })
    description: string;

    @Column({ type: DataType.ENUM(...Object.values(CouponType)), allowNull: false })
    type: string;

    @Column({ type: DataType.INTEGER, allowNull: false })
    value: number;

    @Column({ type: DataType.INTEGER, defaultValue: 0 })
    minOrderAmount: number;

    @Column({ type: DataType.INTEGER, allowNull: false })
    maxUses: number;

    @Column({ type: DataType.INTEGER, defaultValue: 0 })
    currentUses: number;

    @Column({ type: DataType.DATE, allowNull: false })
    validFrom: Date;

    @Column({ type: DataType.DATE, allowNull: false })
    validTo: Date;

    @Column({ type: DataType.BOOLEAN, defaultValue: true })
    isActive: boolean;

    @HasMany(() => CouponUser)
    couponUsers: CouponUser[];
}