import { Dialect } from 'sequelize';
import { ConfigService } from "@nestjs/config";
import { SequelizeModuleOptions } from "@nestjs/sequelize";
import { User, Category, Product, Cart, Ingredient, OrderItem, Order, OrderItemIngredient, ProductVariant, ProductIngredient, Address, Coupon, CouponUser, Review, CartItem, CartItemIngredient, } from "@/models/index"
export const sequelizeConfig = (configService: ConfigService): SequelizeModuleOptions => ({


    database: configService.get<string>('DB_NAME'),
    host: configService.get<string>('DB_HOST'),
    port: configService.get<number>('DB_PORT') ? Number(configService.get<number>('DB_PORT')) : 5432,
    username: configService.get<string>('DB_USERNAME'),
    password: configService.get<string>('DB_PASSWORD'),
    dialect: (configService.get<string>('DB_DIALECT') ?? 'postgres') as Dialect,
    autoLoadModels: true,
    synchronize: true,
    models: [
        User,
        Category,
        Product,
        Cart,
        CartItem,
        CartItemIngredient,
        Ingredient,
        OrderItem,
        Order,
        OrderItemIngredient,
        ProductVariant,
        ProductIngredient,
        Address,
        Coupon,
        CouponUser,
        Review,
    ],
})