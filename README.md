# Docsheet

A modern, real-time collaborative document editor built with **Next.js App Router**, **Firebase**, **Lexical**, **Yjs**, and **Material UI**.

Docsheet is designed as a production-grade SaaS application with a strong focus on modular architecture, performance, scalability, and developer experience. It combines the best ideas from collaborative editing platforms while maintaining its own clean, modern identity.

---

## ✨ Features

### Authentication

* Continue with Google (Firebase Authentication)
* Protected routes
* Session persistence
* Secure route guards

### Documents

* Create documents
* Rename documents
* Delete documents
* Star documents
* Recent documents
* Shared documents
* Search documents

### Collaborative Editing

* Real-time collaboration
* Multi-user editing
* Live cursors
* User selections
* Mouse pointers
* Presence awareness
* Typing indicators
* Auto save
* Offline synchronization (Yjs)

### Sharing

* Share using links
* Invite collaborators
* Owner / Editor / Viewer permissions
* Public read-only documents
* Login required for editing

### Comments

* Threaded comments
* Replies
* Mentions
* Resolve comments

### Editor

* Rich text formatting
* Headings
* Lists
* Tables
* Images
* Links
* Code blocks
* Keyboard shortcuts
* Word count
* Character count
* Reading time
* Version history (planned)

---

# Tech Stack

## Frontend

* Next.js 15+ (App Router)
* React 19
* TypeScript
* Material UI v7
* CSS Modules

## Editor

* Lexical
* Yjs
* y-websocket

## Backend

* Firebase Authentication
* Cloud Firestore
* Firebase Realtime Database
* Firebase Storage

## State Management

* Redux Toolkit

## Forms & Validation

* React Hook Form
* Zod

## Utilities

* date-fns
* lodash-es
* nanoid

---

# Project Goals

This project focuses on building a production-quality collaborative editor using modern web technologies and best engineering practices.

Core goals include:

* Modular architecture
* Excellent developer experience
* Server-first rendering
* Reusable components
* Feature-based organization
* High performance
* Accessibility
* Scalability
* Clean code

---

# Project Structure

```text
src
│
├── app
│
├── features
│   ├── auth
│   ├── documents
│   ├── collaboration
│   ├── comments
│   ├── sharing
│   └── settings
│
├── components
│
├── hooks
│
├── providers
│
├── services
│
├── store
│
├── lib
│
├── theme
│
├── styles
│
├── types
│
└── utils
```

---

# Authentication

Authentication is intentionally simple.

Only one authentication method is supported.

* ✅ Continue with Google

No support for:

* Email & Password
* Magic Links
* Phone Authentication
* Anonymous Authentication

---

# Permissions

| User   | Read | Comment | Edit | Share |
| ------ | ---- | ------- | ---- | ----- |
| Guest  | ✅    | ❌       | ❌    | ❌     |
| Viewer | ✅    | ❌       | ❌    | ❌     |
| Editor | ✅    | ✅       | ✅    | ❌     |
| Owner  | ✅    | ✅       | ✅    | ✅     |

Anyone with a public document link can view the document.

Editing always requires authentication.

---

# Architecture Principles

This project follows several important architectural rules.

* Feature-first architecture
* Server Components by default
* Client Components only when necessary
* Strict TypeScript
* Modular codebase
* Small reusable components
* Service layer abstraction
* Custom hooks
* CSS Modules
* Material UI
* Composition over inheritance

---

# Development Rules

## File Size

A single file should never exceed **200 lines**.

If a file becomes large, split it into:

* Components
* Hooks
* Services
* Utilities
* Validation
* Types

---

## Styling

Primary styling method:

* CSS Modules

Avoid:

* Inline styles
* Large `sx` objects
* Global CSS unless required

Use Material UI together with CSS Modules.

---

## Component Rules

Each component should follow:

```text
Component/

Component.tsx

Component.module.css

index.ts
```

---

## Server First

Prefer:

1. Server Components
2. Server Actions
3. Route Handlers

Use Client Components only when interaction requires it.

---

## Firebase Responsibilities

### Firestore

* Documents
* Sharing
* Comments
* Metadata
* Permissions

### Realtime Database

* Presence
* Online users
* Typing indicators
* Mouse pointers

### Authentication

* Google Sign-In

---

# Collaboration Architecture

```text
User

↓

Lexical Editor

↓

Yjs CRDT

↓

y-websocket

↓

Firebase

Firestore
Realtime Database
Authentication
Storage
```

---

# UI Philosophy

The UI is inspired by modern productivity software, emphasizing clarity, simplicity, and efficiency rather than imitating any single product.

Design principles:

* Material Design 3
* Minimal
* Spacious
* Modern
* Premium
* Responsive
* Accessible

---

# Performance

The application aims to maximize Next.js capabilities.

* Server Components
* Streaming
* Suspense
* Route-based code splitting
* Lazy loading
* Dynamic imports
* Optimized rendering
* Efficient collaboration updates

---

# Accessibility

Accessibility is considered a core feature.

* Keyboard navigation
* Proper focus states
* ARIA labels
* Screen reader support
* High contrast support

---

# Future Roadmap

* AI writing assistant
* AI summaries
* AI document translation
* AI grammar suggestions
* Version history
* Document templates
* Document export (PDF, DOCX)
* Organization workspaces
* Activity timeline
* Notifications
* Mobile support
* PWA support
* End-to-end encryption (optional)

---

# Contributing

Contributions, suggestions, and improvements are welcome.

Please follow the project architecture and coding standards before submitting pull requests.

---

# License

This project is licensed under the MIT License.

---

Built with ❤️ using Next.js, Firebase, Lexical, Yjs, and Material UI.
