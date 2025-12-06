import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
//import { CreateCategoryDto } from './dto/create-category.dto';
//import { UpdateCategoryDto } from './dto/update-category.dto';
import { Category } from '@/models';
import { CreateCategoryDto } from '@/modules/category/dto/create-category.dto';
import { vietnameseToSlug } from '@/utils/helpers';
import { UpdateCategoryDto } from '@/modules/category/dto/update-category.dto';
@Injectable()
export class CategoryService {
  constructor(
    @InjectModel(Category) private readonly categoryModel: typeof Category
  ) { }


  async create(createCategoryDto: CreateCategoryDto) {

    const slugValueIsExisted = await this.categoryModel.findOne({
      where: {
        slug: vietnameseToSlug(createCategoryDto.name),
      },

    });
    if (slugValueIsExisted) {
      throw new BadRequestException("Category is existed ");
    }
    return await this.categoryModel.create(createCategoryDto as any);
  }

  async findAll() {

    const isActiveCategory = await this.categoryModel.findAll({
      where: {
        isActive: true,
      },
      order: [['sortOrder', 'ASC']],
      //co the dung attribute: de lay nhung key can ( o day khong muon tra ve createdAt, updatedAt )
      attributes: {
        exclude: ['createdAt', 'updatedAt']
      }
    });
    return { isActiveCategory };
  }

  async findById(id: number) {
    return await this.categoryModel.findByPk(id);
  }

  async update(updateCategoryDto: UpdateCategoryDto, id: number) {
    const alreadyExist = await this.categoryModel.findByPk(id);
    if (!alreadyExist) {
      throw new BadRequestException("Khong tim thay danh muc")
    }
    const updated = await alreadyExist.update(updateCategoryDto)
    //console.log(updated)
    return updated;
  }

  async delete(id: number) {
    const category = await this.categoryModel.findByPk(id);
    console.log("category:", category);
    if (!category) {
      throw new BadRequestException("Khong tim thay danh muc")
    }
    await category.update({ isActive: false });
    return { message: " da xoa thanh cong" };




  }


}
