import User from "../models/users.js";
import bcrypt from 'bcrypt'

export const seedUsers=async()=>{
    try {
        // Check if users already exist
        const existingUsers = await User.count();
        if (existingUsers > 0) {
            console.log("Users already seeded. Skipping...");
            return;
        }

        const hashPassword=await bcrypt.hash('defaultPassword123',10)
        const users=[
              {
                fullName:'SHEMA',
                email:'shema@gmail.com',
                phoneNUmber:'038373737373',
                gender:'male',
                role:'patient',
                status:'active',
                date_of_birth:'2005-02-12',
                location:'muhanga',
                emergency_contact:'02933838383',
                password:hashPassword
              },
              {
                fullName:'ILONA',
                email:'ilona@gmail.com',
                phoneNUmber:'038345678677373',
                gender:'female',
                role:'patient',
                status:'active',
                date_of_birth:'2006-02-12',
                location:'kigali',
                emergency_contact:'02936638383',
                password:hashPassword
              },
              {
                fullName:'DR. JEAN CLAUDE',
                email:'doctor@gmail.com',
                phoneNUmber:'0788123456',
                gender:'male',
                role:'doctor',
                status:'active',
                date_of_birth:'1975-05-20',
                location:'kigali',
                emergency_contact:'0789654321',
                password:hashPassword
              },
              {
                fullName:'ADMIN USER',
                email:'admin@gmail.com',
                phoneNUmber:'0788999888',
                gender:'female',
                role:'admin',
                status:'active',
                date_of_birth:'1980-03-15',
                location:'kigali',
                emergency_contact:'0789777666',
                password:hashPassword
              },
              {
                fullName:'PAUL MUGABO',
                email:'paul@gmail.com',
                phoneNUmber:'0787654321',
                gender:'male',
                role:'patient',
                status:'active',
                date_of_birth:'1990-08-10',
                location:'huye',
                emergency_contact:'0789112233',
                password:hashPassword
              },
              {
                fullName:'MARIE UWASE',
                email:'marie@gmail.com',
                phoneNUmber:'0788776655',
                gender:'female',
                role:'patient',
                status:'active',
                date_of_birth:'1992-12-25',
                location:'butare',
                emergency_contact:'0789334455',
                password:hashPassword
              }
        ]

        await User.bulkCreate(users);
        console.log("Users seeded successfully");
    } catch (error) {
        console.error("Error seeding users:", error.message);
        throw error;
    }
}