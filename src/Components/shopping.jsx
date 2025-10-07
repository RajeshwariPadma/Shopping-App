
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import SearchIcon from '@mui/icons-material/Search';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Handbag from "../assets/Handbag.jpg";
import Doorcurtains from "../assets/Doorcurtains.jpg";
import Flipflops from "../assets/Flipflops.jpg";
import Fridge from "../assets/Fridge.jpg";
import Kitchenset from "../assets/Kitchenset.jpg";
import Kitchensets from "../assets/Kitchensets.jpg";
import Microwave_oven from "../assets/Microwave_oven.jpg";
import Nailpolish from "../assets/Nailpolish.jpg";
import Watch from "../assets/Watch.jpg";
import Foundation from "../assets/Foundation.jpg";
import { useEffect, useState } from 'react';
import CircularProgress from '@mui/material/CircularProgress';
import CloseIcon from '@mui/icons-material/Close';
import Button from '@mui/material/Button';
import { FaPlus } from 'react-icons/fa';
import { FaMinus } from 'react-icons/fa';
import { FaCartPlus } from 'react-icons/fa';
import {useNavigate} from "react-router-dom";
import LoginIcon from '@mui/icons-material/Login';

export const Shopping = ({cart , setCart}) => {
    const navigate = useNavigate();
   const [title, setTitle] = useState();
   const [loading , setLoading] = useState(false);
   const [users, setUsers] = useState();
   const [filteredData, setFilteredData] = useState([]);
   const [addtocart , setAddtocart] = useState();
   const [removefromcard , setRemovefromcard] = useState();
   const [count , setCount] = useState(0);
   const [price , setPrice] = useState();
   //const [cart , setCart] = useState([]);
  

    // const data = [
    //     {
    //         id: "1",
    //         title:"Handbag",
    //         price:"599",
    //         image:Handbag
    //     },
    //     {
    //         id: "2",
    //         title:"Flipflops",
    //         price:"900",
    //         image:Flipflops
    //     },
    //     {
    //         id: "3",
    //         title:"Doorcurtains",
    //         price:"600",
    //         image:Doorcurtains
    //     },
    //     {
    //         id: "4",
    //         title:"Foundation",
    //         price:"1000",
    //         image:Foundation
    //     },
    //     {
    //         id: "5",
    //         title:"Fridge",
    //         price:"15000",
    //         image:Fridge
    //     },
    //     {
    //         id: "6",
    //         title:"Kitchenset",
    //         price:"1500",
    //         image:Kitchenset
    //     },
    //     {
    //         id: "7",
    //         title:"Microwave_oven",
    //         price:"4999",
    //         image:Microwave_oven
    //     },

    //     {
    //         id: "8",
    //         title:"Kitchensets",
    //         price:"1800",
    //         image:Kitchensets
    //     },
    //     {
    //         id: "9",
    //         title:"Nailpolish",
    //         price:"99",
    //         image:Nailpolish
    //     },
    //     {
    //         id: "10",
    //         title:"Flipflops",
    //         price:"700",
    //         image:Flipflops
    //     },

    //     {
    //         id: "11",
    //         title:"Watch",
    //         price:"2500",
    //         image:Watch
    //     },
    //      {
    //         id: "12",
    //         title:"Doorcurtains",
    //         price:"600",
    //         image:Doorcurtains
    //     },
    // ]

    useEffect(() => {
         fetch('https://dummyjson.com/products/search?q=phone')
            .then(response => response.json())
            .then(data => setUsers(data))
            .catch(error=>console.log(error))
    },[])
    const search = () => {

        setLoading(true);

        setTimeout(()=>{
            const results = users?.products?.filter((item) => item.title.toLocaleLowerCase().includes(title.toLocaleLowerCase()));

        setFilteredData(results);
        setLoading(false);
        
       
        }, 1000);

       
    };

    const displayProducts = title? filteredData.length > 0 ? filteredData : [] : users?.products || [];

      
     const handleclickAddtocard = () => {
        setCount(prev =>  (prev) += 1);
        console.log(count);
       };

      
    const removefromAddtocard = () => {
            setCount(prev => (prev>0 ? prev-1 : 0));
      console.log(count);
    }
     
    const totalPrice = () => {
        setPrice((id.price)*count);
        console.log(price);
    }
    const savetocart= (products) => {
       setCart((prevCart) => {
        const existingItems = prevCart.find((item) => item.id === products.id);

        if(existingItems) {
            return prevCart.map((item) => item.id === products.id  ? {...item, quantity:item.quantity+1 } : item);

        }
        else 
        {
            return[...prevCart , {...products, quantity:1}];
        }
       });
       
    };

    
    return(
        <Box sx={(theme) =>({
            [theme.breakpoints.down("sm")]: { marginTop:5 },
             [theme.breakpoints.up("sm")]:{margin: 10 },
        })}>
          
            <Box sx={ (theme) => ({
                    [theme.breakpoints.down("sm")] :{
                        gap: 1 , 
                        marginBottom: 2, 
                        backgroundColor:"white",
                        display : "flex" , 
                        alignItems : "center" , 
                        justifyContent:"center"},
                    [theme.breakpoints.up("sm")] :{
                        gap: 5, 
                        backgroundColor:"white",
                        display : "flex" , 
                        alignItems : "center" , 
                        justifyContent:"center"},
                          })}>
               <Box sx={ {gap: 0}}> 
                <TextField 
                    value={title} 
                    onChange={(e) => setTitle(e.target.value)}
                    label="Search" 
                    // InputProps={{
                    //     endAdornment : title && (
                    //         <CloseIcon 
                    //         onClick={() => {
                    //             setTitle('');
                    //             setFilteredData([]);
                    //         }}/>
                    //     )
                    // }}  
                    sx={(theme) => ({
                    [theme.breakpoints.down("sm")] :{width : 220 },
                    [theme.breakpoints.up("sm")] :{width : 580 }}) } > </TextField>

                    <CloseIcon onClick={() => {
                        setTitle("");
                        setFilteredData([]);
                    }}
                        sx={{width: 30, 
                            border: 0.5,
                            borderLeft: "none", 
                            padding : 1.8, 
                            borderTopRightRadius: 20, 
                            borderBottomRightRadius : 20 , 
                            backgroundColor : "aliceblue" ,
                            cursor:"pointer", 
                            borderColor:"lightblack" ,
                            ':hover':{borderColor: "blue"}}}>
                    </CloseIcon>
                    </Box> 
               
                <SearchIcon onClick={search} sx={(theme) => ({
                    [theme.breakpoints.down("sm")] :{ 
                        fontSize: 30 , 
                        backgroundColor:"aliceblue", 
                        padding:2, 
                        borderRadius:50 , 
                        cursor: "pointer"},
                 [theme.breakpoints.up("sm")] :{ 
                        fontSize: 40 , 
                        backgroundColor:"aliceblue", 
                        padding:1, 
                        borderRadius:50 , 
                        cursor: "pointer"}})}/>
                <Box sx={{cursor:"pointer"}}><FaCartPlus onClick={() => navigate("/cart")} /></Box>
                <Box sx={{cursor:"pointer"}}><LoginIcon onClick={() => navigate("/singup")} /></Box>
                
            </Box>
            <Box sx={(theme) => ({
                    [theme.breakpoints.down("sm")]:{
                        display:"flex" , 
                        flexDirection: "row",
                        flexWrap: "wrap", 
                        gap: 2 , 
                        alignItems :"flex-start" , 
                        justifyContent : "flex-start" , 
                        marginLeft:6 , 
                        marginRight:5, 
                        marginTop:5} ,
                    [theme.breakpoints.up("sm")] :{
                        display:"flex" , 
                        flexDirection: "row",
                        flexWrap: "wrap", 
                        gap: 5 , 
                        alignItems :"flex-start" , 
                        justifyContent : "flex-start" , 
                        marginLeft:20 , 
                        marginRight:20, 
                        marginTop:5
                    }})}>
                
                {loading? (<Box sx={(theme) => ({
                    [theme.breakpoints.down("sm")]:{marginLeft:20, marginRight:4,marginTop:10},
                    [theme.breakpoints.up("sm")]  : {marginLeft:60, marginRight:10,marginTop:30}
                    })}>

                    <Typography>Loading <br/>
                    <CircularProgress />
                    </Typography></Box> ): (displayProducts.length > 0 )?


                (displayProducts.map((device) => (
                        <Card key={device.id} elevation={5} 
                        sx={(theme) => ({
                    [theme.breakpoints.down("sm")]:{
                        width: 200 , 
                        height : "auto" , 
                        borderRadius: 5 },
                    [theme.breakpoints.up("sm")]:{
                        width: 220 , 
                        height : "auto" , 
                        borderRadius: 5 }})}>
                            <Box sx={{display:"flex" }}>
                                <CardMedia
                                component="img"
                                width="60"
                                height="150"
                                alt={device.title}
                                image={device.images[0]}

                                sx={(theme) => ({
                    [theme.breakpoints.down("sm")]:{
                            width: 110 , 
                            height: 110 ,
                            padding : 5.5 , 
                            cursor:"pointer" , 
                            transition : "transform 0.3s ease-in-out",
                            '&:hover':{transform: "scale(1.1)"}},
                    [theme.breakpoints.up("sm")]:{
                            width: 150 , 
                            height: 150 ,
                            padding : 5 , 
                            cursor:"pointer" , 
                            transition : "transform 0.3s ease-in-out",
                            '&:hover':{transform: "scale(1.1)"}}
                        })}/>
                                
                            </Box>
                            <Box>
                                <CardContent >
                                    <Typography sx={{
                                        fontWeight:"bold" , 
                                        fontSize: 15, 
                                        cursor:"pointer",
                                        whiteSpace:"nowrap",
                                        textAlign : "center",
                                        overflow: "hidden",
                                        textOverflow: 'ellipsis',
                                        width: 140,
                                        paddingLeft:2,
                                        ':hover' : {color : "red"}}}> {device.title} </Typography>
                                    <Typography sx={{
                                         cursor:"pointer" , 
                                         textAlign: "center",
                                         ':hover':{fontWeight :"bold" , color:"blue"}}}>${device.price}
                                    </Typography>
                                    <Box  sx={{ display: "flex" , 
                                              alignItems: "center" , 
                                              justifyContent:"center",
                                              padding: 2,
                                               gap : 1
                                              
                                              }} >
                                         
                                        <Button onClick={() => savetocart(device)} variant="contained" sx={{fontSize: 13 , }}>
                                       Add to cart 
                                    </Button>
                                    
                                    {/* <Box 
                                    sx={{border:1 , display: "flex" , justifyContent : "space-around" , padding: 0.5 , borderRadius: 5 , gap : 2
                                        //  borderTopLeftRadius : 8 , borderTotRightRadius : 8 , borderBottomLeftRadius : 8 , borderBottomRightRadius : 8, 
                                        // borderRadius:20 , padding : 0.7
                                        }}
                                    >
                                    <FaMinus  onClick={ removefromAddtocard}   />
                                    <Box>{count} </Box>
                                    <FaPlus  onClick={ handleclickAddtocard} />     
                                    </Box> */}
                                    
                                    </Box>
                                    
                                </CardContent>
                            </Box>
                            
                        </Card>
                    ))
                ) : (<Typography sx={{
                    marginLeft:40, 
                    marginRight:10,
                    marginTop:30, 
                    fontSize: 30}}>No products match</Typography>)
                 }
                
            </Box>
        </Box>
    )
}