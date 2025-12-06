import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Category, Ingredient, Product, ProductIngredient, ProductVariant } from '@/models';
import { vietnameseToSlug } from '@/utils/helpers';
import { Sequelize } from 'sequelize-typescript';
@Injectable()
export class ProductService {
    constructor(
        @InjectModel(Product) private readonly productModel: typeof Product,
        private readonly sequelize: Sequelize,
        @InjectModel(Category) private readonly categoryModel: typeof Category,
        @InjectModel(ProductVariant) private readonly productVariantModel: typeof ProductVariant,
        @InjectModel(ProductIngredient) private readonly productIngredientModel: typeof ProductIngredient,
        @InjectModel(Ingredient) private readonly ingredientModel: typeof Ingredient,
    ) { }

    async getAllProducts(filterProductDto) {
        return await this.productModel.findAll()
    }

    async getProductById(id) {
        return this.productModel.findByPk(id, {
            include: [
                {
                    model: ProductVariant,
                    attributes: {
                        exclude: ['createdAt', 'updatedAt'],
                        include: [
                            [this.sequelize.literal(`"Product"."basePrice"+ "productvariants"."modifiedPrice"`), 'variantPrice']
                        ]
                    }
                },

                {
                    model: Category,
                    attributes: ['name', 'slug'],


                },
                {
                    model: ProductIngredient,
                    include: [
                        {
                            model: Ingredient,
                            attributes: {
                                exclude: ['createdAt', 'updatedAt'],

                            }
                        }
                    ]

                }
            ]
        })
        // const alreadyExist = await this.productModel.findOne({ where: { id } })
        // console.log(alreadyExist);
        // if (!alreadyExist) {
        //     throw new BadRequestException('Khong tim thay san pham')
        // }

        // const productId = await this.productVariantModel.findAll({ where: { ProductId: alreadyExist.id } });
        // const productVariants = productId.map(variant => variant.dataValues);
        // const payload = {
        //     ...alreadyExist.dataValues,
        //     productVariants,

        // }
        // return payload;

    }

    async createProduct(createProductdto) {
        const t = await this.sequelize.transaction();
        try {
            const category = createProductdto.CategoryId;
            const isExisted = await this.categoryModel.findOne({ where: { id: category } })
            if (!isExisted) {
                throw new BadRequestException("Category khong ton tai")
            }
            const productName = createProductdto.name;
            const slug = vietnameseToSlug(productName);
            const isSlugExisted = await this.productModel.findOne({ where: { slug } })
            if (isSlugExisted) {
                throw new BadRequestException("san pham da ton tai")
            }
            //tao san pham 
            const payload: Record<string, any> = {
                name: createProductdto.name,
                slug: slug,
                basePrice: createProductdto.basePrice,
                imageUrl: createProductdto.imageUrl,
                CategoryId: createProductdto.CategoryId,
                isFeatured: createProductdto.isFeatured ?? false,

            }
            if (createProductdto.description) {
                payload.description = createProductdto.description;
            }
            const newProduct = await this.productModel.create(payload as any, { transaction: t });
            //tao bien the
            if (createProductdto.productVariants && createProductdto.productVariants.length > 0) {
                const productId = newProduct.id || newProduct.dataValues?.id;
                const productVariants = createProductdto.productVariants.map((productVariant) => ({
                    ...productVariant,
                    ProductId: productId
                }))
                await this.productVariantModel.bulkCreate(productVariants, { transaction: t });
            }
            //tao ingredient
            if (createProductdto.productIngredients && createProductdto.productIngredients.length > 0) {
                const productId = newProduct.id || newProduct.dataValues?.id;
                const IngredientIds = createProductdto.productIngredients.map((item) => item.IngredientId);
                const isExisted = await this.ingredientModel.findAll({
                    where: {
                        id: IngredientIds,

                    },
                    attributes: ['id'],

                });
                if (isExisted.length !== createProductdto.productIngredients.length) {
                    throw new BadRequestException("co vai ingredient khong ton tai ")
                }
                const productIngredients = createProductdto.productIngredients.map((productIngredient) => ({
                    ...productIngredient,
                    ProductId: productId
                }))
                await this.productIngredientModel.bulkCreate(productIngredients, { transaction: t });
            }
            await t.commit();
            return { message: "San pham da duoc tao thanh cong" };
        } catch (error) {
            console.log(error);
            await t.rollback();
            throw new BadRequestException("tao san pham that bai")

        }
    }

    async updateProduct(id, updateProductDto) {
        console.log('Update DTO in Service:', updateProductDto);  // Debug
        const product = await this.productModel.findOne({ where: { id } });
        if (!product) {
            throw new BadRequestException("san pham khong ton tai")
        }


        const productname = updateProductDto.name;

        const slug = vietnameseToSlug(productname);
        const isSlugExisted = await this.productModel.findOne({ where: { slug } })
        if (isSlugExisted) {
            throw new BadRequestException("update lai name, name da duoc su dung")
        }
        // const updatedproduct = await product.update(updateProductDto);

        const payload = {
            ...updateProductDto,
            slug: slug,
        }
        const updatedproduct = await product.update(payload);


        return updatedproduct;
    }

    async deleteProduct(id) {
        const product = await this.productModel.findByPk(id);
        if (!product) {
            throw new BadRequestException('Khong co product nay')
        }
        await product.update({ isActive: false });
        return { message: " da xoa thanh cong" };

    }

}
