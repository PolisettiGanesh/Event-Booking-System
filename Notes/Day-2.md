Brother! ❤️ Now I understand exactly how you want to learn.

You don't want short explanations. You want **proper study notes, written point by point, in the correct execution and conceptual flow**, just like your JavaScript notes.

From now on, we'll follow this teaching style:

1. Start with the definition.
2. Understand why the concept exists.
3. Understand how it works internally.
4. Understand how it connects to our project.
5. Understand it with real-world examples.
6. Learn the code line by line.
7. Understand the complete flow.
8. Finish with important points to remember.

Let's rebuild Day 2 from the beginning.

# DAY 2 – MongoDB, Mongoose, Database Design & Schemas

**Project:** Event Management & Booking System
**Technology:** Node.js + Express.js + MongoDB Atlas + Mongoose

# PART 1 – Understanding Database Fundamentals

## 1. What is a Database?

1. A database is an organized place where application data is stored.
2. Every real-world application needs a database to store and manage information.
3. For example, Instagram stores user accounts, posts, comments and messages in a database.
4. Similarly, our Event Management application needs a database to store users, events and bookings.
5. We are using MongoDB as our database.
6. We are using MongoDB Atlas to host our database in the cloud.
7. Our Node.js backend communicates with MongoDB Atlas through Mongoose.

**Real-world example:**

Imagine we are building an Event Management application.

We need to store:

- User registration details.
- Admin details.
- Event information.
- Ticket information.
- Booking information.

All this information will be stored in our database.

## 2. What is MongoDB?

1. MongoDB is a NoSQL, document-oriented database.
2. NoSQL databases do not require the traditional relational table structure used by SQL databases.
3. MongoDB stores data in documents.
4. These documents are grouped into collections.
5. MongoDB stores documents internally in BSON format.
6. BSON stands for Binary JSON.
7. BSON supports additional data types, including ObjectId and Date.
8. MongoDB allows documents within the same collection to have different structures, although we will maintain a consistent structure using Mongoose schemas.

**Remember:**

MongoDB = Database technology.

MongoDB Atlas = Cloud platform where we host and manage our MongoDB database.

---

# PART 2 – Understanding Database Hierarchy

This is very important. Understand these four terms.

## 3. What is a Database?

1. A database is a container that holds multiple collections.
2. Our project will have one main database.
3. We will name it `event_management`.
4. Inside this database, we will create three main collections.
5. Those collections are `users`, `events` and `bookings`.

Visualise:

```text
             DATABASE
                 |
                 |
       event_management
                 |
       __________|__________
       |         |         |
       |         |         |
     users     events   bookings
```

## 4. What is a Collection?

1. A collection is a group of related documents.
2. Collections are used to organize similar types of data.
3. A collection is conceptually similar to a table in SQL databases.
4. Our `users` collection stores user information.
5. Our `events` collection stores event information.
6. Our `bookings` collection stores booking information.
7. A collection can contain multiple documents.

Example:

```text
USERS COLLECTION

Document 1 → Rahul
Document 2 → Priya
Document 3 → Arjun
Document 4 → Karthik
```

All these documents belong to the same collection because they contain user-related information.

## 5. What is a Document?

1. A document is an individual record inside a MongoDB collection.
2. Documents store actual application data.
3. MongoDB documents use a JSON-like structure.
4. Each document normally contains a unique `_id` field.
5. MongoDB automatically generates an ObjectId for `_id` if we don't provide one.
6. A document contains multiple fields.
7. Each field contains a name and a value.

Example:

```json
{
    "_id": "675a123456789abcdef12345",
    "name": "Rahul",
    "email": "rahul@gmail.com",
    "role": "user"
}
```

Here:

- `_id` is a field.
- `name` is a field.
- `email` is a field.
- `role` is a field.

The complete object is one document.

## 6. What is a Field?

1. A field represents an individual piece of information inside a document.
2. Every field has a field name and a value.
3. Fields describe the properties of an object.
4. For example, a user has a name, email, password and role.
5. These properties are represented as fields in MongoDB.

Example:

```json
{
    "name": "Rahul",
    "email": "rahul@gmail.com",
    "role": "user"
}
```

Here:

| Field | Value |
|---|---|
| name | Rahul |
| email | rahul@gmail.com |
| role | user |

