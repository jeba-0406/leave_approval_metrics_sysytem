import api from "./api";

export const register = async (name:string,email:string,password:string,role:string)=>{
    try{
        const res = await api.post("/api/auth/register",{
            name,
            email,
            password,
            role
        });
        return res.data;

    }catch(err:any){
        console.error("REGISTRATION ERROR:", err.response?.data || err.message);
        throw err;
    }
}