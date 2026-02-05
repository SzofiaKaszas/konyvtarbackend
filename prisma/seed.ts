/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { PrismaClient } from "generated/prisma/client"
import dotenv from 'dotenv'
import {faker} from "@faker-js/faker" //{} needed
dotenv.config(); //dont forget

const prisma = new PrismaClient()
async function main() {
  for(let i = 0; i < 15; i++){ //add 15 data
    await prisma.rentals.create({
      data: {
        start_date: faker.date.recent(),
        end_date: faker.date.soon(),
        rentedBook: { //add book
          connect: {id: i+1}
        }
      }
    })
  }
}
main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })

  //npx tsx .\prisma\seed.ts
