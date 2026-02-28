# **App Name**: LocalCast

## Core Features:

- Geolocation Detection: Automatically detect the user's current latitude and longitude using the browser's Geolocation API.
- Weather Data Fetching: Integrate with OpenWeatherMap API to retrieve real-time hyper-local weather data (temperature, 'feels like', humidity, wind speed) based on detected coordinates.
- Current Weather Display: Clearly display the fetched current temperature, 'Feels Like' temperature, humidity, and wind speed in an easy-to-read format.
- Manual Location Fallback: Provide a user interface for manual city input as a fallback if geolocation is denied or unavailable.
- Responsive Data Layout: Ensure the application layout and data presentation adapt seamlessly across various screen sizes and devices (mobile, tablet, desktop).

## Style Guidelines:

- The application employs a light color scheme, reflecting clear skies and data precision. The primary color, a calming medium blue (#338099), provides a sense of professionalism and clarity. The background is a very light desaturated blue (#ECF3F5), ensuring readability and contrast. An accent color of vibrant aqua (#4FDBCE) will highlight key data points and interactive elements.
- Body and headline font: 'Inter' (sans-serif) for its modern, objective, and neutral aesthetic, ensuring clear readability for all weather data and labels.
- Utilize a consistent set of minimalist, easy-to-understand weather condition icons (e.g., sun for clear, cloud for overcast, wind icon) and a clear location marker icon.
- A clean, modular layout prioritizing clear presentation of the most crucial weather data. Information should be grouped logically and accessible at a glance, with the detected location prominently displayed.
- Subtle loading indicators and transition effects when fetching and updating weather data, providing visual feedback to the user without being distracting.