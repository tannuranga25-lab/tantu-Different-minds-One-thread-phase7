import bcrypt from 'bcryptjs'
import User from '../models/User.js';


export const registerUser = async (req,res) => {
    try {

        const{name,email,password} = req.body ?? {};

        // Validate input
        if(
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string"||
            !name.trim()||
            !email.trim()||
            password.length < 8
        ){
            return res.status(400).json({
                success: false,
                message: "Enter valid details. Password must be at least 8 characters"
            });
        }
        
        // Normalize email

        const normalizedEmail = email.trim().toLowerCase();

        // check existing user

        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if(existingUser){
            return res.status(409).json({
                success: false,
                message: "Email is already registered"
            });
        }


        // Hash password

        const passwordHash = await bcrypt.hash(password, 12);

        // Create user


        const user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            passwordHash
        });


        // Send safe response
        return res.status(201).json({
            success: true,
            message: "Registration successful",
            user:{
                id: user._id,
                name: user.name,
                email: user.email

            }
        });
    } catch (error) {
        if(error.code === 11000){
            return res.status(409).json({
                success: false,
                message: "Email is already registered"

            });

        }

        console.error("Registration error:",error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });

        
    }

 }



 export const loginUser = async (req,res) => {
    try {

        const { email, password }= req.body ?? {}
        if(typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim()||
            !password
        ){
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
                

            })
        }

        const normalizedEmail = email.trim().toLowerCase()
        

        const user = await User.findOne({
            email: normalizedEmail
        }).select("+passwordHash");

        if(!user){
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }


        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.passwordHash
        );


        if(!isPasswordCorrect){
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            })
        }

        return res.status(200).json({
            success: true,
            message: "Login successful",
            user:{
                id: user._id,
                name: user.name,
                email: user.email
            }
        })
        

    } catch (error) {
        
    }


    
 }