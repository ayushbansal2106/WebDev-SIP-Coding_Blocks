# Lec 44 - Build controlled forms with validation and reusable components

## Description

This assignment is about creating controlled forms in React and implementing client-side validation. A controlled form component links form input values directly to React state (`useState`). We also validate fields (like empty text, valid email format, minimum password length) and display inline error messages.

## What I Used

- Controlled Form Inputs (`value={formData.xxx}` and `onChange={handleChange}`)
- Reusable Input Component (`InputField`)
- React State (`useState`) for form data, errors, and submission status
- Form Validation logic (Email regex check, password min length)
- Conditional rendering for validation error messages

## How I Thought About It

1. In React, controlled form inputs store their value in component state.
2. Created a reusable `InputField` component that takes `label`, `type`, `name`, `value`, `onChange`, and `error` as props. This avoids duplicating label and error JSX code for every form field.
3. Used a single state object `formData` (`name`, `email`, `password`) to keep track of user input.
4. Created a `validate()` function that checks each field before submitting:
   - Name must not be empty.
   - Email must contain `@` and `.`.
   - Password must be at least 6 characters long.
5. If errors exist, update the `errors` state object to display clean red error feedback under each input field!
