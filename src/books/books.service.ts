/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-return */
import { Injectable } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { PrismaService } from 'src/prisma.service';
import { RentDto } from './dto/rent.dto';

@Injectable()
export class BooksService {
  constructor (private readonly db : PrismaService){}

  addRent(rentDto: RentDto, id : number){
    return this.db.books.update({
      where: {id},
      data: {
        renter: {
          create: {
            start_date: new Date(rentDto.start_date),
            end_date: new Date(rentDto.end_date)
          }
        }
      }
    })
  }

  create(createBookDto: CreateBookDto) {
    return this.db.books.create({
      data: createBookDto
    });
  }

  findAll() {
    return this.db.books.findMany({
      omit: {created_at: true, updated_at: true}
    });
  }

  findOne(id: number) {
    return this.db.books.findUniqueOrThrow({
      where: {id}
    });
  }

  update(id: number, updateBookDto: UpdateBookDto) {
    return this.db.books.update({
      where: {id},
      data: updateBookDto
    });
  }

  remove(id: number) {
    return this.db.books.delete({
      where: {id}
    });
  }
}
