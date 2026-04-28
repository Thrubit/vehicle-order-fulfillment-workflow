<p align="center">
  <a href="https://thrubit.io"><img src="https://thrubit.io/wp-content/uploads/thrubit-logo-dark.svg" alt="Thrubit Logo" width="220" /></a>
</p>

<h1>Automotive Vehicle Order Fulfillment Workflow</h1>

A complete example of a vehicle order fulfillment workflow built with AWS Step Functions and Lambda, designed for local development and debugging with **Thrubit**.

## Project Overview
This project demonstrates how to orchestrate a multi-step automotive order process including:
- Order validation
- Dealer inventory checking
- Customer credit assessment
- Production scheduling
- Delivery arrangement
- Customer notification

It provides everything needed to run the workflow locally or deploy it via SAM.

## Included Components
- **Lambda Functions** — Node.js handlers for each workflow step  
- **Event Payloads** — JSON files for testing functions individually  
- **State Machine Definitions** — Full ASL models of the vehicle order flows  
- **template.yaml** — SAM template defining all resources  
- **README.md** — Project outline and usage instructions  

## Directory Structure
```
statemachines/  # State Machines
lambdas/        # Lambda handlers
events/         # Sample event payloads
template.yaml   # SAM template
```

## State Machines

### VehicleOrderPipeline
The primary end-to-end fulfillment pipeline. Validates an incoming vehicle order, checks dealer inventory, runs a customer credit check, schedules production or dealer allocation, arranges delivery logistics, and notifies the customer on confirmation.

### BulkOrderProcessing
Processes a batch of vehicle orders concurrently using a **Map** state (max concurrency 3). Each order is independently validated, inventory-checked, and credit-screened in parallel branches before being confirmed or cancelled.

### OrderCancellation
Handles the end-to-end cancellation of a placed order. Validates cancellation eligibility, enforces a brief **Wait** to allow in-flight production and finance operations to settle, then runs concurrent inventory reversal and credit release checks via a **Parallel** state before completing or failing with a structured error.

### ExpressCreditCheck
A low-latency **Express** workflow for rapid vehicle financing decisions. Immediately runs a credit assessment, reserves the vehicle in inventory if approved, then applies a brief **Wait** before completing with a Succeed or Fail terminal.

## Lambda Functions

| Function | Description |
|---|---|
| `validate-order` | Validates required fields on an incoming vehicle order |
| `check-inventory` | Checks dealer stock and factory allocation availability |
| `run-credit-check` | Assesses customer creditworthiness for vehicle financing |
| `schedule-production` | Schedules factory production or dealer allocation for the order |
| `arrange-delivery` | Coordinates delivery logistics, carrier assignment, and ETA |
| `notify-customer` | Sends order status notifications to the customer |
| `cancel-order` | Records and returns a structured cancellation for rejected or withdrawn orders |

## Local Testing
Run and iterate on the workflow using Thrubit:

1. Open Thrubit  
2. Import `template.yaml`  
3. Load any event from `/events`  
4. Execute the workflow locally

## About Thrubit
Thrubit enables fast, cost-free local execution of Step Functions with full visibility into state transitions.

---

<a href="https://thrubit.io"><img src="https://img.shields.io/badge/Built%20for-Thrubit-35c2f8?style=for-the-badge"></a>
<img src="https://img.shields.io/badge/AWS-Lambda-F38B00?style=for-the-badge">
<img src="https://img.shields.io/badge/AWS-Step%20Functions-DD3446?style=for-the-badge">

