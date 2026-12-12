# serviceOS · Repair desk demo

Walk through a repair as a service advisor, technician, customer and cashier. This standalone simulation uses two fictional tickets and resets when the page reloads. It contains no customer records, authentication services, payment provider or production backend.

## Run the desk

From the project folder, run `python -m http.server 8000 --bind 127.0.0.1` and open [the local demo](http://127.0.0.1:8000).

1. Accept the notebook and confirm the diagnosis.
2. Approve the ₹2,900 estimate as the customer. Complete the repair and pass the quality check.
3. Enter ₹500 to simulate a deposit. The balance should drop to ₹2,400.
4. Collect the remaining balance and print a sample invoice. Switch to the phone to see an independent work order.

## Design

The [ticket model](ticket.mjs) enforces stage order, records an event for each transition and calculates money in integer paise. It blocks repeated approvals and overpayment. The UI keeps state in memory. The role labels illustrate a workflow and do not implement access control.

Run `node --test ticket.test.mjs` with Node.js 20 or later to check the state transitions.
