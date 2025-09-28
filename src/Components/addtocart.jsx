import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { FaMinus, FaPlus } from "react-icons/fa";
import backgroundShopping from "../assets/backgroundShopping.jpg";

export const CartPage = ({cartItems , setCart}) => {
    const totalItems = cartItems.reduce((acc,item) => acc + item.quantity, 0);
    const totalPrice = cartItems.reduce((acc, item) => acc + item.price*item.quantity , 0);

    const handleIncrease = (id) => {
        setCart(prevCart => prevCart.map(item => item.id === id ? {...item, quantity:item.quantity+1 } : item ))
    };

    const handleDecrese = (id) => {
        setCart(prevCart => prevCart.map(item => item.id === id ? {...item , quantity: item.quantity > 0 ? item.quantity-1 : 0} : item))
    };

    const handleRemove = (id) => {
        setCart(prevCart => prevCart.filter((item) => item.id !== id))
    };
    return (
        <Box sx={(theme) =>({
            [theme.breakpoints.down("sm")]: { marginTop:5 , 
                // backgroundColor : "aliceblue"
                },
             [theme.breakpoints.up("sm")]:{ 
                // backgroundColor : "aliceblue",
                                            backgroundImage : `url(${backgroundShopping})`, 
                                            backgroundSize : "cover"  , 
                                            backgroundPosition: "center" ,
                                            height : "100%",
                                            width : "100%",
                                            margin : 3,
                                            backgroundRepeat : "no-repeat" },
        })}>
            <Typography 
            sx={(theme) => ({
                [theme.breakpoints.down("sm")] :{color: "orange", fontWeight : "bold" , fontSize: 20 ,paddingBottom : 5}  ,
                [theme.breakpoints.up("sm")] : {color: "orange", fontWeight : "bold" , fontSize: 40 }
                })}>Cart</Typography>

          

            {cartItems.length === 0 ? (
                <Typography sx={{
                    // marginLeft:80, 
                    // marginRight:10,
                    // marginTop:30, 
                    // marginBottom : 30,
                   display: "flex",
                   margin : 30,
                   justifyContent: "center",
                    fontSize: 30}}>Cart is empty</Typography>
            ): (
                
                <Box > <Box sx={(theme) => ({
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
                    {cartItems.map((item) => (
                        <Card key={item.id} elevation={5} 
                        sx={(theme) => ({
                    [theme.breakpoints.down("sm")]:{
                        width: 200 , 
                        height : "auto" , 
                        borderRadius: 5 },
                    [theme.breakpoints.up("sm")]:{
                        width: 220 , 
                        height : "auto" , 
                        borderRadius: 5 }})}
                         >
                            <Box >
                            <CardMedia 
                            component="img"
                            image={item.images?.[0]}
                            alt={item.title}
                            width="60"
                            height="150"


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
                        })}
                            />
                           
                            <CardContent>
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
                                        ':hover' : {color : "red"}}}>{item.title} </Typography>
                                <Typography sx={{
                                         cursor:"pointer" , 
                                         textAlign: "center",
                                         ':hover':{fontWeight :"bold" , color:"blue"}}}>${item.price} </Typography>
                                {/* <Typography>{item.quantity} </Typography> */}
                                
                                <Box 
                                    sx={{border:1 , display: "flex" , justifyContent : "space-around" , padding: 0.5 , borderRadius: 5 , gap : 2 , cursor: "pointer"
                                        //  borderTopLeftRadius : 8 , borderTotRightRadius : 8 , borderBottomLeftRadius : 8 , borderBottomRightRadius : 8, 
                                        // borderRadius:20 , padding : 0.7
                                        }}
                                    >
                                    <FaMinus  onClick={()=> handleDecrese(item.id)  }  />
                                    <Box>{item.quantity} </Box>
                                    <FaPlus  onClick={()=>  handleIncrease(item.id)} />     
                                    </Box>
                                {/* <Typography>${item.price*item.quantity} </Typography> */}
                                        <Box sx={{marginTop: 1}}>
                                <Button onClick={() => handleRemove(item.id)} variant="contained"
                                    sx={(theme) => ({
                                        [theme.breakpoints.down("sm")] : { width : 170 },
                                         [theme.breakpoints.up("sm")] : { width : 185 }
                                    })}
                                    >
                                    Remove
                                </Button>
                                </Box>
                            </CardContent>
                            </Box>
                        </Card>
                    ))}
                        </Box>

                    <Box sx={(theme) => ({
                        [theme.breakpoints.down("sm")] : {marginLeft:10, marginTop:2.5},
                        [theme.breakpoints.up("sm")] : {marginLeft:20, marginTop:5 },
                    })}>
                    
                        <Typography>Total Items :{totalItems} </Typography>
                        <Typography>Total Price :${totalPrice} </Typography>
                    </Box>
                </Box>
            )}
        </Box>
    )
}