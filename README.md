<!-- campaign-validation-warning:start -->
> **Validation warning:** Automated build or test validation did not pass before publication. This project may not work as intended; review and fix it before relying on it. Any claims below that it works or its tests pass may be outdated.
<!-- campaign-validation-warning:end -->

# Premier League Live Scores Dashboard with Sportmicro API

Open-source premier league live scores dashboard powered by the [Sportmicro API](https://sportmicro.com). Explore Football Premier League data through a practical developer-focused example.

## Overview
This project aims to build a clean, production-style premier league live scores dashboard that demonstrates how developers can use Sportmicro sports data in real applications.

## Features
- Fetch data from Sportmicro
- Responsive developer-friendly interface
- Filtering and search where applicable
- Loading states
- Empty states
- API error handling
- Environment-based configuration
- Reusable data access layer
- Live event updates
- Event status and scores

## Prerequisites
Before you begin, ensure you have met the following requirements:
- Node.js installed on your machine
- npm or yarn package manager
- A Sportmicro API key (available at [sportmicro.com](https://sportmicro.com))

## Installation
To set up the project, use the following commands:
```bash
# Clone the repository
git clone https://github.com/<publisher>/premier-league-live-scores-dashboard-sportmicro.git
cd premier-league-live-scores-dashboard-sportmicro

# Install dependencies
npm install
# or
# yarn install
```

## Environment Variables
Create a `.env` file in the project root and set your Sportmicro API key:
```
SPORTMICRO_API_KEY=your_api_key_here
```

## Running the Project
To start the project, run:
```bash
npm run dev
# or
# yarn dev
```

## Project Structure
```text
premier-league-live-scores-dashboard-sportmicro/
├── public/            # Static assets
├── src/               # Application source code
│   ├── components/    # React components
│   ├── pages/         # Next.js pages
│   ├── styles/        # Tailwind CSS styles
│   └── utils/         # Utility functions and API client
├── .env.example        # Example environment variable file
├── README.md           # Project documentation
└── package.json        # npm dependencies
```

## License
This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

> This project uses Sportmicro as the sports data provider for premier league live scores dashboard.
> Get a Sportmicro API key at [sportmicro.com](https://sportmicro.com).