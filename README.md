# 🏠 NestHunt

**Find Your Dream Home, Simplified.**

NestHunt is a modern real estate platform that makes finding and listing properties effortless. Whether you're searching for your first apartment, your dream home, or looking to list a property, NestHunt provides an intuitive experience with powerful search features and interactive maps.

## ✨ What Makes NestHunt Special

We built NestHunt to solve a simple problem: finding a home shouldn't be complicated. Our platform combines sleek design with practical features to help you discover properties that truly match what you're looking for.

### Key Features

- **🗺️ Interactive Map Search** - Visualize properties on an interactive map powered by Leaflet, making it easy to explore neighborhoods and find homes in your preferred location
- **🔍 Smart Filtering** - Filter properties by price range, type (apartment, house, commercial), number of bedrooms, and more
- **📱 Responsive Design** - Seamlessly browse properties on any device - desktop, tablet, or mobile
- **🔐 Secure Authentication** - Create an account to save favorites and manage your property listings
- **📊 Personalized Dashboard** - Track your saved properties and manage your listings all in one place
- **💼 Property Management** - List your properties with detailed descriptions, images, and location information

## 🚀 Getting Started

### Prerequisites

Before you begin, make sure you have the following installed:
- **Node.js** (v14 or higher)
- **MongoDB** (for the database)
- **npm** or **yarn** (package manager)

### Installation

Follow these simple steps to get NestHunt running on your local machine:

#### 1. Clone the Repository
```bash
git clone https://github.com/Nikhitha385/NestHunt.git
cd NestHunt
```

#### 2. Set Up the Server

```bash
# Navigate to the server directory
cd server

# Install dependencies
npm install

# Create a .env file with your configuration
# Add the following variables:
# MONGODB_URI=your_mongodb_connection_string
# PORT=5000
# JWT_SECRET=your_secret_key

# Seed the database with sample data (optional)
npm run seed

# Start the server
npm run dev
```

The server will start on `http://localhost:5000`

#### 3. Set Up the Client

Open a new terminal window:

```bash
# Navigate to the client directory
cd client

# Install dependencies
npm install

# Start the development server
npm run dev
```

The client will start on `http://localhost:5173` (or another port if 5173 is in use)

#### 4. Open Your Browser

Visit `http://localhost:5173` and start exploring NestHunt!

## 🛠️ Tech Stack

### Frontend
- **React** - Modern UI library for building interactive interfaces
- **React Router** - Seamless navigation between pages
- **Bootstrap & React Bootstrap** - Beautiful, responsive components
- **Leaflet & React Leaflet** - Interactive mapping functionality
- **Axios** - HTTP client for API communication
- **Vite** - Lightning-fast build tool and dev server

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Fast, minimalist web framework
- **MongoDB** - Flexible NoSQL database
- **Mongoose** - Elegant MongoDB object modeling
- **CORS** - Cross-origin resource sharing support
- **dotenv** - Environment variable management

## 📁 Project Structure

```
NestHunt/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components (Home, Dashboard, etc.)
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Application entry point
│   ├── public/            # Static assets
│   └── package.json       # Frontend dependencies
│
├── server/                 # Backend Node.js application
│   ├── config/            # Configuration files
│   ├── controllers/       # Route controllers
│   ├── models/            # Database models
│   ├── routes/            # API routes
│   ├── middleware/        # Custom middleware
│   ├── index.js           # Server entry point
│   └── package.json       # Backend dependencies
│
└── README.md              # You are here!
```

## 🎯 How to Use NestHunt

### For Property Seekers

1. **Browse Properties** - Visit the home page to see all available properties
2. **Use the Map** - Click on the interactive map to explore properties by location
3. **Filter Your Search** - Use filters to narrow down properties by price, type, and bedrooms
4. **View Details** - Click on any property to see detailed information, photos, and location
5. **Create an Account** - Register to save your favorite properties and get personalized recommendations

### For Property Owners

1. **Sign Up** - Create an account to start listing properties
2. **Access Dashboard** - Navigate to your personalized dashboard
3. **List a Property** - Add your property with details, images, and pricing
4. **Manage Listings** - Edit or remove your properties anytime from the dashboard

## 🌟 Features in Detail

### Interactive Property Map
Our map integration allows you to:
- See all properties at a glance
- Click markers to preview property details
- Navigate to different neighborhoods
- Understand location context before viewing details

### Advanced Search & Filters
Find exactly what you're looking for with:
- Price range sliders
- Property type selection (apartments, houses, commercial spaces)
- Bedroom and bathroom count filters
- Location-based search

### Responsive Design
NestHunt looks great and works perfectly on:
- Desktop computers
- Tablets
- Mobile phones
- All modern browsers

## 🤝 Contributing

We welcome contributions to NestHunt! Here's how you can help:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👥 Authors

- **Nikhitha** - *Initial work* - [Nikhitha385](https://github.com/Nikhitha385)

## 🙏 Acknowledgments

- Thanks to all the open-source libraries that made this project possible
- Inspired by the need for a simpler, more intuitive real estate search experience
- Built with ❤️ for home seekers everywhere

## 📞 Support

If you encounter any issues or have questions:
- Open an issue on GitHub
- Check existing issues for solutions
- Reach out to the maintainers

---

**Happy House Hunting! 🏡✨**

*Made with passion for helping people find their perfect home.*
