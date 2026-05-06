# Express App

## Requirements
- Node.js 18+ (or compatible with ES modules)
- MongoDB running locally or set `MONGODB_URI`

## Install
```bash
npm install
```

## Run
```bash
npm start
```

## Development
```bash
npm run start:dev
```

## Environment
- Default MongoDB URI: `mongodb://127.0.0.1:27017/village_project`
- To override, set `MONGODB_URI`

## API Endpoints
- `GET /` - root health check
- `POST /login` - login with `user_name` and `password`
- `GET /api/products` - list products
- `GET /api/products/:id` - get product by ID
- `GET /api/users` - list users (requires signed `user` cookie)
- `POST /api/users` - create a new user
- `GET /api/user/:id` - get user by ID
- `DELETE /api/users/:id` - delete user
- `PATCH /api/users/:id` - update user partially
- `PUT /api/users/:id` - replace user

## Notes
- `express-validator` is used in `src/routes/users.mjs`.
- MongoDB connection is optional for the app to start, but some features may depend on it.
