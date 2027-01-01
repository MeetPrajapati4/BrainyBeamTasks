const port=Number(process.env.PORT||4000);
if(!Number.isInteger(port)||port<1||port>65535)throw Error('PORT must be a valid TCP port');
if(!process.env.JWT_SECRET||process.env.JWT_SECRET.length<32)throw Error('JWT_SECRET must contain at least 32 characters');
if(!process.env.MONGODB_URI||!/^mongodb(\+srv)?:\/\//.test(process.env.MONGODB_URI))throw Error('A valid MONGODB_URI is required');
export const env={PORT:port,JWT_SECRET:process.env.JWT_SECRET,MONGODB_URI:process.env.MONGODB_URI,ORIGINS:(process.env.ORIGINS||'http://localhost:5173,http://127.0.0.1:5173').split(',').map(value=>value.trim()).filter(Boolean)};