### Remember this hierarchy

```text
DATABASE
   |
   |--- COLLECTION
           |
           |--- DOCUMENT
                   |
                   |--- FIELD
                   |
                   |--- FIELD
                   |
                   |--- FIELD
```

### SQL vs MongoDB

| SQL | MongoDB |
|---|---|
| Database | Database |
| Table | Collection |
| Row | Document |
| Column | Field |
| Primary Key | `_id` |
| Foreign Key | Reference using ObjectId |

**Important:** MongoDB references are not automatically enforced like traditional SQL foreign keys.

---

# PART 3 – Understanding Mongoose

## 7. What is Mongoose?

1. Mongoose is an ODM library for MongoDB and Node.js.
2. ODM stands for Object Data Modeling.
3. Mongoose provides a structured way to interact with MongoDB.
4. It allows developers to define the structure of application documents using schemas.
5. It provides validation rules for document fields.
6. It provides methods to perform database operations.
7. It supports relationships through references and population.
8. It helps maintain consistent application data.
9. We installed Mongoose using `npm install mongoose`.
10. We import Mongoose into our Node.js files using `import mongoose from "mongoose"`.

**Simple definition:**

Mongoose is a library that helps our Node.js application define, validate and manage data stored in MongoDB.

## 8. Why do we need Mongoose?

Imagine we don't use Mongoose.

Our application might receive:

```json
{
    "name": "Rahul",
    "email": "rahul@gmail.com",
    "age": "twenty"
}
```

Notice that `age` contains a string instead of a number.

We want our application to maintain proper data types and validation rules.

Mongoose helps us achieve this.

1. Mongoose allows us to define expected data types.
2. It allows us to make fields mandatory.
3. It allows us to define default values.
4. It allows us to restrict fields using enum.
5. It allows us to define minimum and maximum values.
6. It allows us to define unique indexes.
7. It provides methods to create, read, update and delete documents.

### Visualise the relationship

```text
       NODE.JS APPLICATION
                |
                |
             MONGOOSE
                |
        __________________
        |                |
        |                |
      SCHEMA           MODEL
        |                |
        |                |
   Data Structure    Database
   and Validation    Operations
                         |
                         |
                    MONGODB ATLAS
```

---

# PART 4 – Understanding Schema and Model

This is one of the most important concepts in Mongoose.

## 9. What is a Schema?

1. A Schema defines the structure of a document.
2. It describes which fields should exist in our application data.
3. It defines the expected data type of each field.
4. It defines validation rules for fields.
5. It defines default values.
6. It can define indexes.
7. It can define timestamps.
8. A Schema acts as a blueprint for documents created through its Mongoose model.

**Real-world example:**

Imagine building a house.

Before constructing the house, an architect prepares a blueprint.

The blueprint defines:

- Number of rooms.
- Room sizes.
- Doors.
- Windows.
- Structure.

Similarly, a Mongoose Schema defines the structure of our data before creating documents.

Example:

```javascript
const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    }

});
```

This schema defines two fields:

- name
- email

Both fields must contain strings and are mandatory.

## 10. What is a Model?

1. A Model is created using a Mongoose Schema.
2. A Model provides an interface for interacting with a MongoDB collection.
3. We use models to create documents.
4. We use models to retrieve documents.
5. We use models to update documents.
6. We use models to delete documents.
7. Models provide methods such as `create()`, `find()`, `findById()` and `findByIdAndUpdate()`.
8. A model connects our application's data structure with database operations.

Example:

```javascript
const User = mongoose.model("User", userSchema);

export default User;
```

Here:

- `"User"` is the model name.
- `userSchema` is the schema used by the model.
- `User` is the model we use in our application.

By default, Mongoose derives the collection name from the model name.

For example:

```text
Model name: User
Collection: users
```

Mongoose generally pluralizes and lowercases model names when determining the collection name.

We can also explicitly specify a collection name.

## 11. Difference between Schema and Model

| Schema | Model |
|---|---|
| Defines document structure | Interacts with collection |
| Defines data types | Performs database operations |
| Defines validation rules | Creates documents |
| Defines default values | Retrieves documents |
| Acts as a blueprint | Acts as a database interface |

**Remember:**

Schema = What the data should look like.

