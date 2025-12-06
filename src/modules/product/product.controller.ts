import { Body, Controller, Get, Param, Post, Patch, Delete } from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto } from '@/modules/product/dto/create-product.dto';
import { UpdateProductDto } from '@/modules/product/dto/update-product.dto';
import { FilterProductDto } from './dto/filter-product.dto';
@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) { }


  @Get('all')
  getAllProducts(@Body() filterProductDto: FilterProductDto) {
    return this.productService.getAllProducts(filterProductDto);
  }

  @Get(':id')
  getProductById(@Param('id') id: number) {
    return this.productService.getProductById(id);
  }

  @Post('create')
  createProduct(@Body() createProductdto: CreateProductDto) {
    return this.productService.createProduct(createProductdto);

  }

  @Patch('update/:id')
  updateProduct(@Param('id') id: number, @Body() updateProductdto: UpdateProductDto) {
    //console.log('Received DTO:', updateProductdto);  // Debug
    return this.productService.updateProduct(id, updateProductdto);
  }

  @Delete('delete/:id')
  deleteProduct(@Param('id') id: number) {
    return this.productService.deleteProduct(id);
  }
}
