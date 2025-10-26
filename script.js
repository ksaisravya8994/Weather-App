const url = 'https://api.openweathermap.org/data/2.5/weather';
const apiKey = 'f00c38e0279b7bc85480c3fe775d518c';

$(document).ready(function () {
    // Load default city
    weatherFn('Noida');

    // Attach button click only once
    $('#city-input-btn').on('click', function () {
        let cityName = $('#city-input').val();
        if (cityName) {
            weatherFn(cityName);
        } else {
            alert("Please enter a city name.");
        }
    });
});

async function weatherFn(cName) {
    const temp = `${url}?q=${cName}&appid=${apiKey}&units=metric`;
    try {
        const res = await fetch(temp);
        const data = await res.json();
        if (res.ok) {
            weatherShowFn(data);
        } else {
            alert('City not found. Please try again.');
        }
    } catch (error) {
        console.error('Error fetching weather data:', error);
    }
}

function weatherShowFn(data) {
    $('#city-name').text(data.name);
    $('#date').text(moment().format('MMMM Do YYYY, h:mm:ss a'));
    $('#temperature').html(`${Math.round(data.main.temp)}&deg;C`);
    $('#description').text(data.weather[0].description);
    $('#wind-speed').html(`Wind Speed: ${data.wind.speed} m/s`);

    const mainWeather = data.weather[0].main;

    if (mainWeather === "Clear") {
        // Show sun with rays (Font Awesome)
        $('#weather-icon').hide();
        $('#sun-icon').show()
            .attr('class', 'fas fa-sun animate__animated animate__fadeIn')
            .css('color', 'orange');
    } else {
        // Use OpenWeather icons for all other conditions
        $('#sun-icon').hide();
        $('#weather-icon').show().attr(
            'src',
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`
        );
    }

    $('#weather-info').fadeIn();
}