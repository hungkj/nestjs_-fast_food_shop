import { IsString, IsOptional, IsNumber, IsBoolean, IsNotEmpty } from "class-validator";
export class LoginDto {
    @IsString()
    @IsNotEmpty()
    email: string;

    @IsString()
    @IsNotEmpty()
    password: string;



}
