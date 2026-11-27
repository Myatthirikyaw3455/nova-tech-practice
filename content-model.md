
# NovaTech Content Model

## 1. Services Collection

Each service contains:

| Field | Type | Required | Description |
|---|---|---|---|
| title | String | Yes | Service name |
| description | String | Yes | Service details |
| category | String | Yes | Service category |
| image | Image | Yes | Service image |
| draft | Boolean | Yes | Publication status |

### Example Service

- title: Web Development
- description: We build modern and responsive websites.
- category: Development
- image: web-development.jpg
- draft: false

## 2. News Collection

Each news entry contains:

| Field | Type | Required | Description |
|---|---|---|---|
| title | String | Yes | News title |
| description | String | Yes | News details |
| date | Date | Yes | Publication date |
| image | Image | Yes | News image |
| draft | Boolean | Yes | Publication status |

### Example News

- title: Welcome to NovaTech
- description: We are excited to introduce our company website.
- date: 2026-11-16
- image: novatech-news.jpg
- draft: false

## 3. Draft Behavior

- draft: true = Content is not published.
- draft: false = Content can be displayed publicly.

## 4. Image Requirements

- Use JPG, PNG, or WebP.
- Use relevant images.
- Use descriptive filenames.
- Provide meaningful alt text.
