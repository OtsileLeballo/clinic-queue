
## Clinic Queue System

A lightweight queue management prototype for South African clinics. Patients book a time slot and receive a queue number; staff manage the queue from a separate dashboard.

Live demo:  https://otsileleballo.github.io/clinic-queue/

## The problem

In many South African public clinics, patients arrive before dawn and wait hours just to get a queue number. There's no way to reserve a spot or check progress remotely.

## What this does

- Patient view: Book a time slot, receive a queue number
- Staff view: See all bookings, call the next patient, mark consultations complete
- Status workflow: Waiting → In Consultation → Completed (forward-only)

## How it works

- Built with plain HTML, CSS, and JavaScript (no frameworks)
- Data stored in `localStorage` so it runs with zero backend setup
- Status enforced as forward-only via a state machine in `script.js`
- Deployed on GitHub Pages

## The trade-off

`localStorage` means bookings don't sync across devices. I made this choice deliberately to get a working demo deployed without a backend. The next step is Supabase so multiple devices share data.

## What I learned

- State management (enforcing forward-only status transitions)
- Client-side data persistence with `localStorage`
- Designing for two different user roles
- Deploying a static site with GitHub Pages

## Tech

HTML · CSS · JavaScript · localStorage · GitHub Pages
