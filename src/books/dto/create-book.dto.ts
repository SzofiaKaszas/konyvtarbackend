import { IsDefined, IsInt, IsPositive, IsString } from "class-validator";

export class CreateBookDto {
  //class-validator needed by task no more validation needed
  @IsDefined()
  @IsString()
  title : string;
  @IsDefined()
  @IsString()
  author : string;
  @IsDefined()
  @IsInt()
  publish_year : number;
  @IsDefined()
  @IsInt()
  @IsPositive()
  page_count : number;
}
