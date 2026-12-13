# Product

<!-- impeccable:product-schema 1 -->

## Platform

adaptive

## Stack

React Native + Expo (user specified React Native; Expo chosen for cross-platform iOS/Android from one codebase)

## Users

Primary: homeowners and small businesses in Harare, Zimbabwe with a water-pump or electrical fault who need a repair tech fast.
Secondary: independent repair technicians (plumbers, electricians, pump technicians) who want nearby jobs they can quote and agree a price on.

## Product Purpose

A mobile marketplace where a customer posts a repair problem (title, description, category, photos, location, urgency, budget) and nearby repair technicians see it, respond/quote, accept the job, and settle the agreed price with the customer directly. Success = a posted problem is accepted, fixed, and the customer confirms the job is done.

## Positioning

Pulse — fast-response repair marketplace. The mechanism is customer-posted problems broadcast to nearby technicians who respond, not a directory you call one by one.

## Operating Context

Customers post from the fault site on a phone, often urgent (no water, no power). Technicians browse open jobs between jobs and quote from the field. Low-bandwidth areas possible; photos are the key evidence a tech needs to decide.

## Capabilities and Constraints

- Role split: customer vs technician (distinct flows, not one screen shoehorned for both)
- Customer: post a problem, see active requests, pick a technician, chat, agree the price
- Technician: nearby open-job board, quote/respond, accept job, job detail with customer contact and chat, mark complete, job history
- No in-app payments: technicians name their price, the customer and technician agree it in chat, and Pulse never moves money
- Auth: phone + password, role pick at signup
- Navigation: bottom tab bar per role
- UI: dark matte #181818 base, safety-orange primary CTA, electric-cyan secondary, flat UI, no gradients or glass
- MVP: local storage first (AsyncStorage), backend (Firebase/Supabase) added after screens flow
- Not building: the pump-business website (separate idea, out of scope)

## Brand Commitments

Name: Pulse (chosen over Phantom for urgency/response reading). Dark matte-black #181818 flat UI. No placeholder or lorem content; all illustrative data labeled synthetic.

## Evidence on Hand

None yet (greenfield). Illustrative content authored at full fidelity and labeled synthetic where a visitor could mistake it for real.

## Product Principles

1. Urgency first: a broken pump is an emergency; the app surfaces speed and response.
2. Two-sided clarity: customer and technician flows are distinct native flows.
3. Flat dark UI: #181818 base, high-contrast accent CTAs, no gradients or glass.
4. Mobile-first: one-handed use, big touch targets, entry-level Android friendly.
5. No fake claims: data labeled synthetic until a real backend exists.

## Accessibility & Inclusion

Omit (no product-specific requirement established)
