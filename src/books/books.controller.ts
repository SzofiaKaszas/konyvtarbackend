/* eslint-disable @typescript-eslint/no-unsafe-return */
import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';

@Controller('api/books') //dont forget api/
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  //delete not needed endpoints
  @Post(":id/rent")
  rent(@Param('id') id : string){
    return this.booksService.rent(+id)
  }

  @Post()
  create(@Body() createBookDto: CreateBookDto) {
    return this.booksService.create(createBookDto);
  }

  @Get()
  findAll() {
    return this.booksService.findAll();
  }
}
