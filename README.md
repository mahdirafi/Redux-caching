# Redux Caching

A React application that demonstrates data fetching, caching, and cache invalidation with Redux Toolkit Query (RTK Query). It provides a complete user management workflow with pagination, backed by a local json-server REST API.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [How Caching Works](#how-caching-works)
- [Getting Started](#getting-started)
- [API Endpoints](#api-endpoints)
- [Author](#author)

## Overview

This project shows how RTK Query replaces manual data fetching with automatic caching. Each request is cached, shared across components, and refetched only when a mutation invalidates the related data.

## Features

- Create, read, update, and delete users
- Page-based pagination using `_page` and `_per_page`
- Automatic caching of API responses
- Tag-based cache invalidation after add, update, and delete
- Loading and error state handling
- Responsive card layout styled with Tailwind CSS
- Client-side routing with React Router

## Tech Stack

- React
- Vite
- Redux Toolkit and RTK Query
- React Router
- Tailwind CSS
- json-server (mock REST API)
- ESLint

## How Caching Works

RTK Query stores each response by endpoint and arguments, so every page of users is cached separately. Going back to a page you already visited loads instantly from the cache.

Cache freshness is controlled with tags:

- `getUsers` provides the `Users` tag for the list and for each user by id.
- `addUser` invalidates the `Users` tag, so the list refetches and shows the new user.
- `updateUserById` and `deleteUser` invalidate the tag of the affected user, so only the related data is refetched.

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository: `git clone https://github.com/mahdirafi/Redux-caching.git`
2. Move into the project folder: `cd Redux-caching`
3. Install dependencies: `npm install`

### Running the Project

The app needs the mock API and the React app running at the same time.

1. Start json-server with the `db.json` file on port 3000.
2. In a second terminal, start the app with `npm run dev`.
3. Open the local URL shown by Vite in your browser.

The API base URL used by the app is `http://localhost:3000`.

Note: pagination uses the `_page` and `_per_page` parameters of json-server v1. Paginated responses return an object, and the list of users is inside its `data` field.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/users?_page=1&_per_page=6` | Get a paginated list of users |
| GET | `/users/:id` | Get a single user |
| POST | `/users` | Add a new user |
| PATCH | `/users/:id` | Update a user |
| DELETE | `/users/:id` | Delete a user |

## Author

MD Mahdi
GitHub: [@mahdirafi](https://github.com/mahdirafi)