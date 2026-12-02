# QueueCare

**Smart Hospital Queue Management System** - *Less waiting. Better care.*

QueueCare is a digital hospital queue management platform designed to simplify patient flow and improve the hospital experience. It connects patients, administrators and hospital display screens through a centralized, real-time queue system.

**Live Demo:** [https://queuecare-pro.vercel.app/](https://queuecare-pro.vercel.app/)

## Overview

Traditional hospital queues often lead to overcrowding, long waiting times and uncertainty about patient turn order. QueueCare addresses these challenges through digital token generation, live queue tracking and centralized queue administration.

## Features

- **Patient Interface:** Generate digital tokens and access queue information.
- **Live Queue Tracking:** View real-time queue updates and patient progression.
- **Admin Dashboard:** Manage tokens and coordinate patient queues.
- **Hospital Display:** Show live queue information for patients in the waiting area.
- **Appointment Management:** Support a more organized patient intake process.
- **SMS Workflow:** Designed to extend token booking and queue updates to patients without web access. *(Work in progress.)*

## How It Works

1. **Generate a Token:** Patients generate a digital queue token through the patient interface.
2. **Track Progress:** Queue information updates as the queue changes.
3. **Manage the Queue:** Hospital staff use the admin dashboard to manage patient flow.
4. **Display Updates:** The hospital display reflects the latest queue status.

## Tech Stack

- **Frontend:** React, TypeScript, Vite
- **Styling:** Tailwind CSS
- **Backend & Database:** Supabase
- **Deployment:** Vercel

## Getting Started

Requires Node.js and npm.

```bash
git clone https://github.com/sabah-thinks01/queuecare-pro.git
cd queuecare-pro
npm install
npm run dev
```

Configure the required Supabase environment variables before running the application.

Open the local URL displayed in your terminal, usually `http://localhost:5173`.

## Known Limitations

- SMS-based token booking and notifications are still under development.
- Some SMS workflow screens demonstrate the intended functionality rather than a complete live integration.

## Achievements

- 🥈 **Second Prize** - QueueCare Buildathon, evaluated by Wipro judges.
- 🥉 **Third Prize** - Pyronix, Kongunadu College, Paper Presentation.


**Team THE SOLUTIONEERS**
