import { Column, Model, DataType, HasMany, Table, HasOne } from 'sequelize-typescript';
import { Address, Order, Cart, CouponUser, Review } from './index';
export enum UserRole {
    ADMIN = 'admin',
    CUSTOMER = 'customer',
}
@Table
export class User extends Model<User> {
    getUserWithoutPassword() {
      throw new Error('Method not implemented.');
    }


    @Column({ unique: true, allowNull: false, type: DataType.STRING })
    email: string;

    @Column({ allowNull: false, type: DataType.STRING })
    password: string;

    @Column({ allowNull: false, type: DataType.STRING })
    name: string;

    @Column({ allowNull: true, type: DataType.STRING })
    avatar: string;

    @Column({ allowNull: true, type: DataType.STRING })
    phone: string;

    @Column({ allowNull: false, defaultValue: UserRole.CUSTOMER, type: DataType.ENUM(...Object.values(UserRole)) })
    role: UserRole;

    @Column({ allowNull: true, type: DataType.STRING })
    provider: string;

    //relations
    @HasMany(() => Address)
    addresses: Address[];

    @HasMany(() => Order)
    orders: Order[];

    @HasOne(() => Cart)
    cart: Cart[];

    @HasMany(() => CouponUser)
    couponUsers: CouponUser[];

    @HasMany(() => Review)
    reviews: Review[];

    //method
    

}