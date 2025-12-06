import { Column, Model, DataType, HasMany, Table, BeforeValidate, BeforeUpdate } from 'sequelize-typescript';
import { Product } from './index';
import { Ingredient } from './index';
import { vietnameseToSlug } from '@/utils/helpers'
@Table
export class Category extends Model<Category> {
    @Column({ allowNull: false, type: DataType.STRING })
    name: string;

    @Column({ allowNull: false, unique: true, type: DataType.STRING })
    slug: string;

    @Column({ allowNull: true, type: DataType.TEXT })
    description: string;

    @Column({ type: DataType.INTEGER, defaultValue: 0 })
    sortOrder: number;

    @Column({ type: DataType.BOOLEAN, defaultValue: true })
    isActive: boolean;

    //relations
    @HasMany(() => Product)
    products: Product[];

    @HasMany(() => Ingredient)
    ingredients: Ingredient[];

    //method

    @BeforeValidate
    static makeSlug(newCategory: Category) {
        //console.log(newCategory);
        const name = newCategory.dataValues.name;
        // console.log(name);
        if (newCategory.isNewRecord && name) {
            const slug = vietnameseToSlug(name);
            // console.log(slug);
            newCategory.setDataValue('slug', slug);
        }

    }
    @BeforeUpdate
    static updateSlug(newCategory1: Category) {
        //console.log("newcategory1", newCategory1);
        if (newCategory1.changed("name")) {
            const newname = newCategory1.dataValues.name;

            //console.log("newname", newname)

            const newslug = vietnameseToSlug(newname);
            ///console.log("newslug", newslug)
            newCategory1.setDataValue('slug', newslug);
        }
    }






}