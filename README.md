[README.md](https://github.com/user-attachments/files/23696250/README.md)

# Weather App 🌦️

A modern, full-stack weather dashboard built with the MERN stack (MongoDB, Express, React, Node.js). This application provides real-time weather updates using the OpenWeatherMap API, featuring secure JWT authentication, GPS-based location detection, and a personalized dashboard where users can save their favorite cities. The UI is crafted with Tailwind CSS and Shadcn/UI, utilizing a Glassmorphism design system for a premium user experience.


## Installation & Run Locally

Clone the project

```bash
  git clone https://github.com/yourusername/weather-mern-app.git
```

Go to the project root

```bash
  cd weather-mern-app
```

Install Server Dependencies

```bash
  cd server
  npm install
```

Install Client Dependencies

```bash
  cd ../client
  npm install
```

Create a .env file in the server directory and add the following variables

```bash
PORT=5000
MONGO_URI=mongodb+srv://<your_mongo_string>
JWT_SECRET=your_super_secret_key
OPENWEATHER_API_KEY=your_openweather_api_key
```

Start the Backend Server

```bash
cd server
npm run dev
```

Start the Frontend Client (Open a new terminal)

```bash
cd client
npm run dev
```

## API Reference

#### Register User

```http
  POST /api/auth/register
```

| Parameter | Type     | Description                |
| :-------- | :------- | :------------------------- |
| `username` | `string` | **Required**. User's display name |
| `email` | `string` | **Required**. User's email address |
| `password` | `string` | **Required**. Min 6 characters |

#### Login User

```http
  POST /api/auth/login
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `email`      | `string` | **Required**. User's email |
| `password`      | `string` | **Required**. User's password |

#### Get Weather by City

```http
  GET /api/weather/${city}
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `city`      | `string` | **Required**. Name of the city (e.g. London) |

#### Get Weather by Coordinates (GPS)

```http
  GET /api/weather/coordinates
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `lat`      | `float` | **Required**. Latitude value |
| `lon`      | `float` | **Required**. Longitude value |

#### Add Favorite City

```http
  POST /api/weather/favorite
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `Authorization`      | `string` | **Required**. Bearer Token (header) |
| `city`      | `string` | **Required**. Name of city to save |
| `country`      | `string` | **Required**. Country code (e.g. ID) |

#### Get All Favorites

```http
  GET /api/weather/favorites
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `Authorization`      | `string` | **Required**. Bearer Token (header) |
