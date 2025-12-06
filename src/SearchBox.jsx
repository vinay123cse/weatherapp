import { useState } from "react";
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";

export default function SearchBox({ updateInfo }) {
    let [city, setCity] = useState("");
    let [error, setError] = useState(false);
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_key = "0a9a06a0a64a53aaa95b41e151bb17a7";

    let getWeatherInfo = async () => {
        try {
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_key}&units=metric`);
            let jsonResponse = await response.json();
            console.log(jsonResponse);
            let result = {
                city: city,
                temp: jsonResponse.main.temp,
                temp_min: jsonResponse.main.temp_min,
                temp_max: jsonResponse.main.temp_max,
                humidity: jsonResponse.main.humidity,
                feels_like: jsonResponse.main.feels_like,
                weather: jsonResponse.weather[0].description,
            }
            console.log(result);
            return result;
        }catch(err) {
           throw err;
        }
    }

   

    let handleChange = (event) => {
        setCity(event.target.value);
    }
    let handleSubmit = async (event) => {
        try {
            event.preventDefault();
            console.log(city);
            setCity("");
            let newInfo = await getWeatherInfo();
            updateInfo(newInfo);
            setError(false);
        }catch(err) {
            setError(true);
        }
        
    }
    return (
        <div className='SearchBox'>
            <form onSubmit={handleSubmit}>
                <TextField 
                 id="city" 
                 label="City Name" 
                 variant="outlined"
                 required
                 value={city}
                 onChange={handleChange}
                 sx={{
                    input:{color:'white'},
                    label:{color:'#1be48b'},
                    border:'white'
                 }} 
                />
                
                <Button variant="contained" type='submit' sx={{ml:'2rem', mt:'0.7rem'}}>
                    Search
                </Button>
                {error && <p style={{color: "red"}}>No such place exist!</p>}
            </form>
        </div>
    )
}