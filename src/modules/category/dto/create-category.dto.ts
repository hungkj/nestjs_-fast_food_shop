import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsString, IsOptional, IsNumber, IsBoolean } from "class-validator";


export class CreateCategoryDto {

    @ApiProperty({
        required: true,
    })
    @IsString()
    name: string;

    @ApiProperty({
        required: false,
    })
    @IsString()
    @IsOptional()
    description?: string;

    @ApiProperty({
        required: false,
    })
    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    sortOrder?: number;

    @ApiProperty({
        required: false,
    })
    @IsOptional()
    @IsBoolean()
    isActive?: boolean;
}
