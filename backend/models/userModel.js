import mongoose from 'mongoose';
const register =new mongoose.Schema({
    id:{
        type:Number,
        unique:true
    },

    fullName:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true,
        unique:true
    },

    password:{
        type:String,
        required:true
    },

    phone:{
        type:String,
        required:true
    },

    dob:{
        type:Date
    },

    gender:{
        type:String
    },

// address
    city:{
        type:String
    },

    state:{
        type:String
    },

    pincode:{
        type:String
    },

// identity
    pan:{
        type:String
    },

    aadhaar:{
        type:String
    },

// // employment
//     employmentType:{
//         type:String,
//         enum:["Salaried","Self-Employed","Student","Unemployed"]
//     },

//     companyName:{
//         type:String
//     },

//     experience:{
//         type:Number
//     },

// // financial
//     monthlyIncome:{
//         type:Number,
//         required:true
//     },

//     existingLoan:{
//         type:Boolean,
//         default:false
//     },

//     creditScore:{
//         type:Number,
//         default:0
//     },

//     createdAt:{
//         type:Date,
//         default:Date.now
//     }

});

register.pre("save", async function(next){

if(this.isNew){

const lastUser = await mongoose
.model("User")
.findOne()
.sort({ id:-1 });

this.id = lastUser ? lastUser.id + 1 : 1;

}


});

export default mongoose.model("User",register);