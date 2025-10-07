import { signInWithEmailAndPassword } from "firebase/auth";
import { useState } from "react"
import { useNavigate } from "react-router-dom";
import { auth } from "../../firebase";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

export const Login = () => {
    const [email , setEmail] = useState("");
    const [password,setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async(e) => {
        e.preventDefault();
        try {
            await signInWithEmailAndPassword(auth , email, password);
            alert("Login Successful")
            console.log("Login Successful")
            navigate("/");
        } catch (error) {
            alert(error.message);
        }
        console.log("Login" , email , password);
    }

    return(
        <Container maxWidth="sm">
            <Paper elevation={3} sx={{p : 7 , mt: 7}}>
               
                      <Typography variant="h5" gutterBottom>Login</Typography>
               
                <Box component="form" onSubmit={handleLogin} display={"flex"} flexDirection={"column"} gap={2}  >
                    <TextField 
                    label="Email"
                    type="email" 
                    required 
                    onChange={(e) => setEmail(e.target.value)}
                    />
                    <TextField 
                    label="Password"
                    type="password"
                    required
                    onChange={(e) => setPassword(e.target.value)}/>
                    <Button type="submit"  variant="contained">Login</Button>
                    <Button variant="contained" onClick={() => navigate("/")}>Close</Button>
                </Box>
            </Paper>
        </Container>
    )
}