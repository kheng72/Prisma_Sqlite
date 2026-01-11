import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const adapter = new PrismaBetterSqlite3({
  url: "file:./dev.db",
});
const prisma = new PrismaClient({ adapter });

async function main(){
    // const user = await prisma.user.create({
    //     data: {
    //         name: "Kheng",
    //         email: "kheng@gmail.com"

    //     }
    // })


    // const users = await prisma.user.findMany()
    // console.log(users)

    // const user = await prisma.user.create({
    //     data:{
    //         name: "Jane",
    //         email: "jane@gmail.com",
    //     posts:{
    //         create:{
    //             title: "Hello, Prisma"
    //         }
    //     }
    //     }
    // })

    // const userWithPosts = await prisma.user.findMany({
    //     include:{
    //         posts: true
    //     }
    // })
    // console.dir(userWithPosts, {depth: null})

    // const updateUsers = await prisma.user.update({
    //     where:{
    //         email: "kheng@gmail.com"
    //     },
    //     data:{
    //         name: "Kheng Doe"
    //     }
    // })
    // console.log(updateUsers);

    const deleteUser = await prisma.user.delete({
        where: {
            id: 1
        }
    })

}

main()
    .then(async() => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })

