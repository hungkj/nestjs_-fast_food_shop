import { Column, Model, DataType, HasMany, ForeignKey, BelongsTo, Table } from 'sequelize-typescript';
import { User, Address, OrderItem, Review } from './index'
export enum OrderStatus {
    DANGCHO = 'dang cho',
    DAXACNHAN = 'da xac nhan',
    DANGCHUANBI = 'dang chuan bi',
    DANGGIAO = 'dang giao',
    DAGIAO = 'da giao',
    DAHUY = 'da huy',

}

export enum PaymentMethod {
    THANHTOANKHIGIAO = ' thanh toan khi giao hang',
    THANHTOANONLINE = 'thanh toan online'
}

export enum PaymentStatus {
    DANGCHO = 'dang cho',
    DATHANHTOAN = 'da thanh toan',
    TTTHATBAI = 'thanh toan that bai',
    HOANTIEN = 'hoan tien',


}
@Table
export class Order extends Model<Order> {
    @Column({ allowNull: false, unique: true, type: DataType.STRING })
    orderNumber: string

    @Column({ allowNull: false, type: DataType.ENUM(...Object.values(OrderStatus)) })
    orderStatus: OrderStatus

    @Column({ allowNull: false, type: DataType.ENUM(...Object.values(PaymentMethod)) })
    paymentMethod: PaymentMethod

    @Column({ allowNull: false, type: DataType.ENUM(...Object.values(PaymentStatus)) })
    paymentStatus: PaymentStatus

    @Column({ allowNull: false, type: DataType.INTEGER })
    subTotal: number

    @Column({ defaultValue: 0, type: DataType.INTEGER })
    deliveryFee: number

    @Column({ defaultValue: 0, type: DataType.INTEGER })
    discount: number

    @Column({ allowNull: false, type: DataType.INTEGER })
    TotalPrice: number

    @Column({ allowNull: true, type: DataType.TEXT })
    notes: string

    //relations
    @ForeignKey(() => User)
    @Column({ allowNull: false, type: DataType.INTEGER })
    userId: number;
    @BelongsTo(() => User)
    user: User;

    @ForeignKey(() => Address)
    @Column({ allowNull: false, type: DataType.INTEGER })
    addressId: number;
    @BelongsTo(() => Address)
    address: Address;


    @HasMany(() => OrderItem)
    orderItems: OrderItem[];

    @HasMany(() => Review)
    reviews: Review[];
}