Model = How we interact with that data in MongoDB.

### Complete flow

```text
       DEFINE SCHEMA
            |
            |
       CREATE MODEL
            |
            |
      USE MODEL METHODS
            |
       _______________
       |             |
       |             |
     CREATE         FIND
       |             |
       |             |
       UPDATE        DELETE
            |
            |
       MONGODB ATLAS
```

---

# PART 5 – Understanding Mongoose Schema Properties

Before creating our three schemas, understand these properties.

## 12. What is type?

1. `type` defines the expected data type of a field.
2. Mongoose supports different data types.
3. String is used for text.
4. Number is used for numerical values.
5. Boolean is used for true or false values.
6. Date is used for date and time values.
7. ObjectId is used to store MongoDB document identifiers.
8. Array is used to store multiple values.
9. Object and nested schemas can represent structured objects.

Example:

```javascript
name: {
    type: String
},

age: {
    type: Number
},

isActive: {
    type: Boolean
},

createdAt: {
    type: Date
}
```

## 13. What is required?

1. `required` is a validation rule in Mongoose.
2. It specifies whether a field must be provided.
3. When `required: true` is used, the field cannot be missing or empty in cases covered by the required validator.
4. If validation fails, Mongoose generates a validation error.
5. Required validation is important for maintaining complete documents.

Example:

```javascript
email: {
    type: String,
    required: true
}
```

If we try creating a user without an email, Mongoose validation will fail.

## 14. What is unique?

1. `unique: true` creates a unique index on a field.
2. A unique index prevents duplicate values in that indexed field.
3. It is useful for email addresses and usernames.
4. If a duplicate value is inserted, MongoDB rejects the operation.
5. Duplicate key errors must be handled separately in our application.
6. `unique` is not a normal Mongoose validator.

Example:

```javascript
email: {
    type: String,
    required: true,
    unique: true
}
```

Suppose:

```text
Rahul → rahul@gmail.com
Priya → priya@gmail.com
```

Both are valid.

But:

```text
Rahul → rahul@gmail.com
Arjun → rahul@gmail.com
```

The second insertion will fail because the email already exists.

## 15. What is enum?

1. `enum` restricts a field to a predefined list of values.
2. It prevents unexpected values from passing Mongoose validation.
3. It is useful for user roles and booking statuses.
4. The value must match one of the allowed options.

Example:

```javascript
role: {
    type: String,
    enum: ["user", "admin"]
}
```

Valid:

```javascript
role: "user"
```

Valid:

```javascript
role: "admin"
```

Invalid:

```javascript
role: "superadmin"
```

## 16. What is default?

1. `default` defines a value that Mongoose uses when a field is not provided.
2. It helps avoid manually assigning common values every time.
3. The default is applied when the field is undefined.
4. It is useful for user roles and booking statuses.

Example:

```javascript
role: {
    type: String,
    enum: ["user", "admin"],
    default: "user"
}
```

If a new user registers without specifying a role, Mongoose assigns:

```javascript
role: "user"
```

**Security point:** Never allow public registration requests to decide their own admin role. We will control this in the registration controller.

## 17. What is trim?

1. `trim` is a Mongoose string option.
2. It removes unnecessary whitespace from the beginning and end of a string.
3. It helps maintain clean text data.
4. It is useful for names, titles and locations.

Example:

```javascript
title: {
    type: String,
    trim: true
}
```

Input:

```text
"    Node.js Conference    "
```

After trimming:

```text
"Node.js Conference"
```

## 18. What is min?

1. `min` is a numerical validation rule.
2. It defines the minimum allowed numerical value.
3. If a value is lower than the specified minimum, validation fails.

Example:

```javascript
ticketPrice: {
    type: Number,
    min: 0
}
```

Valid:

```javascript
ticketPrice: 500
```

Invalid:

```javascript
ticketPrice: -500
```

Similarly:

```javascript
numberOfTickets: {
    type: Number,
    min: 1
}
```

A user must book at least one ticket.

## 19. What are timestamps?

1. `timestamps` is a Mongoose Schema option.
2. It automatically maintains document creation and update times.
3. It creates a `createdAt` field.
4. It creates an `updatedAt` field.
5. `createdAt` records when the document was created.
6. `updatedAt` records when the document was last updated through Mongoose operations that maintain timestamps.

