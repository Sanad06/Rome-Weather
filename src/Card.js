// React
import React, { use, useEffect, useState } from 'react';
// Material UI and Icons
import Button from '@mui/material/Button'
import { Typography } from '@mui/material';
import Container from '@mui/material/Container';
import CloudIcon from '@mui/icons-material/Cloud';
// Libraries
import axios from 'axios';
import moment from 'moment';
import 'moment/min/locales';
import { useTranslation } from 'react-i18next';


export default function Card() {

    const [locale, setLocale] = useState('en');
    const {t, i18n} = useTranslation();
    const [dataTempo, setDataTempo] = useState(null);
    const [temp, setTemp] = useState({
        name: null,
        tempResp: null,
        min: null,
        max: null,
        description: null,
        icon: null,
    });

    // API Weather
    const data = new Date();
    let cancelToken = null;
    useEffect(() => {

        i18n.changeLanguage(locale);
        
        setDataTempo(moment(data).format('dddd DD/MM/YY'));
       
        // milano: 45.4685, 9.1824
        // napoli: 40.8522, 14.2681
        // roma: 41.8902, 12.4922
        // guidonia montecelio: 41.9940, 12.7245: 
        // firenze: 43.7696, 11.2558
        axios.get('https://api.openweathermap.org/data/2.5/weather?lat=41.8902&lon=12.4922&appid=e702f21e89dbf4d91e4ccb531d79af0c', {
            cancelToken: new axios.CancelToken((c) => {
                cancelToken = c;
            })
        })
        .then(function (response) {
            const name = response.data.name;
            let tempResp = Math.round(response.data.main.temp - 273.15);
            const min = Math.round(response.data.main.temp_min - 273.15);
            const max = Math.round(response.data.main.temp_max - 273.15);
            const description = response.data.weather[0].description;
            const icon = response.data.weather[0].icon;
            console.log(icon)
            setTemp({name, tempResp, min, max, description, icon});
        })
        .catch(function (error) {
            console.log('Errore:', error);
        })
        .finally(function() {
            console.log('Richiesta completata');
        });

        return () => {
            cancelToken();
            console.log('Cleanup Function called');
        }
    }, []);


  return (
    <div>
    <Container maxWidth="sm">
        <div>
            <Button variant="text"
            style={{color: '#fff', opacity: '0.5'}}
            onClick={changeLang}>
                {locale == "it" ? "EN" : "IT"}</Button>
        </div>
        <div className="CardContent">
            <Sopra />
            <hr></hr>
            <Sotto />
        </div>
    </Container>

    </div>
  )

  function Sopra(){
    return (
        <div className='sopra'>
            <Typography variant='h6' style={{fontSize: '12px'}}>
                {dataTempo}
            </Typography>
            <Typography variant='h3' style={{fontSize: '2.5em',fontWeight: '600', width: '75%'}}>
                {t(temp.name)}
            </Typography>
        </div>
    )
  }

  function Sotto(){
    return (
        <div className='sotto'>
            
            <CloudIcon style={{fontSize: '200px'}}/>

            <div className='sotto-right'>
                <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px'}}>
                <img src={`http://openweathermap.org/img/w/${temp.icon}.png`} />
                <Typography variant='h1'>{temp.tempResp}°</Typography>
                </div>
                <Typography variant='h6' style={{fontSize: '20px', fontWeight: '300'}}>{t(temp.description)}</Typography>

                <div className='minMax'>
                    <Typography variant='h6' className='tx'>{t("Minimum")}: {temp.min}°</Typography>
                    <span className='tx'>_</span>
                    <Typography variant='h6' className='tx'>{t("Maximum")}: {temp.max}°</Typography>
                </div>
            </div>
        </div>
    )
  }

  function changeLang(){
    if(locale === 'it'){
        setLocale('en');
        i18n.changeLanguage('en');
        moment.locale('en');
    } else {
        setLocale('it');
        i18n.changeLanguage('it');
        moment.locale('it');
    }
    setDataTempo(moment(data).format('dddd DD/MM/YY'));
  }


}
