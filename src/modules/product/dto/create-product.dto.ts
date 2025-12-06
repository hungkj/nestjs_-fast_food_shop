
import { Size, Type as ProductType } from "@/models/index";
import { IsString, IsOptional, IsNumber, IsBoolean, IsEnum, IsNotEmpty, IsArray, ValidateNested } from "class-validator";

import { Type } from "class-transformer";
import { Is } from "sequelize-typescript";
export class ProductVariantDto {
    @IsString()
    name: string;

    @IsEnum(Size)
    @IsNotEmpty({ message: ' Size have to be provided' })
    size: Size;

    @IsEnum(ProductType)
    @IsNotEmpty({ message: ' Type have to be provided' })
    type: ProductType;

    @IsString()
    @IsOptional()
    description: string;

    @IsNumber()
    modifiedPrice: number;

    @IsBoolean()
    @IsOptional()
    isActive: boolean;

    @IsNumber()
    @IsOptional()
    ProductId: number;

}

export class ProductIngredientDto {

    @IsBoolean()
    @IsOptional()
    isDefault: boolean;

    @IsNumber()
    quantity: number;


    @IsNumber()
    @IsOptional()
    ProductId: number;


    @IsNumber()
    IngredientId: number;



}


export class CreateProductDto {
    @IsString()
    name: string;

    @IsString()
    @IsOptional()
    description: string;


    @IsString()
    @IsOptional()
    slug: string;

    @IsNumber()
    basePrice: number;

    @IsString()
    imageUrl: string;

    @IsNumber()
    CategoryId: number;

    @IsBoolean()
    @IsOptional()
    isActive: boolean;

    @IsBoolean()
    @IsOptional()
    isFeatured: boolean;

    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => ProductVariantDto)
    productVariants: ProductVariantDto[];

    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => ProductIngredientDto)
    productIngredients: ProductIngredientDto[];

}