Example:

```javascript
const userSchema = new mongoose.Schema({

    name: String,
    email: String

}, {
    timestamps: true
});
```

Mongoose automatically adds:

```javascript
createdAt
updatedAt
```

We don't need to manually define these fields.

---

# PART 6 – Understanding Our Three Collections

Now let's connect everything we learned to our actual project.

Our project needs three main collections.

## 20. Why do we need a Users Collection?

1. Our application allows users to register and log in.
2. We need to store their personal account information.
3. We also need to identify admins.
4. Therefore, we create a separate `users` collection.
5. Every registered user gets an individual document.
6. Each user document contains an `_id`.
7. The `_id` helps us identify a particular user.
8. The user's role determines whether they have admin or normal-user permissions.

Example:

```json
{
    "_id": "USER_ID_1",
    "name": "Rahul",
    "email": "rahul@gmail.com",
    "password": "hashed_password",
    "role": "user"
}
```

Another document:

```json
{
    "_id": "USER_ID_2",
    "name": "Admin",
    "email": "admin@gmail.com",
    "password": "hashed_password",
    "role": "admin"
}
```

### User Schema – User.js

```javascript
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    }

}, {
    timestamps: true
});

const User = mongoose.model("User", userSchema);

export default User;
```

### Important things to understand

- `name` stores the user's name.
- `email` stores the user's email and has a unique index.
- `password` stores the hashed password in our actual application.
- `role` identifies the user's permission level.
- `default: "user"` makes newly created accounts normal users by default.
- `timestamps: true` automatically adds creation and update dates.

---

## 21. Why do we need an Events Collection?

1. Our application allows admins to create events.
2. Every event contains information such as title, description and location.
3. Different events have different ticket prices.
4. Every event has a total ticket capacity.
5. We need to track how many tickets are still available.
6. Therefore, we create a separate `events` collection.
7. Each event is stored as an individual document.
8. Every event document receives its own `_id`.
9. That `_id` helps users identify the event they want to book.

Example:

```json
{
    "_id": "EVENT_ID_1",
    "title": "Node.js Conference",
    "description": "Backend development conference",
    "category": "Technology",
    "location": "Chennai",
    "eventDate": "2027-02-15",
    "eventTime": "10:00 AM",
    "ticketPrice": 500,
    "totalTickets": 100,
    "availableTickets": 100
}
```

### Event Schema – Event.js

```javascript
import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    location: {
        type: String,
        required: true
    },

    eventDate: {
        type: Date,
        required: true
    },

    eventTime: {
        type: String,
        required: true
    },

    ticketPrice: {
        type: Number,
        required: true,
        min: 0
    },

    totalTickets: {
        type: Number,
        required: true,
        min: 1
    },

    availableTickets: {
        type: Number,
        required: true,
        min: 0
    }

}, {
    timestamps: true
});

const Event = mongoose.model("Event", eventSchema);

export default Event;
```

### Important business concept

Suppose an admin creates:

```javascript
totalTickets: 100,
availableTickets: 100
```

Initially, all 100 tickets are available.

After a user books 3 tickets:

```javascript
totalTickets: 100,
availableTickets: 97
```

Notice:

`totalTickets` remains unchanged.

`availableTickets` decreases.

We will enforce the relationship between these values in our application logic.

---

## 22. Why do we need a Bookings Collection?

This is the most important collection in our project.

Understand this real-world situation.

Rahul books 2 tickets for a Node.js Conference.

Priya books 3 tickets for the same conference.

Rahul also books 1 ticket for a React Workshop.

How do we store these three booking records?

We create a separate `bookings` collection.

1. A booking represents a user's ticket reservation for an event.
2. Each booking belongs to one particular user.
3. Each booking belongs to one particular event.
4. Each booking stores the number of tickets.
5. Each booking stores the total amount.
6. Each booking stores its current status.
7. Each booking gets its own unique `_id`.
8. The booking stores the User ObjectId and Event ObjectId.
9. These ObjectIds connect the booking with the corresponding documents.

Example:

```json
{
    "_id": "BOOKING_ID_1",
    "user": "USER_ID_1",
    "event": "EVENT_ID_1",
    "numberOfTickets": 2,
    "totalAmount": 1000,
    "status": "CONFIRMED"
}
```

