import {
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsString,
  Min
} from 'class-validator';

export class CreateEmployeeDto {

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  department: string;

  @IsEmail()
  email: string;

  @IsNumber()
  @Min(1000)
  salary: number;

}