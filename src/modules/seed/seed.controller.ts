import { Controller, Get } from '@nestjs/common';
import { SeedService } from './seed.service';

@Controller('seed')
export class SeedController {
  constructor(private readonly seedService: SeedService) { }


  @Get('initData')
  async initData() {
    return this.seedService.initData();
  }

  // @Get('initUser')
  // async seedUsers() {
  //   return await this.seedService.seedUsers();
  // }

  // @Get('initCategory')
  // async seedCategories() {
  //   return await this.seedService.seedCategories();
  // }

  // @Get('initProduct')
  // async seedProduct() {
  //   return await this.seedService.seedProduct();
  // }

  // @Get('initIngredient')
  // async seedIngredient() {
  //   return this.seedService.seedIngredient();
  // }

  // @Get('initProductVariant')
  // async seedProductVariant() {
  //   return this.seedService.seedProductVariant();
  // }

  // @Get('initProductIngredient')
  // async seedProductIngredient() {
  //   return this.seedService.seedProductIngredient();
  // }

}