This is where ObjectId and references become important.

---

# PART 7 – Understanding ObjectId

## 23. What is ObjectId?

1. ObjectId is a BSON data type supported by MongoDB.
2. MongoDB normally generates an ObjectId for the `_id` field when a document is created without a supplied ID.
3. It is commonly used to uniquely identify documents.
4. An ObjectId is 12 bytes long.
5. Its hexadecimal string representation contains 24 characters.
6. Every document normally has its own `_id`.
7. We can use this `_id` to retrieve, update or delete a particular document.

Example:

```text
675a123456789abcdef12345
```

This represents an ObjectId.

Imagine:

```text
USERS COLLECTION

Rahul
_id: USER_ID_1

Priya
_id: USER_ID_2
```

Both users have different IDs.

We use these IDs to identify the correct user.

## 24. Why do we use ObjectId in Booking?

Imagine storing complete user information inside every booking.

```json
{
    "user": {
        "name": "Rahul",
        "email": "rahul@gmail.com",
        "password": "hashed_password"
    },
    "event": {
        "title": "Node.js Conference",
        "location": "Chennai",
        "ticketPrice": 500
    }
}
```

What happens if Rahul books 20 different events?

We would repeatedly store the same user information in multiple booking documents.

This creates unnecessary duplication.

Instead, we store references:

```json
{
    "user": "USER_ID_1",
    "event": "EVENT_ID_1",
    "numberOfTickets": 2
}
```

Now we only store the IDs.

**Benefits:**

1. Reduces unnecessary duplication.
2. Keeps user information in one place.
3. Keeps event information in one place.
4. Makes it easier to connect booking documents with users and events.
5. Allows us to retrieve related information when needed.

---

# PART 8 – Understanding References (ref)

## 25. What is ref in Mongoose?

1. `ref` is a Mongoose schema option used with ObjectId references.
2. It tells Mongoose which Model an ObjectId refers to.
3. It is useful when connecting different collections.
4. We use `ref: "User"` when a field references the User model.
5. We use `ref: "Event"` when a field references the Event model.
6. Mongoose uses this information when we call `populate()`.
7. `ref` does not automatically enforce that the referenced document exists.

Example:

```javascript
user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
}
```

Understand every line:

**type:**

```javascript
mongoose.Schema.Types.ObjectId
```

The field stores an ObjectId.

**ref:**

```javascript
ref: "User"
```

The ObjectId refers to the model named User.

**required:**

```javascript
required: true
```

The booking must contain a user reference.

Similarly:

```javascript
event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Event",
    required: true
}
```

This field stores an Event ObjectId.

## 26. Booking Schema – Booking.js

Now let's write the complete schema.

```javascript
import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Event",
        required: true
    },

    numberOfTickets: {
        type: Number,
        required: true,
        min: 1
    },

    totalAmount: {
        type: Number,
        required: true,
        min: 0
    },

    status: {
        type: String,
        enum: ["CONFIRMED", "CANCELLED"],
        default: "CONFIRMED"
    }

}, {
    timestamps: true
});

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;
```

### Understand the fields

| Field | Purpose |
|---|---|
| user | Identifies the user who booked |
| event | Identifies the booked event |
| numberOfTickets | Number of tickets booked |
| totalAmount | Total booking amount |
| status | Current booking status |
| createdAt | Booking creation date |
| updatedAt | Last update date |

---

# PART 9 – Understanding Database Relationships

Now comes a very important database design concept.

## 27. What is a One-to-Many Relationship?

1. A One-to-Many relationship means one document can be associated with multiple documents in another collection.
2. One user can create multiple bookings.
3. One event can receive multiple bookings.
4. Each booking belongs to one user and one event.
5. Our Booking collection connects Users and Events.

### Relationship 1: User to Booking

Suppose Rahul makes three bookings.

```text
          USER
          Rahul
            |
       _____|_____
       |    |    |
       |    |    |
    BOOK1 BOOK2 BOOK3
```

Explanation:

- One user has many bookings.
- Each booking belongs to one user.

This is a One-to-Many relationship.

### Relationship 2: Event to Booking

Suppose Node.js Conference receives three bookings.

