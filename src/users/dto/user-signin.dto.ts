import { IsEmail, IsNotEmpty, MinLength } from "class-validator";

export class UserSignInDto {
    @IsNotEmpty({ message: 'Email can not be empty' })
    @IsEmail({}, { message: 'Pleadse provide a valid email.' })
    email:string;
    
    @IsNotEmpty({ message: 'Password can not be empty' })
    @MinLength(5,{message: 'Password should be minimum of 5 characters'})
    password:string;
}