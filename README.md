# Memoirly

> A personal journaling app focused on maintainable state, thoughtful mobile UX, and offline persistence.

![React Native](https://img.shields.io/badge/React_Native-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=flat-square&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Redux](https://img.shields.io/badge/Redux_Toolkit-764ABC?style=flat-square&logo=redux&logoColor=white)

## Overview

Memoirly is a frontend-focused mobile journal and a record of my growth from component-level state toward a more structured application architecture. It uses Redux Toolkit for predictable data flow and AsyncStorage-backed persistence for an offline-first experience.

## Features

- Create and browse personal journal entries
- Open dedicated detail views for saved memories
- Keep entries available after the app restarts
- Use a centralized Redux flow for entry and user state
- Navigate through authentication, journal, support, and information screens
- Present content through a focused, mobile-first interface

## What this project demonstrates

- Moving from scattered local state to domain-based Redux slices
- Modeling data and screen contracts with TypeScript
- Separating routes, state logic, and presentation concerns
- Designing persistent client-side experiences

## Tech stack

| Area | Technology |
| --- | --- |
| Mobile UI | React Native, Expo |
| Language | TypeScript |
| Navigation | Expo Router |
| State | Redux Toolkit, React Redux |
| Persistence | Redux Persist, AsyncStorage |

## Run locally

```bash
git clone https://github.com/mustafasenyusz/Memoirly.git
cd Memoirly
npm install
npx expo start
```

## Roadmap

- Connect entries to a Node.js and Express API
- Move persistence from local storage to PostgreSQL
- Add search, filters, and editing
- Add tests and stronger input validation

Memoirly is intentionally evolving with my database learning: the current version highlights my frontend strengths, while the roadmap documents the next full-stack step.

## Developer

Built by [Mustafa Şenyüz](https://github.com/mustafasenyusz).
