import { IsString, IsOptional, IsNumber, IsBoolean, IsNotEmpty, IsEmail } from "class-validator";
export class CreateUserDto {
    @IsString()
    @IsEmail()
    @IsNotEmpty()
    email: string;

    @IsString()
    @IsNotEmpty()
    password: string;

    @IsString()
    @IsNotEmpty()
    name: string;
}
