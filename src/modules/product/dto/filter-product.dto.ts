import { IsBoolean, IsOptional, IsString, IsNumber } from "class-validator";


export class FilterProductDto {
    @IsString()
    @IsOptional()
    search: string;

    @IsBoolean()
    @IsOptional()
    isActive: boolean;

    @IsBoolean()
    @IsOptional()
    isFeatured: boolean;

    @IsNumber()
    @IsOptional()
    categoryId: number;

    @IsNumber()
    @IsOptional()
    page: number;


    @IsNumber()
    @IsOptional()
    limit: number;

    @IsString()
    @IsOptional()
    sortBy: string;

    @IsString()
    @IsOptional()
    sortOrder: string;


    @IsNumber()
    @IsOptional()
    minPrice: number;


    @IsNumber()
    @IsOptional()
    maxPrice: number;

}