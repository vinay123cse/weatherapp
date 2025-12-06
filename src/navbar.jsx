
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import FoodBankIcon from '@mui/icons-material/FoodBank';

export default function Navbar() {
  return (
        <AppBar position="static" sx={{mt: "0"}}>
            <Toolbar>
                <Typography variant="h6" sx={{ flexGrow: 1 }}>
                <FoodBankIcon /> <span>Food</span>
                </Typography>
                <Button color="inherit">Home</Button>
                <Button color="inherit">About</Button>
                <Button color="inherit">Donar</Button>
                <Button color="inherit">Receiver</Button>
            </Toolbar>
        </AppBar>
    );
}
