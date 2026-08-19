# Strapi + AWS DynamoDB — Cloud Computing Assignment 2

## 1. Objective

This project implements Assignment 2 of the Cloud Computing Lab by using the database type opposite to Lab 4.

- Lab 4 database: PostgreSQL / Amazon RDS
- Assignment 2 database: Amazon DynamoDB
- Application: Strapi running on AWS EC2
- AWS Region: ap-south-1

The application demonstrates complete CRUD operations using DynamoDB.

## 2. Architecture

Client
↓
AWS EC2
↓
Strapi Application
↓
DynamoDB
↑
EC2 IAM Role

The existing Strapi application continues to use PostgreSQL/RDS for its original content. Assignment 2 adds DynamoDB-backed CRUD functionality through custom Strapi API endpoints.

## 3. AWS Configuration

| Component | Configuration |
|---|---|
| Region | ap-south-1 |
| EC2 | Ubuntu Server |
| Application | Strapi |
| Application Port | 1337 |
| DynamoDB Table | Assignment2Table |
| Partition Key | id |
| Key Type | String (S) |

## 4. DynamoDB Datatypes

The DynamoDB items demonstrate at least five required attribute types:

- String (S)
- Number (N)
- Boolean (BOOL)
- List (L)
- Map (M)

Example:

```json
{
  "id": "A002",
  "name": "Cloud Computing",
  "age": 20,
  "active": true,
  "genres": ["AWS", "DynamoDB", "Strapi"],
  "details": {
    "city": "Mumbai",
    "country": "India"
  }
}
