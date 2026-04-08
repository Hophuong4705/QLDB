# Entity Relationship Diagram

```mermaid
erDiagram
    USERS {
        ObjectId _id PK
        string username
        string email
        string password
        string role
        date createdAt
        date updatedAt
    }

    CATEGORIES {
        ObjectId _id PK
        string name
        string description
        ObjectId user FK
        date createdAt
        date updatedAt
    }

    TASKS {
        ObjectId _id PK
        string title
        string description
        string status
        date dueDate
        ObjectId user FK
        ObjectId category FK
        date createdAt
        date updatedAt
    }

    USERS ||--o{ TASKS : "creates"
    USERS ||--o{ CATEGORIES : "owns"
    CATEGORIES ||--o{ TASKS : "contains"