```text
          EVENT
      Node.js Conference
              |
         _____|_____
         |    |    |
         |    |    |
       BOOK1 BOOK2 BOOK3
```

Explanation:

- One event has many bookings.
- Each booking belongs to one event.

This is also a One-to-Many relationship.

## 28. Complete Database Relationship

```text
       USERS COLLECTION
               |
               |
           One User
               |
               |
         Many Bookings
               |
               |
       BOOKINGS COLLECTION
               |
               |
          One Event
               |
               |
         EVENTS COLLECTION
```

More accurately, each Booking references one User and one Event.

The overall relationship is:

```text
USER (1) -------- (Many) BOOKING

EVENT (1) ------- (Many) BOOKING
```

**Remember:** We don't need to embed the entire booking history inside every user document. Our separate Booking collection allows us to manage bookings independently.

---

# PART 10 – Understanding populate()

This is the final major concept of Day 2.

## 29. What is populate()?

1. `populate()` is a Mongoose method.
2. It is used to retrieve documents referenced by ObjectId fields.
3. It uses the `ref` information defined in the schema.
4. It retrieves the related document from the referenced collection.
5. It replaces the reference in the returned Mongoose result with the corresponding document data.
6. It is useful when we need related information from different collections.
7. It does not physically combine collections in MongoDB.
8. It does not permanently modify the original stored document.

## 30. Understand populate() with an example

Suppose our Booking document contains:

```json
{
    "_id": "BOOKING_ID_1",
    "user": "USER_ID_1",
    "event": "EVENT_ID_1",
    "numberOfTickets": 2,
    "totalAmount": 1000,
    "status": "CONFIRMED"
}
```

Here, we only have the IDs.

But imagine our frontend wants to display:

```text
User Name: Rahul

Event Name: Node.js Conference

Tickets: 2

Total Amount: ₹1000
```

How can we retrieve the user and event details?

We use `populate()`.

### Without populate()

```javascript
const booking = await Booking.findById(bookingId);
```

Result:

```json
{
    "user": "USER_ID_1",
    "event": "EVENT_ID_1",
    "numberOfTickets": 2
}
```

### With populate()

```javascript
const booking = await Booking.findById(bookingId)
    .populate("user")
    .populate("event");
```

Conceptual result:

```json
{
    "user": {
        "_id": "USER_ID_1",
        "name": "Rahul",
        "email": "rahul@gmail.com"
    },

    "event": {
        "_id": "EVENT_ID_1",
        "title": "Node.js Conference",
        "location": "Chennai"
    },

    "numberOfTickets": 2
}
```

Now we have the related information.

## 31. Populate specific fields

We don't always need all the fields.

For example, we should not unnecessarily return password hashes.

We can select only the fields we need.

```javascript
const booking = await Booking.findById(bookingId)
    .populate("user", "name email")
    .populate("event", "title location ticketPrice");
```

This retrieves:

**User:**
- name
- email

**Event:**
- title
- location
- ticketPrice

This is useful when building our My Bookings API.

---

# PART 11 – Complete Database Architecture

Now connect everything.

Our application has three main collections.



### Users Collection

Stores:

- User name.
- Email.
- Password.
- Role.
- Timestamps.

### Events Collection

Stores:

- Event title.
- Description.
- Category.
- Location.
- Event date.
- Ticket price.
- Total tickets.
- Available tickets.

### Bookings Collection

Stores:

- User ObjectId.
- Event ObjectId.
- Number of tickets.
- Total amount.
- Booking status.
- Timestamps.

### Complete relationship flow

```text
              MONGODB ATLAS
                    |
                    |
             event_management
                    |
          __________|__________
          |          |         |
          |          |         |
        users      events   bookings
          |          |         |
          |          |         |
          |          |      user ObjectId
          |          |         |
          |          |      event ObjectId
          |          |         |
          |__________|_________|
                     |
                     |
                populate()
                     |
                     |
           RELATED DOCUMENT DATA
```

---

# PART 12 – How Everything Works in Our Project

Let's understand a real booking scenario.

Suppose:

**Admin creates an event.**

```text
Event: Node.js Conference

Ticket Price: ₹500

Total Tickets: 100

Available Tickets: 100
```

Rahul registers and books two tickets.

### Step 1 – User

The user exists in the Users collection.

