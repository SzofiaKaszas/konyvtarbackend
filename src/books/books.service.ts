/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-return */
import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class BooksService {
  async rent(id: number) {
    const book = await this.db.books.findUnique({
      where: {id}
    })

    if(book === null){
      throw new NotFoundException("Nincs ilyen könyv")
    }

    const now = new Date();
    const rent = await this.db.rentals.findFirst({
      where: {
        start_date: {
          lt: now, //smaller then now
        },
        end_date: {
          gt: now, //bigger then now
        },
        book_id: id,
      }
    })

    if(rent !== null){
      throw new ConflictException("Már valaki kölcsönzi a könyvet")
    }

    const end_date = new Date();
    end_date.setDate(end_date.getDate() + 7);

    return await this.db.rentals.create({
      data: {
        book_id: id,
        start_date: now,
        end_date: end_date,
        rentedBook: {
          connect: {id: id}
        }
      }
    })
  }
  constructor (private readonly db : PrismaService){} //add constructor
  create(createBookDto: CreateBookDto) {
    return this.db.books.create({
      data: createBookDto
    });
  }

  findAll() {
    return this.db.books.findMany({
      omit: { //dont forget to omit whats not needed
        created_at: true,
        updated_at: true,
      }
    });
  }
}
