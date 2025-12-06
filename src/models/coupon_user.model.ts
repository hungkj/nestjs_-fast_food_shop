import { Column, Model, DataType, ForeignKey, BelongsTo, Table } from 'sequelize-typescript';
import { Coupon, User } from './index';

@Table
export class CouponUser extends Model<CouponUser> {
    @Column({ type: DataType.BOOLEAN, defaultValue: false })
    isUsed: boolean;

    @Column({ type: DataType.DATE, allowNull: true })
    usedAt: Date;

    @ForeignKey(() => User)
    @Column({ type: DataType.INTEGER, allowNull: false })
    userId: number;

    @ForeignKey(() => Coupon)
    @Column({ type: DataType.INTEGER, allowNull: false })
    couponId: number;

    @BelongsTo(() => User)
    user: User;

    @BelongsTo(() => Coupon)
    coupon: Coupon;
}