```text
Rahul
USER_ID_1
```

### Step 2 – Event

The event exists in the Events collection.

```text
Node.js Conference
EVENT_ID_1
```

### Step 3 – Booking

Our backend creates a booking document.

```json
{
    "user": "USER_ID_1",
    "event": "EVENT_ID_1",
    "numberOfTickets": 2,
    "totalAmount": 1000,
    "status": "CONFIRMED"
}
```

### Step 4 – Database Relationship

The booking connects Rahul with Node.js Conference.

### Step 5 – Booking History

When Rahul requests his booking history, we retrieve his bookings and populate the event information.

This is how all three collections work together.

**Important:** This is the conceptual flow. In our actual booking implementation, we must also check availability and update ticket inventory safely. We'll learn that business logic later.

---

# PART 13 – Final Day 2 Notes: Important Points to Memorize

These are your revision notes.

1. MongoDB is a NoSQL document-oriented database.
2. MongoDB Atlas is a cloud database service.
3. MongoDB stores data in BSON documents.
4. A database contains multiple collections.
5. A collection contains multiple documents.
6. A document contains multiple fields.
7. Mongoose is an ODM library for MongoDB and Node.js.
8. ODM stands for Object Data Modeling.
9. Mongoose provides structured database interaction.
10. A Schema defines document structure and validation rules.
11. A Model is created using a Schema.
12. A Model provides methods to interact with a collection.
13. `type` defines the expected data type.
14. `required` makes a field mandatory.
15. `unique` creates a unique index.
16. `enum` restricts values to a predefined list.
17. `default` provides a default value.
18. `trim` removes leading and trailing whitespace.
19. `min` defines the minimum numerical value.
20. `timestamps: true` automatically adds `createdAt` and `updatedAt`.
21. MongoDB normally generates an ObjectId for every document.
22. ObjectId is used to identify documents.
23. `ref` tells Mongoose which model an ObjectId references.
24. One user can have multiple bookings.
25. One event can have multiple bookings.
26. Each booking references one user and one event.
27. `populate()` retrieves referenced documents.
28. `populate()` does not permanently merge collections.
29. We use three main collections: users, events and bookings.
30. Booking is the collection that connects users and events.

---

# PART 14 – Day 2 Interview Preparation

Try answering these questions without referring to your notes.

**Fundamentals**

1. What is MongoDB?
2. What is the difference between SQL and MongoDB?
3. What is a collection?
4. What is a document?
5. What is BSON?

**Mongoose**

6. What is Mongoose?
7. What is ODM?
8. Why do we use Mongoose?
9. What is the difference between Schema and Model?
10. What happens when we create a Mongoose Model?

**Schema Properties**

11. What is `required`?
12. What is `unique`?
13. What is the difference between `enum` and `default`?
14. What is `timestamps`?
15. What is the purpose of `trim`?

**Database Relationships**

16. What is ObjectId?
17. Why do we use ObjectId references?
18. What is the purpose of `ref`?
19. What is a One-to-Many relationship?
20. Why do we need a separate Booking collection?

**Populate**

21. What is `populate()`?
22. What happens when we don't use populate?
23. How does populate know which collection to retrieve data from?
24. Does populate permanently merge two collections?
25. Why should we select specific fields while populating user information?

---

# My Teaching Advice – How to Master Day 2

Don't try to memorize all 30 points in one sitting.

Study in this order:

| Study session | Topics |
|---|---|
| Session 1 | Parts 1–3: Database and Mongoose |
| Session 2 | Parts 4–5: Schema, Model and Properties |
| Session 3 | Parts 6–8: Three Schemas and ObjectId |
| Session 4 | Parts 9–10: Relationships and Populate |
| Session 5 | Parts 11–14: Architecture and Revision |

### One final concept you must understand

Our entire project revolves around this relationship:

**User → Booking → Event**

- User represents who is booking.
- Booking represents the reservation.
- Event represents what is being booked.

Once you understand this relationship, authentication, event management and ticket booking will become much easier to understand.

**Next: Day 3 – Mongoose CRUD Operations.**

We'll learn how these three models actually insert, retrieve, update and delete data in MongoDB Atlas.

Brother, our target isn't just completing a project. Our target is making you capable of explaining the entire backend architecture confidently in an interview. 💪
