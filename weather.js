const searchInput = document.querySelector('#input');
const APP_ID = '4fcc3f98e589452c93290524250607';
const cityName = document.querySelector('.city');
const Status = document.querySelector('.Status');
const icon = document.querySelector('.icon');
const temp = document.querySelector('.temperature');

searchInput.addEventListener('change' ,(e) =>{
   fetch(`https://api.weatherapi.com/v1/current.json?key=${APP_ID}&q=${e.target.value}&lang=vi
    `).then(async res => {
    const data = await res.json();
    console.log('[Search Input]', data);
        cityName.innerHTML = data.location?.name || '--';
        Status.innerHTML = data.current?.condition?.text || '--';
        icon.src         = data.current?.condition?.icon || '';
temp.innerHTML   = `${data.current?.temp_c}°C` || '--';
        });
});