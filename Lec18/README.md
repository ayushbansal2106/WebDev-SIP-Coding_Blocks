# Lec 18 - Create class-based models and methods

## Description

This assignment is about Object-Oriented Programming (OOP) in JavaScript using ES6 classes. We create class blueprints with constructors, methods, getters/setters, and inheritance using `extends`. Classes help us organize code when we have similar types of objects.

## What I Used

- `class` keyword to define a blueprint
- `constructor()` to set initial values
- Methods inside the class
- `extends` for inheritance (child class gets parent's properties)
- `super()` to call parent's constructor
- Getters and setters

## How I Thought About It

1. Started with a simple class `Person` with name and age properties.
2. Added methods to the class (like `introduce()`).
3. Created a child class `Student` that extends `Person` - it has everything Person has plus extra properties.
4. Used `super()` in the child class constructor to pass values to the parent.
5. Added getters and setters for controlled access to properties.
6. Classes are basically blueprints - we create multiple objects from the same class.
