import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, Put, UseGuards } from '@nestjs/common';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('category')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService,

  ) { }

  @Post('create')
  async create(@Body() createCategoryDto: CreateCategoryDto) {
    return await this.categoryService.create(createCategoryDto);
  }

  @UseGuards(JwtAuthGuard)
  @Get('all')
  async findAll() {
    return await this.categoryService.findAll();
  }

  @Get(':id')
  async findById(@Param('id', ParseIntPipe) id: number) {
    return this.categoryService.findById(id);

  }

  @Patch('update/:id')
  async update(@Body() updateCategoryDto: UpdateCategoryDto, @Param('id') id: number) {
    return this.categoryService.update(updateCategoryDto, id)
  }

  @Delete('delete/:id')
  async delete(@Param('id') id: number) {
    return this.categoryService.delete(id)
  }
}
