import { IsString, IsNumber, IsMongoId } from 'class-validator';

export class CreateProductDto {
  @IsString()
  readonly name: string;

  @IsNumber()
  readonly price: number;

  @IsMongoId()
  readonly category: string; // MongoDB ObjectId of category
}
