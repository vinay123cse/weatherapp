import Card from '@mui/material/Card';

import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';

import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import AcUnitIcon from '@mui/icons-material/AcUnit';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import ThermostatAutoIcon from '@mui/icons-material/ThermostatAuto';

export default function InfoBox({ info }) {
    let  IMG_URL = "https://images.unsplash.com/photo-1706468874034-e21d230bddf2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    const HOT_URL = "https://media.istockphoto.com/id/1257088461/photo/glowing-sun-on-orange-sky.jpg?s=612x612&w=0&k=20&c=PIPUiJTgQsm0ER7KVKK2vUMkaqu8v47I8wQvaR5bzt0=";
    const COLD_URL = "https://loveincorporated.blob.core.windows.net/contentimages/gallery/6a985aaa-8a95-4382-97a9-91cdf96f43d3-Moraine_Lake_Dennis_Frates_Alamy_Stock_Photo.jpg";
    const RAIN_URL = "https://static.vecteezy.com/system/resources/previews/042/146/565/non_2x/ai-generated-beautiful-rain-day-view-photo.jpg";
    

    return (
        <div className="InfoBox">
            <div className="card">
                <Card sx={{
                    width:'100%',
                    maxWidth:'100%',
                    borderRadius: 3,
                    boxShadow: "0px 6px 18px rgba(0,0,0,0.2)",
                    transition: "0.3s",
                    "&:hover": { transform: "scale(1.03)" },
                    backgroundColor:'',
                    mt:'2rem',
                    mx:'15rem',
                    backgroundColor:'transparent'
                    
                    
                    }}
                >
                    <CardMedia
                        sx={{ height: 140 }}
                        image={info.humidity > 80 ? RAIN_URL : info.temp > 15 ? HOT_URL : COLD_URL}
                        title="green iguana"
                    />
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div" style={{color:'white', fontWeight:'500', fontSize:'22px'}}>
                            {info.humidity > 80 ? <ThunderstormIcon /> : info.temp > 15 ? <WbSunnyIcon /> : <AcUnitIcon />} &nbsp; &nbsp;
                            {info.city}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" component={"span"}>
                            <p style={{fontSize:'20px',color:'white',fontWeight:'600'}}><ThermostatAutoIcon />Temperature = {info.temp}&deg;C</p>
                            <p style={{color:'white',fontWeight:'400'}}>Humidity = {info.humidity}</p>
                            <p style={{color:'white',fontWeight:'400'}}>Min Temp = {info.temp_min}&deg;C</p>
                            <p style={{color:'white',fontWeight:'400'}}>Max Temp = {info.temp_max}&deg;C</p>
                            <p style={{color:'white',fontWeight:'400'}}>The weather can be described as {info.weather} and feels like {info.feelslike}&deg;C</p>
                        </Typography>
                    </CardContent>
                
                </Card>
           </div>
        </div>
    )
}