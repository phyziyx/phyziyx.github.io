---
layout: default
title: Home
permalink: /
---

# Phyziyx

Hi, I'm Ali Khowaja, on the interwebs I go by Phyziyx (or "Phy") for short,
I'm a software engineer interested in writing scalable and efficient software.

I write about software engineering, technology, video games, and things I learn along the way.

## What I do

- System Design
- Web Backend Development
- Product Design
- Game Design and Development

## Tools and Technology

Go, C# (ASP.NET), Node.js, Python, SQL (MySQL 8.4+, MariaDB 11.x+, Postgres 17+, SQLite 3.x, Turso), NoSQL (MongoDB, Redis), Vector databases (Qdrant, pgvector), AI (PyTorch, LangChain, OpenAI, Scikit-Learn), Search (ElasticSearch, MeiliSearch), Frontend (Tanstack, React.js, Next.js, Vue.js), CI/CD (GitHub Actions, GitLab CI/CD), Ops (Docker, PM2), OpenTelemetry

<!-- ## Featured Projects

Here are some of my featured projects.

### Project One

A short description of your project.

[View project](https://github.com/yourusername/project-one)

### Project Two

A short description of another project.

[View project](https://github.com/yourusername/project-two) -->

## Latest Writing

{% assign latest_posts = site.posts | slice: 0, 3 %}

{% for post in latest_posts %}

- [{{ post.title }}]({{ post.url | relative_url }})
  <small>{{ post.date | date: "%B %d, %Y" }}</small>
  {% endfor %}

[Read all posts →]({{ '/blog/' | relative_url }})
