import { IsDate, IsInt, IsNotEmpty, IsPositive, IsString } from "class-validator";

export class CreateBookDto {
  @IsNotEmpty()
  @IsString()
  title : string;

  @IsNotEmpty()
  @IsString()
  author : string;

  @IsNotEmpty()
  @IsInt()
  @IsPositive()
  publish_year : number;

  @IsNotEmpty()
  @IsInt()
  @IsPositive()
  page_count : number;

  @IsNotEmpty()
  @IsDate()
  created_at : Date;

  @IsNotEmpty()
  @IsDate()
  updated_at : Date;
}
