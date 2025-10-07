import { createUserWithEmailAndPassword } from "firebase/auth";
import { useState } from "react"
import { useNavigate } from "react-router-dom";
import { auth } from "../../firebase";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

export const Signup = () => {
    const[email , setEmail] = useState("");
    const[password , setPassword] = useState("");
    const navigate = useNavigate();

    const handleSignup = async(e) => {
        e.preventDefault();
        try {
            await createUserWithEmailAndPassword(auth , email, password);
            alert("Signup Successfull");
            navigate("/");
        } catch (error) {
            if(error.code === "auth/email-already-in-use") {
                alert("Account already exixts. Please login.");
                //navigate("/Login");
            }
            else {
                alert(error.message);
            }
        }
        console.log("Signup" , email, password)
    };

    return (
        <Container maxWidth="sm" >
            <Paper elevation={3} sx={{p : 7 , mt: 7}}>
                <Typography variant="h5" gutterBottom>
                    Signup
                </Typography>
                <Box component="form" onSubmit={handleSignup } gap={2} sx={{display:"flex" , flexDirection:"column"}}>
                    <TextField 
                    label="Email"
                    type="email"
                    required
                    onChange={(e) => setEmail(e.target.value)} />
                    <TextField 
                    label="Password"
                    type="password"
                    required
                    onChange={(e) => setPassword(e.target.value)} />
                    <Button type="submit" variant="contained" >Signup</Button>
                    <Button variant="contained"  onClick={() => navigate("/")}>Close</Button>
                </Box>
                <Box  sx={{fontSize : 20, gap: 22 }} >
                    Already have an account?{""}
                    <Button onClick={() => navigate("/Login")}>Login</Button>
                    
                </Box>
            </Paper>
        </Container>
    )
}