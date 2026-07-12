# Database Module

> **Owner**: Shared Infrastructure
> **Status**: Active

## Purpose

The Database module is the centralized persistence layer for the entire NeuroNotes backend. It owns the Prisma schema definitions, the PrismaClient instance, and migration management.

## Responsibilities

- Define and maintain all database schemas (via per-module `.prisma` files)
- Provide a singleton `PrismaClient` instance to the application
- Manage database connections (connect, disconnect, health checks)
- Own all migration files

## Schema Ownership Convention

Although the `.prisma` files physically live in this module's `prisma/schema/` directory, **logical ownership** of each file belongs to its respective domain module:

| File | Logical Owner |
|------|---------------|
| `_base.prisma` | Database Module |
| `identity.prisma` | Identity Module |
| `workspace.prisma` | Workspace Module |
| `meeting.prisma` | Meeting Module |
| `transcript.prisma` | Transcript Module |
| `knowledge.prisma` | Knowledge Module |
| `automation.prisma` | Automation Module |
| `analytics.prisma` | Analytics Module |
| `notification.prisma` | Notification Module |

A module developer should **only modify their own `.prisma` file**. Changes to `_base.prisma` require infrastructure review.

## Public Interface

- `prisma` — The singleton PrismaClient instance
- `connectDatabase()` — Establishes the database connection
- `disconnectDatabase()` — Gracefully closes the connection

## Cross-Module Dependencies

None. This is a leaf dependency — other modules depend on it, it depends on nothing.
