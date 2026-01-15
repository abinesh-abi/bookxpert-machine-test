# BookXpert Machine Test Project

Welcome to the BookXpert machine test project! This project is a web application built using React and Next.js, designed to manage user authentication and employee data.

## Table of Contents

- [Features](#features)
- [Technologies Used](#technologies-used)
- [Getting Started](#getting-started)
  - [Installation](#installation)
  - [Scripts](#scripts)
- [Pages](#pages)

## Features

- User authentication and login page.
- Dashboard to view user data.
- Employee management page.

## Technologies Used

- **React**: JavaScript library for building user interfaces.
- **Next.js**: React framework for server-rendered applications and static sites.
- **JSON-Server**: A simple way to set up a REST API using a JSON file.
- **Mantine UI**: A React component library that provides a set of customizable and accessible components.
- **Mantine Table**: A powerful table component for displaying data.

## Getting Started

### Installation

To get started with the project, clone the repository and install the necessary dependencies:

```bash
git clone <repository-url>
cd <repository-directory>
npm install
```

### Scripts
This project includes several scripts to streamline development and deployment. Here’s how to use them:

| Command                | Description                                      |
|-----------------------|--------------------------------------------------|
| `npm run dev`         | Starts the development server using Next.js.    |
| `npm run build`       | Builds the application for production.           |
| `npm run server`      | Runs a JSON server watching `db.json` on port 3001. |
| `npm run dev:all`     | Starts the JSON server and the Next.js development server simultaneously. |

## Pages
- **Login Page**: Accessible at `/login` - users can log in to the application.
- **Dashboard**: Located at `/` - provides an overview of user data.
- **Employees**: Available at `/employees` - allows management of employee details.

## Usage
Once the server is running, you can access the application via your web browser at `http://localhost:3000`. The JSON server will be available at `http://localhost:3001`.

