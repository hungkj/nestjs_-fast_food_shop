import { Category, Ingredient, Product, ProductIngredient, ProductVariant, User } from '@/models';
import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { categories, ingredients, productIngredients, products, productVariants, users } from './data';
import * as bcrypt from 'bcrypt';
import { Sequelize } from 'sequelize-typescript';

@Injectable()
export class SeedService {
    constructor(
        @InjectModel(User) private readonly userModel: typeof User,
        @InjectModel(Category) private readonly categoryModel: typeof Category,
        @InjectModel(Product) private readonly productModel: typeof Product,
        @InjectModel(ProductVariant) private readonly productVariantModel: typeof ProductVariant,
        @InjectModel(Ingredient) private readonly ingredientModel: typeof Ingredient,
        @InjectModel(ProductIngredient) private readonly productIngredientModel: typeof ProductIngredient,
        private sequelize: Sequelize,
    ) { }

    private async seedUsers(transaction) {
        const users_with_hashed_password = users.map((user) => {
            const password = user.password;
            const hash = bcrypt.hashSync(password, 10);
            return { ...user, password: hash };

        });
        return await this.userModel.bulkCreate(users_with_hashed_password as any, { transaction });
    }

    private async seedCategories(transaction) {
        return await this.categoryModel.bulkCreate(categories as any, { transaction });

    }

    private async seedProduct(transaction) {

        return await this.productModel.bulkCreate(products as any, { transaction });

    }

    private async seedProductVariant(transaction) {
        return await this.productVariantModel.bulkCreate(productVariants as any, { transaction });
    }

    private async seedIngredient(transaction) {
        return await this.ingredientModel.bulkCreate(ingredients as any, { transaction });
    }

    private async seedProductIngredient(transaction) {
        return await this.productIngredientModel.bulkCreate(productIngredients as any, { transaction });
    }

    async initData() {
        const transaction = await this.sequelize.transaction();

        try {

            await this.seedUsers(transaction);
            await this.seedCategories(transaction);
            await this.seedProduct(transaction);
            await this.seedProductVariant(transaction);
            await this.seedIngredient(transaction);
            await this.seedProductIngredient(transaction);

            await transaction.commit();
            return { message: 'Seeding completed' };

        }
        catch (err) {
            console.log(err);
            await transaction.rollback();
            throw new BadRequestException('Seed data Failed')
        }
    }


}