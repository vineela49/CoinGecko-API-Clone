# CoinGecko API Clone

A RESTful cryptocurrency data API built with Node.js,
Express, MongoDB and Mongoose.

## Features

- CRUD operations for cryptocurrency data
- Pagination
- Filtering
- Sorting
- Authentication
- Input validation
- RESTful API architecture

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- Postman

## Architecture

Client → Express API → Controllers → Services/Models → MongoDB

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /coins | Get coins |
| POST | /coins | Create coin |
| GET | /coins/:id | Get coin |
| PUT | /coins/:id | Update coin |
| DELETE | /coins/:id | Delete coin |

## Testing

Tested using Postman.

## Future Improvements

- WebSocket-based live prices
- Blockchain integration
- Wallet authentication
